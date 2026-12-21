# changedetection.io

Watches web pages for changes and notifies you (price drops, restocks, updates); behind flotila sign-in, data on a volume.

Deploy it in flotila as `official:changedetection` (or `changedetection`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. changes.example.com |
| `version` | default `latest`: Tag of the ghcr.io/dgtlmoon/changedetection.io image |

After the deploy: Open https://<domain>: flotila's sign-in lets the project's users in. Notifications are set up in the app (Apprise URLs).

See [template.yaml](template.yaml) for what it creates.
