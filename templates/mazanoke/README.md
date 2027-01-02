# MAZANOKE

Image compressor and converter (JPG, PNG, WebP, HEIC, AVIF, TIFF, GIF, SVG, ICO) that works entirely in the browser; pictures never leave your computer, nothing to store.

Deploy it in flotila as `official:mazanoke` (or `mazanoke`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. images.example.com |
| `version` | default `v1.1.7`: Tag of the ghcr.io/civilblur/mazanoke image |

After the deploy: Open https://<domain>. There are no accounts: every picture is processed in the visitor's browser and nothing is uploaded. To keep the site to yourself, turn on Sign in with flotila in the service's Access settings.

See [template.yaml](template.yaml) for what it creates.
