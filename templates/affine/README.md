# AFFiNE

Workspace for docs, whiteboards and databases in one (a Notion/Miro alternative) with real-time collaboration, with PostgreSQL (pgvector) backed up daily, Redis, and its uploaded files and key on volumes backed up daily.

Deploy it in flotila as `official:affine` (or `affine`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. affine.example.com |
| `version` | default `stable`: Tag of the ghcr.io/toeverything/affine image |

After the deploy: Open https://<domain> right away: the first-run setup creates the administrator account. Search indexing is off (no indexer service); set the MAILER_* variables to send invitations.

See [template.yaml](template.yaml) for what it creates.
