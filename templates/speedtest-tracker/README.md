# Speedtest Tracker

Runs Ookla speed tests on a schedule and charts download, upload, ping and jitter over time, with notifications, with a PostgreSQL database backed up daily. Needs flotila 0.24.1 or newer (secret length).

Deploy it in flotila as `official:speedtest-tracker` (or `speedtest-tracker`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. speed.example.com |
| `version` | default `latest`: Tag of the lscr.io/linuxserver/speedtest-tracker image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required: You sign in with it |
| `schedule` | default `0 */6 * * *`: Cron expression (UTC), e.g. every 6 hours |
| `app_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password you chose. Tests run on the node the app runs on, so they measure that server's connection. The schedule is the schedule param (cron, UTC); change it in the app's settings or SPEEDTEST_SCHEDULE in the env.

See [template.yaml](template.yaml) for what it creates.
