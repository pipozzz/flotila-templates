# Huginn

Agents that watch websites, feeds and APIs and act on what they find (an IFTTT/Zapier alternative you host), web and job workers in one app, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:huginn` (or `huginn`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. huginn.example.com |
| `version` | default `latest`: Tag of the ghcr.io/huginn/huginn image |
| `admin_user` | default `admin` |
| `admin_password` | required: You sign in with it (at least 8 characters) |
| `app_secret_token` | secret, generated if empty |
| `invitation_code` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the admin password you chose. New users sign up with the invitation code in the app's INVITATION_CODE env. Set the SMTP_* variables for email agents and password resets.

See [template.yaml](template.yaml) for what it creates.
