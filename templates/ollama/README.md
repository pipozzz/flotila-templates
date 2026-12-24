# Ollama

Runs open large language models (Llama, Mistral, Gemma, Qwen and more) on the CPU behind an HTTP API, behind a password at the edge; models on a volume. Needs flotila 0.32 or newer (basic auth from a template).

Deploy it in flotila as `official:ollama` (or `ollama`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. ollama.example.com |
| `version` | default `latest`: Tag of the ollama/ollama image |
| `user` | default `ollama` |
| `password` | required: The edge asks for it (8 to 72 characters) |

After the deploy: Ollama has no web UI and no accounts: the edge asks for <user> and the password you chose. Pull a model through the API, e.g. curl -u <user>:<password> https://<domain>/api/pull -d '{"model": "llama3.2"}', then chat with POST /api/chat or point a client (Open WebUI, an OpenAI-compatible SDK at https://<domain>/v1) at it with the same user and password. It runs on the CPU: small models are usable. The service gets 4 GB, enough for 1-3B models (llama3.2, qwen2.5:3b); raise its memory in the app's settings for bigger ones (a 7-8B model needs about 8 GB). Models are kept on the models volume.

See [template.yaml](template.yaml) for what it creates.
