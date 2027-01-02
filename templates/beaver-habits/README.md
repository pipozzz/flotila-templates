# Beaver Habits

Habit tracker without goals, with streaks, notes and a calendar for each habit, on the phone and the computer; the account made before the first start, everything on a volume backed up daily.

Deploy it in flotila as `official:beaver-habits` (or `beaver-habits`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. habits.example.com |
| `version` | default `0.11.2`: Tag of the daya0576/beaverhabits image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required, secret: Of the account |
| `storage_secret` | secret, generated if empty |
| `jwt_secret` | secret, generated if empty |
| `reset_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the email and password. On a phone, add the page to the home screen. Nobody can sign up: to add a person, raise MAX_USER_COUNT in the app's environment to the number of accounts, let them open https://<domain>/register, and check that the page is closed again.

See [template.yaml](template.yaml) for what it creates.
