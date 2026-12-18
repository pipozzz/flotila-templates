# DocuSeal

Document signing (a DocuSign alternative) with a PostgreSQL database backed up daily; documents on a volume.

Deploy it in flotila as `official:docuseal` (or `docuseal`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. sign.example.com |
| `version` | default `latest`: Tag of the docuseal/docuseal image |
| `secret_key_base` | secret, generated if empty |

After the deploy: Open https://<domain> to create the admin account. Sending signature requests by email needs SMTP settings.

See [template.yaml](template.yaml) for what it creates.
