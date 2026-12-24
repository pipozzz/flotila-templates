# Synapse

Matrix homeserver for federated chat (pair it with Element Web), with PostgreSQL backed up daily; signing key and media on a volume. Needs flotila 0.13 or newer (config files).

Deploy it in flotila as `official:synapse` (or `synapse`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain and the Matrix server name, e.g. matrix.example.com |
| `version` | default `latest`: Tag of the ghcr.io/element-hq/synapse image |
| `registration_shared_secret` | secret, generated if empty |
| `macaroon_secret_key` | secret, generated if empty |
| `form_secret` | secret, generated if empty |

After the deploy: Users are @name:<domain>; the server name cannot change once rooms exist. Registration is closed: create the first admin in the app's terminal (Shell tab, or flotila exec) with register_new_matrix_user -c /config/homeserver.yaml -u admin -a http://localhost:8008 (it asks for a password), then sign in from any Matrix client (e.g. the element-web template) with the homeserver https://<domain>. Federation runs over port 443: Synapse serves /.well-known/matrix/server itself. The configuration is the secret config file /config/homeserver.yaml of the web service (app → Edit → Config files); saving it redeploys Synapse.

See [template.yaml](template.yaml) for what it creates.
