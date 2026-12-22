# PLANKA

Kanban boards for teams (a Trello alternative) with real-time updates, with a PostgreSQL database backed up daily; attachments on a volume.

Deploy it in flotila as `official:planka` (or `planka`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. boards.example.com |
| `version` | default `latest`: Tag of the ghcr.io/plankanban/planka image |
| `admin_email` | required |
| `admin_password` | required: You sign in with it |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
