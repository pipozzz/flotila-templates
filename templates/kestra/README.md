# Kestra

Workflow orchestration with flows written in YAML, schedules, triggers and plugins, with PostgreSQL for flows and executions, backed up daily, and its file storage on a volume backed up daily. Needs flotila 0.16 or newer (sidecars).

Deploy it in flotila as `official:kestra` (or `kestra`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. kestra.example.com |
| `version` | default `latest-slim`: Tag of the kestra/kestra image (a -slim one: plugins are installed at start) |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account. The template runs the slim image (the full one is about 10 GB) and installs the Shell scripts and Notifications plugins at every start; add others (Maven coordinates, see kestra.io/plugins) to the plugins init task's command in the app's settings. Script tasks run as processes inside the Kestra container, not in Docker containers (flotila gives apps no Docker socket): Shell works, the image has no Python or Node, and a flow that sets a Docker task runner or a containerImage will fail.

See [template.yaml](template.yaml) for what it creates.
