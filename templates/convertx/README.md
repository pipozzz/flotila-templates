# ConvertX

Online converter for more than a thousand formats of images, video, audio, documents and e-books that runs on your server; the account made on the first start and sign-up closed.

Deploy it in flotila as `official:convertx` (or `convertx`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. convert.example.com |
| `version` | default `v0.20.0`: Tag of the ghcr.io/c4illin/convertx image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with <admin_email> and the password you chose. Converted files are deleted after a day (AUTO_DELETE_EVERY_N_HOURS). To add people, set ACCOUNT_REGISTRATION to true in the app's env while they sign up, then back to false. The image has every converter inside and is large (about 1.5 GB to download), so the first deploy takes a while; give the service more memory for large videos.

See [template.yaml](template.yaml) for what it creates.
