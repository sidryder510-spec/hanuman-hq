#!/usr/bin/env python3
"""Cut the Instagram/Facebook reel out of a finished long cut: same take, same scenes, fewer lines.

    python reel_cut.py <new-episode-dir>

Reads <new-episode>/recut.json: the audio part is recut.py's (base, gap_s, seq, tail_s, lines_json); here also
  "comp": {"base": "ylneend", "new": "rlneend", "replace": [["old js", "new js"], ...]}
To change the length, change "seq" and run it again. For comps written one beat and one scene per line (y*.jsx from 6 Jan 2027 on);
older comps use recut_comp.py. Writes audio/, lines.json, puppet.txt and tools/yugyogii/puppet/<new>.jsx.
"""
import json
import os
import re
import sys

import recut

HERE = os.path.dirname(os.path.abspath(__file__))


def cut_comp(src, keep, base, new, replace=()):
    head, story = src.split("\n// story\n", 1)
    a = story.index("  return [\n") + len("  return [\n")
    z = story.index("\n  ];\n};", a)
    beats = story[a:z].split("\n")
    s0 = story.index("const scenes = [\n") + len("const scenes = [\n")
    s1 = story.index("\n];\n", s0)
    scenes = story[s0:s1].split("\n")
    assert len(beats) == len(scenes), f"{len(beats)} beats, {len(scenes)} scenes: one of each per line expected"
    assert keep[0] == 0 and keep[-1] == len(beats) - 1, "a reel keeps the hook and the comment question"
    new_of = {old: n for n, old in enumerate(keep)}
    out = []
    for n, old in enumerate(keep):
        b = beats[old]
        b = re.sub(r"\bB\(%d," % old, "B(%d," % n, b)
        b = re.sub(r"\bP\(%d," % old, "P(%d," % n, b)
        out.append(re.sub(r"L\[%d\]" % old, "L[%d]" % n, b))
    line = re.search(r"const SKY = \(L\) => \[(.*)\];", story)
    keys = [(0 if t == "0" else int(t[2:-1]), c) for t, c in re.findall(r"\[(0|L\[\d+\]), \.\.\.(\w+)\]", line.group(1))]
    sky, last = [], None
    for n, old in enumerate(keep):
        c = [c for i, c in keys if i <= old][-1]
        if c != last:
            sky.append(f"[{'0' if n == 0 else f'L[{n}]'}, ...{c}]")
            last = c
    story = story[:a] + "\n".join(out) + story[z:s0] + "\n".join(scenes[i] for i in keep) + story[s1:]
    story = story.replace(line.group(0), f"const SKY = (L) => [{', '.join(sky)}];")
    m = re.search(r" bubble: \{line: (\d+),[^}]*\},", story)
    share = int(m.group(1))
    story = story.replace(m.group(0), m.group(0).replace(f"line: {share}", f"line: {new_of[share]}") if share in new_of else "")
    txt = head + "\n// story\n" + story
    txt = txt.replace(base, new).replace(base.upper(), new.upper()).replace("सब्सक्राइब कीजिए'", "फ़ॉलो कीजिए'")
    txt = f"// Reel cut of {base}.jsx, made by reel_cut.py from recut.json: edit the base comp or the spec, not this file.\n" + txt
    for x, y in replace:
        assert txt.count(x) == 1, (x, txt.count(x))
        txt = txt.replace(x, y)
    return txt


def main(ep):
    spec = json.load(open(os.path.join(ep, "recut.json")))
    c = spec["comp"]
    recut.main(ep)
    keep = [s.get("scene", s.get("line")) for s in spec["seq"]]  # a newly voiced line ("insert") names the scene it is shown with
    src = open(os.path.join(HERE, c["base"] + ".jsx")).read()
    open(os.path.join(HERE, c["new"] + ".jsx"), "w").write(cut_comp(src, keep, c["base"], c["new"], c.get("replace", ())))
    open(os.path.join(ep, "puppet.txt"), "w").write(c["new"] + "\n")


if __name__ == "__main__":
    main(sys.argv[1])
