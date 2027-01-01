# Tolgee

Translation management for apps and websites, with an editor, in-context translating, screenshots, imports and exports, and SDKs; the admin made on the first start and sign-up closed, with a PostgreSQL database and uploads on a volume, both backed up daily.

Deploy it in flotila as `official:tolgee` (or `tolgee`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. translate.example.com |
| `version` | default `v3.270.10`: Tag of the tolgee/tolgee image |
| `admin_user` | default `admin`: Signs in the administrator |
| `admin_password` | required, secret: Of the administrator |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the admin's username and password. Sign-up is closed: invite people to a project or an organization. Invitations by email and machine translation need their settings from https://docs.tolgee.io/platform/self_hosting/configuration in the app's environment.

See [template.yaml](template.yaml) for what it creates.
