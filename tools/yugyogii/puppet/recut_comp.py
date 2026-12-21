#!/usr/bin/env python3
"""Make the composition for a re-cut episode (see recut.py) from the base composition.

    python recut_comp.py <new-episode-dir>

Reads <new-episode>/recut.json. Its "comp" block:
  {"base": "rnarak", "new": "rnarak2",
   "beats":  {"6": "b(6, [['...', 0.2]], ['...'])", ...},   # beats for inserted lines (index = new line index); may also replace a base beat
   "scenes": {"6": "  // ...\\n  ({t, k}) => (<g>...</g>),\\n"},  # scenes for inserted lines; a base scene is reused unless replaced here
   "make": "bubble: {line: 6, text: '...', y: 600}",            # extra makeRemake args (optional)
   "replace": [["old js", "new js"], ...]}                       # plain text swaps applied last (optional)
A seq entry may carry "scene": <base scene index> to reuse that picture (e.g. for half of a split line).
Base beats b(i, ...) and SKY keys L[i] are renumbered to the new line order; base lines that were dropped lose their
beat and scene. The base comp's file stays as it is (it may still be queued).
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def split_scenes(body):
    """Top-level entries of `const scenes = [ ... ];`, each starting at a '  // ' comment line."""
    parts, cur = [], []
    for line in body.splitlines(keepends=True):
        if line.startswith("  // ") and cur:
            parts.append("".join(cur))
            cur = []
        cur.append(line)
    if cur:
        parts.append("".join(cur))
    return parts


def main(ep):
    spec = json.load(open(os.path.join(ep, "recut.json")))
    c = spec["comp"]
    src = open(os.path.join(HERE, c["base"] + ".jsx")).read()
    seq = spec["seq"]
    new_of = {s["line"]: n for n, s in enumerate(seq) if "line" in s}
    n_new = len(seq)

    # beats
    a = src.index("  return [\n", src.index("const BEATS")) + len("  return [\n")
    z = src.index("  ];\n};", a)
    beats = {}
    for m in re.finditer(r"^    b\((\d+), .*?\),?$", src[a:z], re.M):
        i = int(m.group(1))
        if i in new_of:
            line = m.group(0).rstrip(",")
            beats[new_of[i]] = re.sub(r"^    b\(\d+, ", f"    b({new_of[i]}, ", line)
    # the long cuts' format: one object per line, {t: L[i], e: nx(i), pills: [[.., L[i] + d]], cap: [...]}
    objs = [m.group(0) for m in re.finditer(r"^    \{t: .*\},?$", src[a:z], re.M)]
    for i, line in enumerate(objs):
        if i in new_of:
            n = new_of[i]
            line = re.sub(r"L\[\d+\]", f"L[{n}]", line.rstrip(","))
            line = re.sub(r"e: (?:nx\(\d+\)|DUR \+ 1)", f"e: nx({n})", line)
            beats[n] = line
    for n, s in enumerate(seq):  # a lesson whose "हमारी सीख:" label was cut loses its label pill and "Our lesson:" too
        if (s.get("drop_prefix") or s.get("no_label")) and n in beats and str(n) not in c.get("beats", {}):
            b = re.sub(r"""\[(['"])हमारी सीख\1, [^\[\]]*(?:\[\d+\][^\[\]]*)?\], ?""", "", beats[n])
            b = re.sub(r"Our lesson: (\w)", lambda m: m.group(1).upper(), b)
            b = re.sub(r"""(['"])Our lesson: \1, ?""", "", b)  # 'Our lesson: ', {k: ...}
            # the spoken label is gone, so the lesson's first pill comes in at once (short pill offsets only)
            b = re.sub(r"""(\[\[(['"])[^'"]+\2, )\d+(?:\.\d+)?\]""", r"\g<1>0.2]", b, count=1)
            b = re.sub(r"""(pills: \[\[(['"])[^'"]+\2, L\[\d+\] \+ )\d+(?:\.\d+)?\]""", r"\g<1>0.2]", b, count=1)
            beats[n] = b
    for k, v in c.get("beats", {}).items():
        beats[int(k)] = "    " + v.strip().rstrip(",")
    missing = [n for n in range(n_new) if n not in beats]
    assert not missing, f"no beat for new lines {missing}"
    src = src[:a] + "".join(beats[n] + ",\n" for n in range(n_new)) + src[z:]

    # sky keys
    def sky(m):
        i = int(m.group(1))
        if i not in new_of:  # a dropped line: key on the next kept one
            i = min([j for j in new_of if j > i] or [max(new_of)])
        return f"L[{new_of[i]}]"
    m = re.search(r"const SKY = \(L\) => \[.*?\];", src)
    src = src[:m.start()] + re.sub(r"L\[(\d+)\]", sky, m.group(0)) + src[m.end():]

    # scenes
    a = src.index("const scenes = [\n") + len("const scenes = [\n")
    z = src.index("\n];\n", a) + 1
    base_scenes = split_scenes(src[a:z])
    out = []
    for n, s in enumerate(seq):
        if str(n) in c.get("scenes", {}):
            out.append(c["scenes"][str(n)].rstrip("\n") + "\n")
        elif "scene" in s:  # reuse another base scene (a line split in two, or the same picture again)
            out.append(base_scenes[s["scene"]])
        elif "line" in s:
            out.append(base_scenes[s["line"]])
        else:
            raise SystemExit(f"no scene for inserted line {n}")
    src = src[:a] + "".join(out) + src[z:]

    base_id, new_id = c["base"], c["new"]
    src = src.replace(f"import TIMING from './{base_id}.timing.json';", f"import TIMING from './{new_id}.timing.json';")
    src = src.replace(f"voice: '{base_id}'", f"voice: '{new_id}'" + (", " + c["make"] if c.get("make") else ""))
    src = src.replace(f'id="{base_id.upper()}"', f'id="{new_id.upper()}"').replace(f'id="{base_id.upper()}Thumb"', f'id="{new_id.upper()}Thumb"')
    for old, new in c.get("replace", []):
        assert old in src, f"replace target not found: {old[:60]}"
        src = src.replace(old, new)
    head = f"// Re-cut of {base_id}.jsx for episode {os.path.basename(os.path.abspath(ep))} (made by recut_comp.py from recut.json).\n"
    open(os.path.join(HERE, new_id + ".jsx"), "w").write(head + src)
    print(f"wrote {new_id}.jsx: {n_new} lines, {len(out)} scenes")


if __name__ == "__main__":
    main(sys.argv[1])
