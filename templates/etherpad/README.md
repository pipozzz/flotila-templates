# Etherpad

Real-time collaborative text editor (pads with authorship colours, chat and history), with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:etherpad` (or `etherpad`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pad.example.com |
| `version` | default `latest`: Tag of the etherpad/etherpad image |
| `admin_password` | required: Password of the admin user for /admin |

After the deploy: Open https://<domain> and create a pad. The admin area is https://<domain>/admin: sign in as admin with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
