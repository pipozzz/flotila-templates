# Pinchflat

Downloads YouTube channels and playlists with yt-dlp on a schedule for your media server, behind basic auth, with its settings and the downloads on volumes.

Deploy it in flotila as `official:pinchflat` (or `pinchflat`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tube.example.com |
| `version` | default `latest`: Tag of the ghcr.io/kieraneglin/pinchflat image |
| `admin_user` | default `admin` |
| `admin_password` | required: Basic auth for the web UI |
| `time_zone` | default `Etc/UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose (the browser asks). Downloads fill the downloads volume: watch its size on the app page. Point Jellyfin or Plex at the files with flotila cp or a shared storage.

See [template.yaml](template.yaml) for what it creates.
