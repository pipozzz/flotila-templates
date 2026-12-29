# ByteStash

Store for your code snippets with search, categories, syntax highlighting and sharing by link; admin account made on the first start and sign-up closed, SQLite on a volume backed up daily.

Deploy it in flotila as `official:bytestash` (or `bytestash`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. snippets.example.com |
| `version` | default `1.6.3`: Tag of the ghcr.io/jordan-dalby/bytestash image |
| `admin_user` | default `admin`: 3 to 30 letters, digits, - and _ |
| `admin_password` | required |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. To let others sign up, set ALLOW_NEW_ACCOUNTS to true in the app's env.

See [template.yaml](template.yaml) for what it creates.
