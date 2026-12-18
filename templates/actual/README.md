# Actual Budget

Local-first personal finance and envelope budgeting; data on a volume.

Deploy it in flotila as `official:actual` (or `actual`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. budget.example.com |
| `version` | default `latest`: Tag of the actualbudget/actual-server image |

After the deploy: Open https://<domain> to set the server password.

See [template.yaml](template.yaml) for what it creates.
