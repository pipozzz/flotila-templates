# SilverBullet

Programmable Markdown notes and personal wiki that also works offline, with links, tasks, queries and Lua scripting; the account and first space made on the first start, notes on a volume backed up daily.

Deploy it in flotila as `official:silverbullet` (or `silverbullet`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. notes.example.com |
| `version` | default `3.0.1-slim`: Tag of the ghcr.io/silverbulletmd/silverbullet image; -slim is without Chromium |
| `admin_user` | default `admin` |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. Other accounts and spaces are made in the Dashboard. The pages are Markdown files on the app's volume (/data/spaces).

See [template.yaml](template.yaml) for what it creates.
