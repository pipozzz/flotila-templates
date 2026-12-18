# Open WebUI

Chat interface for LLMs (OpenAI-compatible APIs and Ollama); data on a volume.

Deploy it in flotila as `official:open-webui` (or `open-webui`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chat.example.com |
| `version` | default `main`: Tag of the ghcr.io/open-webui/open-webui image |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and register: the first account becomes the administrator. Add model connections (an OpenAI-compatible API key or an Ollama URL) in the admin settings.

See [template.yaml](template.yaml) for what it creates.
