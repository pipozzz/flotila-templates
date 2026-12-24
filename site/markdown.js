// A small, safe Markdown renderer for the templates' README and CHANGELOG.
//
// It builds DOM nodes (createElement + textContent) and never assigns HTML,
// so nothing from a file can inject markup: raw HTML in the source shows up
// as text. Links keep only http(s), mailto, anchors and relative paths
// (which the caller resolves). Images are shown as links, never loaded.
//
// Supported: ATX headings, paragraphs, fenced and indented code, block
// quotes, nested ordered/unordered lists (task boxes as text), GFM tables,
// rules, and inline code, links, autolinks, bare URLs, strong, emphasis,
// strikethrough and hard breaks.
(function () {
  'use strict'

  const el = (tag, cls, text) => {
    const n = document.createElement(tag)
    if (cls) n.className = cls
    if (text != null) n.textContent = text
    return n
  }

  const reFence = /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)?.*$/
  const reHeading = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/
  const reRule = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/
  const reQuote = /^ {0,3}>[ ]?/
  const reItem = /^( {0,3})([-*+]|\d{1,9}[.)])([ \t]+|$)/
  const reTableSep = /^ {0,3}\|?[ \t]*:?-+:?[ \t]*(\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/
  const reIndented = /^( {4}|\t)/

  function safeHref (href, opts) {
    href = href.trim()
    if (!href) return null
    if (/^(https?:|mailto:)/i.test(href)) return href
    if (href.startsWith('#')) return href
    // Any other scheme (javascript:, data:, vbscript:, file: …) is dropped.
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) return null
    return opts.resolveLink ? opts.resolveLink(href) : null
  }

  function link (text, href, opts) {
    const safe = safeHref(href, opts)
    if (!safe) return document.createTextNode(text)
    const a = el('a', null, null)
    a.href = safe
    if (/^https?:/i.test(safe) && !safe.startsWith(location.origin)) {
      a.rel = 'noopener noreferrer'
    }
    return a
  }

  // ---- inline ----

  function splitTableRow (line) {
    let s = line.trim()
    if (s.startsWith('|')) s = s.slice(1)
    if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1)
    const cells = []
    let cur = ''
    let inCode = false
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (c === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue }
      if (c === '`') inCode = !inCode
      if (c === '|' && !inCode) { cells.push(cur.trim()); cur = ''; continue }
      cur += c
    }
    cells.push(cur.trim())
    return cells
  }

  // Appends the inline content of text to parent.
  function inline (text, parent, opts) {
    let buf = ''
    const flush = () => { if (buf) { parent.appendChild(document.createTextNode(buf)); buf = '' } }
    let i = 0
    while (i < text.length) {
      const c = text[i]
      const rest = text.slice(i)
      let m

      if (c === '\\' && i + 1 < text.length) {
        if (text[i + 1] === '\n') { flush(); parent.appendChild(el('br')); i += 2; continue }
        if (/[!-/:-@[-`{-~]/.test(text[i + 1])) { buf += text[i + 1]; i += 2; continue }
      }
      if (c === '\n') {
        if (/ {2,}$/.test(buf)) { buf = buf.replace(/ +$/, ''); flush(); parent.appendChild(el('br')) } else buf += ' '
        i++; continue
      }
      if (c === '`' && (m = /^(`+)([^]*?[^`])\1(?!`)/.exec(rest))) {
        flush()
        let code = m[2].replace(/\n/g, ' ')
        if (/^ .* $/.test(code)) code = code.slice(1, -1)
        parent.appendChild(el('code', null, code))
        i += m[0].length; continue
      }
      if ((c === '[' || (c === '!' && text[i + 1] === '[')) &&
          (m = /^!?\[((?:[^\][]|\[[^\]]*\])*)\]\(\s*<?([^\s()<>]*(?:\([^\s()]*\)[^\s()<>]*)*)>?(?:\s+"[^"]*")?\s*\)/.exec(rest))) {
        flush()
        const isImage = c === '!'
        const label = m[1] || m[2]
        const a = link(label, m[2], opts)
        if (a.nodeType === 1) {
          if (isImage) a.textContent = label || 'image'
          else inline(m[1], a, opts)
        }
        parent.appendChild(a)
        i += m[0].length; continue
      }
      if (c === '<' && (m = /^<((?:https?:\/\/|mailto:)[^\s<>]+)>/i.exec(rest))) {
        flush()
        const a = link(m[1], m[1], opts)
        if (a.nodeType === 1) a.textContent = m[1].replace(/^mailto:/i, '')
        parent.appendChild(a)
        i += m[0].length; continue
      }
      if ((c === 'h' || c === 'H') && /[\s(]$|^$/.test(text.slice(Math.max(0, i - 1), i)) &&
          (m = /^https?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)\]]/i.exec(rest))) {
        flush()
        const a = link(m[0], m[0], opts)
        if (a.nodeType === 1) a.textContent = m[0]
        parent.appendChild(a)
        i += m[0].length; continue
      }
      if ((c === '*' || c === '_' || c === '~')) {
        const rm = /^(\*\*|__|~~|\*|_)/.exec(rest)
        if (!rm) { buf += c; i++; continue } // a single "~"
        const run = rm[1]
        const prev = text[i - 1] || ' '
        const next = text[i + run.length] || ' '
        // "_" inside a word (snake_case) is not emphasis.
        const canOpen = !/\s/.test(next) && !(run[0] === '_' && /\w/.test(prev))
        if (canOpen) {
          const close = findClose(text, i + run.length, run)
          if (close > i + run.length) {
            flush()
            const tag = run === '~~' ? 'del' : run.length === 2 ? 'strong' : 'em'
            const n = el(tag)
            inline(text.slice(i + run.length, close), n, opts)
            parent.appendChild(n)
            i = close + run.length; continue
          }
        }
        buf += run; i += run.length; continue
      }
      buf += c
      i++
    }
    flush()
  }

  function findClose (text, from, run) {
    let j = from
    while (j < text.length) {
      if (text[j] === '\\') { j += 2; continue }
      if (text[j] === '`') {
        const m = /^(`+)[^]*?[^`]\1(?!`)/.exec(text.slice(j))
        if (m) { j += m[0].length; continue }
      }
      if (text.startsWith(run, j) && !/\s/.test(text[j - 1]) &&
          !(run.length === 1 && text[j + 1] === run) &&
          !(run[0] === '_' && /\w/.test(text[j + run.length] || ''))) {
        return j
      }
      j++
    }
    return -1
  }

  // ---- blocks ----

  function isBlockStart (line, next) {
    return reFence.test(line) || reHeading.test(line) || reRule.test(line) ||
      reQuote.test(line) || reItem.test(line) ||
      (line.includes('|') && next != null && reTableSep.test(next))
  }

  function blocks (lines, parent, opts) {
    let i = 0
    while (i < lines.length) {
      const line = lines[i]
      let m

      if (!line.trim()) { i++; continue }

      if ((m = reFence.exec(line))) {
        const fence = m[1]
        const body = []
        i++
        while (i < lines.length && !new RegExp('^ {0,3}' + fence[0] + '{' + fence.length + ',}\\s*$').test(lines[i])) {
          body.push(lines[i]); i++
        }
        i++ // closing fence (or the end)
        const pre = el('pre')
        const code = el('code', null, body.join('\n'))
        if (m[2]) code.dataset.lang = m[2]
        pre.appendChild(code)
        parent.appendChild(pre)
        continue
      }

      if (reIndented.test(line)) {
        const body = []
        while (i < lines.length && (reIndented.test(lines[i]) || !lines[i].trim())) {
          body.push(lines[i].replace(reIndented, '')); i++
        }
        while (body.length && !body[body.length - 1].trim()) body.pop()
        const pre = el('pre')
        pre.appendChild(el('code', null, body.join('\n')))
        parent.appendChild(pre)
        continue
      }

      if ((m = reHeading.exec(line))) {
        const level = Math.min(6, m[1].length + (opts.shift || 0))
        const h = el('h' + level)
        inline(m[2] || '', h, opts)
        parent.appendChild(h)
        i++; continue
      }

      if (reRule.test(line)) { parent.appendChild(el('hr')); i++; continue }

      if (line.includes('|') && i + 1 < lines.length && reTableSep.test(lines[i + 1])) {
        const head = splitTableRow(line)
        const aligns = splitTableRow(lines[i + 1]).map((s) =>
          /^:-+:$/.test(s) ? 'center' : /-:$/.test(s) ? 'right' : /^:/.test(s) ? 'left' : '')
        i += 2
        const wrap = el('div', 'table-wrap')
        const table = el('table')
        const thead = el('thead')
        const tr = el('tr')
        head.forEach((cell, k) => {
          const th = el('th')
          th.scope = 'col'
          if (aligns[k]) th.style.textAlign = aligns[k]
          inline(cell, th, opts)
          tr.appendChild(th)
        })
        thead.appendChild(tr)
        table.appendChild(thead)
        const tbody = el('tbody')
        while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
          const row = el('tr')
          const cells = splitTableRow(lines[i])
          for (let k = 0; k < head.length; k++) {
            const td = el('td')
            if (aligns[k]) td.style.textAlign = aligns[k]
            inline(cells[k] || '', td, opts)
            row.appendChild(td)
          }
          tbody.appendChild(row)
          i++
        }
        table.appendChild(tbody)
        wrap.appendChild(table)
        parent.appendChild(wrap)
        continue
      }

      if (reQuote.test(line)) {
        const body = []
        while (i < lines.length && lines[i].trim() && (reQuote.test(lines[i]) || !isBlockStart(lines[i], lines[i + 1]))) {
          body.push(lines[i].replace(reQuote, '')); i++
        }
        const q = el('blockquote')
        blocks(body, q, opts)
        parent.appendChild(q)
        continue
      }

      if ((m = reItem.exec(line))) {
        const ordered = /\d/.test(m[2])
        const list = el(ordered ? 'ol' : 'ul')
        if (ordered && parseInt(m[2], 10) !== 1) list.start = parseInt(m[2], 10)
        const baseIndent = m[1].length
        let loose = false
        const items = []
        while (i < lines.length) {
          const im = reItem.exec(lines[i])
          if (!im || im[1].length !== baseIndent || /\d/.test(im[2]) !== ordered) break
          const contentIndent = im[0].length
          const body = [lines[i].slice(contentIndent)]
          i++
          let sawBlank = false
          while (i < lines.length) {
            const l = lines[i]
            if (!l.trim()) { sawBlank = true; body.push(''); i++; continue }
            const indent = l.match(/^ */)[0].length
            if (indent >= contentIndent || (indent > baseIndent && reItem.test(l))) {
              body.push(l.slice(Math.min(indent, contentIndent))); i++; continue
            }
            // A lazy continuation of the item's paragraph.
            if (!sawBlank && !isBlockStart(l, lines[i + 1])) { body.push(l); i++; continue }
            break
          }
          while (body.length && !body[body.length - 1].trim()) body.pop()
          if (sawBlank && i < lines.length && reItem.test(lines[i])) loose = true
          if (body.some((b, k) => !b.trim() && k < body.length - 1)) loose = true
          items.push(body)
        }
        for (const body of items) {
          const li = el('li')
          const task = /^\[([ xX])\][ \t]+/.exec(body[0])
          if (task) {
            body[0] = body[0].slice(task[0].length)
            li.appendChild(el('span', 'task', task[1] === ' ' ? '☐ ' : '☑ '))
          }
          blocks(body, li, opts)
          if (!loose) {
            // Tight list: unwrap paragraphs.
            for (const p of Array.from(li.children)) {
              if (p.tagName === 'P') { while (p.firstChild) li.insertBefore(p.firstChild, p); li.removeChild(p) }
            }
          }
          list.appendChild(li)
        }
        parent.appendChild(list)
        continue
      }

      // Paragraph.
      const body = [line]
      i++
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1])) {
        body.push(lines[i]); i++
      }
      const p = el('p')
      inline(body.map((l) => l.replace(/^[ \t]+/, '')).join('\n'), p, opts)
      parent.appendChild(p)
    }
  }

  // renderMarkdown(source, {shift, resolveLink}) → DocumentFragment.
  // shift moves heading levels down (1 → h2 when shift is 1).
  window.renderMarkdown = function (src, opts) {
    const frag = document.createDocumentFragment()
    const text = String(src || '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ')
    blocks(text.split('\n'), frag, opts || {})
    return frag
  }
})()
