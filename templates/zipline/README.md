# Zipline

File upload and URL shortener server for ShareX, Flameshot and the browser, with embeds, folders and invites, with PostgreSQL backed up daily and S3 storage for the uploads.

Deploy it in flotila as `official:zipline` (or `zipline`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. files.example.com |
| `version` | default `latest`: Tag of the ghcr.io/diced/zipline image |
| `core_secret` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor creates the super admin account. Then set up ShareX or another uploader from the user menu (Integrations).

See [template.yaml](template.yaml) for what it creates.
