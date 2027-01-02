# Typesense

Fast search engine with typo tolerance, filters, facets and vector search over an HTTP API, for the search box of a site or an app; the index on a volume backed up daily.

Deploy it in flotila as `official:typesense` (or `typesense`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. search.example.com |
| `version` | default `30.2`: Tag of the typesense/typesense image |
| `api_key` | secret, generated if empty |

After the deploy: Typesense has no pages of its own: call https://<domain> with the header X-TYPESENSE-API-KEY. The API key may do everything: keep it on your servers and make a search-only key for browsers (POST /keys). The whole index is kept in memory: raise the memory when it grows.

See [template.yaml](template.yaml) for what it creates.
