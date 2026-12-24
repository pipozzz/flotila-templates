# Opengist

Self-hosted pastebin of gists backed by Git (a GitHub Gist alternative), with a PostgreSQL database backed up daily; the gists' repositories on a volume.

Deploy it in flotila as `official:opengist` (or `opengist`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. gist.example.com |
| `version` | default `latest`: Tag of the ghcr.io/thomiceli/opengist image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and register: the first account becomes the admin. Turn off sign-ups in the admin panel (Admin → Configuration) if the instance is private. Clone and push over HTTPS; SSH is off.

See [template.yaml](template.yaml) for what it creates.
