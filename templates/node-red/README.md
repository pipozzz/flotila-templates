# Node-RED

Low-code flow editor for wiring APIs, devices and services together, with the editor behind a sign-in; flows, credentials and installed nodes on a volume. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:node-red` (or `node-red`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. flows.example.com |
| `version` | default `latest`: Tag of the nodered/node-red image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in to the editor with it |
| `credential_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. Flows, credentials and nodes installed from the palette are on the data volume. HTTP-in endpoints of your flows are public at the same domain.

See [template.yaml](template.yaml) for what it creates.
