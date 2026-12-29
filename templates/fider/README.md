# Fider

Feedback board where your users suggest, discuss and vote for ideas, with statuses, tags, webhooks and sign-in by email or OAuth, with PostgreSQL backed up daily. Needs an SMTP server.

Deploy it in flotila as `official:fider` (or `fider`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. feedback.example.com |
| `version` | default `v0.43.0`: Tag of the getfider/fider image |
| `site_name` | default `Feedback` |
| `admin_name` | default `Admin`: Shown on the board |
| `admin_email` | required: Gets the activation link |
| `from_email` | required: Sender of Fider's emails, e.g. noreply@example.com |
| `smtp_host` | required |
| `smtp_port` | default `587`: 587 for STARTTLS; for 465 also set EMAIL_SMTP_ENABLE_IMPLICIT_TLS=true in the app's env |
| `smtp_user` | default `` |
| `smtp_password` | default ``: Leave empty for a server without sign-in |
| `jwt_secret` | secret, generated if empty |

After the deploy: Fider signs people in by email, so the SMTP settings must work. The first start sends an activation link to <admin_email>: open it within 48 hours to become the administrator. If it did not arrive, correct the EMAIL_* variables in the app's env, open https://<domain> and have the email sent again.

See [template.yaml](template.yaml) for what it creates.
