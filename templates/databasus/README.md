# Databasus

Scheduled backups of PostgreSQL, MySQL, MariaDB and MongoDB databases to local disk, S3, Google Drive, SFTP and more, with encryption, retention, restore checks and notifications; the admin made on the first start, with its settings and local backups on a volume.

Deploy it in flotila as `official:databasus` (or `databasus`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. backups.example.com |
| `version` | default `v3.87.0`: Tag of the databasus/databasus image |
| `admin_email` | required: Signs in the administrator |
| `admin_password` | required, secret: At least 8 characters |

After the deploy: Open https://<domain> and sign in with the admin's email and password, then add a storage and a database. Backups kept on local storage are on this app's volume: send them to S3 or another storage to survive the loss of the server.

See [template.yaml](template.yaml) for what it creates.
