#!/usr/bin/env python3
"""Writes site/stats.json: stars, license, latest release, last activity and
website of each template's project, for the gallery here and the one in
flotila (which reads stats.json and logos/ from the registry).

Reads site/projects.json (template -> repository). GitHub needs a token in
GITHUB_TOKEN or a signed-in gh; Codeberg and GitLab are read without one. A
project that cannot be read keeps what stats.json already says about it.

usage: python3 site/stats.py        (from anywhere; .github/workflows/site.yml
                                     runs it weekly)
"""
import datetime
import json
import os
import re
import subprocess
import sys
import urllib.parse
import urllib.request

SITE = os.path.dirname(os.path.abspath(__file__))
BATCH = 50
FIELDS = """stargazerCount isArchived pushedAt homepageUrl
  licenseInfo { spdxId } latestRelease { tagName publishedAt }"""


def request(url, body=None, token=None):
    headers = {"Accept": "application/json", "User-Agent": "flotila-templates"}
    if token:
        headers["Authorization"] = "Bearer " + token
    data = json.dumps(body).encode() if body is not None else None
    with urllib.request.urlopen(urllib.request.Request(url, data, headers), timeout=60) as r:
        return json.load(r)


def web(url):
    """The address when it is a plain http(s) one, else ''."""
    url = (url or "").strip()
    return url if re.match(r"^https?://[^\s\"'<>]+$", url) else ""


def entry(stars, license, release, released, active, archived, site):
    e = {"stars": stars, "active": (active or "")[:10]}
    if license and license != "NOASSERTION":
        e["license"] = license
    if release:
        e["release"], e["released"] = release, (released or "")[:10]
    if archived:
        e["archived"] = True
    if web(site):
        e["site"] = web(site)
    return e


def github(repos, token):
    """{template: (owner, name)} -> {template: entry}, many per request."""
    out, names = {}, sorted(repos)
    for i in range(0, len(names), BATCH):
        part = names[i:i + BATCH]
        query = " ".join(
            f"r{j}: repository(owner: {json.dumps(repos[n][0])}, name: {json.dumps(repos[n][1])}) {{ {FIELDS} }}"
            for j, n in enumerate(part))
        data = request("https://api.github.com/graphql", {"query": "{" + query + "}"}, token).get("data") or {}
        for j, n in enumerate(part):
            r = data.get(f"r{j}")
            if r:
                rel = r["latestRelease"] or {}
                out[n] = entry(r["stargazerCount"], (r["licenseInfo"] or {}).get("spdxId"), rel.get("tagName"),
                               rel.get("publishedAt"), r["pushedAt"], r["isArchived"], r["homepageUrl"])
    return out


def codeberg(path):
    api = "https://codeberg.org/api/v1/repos/" + path
    r = request(api)
    try:
        rel = request(api + "/releases/latest")
    except OSError:
        rel = {}
    return entry(r["stars_count"], (r.get("licenses") or [None])[0], rel.get("tag_name"), rel.get("published_at"),
                 r["updated_at"], r["archived"], r["website"])


def gitlab(path):
    r = request("https://gitlab.com/api/v4/projects/" + urllib.parse.quote(path, safe=""))
    return entry(r["star_count"], None, None, None, r["last_activity_at"], r.get("archived"), None)


def main():
    with open(os.path.join(SITE, "projects.json")) as f:
        projects = json.load(f)
    path = os.path.join(SITE, "stats.json")
    old = {}
    if os.path.exists(path):
        with open(path) as f:
            old = json.load(f)["projects"]
    token = os.environ.get("GITHUB_TOKEN") or subprocess.run(
        ["gh", "auth", "token"], capture_output=True, text=True, check=True).stdout.strip()

    new, on_github = {}, {}
    for name, p in projects.items():
        u = urllib.parse.urlparse(p["repo"])
        repo = u.path.strip("/")
        if u.netloc == "github.com":
            on_github[name] = tuple(repo.split("/", 1))
            continue
        try:
            new[name] = {"codeberg.org": codeberg, "gitlab.com": gitlab}[u.netloc](repo)
        except (KeyError, OSError, ValueError) as e:
            print(f"::warning::{name}: {p['repo']}: {e!r}")
    new.update(github(on_github, token))

    failed = sorted(set(projects) - set(new))
    for name in failed:
        print(f"::warning::{name}: {projects[name]['repo']} could not be read, keeping the old numbers")
        if name in old:
            new[name] = old[name]
    if len(failed) > len(projects) // 5:
        sys.exit(f"{len(failed)} of {len(projects)} projects could not be read: not writing stats.json")

    for name, p in projects.items():
        if name in new:
            new[name]["repo"] = web(p["repo"])  # flotila's gallery reads only this file
            if "site" in p:  # projects.json wins; "" is no website
                new[name].pop("site", None)
                if web(p["site"]):
                    new[name]["site"] = web(p["site"])
            new[name]["logo"] = os.path.exists(os.path.join(SITE, "logos", name + ".webp"))
            if new[name].get("archived") and not old.get(name, {}).get("archived"):
                print(f"::warning::{name}: {p['repo']} is archived")

    lines = ",\n".join(f"    {json.dumps(n)}: {json.dumps(new[n], sort_keys=True)}" for n in sorted(new))
    today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    if new == old:
        print("stats.json is up to date")
        return
    with open(path, "w") as f:
        f.write(f'{{\n  "updated": "{today}",\n  "projects": {{\n{lines}\n  }}\n}}\n')
    print(f"stats.json: {len(new)} projects")


if __name__ == "__main__":
    main()
