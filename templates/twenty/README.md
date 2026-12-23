# Twenty

Open-source CRM (a Salesforce alternative) with a server app and a worker app, with a PostgreSQL database backed up daily, Redis for the job queue and S3 storage for files.

Deploy it in flotila as `official:twenty` (or `twenty`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. crm.example.com |
| `version` | default `latest`: Tag of the twentycrm/twenty image |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign up: the first account creates the workspace. Set the EMAIL_* variables on both apps to send invitations and notifications.

See [template.yaml](template.yaml) for what it creates.
