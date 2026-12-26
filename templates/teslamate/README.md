# TeslaMate

Data logger for Tesla cars (drives, charging, efficiency, battery health) with PostgreSQL backed up daily, behind flotila's sign-in because TeslaMate has no login of its own. Needs flotila 0.23 or newer (edge sign-in).

Deploy it in flotila as `official:teslamate` (or `teslamate`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. tesla.example.com |
| `version` | default `latest`: Tag of the teslamate/teslamate image |
| `time_zone` | default `Etc/UTC`: e.g. Europe/Berlin |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain>: flotila asks you to sign in (users of this project only), then sign in with your Tesla account tokens in TeslaMate. Grafana dashboards are separate: deploy the grafana template, add the database as a PostgreSQL data source and import the TeslaMate dashboards.

See [template.yaml](template.yaml) for what it creates.
