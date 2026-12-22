# Mattermost

Team chat with channels, threads, calls and integrations (a Slack alternative), with a PostgreSQL database backed up daily; files and plugins on volumes.

Deploy it in flotila as `official:mattermost` (or `mattermost`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chat.example.com |
| `version` | default `11.7.0`: Tag of the mattermost/mattermost-team-edition image |

After the deploy: Open https://<domain> to create the first account, which becomes the system admin.

See [template.yaml](template.yaml) for what it creates.
