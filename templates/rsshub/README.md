# RSSHub

Generates RSS feeds for thousands of sites and services that have none, with Redis as its cache and an access key so only you can use it.

Deploy it in flotila as `official:rsshub` (or `rsshub`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. rsshub.example.com |
| `version` | default `latest`: Tag of the diygod/rsshub image |
| `access_key` | secret, generated if empty |

After the deploy: Feeds are at https://<domain>/<route>?key=<access key> (the app's env ACCESS_KEY); find routes at docs.rsshub.app. Routes that need a browser use the chromium-bundled image tag.

See [template.yaml](template.yaml) for what it creates.
