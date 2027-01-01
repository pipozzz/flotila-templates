# MLflow

Tracking of machine learning experiments and LLM traces, with metrics, models and a model registry; sign-in with an admin made on the first start, a PostgreSQL database and artifacts on a volume, both backed up daily.

Deploy it in flotila as `official:mlflow` (or `mlflow`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. mlflow.example.com |
| `version` | default `v3.19.0-full`: Tag of the ghcr.io/mlflow/mlflow image; take one that ends with -full, the others have no database driver |
| `admin_user` | default `admin`: Signs in the administrator |
| `admin_password` | required, secret: At least 12 characters |
| `secret_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the admin's username and password. Clients use MLFLOW_TRACKING_URI=https://<domain> with MLFLOW_TRACKING_USERNAME and MLFLOW_TRACKING_PASSWORD. The admin adds users at https://<domain>/signup; they can read everything, and change what they made or were given.

See [template.yaml](template.yaml) for what it creates.
