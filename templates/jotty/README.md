# Jotty

Notes and checklists kept as plain Markdown files, with categories, sharing, a rich editor, kanban boards and optional encryption; the admin made by the first start.

Deploy it in flotila as `official:jotty` (or `jotty`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. notes.example.com |
| `version` | default `1.33.0`: Tag of the ghcr.io/fccview/jotty image |
| `admin_user` | default `admin`: Letters, digits, hyphens or underscores |
| `admin_password` | required, secret |

After the deploy: Open https://<domain> and sign in with the user name and password. Nobody can sign up: add people under Settings > Admin Dashboard > Users. Everything is kept in Markdown files on the volume.

See [template.yaml](template.yaml) for what it creates.
