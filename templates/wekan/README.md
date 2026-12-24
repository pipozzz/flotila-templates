# WeKan

Kanban board for teams (a Trello alternative) with swimlanes, checklists, due dates and attachments, with a MongoDB database backed up daily and its files on a volume backed up daily.

Deploy it in flotila as `official:wekan` (or `wekan`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. kanban.example.com |
| `version` | default `latest`: Tag of the ghcr.io/wekan/wekan image |

After the deploy: Open https://<domain> right away and register: the first account becomes the admin. Then turn off self-registration in Admin Panel, Settings, Registration if nobody else should sign up. Set MAIL_URL and MAIL_FROM to send invitations and password resets.

See [template.yaml](template.yaml) for what it creates.
