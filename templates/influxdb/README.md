# InfluxDB

Time series database for metrics, sensors and events with a web UI, dashboards and tasks, set up on first start with an organization, a bucket and an admin token, data on a volume.

Deploy it in flotila as `official:influxdb` (or `influxdb`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. influx.example.com |
| `version` | default `2`: Tag of the influxdb image |
| `admin_user` | default `admin` |
| `admin_password` | required: At least 8 characters |
| `org` | default `main` |
| `bucket` | default `default` |
| `retention` | default ``: e.g. 30d; empty keeps data forever |
| `admin_token` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Clients write with the admin token (the app's env DOCKER_INFLUXDB_INIT_ADMIN_TOKEN) or tokens you make under Load Data > API Tokens, to org <org> and bucket <bucket>.

See [template.yaml](template.yaml) for what it creates.
