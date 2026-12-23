# Komga

Media server for comics, manga and e-books with a web reader, OPDS and Kobo sync; its database, settings and the library on volumes.

Deploy it in flotila as `official:komga` (or `komga`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. comics.example.com |
| `version` | default `latest`: Tag of the gotson/komga image |
| `timezone` | default `UTC` |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. Put your books on the data volume and add a library pointing at a folder under /data. The SQLite database is on the config volume: back it up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
