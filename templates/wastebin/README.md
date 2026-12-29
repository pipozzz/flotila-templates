# wastebin

Minimal, fast pastebin with syntax highlighting, rendered Markdown, expiry, burn after reading and encryption with a password, SQLite on a volume backed up daily.

Deploy it in flotila as `official:wastebin` (or `wastebin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. paste.example.com |
| `version` | default `3.9.0`: Tag of the quxfoo/wastebin image |
| `page_title` | default `wastebin` |
| `signing_key` | secret, generated if empty |
| `password_salt` | secret, generated if empty |

After the deploy: Open https://<domain>. Anyone who can open the site can paste (30 requests a minute per address, 1 MB each): limit it in the service's Access settings if you need to. The browser that made a paste can delete it.

See [template.yaml](template.yaml) for what it creates.
