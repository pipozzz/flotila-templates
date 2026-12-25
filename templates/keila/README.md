# Keila

Newsletter tool with campaigns, sign-up forms, contact segments and a block editor, sending through your SMTP server, with PostgreSQL backed up daily and uploads on a volume.

Deploy it in flotila as `official:keila` (or `keila`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. newsletter.example.com |
| `version` | default `latest`: Tag of the pentacent/keila image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required |
| `smtp_host` | default `localhost`: For system emails; set later in the env if empty |
| `from_email` | default `newsletter@example.com` |
| `secret_key_base` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password. For system emails set the MAILER_SMTP_* env (MAILER_SMTP_HOST, MAILER_SMTP_USER, MAILER_SMTP_PASSWORD, MAILER_SMTP_PORT) and MAILER_SMTP_AUTH_METHOD=password, and add a sender per project for campaigns. Registration is off.

See [template.yaml](template.yaml) for what it creates.
