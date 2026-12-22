# Navidrome

Music streaming server compatible with Subsonic apps; library and music on volumes.

Deploy it in flotila as `official:navidrome` (or `navidrome`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. music.example.com |
| `version` | default `latest`: Tag of the deluan/navidrome image |

After the deploy: Open https://<domain> to create the admin account. Put music on the music volume (or mount it elsewhere and change the volume).

See [template.yaml](template.yaml) for what it creates.
