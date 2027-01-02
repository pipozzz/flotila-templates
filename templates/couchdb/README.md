# CouchDB

Document database with an HTTP API and replication, set up so that Obsidian can keep its vaults in sync through it with the Self-hosted LiveSync plugin; every request needs the password, the data is backed up daily.

Deploy it in flotila as `official:couchdb` (or `couchdb`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. couchdb.example.com |
| `version` | default `3.5.4`: Tag of the couchdb image |
| `admin_user` | default `admin`: Of the server's admin |
| `admin_password` | required, secret: Of the server's admin |
| `cors_origins` | default `app://obsidian.md,capacitor://localhost,http://localhost`: Who may call it from a browser; the default is the Obsidian apps |
| `cookie_secret` | secret, generated if empty |
| `server_id` | secret, generated if empty |

After the deploy: For Obsidian: install the plugin Self-hosted LiveSync, choose CouchDB and give it https://<domain>, the user name, the password and a database name such as obsidian (it makes the database). Turn on its end-to-end encryption. The admin page is https://<domain>/_utils/.

See [template.yaml](template.yaml) for what it creates.
