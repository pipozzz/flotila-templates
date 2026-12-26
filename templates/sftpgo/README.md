# SFTPGo

File server with SFTP, a web client, sharing links and a REST API, users and virtual folders managed in a web admin, with PostgreSQL backed up daily and the files on a volume. Needs flotila 0.36 or newer (extra ports).

Deploy it in flotila as `official:sftpgo` (or `sftpgo`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. files.example.com |
| `version` | default `v2.8`: Tag of the drakkan/sftpgo image |
| `admin_user` | default `admin` |
| `admin_password` | required |

After the deploy: Open https://<domain>/web/admin and sign in as <admin_user> with the admin password, then add users. They use the web client at https://<domain>/web/client or SFTP at <domain>:<port>, the edge TCP port shown on the app page.

See [template.yaml](template.yaml) for what it creates.
