#!/usr/bin/env python3
"""Keep the kit consistent with itself. No dependencies beyond PyYAML.

Checks:
  1. every agent file has frontmatter with a matching name, a description
     and a tools or disallowedTools list;
  2. every agent and every skill is named where an owner looks for them
     (both READMEs, the plugin README, the start skill, the CLAUDE.md section,
     the playbook's team table);
  3. the counts in words agree with the files ("seven agents", "nine skills");
  4. the version agrees across plugin.json, the playbook and the CHANGELOG;
  5. words retired in earlier versions are gone;
  6. every relative markdown link resolves.

Usage: python3 tools/check-consistency.py   (from the repository root)
"""
import json, pathlib, re, sys
import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
P = ROOT / "plugins" / "product-team"
problems = []
def bad(msg): problems.append(msg)
def read(path): return path.read_text(encoding="utf-8")

NUMBERS = {5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten", 11: "eleven"}
HEBREW = {"tony": "טוני", "may": "מאי", "bobby": "בובי", "carmela": "כרמלה",
          "christopher": "כריסטופר", "mike": "מייק", "adriana": "אדריאנה"}

# 1 · agent frontmatter
agents = []
for f in sorted((P / "agents").glob("*.md")):
    m = re.match(r"---\n(.*?)\n---\n", read(f), re.S)
    if not m:
        bad(f"{f.relative_to(ROOT)}: no frontmatter"); continue
    fm = yaml.safe_load(m.group(1)) or {}
    if fm.get("name") != f.stem: bad(f"{f.relative_to(ROOT)}: name must be '{f.stem}'")
    if not fm.get("description"): bad(f"{f.relative_to(ROOT)}: no description")
    if not (fm.get("tools") or fm.get("disallowedTools")):
        bad(f"{f.relative_to(ROOT)}: no tools or disallowedTools")
    agents.append(f.stem)
skills = sorted(d.name for d in (P / "skills").iterdir() if (d / "SKILL.md").exists())

# 2 · named where owners look
where_agents = [ROOT / "README.md", P / "README.md", P / "templates" / "playbook.md",
                P / "templates" / "claude-md-section.md", P / "skills" / "start" / "SKILL.md"]
for doc in where_agents:
    text = read(doc).lower()
    for a in agents:
        if a not in text: bad(f"{doc.relative_to(ROOT)}: agent '{a}' is not mentioned")
he = read(ROOT / "README.he.md")
for a in agents:
    if a in HEBREW and HEBREW[a] not in he: bad(f"README.he.md: agent '{a}' ({HEBREW[a]}) is not mentioned")
    if a not in HEBREW: bad(f"tools/check-consistency.py: add the Hebrew name of '{a}'")
where_skills = [ROOT / "README.md", ROOT / "README.he.md", P / "README.md",
                P / "skills" / "start" / "SKILL.md", P / "templates" / "claude-md-section.md"]
for doc in where_skills:
    text = read(doc)
    for s in skills:
        if s == "kickoff" and doc.name == "claude-md-section.md": continue  # written by kickoff itself
        if f"product-team:{s}" not in text and f"`{s}`" not in text:
            bad(f"{doc.relative_to(ROOT)}: skill '{s}' is not mentioned")

# 3 · counts in words
na, ns = NUMBERS.get(len(agents)), NUMBERS.get(len(skills))
plugin = json.loads(read(P / ".claude-plugin" / "plugin.json"))
market = json.loads(read(ROOT / ".claude-plugin" / "marketplace.json"))
for label, text in [("plugin.json description", plugin["description"]),
                    ("marketplace.json description", market["description"])]:
    if na and f"{na}-agent" not in text.lower(): bad(f"{label}: should say '{na}-agent'")
for doc in [ROOT / "README.md", P / "README.md", ROOT / "README.he.md", P / "skills" / "start" / "SKILL.md",
            P / "templates" / "claude-md-section.md", ROOT / "TROUBLESHOOTING.md"]:
    text = read(doc).lower()
    for n, word in NUMBERS.items():
        if n != len(agents) and re.search(rf"\b{word}[ -](ai )?agents?\b", text):
            bad(f"{doc.relative_to(ROOT)}: says '{word} agents', the kit has {na}")
        if n != len(skills) and re.search(rf"\b{word} skills\b", text):
            bad(f"{doc.relative_to(ROOT)}: says '{word} skills', the kit has {ns}")

# 4 · versions
version = plugin["version"]
pb = re.search(r"Playbook version:\s*([0-9.]+)", read(P / "templates" / "playbook.md"))
if not pb or pb.group(1) != version: bad(f"playbook.md: 'Playbook version' should be {version}")
cl = re.search(r"^## ([0-9.]+)", read(ROOT / "CHANGELOG.md"), re.M)
if not cl or cl.group(1) != version: bad(f"CHANGELOG.md: the newest section should be {version}")
for entry in market["plugins"]:
    if "version" in entry: bad("marketplace.json: keep the version in plugin.json only")

# 5 · retired words (the kit's own files, not the examples or the history)
RETIRED = {r"standard lane": "the lane is called 'normal' since 2.4",
           r"checkpoints\.md": "checkpoints are tags since 2.4"}
live = [p for p in ROOT.rglob("*.md") if ".git" not in p.parts and "examples" not in p.parts
        and p.name not in ("CHANGELOG.md", "RESEARCH.md") and "decisions" not in p.parts]
for doc in live:
    text = read(doc)
    for pat, why in RETIRED.items():
        if re.search(pat, text, re.I): bad(f"{doc.relative_to(ROOT)}: '{pat}' ({why})")

# 6 · relative links
LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")
for doc in [p for p in ROOT.rglob("*.md") if ".git" not in p.parts]:
    text = re.sub(r"```.*?```", "", read(doc), flags=re.S)
    for target in LINK.findall(text):
        if re.match(r"^(https?:|mailto:|#)", target) or "{" in target or "<" in target: continue
        path = target.split("#")[0]
        if path and not (doc.parent / path).exists():
            bad(f"{doc.relative_to(ROOT)}: link to '{target}' does not resolve")

if problems:
    print("\n".join(problems)); print(f"\n{len(problems)} problem(s)"); sys.exit(1)
print(f"consistent: {len(agents)} agents, {len(skills)} skills, version {version}, links resolve")
