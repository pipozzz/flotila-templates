# LanguageTool

Grammar and spell checker for more than 25 languages as your own HTTP API (a Grammarly alternative), for its browser extensions, editors and scripts; texts stay on your server.

Deploy it in flotila as `official:languagetool` (or `languagetool`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. grammar.example.com |
| `version` | default `6.8`: Tag of the erikvl87/languagetool image |

After the deploy: The API answers at https://<domain>/v2: try https://<domain>/v2/check?language=en-US&text=This+are+a+test. In LanguageTool's browser extension choose your own server in its settings and enter https://<domain>/v2. The API has no accounts, so anyone who knows the address can use it: limit it with the service's Access settings (allowed IPs) or a rate limit.

See [template.yaml](template.yaml) for what it creates.
