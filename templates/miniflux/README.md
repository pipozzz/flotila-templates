# Miniflux

Minimalist, fast feed reader with a Fever/Google Reader API for mobile apps, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:miniflux` (or `miniflux`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. rss.example.com |
| `version` | default `latest`: Tag of the miniflux/miniflux image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it (at least 6 characters) |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
