# Apache Answer

Q&A platform for communities and teams (like Stack Overflow) with tags, votes, reputation and plugins, installed on first start with PostgreSQL backed up daily.

Deploy it in flotila as `official:answer` (or `answer`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. answers.example.com |
| `version` | default `latest`: Tag of the apache/answer image |
| `site_name` | default `Answers` |
| `admin_name` | default `admin` |
| `admin_email` | required: You sign in with it |
| `admin_password` | required: At least 8 characters |

After the deploy: Open https://<domain> and sign in as <admin_email> with the admin password. Anyone can read and register by default: change that in Admin > Login (registration, login required).

See [template.yaml](template.yaml) for what it creates.
