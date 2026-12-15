#!/usr/bin/env python3
"""Check every SKILL.md against the Agent Skills spec (agentskills.io) and
Anthropic's skill-authoring guidance. No dependencies beyond PyYAML.

Usage: python3 tools/check-skills.py [plugins/product-team/skills]
"""
import re, sys, pathlib
import yaml

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "plugins/product-team/skills")
NAME = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
problems, n = [], 0
for skill in sorted(p for p in root.iterdir() if p.is_dir()):
    n += 1
    f = skill / "SKILL.md"
    if not f.exists():
        problems.append(f"{skill.name}: no SKILL.md"); continue
    text = f.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        problems.append(f"{skill.name}: no frontmatter"); continue
    fm = yaml.safe_load(m.group(1)) or {}
    name, desc = fm.get("name", ""), fm.get("description", "")
    def bad(msg): problems.append(f"{skill.name}: {msg}")
    if not name: bad("name is missing")
    elif len(name) > 64 or not NAME.match(name): bad("name must be 1-64 lowercase letters, digits and single hyphens")
    elif name != skill.name: bad("name must match the folder name")
    if any(w in name for w in ("anthropic", "claude")): bad("name must not contain 'anthropic' or 'claude'")
    if not desc: bad("description is missing")
    elif len(desc) > 1024: bad(f"description is {len(desc)} chars (max 1024)")
    elif not re.search(r"\buse (when|before|once|after)\b", desc.lower()): bad("description should say when to use it ('Use when ...')")
    if re.search(r"<[^>]+>", desc): bad("description must not contain XML tags")
    if "compatibility" in fm and len(str(fm["compatibility"])) > 500: bad("compatibility is over 500 chars")
    body = text[m.end():]
    if body.count("\n") > 500: bad("body is over 500 lines; move detail to references/")
    for ref in re.findall(r"`((?:\.\./)*[\w./-]+\.md)`", body):
        if ref.startswith(("../", "references/")) and not (skill / ref).exists():
            bad(f"points to {ref}, which does not exist")
print(f"{n} skills checked")
for p in problems: print("  -", p)
sys.exit(1 if problems else 0)
