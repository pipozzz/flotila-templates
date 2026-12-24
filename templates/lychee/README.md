# Lychee

Photo management with albums, sharing, smart albums and EXIF/map views, with a PostgreSQL database backed up daily; photos on a volume backed up daily. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:lychee` (or `lychee`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. photos.example.com |
| `version` | default `latest`: Tag of the ghcr.io/lycheeorg/lychee image |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. Email (password resets, notifications) needs MAIL_MAILER, MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD and MAIL_FROM_ADDRESS in the env.

See [template.yaml](template.yaml) for what it creates.
