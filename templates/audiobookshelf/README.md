# Audiobookshelf

Audiobook and podcast server with progress sync and mobile apps; library, metadata and media on volumes.

Deploy it in flotila as `official:audiobookshelf` (or `audiobookshelf`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. books.example.com |
| `version` | default `latest`: Tag of the ghcr.io/advplyr/audiobookshelf image |

After the deploy: Open https://<domain> to create the root account. Add libraries for /audiobooks and /podcasts.

See [template.yaml](template.yaml) for what it creates.
