# Grist

Spreadsheet-database hybrid with formulas in Python, forms and an API (an Airtable alternative); documents and its home database on a volume.

Deploy it in flotila as `official:grist` (or `grist`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. grist.example.com |
| `version` | default `latest`: Tag of the gristlabs/grist image |
| `session_secret` | secret, generated if empty |
| `boot_key` | secret, generated if empty |

After the deploy: Open https://<domain>/boot and enter the boot key (the app's GRIST_BOOT_KEY env value) to sign in as the install admin, then run Quick setup to set the administrator's email and who may sign in. Other people sign in through an identity provider: set GRIST_OIDC_IDP_ISSUER, GRIST_OIDC_IDP_CLIENT_ID and GRIST_OIDC_IDP_CLIENT_SECRET (or SAML/forward auth) in the env. Formulas run in the Pyodide sandbox.

See [template.yaml](template.yaml) for what it creates.
