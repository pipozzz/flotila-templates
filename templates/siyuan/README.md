# SiYuan

Personal knowledge base with block-level references, two-way links, databases and flashcards in a Markdown editor, used in the browser and protected by an access code; the workspace is on a volume backed up daily.

Deploy it in flotila as `official:siyuan` (or `siyuan`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. notes.example.com |
| `version` | default `v3.9.1`: Tag of the b3log/siyuan image |
| `access_code` | required, secret: The only protection of your notes: choose a long one |
| `language` | default `en`: E.g. en, de, es, fr, sk |
| `timezone` | default `UTC`: E.g. Europe/Berlin; dates of daily notes |

After the deploy: Open https://<domain> and enter the access code you chose. SiYuan is for one person: everyone with the code sees and edits the same workspace. The desktop and phone apps sync through S3 or WebDAV (Settings → Cloud).

See [template.yaml](template.yaml) for what it creates.
