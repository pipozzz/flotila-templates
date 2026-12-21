# Trilium Notes

Hierarchical note-taking for large personal knowledge bases, with scripting, sync and encryption (TriliumNext); data on a volume.

Deploy it in flotila as `official:trilium` (or `trilium`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. notes.example.com |
| `version` | default `latest`: Tag of the triliumnext/trilium image |

After the deploy: Open https://<domain> to set the password.

See [template.yaml](template.yaml) for what it creates.
