# BentoPDF

PDF toolkit that works entirely in the browser (merge, split, compress, convert, edit, sign); files never leave your computer, nothing to store.

Deploy it in flotila as `official:bentopdf` (or `bentopdf`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pdf.example.com |
| `version` | default `2.8.12`: Tag of the ghcr.io/alam00000/bentopdf-simple image |

After the deploy: Open https://<domain>. There are no accounts: every file is processed in the visitor's browser and nothing is uploaded. To keep the site to yourself, turn on Sign in with flotila in the service's Access settings.

See [template.yaml](template.yaml) for what it creates.
