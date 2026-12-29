# Mermaid Live Editor

Editor for diagrams written as text (flowcharts, sequence, Gantt, class and ER diagrams) with a live preview and shareable links; static, diagrams stay in the browser.

Deploy it in flotila as `official:mermaid-live-editor` (or `mermaid-live-editor`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. diagrams.example.com |
| `version` | default `latest`: Tag of the ghcr.io/mermaid-js/mermaid-live-editor image |

After the deploy: Open https://<domain>. There are no accounts and nothing is stored on the server: a diagram lives in the browser and in the link you share. PNG and SVG links in the Actions menu use the public mermaid.ink service; the download buttons do not.

See [template.yaml](template.yaml) for what it creates.
