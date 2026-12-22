# SearXNG

Privacy-respecting metasearch engine that queries many search engines without tracking; stateless.

Deploy it in flotila as `official:searxng` (or `searxng`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. search.example.com |
| `version` | default `latest`: Tag of the searxng/searxng image |
| `secret` | secret, generated if empty |

After the deploy: Open https://<domain>. Set it as your browser's search engine with https://<domain>/search?q=%s.

See [template.yaml](template.yaml) for what it creates.
