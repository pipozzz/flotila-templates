# Windmill

Developer platform for scripts, workflows and internal tools (Python, TypeScript, Go, Bash, SQL) with a server app and a worker app, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:windmill` (or `windmill`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. windmill.example.com |
| `version` | default `main`: Tag of the ghcr.io/windmill-labs/windmill image |

After the deploy: Open https://<domain> and sign in as admin@windmill.dev with the password changeme, then change both right away. Add workers by raising the count of <name>-worker.

See [template.yaml](template.yaml) for what it creates.
