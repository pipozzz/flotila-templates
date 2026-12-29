# LibreTranslate

Machine translation of texts and documents as a web page and an HTTP API (a Google Translate alternative) that runs on your server; language models kept on a volume.

Deploy it in flotila as `official:libretranslate` (or `libretranslate`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. translate.example.com |
| `version` | default `v1.11.0`: Tag of the libretranslate/libretranslate image |
| `languages` | default `en,de,fr,es`: Codes separated by commas, English included, e.g. en,de,sk |
| `requests_per_minute` | default `60`: Limit per client address in each of the two workers |

After the deploy: Open https://<domain>; the API is POST https://<domain>/translate, described at https://<domain>/docs. The first start downloads the models of the chosen languages (roughly 100 to 300 MB each), so it takes a few minutes. Add languages in LT_LOAD_ONLY in the app's env and give the service more memory for them. The page and the API have no accounts, only a limit of <requests_per_minute> requests a minute per address in each of the two workers: use the service's Access settings (allowed IPs or Sign in with flotila) to keep them private.

See [template.yaml](template.yaml) for what it creates.
