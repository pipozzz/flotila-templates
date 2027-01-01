# Checkmate

Monitoring of websites, page speed, servers, ports, game servers and Docker containers with incidents, alerts to chat and email, maintenance windows and public status pages, with a MongoDB database backed up daily.

Deploy it in flotila as `official:checkmate` (or `checkmate`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. uptime.example.com |
| `version` | default `v4.4.0`: Tag of the ghcr.io/bluewave-labs/checkmate image |
| `setup_token` | required, secret: Entered once to create the first account, so nobody else can |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and create the first account with the setup token you chose; more people join by invitation. To watch a server's CPU, memory and disk install the Capture agent on it. Alerts by email need SMTP in Settings.

See [template.yaml](template.yaml) for what it creates.
