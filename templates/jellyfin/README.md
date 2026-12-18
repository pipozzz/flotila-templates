# Jellyfin

Media server for films, series and music; configuration, cache and media on volumes.

Deploy it in flotila as `official:jellyfin` (or `jellyfin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. media.example.com |
| `version` | default `latest`: Tag of the jellyfin/jellyfin image |

After the deploy: Open https://<domain> to run the setup wizard. Media goes into the media volume (/media); there is no hardware transcoding.

See [template.yaml](template.yaml) for what it creates.
