# Home Assistant

Home automation for thousands of devices and services, with dashboards, automations and the mobile apps, its configuration on a volume backed up daily. Needs flotila 0.36 or newer (entrypoint).

Deploy it in flotila as `official:home-assistant` (or `home-assistant`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. home.example.com |
| `version` | default `stable`: Tag of the ghcr.io/home-assistant/home-assistant image |
| `time_zone` | default `Etc/UTC`: e.g. Europe/Berlin |

After the deploy: Open https://<domain> right away: whoever opens it first creates the owner account. Integrations that discover devices on the local network (mDNS, Bluetooth, USB) do not work in a cluster; cloud and IP-based integrations do. Edit configuration.yaml in the app's terminal under /config.

See [template.yaml](template.yaml) for what it creates.
