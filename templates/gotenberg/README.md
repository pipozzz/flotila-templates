# Gotenberg

Stateless API that converts HTML, Markdown, URLs and office documents to PDF with Chromium and LibreOffice, behind its own basic authentication; no database or volume.

Deploy it in flotila as `official:gotenberg` (or `gotenberg`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pdf.example.com |
| `version` | default `latest`: Tag of the gotenberg/gotenberg image |
| `user` | default `gotenberg`: API user for basic authentication |
| `password` | secret, generated if empty |

After the deploy: Gotenberg has no UI. Send requests to https://<domain> (e.g. POST /forms/chromium/convert/url) with the user <user> and the password from the app's env (GOTENBERG_API_BASIC_AUTH_PASSWORD). Apps in the same project can call it inside the cluster at its service address instead of the public domain.

See [template.yaml](template.yaml) for what it creates.
