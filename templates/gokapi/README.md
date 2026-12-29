# Gokapi

File sharing where only your users upload and anyone with the link downloads, with links that expire after a number of downloads or days, file requests and an API; admin account from params, files on a volume backed up daily.

Deploy it in flotila as `official:gokapi` (or `gokapi`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. files.example.com |
| `version` | default `v2.2.4`: Tag of the f0rc3/gokapi image |
| `admin_user` | default `admin`: Lowercase letters and digits, at least 4 characters |
| `admin_password` | required |

After the deploy: Open https://<domain>/admin and sign in as <admin_user> with the password you chose; add people under Users. Files are on the app's volume (/data/files), so mind the disk; uploads are limited to 2 GB each (GOKAPI_MAX_FILESIZE in the app's env, in MB).

See [template.yaml](template.yaml) for what it creates.
