# Kroki

One API that turns text into diagrams with PlantUML, Graphviz, D2, Structurizr, DBML, Vega, WaveDrom, TikZ and more, for wikis and documentation; keeps nothing.

Deploy it in flotila as `official:kroki` (or `kroki`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. kroki.example.com |
| `version` | default `0.39.0`: Tag of the yuzutech/kroki image (over 1 GB to download) |

After the deploy: Enter https://<domain> as the Kroki server in your wiki or documentation tool, or try https://<domain>/graphviz/svg/eNpLyUwvSizIUHBXqPZIzcnJ17ULzy_KSanlAgB1EAjQ. Anyone who can open the site can render diagrams (120 requests a minute per address): limit it in the service's Access settings if you need to. Mermaid, BPMN and Excalidraw need their companion images: for Mermaid, add an app with the image yuzutech/kroki-mermaid on port 8002 and set KROKI_MERMAID_HOST and KROKI_MERMAID_PORT in this one to its internal host and port.

See [template.yaml](template.yaml) for what it creates.
