# Rallly

Meeting scheduling polls (a Doodle alternative) where participants vote on dates and times, with a PostgreSQL database backed up daily and S3 storage for uploaded images.

Deploy it in flotila as `official:rallly` (or `rallly`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. polls.example.com |
| `version` | default `latest`: Tag of the lukevella/rallly image |
| `admin_email` | required: The account with this email may claim admin rights in the control panel |
| `support_email` | required: Shown to users and used as the sender of emails |
| `secret_password` | secret, generated if empty |

After the deploy: Rallly signs in with one-time codes sent by email: set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PWD (and SMTP_SECURE=true for port 465) in the app's env first. Then open https://<domain>, sign up with <admin_email> and visit https://<domain>/control-panel to claim admin rights. Set ALLOWED_EMAILS (e.g. *@example.com) to limit who may register.

See [template.yaml](template.yaml) for what it creates.
