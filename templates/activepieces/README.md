# Activepieces

Workflow automation with hundreds of integrations and AI agents (a Zapier alternative), with PostgreSQL (pgvector) backed up daily and Redis for the job queue. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:activepieces` (or `activepieces`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. automate.example.com |
| `version` | default `latest`: Tag of the ghcr.io/activepieces/activepieces image |
| `encryption_key` | secret, generated if empty |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> right away and sign up: the first account becomes the platform admin. Webhook and app triggers use https://<domain>.

See [template.yaml](template.yaml) for what it creates.
