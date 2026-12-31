"""Commit and push record files (JSON lists/dicts) without losing a merge race.

Usage: python tools/yugyogii/push_records.py "<commit message>" file1.json [file2.json ...]

A plain `git pull --rebase` fails when another workflow appended to the same
JSON file at the same spot. Here we keep our copies, reset to the latest
origin/main, union each file with ours (dict: keys merged, ours wins; list:
order kept, new items appended) and push; up to 6 tries.
"""
import json, subprocess, sys, time

def sh(*a, check=True):
    return subprocess.run(a, check=check, capture_output=True, text=True)

def union(base, theirs, ours):
    """Apply only what we changed since base onto theirs."""
    if isinstance(theirs, dict) and isinstance(ours, dict):
        b = base if isinstance(base, dict) else {}
        out = dict(theirs)
        out.update({k: v for k, v in ours.items() if b.get(k, object()) != v})
        return out
    if isinstance(theirs, list) and isinstance(ours, list):
        b = base if isinstance(base, list) else []
        key = next((k for k in ("match", "id") if all(isinstance(x, dict) and k in x for x in theirs + ours)), None)
        if key:
            # thumbs.json (match) and the queues (id): one item per key; only items we changed are ours
            bm = {x[key]: x for x in b}
            mine = {x[key]: x for x in ours if bm.get(x[key]) != x}
            out = [mine.pop(x[key], x) for x in theirs]
            return out + [x for x in ours if x[key] in mine]
        out = list(theirs)
        for x in ours:
            if x not in out and x not in b: out.append(x)
        return out
    return ours

def main():
    msg, files = sys.argv[1], sys.argv[2:]
    ours, base = {}, {}
    for f in files:
        try: ours[f] = (open(f).read(), json.load(open(f)))
        except FileNotFoundError: continue
        r = sh("git", "show", f"HEAD:{f}", check=False)
        base[f] = json.loads(r.stdout) if r.returncode == 0 else None
    for i in range(6):
        sh("git", "fetch", "-q", "origin", "main")
        sh("git", "reset", "-q", "--hard", "origin/main")
        changed = []
        for f, (raw, data) in ours.items():
            r = sh("git", "show", f"HEAD:{f}", check=False)  # not the disk: a new file of ours survives the reset there
            theirs = json.loads(r.stdout) if r.returncode == 0 else None
            # a sound report is one verdict on one file: mixing two runs would put one run's words on the other's sha
            new = data if theirs is None or "/sound/" in f else union(base[f], theirs, data)
            if new != theirs:
                lines = raw.split("\n")
                ind = (len(lines[1]) - len(lines[1].lstrip(" "))) if len(lines) > 1 and lines[1].strip() else 1
                open(f, "w").write(json.dumps(new, ensure_ascii=False, indent=ind) + "\n")
                changed.append(f)
        if not changed:
            print("records: nothing new"); return
        sh("git", "add", *changed)
        sh("git", "commit", "-q", "-m", msg)
        if sh("git", "push", "-q", "origin", "HEAD:main", check=False).returncode == 0:
            print("records pushed:", " ".join(changed)); return
        time.sleep(4 * (i + 1))
    sys.exit("records: push failed 6 times")

if __name__ == "__main__":
    main()
