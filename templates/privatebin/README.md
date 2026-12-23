# PrivateBin

Minimalist pastebin where the server has zero knowledge of the pastes (encrypted in the browser), with expiry, burn after reading and discussions; pastes on a volume.

Deploy it in flotila as `official:privatebin` (or `privatebin`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. paste.example.com |
| `version` | default `latest`: Tag of the privatebin/nginx-fpm-alpine image |

After the deploy: Open https://<domain> and create a paste: there are no accounts. The pastes are files on the data volume: back them up with volume backups (backup.kind: volumes).

See [template.yaml](template.yaml) for what it creates.
