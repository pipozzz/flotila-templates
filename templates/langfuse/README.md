# Langfuse

LLM engineering platform (traces, evaluations, prompt management) as a web app and a worker app, with PostgreSQL backed up daily, ClickHouse for traces, Valkey for the queue and S3 storage for event payloads. Needs flotila 0.35 or newer (ClickHouse's native protocol).

Deploy it in flotila as `official:langfuse` (or `langfuse`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. langfuse.example.com |
| `version` | default `4`: Tag of the langfuse/langfuse and langfuse/langfuse-worker images (keep them equal) |
| `nextauth_secret` | secret, generated if empty |
| `salt` | secret, generated if empty |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign up: the first account creates the organization. Set AUTH_DISABLE_SIGNUP=true on the web app once everyone has an account. Point the SDKs (v4 and newer, which send traces over OpenTelemetry) at https://<domain> with a project's API keys. Media uploads (images in traces) need a public S3 endpoint and are off.

See [template.yaml](template.yaml) for what it creates.
