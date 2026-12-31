# Reactive Resume

Resume and cover letter builder with templates, PDF export, public links and an optional AI assistant; PostgreSQL and uploads on a volume backed up daily, first account made on the first start and sign-up closed.

Deploy it in flotila as `official:reactive-resume` (or `reactive-resume`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. resume.example.com |
| `version` | default `v6.1.4`: Tag of the ghcr.io/reactive-resume/reactive-resume image |
| `email` | required: You sign in with it |
| `password` | required |
| `auth_secret` | secret, generated if empty |
| `encryption_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with <email> and the password you chose. To let others sign up, set FLAG_DISABLE_SIGNUPS to false in the app's env. Without SMTP_* variables no email is sent.

See [template.yaml](template.yaml) for what it creates.
