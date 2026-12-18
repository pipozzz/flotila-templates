# Nextcloud

Files, calendar, contacts and office in one place, with PostgreSQL backed up daily and Redis for locking and caching.

Deploy it in flotila as `official:nextcloud` (or `nextcloud`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. cloud.example.com |
| `version` | default `apache`: Tag of the nextcloud image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. The first start installs Nextcloud and takes a few minutes. Files live on the html volume.

See [template.yaml](template.yaml) for what it creates.
