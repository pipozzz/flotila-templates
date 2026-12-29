# Browserless

Headless Chromium as a service for Puppeteer and Playwright, with an API for screenshots, PDFs and page content, protected by a token; keeps nothing. Needs flotila 0.36 or newer.

Deploy it in flotila as `official:browserless` (or `browserless`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chrome.example.com |
| `version` | default `v2.68.0`: Tag of the ghcr.io/browserless/chromium image |
| `token` | secret, generated if empty |

After the deploy: Connect Puppeteer or Playwright to wss://<domain>?token=TOKEN, or POST to https://<domain>/pdf?token=TOKEN; the token is TOKEN in the app's env. The browser opens any page it is told to, also inside your network, so give the token only to code you trust. Free under the SSPL; closed-source commercial products need a license (https://www.browserless.io).

See [template.yaml](template.yaml) for what it creates.
