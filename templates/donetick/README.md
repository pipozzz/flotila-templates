# Donetick

Chores and tasks of a household, with schedules that adapt, assignees who take turns, points, labels and reminders; the first account made by the first start and sign-up closed.

Deploy it in flotila as `official:donetick` (or `donetick`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. chores.example.com |
| `version` | default `v1.1.92`: Tag of the donetick/donetick image |
| `admin_user` | default `admin`: 4 to 20 lowercase letters, digits, dots or hyphens |
| `admin_email` | required: Of the first account |
| `admin_password` | required, secret: 8 to 64 characters, no quotes or backslashes |
| `timezone` | default `UTC`: E.g. Europe/Bratislava |
| `jwt_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password. Nobody can sign up: to add the family set DT_IS_USER_CREATION_DISABLED to false in the app's environment while they register, then they join your circle with its code (Settings > Circle). The mobile apps take the same address.

See [template.yaml](template.yaml) for what it creates.
