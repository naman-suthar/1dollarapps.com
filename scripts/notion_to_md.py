#!/usr/bin/env python3
"""Prints a public Notion page (notion.site link) as Markdown, for moving privacy policies here.

  python3 scripts/notion_to_md.py <notion.site URL> > /tmp/policy.md
"""
import json
import re
import sys
import urllib.request

url = sys.argv[1].split("?")[0]
pid = re.search(r"([0-9a-f]{32})$", url).group(1)
pid = f"{pid[:8]}-{pid[8:12]}-{pid[12:16]}-{pid[16:20]}-{pid[20:]}"
host = re.match(r"(https://[^/]+)", url).group(1)
req = urllib.request.Request(
    host + "/api/v3/loadPageChunk",
    data=json.dumps({"pageId": pid, "limit": 300, "cursor": {"stack": []}, "chunkNumber": 0, "verticalColumns": False}).encode(),
    headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"},
)
blocks = {k: v["value"].get("value", v["value"]) for k, v in json.load(urllib.request.urlopen(req, timeout=30))["recordMap"]["block"].items()}


def text(t):
    out = ""
    for seg in t or []:
        s, marks = seg[0], (seg[1] if len(seg) > 1 else [])
        names = [m[0] for m in marks]
        if "b" in names:
            s = f"**{s}**"
        if "i" in names:
            s = f"_{s}_"
        for m in marks:
            if m[0] == "a":
                s = f"[{s}]({m[1]})"
        out += s
    return out


PREFIX = {"header": "## ", "sub_header": "### ", "sub_sub_header": "#### ", "bulleted_list": "- ", "numbered_list": "1. ", "quote": "> ", "to_do": "- [ ] "}
LISTS = ("bulleted_list", "numbered_list")


def walk(bid, depth=0):
    b = blocks.get(bid)
    if not b:
        return
    kind, title = b.get("type"), text(b.get("properties", {}).get("title"))
    if depth == 0:
        print("# " + title + "\n")
    elif kind == "divider":
        print("---\n")
    elif kind == "table":
        cols = b.get("format", {}).get("table_block_column_order", [])
        for i, row in enumerate(b.get("content", [])):
            props = blocks.get(row, {}).get("properties", {})
            print("| " + " | ".join(text(props.get(c)) for c in cols) + " |")
            if i == 0:
                print("|" + "---|" * len(cols))
        print()
        return
    elif title or kind in PREFIX:
        print(PREFIX.get(kind, "") + title + ("" if kind in LISTS else "\n"))
    if depth == 0 or kind != "page":
        for child in b.get("content", []):
            walk(child, depth + 1)


walk(pid)
