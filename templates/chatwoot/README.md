# Chatwoot

Customer support inbox for live chat, email and social channels (an Intercom/Zendesk alternative), a web service and a worker, with PostgreSQL (pgvector) backed up daily, Redis and S3 storage for attachments.

Deploy it in flotila as `official:chatwoot` (or `chatwoot`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. support.example.com |
| `version` | default `latest`: Tag of the chatwoot/chatwoot image |
| `secret_key_base` | secret, generated if empty |

After the deploy: Open https://<domain> to create the first account. Set the SMTP_* variables for email.

See [template.yaml](template.yaml) for what it creates.
