# OpenObserve

Logs, metrics and traces in one place with OpenTelemetry, Elasticsearch-compatible ingestion, dashboards and alerts, stored compressed on a volume.

Deploy it in flotila as `official:openobserve` (or `openobserve`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. observe.example.com |
| `version` | default `latest`: Tag of the openobserve/openobserve image |
| `admin_email` | required: The root user's email; you sign in with it |
| `admin_password` | required: The root user's password |

After the deploy: Open https://<domain> and sign in as <admin_email> with the password you chose. Send data over OTLP or the ingestion APIs with the credentials under Data sources.

See [template.yaml](template.yaml) for what it creates.
