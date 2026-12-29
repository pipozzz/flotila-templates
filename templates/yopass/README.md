# Yopass

Share passwords, secrets and files through one-time links that expire; encrypted in the browser, so the server never sees them, kept in Valkey until opened.

Deploy it in flotila as `official:yopass` (or `yopass`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. secret.example.com |
| `version` | default `17.1.0`: Tag of the jhaals/yopass image |

After the deploy: Open https://<domain>. Anyone who opens the page can create a secret; use the service's Access settings to limit it, but then those who receive a link must pass them too. Secrets live only in Valkey and are not backed up on purpose.

See [template.yaml](template.yaml) for what it creates.
