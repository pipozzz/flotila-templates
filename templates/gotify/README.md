# Gotify

Self-hosted push notifications with a REST API, web UI and Android app; data on a volume.

Deploy it in flotila as `official:gotify` (or `gotify`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. push.example.com |
| `version` | default `latest`: Tag of the gotify/server image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
