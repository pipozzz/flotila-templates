# Apprise API

One HTTP API that sends notifications to over 100 services (email, Slack, Telegram, ntfy, ...), behind a password at the edge, saved configurations on a volume. Needs flotila 0.32 or newer (basic auth from a template).

Deploy it in flotila as `official:apprise-api` (or `apprise-api`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. apprise.example.com |
| `version` | default `latest`: Tag of the caronc/apprise image |
| `user` | default `apprise` |
| `password` | required: The edge asks for it (8 to 72 characters) |

After the deploy: Open https://<domain> and sign in as <user> with the password you chose (the browser asks). Save a configuration under a key, then send with POST https://<user>:<password>@<domain>/notify/<key>. Apps that call it need the user and password in the URL (apprise://, apprises:// or http(s)://user:password@...).

See [template.yaml](template.yaml) for what it creates.
