# Monica

Personal relationship manager to remember contacts, conversations, reminders and important dates, a web service and a cron worker, with a MariaDB database backed up daily; uploads on a volume. Needs a flotila newer than 0.24 (secret length).

Deploy it in flotila as `official:monica` (or `monica`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. monica.example.com |
| `version` | default `latest`: Tag of the monica image |
| `app_key` | secret, generated if empty |
| `hash_salt` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor registers the first account (sign-up is closed after it). Reminder emails need MAIL_HOST, MAIL_PORT, MAIL_USERNAME, MAIL_PASSWORD, MAIL_ENCRYPTION and MAIL_FROM_ADDRESS in the env.

See [template.yaml](template.yaml) for what it creates.
