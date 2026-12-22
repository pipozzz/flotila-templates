# Kanboard

Simple kanban project management with swimlanes, subtasks and automatic actions, with a PostgreSQL database backed up daily; attachments and plugins on volumes.

Deploy it in flotila as `official:kanboard` (or `kanboard`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. kanban.example.com |
| `version` | default `latest`: Tag of the kanboard/kanboard image |

After the deploy: Open https://<domain> and sign in as admin / admin, then change the password right away (My profile, Change password).

See [template.yaml](template.yaml) for what it creates.
