# Traccar

GPS tracking of phones and vehicles on a map, with history, geofences, alerts and reports; admin account from params, PostgreSQL and pictures backed up daily.

Deploy it in flotila as `official:traccar` (or `traccar`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. gps.example.com |
| `version` | default `6.18.1-alpine`: Tag of the traccar/traccar image (an -alpine one) |
| `admin_email` | required: You sign in with it |
| `admin_password` | required |

After the deploy: Open https://<domain> and sign in as <admin_email> with the password you chose. Phones: install Traccar Client, enter https://<domain> as the server and add a device with its identifier. Hardware trackers speak their own protocol on a TCP or UDP port (https://www.traccar.org/devices/): add that port to the service's extra ports with an edge port in flotila and enter the edge's address in the tracker. Sign-up is off.

See [template.yaml](template.yaml) for what it creates.
