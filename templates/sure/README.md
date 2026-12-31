# Sure

Personal finance app with accounts, budgets, investments, imports and reports, a web service and a worker with PostgreSQL backed up daily and Redis; admin account made on the first start, others join by invitation only.

Deploy it in flotila as `official:sure` (or `sure`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. finance.example.com |
| `version` | default `2026.12.31`: Tag of the ghcr.io/we-promise/sure image |
| `admin_email` | required: The admin signs in with it |
| `admin_password` | required |
| `secret_key_base` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with <admin_email> and the password you chose. Invite others in the settings. For AI features set OPENAI_ACCESS_TOKEN in the app's env.

See [template.yaml](template.yaml) for what it creates.
