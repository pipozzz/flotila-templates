# Moodist

Ambient sounds for focus and calm (rain, cafe, nature and more) that you mix in the browser, with a timer and notepad; static, no accounts.

Deploy it in flotila as `official:moodist` (or `moodist`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. sounds.example.com |
| `version` | default `v3.1.1`: Tag of the ghcr.io/remvze/moodist image |

After the deploy: Open https://<domain>. Mixes and settings are kept in the visitor's browser.

See [template.yaml](template.yaml) for what it creates.
