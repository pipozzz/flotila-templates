# Teable

No-code database with a spreadsheet interface on PostgreSQL (an Airtable alternative) with grid, form, kanban and gallery views, with PostgreSQL backed up daily, Redis and its attachments on a volume backed up daily.

Deploy it in flotila as `official:teable` (or `teable`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tables.example.com |
| `version` | default `latest`: Tag of the ghcr.io/teableio/teable image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away and sign up: the first account becomes the instance admin. Set the BACKEND_MAIL_* variables to send invitations and password resets.

See [template.yaml](template.yaml) for what it creates.
