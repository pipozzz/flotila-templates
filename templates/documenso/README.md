# Documenso

Document signing platform (a DocuSign alternative) for sending PDFs to sign, with a PostgreSQL database backed up daily and the signing certificate on a volume.

Deploy it in flotila as `official:documenso` (or `documenso`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. sign.example.com |
| `version` | default `latest`: Tag of the documenso/documenso image |
| `nextauth_secret` | secret, generated if empty |
| `encryption_key` | secret, generated if empty |
| `encryption_secondary_key` | secret, generated if empty |
| `signing_passphrase` | secret, generated if empty |

After the deploy: Email is needed to verify new accounts and to send documents: set NEXT_PRIVATE_SMTP_HOST, NEXT_PRIVATE_SMTP_PORT, NEXT_PRIVATE_SMTP_USERNAME and NEXT_PRIVATE_SMTP_PASSWORD (NEXT_PRIVATE_SMTP_SECURE=true for port 465) in the app's env, then open https://<domain> and sign up. The first start creates a self-signed signing certificate (/opt/documenso/cert.p12, 10 years) with the certificate passphrase: signatures are valid but not trusted by PDF readers; for a trusted one, replace the file with your own .p12 and set NEXT_PRIVATE_SIGNING_PASSPHRASE to its passphrase. Set NEXT_PUBLIC_DISABLE_SIGNUP=true once everyone has an account.

See [template.yaml](template.yaml) for what it creates.
