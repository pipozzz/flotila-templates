# NocoBase

No-code builder of business apps on your own data, with collections, pages and blocks, workflows, roles and permissions, plugins and AI employees; the admin set before the first start and sign-up closed, with a PostgreSQL database and uploads on a volume, both backed up daily.

Deploy it in flotila as `official:nocobase` (or `nocobase`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. apps.example.com |
| `version` | default `2.2.53`: Tag of the nocobase/nocobase image |
| `admin_email` | required: Signs in the administrator |
| `admin_password` | required, secret: Of the administrator |
| `app_key` | secret, generated if empty |
| `encryption_key` | secret, generated if empty |
| `timezone` | default `UTC`: E.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in with the admin's email and password. The UI editor is the highlighter icon at the top right. Sign-up stays closed until you allow it in the settings, in the authenticator of passwords.

See [template.yaml](template.yaml) for what it creates.
