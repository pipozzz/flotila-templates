# NodeBB

Modern real-time community forum, with PostgreSQL backed up daily, the config, build and uploads on volumes, and the admin account from params. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:nodebb` (or `nodebb`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. community.example.com |
| `version` | default `4.17.3`: Tag of the ghcr.io/nodebb/nodebb image |
| `admin_user` | default `admin` |
| `admin_email` | required |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password; the admin panel is at https://<domain>/admin. Registration is open by default: change it under Admin > Settings > User > Registration type. Emails need SMTP under Admin > Settings > Email. The first start builds the front end and takes a few minutes.

See [template.yaml](template.yaml) for what it creates.
