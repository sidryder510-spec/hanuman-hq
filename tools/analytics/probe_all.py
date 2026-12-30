"""One-off, branch only (30 Dec 2026): ask the platforms once for every documented metric. Read-only. Prints and saves what answers."""
import datetime as dt, json, os, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, "tools/analytics")
import requests
from pull import google_access_token, YTA, YTD, YTR

today = dt.date.today(); out = {}
def short(x, n=700): return json.dumps(x, ensure_ascii=False)[:n]

# ---- Meta
T = os.environ["META_PUBLISH_TOKEN_YUGYOGI"]; G = "https://graph.facebook.com/v27.0"; PAGE = "1500039859851414"
def g(path, **p):
    r = requests.get(f"{G}/{path}", params={**p, "access_token": T}, timeout=60); return r.json()
def ans(j):
    if "error" in j: return "ERR " + j["error"].get("message", "")[:220]
    d = j.get("data")
    if d == []: return "EMPTY"
    return short(d)
IG = g(PAGE, fields="instagram_business_account")["instagram_business_account"]["id"]
vids = g(f"{PAGE}/videos", fields="id,created_time,length,views,post_id,title", limit=100).get("data", [])
big = max(vids, key=lambda v: v.get("views", 0)); out["fb_videos"] = vids; out["fb_big"] = big
new = [v for v in vids if v.get("views", 0) > 50][:1] or vids[:1]
V = """total_video_ad_break_ad_cpm total_video_ad_break_ad_impressions total_video_ad_break_earnings creator_monetization_qualified_views blue_reels_play_count fb_reels_replay_count fb_reels_total_plays post_impressions_unique post_video_avg_time_watched post_video_followers post_video_likes_by_reaction_type post_video_retention_graph post_video_social_actions post_video_view_time total_video_views total_video_views_unique total_video_views_autoplayed total_video_views_clicked_to_play total_video_views_organic total_video_views_organic_unique total_video_views_paid total_video_views_paid_unique total_video_views_sound_on total_video_complete_views total_video_complete_views_unique total_video_complete_views_auto_played total_video_complete_views_clicked_to_play total_video_complete_views_organic total_video_complete_views_organic_unique total_video_complete_views_paid total_video_complete_views_paid_unique total_video_10s_views total_video_10s_views_unique total_video_10s_views_auto_played total_video_10s_views_clicked_to_play total_video_10s_views_organic total_video_10s_views_paid total_video_10s_views_sound_on total_video_15s_views total_video_60s_excludes_shorter_views total_video_retention_graph total_video_retention_graph_autoplayed total_video_retention_graph_clicked_to_play total_video_avg_time_watched total_video_view_total_time total_video_view_total_time_organic total_video_view_total_time_paid total_video_impressions total_video_impressions_unique total_video_impressions_paid_unique total_video_impressions_paid total_video_impressions_organic_unique total_video_impressions_organic total_video_impressions_viral_unique total_video_impressions_viral total_video_impressions_fan_unique total_video_impressions_fan total_video_impressions_fan_paid_unique total_video_impressions_fan_paid total_video_stories_by_action_type total_video_reactions_by_type_total total_video_view_time_by_age_bucket_and_gender total_video_view_time_by_region_id total_video_views_by_distribution_type total_video_view_time_by_distribution_type total_video_view_total_time_live total_video_views_by_country_id total_video_views_live total_video_views_by_age_bucket_and_gender total_video_views_gender_male total_video_views_gender_female total_video_views_live_clicked_to_play total_video_views_gender_male_live total_video_views_live_autoplayed total_video_views_gender_female_live has_total_video_views_by_publisher_platform_type total_video_30s_views""".split()
POST = """post_clicks post_clicks_by_type post_impressions post_impressions_unique post_impressions_paid post_impressions_paid_unique post_impressions_fan post_impressions_fan_unique post_impressions_organic post_impressions_organic_unique post_impressions_viral post_impressions_viral_unique post_impressions_nonviral post_impressions_nonviral_unique post_media_view post_total_media_view_unique post_reactions_like_total post_reactions_love_total post_reactions_wow_total post_reactions_haha_total post_reactions_sorry_total post_reactions_anger_total post_reactions_by_type_total post_video_complete_views_30s_autoplayed post_video_complete_views_30s_clicked_to_play post_video_complete_views_30s_organic post_video_complete_views_30s_paid post_video_complete_views_30s_unique post_video_avg_time_watched post_video_complete_views_organic post_video_complete_views_organic_unique post_video_complete_views_paid post_video_complete_views_paid_unique post_video_retention_graph post_video_retention_graph_clicked_to_play post_video_retention_graph_autoplayed post_video_views_organic post_video_views_organic_unique post_video_views_paid post_video_views_paid_unique post_video_length post_video_views post_video_views_unique post_video_views_autoplayed post_video_views_clicked_to_play post_video_views_15s post_video_views_60s_excludes_shorter post_video_views_10s post_video_views_10s_unique post_video_views_10s_autoplayed post_video_views_10s_clicked_to_play post_video_views_10s_organic post_video_views_10s_paid post_video_views_10s_sound_on post_video_views_sound_on post_video_view_time post_video_view_time_organic post_video_view_time_by_age_bucket_and_gender post_video_view_time_by_region_id post_video_views_by_distribution_type post_video_view_time_by_distribution_type post_video_view_time_by_country_id post_video_views_live post_video_social_actions_count_unique post_video_live_current_viewers post_video_15s_to_60s_excludes_shorter_views_rate post_video_views_by_live_status post_activity_by_action_type post_activity_by_action_type_unique post_video_ad_break_ad_impressions post_video_ad_break_earnings post_video_ad_break_ad_cpm creator_monetization_qualified_views content_monetization_earnings monetization_approximate_earnings""".split()
PG = """page_tab_views_login_top_unique page_tab_views_login_top page_tab_views_logout_top page_total_actions page_post_engagements page_fan_adds_by_paid_non_paid_unique page_lifetime_engaged_followers_unique page_daily_follows page_daily_follows_unique page_daily_unfollows_unique page_follows page_impressions page_impressions_unique page_impressions_paid page_impressions_paid_unique page_impressions_viral page_impressions_viral_unique page_impressions_nonviral page_impressions_nonviral_unique page_media_view page_total_media_view_unique page_posts_impressions page_posts_impressions_unique page_posts_impressions_paid page_posts_impressions_paid_unique page_posts_impressions_organic_unique page_posts_served_impressions_organic_unique page_posts_impressions_viral page_posts_impressions_viral_unique page_posts_impressions_nonviral page_posts_impressions_nonviral_unique page_actions_post_reactions_like_total page_actions_post_reactions_love_total page_actions_post_reactions_wow_total page_actions_post_reactions_haha_total page_actions_post_reactions_sorry_total page_actions_post_reactions_anger_total page_actions_post_reactions_total page_fans page_fans_locale page_fans_city page_fans_country page_fan_adds page_fan_adds_unique page_fan_removes page_fan_removes_unique page_video_views page_video_views_by_uploaded_hosted page_video_views_paid page_video_views_organic page_video_views_by_paid_non_paid page_video_views_autoplayed page_video_views_click_to_play page_video_views_unique page_video_repeat_views page_video_complete_views_30s page_video_complete_views_30s_paid page_video_complete_views_30s_organic page_video_complete_views_30s_autoplayed page_video_complete_views_30s_click_to_play page_video_complete_views_30s_unique page_video_complete_views_30s_repeat_views page_video_views_10s page_video_views_10s_paid page_video_views_10s_organic page_video_views_10s_autoplayed page_video_views_10s_click_to_play page_video_views_10s_unique page_video_views_10s_repeat page_video_view_time page_uploaded_3s_to_15s_views_rate page_uploaded_views_15s_count page_uploaded_views_60s_excludes_shorter_unique_count_by_is_60s_returning_viewer page_views_total page_daily_video_ad_break_ad_impressions_by_crosspost_status page_daily_video_ad_break_cpm_by_crosspost_status page_daily_video_ad_break_earnings_by_crosspost_status creator_monetization_qualified_views content_monetization_earnings monetization_approximate_earnings""".split()
MEDIA = """clips_replays_count comments crossposted_views facebook_views follows ig_reels_aggregated_all_plays_count ig_reels_avg_watch_time ig_reels_video_view_total_time impressions likes navigation plays profile_activity profile_visits reach reels_skip_rate replies reposts saved shares total_interactions views total_comments total_likes total_views video_views""".split()
ACC = """accounts_engaged comments engaged_audience_demographics reached_audience_demographics follows_and_unfollows follower_demographics impressions likes profile_links_taps reach replies reposts saves shares total_interactions views profile_views website_clicks email_contacts phone_call_clicks text_message_clicks get_directions_clicks follower_count online_followers""".split()
since = (today - dt.timedelta(days=7)).isoformat(); until = today.isoformat()
media = g(f"{IG}/media", fields="id,media_type,media_product_type,timestamp,like_count,comments_count", limit=100).get("data", [])
out["ig_media"] = media
reels = [m for m in media if m["media_product_type"] == "REELS"]; feed = [m for m in media if m["media_product_type"] == "FEED"]
for m in reels: pass
post = big.get("post_id"); post = post if post and "_" in str(post) else f"{PAGE}_{post}"; out["fb_post"] = post
jobs = {}
for m in V: jobs["fb_video", m, "big"] = (f"{big['id']}/video_insights", {"metric": m})
for v in new:
    for m in ("post_video_retention_graph", "total_video_retention_graph"): jobs["fb_video", m, "small"] = (f"{v['id']}/video_insights", {"metric": m})
for m in POST: jobs["fb_post", m, "big"] = (f"{post}/insights", {"metric": m})
for m in PG: jobs["fb_page", m, "day"] = (f"{PAGE}/insights", {"metric": m, "period": "day", "since": since, "until": until})
for b in ("is_from_ads", "is_from_followers"):
    jobs["fb_page", "page_media_view", b] = (f"{PAGE}/insights", {"metric": "page_media_view", "period": "day", "since": since, "until": until, "breakdown": b})
    jobs["fb_post", "post_media_view", b] = (f"{post}/insights", {"metric": "post_media_view", "breakdown": b})
for m in MEDIA:
    jobs["ig_media", m, "reel"] = (f"{reels[0]['id']}/insights", {"metric": m})
    jobs["ig_media", m, "reel old"] = (f"{reels[-1]['id']}/insights", {"metric": m})
    if feed: jobs["ig_media", m, "feed"] = (f"{feed[0]['id']}/insights", {"metric": m})
for m in ACC:
    if "demographics" in m:
        for b in ("age", "gender", "city", "country"):
            for tf in ("this_month", "this_week"): jobs["ig_account", m, f"{b}/{tf}"] = (f"{IG}/insights", {"metric": m, "period": "lifetime", "metric_type": "total_value", "timeframe": tf, "breakdown": b})
    elif m == "online_followers": jobs["ig_account", m, "lifetime"] = (f"{IG}/insights", {"metric": m, "period": "lifetime", "since": since, "until": until})
    else:
        jobs["ig_account", m, "total"] = (f"{IG}/insights", {"metric": m, "period": "day", "metric_type": "total_value", "since": since, "until": until})
        for b in {"comments": ["media_product_type"], "follows_and_unfollows": ["follow_type"], "likes": ["media_product_type"], "profile_links_taps": ["contact_button_type"], "reach": ["media_product_type", "follow_type"], "saves": ["media_product_type"], "shares": ["media_product_type"], "total_interactions": ["media_product_type"], "views": ["follow_type", "media_product_type"]}.get(m, []):
            jobs["ig_account", m, b] = (f"{IG}/insights", {"metric": m, "period": "day", "metric_type": "total_value", "since": since, "until": until, "breakdown": b})
for m in ("follower_count", "reach"): jobs["ig_account", m, "series"] = (f"{IG}/insights", {"metric": m, "period": "day", "since": since, "until": until})
jobs["fb_node", "video fields", ""] = (big["id"], {"fields": "id,title,description,created_time,length,views,post_views,icon,is_crosspost_video,is_crossposting_eligible,published,status,content_category,content_tags,custom_labels,embeddable,universal_video_id,privacy,likes.summary(true).limit(0),comments.summary(true).limit(0)"})
jobs["fb_node", "post fields", ""] = (post, {"fields": "shares,reactions.summary(true).limit(0),comments.summary(true).limit(0),created_time,status_type,is_eligible_for_promotion"})
jobs["fb_node", "page fields", ""] = (PAGE, {"fields": "name,followers_count,fan_count,talking_about_count,were_here_count,new_like_count,rating_count,overall_star_rating,category,has_transitioned_to_new_page_experience,verification_status"})
jobs["fb_node", "stories", ""] = (f"{PAGE}/stories", {}); jobs["ig_node", "stories", ""] = (f"{IG}/stories", {})
jobs["ig_node", "account fields", ""] = (IG, {"fields": "followers_count,follows_count,media_count,name,username,biography,website,profile_picture_url,has_profile_pic"})
jobs["ig_node", "reel fields", ""] = (reels[0]["id"], {"fields": "id,like_count,comments_count,view_count,is_comment_enabled,is_shared_to_feed,media_product_type,boost_eligibility_info,timestamp,permalink,shortcode,alt_text,copyright_check_information"})
jobs["token", "scopes", ""] = ("debug_token", {"input_token": T})
def run(kv):
    k, (path, p) = kv
    try: j = g(path, **p)
    except Exception as e: return k, "EXC " + type(e).__name__
    return k, (short({a: b for a, b in j.get("data", {}).items() if a in ("scopes", "is_valid", "type")}) if k[0] == "token" else short(j) if k[0].endswith("node") and "error" not in j else ans(j))
with ThreadPoolExecutor(8) as ex:
    for k, a in ex.map(run, jobs.items()): out.setdefault("meta", {})[" | ".join(k)] = a

# ---- YouTube
tok = google_access_token(os.environ["YT_REFRESH_TOKEN_YUGYOGII"]); H = {"Authorization": f"Bearer {tok}"}
S28, END = (today - dt.timedelta(days=28)).isoformat(), (today - dt.timedelta(days=1)).isoformat()
def yt(metrics, start=S28, **p):
    r = requests.get(YTA, headers=H, timeout=60, params={"ids": "channel==MINE", "startDate": start, "endDate": END, "metrics": metrics, **p}); j = r.json()
    return "ERR " + j["error"]["message"][:220] if "error" in j else short(j.get("rows") or "EMPTY")
YM = """engagedViews views redViews comments likes dislikes videosAddedToPlaylists videosRemovedFromPlaylists shares estimatedMinutesWatched estimatedRedMinutesWatched averageViewDuration averageViewPercentage annotationClickThroughRate annotationCloseRate annotationImpressions annotationClickableImpressions annotationClosableImpressions annotationClicks annotationCloses cardClickRate cardTeaserClickRate cardImpressions cardTeaserImpressions cardClicks cardTeaserClicks subscribersGained subscribersLost estimatedRevenue estimatedAdRevenue grossRevenue estimatedRedPartnerRevenue monetizedPlaybacks playbackBasedCpm adImpressions cpm membershipsCancellationSurveyResponses videoThumbnailImpressions videoThumbnailImpressionsClickRate uniqueViewers""".split()
DOG = "px5nr9FdlNs"; three = "engagedViews,views,estimatedMinutesWatched"
Y = {f"metric {m}": lambda m=m: yt(m, start="2020-01-01") for m in YM}
Y |= {"uniques by day": lambda: yt("uniques,views", dimensions="day"), "uniques by month": lambda: yt("uniques,views", start="2026-11-01", dimensions="month"),
 "uniques by month (to month start)": lambda: requests.get(YTA, headers=H, params={"ids": "channel==MINE", "startDate": "2026-11-01", "endDate": "2026-12-01", "metrics": "uniques,views", "dimensions": "month"}).text[:400],
 "playbackLocationType": lambda: yt(three, dimensions="insightPlaybackLocationType"), "playbackLocationDetail": lambda: yt(three, dimensions="insightPlaybackLocationDetail", filters="insightPlaybackLocationType==EMBEDDED", sort="-views", maxResults="25"),
 "youtubeProduct": lambda: yt("engagedViews,views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage", dimensions="youtubeProduct"), "liveOrOnDemand": lambda: yt(three, dimensions="liveOrOnDemand"),
 "device+os": lambda: yt(three, dimensions="deviceType,operatingSystem", sort="-views"), "device by video": lambda: yt(three, dimensions="deviceType", filters=f"video=={DOG}"),
 "province": lambda: yt("views", dimensions="province", filters="country==US"), "dma": lambda: yt("views", dimensions="dma", filters="country==US", sort="-views"),
 "month": lambda: yt("views,engagedViews", start="2026-11-01", dimensions="month"), "continent": lambda: yt("views", filters="continent==142"), "subContinent": lambda: yt("views", filters="subContinent==034"),
 "age by video+gender": lambda: yt("viewerPercentage", start="2020-01-01", dimensions="ageGroup,gender", filters=f"video=={DOG}"), "gender": lambda: yt("viewerPercentage", dimensions="gender"),
 "cancellation reason": lambda: yt("membershipsCancellationSurveyResponses", dimensions="membershipsCancellationSurveyReason"), "adType": lambda: yt("grossRevenue,adImpressions,cpm", dimensions="adType"),
 "concurrent": lambda: yt("averageConcurrentViewers,peakConcurrentViewers", filters=f"video=={DOG}"),
 "sharing by video": lambda: yt("shares", start="2020-01-01", dimensions="sharingService", filters=f"video=={DOG}", sort="-shares"),
 "city by video": lambda: yt("views", start="2020-01-01", dimensions="city", filters=f"video=={DOG}", sort="-views", maxResults="10"),
 "all metrics by video": lambda: yt("engagedViews,views,redViews,comments,likes,dislikes,videosAddedToPlaylists,videosRemovedFromPlaylists,shares,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,cardImpressions,cardClicks,subscribersGained,subscribersLost", start="2020-01-01", dimensions="video", sort="-views", maxResults="200"),
 "retention subscribed": lambda: yt("audienceWatchRatio", start="2020-01-01", dimensions="elapsedVideoTimeRatio", filters=f"video=={DOG};subscribedStatus==SUBSCRIBED"),
 "retention unsubscribed": lambda: yt("audienceWatchRatio", start="2020-01-01", dimensions="elapsedVideoTimeRatio", filters=f"video=={DOG};subscribedStatus==UNSUBSCRIBED"),
 "retention organic": lambda: yt("audienceWatchRatio", start="2020-01-01", dimensions="elapsedVideoTimeRatio", filters=f"video=={DOG};audienceType==ORGANIC"),
 "playlist in": lambda: yt("playlistViews,playlistStarts,viewsPerPlaylistStart,averageTimeInPlaylist,playlistSaves,playlistEstimatedMinutesWatched,playlistAverageViewDuration", start="2020-01-01", dimensions="playlist", sort="-playlistViews", maxResults="10"),
 "playlist in total": lambda: yt("playlistViews,playlistStarts,viewsPerPlaylistStart,averageTimeInPlaylist,playlistSaves,playlistEstimatedMinutesWatched,playlistAverageViewDuration", start="2020-01-01", filters="isCurated==1")}
for t in "PLAYLIST SUBSCRIBER YT_CHANNEL YT_OTHER_PAGE RELATED_VIDEO SHORTS HASHTAGS SOUND_PAGE NOTIFICATION END_SCREEN SHORTS_CONTENT_LINKS VIDEO_REMIXES ADVERTISING NO_LINK_OTHER".split():
    Y[f"traffic detail {t}"] = lambda t=t: yt("views", start="2020-01-01", dimensions="insightTrafficSourceDetail", filters=f"insightTrafficSourceType=={t}", sort="-views", maxResults="10")
def d(url, **p):
    r = requests.get(url, headers=H, params=p, timeout=60).json(); return short(r, 2500)
Y |= {"reporting report types": lambda: d(f"{YTR}/reportTypes", pageSize=100, includeSystemManaged="true"),
 "data video": lambda: d(f"{YTD}/videos", id=DOG, part="contentDetails,status,statistics,player,topicDetails,recordingDetails,fileDetails,processingDetails,suggestions,localizations,paidProductPlacementDetails,liveStreamingDetails"),
 "data channel": lambda: d(f"{YTD}/channels", mine="true", part="snippet,contentDetails,statistics,topicDetails,status,brandingSettings,localizations"),
 "data channel audit": lambda: d(f"{YTD}/channels", mine="true", part="auditDetails"), "data channelSections": lambda: d(f"{YTD}/channelSections", mine="true", part="snippet,contentDetails"),
 "data captions": lambda: d(f"{YTD}/captions", videoId=DOG, part="snippet"), "data activities": lambda: d(f"{YTD}/activities", mine="true", part="snippet,contentDetails", maxResults=3), "data groups": lambda: d("https://youtubeanalytics.googleapis.com/v2/groups", mine="true")}
def runy(kv):
    try: return kv[0], kv[1]()
    except Exception as e: return kv[0], "EXC " + str(e)[:200]
with ThreadPoolExecutor(6) as ex: out["youtube"] = dict(ex.map(runy, Y.items()))
json.dump(out, open("data/analytics/metric-probe-2026-12-30.json", "w"), ensure_ascii=False, indent=1)
print(len(jobs), "meta", len(Y), "youtube")
