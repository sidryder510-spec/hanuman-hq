"""Free daily analytics for the Tridev channels, straight from the official APIs.

Replaces paid connectors (Windsor) for: YouTube (AMM, YugYogii), Facebook Pages and
linked Instagram accounts (Mira Noir, YugYogi). AMM's Instagram is read from Buffer.

Every source is optional: a missing secret skips that source, and a failing metric is
recorded in `errors` instead of stopping the run. Output:
  data/analytics/YYYY-MM-DD.json   full pull (IST date)
  data/analytics/latest.md         short human summary the morning huddle reads first

Secrets (GitHub Actions -> Settings -> Secrets and variables -> Actions):
  GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
  YT_REFRESH_TOKEN_AMM, YT_REFRESH_TOKEN_YUGYOGII
  META_PAGE_TOKEN_MIRA, META_PAGE_TOKEN_YUGYOGI
"""

from __future__ import annotations

import csv
import datetime as dt
import io
import json
import os
import pathlib
import sys
import time
from concurrent.futures import ThreadPoolExecutor

import requests

GRAPH = "https://graph.facebook.com/v25.0"
YTA = "https://youtubeanalytics.googleapis.com/v2/reports"
YTR = "https://youtubereporting.googleapis.com/v1"
YTD = "https://www.googleapis.com/youtube/v3"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
TIMEOUT = 60
AUDIENCE_SECONDS = 120  # per channel; the job is killed at 10 min and saves at the end: a slow YouTube must not cost the main numbers

YOUTUBE = {"amm": "YT_REFRESH_TOKEN_AMM", "yugyogii": "YT_REFRESH_TOKEN_YUGYOGII"}
HOME = {"amm": ("us", "US"), "yugyogii": ("india", "IN")}  # the country each channel is made for
META = {"mira-noir": "META_PAGE_TOKEN_MIRA", "yugyogii": "META_PAGE_TOKEN_YUGYOGI"}

YT_METRICS = [
    "views", "engagedViews", "estimatedMinutesWatched", "averageViewDuration",
    "averageViewPercentage", "likes", "comments", "shares",
    "subscribersGained", "subscribersLost",
]
YT_MORE = ["redViews", "estimatedRedMinutesWatched", "dislikes", "videosAddedToPlaylists", "videosRemovedFromPlaylists",
           "cardImpressions", "cardClicks", "cardTeaserImpressions", "cardTeaserClicks"]
PAGE_METRICS = ["page_impressions_unique", "page_post_engagements", "page_video_views",
                "page_daily_follows_unique", "page_views_total"]
IG_ACCOUNT_METRICS = ["reach", "views", "total_interactions", "accounts_engaged",
                      "likes", "comments", "shares", "saves", "follows_and_unfollows"]
IG_MEDIA_METRICS = ["reach", "views", "saved", "shares", "total_interactions",
                    "ig_reels_avg_watch_time", "ig_reels_video_view_total_time"]


def secret(name: str) -> str | None:
    value = os.environ.get(name, "").strip()
    return value or None


# ---------- YouTube ----------

def google_access_token(refresh_token: str) -> str:
    r = requests.post("https://oauth2.googleapis.com/token", timeout=TIMEOUT, data={
        "client_id": os.environ["GOOGLE_CLIENT_ID"],
        "client_secret": os.environ["GOOGLE_CLIENT_SECRET"],
        "refresh_token": refresh_token,
        "grant_type": "refresh_token",
    })
    r.raise_for_status()
    return r.json()["access_token"]


def yt_report(token: str, start: str, end: str, metrics: list[str], **extra) -> dict:
    params = {"ids": "channel==MINE", "startDate": start, "endDate": end,
              "metrics": ",".join(metrics), **extra}
    r = requests.get(YTA, params=params, timeout=TIMEOUT,
                     headers={"Authorization": f"Bearer {token}"})
    if r.status_code == 400 and "engagedViews" in metrics:
        # Older API surfaces may not accept engagedViews; retry without it.
        return yt_report(token, start, end, [m for m in metrics if m != "engagedViews"], **extra)
    r.raise_for_status()
    body = r.json()
    cols = [h["name"] for h in body.get("columnHeaders", [])]
    return {"columns": cols, "rows": body.get("rows", [])}


def pull_youtube(refresh_token: str, today: dt.date) -> dict:
    out: dict = {"errors": []}
    token = google_access_token(refresh_token)
    h = {"Authorization": f"Bearer {token}"}

    ch = requests.get(f"{YTD}/channels", headers=h, timeout=TIMEOUT,
                      params={"part": "snippet,statistics", "mine": "true"}).json()
    item = (ch.get("items") or [{}])[0]
    out["channel"] = {"id": item.get("id"), "title": item.get("snippet", {}).get("title"),
                      **{k: int(v) for k, v in item.get("statistics", {}).items() if isinstance(v, str) and v.isdigit()}}

    end = (today - dt.timedelta(days=1)).isoformat()  # YouTube Analytics lags ~1-2 days
    windows = {"last_7d": 7, "prior_7d": 14, "last_28d": 28}
    for name, days in windows.items():
        start = (today - dt.timedelta(days=days)).isoformat()
        stop = end if name != "prior_7d" else (today - dt.timedelta(days=8)).isoformat()
        try:
            out[name] = yt_report(token, start, stop, YT_METRICS)
        except requests.HTTPError as e:
            out["errors"].append(f"{name}: {e.response.status_code} {e.response.text[:200]}")

    try:
        start = (today - dt.timedelta(days=28)).isoformat()
        out["daily_28d"] = yt_report(token, start, end, YT_METRICS, dimensions="day", sort="day")
        top = yt_report(token, start, end, YT_METRICS, dimensions="video",
                        sort="-views", maxResults="25")
        ids = [row[0] for row in top["rows"]]
        if ids:
            vids = requests.get(f"{YTD}/videos", headers=h, timeout=TIMEOUT, params={
                "part": "snippet,contentDetails", "id": ",".join(ids)}).json()
            meta = {v["id"]: {"title": v["snippet"]["title"],
                              "published": v["snippet"]["publishedAt"],
                              "duration": v["contentDetails"]["duration"]}
                    for v in vids.get("items", [])}
            top["video_meta"] = meta
        out["top_videos_28d"] = top
    except requests.HTTPError as e:
        out["errors"].append(f"videos: {e.response.status_code} {e.response.text[:200]}")
    # Where views come from (Shorts feed, search, browse, external...). Read-only. Added 15 Dec 2026 for the views-gap study.
    try:
        start = (today - dt.timedelta(days=28)).isoformat()
        out["traffic_sources_28d"] = yt_report(token, start, end, ["views", "estimatedMinutesWatched"],
                                               dimensions="insightTrafficSourceType", sort="-views")
        # Per video: the API takes one video per query (filters=video==ID), so only the 10 most viewed.
        top = (out.get("top_videos_28d") or {}).get("rows") or []
        out["traffic_sources_by_video_28d"] = {
            row[0]: yt_report(token, start, end, ["views"], dimensions="insightTrafficSourceType",
                              filters=f"video=={row[0]}", sort="-views")["rows"] for row in top[:10]}
    except requests.HTTPError as e:
        out["errors"].append(f"traffic: {e.response.status_code} {e.response.text[:200]}")
    return out


def audience_queries(channel: str = "yugyogii") -> dict:
    """Who watches: name -> (metrics, params). YouTube has no 50+ group (45-54, 55-64, 65-) and gives states only for the US."""
    home, code = HOME[channel]
    base = ["views", "engagedViews", "estimatedMinutesWatched", "averageViewDuration", "averageViewPercentage"]
    detail = {"dimensions": "insightTrafficSourceDetail", "sort": "-views", "maxResults": "25"}
    return {
        "age_gender": (["viewerPercentage"], {"dimensions": "ageGroup,gender"}),
        f"age_{home}": (["viewerPercentage"], {"dimensions": "ageGroup", "filters": f"country=={code}"}),
        "age_by_subscribed": (["viewerPercentage"], {"dimensions": "ageGroup,subscribedStatus"}),
        "age_by_content_type": (["viewerPercentage"], {"dimensions": "ageGroup,creatorContentType"}),
        "country": (base, {"dimensions": "country", "sort": "-views", "maxResults": "25"}),
        "city": (base, {"dimensions": "city", "sort": "-views", "maxResults": "50"}),
        "device": (base, {"dimensions": "deviceType", "sort": "-views"}),
        "system": (base, {"dimensions": "operatingSystem", "sort": "-views"}),
        "content_type": (base, {"dimensions": "creatorContentType"}),
        "subscribed": (base, {"dimensions": "subscribedStatus"}),
        "traffic": (base, {"dimensions": "insightTrafficSourceType", "sort": "-views"}),
        "sharing_service": (["shares"], {"dimensions": "sharingService", "sort": "-shares"}),
        "search_terms": (["views", "estimatedMinutesWatched"], {**detail, "filters": "insightTrafficSourceType==YT_SEARCH"}),
        "external_sites": (["views", "estimatedMinutesWatched"], {**detail, "filters": "insightTrafficSourceType==EXT_URL"}),
        # The rest of what YouTube's API offers (Sid, 30 Dec 2026: "measure every parameter"); list in teams/yugyogii/reviews/2026-12-30-every-metric.md
        "playback_location": (base[:3], {"dimensions": "insightPlaybackLocationType"}),
        "youtube_app": (base, {"dimensions": "youtubeProduct"}),
        "suggested_beside": (["views"], {**detail, "filters": "insightTrafficSourceType==RELATED_VIDEO"}),
        "home_and_feeds": (["views"], {**detail, "filters": "insightTrafficSourceType==SUBSCRIBER"}),
        "channel_pages": (["views"], {**detail, "filters": "insightTrafficSourceType==YT_CHANNEL"}),
        "other_youtube_pages": (["views"], {**detail, "filters": "insightTrafficSourceType==YT_OTHER_PAGE"}),
        "hashtag_pages": (["views"], {**detail, "filters": "insightTrafficSourceType==HASHTAGS"}),
        "sound_pages": (["views"], {**detail, "filters": "insightTrafficSourceType==SOUND_PAGE"}),
        "totals": (YT_METRICS + YT_MORE, {}),
    }


def pull_audience(token: str, today: dt.date, top_ids: list[str], channel: str = "yugyogii") -> dict:
    """Audience breakdowns for the last 28 days and since the channel began. Each query fails on its own into `errors`."""
    out: dict = {"errors": []}
    end = (today - dt.timedelta(days=1)).isoformat()
    stop = time.monotonic() + AUDIENCE_SECONDS

    def ask(where: dict, name: str, start: str, metrics: list[str], extra: dict) -> None:
        if time.monotonic() > stop:
            out["errors"].append(f"{start} {name}: skipped, YouTube was slow")
            return
        try:
            where[name] = yt_report(token, start, end, metrics, **extra)
        except Exception as e:  # network or refused query: record it, keep the rest
            body = getattr(getattr(e, "response", None), "text", "") or str(e)
            out["errors"].append(f"{start} {name}: {body[:200]}")

    jobs = []
    for window, start in (("last_28d", (today - dt.timedelta(days=28)).isoformat()), ("all_time", "2020-01-01")):
        out[window] = {"start": start, "end": end}
        jobs += [(out[window], name, start, metrics, extra) for name, (metrics, extra) in audience_queries(channel).items()]
    out["by_video"] = {vid: {} for vid in top_ids[:15]}  # one video per query is an API rule; all videos: retention.py
    for vid, v in out["by_video"].items():
        jobs += [(v, "age", "2020-01-01", ["viewerPercentage"], {"dimensions": "ageGroup", "filters": f"video=={vid}"}),
                 (v, "retention", "2020-01-01", ["audienceWatchRatio", "relativeRetentionPerformance"],
                  {"dimensions": "elapsedVideoTimeRatio", "filters": f"video=={vid}"}),
                 (v, "daily_views", "2020-01-01", ["views", "engagedViews"], {"dimensions": "day", "filters": f"video=={vid}", "sort": "day"})]
    with ThreadPoolExecutor(5) as ex:  # one at a time ran out of time on 29 Dec
        list(ex.map(lambda job: ask(*job), jobs))
    for v in out["by_video"].values():
        if "retention" in v:  # one row per 1% of the video; every 5% keeps the daily file small
            v["retention"]["rows"] = v["retention"]["rows"][::5]
        if "daily_views" in v:  # YouTube also lists the days before the upload, as zeros
            v["daily_views"]["rows"] = [r for r in v["daily_views"]["rows"] if r[1]]
    return out


def pull_settings(token: str) -> dict:
    """Search and packaging settings of the newest 50 uploads, plus playlists (Data API, read-only)."""
    h = {"Authorization": f"Bearer {token}"}

    def get(path: str, **params) -> dict:
        r = requests.get(f"{YTD}/{path}", headers=h, timeout=TIMEOUT, params=params)
        r.raise_for_status()
        return r.json()

    ch = get("channels", part="contentDetails", mine="true")["items"][0]
    ups = get("playlistItems", part="contentDetails", maxResults=50,
              playlistId=ch["contentDetails"]["relatedPlaylists"]["uploads"])["items"]
    vids = get("videos", part="snippet,contentDetails,status,statistics", id=",".join(u["contentDetails"]["videoId"] for u in ups))["items"]
    lists = get("playlists", part="snippet,contentDetails", mine="true", maxResults=50)["items"]
    keep = ("title", "publishedAt", "tags", "categoryId", "defaultLanguage", "defaultAudioLanguage")
    return {"videos": {v["id"]: {**{k: v["snippet"].get(k) for k in keep}, "description_chars": len(v["snippet"].get("description", "")),
                                 "hashtags": v["snippet"].get("description", "").count("#"), "duration": v["contentDetails"].get("duration"),
                                 "caption": v["contentDetails"].get("caption"), "privacy": v["status"].get("privacyStatus"),
                                 "made_for_kids": v["status"].get("madeForKids"), "ai_label": v["status"].get("containsSyntheticMedia"),
                                 "stats": v.get("statistics")} for v in vids if v["status"].get("privacyStatus") == "public"},
            "playlists": [{"title": p["snippet"]["title"], "videos": p["contentDetails"]["itemCount"]} for p in lists]}


def sum_reach(rows: list[dict], key: str) -> dict:
    """Thumbnail impressions and the click rate (weighted by impressions, in the report's own unit) per value of `key`."""
    out: dict = {}
    for r in rows:
        n = int(float(r.get("video_thumbnail_impressions") or 0))
        c = out.setdefault(r.get(key), {"impressions": 0, "ctr": 0.0})
        c["ctr"] += n * float(r.get("video_thumbnail_impressions_ctr") or 0)
        c["impressions"] += n
    for c in out.values():
        c["ctr"] = round(c["ctr"] / c["impressions"], 4) if c["impressions"] else None
    return out


def sum_rows(rows: list[dict], keys: list[str], fields: list[str]) -> dict:
    """Totals of `fields` per value of `keys`: {"hi/false": {"views": 12.0}}"""
    out: dict = {}
    for r in rows:
        c = out.setdefault("/".join(r.get(k, "") for k in keys), dict.fromkeys(fields, 0.0))
        for f in fields:
            c[f] = round(c[f] + float(r.get(f) or 0), 2)
    return out


def pull_reach(token: str) -> dict:
    """Thumbnail impressions and click rate, subtitle use, end screens, cards and playlists (YouTube Reporting API). YouTube only builds these daily files once a job exists,
    so a missing job is created (free, private to the channel). First files come within about 48 h, with 30 days of history."""
    h = {"Authorization": f"Bearer {token}"}

    def call(method: str, url: str, **kw) -> requests.Response:
        r = requests.request(method, url, headers=h, timeout=TIMEOUT, **kw)
        if not r.ok:
            raise RuntimeError(f"{r.status_code} {r.text[:300]}")
        return r

    out: dict = {"errors": []}
    jobs = {j["reportTypeId"]: j for j in call("GET", f"{YTR}/jobs").json().get("jobs", [])}
    reach = lambda *keys: lambda rows: {f"by_{k}": sum_reach(rows, k) for k in keys}
    for kind, summed in {
        "channel_reach_basic_a1": reach("video_id"), "channel_reach_combined_a1": reach("traffic_source_type", "device_type"),
        "channel_subtitles_a3": lambda rows: {"by_language/auto_translated": sum_rows(rows, ["subtitle_language", "subtitle_language_autotranslated"], ["views", "watch_time_minutes"])},
        "channel_end_screens_a1": lambda rows: {"by_element": sum_rows(rows, ["end_screen_element_type"], ["end_screen_element_impressions", "end_screen_element_clicks"])},
        "channel_cards_a1": lambda rows: {"by_card": sum_rows(rows, ["card_type"], ["card_impressions", "card_clicks", "card_teaser_impressions", "card_teaser_clicks"])},
        "playlist_basic_a2": lambda rows: {"by_playlist": sum_rows(rows, ["playlist_id"], ["views", "watch_time_minutes", "playlist_starts", "playlist_saves_added", "playlist_saves_removed"])},
    }.items():
        try:
            job = jobs.get(kind) or call("POST", f"{YTR}/jobs", json={"reportTypeId": kind, "name": f"hanuman {kind}"}).json()
            newest: dict = {}  # YouTube can re-issue a day: keep the latest file per day
            for r in call("GET", f"{YTR}/jobs/{job['id']}/reports", params={"pageSize": 200}).json().get("reports", []):
                if r["createTime"] > newest.get(r["startTime"], {}).get("createTime", ""):
                    newest[r["startTime"]] = r
            days = [newest[k] for k in sorted(newest)[-28:]]
            rows: list[dict] = []
            for r in days:
                if r["downloadUrl"].startswith(f"{YTR}/"):  # the token goes to YouTube only
                    rows += csv.DictReader(io.StringIO(call("GET", r["downloadUrl"]).text))
            out[kind] = {"job_created": job.get("createTime"), "days": len(days),
                         "from": days[0]["startTime"] if days else None, "to": days[-1]["endTime"] if days else None,
                         **summed(rows)}
        except Exception as e:
            out["errors"].append(f"{kind}: {e}"[:300])
    return out


def age_shares(report: dict | None) -> dict:
    """{'age45-54': 12.3, ...} summed over gender; empty when YouTube gave no rows."""
    r = report or {}
    if "viewerPercentage" not in r.get("columns", []):
        return {}
    a, p = r["columns"].index("ageGroup"), r["columns"].index("viewerPercentage")
    out: dict = {}
    for row in r.get("rows", []):
        out[row[a]] = round(out.get(row[a], 0) + row[p], 1)
    return out


def hold_scores(yt: dict) -> list[tuple[int, str, str, str]]:
    """[(80, title, '2m29s', '946'), ...] best first: holds viewers better than 80% of YouTube videos of similar length (50 = average)."""
    vids, out = (yt.get("settings") or {}).get("videos", {}), []
    for vid, v in ((yt.get("audience") or {}).get("by_video") or {}).items():
        r = v.get("retention") or {}
        if "relativeRetentionPerformance" not in r.get("columns", []):
            continue
        i = r["columns"].index("relativeRetentionPerformance")
        rel = [row[i] for row in r.get("rows", []) if row[i] is not None]
        if rel:
            s = vids.get(vid, {})
            out.append((round(100 * sum(rel) / len(rel)), s.get("title", vid), s.get("duration", "?").removeprefix("PT").lower(),
                        (s.get("stats") or {}).get("viewCount", "?")))
    return sorted(out, key=lambda x: -x[0])


# ---------- Meta (Facebook Page + linked Instagram) ----------

def graph_get(path: str, token: str, **params) -> dict:
    r = requests.get(f"{GRAPH}/{path}", timeout=TIMEOUT,
                     params={"access_token": token, **params})
    body = r.json()
    if "error" in body:
        raise RuntimeError(body["error"].get("message", str(body["error"]))[:200])
    return body


def pull_meta(token: str, today: dt.date) -> dict:
    out: dict = {"errors": []}
    page = graph_get("me", token, fields="id,name,followers_count,fan_count,"
                     "instagram_business_account{id,username,followers_count,media_count}")
    out["page"] = {k: page.get(k) for k in ("id", "name", "followers_count", "fan_count")}
    since = int(dt.datetime.combine(today - dt.timedelta(days=28), dt.time(), IST).timestamp())
    until = int(dt.datetime.combine(today, dt.time(), IST).timestamp())

    out["page_insights"] = {}
    for m in PAGE_METRICS:  # one call per metric so a retired metric can't sink the rest
        try:
            data = graph_get(f"{page['id']}/insights", token, metric=m, period="day",
                             since=since, until=until)["data"]
            out["page_insights"][m] = data[0]["values"] if data else []
        except RuntimeError as e:
            out["errors"].append(f"page {m}: {e}")

    ig = page.get("instagram_business_account")
    if not ig:
        return out
    out["instagram"] = {"account": ig, "insights_7d": {}, "insights_prior_7d": {}, "media": []}
    for label, a, b in (("insights_7d", 7, 0), ("insights_prior_7d", 14, 7)):
        s = int(dt.datetime.combine(today - dt.timedelta(days=a), dt.time(), IST).timestamp())
        u = int(dt.datetime.combine(today - dt.timedelta(days=b), dt.time(), IST).timestamp())
        for m in IG_ACCOUNT_METRICS:
            try:
                data = graph_get(f"{ig['id']}/insights", token, metric=m, period="day",
                                 metric_type="total_value", since=s, until=u)["data"]
                out["instagram"][label][m] = data[0].get("total_value", {}).get("value") if data else None
            except RuntimeError as e:
                out["errors"].append(f"ig {label} {m}: {e}")

    media = graph_get(f"{ig['id']}/media", token, limit=25, fields=(
        "id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count"))
    for item in media.get("data", []):
        item["caption"] = (item.get("caption") or "")[:120]
        item["insights"] = {}
        for m in IG_MEDIA_METRICS:
            if m.startswith("ig_reels") and item.get("media_product_type") != "REELS":
                continue
            try:
                data = graph_get(f"{item['id']}/insights", token, metric=m)["data"]
                item["insights"][m] = data[0]["values"][0]["value"] if data else None
            except RuntimeError:
                pass  # metric not offered for this media type
        out["instagram"]["media"].append(item)
    return out


# ---------- summary ----------

def yt_line(name: str, d: dict) -> str:
    def total(block: str, col: str):
        b = d.get(block) or {}
        if col in b.get("columns", []) and b.get("rows"):
            return b["rows"][0][b["columns"].index(col)]
        return "n/a"
    ch = d.get("channel", {})
    return (f"- **YouTube {name}**: {ch.get('subscriberCount', '?')} subs, {ch.get('videoCount', '?')} videos | "
            f"7d views {total('last_7d', 'views')} (prior {total('prior_7d', 'views')}), "
            f"engaged {total('last_7d', 'engagedViews')}, min watched {total('last_7d', 'estimatedMinutesWatched')}, "
            f"avg % viewed {total('last_7d', 'averageViewPercentage')}, "
            f"subs +{total('last_7d', 'subscribersGained')}/-{total('last_7d', 'subscribersLost')}")


def meta_lines(name: str, d: dict) -> list[str]:
    p = d.get("page", {})
    lines = [f"- **Facebook {name}**: {p.get('followers_count', '?')} followers"]
    ig = d.get("instagram")
    if ig:
        a, cur, prev = ig["account"], ig["insights_7d"], ig["insights_prior_7d"]
        lines.append(f"- **Instagram {name}** (@{a.get('username')}): {a.get('followers_count')} followers | "
                     f"7d reach {cur.get('reach')} (prior {prev.get('reach')}), views {cur.get('views')}, "
                     f"interactions {cur.get('total_interactions')}, shares {cur.get('shares')}, saves {cur.get('saves')}")
    return lines


def main() -> int:
    today = dt.datetime.now(IST).date()
    result: dict = {"date_ist": today.isoformat(), "youtube": {}, "meta": {}, "skipped": [], "failed": []}

    google_ready = secret("GOOGLE_CLIENT_ID") and secret("GOOGLE_CLIENT_SECRET")
    for name, env in YOUTUBE.items():
        tok = secret(env)
        if not (tok and google_ready):
            result["skipped"].append(f"youtube {name} (no {env} or Google client)")
            continue
        try:
            d = result["youtube"][name] = pull_youtube(tok, today)
            # audience by age, place, device, search term (Sid, 28 Dec 2026: YugYogii, then AMM "as well")
            ids = [r[0] for r in (d.get("top_videos_28d") or {}).get("rows", [])]
            token = google_access_token(tok)
            d["audience"] = pull_audience(token, today, ids, name)
            parts = [("settings", pull_settings)]
            if name == "yugyogii":  # AMM's cover impressions come from its own repo's daily report
                parts.append(("reach", pull_reach))
            for part, pull_part in parts:
                try:
                    d[part] = pull_part(token)
                except Exception as e:
                    d["audience"]["errors"].append(f"{part}: {e}"[:300])
        except Exception as e:  # keep going for the other channels
            result["failed"].append(f"youtube {name}: {e}")

    for name, env in META.items():
        tok = secret(env)
        if not tok:
            result["skipped"].append(f"meta {name} (no {env})")
            continue
        try:
            result["meta"][name] = pull_meta(tok, today)
        except Exception as e:
            result["failed"].append(f"meta {name}: {e}")

    out_dir = pathlib.Path("data/analytics")
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / f"{today.isoformat()}.json").write_text(json.dumps(result, indent=1, default=str))

    lines = [f"# Analytics {today.isoformat()} (IST, official APIs; YouTube lags ~1-2 days)", ""]
    for name, d in result["youtube"].items():
        lines.append(yt_line(name, d))
        for window in ("last_28d", "all_time"):
            ages = age_shares((d.get("audience") or {}).get(window, {}).get("age_gender"))
            if ages:
                lines.append(f"  - ages {window} (signed-in viewers only): " + ", ".join(f"{k[3:].replace('65-', '65+')} {v}%" for k, v in ages.items()))
        holds = hold_scores(d)
        if holds:  # Sid, 29 Dec 2026: "Start all three" (for the 2 Jan review)
            lines.append("  - holds viewers better than this % of YouTube videos of similar length (50 = average, whole video, since upload): "
                         + "; ".join(f"{p}% {t[:45]} ({length}, {n} views)" for p, t, length, n in holds))
    for name, d in result["meta"].items():
        lines.extend(meta_lines(name, d))
    if result["skipped"]:
        lines += ["", "Skipped (secret not set): " + "; ".join(result["skipped"])]
    if result["failed"]:
        lines += ["", "FAILED: " + "; ".join(result["failed"])]
    errs = [f"{k}/{n}: {e}" for k in ("youtube", "meta") for n, d in result[k].items() for e in d.get("errors", []) + (d.get("audience") or {}).get("errors", [])
            + (d.get("reach") or {}).get("errors", [])]
    if errs:
        lines += ["", "Metric errors: " + "; ".join(errs[:15])]
    lines += ["", "AMM Instagram: read it from Buffer (list_posts with metrics); not in this pull."]
    (out_dir / "latest.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))
    # A failed source is reported, not fatal; the huddle falls back to Windsor/FavStash for it.
    return 0


if __name__ == "__main__":
    sys.exit(main())
