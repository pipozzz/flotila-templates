# Prefect

Workflow orchestration for Python data pipelines with schedules, retries, a UI and an API behind basic auth, with PostgreSQL backed up daily.

Deploy it in flotila as `official:prefect` (or `prefect`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. prefect.example.com |
| `version` | default `3-latest`: Tag of the prefecthq/prefect image |
| `admin_user` | default `admin` |
| `admin_password` | required: Basic auth for the UI and the API |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Point workers and flows at it with PREFECT_API_URL=https://<domain>/api and PREFECT_API_AUTH_STRING=<admin_user>:<password>.

See [template.yaml](template.yaml) for what it creates.
