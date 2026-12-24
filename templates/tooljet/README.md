# ToolJet

Low-code builder for internal tools, dashboards and workflows (a Retool alternative), with a PostgreSQL server backed up daily holding its database and the ToolJet Database. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:tooljet` (or `tooljet`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tools.example.com |
| `version` | default `ce-lts-latest`: Tag of the tooljet/tooljet-ce image (ce-lts-latest follows the newest LTS) |
| `lockbox_master_key` | secret, generated if empty |
| `secret_key_base` | secret, generated if empty |
| `pgrst_jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor sets up the workspace and becomes its admin. ToolJet creates a second database (tooljet_db, for the built-in ToolJet Database) on the same PostgreSQL server. Email invitations need SMTP_* in the env. The image runs on x86-64 nodes only.

See [template.yaml](template.yaml) for what it creates.
