# Easy!Appointments

Appointment booking for a business, with services, providers, working plans, a public booking page and Google and CalDAV calendar sync; installed with your admin account before the first start, with MySQL backed up daily.

Deploy it in flotila as `official:easyappointments` (or `easyappointments`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. booking.example.com |
| `version` | default `1.6.1`: Tag of the alextselegidis/easyappointments image |
| `company` | default `My company`: Shown on the booking page |
| `admin_user` | default `admin`: 3 to 50 letters, digits, dots, dashes or underscores |
| `admin_email` | required: Of the admin and the company |
| `admin_password` | required, secret: At least 8 characters |

After the deploy: Customers book at https://<domain>; you sign in at https://<domain>/index.php/login. Replace the sample service, provider (Jane Doe) and customer first. Email needs MAIL_PROTOCOL=smtp, MAIL_SMTP_HOST, MAIL_SMTP_AUTH=1, MAIL_SMTP_USER, MAIL_SMTP_PASS and MAIL_FROM_ADDRESS in the app's environment.

See [template.yaml](template.yaml) for what it creates.
