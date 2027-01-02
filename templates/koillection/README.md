# Koillection

Collection manager for anything you collect (books, records, games, stamps), with wishlists, loans, albums, statistics and scrapers; the admin made before the first start, with PostgreSQL and the images on a volume, both backed up daily.

Deploy it in flotila as `official:koillection` (or `koillection`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. collection.example.com |
| `version` | default `1.9.1`: Tag of the koillection/koillection image |
| `admin_user` | default `admin`: 2 to 32 letters, digits or underscores |
| `admin_email` | required: Of the admin account |
| `admin_password` | required, secret: At least 8 characters with a letter and a digit |
| `app_secret` | secret, generated if empty |
| `jwt_passphrase` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password. Nobody can sign up: add people under Administration > Users. A user has 512 MB for images unless you raise it there.

See [template.yaml](template.yaml) for what it creates.
