# Paperless-AI

AI companion for Paperless-ngx that tags, titles and sorts new documents with OpenAI, Ollama or another LLM and answers questions about your archive, with its data on a volume.

Deploy it in flotila as `official:paperless-ai` (or `paperless-ai`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. paperless-ai.example.com |
| `version` | default `latest`: Tag of the clusterzx/paperless-ai image |
| `admin_user` | default `admin` |
| `admin_password` | required |
| `paperless_url` | required: e.g. https://paperless.example.com/api |
| `paperless_token` | required: From your Paperless-ngx profile |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password. Finish the setup with your LLM provider and key. Automatic processing of the whole archive is off: turn it on in the settings when the results look right.

See [template.yaml](template.yaml) for what it creates.
