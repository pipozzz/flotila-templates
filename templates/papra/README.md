# Papra

A minimal archive for documents: upload, tag, search the text and share with your family or team. Registration is closed.

Deploy it in flotila as `official:papra` (or `papra`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. docs.example.com |
| `version` | default `26.8.0`: Tag of the ghcr.io/papra-hq/papra image, without -rootless |
| `admin_email` | required |
| `admin_password` | required, secret: At least 8 characters |
| `auth_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password. To let other people in, set AUTH_IS_REGISTRATION_ENABLED to true in the app's environment while they register; organizations share documents between accounts. Mails (password resets) are only logged until EMAILS_DRIVER and its settings are set.

See [template.yaml](template.yaml) for what it creates.
