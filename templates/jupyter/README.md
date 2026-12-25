# JupyterLab

JupyterLab notebooks with the scientific Python stack (pandas, NumPy, SciPy, matplotlib, scikit-learn), behind a token, with your work on a volume.

Deploy it in flotila as `official:jupyter` (or `jupyter`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. lab.example.com |
| `version` | default `latest`: Tag of the quay.io/jupyter/scipy-notebook image |
| `token` | secret, generated if empty |

After the deploy: Open https://<domain>/lab?token=<token> (the app's env JUPYTER_TOKEN); JupyterLab keeps you signed in afterwards. Save notebooks under work/: only that folder is on the volume.

See [template.yaml](template.yaml) for what it creates.
