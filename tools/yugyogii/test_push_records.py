"""push_records.py must save a brand new file, keep other people's changes, and do nothing when nothing changed."""
import json, os, subprocess, sys, tempfile
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), "push_records.py")
sh = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
d = tempfile.mkdtemp(); os.chdir(d)
sh("git", "init", "-q", "--bare", "-b", "main", "o.git"); sh("git", "clone", "-q", "o.git", "w"); os.chdir("w")
sh("git", "checkout", "-q", "-B", "main"); sh("git", "config", "user.email", "a@b"); sh("git", "config", "user.name", "a")
json.dump({"a": 1}, open("old.json", "w")); sh("git", "add", "."); sh("git", "commit", "-qm", "i"); sh("git", "push", "-q", "origin", "main")
json.dump({"v": "PASS"}, open("new.json", "w"))
assert "pushed" in sh(sys.executable, S, "m", "new.json")
json.dump({"a": 1, "b": 2}, open("old.json", "w"))
assert "pushed" in sh(sys.executable, S, "m", "old.json", "new.json")
assert "nothing new" in sh(sys.executable, S, "m", "old.json")
assert json.loads(sh("git", "show", "origin/main:new.json")) == {"v": "PASS"} and json.loads(sh("git", "show", "origin/main:old.json")) == {"a": 1, "b": 2}
# a sound report from a branch whose old copy has the same words: the whole new report wins, not a mix with main's
os.mkdir("sound"); R = "sound/x.json"; f = "./" + R
def put(sha, words): json.dump({"sha": sha, "words": words}, open(R, "w"))
put(1, "PASS"); sh("git", "add", "."); sh("git", "commit", "-qm", "r"); sh("git", "push", "-q", "origin", "main"); sh("git", "branch", "old")
put(2, "CHECK"); sh(sys.executable, S, "m", f)
sh("git", "checkout", "-q", "old"); put(2, "PASS")
assert "pushed" in sh(sys.executable, S, "m", f)
assert json.loads(sh("git", "show", "origin/main:" + R)) == {"sha": 2, "words": "PASS"}
print("ok")
