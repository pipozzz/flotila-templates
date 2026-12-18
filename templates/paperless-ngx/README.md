# Paperless-ngx

Document management with OCR and full-text search, with PostgreSQL backed up daily and Redis; documents on volumes.

Deploy it in flotila as `official:paperless-ngx` (or `paperless-ngx`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. docs.example.com |
| `version` | default `latest`: Tag of the ghcr.io/paperless-ngx/paperless-ngx image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it |
| `ocr_language` | default `eng`: Tesseract code(s), e.g. eng or deu+eng |
| `timezone` | default `UTC` |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. Documents live on the media volume.

See [template.yaml](template.yaml) for what it creates.
