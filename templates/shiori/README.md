# Shiori

Simple bookmark manager with offline archives of the pages, tags and a browser extension, with a PostgreSQL database backed up daily and archives and thumbnails on a volume.

Deploy it in flotila as `official:shiori` (or `shiori`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. bookmarks.example.com |
| `version` | default `latest`: Tag of the ghcr.io/go-shiori/shiori image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away and sign in as shiori with the password gopher (created on the first start), then add your own owner account in Settings → Accounts and delete the shiori account. Install the browser extension or the bookmarklet to save pages.

See [template.yaml](template.yaml) for what it creates.
