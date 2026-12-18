# flotila templates

The official [template registry](https://flotila.dev/guide/templates#registries)
for [flotila](https://github.com/pipozzz/flotila): one-click apps with their
databases, deployed into an environment in one step. New templates land
here, without a new flotila release.

## Use it

In flotila, **Templates → Registries → Add registry**:

| Field | Value |
|---|---|
| Name | `official` |
| URL | `https://github.com/pipozzz/flotila-templates` |
| Ref | `main` (or a tag/commit to pin it) |
| Public key | `qhGru9XXLsTEfC0nfHoO2oM6Dyjyk4pvogNY3nQ5iTc=` |

or with the API:

```
PUT /api/template-registries/official
{"url": "https://github.com/pipozzz/flotila-templates", "ref": "main",
 "public_key": "qhGru9XXLsTEfC0nfHoO2oM6Dyjyk4pvogNY3nQ5iTc="}
```

Deploy a template as `official:<name>`. A registry template replaces the
built-in one of the same name; flotila's built-in templates stay as the
offline fallback.

## Templates

| Template | What it deploys |
|---|---|
| [Actual Budget](templates/actual/) `actual` 1.0.0 | Local-first personal finance and envelope budgeting; data on a volume. |
| [Directus](templates/directus/) `directus` 1.0.0 | Headless CMS and instant REST/GraphQL API over a PostgreSQL database backed up daily; uploads on a volume. |
| [Docmost](templates/docmost/) `docmost` 1.0.0 | Collaborative wiki and documentation (a Confluence/Notion alternative), with PostgreSQL backed up daily and Redis; files on a volume. |
| [DocuSeal](templates/docuseal/) `docuseal` 1.0.0 | Document signing (a DocuSign alternative) with a PostgreSQL database backed up daily; documents on a volume. |
| [Excalidraw](templates/excalidraw/) `excalidraw` 1.0.0 | Virtual whiteboard for hand-drawn-style diagrams; static, drawings stay in the browser. |
| [Flowise](templates/flowise/) `flowise` 1.0.0 | Visual builder for LLM apps and agents, with a PostgreSQL database backed up daily; files on a volume. |
| [Forgejo](templates/forgejo/) `forgejo` 1.0.0 | Community-run Git hosting (a Gitea fork) with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off). |
| [FreshRSS](templates/freshrss/) `freshrss` 1.0.0 | RSS and Atom feed reader with a web UI and Fever/Google Reader APIs for mobile apps; data on a volume. |
| [Ghost](templates/ghost/) `ghost` 1.0.0 | Publishing platform (blog, newsletter) with a MySQL database backed up daily. |
| [Gitea](templates/gitea/) `gitea` 1.0.0 | Git hosting with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off). |
| [Grafana](templates/grafana/) `grafana` 1.0.0 | Dashboards and alerting over your metrics, logs and databases, with a PostgreSQL database backed up daily. |
| [HedgeDoc](templates/hedgedoc/) `hedgedoc` 1.0.0 | Collaborative Markdown editor with a PostgreSQL database backed up daily; uploads on a volume. |
| [IT Tools](templates/it-tools/) `it-tools` 1.0.0 | Handy tools for developers in the browser (encoders, generators, converters); static, stateless. |
| [Jellyfin](templates/jellyfin/) `jellyfin` 1.0.0 | Media server for films, series and music; configuration, cache and media on volumes. |
| [Keycloak](templates/keycloak/) `keycloak` 1.0.0 | Identity and access management (SSO with OpenID Connect and SAML) with a PostgreSQL database backed up daily. |
| [listmonk](templates/listmonk/) `listmonk` 1.0.0 | Newsletter and mailing list manager with a PostgreSQL database backed up daily. |
| [Mealie](templates/mealie/) `mealie` 1.0.0 | Recipe manager and meal planner with a PostgreSQL database backed up daily. |
| [Memos](templates/memos/) `memos` 1.0.0 | Lightweight note-taking with Markdown, tags and sharing; data on a volume. |
| [Metabase](templates/metabase/) `metabase` 1.0.0 | Business intelligence: questions, dashboards and alerts over your databases, with its own PostgreSQL database backed up daily. |
| [n8n](templates/n8n/) `n8n` 1.0.0 | Workflow automation with a PostgreSQL database backed up daily. |
| [Nextcloud](templates/nextcloud/) `nextcloud` 1.0.0 | Files, calendar, contacts and office in one place, with PostgreSQL backed up daily and Redis for locking and caching. |
| [NocoDB](templates/nocodb/) `nocodb` 1.0.0 | Spreadsheet-style database (an Airtable alternative) with a PostgreSQL database backed up daily. |
| [ntfy](templates/ntfy/) `ntfy` 1.0.0 | Push notifications to phones and desktops over plain HTTP; message cache and users on a volume. |
| [Open WebUI](templates/open-webui/) `open-webui` 1.0.0 | Chat interface for LLMs (OpenAI-compatible APIs and Ollama); data on a volume. |
| [Paperless-ngx](templates/paperless-ngx/) `paperless-ngx` 1.0.0 | Document management with OCR and full-text search, with PostgreSQL backed up daily and Redis; documents on volumes. |
| [Plausible Analytics](templates/plausible/) `plausible` 1.0.0 | Privacy-friendly web analytics (Community Edition) with PostgreSQL for accounts, backed up daily, and ClickHouse for the events. |
| [Redmine](templates/redmine/) `redmine` 1.0.0 | Project management and issue tracking with a PostgreSQL database backed up daily; attachments on a volume. |
| [Shlink](templates/shlink/) `shlink` 1.0.0 | URL shortener with visit statistics and a REST API, with a PostgreSQL database backed up daily. |
| [Stirling-PDF](templates/stirling-pdf/) `stirling-pdf` 1.0.0 | PDF toolbox in the browser (merge, split, convert, OCR, sign); stateless. |
| [Umami](templates/umami/) `umami` 1.0.0 | Privacy-friendly web analytics with a PostgreSQL database backed up daily. |
| [Uptime Kuma](templates/uptime-kuma/) `uptime-kuma` 1.0.0 | Uptime monitoring and status pages; data on a volume. |
| [Vaultwarden](templates/vaultwarden/) `vaultwarden` 1.0.0 | Password manager compatible with the Bitwarden apps, with a PostgreSQL database backed up daily. |
| [Vikunja](templates/vikunja/) `vikunja` 1.0.0 | To-do lists, kanban boards and projects, with a PostgreSQL database backed up daily; attachments on a volume. |
| [Wiki.js](templates/wikijs/) `wikijs` 1.0.0 | Wiki with a Markdown and visual editor, with a PostgreSQL database backed up daily. |
| [WordPress](templates/wordpress/) `wordpress` 1.0.0 | WordPress with a MySQL database backed up daily. |

## Layout

```
templates/<name>/template.yaml   the template (name: <name>, version: "x.y.z")
templates/<name>/README.md       params and notes, for people browsing here
templates/<name>/CHANGELOG.md    what changed per version
index.json                       generated: name, version, path, sha256 per template
index.json.sig                   generated: ed25519 signature of index.json
```

A template is a fragment of a `flotila.yaml` environment with `${param}`
placeholders (`${name}` is the instance name); see
[Templates](https://flotila.dev/guide/templates).

## Contributing

1. Add or change `templates/<name>/template.yaml`. Bump its `version`
   (quoted) with every change and add a line to its `CHANGELOG.md`.
2. Check it locally: `flotila templates index -dir .` validates every
   template like the server does (params, placeholders, a sample
   expansion). Do not commit the resulting `index.json`.
3. Open a pull request. CI runs the same check; after the merge it
   rebuilds `index.json`, signs it with the registry key (the
   `INDEX_SIGNING_KEY` secret) and commits both files.

Only `index.json` decides what flotila installs: it holds each file's
sha256, so a template changed without a new signed index is not picked up.
