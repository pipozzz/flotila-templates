# MicroBin

Tiny pastebin, file sharing and URL shortener with expiry, burn after reading and encryption; only people with the upload password can post, data on a volume backed up daily.

Deploy it in flotila as `official:microbin` (or `microbin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. bin.example.com |
| `version` | default `2.2.0`: Tag of the danielszabo99/microbin image |
| `admin_user` | default `admin` |
| `admin_password` | required |
| `upload_password` | required |

After the deploy: Open https://<domain>. Anyone can open a paste by its link; creating one needs the upload password. The admin page is https://<domain>/admin (<admin_user> and the admin password). To let everyone post, set MICROBIN_READONLY to false in the app's env.

See [template.yaml](template.yaml) for what it creates.
