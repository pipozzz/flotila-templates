# Changelog

## 1.1.0

- `start_timeout: 10m`: a new version migrates the database on start and can
  take longer than the default 3 minutes (the first deploy already gets 10).
  Needs flotila with `start_timeout`; older versions ignore it.

## 1.0.0

- First version.
