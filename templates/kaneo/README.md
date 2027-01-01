# Kaneo

Simple project management with boards, lists, Gantt charts, time tracking and public projects, with an API and an MCP server; the admin made before the first start and sign-up closed, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:kaneo` (or `kaneo`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tasks.example.com |
| `version` | default `2.53.0`: Tag of the ghcr.io/usekaneo/kaneo image |
| `admin_email` | required: Signs in the first administrator |
| `admin_password` | required, secret: At least 8 characters |
| `auth_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the admin's email and password. Nobody can sign up: invite people to a workspace, or open sign-up by removing DISABLE_REGISTRATION from the app's env. Files in tasks need S3 storage that browsers can reach, set with the S3_* variables; mail needs SMTP_*.

See [template.yaml](template.yaml) for what it creates.
