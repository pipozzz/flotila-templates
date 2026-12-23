# Kavita

Reading server for manga, comics and e-books with a web reader and OPDS; its database, settings and the library on volumes.

Deploy it in flotila as `official:kavita` (or `kavita`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. read.example.com |
| `version` | default `latest`: Tag of the jvmilazz0/kavita image |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. Put your books on the library volume and add a library pointing at /library. The SQLite database is on the config volume: back it up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
