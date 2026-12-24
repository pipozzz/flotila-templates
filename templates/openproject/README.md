# OpenProject

Project management with work packages, Gantt charts, boards, time tracking, wikis and meetings, with a PostgreSQL database backed up daily; attachments on a volume backed up daily. Needs flotila 0.24.1 or newer (start order, health check host, secret length).

Deploy it in flotila as `official:openproject` (or `openproject`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. projects.example.com |
| `version` | default `18`: Tag of the openproject/openproject image (the all-in-one image; a major version such as 18) |
| `secret_key_base` | secret, generated if empty |

After the deploy: Sign in at https://<domain> as admin with the password admin: OpenProject asks for a new password at once. The first start creates and seeds the database (several minutes). Email is set up in Administration, Emails and notifications.

See [template.yaml](template.yaml) for what it creates.
