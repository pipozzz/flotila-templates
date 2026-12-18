# Grafana

Dashboards and alerting over your metrics, logs and databases, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:grafana` (or `grafana`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. grafana.example.com |
| `version` | default `latest`: Tag of the grafana/grafana image |
| `admin_password` | required: You sign in with it |

After the deploy: Open https://<domain> and sign in as admin with the admin password you chose.

See [template.yaml](template.yaml) for what it creates.
