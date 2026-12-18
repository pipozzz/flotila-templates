# Vaultwarden

Password manager compatible with the Bitwarden apps, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:vaultwarden` (or `vaultwarden`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. vault.example.com |
| `version` | default `latest`: Tag of the vaultwarden/server image |
| `signups` | default `true`: true or false |
| `admin_token` | optional: Opens the admin page /admin; empty keeps it off |

After the deploy: Open https://<domain> to create your account, then set signups to false (SIGNUPS_ALLOWED) if nobody else should register. With an admin token, https://<domain>/admin opens the admin page.

See [template.yaml](template.yaml) for what it creates.
