# Cap

CAPTCHA you host yourself, a light and private replacement for reCAPTCHA, hCaptcha and Turnstile; browsers solve a small proof of work, and a dashboard manages the sites' keys, rules and statistics, with Valkey and the statistics on a volume, both backed up daily.

Deploy it in flotila as `official:cap` (or `cap`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. cap.example.com; visitors' browsers reach it too |
| `version` | default `4.3.1`: Tag of the tiago2/cap image |
| `admin_key` | required, secret: Password of the dashboard and its API, at least 12 characters, better 32 |

After the deploy: Open https://<domain> and sign in with the admin key you chose, then create a site key. On your page load the widget and set its endpoint to https://<domain>/<site key>/; your server checks the token at https://<domain>/<site key>/siteverify with the secret key. See https://trycap.dev/guide/.

See [template.yaml](template.yaml) for what it creates.
