# copyparty

File server in the browser with fast resumable uploads, previews, a music player, search, links for sharing and WebDAV; closed to everyone but the account from the params, files on a volume backed up daily.

Deploy it in flotila as `official:copyparty` (or `copyparty`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. files.example.com |
| `version` | default `1.20.29`: Tag of the copyparty/ac image |
| `title` | default `copyparty`: Shown in the page |
| `admin_user` | default `admin` |
| `admin_password` | required, secret: Without spaces, # and commas |

After the deploy: Open https://<domain> and sign in with the user name and password. Files are in /w on the volume. Select files and press the share button to make a link for others. More accounts, folders and rights go to the config file of the service web (Config files: /etc/copyparty.conf).

See [template.yaml](template.yaml) for what it creates.
