# PlantUML Server

Turns PlantUML text into sequence, class, component and other diagrams as PNG, SVG or text, with an editor in the browser and URLs that wikis and IDEs can use; keeps nothing.

Deploy it in flotila as `official:plantuml` (or `plantuml`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. plantuml.example.com |
| `version` | default `jetty-v1.2026.10`: Tag of the plantuml/plantuml-server image |

After the deploy: Open https://<domain> to write a diagram, or enter https://<domain> as the PlantUML server in your editor or wiki. Anyone who can open the site can render diagrams (120 requests a minute per address): limit it in the service's Access settings if you need to. Diagrams cannot include files or URLs (PLANTUML_SECURITY_PROFILE in the app's env); the standard library works.

See [template.yaml](template.yaml) for what it creates.
