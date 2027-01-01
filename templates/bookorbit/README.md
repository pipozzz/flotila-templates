# BookOrbit

Library for ebooks, comics and audiobooks with a reader and player in the browser, metadata search, reading progress and sync with Kobo, KOReader and OPDS apps, with a PostgreSQL database and the books on a volume, both backed up daily.

Deploy it in flotila as `official:bookorbit` (or `bookorbit`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. books.example.com |
| `version` | default `3.14.0`: Tag of the ghcr.io/bookorbit/bookorbit image |
| `setup_token` | required, secret: Entered once to create the admin, so nobody else can |
| `jwt_secret` | secret, generated if empty |
| `encryption_key` | secret, generated if empty |
| `timezone` | default `UTC`: E.g. Europe/Berlin |

After the deploy: Open https://<domain> and create the admin with the setup token you chose. Then add a library with the folder /books, which is on the volume, and upload books in the browser. Sign-up stays closed until you open it.

See [template.yaml](template.yaml) for what it creates.
