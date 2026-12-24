# ownCloud Infinite Scale

File sync and share platform (ownCloud's Go rewrite) with spaces, sharing, WebDAV and desktop/mobile clients; users and files on a volume backed up daily. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:ocis` (or `ocis`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. cloud.example.com |
| `version` | default `latest`: Tag of the owncloud/ocis image |
| `admin_password` | required: Password of the admin user, set on the first start |
| `jwt_secret` | secret, generated if empty |
| `machine_auth_key` | secret, generated if empty |
| `system_user_key` | secret, generated if empty |
| `transfer_secret` | secret, generated if empty |
| `thumbnails_secret` | secret, generated if empty |
| `idm_password` | secret, generated if empty |
| `idp_password` | secret, generated if empty |
| `reva_password` | secret, generated if empty |
| `service_account_secret` | secret, generated if empty |
| `wopi_secret` | secret, generated if empty |

After the deploy: Sign in at https://<domain> as admin with the admin password you chose, then create users in Admin settings. The desktop and mobile ownCloud clients connect to https://<domain>. The container signs in through its own public address, so <domain> must resolve from the cluster. Users, spaces and files are on the data volume, backed up daily.

See [template.yaml](template.yaml) for what it creates.
