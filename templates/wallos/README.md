# Wallos

Personal subscription tracker for recurring costs with reminders, statistics and currency conversion; its SQLite database and uploaded logos on volumes backed up daily.

Deploy it in flotila as `official:wallos` (or `wallos`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. subscriptions.example.com |
| `version` | default `latest`: Tag of the bellamy/wallos image |
| `time_zone` | default `UTC`: For reminders and the calendar, e.g. Europe/Berlin |

After the deploy: Open https://<domain> right away: the first visitor registers the admin account. Notifications (email, Telegram, ntfy and more) are set up in Settings.

See [template.yaml](template.yaml) for what it creates.
