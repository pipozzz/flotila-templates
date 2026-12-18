# Shlink

URL shortener with visit statistics and a REST API, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:shlink` (or `shlink`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. s.example.com |
| `version` | default `stable`: Tag of the shlinkio/shlink image |
| `api_key` | required: First API key, for the web client and the REST API |

After the deploy: Short links are https://<domain>/<code>. Manage them with the API key you chose in the Shlink web client (app.shlink.io) or the REST API.

See [template.yaml](template.yaml) for what it creates.
