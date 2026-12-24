# Element Web

Matrix chat client in the browser, a static site pointed at your homeserver (e.g. one from the synapse template); no database or volume. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:element-web` (or `element-web`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the client, e.g. chat.example.com |
| `version` | default `latest`: Tag of the vectorim/element-web image |
| `homeserver_url` | required: Address of the Matrix homeserver, e.g. https://matrix.example.com |
| `server_name` | required: The homeserver's Matrix server name (the part after : in user IDs), e.g. matrix.example.com |

After the deploy: Open https://<domain> and sign in with an account of <homeserver_url>. The client's settings are the config file /app/config.json of the web service (app → Edit → Config files): edit it to add options, saving redeploys. Serve Element on its own domain, not the homeserver's.

See [template.yaml](template.yaml) for what it creates.
