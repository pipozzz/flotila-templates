# Changelog

## 2.0.0

- Installs Uptime Kuma 2. An app on version 1 keeps its monitors, sign-in and
  history: the first start of version 2 converts them, which can take long with
  a lot of history. Back up the volume first and do not stop the app meanwhile;
  there is no way back to version 1 without that backup.
- Ping monitors work with version 2, the page that asks for a database is
  skipped, memory goes from 256 to 512 MB.

## 1.0.0

- First version in the registry (was built into flotila).
