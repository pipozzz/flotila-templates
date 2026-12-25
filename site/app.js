// flotila templates: the registry's website.
//
// No build step: everything is read at runtime from this repository on the
// same origin (index.json, site/categories.json, templates/<name>/…), so a
// new template shows up as soon as CI regenerates index.json.
//
// Addresses: ?q=search&c=category&f=feature for the gallery, ?t=<name> (or
// #<name>) for one template.
(function () {
  'use strict'

  const REGISTRY = 'official'
  const REPO = 'https://github.com/pipozzz/flotila-templates'
  const URL_KEY = 'flotila-url'

  // Brand hues (oklch) from flotila's UI (web/src/lib/templates.svelte.js),
  // so a monogram reads as the product; other names hash to a hue.
  const brandHue = {
    ghost: 265, wordpress: 240, n8n: 15, plausible: 280, umami: 300, 'uptime-kuma': 150,
    metabase: 250, gitea: 140, listmonk: 230, outline: 275, directus: 295,
    grafana: 55, vaultwarden: 255, nextcloud: 235, mattermost: 262, pocketbase: 200, forgejo: 45,
    paperless: 145, nocodb: 268, baserow: 250, docmost: 205, immich: 330, 'actual-budget': 300,
    hello: 185,
    // The registry's names of the same apps.
    'paperless-ngx': 145, actual: 300,
  }
  function tint (name) {
    if (brandHue[name] != null) return `oklch(0.62 0.14 ${brandHue[name]})`
    let h = 0
    for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360
    return `oklch(0.62 0.14 ${h})`
  }

  // Filters parsed from each template.yaml.
  const FEATURES = [
    { id: 'postgres', label: 'PostgreSQL', test: (f) => f.kinds.has('postgres') },
    { id: 'mysql', label: 'MySQL / MariaDB', test: (f) => f.kinds.has('mysql') || f.kinds.has('mariadb') },
    { id: 'redis', label: 'Redis', test: (f) => f.kinds.has('redis') || f.kinds.has('valkey') },
    { id: 'volumes', label: 'Volume only', test: (f) => f.kinds.size === 0 && f.volumes },
    { id: 'stateless', label: 'Stateless', test: (f) => f.kinds.size === 0 && !f.volumes },
  ]
  const KIND_LABEL = {
    postgres: 'PostgreSQL', mysql: 'MySQL', mariadb: 'MariaDB', redis: 'Redis', valkey: 'Valkey',
    mongodb: 'MongoDB', clickhouse: 'ClickHouse', s3: 'S3 storage', meilisearch: 'Meilisearch',
    libsql: 'libSQL', nats: 'NATS', rabbitmq: 'RabbitMQ', qdrant: 'Qdrant', redpanda: 'Redpanda',
  }
  const kindLabel = (k) => KIND_LABEL[k] || k
  // "0 3 * * *" → "daily at 03:00"; other schedules as written.
  function cronText (c) {
    const m = /^(\d{1,2}) (\d{1,2}) \* \* \*$/.exec(String(c).trim())
    return m ? `daily at ${m[2].padStart(2, '0')}:${m[1].padStart(2, '0')} UTC` : 'cron ' + c
  }

  const state = {
    templates: [], // index.json's templates, each with .cat
    cats: [], // [{id,label}] that have templates, "Other" last when used
    info: new Map(), // name -> {doc, text} | {error}
    featuresReady: false,
    q: '', c: '', f: '',
    pushed: false, // the detail was opened by a click here (Back can use history)
  }

  // ---- small helpers ----

  const $ = (sel, root = document) => root.querySelector(sel)
  function h (tag, attrs, ...kids) {
    const n = document.createElement(tag)
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue
      if (k === 'class') n.className = v
      else if (k === 'text') n.textContent = v
      else if (k === 'style') n.setAttribute('style', v)
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v)
      else if (k === 'dataset') Object.assign(n.dataset, v)
      else n.setAttribute(k, v === true ? '' : v)
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue
      n.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid)
    }
    return n
  }
  const fold = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  const store = {
    get (k) { try { return localStorage.getItem(k) || '' } catch { return '' } },
    set (k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k) } catch {} },
  }
  async function fetchText (path) {
    const r = await fetch(path, { cache: 'no-cache' })
    if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`)
    return r.text()
  }
  const validName = (n) => typeof n === 'string' && /^[a-z0-9][a-z0-9-]{0,62}$/.test(n)
  const templatePath = (t) => (typeof t.path === 'string' && /^templates\/[a-z0-9-]+\/template\.yaml$/.test(t.path)
    ? t.path : `templates/${t.name}/template.yaml`)
  const dirOf = (t) => templatePath(t).replace(/template\.yaml$/, '')

  // A signal flag per template: the app's hue and one of eight patterns
  // picked by its name, with the initial on a disc so it stays readable.
  function hashOf (name, seed) {
    let h = seed
    for (const c of name) h = (h * 33 + c.charCodeAt(0)) >>> 0
    return h
  }
  function monogram (t, cls) {
    const n = hashOf(t.name, 5381)
    return h('span', {
      class: `flag flag-p${n % 8}${(n >> 3) % 3 === 0 ? ' flag-ink' : ''} ${cls || ''}`,
      'aria-hidden': 'true',
      style: `--c:${tint(t.name)}`,
    }, h('b', { text: (t.title || t.name).slice(0, 1).toUpperCase() }))
  }

  // A container number in the ISO 6346 shape (owner FLT, category U, six
  // digits from the name, check digit), painted on each card.
  function boxCode (name) {
    const serial = String(hashOf(name, 7) % 1000000).padStart(6, '0')
    const code = 'FLTU' + serial
    let sum = 0
    for (let i = 0; i < code.length; i++) {
      const ch = code[i]
      let v
      if (/[0-9]/.test(ch)) v = +ch
      else {
        v = 10
        for (let c = 65; c < ch.charCodeAt(0); c++) { v++; if (v % 11 === 0) v++ }
      }
      sum += v * 2 ** i
    }
    return { owner: 'FLTU', serial, check: String(sum % 11 % 10) }
  }
  function boxCodeEl (name, cls) {
    const b = boxCode(name)
    return h('span', { class: 'boxcode ' + (cls || ''), 'aria-hidden': 'true' },
      b.owner + ' ' + b.serial + ' ', h('span', { class: 'boxcode-check', text: b.check }))
  }

  async function copyText (text, btn) {
    let ok = false
    try { await navigator.clipboard.writeText(text); ok = true } catch {
      const ta = h('textarea', { class: 'visually-hidden', 'aria-hidden': 'true' })
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      try { ok = document.execCommand('copy') } catch {}
      ta.remove()
    }
    if (btn) {
      const old = btn.dataset.label || btn.textContent
      btn.dataset.label = old
      btn.textContent = ok ? 'Copied' : 'Copy failed'
      btn.classList.toggle('done', ok)
      clearTimeout(btn._t)
      btn._t = setTimeout(() => { btn.textContent = old; btn.classList.remove('done') }, 1600)
    }
    announce(ok ? 'Copied to the clipboard' : 'Could not copy')
  }
  function copyButton (text, label) {
    return h('button', { class: 'copy', type: 'button', 'aria-label': label || 'Copy', onclick: (e) => copyText(text, e.currentTarget) }, 'Copy')
  }
  let liveTimer
  function announce (msg) {
    let live = $('#live')
    if (!live) { live = h('div', { id: 'live', class: 'visually-hidden', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(live) }
    live.textContent = ''
    clearTimeout(liveTimer)
    liveTimer = setTimeout(() => { live.textContent = msg }, 50)
  }

  // ---- data ----

  async function loadIndex () {
    const [idx, cats] = await Promise.all([
      fetch('index.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('index.json: HTTP ' + r.status); return r.json() }),
      fetch('site/categories.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ])
    const map = (cats && cats.templates) || {}
    const known = new Map(((cats && cats.categories) || []).map((c) => [c.id, c.label]))
    const list = (Array.isArray(idx.templates) ? idx.templates : [])
      .filter((t) => t && validName(t.name))
      .map((t) => ({
        name: t.name,
        title: typeof t.title === 'string' && t.title ? t.title : t.name,
        description: typeof t.description === 'string' ? t.description : '',
        version: typeof t.version === 'string' ? t.version : '',
        path: t.path,
        cat: known.has(map[t.name]) ? map[t.name] : 'other',
      }))
      .sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))
    list.forEach((t) => { t.hay = fold([t.name, t.title, t.description].join(' ')) })
    state.templates = list
    const used = new Set(list.map((t) => t.cat))
    state.cats = [...known].filter(([id]) => used.has(id)).map(([id, label]) => ({ id, label }))
    if (used.has('other')) state.cats.push({ id: 'other', label: 'Other' })
  }

  // template.yaml of one template, parsed (cached).
  async function loadInfo (t) {
    if (state.info.has(t.name)) return state.info.get(t.name)
    let info
    try {
      const text = await fetchText(templatePath(t))
      let doc = null
      try { doc = window.jsyaml ? window.jsyaml.load(text, { schema: window.jsyaml.CORE_SCHEMA }) : null } catch (e) { doc = null }
      info = { text, doc: doc && typeof doc === 'object' ? doc : null }
      info.facts = facts(info.doc)
    } catch (e) {
      info = { error: e, facts: null }
    }
    state.info.set(t.name, info)
    return info
  }

  // Databases, services and volumes of a parsed template.
  function facts (doc) {
    const f = { kinds: new Set(), volumes: false, dbs: [], apps: [], params: [] }
    if (!doc) return f
    const dbs = doc.databases && typeof doc.databases === 'object' ? doc.databases : {}
    for (const [name, d] of Object.entries(dbs)) {
      if (!d || typeof d !== 'object') continue
      const kind = String(d.kind || 'postgres')
      f.kinds.add(kind)
      f.dbs.push({ name, kind, d })
    }
    const apps = doc.apps && typeof doc.apps === 'object' ? doc.apps : {}
    for (const [name, a] of Object.entries(apps)) {
      if (!a || typeof a !== 'object') continue
      const services = Array.isArray(a.services) ? a.services.filter((s) => s && typeof s === 'object') : []
      for (const s of services) if (Array.isArray(s.volumes) && s.volumes.length) f.volumes = true
      f.apps.push({ name, a, services })
    }
    f.params = Array.isArray(doc.params) ? doc.params.filter((p) => p && typeof p === 'object' && p.name) : []
    return f
  }

  // Reads every template.yaml in the background for the feature filters
  // and the cards' database badges.
  async function loadAllInfo () {
    const queue = state.templates.slice()
    const worker = async () => {
      while (queue.length) await loadInfo(queue.shift())
    }
    await Promise.all(Array.from({ length: 6 }, worker))
    state.featuresReady = true
    if (!$('#gallery-view').hidden) renderGallery({ keepFocus: true })
    else renderChips()
  }

  // ---- routing ----

  function readURL () {
    const p = new URLSearchParams(location.search)
    let t = p.get('t') || ''
    if (!t && location.hash.length > 1) {
      const hash = decodeURIComponent(location.hash.slice(1))
      if (validName(hash) && state.templates.some((x) => x.name === hash)) t = hash
    }
    state.q = p.get('q') || ''
    state.c = p.get('c') || ''
    state.f = p.get('f') || ''
    return t
  }

  function galleryURL () {
    const p = new URLSearchParams()
    if (state.q) p.set('q', state.q)
    if (state.c) p.set('c', state.c)
    if (state.f) p.set('f', state.f)
    const s = p.toString()
    return location.pathname + (s ? '?' + s : '')
  }

  function route () {
    const t = readURL()
    if (t) {
      // #ghost → ?t=ghost so there is one address per template.
      if (!new URLSearchParams(location.search).get('t')) history.replaceState(null, '', '?t=' + encodeURIComponent(t))
      showDetail(t)
    } else {
      showGallery()
    }
  }

  function openTemplate (name) {
    history.pushState({ from: galleryURL() }, '', '?t=' + encodeURIComponent(name))
    state.pushed = true
    showDetail(name)
  }

  function backToGallery () {
    if (state.pushed && history.state && history.state.from) { history.back(); return }
    history.pushState(null, '', galleryURL())
    showGallery()
  }

  // ---- gallery ----

  function showGallery () {
    $('#detail-view').hidden = true
    $('#detail-view').replaceChildren()
    $('#gallery-view').hidden = false
    document.title = 'flotila templates: one-click apps for flotila'
    const q = $('#q')
    if (q.value !== state.q) q.value = state.q
    renderGallery()
    if (state.lastOpened) {
      const card = document.querySelector(`.card[data-name="${CSS.escape(state.lastOpened)}"]`)
      state.lastOpened = null
      if (card) { card.focus({ preventScroll: true }); card.scrollIntoView({ block: 'center' }) }
    }
  }

  function filtered ({ ignoreCat, ignoreFeat } = {}) {
    const words = fold(state.q).split(/\s+/).filter(Boolean)
    const feat = FEATURES.find((x) => x.id === state.f)
    let list = state.templates.filter((t) => words.every((w) => t.hay.includes(w)))
    if (!ignoreCat && state.c) list = list.filter((t) => t.cat === state.c)
    if (!ignoreFeat && feat && state.featuresReady) {
      list = list.filter((t) => { const i = state.info.get(t.name); return i && i.facts && feat.test(i.facts) })
    }
    if (words.length) {
      const q = fold(state.q.trim())
      const score = (t) => fold(t.title).startsWith(q) || t.name.startsWith(q) ? 0
        : fold(t.title).includes(q) || t.name.includes(q) ? 1 : 2
      list = list.map((t, i) => [score(t), i, t]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2])
    }
    return list
  }

  function chip (label, count, pressed, onclick, disabled) {
    return h('button', {
      class: 'chip', type: 'button', 'aria-pressed': pressed ? 'true' : 'false', disabled: disabled || null, onclick,
    }, label, count != null ? h('span', { class: 'chip-n', text: String(count) }) : null)
  }

  function renderChips () {
    const base = filtered({ ignoreCat: true })
    const counts = new Map()
    for (const t of base) counts.set(t.cat, (counts.get(t.cat) || 0) + 1)
    const cats = $('#cats')
    cats.replaceChildren(
      chip('All', base.length, !state.c, () => setFilter('c', '')),
      ...state.cats.map((c) => chip(c.label, counts.get(c.id) || 0, state.c === c.id, () => setFilter('c', state.c === c.id ? '' : c.id))),
    )
    const featBase = filtered({ ignoreFeat: true })
    const feats = $('#feats')
    feats.replaceChildren(
      h('span', { class: 'chips-label', text: 'Needs' }),
      ...FEATURES.map((f) => {
        const n = state.featuresReady
          ? featBase.filter((t) => { const i = state.info.get(t.name); return i && i.facts && f.test(i.facts) }).length
          : null
        return chip(f.label, n, state.f === f.id, () => setFilter('f', state.f === f.id ? '' : f.id), !state.featuresReady)
      }),
    )
    if (!state.featuresReady) feats.setAttribute('aria-busy', 'true')
    else feats.removeAttribute('aria-busy')
  }

  function setFilter (key, value) {
    state[key] = value
    history.replaceState(null, '', galleryURL())
    renderGallery({ keepFocus: true })
  }

  function card (t) {
    const info = state.info.get(t.name)
    const badges = []
    if (info && info.facts) {
      for (const k of info.facts.kinds) badges.push(kindLabel(k))
      if (!info.facts.kinds.size) badges.push(info.facts.volumes ? 'Volume' : 'Stateless')
    }
    const catLabel = (state.cats.find((c) => c.id === t.cat) || {}).label || 'Other'
    return h('li', null,
      h('a', {
        class: 'card', href: '?t=' + encodeURIComponent(t.name), dataset: { name: t.name }, style: `--c:${tint(t.name)}`,
        onclick: (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
          e.preventDefault()
          openTemplate(t.name)
        },
      },
      h('span', { class: 'card-strip', 'aria-hidden': 'true' }, boxCodeEl(t.name)),
      h('span', { class: 'card-top' },
        monogram(t),
        h('span', { class: 'card-head' },
          h('span', { class: 'card-title', text: t.title }),
          h('span', { class: 'card-meta' }, h('code', { text: t.name }), t.version ? h('span', { class: 'ver', text: 'v' + t.version }) : null),
        ),
      ),
      h('span', { class: 'card-desc', text: t.description }),
      h('span', { class: 'card-foot' },
        h('span', { class: 'tag tag-cat', text: catLabel }),
        ...badges.map((b) => h('span', { class: 'tag', text: b })),
      ),
      ),
    )
  }

  function renderGallery ({ keepFocus } = {}) {
    const active = keepFocus && document.activeElement
    const focusName = active && active.classList && active.classList.contains('card') ? active.dataset.name : null
    const chipIndex = active && active.classList && active.classList.contains('chip')
      ? [active.parentElement.id, Array.prototype.indexOf.call(active.parentElement.children, active)] : null

    renderChips()
    const list = filtered()
    const grid = $('#grid')
    const waiting = state.f && !state.featuresReady
    $('#hero-count').textContent = String(state.templates.length)
    const cats = $('#hero-cats')
    if (cats) cats.textContent = String(state.cats.length)
    const n = $('#hero-n')
    if (n) n.textContent = String(state.templates.length)
    if (waiting) {
      grid.replaceChildren(...Array.from({ length: 6 }, () => h('li', null, h('div', { class: 'card skeleton', 'aria-hidden': 'true' }))))
      $('#status').textContent = 'Reading the templates…'
    } else if (!list.length) {
      grid.replaceChildren(h('li', { class: 'empty' },
        h('p', { class: 'empty-title', text: 'No template matches' }),
        h('p', { class: 'muted' }, state.q ? `Nothing for “${state.q}”` : 'Nothing in this filter', '. ',
          h('button', { class: 'linkish', type: 'button', onclick: () => { state.q = ''; state.c = ''; state.f = ''; $('#q').value = ''; setFilter('q', '') } }, 'Clear the filters'),
          ' or ', state.q.trim()
            ? h('a', { href: issueURL(state.q.trim()), target: '_blank', rel: 'noopener' }, `request “${state.q.trim()}”`)
            : h('a', { href: '#request' }, 'request a template'), '.'),
      ))
      $('#status').textContent = 'No templates match.'
    } else {
      grid.replaceChildren(...list.map(card))
      const all = state.templates.length
      $('#status').textContent = list.length === all ? `${all} templates` : `${list.length} of ${all} templates`
    }
    if (focusName) {
      const c = grid.querySelector(`.card[data-name="${CSS.escape(focusName)}"]`)
      if (c) c.focus({ preventScroll: true })
    } else if (chipIndex) {
      const b = document.getElementById(chipIndex[0]).children[chipIndex[1]]
      if (b) b.focus({ preventScroll: true })
    }
  }

  // ---- detail ----

  function section (id, title, ...kids) {
    return h('section', { class: 'd-sec', id, 'aria-labelledby': id + '-h' }, h('h2', { id: id + '-h', text: title }), ...kids)
  }

  // "${domain}" → "‹domain›" for text shown to people.
  const showParams = (s) => String(s == null ? '' : s).replace(/\$\{([a-z_][a-z0-9_]*)\}/gi, '‹$1›')

  function paramsTable (params) {
    if (!params.length) return h('p', { class: 'muted', text: 'This template takes no parameters.' })
    return h('div', { class: 'table-wrap' }, h('table', { class: 'params' },
      h('thead', null, h('tr', null, h('th', { scope: 'col', text: 'Param' }), h('th', { scope: 'col', text: 'Description' }), h('th', { scope: 'col', text: 'Value' }))),
      h('tbody', null, params.map((p) => h('tr', null,
        h('td', null, h('code', { text: String(p.name) }), p.title ? h('div', { class: 'muted small', text: String(p.title) }) : null),
        h('td', { text: p.description ? String(p.description) : '' }),
        h('td', null,
          p.required ? h('span', { class: 'pill pill-req', text: 'required' }) : null,
          p.secret ? h('span', { class: 'pill pill-secret', text: 'secret' }) : null,
          p.secret && !p.required ? h('div', { class: 'muted small', text: 'generated if empty' }) : null,
          p.default != null && p.default !== '' ? h('div', null, h('span', { class: 'muted small', text: 'default ' }), h('code', { text: String(p.default) })) : null,
          !p.required && !p.secret && (p.default == null || p.default === '') ? h('span', { class: 'muted small', text: 'optional' }) : null,
        ),
      ))),
    ))
  }

  function createsList (f) {
    const items = []
    for (const db of f.dbs) {
      const d = db.d
      const bits = []
      if (Array.isArray(d.extensions) && d.extensions.length) bits.push('extensions ' + d.extensions.join(', '))
      if (d.version) bits.push('version ' + d.version)
      if (d.backup && d.backup.schedule) bits.push('backed up ' + cronText(d.backup.schedule))
      items.push(h('li', { class: 'res' },
        h('span', { class: 'res-kind res-db', text: kindLabel(db.kind) }),
        h('span', { class: 'res-body' }, h('code', { text: showParams(db.name) }), bits.length ? h('span', { class: 'muted small', text: bits.join(' · ') }) : null),
      ))
    }
    for (const app of f.apps) {
      const a = app.a
      const svcs = app.services.map((s) => {
        const bits = []
        if (s.port) bits.push('port ' + s.port)
        if (Array.isArray(s.domains) && s.domains.length) bits.push('domain ' + s.domains.map(showParams).join(', '))
        else if (!s.port && s.name !== 'worker') bits.push('worker')
        if (s.count && s.count !== 1) bits.push(s.count + ' instances')
        if (s.memory_mb) bits.push(s.memory_mb + ' MB')
        const vols = Array.isArray(s.volumes) ? s.volumes.filter(Boolean).map((v) => (v.name || 'volume') + (v.path ? ' → ' + v.path : '')) : []
        return h('li', null,
          h('code', { text: String(s.name || 'web') }), ' ',
          h('span', { class: 'muted small', text: bits.join(' · ') }),
          vols.length ? h('div', { class: 'small vols' }, 'Volumes: ', vols.join(', ')) : null,
        )
      })
      const extra = []
      if (a.backup && a.backup.kind === 'volumes') extra.push('volume backups' + (a.backup.schedule ? ' ' + cronText(a.backup.schedule) : ''))
      if (a.release) extra.push('a release command before each new image')
      if (Array.isArray(a.cron) && a.cron.length) extra.push(a.cron.length + ' cron job' + (a.cron.length > 1 ? 's' : ''))
      items.push(h('li', { class: 'res' },
        h('span', { class: 'res-kind res-app', text: 'App' }),
        h('span', { class: 'res-body' },
          h('code', { text: showParams(app.name) }),
          a.image ? h('span', { class: 'muted small' }, 'image ', h('code', { text: showParams(a.image) })) : a.source ? h('span', { class: 'muted small', text: 'built from source' }) : null,
          svcs.length ? h('ul', { class: 'svcs' }, svcs) : null,
          extra.length ? h('span', { class: 'muted small', text: 'With ' + extra.join(', ') + '.' }) : null,
        ),
      ))
    }
    if (!items.length) return h('p', { class: 'muted', text: 'Nothing listed.' })
    return h('ul', { class: 'resources' }, items)
  }

  function exampleValue (p) {
    if (p.default != null && p.default !== '') return String(p.default)
    const eg = /e\.g\.\s*([^\s,;)]+)/i.exec(String(p.description || ''))
    if (eg) return eg[1].replace(/[.]$/, '')
    return /domain/i.test(p.name) ? 'app.example.com' : '…'
  }

  function deployBox (t, info) {
    const ref = `${REGISTRY}:${t.name}`
    const params = info && info.facts ? info.facts.params.filter((p) => p.required) : []
    const body = { project: 'my-project', environment: 'production', name: t.name, params: {} }
    for (const p of params) body.params[p.name] = exampleValue(p)
    const saved = store.get(URL_KEY)
    const apiBase = saved || 'https://flotila.example.com'
    const curl = `curl -X POST \\\n  "${apiBase}/api/templates/${ref}/deploy" \\\n  -H "Authorization: Bearer $FLOTILA_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(body, null, 2).replace(/'/g, "'\\''")}'`

    const open = h('a', { class: 'btn btn-primary btn-block', target: '_blank', rel: 'noopener', id: 'open-flotila' }, 'Open in my flotila ', h('span', { 'aria-hidden': 'true', text: '↗' }))
    const input = h('input', { id: 'flotila-url', type: 'url', placeholder: 'https://flotila.example.com', autocomplete: 'url', spellcheck: 'false', inputmode: 'url', 'aria-describedby': 'flotila-url-hint' })
    input.value = saved
    const hint = h('p', { class: 'muted small', id: 'flotila-url-hint', text: 'The address of your flotila, kept in this browser only.' })
    const sync = () => {
      const u = normalizeURL(input.value)
      if (u) {
        open.href = `${u}/#/templates?deploy=${encodeURIComponent(ref)}`
        open.removeAttribute('aria-disabled')
        open.classList.remove('is-disabled')
      } else {
        open.removeAttribute('href')
        open.setAttribute('aria-disabled', 'true')
        open.classList.add('is-disabled')
      }
      input.setAttribute('aria-invalid', input.value && !u ? 'true' : 'false')
      hint.textContent = input.value && !u ? 'Enter an http(s) address, e.g. https://flotila.example.com.' : 'The address of your flotila, kept in this browser only.'
    }
    input.addEventListener('input', sync)
    input.addEventListener('change', () => {
      const u = normalizeURL(input.value)
      if (u || !input.value) {
        store.set(URL_KEY, u)
        if (u) input.value = u
        const pre = $('#api-curl')
        if (pre) pre.textContent = curl.replace(apiBase, u || 'https://flotila.example.com')
      }
    })
    open.addEventListener('click', (e) => {
      const u = normalizeURL(input.value)
      if (!u) { e.preventDefault(); input.focus(); hint.textContent = 'Enter the address of your flotila first.'; return }
      store.set(URL_KEY, u)
    })
    sync()

    return h('div', { class: 'deploy' },
      h('h2', { id: 'deploy-h', text: 'Deploy it' }),
      h('div', { class: 'deploy-ref' }, h('code', { text: ref }), copyButton(ref, 'Copy the template reference')),
      h('form', { class: 'url-form', onsubmit: (e) => { e.preventDefault(); input.dispatchEvent(new Event('change')); if (open.href) window.open(open.href, '_blank', 'noopener') } },
        h('label', { for: 'flotila-url', text: 'Your flotila URL' }),
        input, hint,
      ),
      open,
      h('ol', { class: 'steps' },
        h('li', null, h('b', { text: 'In the flotila UI: ' }), 'Templates → ', h('i', { text: 'Add the official registry' }), ' (once), then pick ', h('b', { text: t.title }), ' and Deploy.'),
        h('li', null, h('b', { text: 'With the API: ' }), h('code', { text: `POST /api/templates/${ref}/deploy` }), ' (a deployer’s token):'),
      ),
      h('div', { class: 'code-box' }, h('pre', null, h('code', { id: 'api-curl', text: curl })), copyButton(curl, 'Copy the API call')),
      h('p', { class: 'muted small' }, 'Add ', h('code', { text: '"dry_run": true' }), ' to see what it would create. ',
        h('a', { href: 'https://flotila.dev/guide/templates' }, 'Templates guide'), '.'),
    )
  }

  function normalizeURL (v) {
    v = String(v || '').trim()
    if (!v) return ''
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v = 'https://' + v
    try {
      const u = new URL(v)
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return ''
      if (!u.hostname) return ''
      return (u.origin + u.pathname).replace(/\/+$/, '')
    } catch { return '' }
  }

  async function showDetail (name) {
    $('#gallery-view').hidden = true
    const view = $('#detail-view')
    view.hidden = false
    window.scrollTo(0, 0)
    const t = state.templates.find((x) => x.name === name)
    state.lastOpened = t ? name : null

    const back = h('a', { class: 'back', href: galleryURL(), onclick: (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); backToGallery() } },
      h('span', { 'aria-hidden': 'true', text: '← ' }), 'All templates')

    if (!t) {
      document.title = 'Template not found · flotila templates'
      view.replaceChildren(h('div', { class: 'wrap detail' }, back,
        h('div', { class: 'empty notfound' },
          h('h1', { text: 'Template not found' }),
          h('p', { class: 'muted' }, 'The registry has no template called ', h('code', { text: name }), '.'),
          h('p', null, h('a', { class: 'btn', href: galleryURL(), onclick: (e) => { e.preventDefault(); backToGallery() } }, 'Browse all templates')),
        )))
      $('#main').focus({ preventScroll: true })
      return
    }

    document.title = `${t.title} · flotila templates`
    const catLabel = (state.cats.find((c) => c.id === t.cat) || {}).label || 'Other'
    const dir = dirOf(t)
    const head = h('header', { class: 'd-head' },
      monogram(t, 'flag-lg'),
      h('div', { class: 'd-head-text' },
        boxCodeEl(t.name, 'boxcode-lg'),
        h('h1', { text: t.title }),
        h('p', { class: 'd-meta' },
          h('code', { text: t.name }),
          t.version ? h('span', { class: 'ver', text: 'v' + t.version }) : null,
          h('a', { class: 'tag tag-cat', href: '?c=' + encodeURIComponent(t.cat), onclick: (e) => { e.preventDefault(); state.q = ''; state.f = ''; state.c = t.cat; history.pushState(null, '', galleryURL()); showGallery() } }, catLabel),
        ),
        h('p', { class: 'd-desc', text: t.description }),
      ),
    )
    const readme = h('div', { class: 'md', 'aria-busy': 'true' }, h('div', { class: 'skeleton-lines', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')))
    const params = h('div', { 'aria-busy': 'true' }, h('p', { class: 'muted', text: 'Loading…' }))
    const creates = h('div', { 'aria-busy': 'true' }, h('p', { class: 'muted', text: 'Loading…' }))
    const yaml = h('div', { class: 'code-box yaml-box' }, h('pre', null, h('code', { text: 'Loading…' })))
    const changelog = h('div', { class: 'md' })
    const aside = h('aside', { class: 'd-side', 'aria-labelledby': 'deploy-h' }, deployBox(t, null))
    const notes = h('div')

    const toc = h('nav', { class: 'd-toc', 'aria-label': 'On this page' },
      ['readme:Overview', 'params:Parameters', 'creates:What it creates', 'yaml:template.yaml', 'changes:Changelog'].map((s) => {
        const [id, label] = s.split(':')
        return h('a', { href: '#' + id, onclick: (e) => { e.preventDefault(); const n = document.getElementById(id); if (n) { n.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); n.querySelector('h2').focus({ preventScroll: true }) } } }, label)
      }))

    view.replaceChildren(h('div', { class: 'wrap detail' },
      back, head,
      h('div', { class: 'd-grid' },
        h('article', { class: 'd-main' },
          toc,
          section('readme', 'Overview', readme),
          section('params', 'Parameters', params),
          section('creates', 'What it creates', creates),
          section('yaml', 'template.yaml', yaml,
            h('p', { class: 'muted small' }, h('a', { href: REPO + '/blob/main/' + templatePath(t) }, 'View on GitHub'), ' · ',
              h('a', { href: templatePath(t) }, 'Raw file'))),
          section('changes', 'Changelog', changelog),
        ),
        h('div', { class: 'd-side-wrap' }, aside, notes),
      ),
    ))
    view.querySelectorAll('.d-sec h2').forEach((n) => n.setAttribute('tabindex', '-1'))
    $('h1', view).setAttribute('tabindex', '-1')
    $('h1', view).focus({ preventScroll: true })

    const resolveLink = (href) => {
      const clean = href.replace(/^\.\//, '')
      if (clean === 'template.yaml') return '#yaml'
      if (clean === 'CHANGELOG.md') return '#changes'
      if (/^\.\.\//.test(clean) || clean.startsWith('/')) return REPO + '/blob/main/' + dir + clean
      return REPO + '/blob/main/' + dir + clean
    }

    // README (optional: a template without one still gets its page).
    fetchText(dir + 'README.md').then((md) => {
      // The README starts with the title the header already shows.
      let src = md.replace(/^\s*#\s+[^\n]*\n/, (line) => (line.trim().slice(1).trim() === t.title ? '' : line))
      // …and then the description the header shows too.
      const first = /^\s*([^\n]+(?:\n[^\n]+)*)\n(\n|$)/.exec(src)
      if (first && first[1].replace(/\s+/g, ' ').trim() === t.description.trim()) src = src.slice(first[0].length)
      readme.replaceChildren(window.renderMarkdown(src, { shift: 1, resolveLink }))
    }).catch(() => {
      readme.replaceChildren(h('p', { text: t.description }), h('p', { class: 'muted small', text: 'This template has no README yet.' }))
    }).finally(() => readme.removeAttribute('aria-busy'))

    fetchText(dir + 'CHANGELOG.md').then((md) => {
      const src = md.replace(/^\s*#\s+Changelog[^\n]*\n/i, '')
      changelog.replaceChildren(window.renderMarkdown(src, { shift: 1, resolveLink }))
    }).catch(() => {
      changelog.replaceChildren(h('p', { class: 'muted', text: 'No changelog yet.' }))
    })

    const info = await loadInfo(t)
    if ($('#detail-view').hidden || state.lastOpened !== name) return // navigated away
    params.removeAttribute('aria-busy')
    creates.removeAttribute('aria-busy')
    if (info.error) {
      params.replaceChildren(h('p', { class: 'muted', text: 'Could not read template.yaml.' }))
      creates.replaceChildren(h('p', { class: 'muted', text: 'Could not read template.yaml.' }))
      yaml.replaceChildren(h('p', { class: 'muted pad', text: String(info.error.message || info.error) }))
      return
    }
    yaml.replaceChildren(h('pre', null, h('code', { text: info.text })), copyButton(info.text, 'Copy template.yaml'))
    if (!info.doc) {
      params.replaceChildren(h('p', { class: 'muted', text: 'template.yaml could not be parsed here; see the file below.' }))
      creates.replaceChildren(h('p', { class: 'muted', text: 'See template.yaml below.' }))
      return
    }
    params.replaceChildren(paramsTable(info.facts.params))
    creates.replaceChildren(createsList(info.facts))
    aside.replaceChildren(deployBox(t, info))
    if (info.doc.notes) {
      notes.replaceChildren(h('div', { class: 'notes' },
        h('h2', { text: 'After the deploy' }),
        h('p', { text: showParams(info.doc.notes) })))
    }
  }

  // ---- requests: an issue, or a pull request through GitHub's editor ----

  const slugOf = (title) => fold(title).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 63)
  const issueURL = (app) => `${REPO}/issues/new?template=template-request.yml&title=${encodeURIComponent('Template: ' + app)}&app=${encodeURIComponent(app)}`
  function starterYAML (title, slug, image, port) {
    const q = (v) => JSON.stringify(v)
    return `name: ${slug}
title: ${q(title)}
version: "1.0.0"
# One sentence: what it is and what it keeps (database, files).
description: ${q(title + ': what it does, with a PostgreSQL database backed up daily.')}
notes: "Open https://\${domain} and create the admin account."
params:
  - {name: domain, title: Domain, description: "Public domain, e.g. ${slug}.example.com", required: true}
  - {name: version, title: Version, description: "Tag of the ${slug} image", default: latest}
# A database the app gets as DATABASE_URL; remove both blocks if it needs none.
databases:
  "\${name}-db":
    kind: postgres
    backup: {schedule: "0 3 * * *"}
apps:
  "\${name}":
    image: "${image}:\${version}"
    labels: {template: ${slug}}
    databases:
      - db: "\${name}-db"
    services:
      - name: web
        port: ${port}
        domains: ["\${domain}"]
        health_path: /
        memory_mb: 512
`
  }
  function existing (slug, title) {
    const f = fold(title)
    return state.templates.find((t) => t.name === slug || fold(t.title) === f)
  }
  function showMsg (el, text, link) {
    el.replaceChildren(text, link || '')
    el.classList.toggle('is-error', !!text && !link)
  }
  function wireRequests () {
    const issue = $('#req-issue')
    const pr = $('#req-pr')
    if (!issue || !pr) return
    const app = $('#req-app')
    const appMsg = $('#req-app-msg')
    const already = (t) => [' is already here: ', h('a', { href: '?t=' + encodeURIComponent(t.name), onclick: (e) => { e.preventDefault(); openTemplate(t.name) } }, t.title), '.']
    issue.addEventListener('submit', (e) => {
      e.preventDefault()
      const v = app.value.trim()
      app.removeAttribute('aria-invalid')
      if (!v) { app.setAttribute('aria-invalid', 'true'); showMsg(appMsg, 'Name the app first.'); app.focus(); return }
      const t = existing(slugOf(v), v)
      if (t) { const [a, l, b] = already(t); appMsg.replaceChildren(v + a, l, b); return }
      showMsg(appMsg, '')
      window.open(issueURL(v), '_blank', 'noopener')
    })
    pr.addEventListener('submit', (e) => {
      e.preventDefault()
      const msg = $('#pr-msg')
      const title = $('#pr-title').value.trim()
      const image = $('#pr-image').value.trim().replace(/:[^/:]*$/, '')
      const port = parseInt($('#pr-port').value, 10)
      const slug = slugOf(title)
      for (const id of ['#pr-title', '#pr-image', '#pr-port']) $(id).removeAttribute('aria-invalid')
      const bad = (id, text) => { $(id).setAttribute('aria-invalid', 'true'); showMsg(msg, text); $(id).focus() }
      if (!validName(slug)) return bad('#pr-title', 'Name the app (letters or digits).')
      const t = existing(slug, title)
      if (t) { const [a, l, b] = already(t); msg.classList.remove('is-error'); msg.replaceChildren(title + a, l, b, ' Changes to it are welcome as pull requests too.'); return }
      if (image && !/^[a-z0-9][a-z0-9._\/-]*$/.test(image)) return bad('#pr-image', 'An image looks like ghcr.io/owner/app.')
      if ($('#pr-port').value && !(port >= 1 && port <= 65535)) return bad('#pr-port', 'A port is 1-65535.')
      showMsg(msg, '')
      const yaml = starterYAML(title, slug, image || 'owner/' + slug, port || 8080)
      const url = `${REPO}/new/main/templates/${slug}?filename=template.yaml&value=${encodeURIComponent(yaml)}`
      window.open(url, '_blank', 'noopener')
    })
  }

  // ---- start ----

  function wireStatic () {
    wireRequests()
    const q = $('#q')
    q.addEventListener('input', () => {
      state.q = q.value
      history.replaceState(null, '', galleryURL())
      renderGallery()
    })
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; q.dispatchEvent(new Event('input')) }
      if (e.key === 'Enter') {
        const first = $('#grid .card')
        if (first) { e.preventDefault(); first.focus() }
      }
    })
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase()
      const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        if ($('#gallery-view').hidden) backToGallery()
        setTimeout(() => { q.focus(); q.select() }, 0)
      } else if (e.key === 'Escape' && !typing && !$('#detail-view').hidden) {
        backToGallery()
      }
    })
    document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => copyText(b.dataset.copy, b)))
    document.querySelectorAll('[data-nav="home"]').forEach((a) => a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return
      e.preventDefault()
      state.q = ''; state.c = ''; state.f = ''
      history.pushState(null, '', location.pathname)
      showGallery()
      window.scrollTo(0, 0)
    }))
    window.addEventListener('popstate', route)
    window.addEventListener('hashchange', () => {
      const hash = decodeURIComponent(location.hash.slice(1))
      if (validName(hash) && state.templates.some((x) => x.name === hash)) route()
    })
  }

  async function start () {
    wireStatic()
    try {
      await loadIndex()
    } catch (e) {
      $('#status').textContent = ''
      $('#grid').replaceChildren(h('li', { class: 'empty' },
        h('p', { class: 'empty-title', text: 'Could not load the templates' }),
        h('p', { class: 'muted' }, String(e.message || e), '. ', h('a', { href: REPO + '#templates' }, 'See the list on GitHub'), '.')))
      return
    }
    route()
    loadAllInfo()
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
