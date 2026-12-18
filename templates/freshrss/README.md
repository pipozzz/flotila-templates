# FreshRSS

RSS and Atom feed reader with a web UI and Fever/Google Reader APIs for mobile apps; data on a volume.

Deploy it in flotila as `official:freshrss` (or `freshrss`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. rss.example.com |
| `version` | default `latest`: Tag of the freshrss/freshrss image |
| `timezone` | default `UTC` |

After the deploy: Open https://<domain> to run the installer (choose SQLite) and create the admin account.

See [template.yaml](template.yaml) for what it creates.
