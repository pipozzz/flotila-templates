# Healthchecks

Cron job and heartbeat monitoring that alerts when a ping does not arrive on time, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:healthchecks` (or `healthchecks`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. hc.example.com |
| `version` | default `latest`: Tag of the healthchecks/healthchecks image |
| `secret_key` | secret, generated if empty |

After the deploy: Create the first account in the app's terminal: ./manage.py createsuperuser, then sign in at https://<domain> with email and password. Set up email (EMAIL_HOST and friends) for sign-up links and alerts.

See [template.yaml](template.yaml) for what it creates.
