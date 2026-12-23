# Karakeep

Bookmark-everything app (formerly Hoarder) for links, notes and images with full-text search, tags and lists, with Meilisearch for search; its SQLite database and crawled assets on a volume.

Deploy it in flotila as `official:karakeep` (or `karakeep`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. bookmarks.example.com |
| `version` | default `release`: Tag of the ghcr.io/karakeep-app/karakeep image (release is the newest stable version, latest follows the main branch) |
| `nextauth_secret` | secret, generated if empty |

After the deploy: Open https://<domain> right away and sign up: the first account becomes the admin. Then set DISABLE_SIGNUPS=true in the app's env if nobody else should register. The headless Chrome crawler is left out: pages are fetched with plain HTTP requests (no screenshots, no JavaScript); to add it, run the karakeep-chrome image where the app can reach it and set BROWSER_WEB_URL. The database and assets are files on the data volume: back them up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
