# Glance

Self-hosted start page that puts feeds, calendars, weather, releases and service status in one dashboard, behind its own sign-in; configured in a YAML file kept by flotila. Needs flotila 0.24.1 or newer (config files, secret length).

Deploy it in flotila as `official:glance` (or `glance`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. start.example.com |
| `version` | default `latest`: Tag of the glanceapp/glance image |
| `admin_user` | default `admin`: You sign in with this name |
| `password` | required: You sign in with it |
| `auth_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose. The dashboard is the config file /app/config/glance.yml (service web, Config files): saving it redeploys Glance. Widgets are described at https://github.com/glanceapp/glance/blob/main/docs/configuration.md; put API keys in the env and write <NAME> in the file. Docker containers widgets are not available.

See [template.yaml](template.yaml) for what it creates.
