# Infisical

Secrets manager for teams and infrastructure (environment variables, API keys, certificates, with CLI, SDKs and integrations), with a PostgreSQL database backed up daily and Redis. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:infisical` (or `infisical`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. secrets.example.com |
| `version` | default `latest`: Tag of the infisical/infisical image |
| `encryption_key` | secret, generated if empty |
| `auth_secret` | secret, generated if empty |

After the deploy: Open https://<domain> right away and sign up: the first account becomes the server admin. Keep the encryption key in the app's env: without it the stored secrets cannot be decrypted. Set the SMTP_* variables to invite other users.

See [template.yaml](template.yaml) for what it creates.
