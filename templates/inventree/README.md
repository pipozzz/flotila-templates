# InvenTree

Inventory and parts management with stock locations, suppliers, purchase and sales orders, bills of materials, builds, barcodes and labels; admin account made on the first start, with PostgreSQL, Redis and files on a volume backed up daily. Needs flotila 0.37 or newer.

Deploy it in flotila as `official:inventree` (or `inventree`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. parts.example.com |
| `version` | default `1.8.1`: Tag of the inventree/inventree image |
| `admin_user` | default `admin` |
| `admin_email` | required |
| `admin_password` | required, secret |
| `timezone` | default `UTC`: E.g. Europe/Berlin |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. The first start builds the database, which takes up to ten minutes. Mail needs the INVENTREE_EMAIL_* variables in the app's env.

See [template.yaml](template.yaml) for what it creates.
