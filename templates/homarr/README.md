# Homarr

Customizable dashboard for your services with integrations and widgets; data on a volume.

Deploy it in flotila as `official:homarr` (or `homarr`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. home.example.com |
| `version` | default `latest`: Tag of the ghcr.io/homarr-labs/homarr image |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> to go through the onboarding and create the admin account.

See [template.yaml](template.yaml) for what it creates.
