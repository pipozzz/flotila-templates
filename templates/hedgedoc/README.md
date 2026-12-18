# HedgeDoc

Collaborative Markdown editor with a PostgreSQL database backed up daily; uploads on a volume.

Deploy it in flotila as `official:hedgedoc` (or `hedgedoc`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pad.example.com |
| `version` | default `latest`: Tag of the quay.io/hedgedoc/hedgedoc image |
| `session_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and register (email sign-up is on). Set CMD_ALLOW_EMAIL_REGISTER=false afterwards to close it.

See [template.yaml](template.yaml) for what it creates.
