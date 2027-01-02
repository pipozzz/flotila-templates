# Flagsmith

Feature flags, remote config and segments for apps and sites, with SDKs for most languages; the administrator and the organisation made before the first start, a PostgreSQL database backed up daily.

Deploy it in flotila as `official:flagsmith` (or `flagsmith`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. flags.example.com |
| `version` | default `2.304.0`: Tag of the flagsmith/flagsmith image |
| `organisation` | default `My organisation`: Name of the first organisation |
| `admin_email` | required: You sign in with it |
| `admin_password` | required, secret: Of the administrator |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password, then make a project. SDKs need the address https://<domain>/api/v1/ beside the key of an environment. People join by an invitation from the organisation's page; email needs EMAIL_BACKEND, EMAIL_HOST, EMAIL_PORT, EMAIL_HOST_USER, EMAIL_HOST_PASSWORD and SENDER_EMAIL in the app's environment, a link works without it.

See [template.yaml](template.yaml) for what it creates.
