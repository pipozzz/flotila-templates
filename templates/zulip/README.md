# Zulip

Team chat organised in streams and topics (a Slack alternative), with PostgreSQL backed up daily, RabbitMQ, Redis and memcached next to the server; uploads and generated secrets on a volume. Needs flotila 0.16 or newer (sidecars).

Deploy it in flotila as `official:zulip` (or `zulip`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chat.example.com |
| `version` | default `13.5-0`: Tag of the ghcr.io/zulip/zulip-server image (always <zulip>-<revision>; there is no latest) |
| `admin_email` | required: Shown to users as the server's contact (ZULIP_ADMINISTRATOR) |
| `secret_key` | secret, generated if empty |
| `memcached_password` | secret, generated if empty |

After the deploy: Zulip has no sign-up page until an organization exists: open the app's terminal (Shell tab, or flotila exec) and run su zulip -c '/home/zulip/deployments/current/manage.py generate_realm_creation_link', then open the printed link to create the organization and its owner (no email needed). The first start takes several minutes. Email is optional: without SMTP Zulip sends no invitations or notifications; to send them set SETTING_EMAIL_HOST, SETTING_EMAIL_HOST_USER, SETTING_EMAIL_PORT, SETTING_EMAIL_USE_TLS, SETTING_NOREPLY_EMAIL_ADDRESS and SECRETS_email_password in the env. Search uses PostgreSQL's standard English dictionary (without Zulip's hunspell stemming).

See [template.yaml](template.yaml) for what it creates.
