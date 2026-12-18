# Stirling-PDF

PDF toolbox in the browser (merge, split, convert, OCR, sign); stateless.

Deploy it in flotila as `official:stirling-pdf` (or `stirling-pdf`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. pdf.example.com |
| `version` | default `latest`: Tag of the stirlingtools/stirling-pdf image |

After the deploy: Open https://<domain>. Anyone who can reach it can use it: add basic auth or allowed IPs on the service if it should stay private.

See [template.yaml](template.yaml) for what it creates.
