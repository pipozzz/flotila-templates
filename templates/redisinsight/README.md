# Redis Insight

The official browser interface for Redis and Valkey, with a key browser, a command line, a workbench, a profiler and the slow log, behind a password; connections on a volume backed up daily.

Deploy it in flotila as `official:redisinsight` (or `redisinsight`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. redis.example.com |
| `version` | default `3.12.0`: Tag of the redis/redisinsight image |
| `admin_user` | default `admin` |
| `password` | required |
| `encryption_key` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in as <admin_user> with the password you chose (the browser asks for it). Add a database with the host, port and password shown under Credentials on an add-on's page in flotila. Whoever signs in can use every saved connection.

See [template.yaml](template.yaml) for what it creates.
