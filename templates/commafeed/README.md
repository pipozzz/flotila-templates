# CommaFeed

Google Reader inspired feed reader with a Fever API for mobile apps, with a PostgreSQL database backed up daily.

Deploy it in flotila as `official:commafeed` (or `commafeed`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. feeds.example.com |
| `version` | default `latest`: Tag of the athou/commafeed image (native build; -jvm tags run on a JVM) |
| `session_key` | secret, generated if empty |

After the deploy: Open https://<domain> right away: the first visitor creates the admin account on the setup page. Registrations stay off (COMMAFEED_USERS_ALLOW_REGISTRATIONS=true in the env turns them on); add users in Administration.

See [template.yaml](template.yaml) for what it creates.
