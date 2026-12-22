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
| [Activepieces](templates/activepieces/) `activepieces` 1.0.0 | Workflow automation with hundreds of integrations and AI agents (a Zapier alternative), with PostgreSQL (pgvector) backed up daily and Redis for the job queue. Needs a flotila newer than 0.24 (secret length). |
| [Actual Budget](templates/actual/) `actual` 1.0.0 | Local-first personal finance and envelope budgeting; data on a volume. |
| [Audiobookshelf](templates/audiobookshelf/) `audiobookshelf` 1.0.0 | Audiobook and podcast server with progress sync and mobile apps; library, metadata and media on volumes. |
| [authentik](templates/authentik/) `authentik` 1.0.0 | Identity provider with single sign-on (OAuth2/OpenID Connect, SAML, LDAP, proxy), a server and a worker, with a PostgreSQL database backed up daily. |
| [changedetection.io](templates/changedetection/) `changedetection` 1.0.0 | Watches web pages for changes and notifies you (price drops, restocks, updates); behind flotila sign-in, data on a volume. |
| [Chatwoot](templates/chatwoot/) `chatwoot` 1.0.0 | Customer support inbox for live chat, email and social channels (an Intercom/Zendesk alternative), a web service and a worker, with PostgreSQL (pgvector) backed up daily, Redis and S3 storage for attachments. |
| [Directus](templates/directus/) `directus` 1.0.0 | Headless CMS and instant REST/GraphQL API over a PostgreSQL database backed up daily; uploads on a volume. |
| [Docmost](templates/docmost/) `docmost` 1.0.0 | Collaborative wiki and documentation (a Confluence/Notion alternative), with PostgreSQL backed up daily and Redis; files on a volume. |
| [DocuSeal](templates/docuseal/) `docuseal` 1.0.0 | Document signing (a DocuSign alternative) with a PostgreSQL database backed up daily; documents on a volume. |
| [Etherpad](templates/etherpad/) `etherpad` 1.0.0 | Real-time collaborative text editor (pads with authorship colours, chat and history), with a PostgreSQL database backed up daily. |
| [Excalidraw](templates/excalidraw/) `excalidraw` 1.0.0 | Virtual whiteboard for hand-drawn-style diagrams; static, drawings stay in the browser. |
| [Flowise](templates/flowise/) `flowise` 1.1.0 | Visual builder for LLM apps and agents, with a PostgreSQL database backed up daily; files on a volume. |
| [Forgejo](templates/forgejo/) `forgejo` 1.0.0 | Community-run Git hosting (a Gitea fork) with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off). |
| [FreshRSS](templates/freshrss/) `freshrss` 1.0.0 | RSS and Atom feed reader with a web UI and Fever/Google Reader APIs for mobile apps; data on a volume. |
| [Gatus](templates/gatus/) `gatus` 1.0.0 | Status page and uptime monitoring of HTTP, TCP, DNS and ICMP endpoints configured in one YAML file, with a PostgreSQL database for results backed up daily. Needs flotila 0.13 or newer (config files). |
| [Ghost](templates/ghost/) `ghost` 1.0.0 | Publishing platform (blog, newsletter) with a MySQL database backed up daily. |
| [Ghostfolio](templates/ghostfolio/) `ghostfolio` 1.0.0 | Wealth management for stocks, ETFs and crypto that tracks your portfolio's performance, with PostgreSQL backed up daily and Redis as the cache. |
| [Gitea](templates/gitea/) `gitea` 1.0.0 | Git hosting with issues, pull requests and packages, with a PostgreSQL database backed up daily. Git over HTTPS (SSH off). |
| [GlitchTip](templates/glitchtip/) `glitchtip` 1.0.0 | Error tracking compatible with the Sentry SDKs, plus uptime monitoring and logs, with PostgreSQL backed up daily and Redis. |
| [Gotify](templates/gotify/) `gotify` 1.0.0 | Self-hosted push notifications with a REST API, web UI and Android app; data on a volume. |
| [Grafana](templates/grafana/) `grafana` 1.0.0 | Dashboards and alerting over your metrics, logs and databases, with a PostgreSQL database backed up daily. |
| [Healthchecks](templates/healthchecks/) `healthchecks` 1.0.0 | Cron job and heartbeat monitoring that alerts when a ping does not arrive on time, with a PostgreSQL database backed up daily. |
| [HedgeDoc](templates/hedgedoc/) `hedgedoc` 1.0.0 | Collaborative Markdown editor with a PostgreSQL database backed up daily; uploads on a volume. |
| [Homarr](templates/homarr/) `homarr` 1.0.0 | Customizable dashboard for your services with integrations and widgets; data on a volume. |
| [IT Tools](templates/it-tools/) `it-tools` 1.0.0 | Handy tools for developers in the browser (encoders, generators, converters); static, stateless. |
| [Jellyfin](templates/jellyfin/) `jellyfin` 1.0.0 | Media server for films, series and music; configuration, cache and media on volumes. |
| [Joplin Server](templates/joplin/) `joplin` 1.0.0 | Sync server for the Joplin note-taking apps, with sharing and publishing of notes, with a PostgreSQL database backed up daily (notes and attachments are stored in it). Needs flotila 0.13 or newer (health check host). |
| [Kanboard](templates/kanboard/) `kanboard` 1.0.0 | Simple kanban project management with swimlanes, subtasks and automatic actions, with a PostgreSQL database backed up daily; attachments and plugins on volumes. |
| [Kavita](templates/kavita/) `kavita` 1.0.0 | Reading server for manga, comics and e-books with a web reader and OPDS; its database, settings and the library on volumes. |
| [Keycloak](templates/keycloak/) `keycloak` 1.0.0 | Identity and access management (SSO with OpenID Connect and SAML) with a PostgreSQL database backed up daily. |
| [Kimai](templates/kimai/) `kimai` 1.0.0 | Time tracking for freelancers and teams with customers, projects, timesheets and invoices, with a MySQL database backed up daily; data and plugins on volumes. |
| [Komga](templates/komga/) `komga` 1.0.0 | Media server for comics, manga and e-books with a web reader, OPDS and Kobo sync; its database, settings and the library on volumes. |
| [LibreChat](templates/librechat/) `librechat` 1.0.0 | Self-hosted AI chat for OpenAI, Anthropic, Google and other models with agents and file uploads, with MongoDB backed up daily and Meilisearch for searching conversations; uploads and images on volumes. Needs a flotila newer than 0.24 (secret length). |
| [linkding](templates/linkding/) `linkding` 1.0.0 | Minimal bookmark manager with tags, archiving and browser extensions, with a PostgreSQL database backed up daily and favicons and previews on a volume. |
| [Linkwarden](templates/linkwarden/) `linkwarden` 1.0.0 | Bookmark manager that archives each page (screenshot, PDF, readable copy), with PostgreSQL backed up daily and Meilisearch for search; archives on a volume. |
| [listmonk](templates/listmonk/) `listmonk` 1.0.0 | Newsletter and mailing list manager with a PostgreSQL database backed up daily. |
| [Mattermost](templates/mattermost/) `mattermost` 1.0.0 | Team chat with channels, threads, calls and integrations (a Slack alternative), with a PostgreSQL database backed up daily; files and plugins on volumes. |
| [Mealie](templates/mealie/) `mealie` 1.0.0 | Recipe manager and meal planner with a PostgreSQL database backed up daily. |
| [Memos](templates/memos/) `memos` 1.0.0 | Lightweight note-taking with Markdown, tags and sharing; data on a volume. |
| [Metabase](templates/metabase/) `metabase` 1.1.0 | Business intelligence: questions, dashboards and alerts over your databases, with its own PostgreSQL database backed up daily. |
| [Miniflux](templates/miniflux/) `miniflux` 1.0.0 | Minimalist, fast feed reader with a Fever/Google Reader API for mobile apps, with a PostgreSQL database backed up daily. |
| [n8n](templates/n8n/) `n8n` 1.0.0 | Workflow automation with a PostgreSQL database backed up daily. |
| [Navidrome](templates/navidrome/) `navidrome` 1.0.0 | Music streaming server compatible with Subsonic apps; library and music on volumes. |
| [Nextcloud](templates/nextcloud/) `nextcloud` 1.0.0 | Files, calendar, contacts and office in one place, with PostgreSQL backed up daily and Redis for locking and caching. |
| [NocoDB](templates/nocodb/) `nocodb` 1.0.0 | Spreadsheet-style database (an Airtable alternative) with a PostgreSQL database backed up daily. |
| [Node-RED](templates/node-red/) `node-red` 1.0.0 | Low-code flow editor for wiring APIs, devices and services together, with the editor behind a sign-in; flows, credentials and installed nodes on a volume. Needs flotila 0.13 or newer (config files). |
| [ntfy](templates/ntfy/) `ntfy` 1.0.0 | Push notifications to phones and desktops over plain HTTP; message cache and users on a volume. |
| [Open WebUI](templates/open-webui/) `open-webui` 1.0.0 | Chat interface for LLMs (OpenAI-compatible APIs and Ollama); data on a volume. |
| [Paperless-ngx](templates/paperless-ngx/) `paperless-ngx` 1.0.0 | Document management with OCR and full-text search, with PostgreSQL backed up daily and Redis; documents on volumes. |
| [PLANKA](templates/planka/) `planka` 1.0.0 | Kanban boards for teams (a Trello alternative) with real-time updates, with a PostgreSQL database backed up daily; attachments on a volume. |
| [Plausible Analytics](templates/plausible/) `plausible` 1.0.0 | Privacy-friendly web analytics (Community Edition) with PostgreSQL for accounts, backed up daily, and ClickHouse for the events. |
| [Pocket ID](templates/pocket-id/) `pocket-id` 1.0.0 | Simple OpenID Connect provider that signs users in with passkeys only, with a PostgreSQL database backed up daily (uploads stored in it too). |
| [Readeck](templates/readeck/) `readeck` 1.0.0 | Read-it-later app that saves web pages, articles and videos for offline reading with highlights and e-book export, with a PostgreSQL database backed up daily and the saved content on a volume. |
| [Redmine](templates/redmine/) `redmine` 1.0.0 | Project management and issue tracking with a PostgreSQL database backed up daily; attachments on a volume. |
| [SearXNG](templates/searxng/) `searxng` 1.0.0 | Privacy-respecting metasearch engine that queries many search engines without tracking; stateless. |
| [Semaphore UI](templates/semaphore/) `semaphore` 1.0.0 | Web UI to run Ansible, Terraform/OpenTofu, PowerShell and shell tasks with schedules and access control, with a PostgreSQL database backed up daily. Needs a flotila newer than 0.24 (secret length). |
| [Shlink](templates/shlink/) `shlink` 1.0.0 | URL shortener with visit statistics and a REST API, with a PostgreSQL database backed up daily. |
| [Stirling-PDF](templates/stirling-pdf/) `stirling-pdf` 1.0.0 | PDF toolbox in the browser (merge, split, convert, OCR, sign); stateless. |
| [Tandoor Recipes](templates/tandoor/) `tandoor` 1.0.0 | Recipe manager with meal planning, shopping lists and recipe import from websites, with a PostgreSQL database backed up daily; images and files on a volume. |
| [Trilium Notes](templates/trilium/) `trilium` 1.0.0 | Hierarchical note-taking for large personal knowledge bases, with scripting, sync and encryption (TriliumNext); data on a volume. |
| [Umami](templates/umami/) `umami` 1.0.0 | Privacy-friendly web analytics with a PostgreSQL database backed up daily. |
| [Unleash](templates/unleash/) `unleash` 1.0.0 | Feature flag management with gradual rollouts, targeting and SDKs for most languages, with a PostgreSQL database backed up daily. |
| [Uptime Kuma](templates/uptime-kuma/) `uptime-kuma` 1.0.0 | Uptime monitoring and status pages; data on a volume. |
| [Vaultwarden](templates/vaultwarden/) `vaultwarden` 1.0.0 | Password manager compatible with the Bitwarden apps, with a PostgreSQL database backed up daily. |
| [Vikunja](templates/vikunja/) `vikunja` 1.0.0 | To-do lists, kanban boards and projects, with a PostgreSQL database backed up daily; attachments on a volume. |
| [Wakapi](templates/wakapi/) `wakapi` 1.0.0 | Self-hosted, WakaTime-compatible backend for coding statistics from your editor's WakaTime plugin, with a PostgreSQL database backed up daily. |
| [Wiki.js](templates/wikijs/) `wikijs` 1.0.0 | Wiki with a Markdown and visual editor, with a PostgreSQL database backed up daily. |
| [Windmill](templates/windmill/) `windmill` 1.0.0 | Developer platform for scripts, workflows and internal tools (Python, TypeScript, Go, Bash, SQL) with a server app and a worker app, with a PostgreSQL database backed up daily. |
| [WordPress](templates/wordpress/) `wordpress` 1.0.0 | WordPress with a MySQL database backed up daily. |
| [Zitadel](templates/zitadel/) `zitadel` 1.0.0 | Identity and access management (SSO with OpenID Connect, SAML and passkeys, multi-tenant organizations) with a PostgreSQL database backed up daily. Needs a flotila newer than 0.24 (secret length). |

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
