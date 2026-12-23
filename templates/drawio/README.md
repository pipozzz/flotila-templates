# draw.io

Diagram editor for flowcharts, network and UML diagrams (diagrams.net); stateless, diagrams are saved to your device or cloud storage.

Deploy it in flotila as `official:drawio` (or `drawio`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. diagrams.example.com |
| `version` | default `latest`: Tag of the jgraph/drawio image |

After the deploy: Open https://<domain>. Diagrams are saved where you choose (this device, a browser's storage or a cloud drive), not on the server.

See [template.yaml](template.yaml) for what it creates.
