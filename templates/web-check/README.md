# Web-Check

All-in-one check of any website with its DNS, TLS, headers, redirects, trackers, open ports, technologies, screenshot and more; nothing stored, open to the project's flotila users only.

Deploy it in flotila as `official:web-check` (or `web-check`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. check.example.com |
| `version` | default `2.4.12`: Tag of the lissy93/web-check image |

After the deploy: Open https://<domain> and sign in with your flotila account: whoever can use it makes requests from your network, so the edge lets in only the project's users. Some checks need API keys in the app's env (GOOGLE_CLOUD_API_KEY, SHODAN_API_KEY).

See [template.yaml](template.yaml) for what it creates.
