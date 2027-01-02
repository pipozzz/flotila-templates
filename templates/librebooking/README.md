# LibreBooking

Booking of rooms, equipment and other resources, with a schedule, quotas, approvals, waiting lists and reminders; the database and the administrator made before the first start, attachments on a volume backed up daily, a MariaDB database.

Deploy it in flotila as `official:librebooking` (or `librebooking`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. booking.example.com |
| `version` | default `8.0.0`: Tag of the librebooking/librebooking image |
| `admin_email` | required: You sign in with it |
| `admin_password` | required, secret: Of the administrator |
| `timezone` | default `UTC`: E.g. Europe/Berlin |

After the deploy: Open https://<domain> and sign in with the email and password. Add resources under Application Management > Resources. Nobody can sign up: add people under Users, or set LB_REGISTRATION_ALLOW_SELF_REGISTRATION to true in the app's environment. Email and other settings are on the Application Configuration page; an LB_ variable in the environment wins over them.

See [template.yaml](template.yaml) for what it creates.
