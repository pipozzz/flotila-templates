# NetBox

Source of truth for networks and data centres (IPAM, DCIM, circuits, virtualization) with a REST and GraphQL API, a background worker, PostgreSQL backed up daily and Redis.

Deploy it in flotila as `official:netbox` (or `netbox`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. netbox.example.com |
| `version` | default `v4.7`: Tag of the netboxcommunity/netbox image |
| `admin_user` | default `admin` |
| `admin_email` | default `admin@example.com` |
| `admin_password` | required: You sign in with it |
| `secret_key` | secret, generated if empty |
| `token_pepper` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. API tokens are made under your profile. Custom scripts and reports go into the worker and web through the app's image or plugins.

See [template.yaml](template.yaml) for what it creates.
