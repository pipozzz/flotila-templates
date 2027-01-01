# Cloudreve

File sharing and storage for teams with previews, online editing, share links, WebDAV and offline downloads, keeping files on a volume or in S3; admin account made on the first start and sign-up closed, with a PostgreSQL database, both backed up daily.

Deploy it in flotila as `official:cloudreve` (or `cloudreve`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. drive.example.com |
| `version` | default `4.20.0`: Tag of the cloudreve/cloudreve image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required, secret: At least 6 characters |
| `site_name` | default `Cloudreve` |
| `timezone` | default `UTC`: E.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in with <admin_email> and the password you chose. Add people or open sign-up in Dashboard → Users and Settings. Files go to the volume; to keep them in S3, R2 or OneDrive add a storage policy and choose it for the group.

See [template.yaml](template.yaml) for what it creates.
