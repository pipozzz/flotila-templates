# Gatus

Status page and uptime monitoring of HTTP, TCP, DNS and ICMP endpoints configured in one YAML file, with a PostgreSQL database for results backed up daily. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:gatus` (or `gatus`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. status.example.com |
| `version` | default `latest`: Tag of the twinproduction/gatus image |

After the deploy: Open https://<domain> for the status page. Add endpoints in the app's config file /etc/gatus/config.yaml (service web, Config files): saving it redeploys Gatus.

See [template.yaml](template.yaml) for what it creates.
