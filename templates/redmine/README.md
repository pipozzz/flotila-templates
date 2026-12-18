# Redmine

Project management and issue tracking with a PostgreSQL database backed up daily; attachments on a volume.

Deploy it in flotila as `official:redmine` (or `redmine`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. redmine.example.com |
| `version` | default `6`: Tag of the redmine image |
| `secret_key_base` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as admin / admin, then change the password.

See [template.yaml](template.yaml) for what it creates.
