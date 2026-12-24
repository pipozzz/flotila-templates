# Budibase

Low-code platform for internal apps, forms and automations, the single image with its embedded CouchDB, Redis and MinIO on a volume.

Deploy it in flotila as `official:budibase` (or `budibase`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. budibase.example.com |
| `version` | default `latest`: Tag of the budibase/budibase image |
| `admin_email` | required: The first admin's sign-in |
| `admin_password` | required: The first admin's password |
| `jwt_secret` | secret, generated if empty |
| `internal_api_key` | secret, generated if empty |
| `minio_access_key` | secret, generated if empty |
| `minio_secret_key` | secret, generated if empty |
| `couchdb_password` | secret, generated if empty |
| `redis_password` | secret, generated if empty |

After the deploy: Sign in at https://<domain> as <admin_email> with the admin password you chose. The first start takes a few minutes. Email (invitations, password resets) is set up in Settings → Email.

See [template.yaml](template.yaml) for what it creates.
