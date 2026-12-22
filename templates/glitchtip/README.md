# GlitchTip

Error tracking compatible with the Sentry SDKs, plus uptime monitoring and logs, with PostgreSQL backed up daily and Redis.

Deploy it in flotila as `official:glitchtip` (or `glitchtip`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. errors.example.com |
| `version` | default `latest`: Tag of the glitchtip/glitchtip image |
| `from_email` | default `glitchtip@example.com`: Sender of the emails |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and register the first account. Set EMAIL_URL (e.g. smtp://user:password@host:587) for invites and alerts.

See [template.yaml](template.yaml) for what it creates.
