# KitchenOwl

Shared grocery lists, recipes, meal plans and household expenses with phone apps that sync in real time; account made on the first start and sign-up closed, with a PostgreSQL database and pictures on a volume backed up daily.

Deploy it in flotila as `official:kitchenowl` (or `kitchenowl`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. kitchen.example.com |
| `version` | default `v0.9.1`: Tag of the tombursch/kitchenowl image |
| `admin_user` | default `admin`: Lowercase, without spaces |
| `admin_password` | required, secret |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain>, sign in as <admin_user> with the password you chose and create a household. The admin adds people in Settings → Server. In the phone apps enter https://<domain> as the server.

See [template.yaml](template.yaml) for what it creates.
