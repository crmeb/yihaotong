<template>
  <div class="yht-docs-page">
    <DocsTopNav />
    <DocsHero v-model="treeQ" />

    <div class="wrap">
      <div class="layout">
        <DocsTree ref="tree" :query="treeQ" />

        <main class="doc">
          <div class="doc-head">
            <div class="kicker">
              <span v-if="svcName" class="svc-tag">{{ svcName }}</span>
              <span v-if="updated" class="upd">更新于 {{ updated }}</span>
            </div>
          </div>

          <Content class="theme-default-content" />

          <nav class="pager">
            <router-link v-if="prev" class="prev" :to="prev.href">
              <div class="k">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 6l-6 6 6 6"/></svg>
                上一篇
              </div>
              <div class="v">{{ prev.name }}</div>
            </router-link>
            <div v-else class="prev off"></div>
            <router-link v-if="next" class="next" :to="next.href">
              <div class="k">
                下一篇
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 6l6 6-6 6"/></svg>
              </div>
              <div class="v">{{ next.name }}</div>
            </router-link>
            <div v-else class="next off"></div>
          </nav>

          <div class="doc-foot">
            <span>如文档与线上行为不一致，以控制台实际返回为准。</span>
            <a v-if="editLink" :href="editLink" target="_blank" rel="noopener">帮助我们改善此页面</a>
          </div>
        </main>

        <aside class="toc" v-show="toc.length">
          <h4>本页目录</h4>
          <a
            v-for="h in toc"
            :key="h.slug"
            :href="'#' + h.slug"
            :class="{ on: activeSlug === h.slug, 'toc-sub': h.level === 3 }"
            @click.prevent="scrollTo(h.slug)"
          >{{ h.title }}</a>
          <router-link class="back" to="/">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 6l-6 6 6 6"/></svg>
            返回文档首页
          </router-link>
        </aside>
      </div>
    </div>

    <DocsFooter />

    <button class="to-top" type="button" v-show="showTop" aria-label="返回顶部" @click="toTop">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>
    </button>
  </div>
</template>

<script>
import DocsHero from './DocsHero.vue'

const nav = require('../data/docsNav')

function norm (p) {
  if (!p) return ''
  try { p = decodeURIComponent(p) } catch (e) {}
  p = p.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '')
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1)
  return p
}

function flatItems () {
  const list = []
  nav.TREE.forEach((sec) => {
    (sec.items || []).forEach((it) => list.push({ ...it, svc: sec.title, svcHref: (sec.items[0] && sec.items[0].href) || '/' }))
    ;(sec.groups || []).forEach((g) => {
      const home = (g.items[0] && g.items[0].href) || '/'
      g.items.forEach((it) => list.push({ ...it, svc: g.name, svcHref: home }))
    })
  })
  return list
}

const FLAT = flatItems()

const TYPE_MAP = {
  '字符串': 'string',
  '文本': 'string',
  '对象': 'object',
  '数字': 'int',
  '整数': 'int',
  '长整数': 'long',
  '浮点数': 'float',
  '布尔': 'boolean',
  '数组': 'array',
  '文件': 'file'
}

export default {
  name: 'DocsDetail',
  components: { DocsHero },
  data () {
    return {
      activeSlug: '',
      observer: null,
      decorateWatch: null,
      treeQ: '',
      showTop: false
    }
  },
  computed: {
    pageTitle () {
      return this.$page.title || ''
    },
    updated () {
      const u = this.$page.lastUpdated
      if (!u) return ''
      const d = new Date(u)
      if (isNaN(d.getTime())) return String(u)
      const p = (n) => (n < 10 ? '0' : '') + n
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
    },
    current () {
      const cur = norm(this.$route.path)
      return FLAT.find((it) => norm(it.href) === cur) || null
    },
    svcName () {
      if (this.current) return this.current.svc
      const parts = (this.$page.path || '').split('/').filter(Boolean)
      return parts[0] ? decodeURIComponent(parts[0].replace(/\.html$/, '')) : ''
    },
    svcHref () {
      return this.current ? this.current.svcHref : '/'
    },
    idx () {
      const cur = norm(this.$route.path)
      return FLAT.findIndex((it) => norm(it.href) === cur)
    },
    prev () {
      return this.idx > 0 ? FLAT[this.idx - 1] : null
    },
    next () {
      return this.idx >= 0 && this.idx < FLAT.length - 1 ? FLAT[this.idx + 1] : null
    },
    toc () {
      const headers = this.$page.headers || []
      return headers.filter((h) => (h.level === 2 || h.level === 3) && h.title && h.title.trim())
    },
    editLink () {
      const { repo, docsRepo, docsDir, docsBranch, editLinks } = this.$site.themeConfig
      if (editLinks === false) return ''
      const base = docsRepo || repo
      if (!base) return ''
      const dir = docsDir ? docsDir.replace(/\/$/, '') + '/' : ''
      const branch = docsBranch || 'master'
      const rel = (this.$page.relativePath || '').replace(/^\//, '')
      const url = /github\.com/.test(base)
        ? base.replace(/\.git$/, '') + '/edit/' + branch + '/' + dir + rel
        : ''
      return url
    }
  },
  watch: {
    '$page.path' () {
      this.activeSlug = (this.toc[0] && this.toc[0].slug) || ''
      this.scheduleDecorate()
    }
  },
  mounted () {
    document.body.classList.add('yht-detail-page')
    document.body.classList.remove('yht-home-page')
    this.activeSlug = (this.toc[0] && this.toc[0].slug) || ''
    this.scheduleDecorate()
    this.watchContent()
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.onScroll()
  },
  beforeDestroy () {
    document.body.classList.remove('yht-detail-page')
    if (this.observer) this.observer.disconnect()
    if (this.decorateWatch) this.decorateWatch.disconnect()
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll () {
      this.showTop = window.scrollY > 640
    },
    toTop () {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    watchContent () {
      if (this.decorateWatch) this.decorateWatch.disconnect()
      const root = this.$el.querySelector('.theme-default-content')
      if (!root || typeof MutationObserver === 'undefined') return
      let t = null
      this.decorateWatch = new MutationObserver(() => {
        clearTimeout(t)
        t = setTimeout(() => this.decorate(), 40)
      })
      this.decorateWatch.observe(root, { childList: true, subtree: true })
    },
    scheduleDecorate () {
      const run = () => {
        this.decorate()
        this.bindToc()
      }
      this.$nextTick(() => {
        this.watchContent()
        run()
        setTimeout(run, 60)
        setTimeout(run, 240)
      })
    },
    scrollTo (slug) {
      this.activeSlug = slug
      const tryId = (id) => {
        if (!id) return null
        try {
          return document.getElementById(id) || this.$el.querySelector('[id="' + id.replace(/"/g, '') + '"]')
        } catch (e) {
          return document.getElementById(id)
        }
      }
      const el = tryId(slug) || tryId(decodeURIComponent(slug)) || (() => {
        const t = String(slug).replace(/-/g, '')
        return [...this.$el.querySelectorAll('.theme-default-content h2, .theme-default-content h3')]
          .find((h) => (h.id && h.id.replace(/-/g, '') === t) || h.textContent.replace(/^\s*\d+\s*/, '').trim() === slug)
      })()
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    bindToc () {
      if (this.observer) this.observer.disconnect()
      if (typeof IntersectionObserver === 'undefined') return
      const nodes = this.toc.map((h) => document.getElementById(h.slug)).filter(Boolean)
      if (!nodes.length) return
      this.observer = new IntersectionObserver((entries) => {
        const vis = entries.filter((e) => e.isIntersecting)
        if (!vis.length) return
        vis.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        const id = vis[0].target.id
        if (id) this.activeSlug = id
      }, { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 })
      nodes.forEach((n) => this.observer.observe(n))
    },
    decorate () {
      const root = this.$el.querySelector('.theme-default-content')
      if (!root) return

      root.querySelectorAll('table').forEach((t) => {
        if (t.dataset.yht === '1') return
        t.dataset.yht = '1'
        if (!t.parentElement.classList.contains('tbl-wrap')) {
          const w = document.createElement('div')
          w.className = 'tbl-wrap'
          t.parentNode.insertBefore(w, t)
          w.appendChild(t)
        }
        t.classList.add('tbl')
        const ths = [...t.querySelectorAll('thead th')]
        const headers = ths.map((th) => th.textContent.replace(/\s/g, ''))
        const reqIdx = headers.findIndex((h) => h.indexOf('必填') !== -1)
        const typeIdx = headers.findIndex((h) => h === '类型')
        const sampleIdx = headers.findIndex((h) => h.indexOf('示例') !== -1)
        const isParam = reqIdx >= 0
        const isRet = !isParam && typeIdx >= 0
        t.classList.add(isParam ? 'param' : (isRet ? 'ret' : 'kv'))

        if (sampleIdx >= 0) {
          ths[sampleIdx].style.display = 'none'
          t.querySelectorAll('tbody tr').forEach((tr) => {
            if (tr.children[sampleIdx]) tr.children[sampleIdx].style.display = 'none'
          })
        }

        if (isParam) {
          if (ths[0]) { ths[0].textContent = '参数名'; ths[0].style.width = '26%' }
          if (typeIdx >= 0 && ths[typeIdx]) { ths[typeIdx].textContent = '类型'; ths[typeIdx].style.width = '13%' }
          if (ths[reqIdx]) { ths[reqIdx].textContent = '必填'; ths[reqIdx].style.width = '14%' }
          const last = ths[ths.length - 1]
          if (last && last.style.display !== 'none') last.textContent = '说明'
        } else if (isRet) {
          if (ths[0]) { ths[0].textContent = '字段名'; ths[0].style.width = '34%' }
          if (typeIdx >= 0 && ths[typeIdx]) { ths[typeIdx].textContent = '类型'; ths[typeIdx].style.width = '13%' }
          const last = [...ths].reverse().find((th) => th.style.display !== 'none')
          if (last) last.textContent = '说明'
        }

        t.querySelectorAll('tbody tr').forEach((tr) => {
          const tds = [...tr.children]
          const first = tds[0]
          if (first && !first.querySelector('.pn, .pn-text')) {
            const label = first.textContent.trim()
            first.textContent = ''
            if (/^[A-Za-z0-9_.\-\[\]]+$/.test(label)) {
              const code = document.createElement('code')
              code.className = 'pn'
              code.textContent = label
              first.appendChild(code)
            } else {
              const span = document.createElement('span')
              span.className = 'pn-text'
              span.textContent = label
              first.appendChild(span)
            }
          }
          if (typeIdx >= 0 && tds[typeIdx] && !tds[typeIdx].querySelector('.ty')) {
            const txt = tds[typeIdx].textContent.trim()
            if (txt) {
              const span = document.createElement('span')
              span.className = 'ty'
              span.textContent = TYPE_MAP[txt] || txt
              tds[typeIdx].textContent = ''
              tds[typeIdx].appendChild(span)
            }
          }
          if (reqIdx >= 0 && tds[reqIdx] && !tds[reqIdx].querySelector('.rq')) {
            const txt = tds[reqIdx].textContent.trim()
            const yes = txt === '是' || txt === '必填'
            const no = txt === '否' || txt === '选填'
            if (yes || no) {
              tds[reqIdx].innerHTML = '<span class="rq ' + (yes ? 'yes' : 'no') + '">' + (yes ? '必填' : '选填') + '</span>'
            }
          }
          const lastVisible = [...tds].reverse().find((td) => td.style.display !== 'none')
          if (lastVisible) lastVisible.classList.add('dc')
        })
      })

      if (!root.querySelector('.endpoint')) {
        const blocks = root.querySelectorAll('pre')
        for (let i = 0; i < blocks.length; i++) {
          const pre = blocks[i]
          const t = (pre.innerText || '').trim()
          const m = t.match(/^(GET|POST|PUT|DELETE|PATCH)\s+(\S+)/i)
          if (!m) continue
          const method = m[1].toUpperCase()
          const path = m[2]
          const bar = document.createElement('div')
          bar.className = 'endpoint'
          bar.innerHTML = '<span class="m ' + method.toLowerCase() + '">' + method + '</span><code></code><button type="button" class="copy">复制</button>'
          bar.querySelector('code').textContent = path
          bar.querySelector('.copy').addEventListener('click', () => {
            const done = () => { bar.querySelector('.copy').textContent = '已复制'; setTimeout(() => { bar.querySelector('.copy').textContent = '复制' }, 1400) }
            if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(path).then(done)
            else done()
          })
          const wrap = pre.closest('div[class*="language-"]') || pre
          wrap.parentNode.insertBefore(bar, wrap)
          if (t.split('\n').filter(Boolean).length <= 2) wrap.style.display = 'none'
          break
        }
      }

      this.decorateChrome(root)
    },
    decorateChrome (root) {
      const h1 = root.querySelector('h1')
      if (h1 && h1.nextElementSibling && h1.nextElementSibling.tagName === 'P') {
        h1.nextElementSibling.classList.add('lede')
      }

      const heads = [...root.querySelectorAll('h2, h3')].filter((h) => h.tagName !== 'H1')
      heads.forEach((h, i) => {
        if (h.querySelector('.no')) return
        const no = document.createElement('span')
        no.className = 'no'
        no.textContent = (i + 1 < 10 ? '0' : '') + (i + 1)
        const anchor = h.querySelector('a.header-anchor')
        if (anchor) anchor.after(no)
        else h.insertBefore(no, h.firstChild)
        let next = h.nextElementSibling
        while (next && next.tagName === 'P') {
          next.classList.add('sub')
          next = next.nextElementSibling
        }
      })

      root.querySelectorAll('blockquote').forEach((bq) => {
        bq.classList.add('note')
        if (!bq.querySelector('.note-ico')) {
          const ico = document.createElement('span')
          ico.className = 'note-ico'
          ico.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.2v.2"/></svg>'
          bq.insertBefore(ico, bq.firstChild)
        }
      })

      const copyText = (text, btn) => {
        const done = () => { btn.textContent = '已复制'; setTimeout(() => { btn.textContent = '复制代码' }, 1400) }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done)
        else done()
      }

      root.querySelectorAll('.theme-code-group').forEach((g) => {
        g.classList.add('codebox')
        const navEl = g.querySelector('.theme-code-group__nav')
        if (navEl && !navEl.querySelector('.copy2')) {
          const btn = document.createElement('button')
          btn.type = 'button'
          btn.className = 'copy2'
          btn.textContent = '复制代码'
          btn.addEventListener('click', () => {
            const pre = [...g.querySelectorAll('pre')].find((p) => p.offsetParent !== null) || g.querySelector('pre')
            copyText(pre ? pre.innerText : '', btn)
          })
          navEl.appendChild(btn)
        }
      })

      root.querySelectorAll('div[class*="language-"]').forEach((el) => {
        if (el.closest('.theme-code-group')) return
        if (el.style.display === 'none') return
        el.classList.add('codebox')
        if (el.querySelector('.codebox-bar')) return
        const bar = document.createElement('div')
        bar.className = 'codebox-bar'
        const lang = ((el.className.match(/language-([a-z0-9+]+)/i) || [])[1] || 'code').toUpperCase()
        bar.innerHTML = '<span class="lang"></span><button type="button" class="copy2">复制代码</button>'
        bar.querySelector('.lang').textContent = lang === 'TEXT' || lang === 'CODE' ? '' : lang
        bar.querySelector('.copy2').addEventListener('click', (e) => {
          const pre = el.querySelector('pre')
          copyText(pre ? pre.innerText : '', e.currentTarget)
        })
        el.insertBefore(bar, el.firstChild)
      })
    }
  }
}
</script>

<style src="../public/yht-docs-base.css"></style>
<style src="../public/yht-docs-page.css"></style>
