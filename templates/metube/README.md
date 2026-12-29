# MeTube

Web interface of yt-dlp to download videos, playlists and audio from YouTube and many other sites, behind a password; downloads on a volume.

Deploy it in flotila as `official:metube` (or `metube`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. videos.example.com |
| `version` | default `2026.12.25`: Tag of the ghcr.io/alexta69/metube image |
| `admin_user` | default `admin` |
| `password` | required |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose (the browser asks for it). Files are on the app's volume (/downloads), which is not backed up: turn on backups in the app if you need them, and mind the disk. Sites change often, so update the version when downloads start to fail. Some sites refuse addresses of data centers.

See [template.yaml](template.yaml) for what it creates.
