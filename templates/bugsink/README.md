# Bugsink

Lightweight error tracking compatible with the Sentry SDKs, with issues, stack traces and alerts, PostgreSQL backed up daily and the admin account from params.

Deploy it in flotila as `official:bugsink` (or `bugsink`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. errors.example.com |
| `version` | default `latest`: Tag of the bugsink/bugsink image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password. Create a project and point a Sentry SDK at its DSN. Only admins can add users (USER_REGISTRATION=CB_ADMINS).

See [template.yaml](template.yaml) for what it creates.
