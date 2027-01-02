# Tududi

Organizes work and life in areas, projects, tasks and notes, with recurring tasks, subtasks, a calendar and an inbox for quick thoughts; the admin made before the first start, with PostgreSQL.

Deploy it in flotila as `official:tududi` (or `tududi`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tasks.example.com |
| `version` | default `2.2.1`: Tag of the chrisvel/tududi image |
| `admin_email` | required: Of the admin account |
| `admin_password` | required, secret: At least 8 characters |
| `session_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password. Sign-up is closed: invite people or open it in the admin settings.

See [template.yaml](template.yaml) for what it creates.
