# wallabag

Read-it-later app that saves web articles for reading later in the browser, e-readers and mobile apps, with a PostgreSQL database backed up daily; saved images on a volume.

Deploy it in flotila as `official:wallabag` (or `wallabag`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. read.example.com |
| `version` | default `latest`: Tag of the wallabag/wallabag image |
| `secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as wallabag / wallabag, then change the password right away (Config, User information and Password). Sign-up is off; add users in Internal settings. Email needs SYMFONY__ENV__MAILER_DSN and SYMFONY__ENV__FROM_EMAIL in the env.

See [template.yaml](template.yaml) for what it creates.
