# Leantime

Project management for non-project managers with tasks, kanban boards, milestones, timesheets, goals and idea boards, with a PostgreSQL database backed up daily; uploaded files and plugins on volumes backed up daily.

Deploy it in flotila as `official:leantime` (or `leantime`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pm.example.com |
| `version` | default `latest`: Tag of the leantime/leantime image |
| `session_password` | secret, generated if empty |

After the deploy: Open https://<domain>/install right away: the first visitor sets up the database and creates the admin account. After an upgrade of the image, sign in as an admin and follow the prompt to update the database. Email needs LEAN_EMAIL_RETURN, LEAN_EMAIL_USE_SMTP=true, LEAN_EMAIL_SMTP_HOSTS, LEAN_EMAIL_SMTP_PORT, LEAN_EMAIL_SMTP_USERNAME and LEAN_EMAIL_SMTP_PASSWORD in the env.

See [template.yaml](template.yaml) for what it creates.
