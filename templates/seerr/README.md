# Seerr

Media request manager for Jellyfin, Plex and Emby with Sonarr and Radarr integration (the merged Overseerr and Jellyseerr), with a PostgreSQL database backed up daily and its settings on a volume.

Deploy it in flotila as `official:seerr` (or `seerr`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. requests.example.com |
| `version` | default `latest`: Tag of the ghcr.io/seerr-team/seerr image |
| `time_zone` | default `UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain> right away and finish the setup wizard: sign in with your Jellyfin, Emby or Plex account (it becomes the admin) and give the address of the media server, which must be reachable from the cluster. Sonarr and Radarr are added in Settings.

See [template.yaml](template.yaml) for what it creates.
