# PsiTransfer

Simple file sharing with resumable uploads of large files, password-protected expiring links and a QR code, uploads behind a password, files on a volume.

Deploy it in flotila as `official:psitransfer` (or `psitransfer`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. share.example.com |
| `version` | default `v2`: Tag of the psitrax/psitransfer image |
| `upload_password` | secret, generated if empty |
| `admin_password` | secret, generated if empty |

After the deploy: Open https://<domain>: uploading asks for the upload password (the app's env PSITRANSFER_UPLOAD_PASS); downloads work with the link alone. The admin page https://<domain>/admin uses PSITRANSFER_ADMIN_PASS.

See [template.yaml](template.yaml) for what it creates.
