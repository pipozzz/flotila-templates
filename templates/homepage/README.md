# Homepage

Fast, static application dashboard with service links, bookmarks and widgets for over 100 services, behind its own password; configured in YAML files kept by flotila. Needs flotila 0.13 or newer (config files, health check host).

Deploy it in flotila as `official:homepage` (or `homepage`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain, e.g. home.example.com |
| `version` | default `latest`: Tag of the ghcr.io/gethomepage/homepage image |
| `password` | required: You sign in to the dashboard with it |
| `auth_secret` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the password you chose. The dashboard is set up in the app's config files in /app/config (service web, Config files: settings.yaml, services.yaml, bookmarks.yaml, widgets.yaml): saving one redeploys Homepage. Put API keys of widgets in the env as HOMEPAGE_VAR_NAME and write {{HOMEPAGE_VAR_NAME}} in the files. Docker and Kubernetes discovery are not available.

See [template.yaml](template.yaml) for what it creates.
