# Label Studio

Data labeling for text, images, audio, video and time series to train and evaluate ML models, with PostgreSQL backed up daily and uploads on a volume.

Deploy it in flotila as `official:label-studio` (or `label-studio`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. label.example.com |
| `version` | default `latest`: Tag of the heartexlabs/label-studio image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password. Sign-up needs an invite link (Organization > Add people).

See [template.yaml](template.yaml) for what it creates.
