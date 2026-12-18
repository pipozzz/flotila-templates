# Vikunja

To-do lists, kanban boards and projects, with a PostgreSQL database backed up daily; attachments on a volume.

Deploy it in flotila as `official:vikunja` (or `vikunja`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tasks.example.com |
| `version` | default `latest`: Tag of the vikunja/vikunja image |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and register the first account.

See [template.yaml](template.yaml) for what it creates.
