# Penpot

Design and prototyping tool for teams (a Figma alternative), as a frontend, a backend and an exporter app, with PostgreSQL backed up daily, Valkey and S3 storage for assets. Needs a flotila newer than 0.32 (service addresses).

Deploy it in flotila as `official:penpot` (or `penpot`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. design.example.com |
| `version` | default `latest`: Tag of the penpotapp/frontend, backend and exporter images (keep them equal) |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and register: email verification is off, so the account works at once (set disable-registration in PENPOT_FLAGS of the backend and frontend apps once everyone has one). Email (invitations, password resets) needs enable-smtp in PENPOT_FLAGS and the PENPOT_SMTP_* variables on the backend app.

See [template.yaml](template.yaml) for what it creates.
