# Manyfold

Library of 3D print models with previews in the browser, tags, creators and collections, search for duplicates and other problems; the admin and the library made before the first start, with PostgreSQL, Redis and the models on a volume backed up daily.

Deploy it in flotila as `official:manyfold` (or `manyfold`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. models.example.com |
| `version` | default `0.157.0`: Tag of the manyfold3d/manyfold image |
| `admin_user` | default `owner`: Letters, digits, dots, dashes and underscores |
| `admin_email` | required: Of the admin account |
| `admin_password` | required, secret: Of the admin account |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password, then upload models (STL, 3MF, OBJ, whole ZIP archives). Nobody can sign up: add people under Settings > Users. Email needs SMTP_SERVER, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD and SMTP_FROM_ADDRESS in the app's environment.

See [template.yaml](template.yaml) for what it creates.
