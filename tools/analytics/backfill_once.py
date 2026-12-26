"""One-off: rebuild a missed day's pull. python backfill_once.py 2026-12-25 (dated windows are that day's; lifetime counts are the run day's)."""
import datetime as dt, json, pathlib, sys
import pull

day = dt.date.fromisoformat(sys.argv[1])
out = {"date_ist": day.isoformat(), "backfilled": f"pulled {dt.datetime.now(pull.IST):%Y-%m-%d %H:%M} IST: dated windows end as on this day; subscriber, follower and lifetime post counts are from the pull time",
       "youtube": {}, "meta": {}, "skipped": [], "failed": []}
for group, names, fn in (("youtube", pull.YOUTUBE, pull.pull_youtube), ("meta", pull.META, pull.pull_meta)):
    for name, env in names.items():
        tok = pull.secret(env)
        if not tok:
            out["skipped"].append(f"{group} {name} (no {env})"); continue
        try:
            out[group][name] = fn(tok, day)
        except Exception as e:
            out["failed"].append(f"{group} {name}: {type(e).__name__}")
pathlib.Path(f"data/analytics/{day}.json").write_text(json.dumps(out, indent=1, default=str))
print({g: list(out[g]) for g in ("youtube", "meta")}, out["skipped"], out["failed"])
