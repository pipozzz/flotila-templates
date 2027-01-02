# TimeTagger

Time tracking on an interactive timeline, with tags instead of projects, targets, reports and export to CSV or PDF; one user from the form, more by the environment.

Deploy it in flotila as `official:timetagger` (or `timetagger`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. time.example.com |
| `version` | default `v26.1.3`: Tag of the ghcr.io/almarklein/timetagger image, without -nonroot |
| `admin_user` | default `admin`: Without a colon, comma or semicolon; its records belong to this name |
| `admin_password` | required, secret: At most 72 characters |

After the deploy: Open https://<domain> and sign in with the user name and password. For more people set MORE_USERS in the app's environment: name:bcrypt-hash pairs separated by commas (https://timetagger.app/cred makes them in the browser).

See [template.yaml](template.yaml) for what it creates.
