# HeyForm

Builder of conversational forms, surveys and quizzes, with logic, themes, results and webhooks; the first account made before the first start and sign-up closed, with MongoDB and uploads on a volume, both backed up daily, and Redis.

Deploy it in flotila as `official:heyform` (or `heyform`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. forms.example.com |
| `version` | default `v3.0.8`: Tag of the heyform/community-edition image |
| `admin_email` | required: Signs in the first account |
| `admin_password` | required, secret: At least 8 characters with a lowercase letter, an uppercase letter and a digit |
| `session_key` | secret, generated if empty |
| `form_key` | secret, generated if empty |
| `integration_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password. Sign-up is closed: invite people to your workspace with its invitation link. Email notices need SMTP_FROM, SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASSWORD in the app's environment.

See [template.yaml](template.yaml) for what it creates.
