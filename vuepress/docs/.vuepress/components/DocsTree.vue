<template>
  <aside class="side">
    <div class="side-head">
      <h3>文档目录</h3>
    </div>
    <div class="side-search">
      <span class="ico">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>
      </span>
      <input v-model="treeQ" type="search" placeholder="筛选接口名称">
    </div>
    <nav class="tree">
      <template v-for="sec in tree">
        <template v-if="hasSection(sec)">
          <div class="tree-group" :key="'g-' + sec.title">{{ sec.title }}</div>
          <template v-if="!sec.groups">
            <router-link
              v-for="it in visibleItems(sec)"
              :key="it.href"
              class="item"
              :class="{ on: isCurrent(it.href) }"
              :to="it.href"
            >{{ it.name }}</router-link>
          </template>
          <div
            v-for="g in visibleGroups(sec)"
            :key="g.name"
            class="svc"
            :class="{ open: isOpen(g.name) }"
          >
            <button class="svc-row" type="button" @click="toggleSvc(g.name)" :aria-expanded="isOpen(g.name) ? 'true' : 'false'">
              <span class="ico" v-html="iconSvg(g.name)"></span>
              <span class="nm">{{ g.name }}</span>
              <span class="n">{{ g.items.length }}</span>
              <span class="chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>
            </button>
            <div class="svc-wrap">
              <ul class="svc-list">
                <li v-for="it in filteredItems(g)" :key="it.href">
                  <router-link :to="it.href" :class="{ on: isCurrent(it.href) }">{{ it.name }}</router-link>
                </li>
              </ul>
            </div>
          </div>
        </template>
      </template>
      <div v-if="!hasVisible" class="tree-empty">没有匹配的接口</div>
    </nav>
  </aside>
</template>

<script>
const nav = require('../data/docsNav')

function norm (p) {
  if (!p) return ''
  try { p = decodeURIComponent(p) } catch (e) {}
  p = p.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '')
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1)
  return p
}

export default {
  name: 'DocsTree',
  props: {
    query: { type: String, default: '' }
  },
  data () {
    return {
      tree: nav.TREE,
      icons: nav.ICON,
      svcIcon: nav.SVC_ICON,
      treeQ: '',
      openMap: {}
    }
  },
  computed: {
    keyword () {
      return this.treeQ.trim().toLowerCase()
    },
    hasVisible () {
      return this.tree.some((sec) => this.hasSection(sec))
    }
  },
  watch: {
    '$route.path': {
      immediate: true,
      handler () { this.openCurrent() }
    },
    query (val) {
      this.treeQ = val || ''
    }
  },
  created () {
    this.treeQ = this.query || ''
  },
  methods: {
    iconSvg (name) {
      const key = this.svcIcon[name] || 'box'
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${this.icons[key]}</svg>`
    },
    isCurrent (href) {
      return norm(this.$route.path) === norm(href)
    },
    isOpen (name) {
      return !!this.openMap[name]
    },
    toggleSvc (name) {
      const next = !this.openMap[name]
      this.openMap = Object.assign({}, this.openMap, { [name]: next })
    },
    openCurrent () {
      const cur = norm(this.$route.path)
      const map = Object.assign({}, this.openMap)
      this.tree.forEach((sec) => {
        (sec.groups || []).forEach((g) => {
          if (g.items.some((it) => norm(it.href) === cur)) map[g.name] = true
        })
      })
      this.openMap = map
    },
    visibleItems (sec) {
      if (!sec.items) return []
      const q = this.keyword
      if (!q) return sec.items
      return sec.items.filter((it) => it.name.toLowerCase().indexOf(q) !== -1)
    },
    visibleGroups (sec) {
      if (!sec.groups) return []
      const q = this.keyword
      if (!q) return sec.groups
      return sec.groups.filter((g) => {
        if (g.name.toLowerCase().indexOf(q) !== -1) return true
        return g.items.some((it) => it.name.toLowerCase().indexOf(q) !== -1)
      })
    },
    filteredItems (g) {
      const q = this.keyword
      if (!q) return g.items
      if (g.name.toLowerCase().indexOf(q) !== -1) return g.items
      return g.items.filter((it) => it.name.toLowerCase().indexOf(q) !== -1)
    },
    hasSection (sec) {
      if (!this.keyword) return true
      if (sec.items && sec.items.some((it) => it.name.toLowerCase().indexOf(this.keyword) !== -1)) return true
      return this.visibleGroups(sec).length > 0
    }
  }
}
</script>
