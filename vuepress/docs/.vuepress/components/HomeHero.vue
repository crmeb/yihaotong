<template>
  <div class="yht-docs-home">
    <DocsTopNav />
    <DocsHero v-model="q" />

    <div class="wrap">
      <div class="layout">
        <DocsTree :query="q" />

        <main>
          <section class="block">
            <div class="block-head">
              <div>
                <h2>按服务浏览</h2>
                <div class="sub">共 <b>{{ apiTotal }}</b> 个接口 · 全部按量计费，注册后即可调用</div>
              </div>
            </div>
            <div class="filters">
              <button
                v-for="c in cats"
                :key="c"
                class="chip"
                :class="{ on: cat === c }"
                type="button"
                @click="cat = c"
              >{{ c }} <span class="n">{{ catCount(c) }}</span></button>
            </div>
            <div class="grid">
              <article class="card" v-for="s in listed" :key="s.id">
                <div class="card-top">
                  <div class="logo" v-html="cardIcon(s.icon)"></div>
                  <div>
                    <h3>{{ s.name }}<span v-if="s.hot" class="hot">热门</span></h3>
                    <div class="cnt"><b>{{ s.n }}</b> 个接口 · {{ s.cats[0] }}</div>
                  </div>
                </div>
                <p class="desc">{{ s.desc }}</p>
                <div class="apis"><span v-for="a in s.apis" :key="a">{{ a }}</span></div>
                <div class="foot">
                  <span class="ver">OpenAPI · v1</span>
                  <router-link class="go" :to="s.href">查看文档
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>
                  </router-link>
                </div>
              </article>
            </div>
            <div class="empty" v-show="!listed.length">没有匹配的服务，换个关键词试试</div>
          </section>

          <section class="block" id="start">
            <div class="block-head has-extra">
              <div>
                <h2>快速开始</h2>
                <div class="sub">三步拿到第一个接口返回</div>
              </div>
              <div class="start-actions">
                <div class="cmd">
                  <span class="dollar">$</span>
                  <span>{{ command }}</span>
                  <button type="button" @click="copyText(command, '已复制安装命令')">{{ copiedCmd ? '已复制' : '复制' }}</button>
                </div>
                <router-link class="cta-main" to="/快速入门/">立即开始
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>
                </router-link>
              </div>
            </div>
            <div class="endpoints">
              <span class="lbl">请求地址</span>
              <span class="env"><b>生产</b><code>https://api.crmeb.net</code></span>
              <span class="tip">所有接口统一使用该域名</span>
            </div>
            <div class="start">
              <div class="steps">
                <div class="step">
                  <span class="num">01</span>
                  <div>
                    <h4>获取 APPID 与密钥</h4>
                    <p>登录控制台创建应用，得到 <code>appid</code> 与 <code>secret</code>。</p>
                  </div>
                </div>
                <div class="step">
                  <span class="num">02</span>
                  <div>
                    <h4>换取授权 TOKEN</h4>
                    <p>用 APPID 换 <code>access_token</code>，默认有效期 7200 秒，需自行缓存。</p>
                  </div>
                </div>
                <div class="step">
                  <span class="num">03</span>
                  <div>
                    <h4>调用业务接口</h4>
                    <p>请求头带上 TOKEN，即可调用短信、物流、发票等任意开放接口。</p>
                  </div>
                </div>
                <router-link class="cta-ghost" to="/应用管理/APPID获取.html">查看完整接入流程
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>
                </router-link>
              </div>
              <pre class="code"><div class="c-head"><span class="dots"><i></i><i></i><i></i></span><span>POST /v1/token</span><button type="button" @click="copySnippet">{{ copiedSnip ? '已复制' : '复制' }}</button></div><code ref="codeBody"><span class="c"># 1. 用 APPID 换取授权 TOKEN</span>
<span class="f">curl</span> https://api.crmeb.net/v1/token \
  -H <span class="s">"Content-Type: application/json"</span> \
  -d <span class="s">'{"appid":"YOUR_APPID","secret":"YOUR_SECRET"}'</span>

<span class="c"># 2. 拿到 access_token 后调用业务接口</span>
<span class="f">curl</span> https://api.crmeb.net/v1/sms/send \
  -H <span class="s">"Authorization: Bearer $TOKEN"</span> \
  -d <span class="s">'{"phone":"13800000000","template":"SMS_001"}'</span></code></pre>
            </div>
          </section>

          <section class="block" id="faq">
            <div class="block-head">
              <h2>常见问题</h2>
              <div class="sub">对接过程中最常被问到的几件事</div>
            </div>
            <div class="faq">
              <details class="qa" open>
                <summary>接口返回的数据是加密的，怎么解密？</summary>
                <p>回调与部分敏感接口返回加密字段，使用应用密钥做 AES-128-CBC 解密。详见 <router-link to="/常见问题/回调数据解密.html">回调数据解密</router-link>。</p>
              </details>
              <details class="qa">
                <summary>统一返回结构是什么样的？</summary>
                <p>固定为业务状态码、提示文案与 data。详见 <router-link to="/常见问题/返回说明.html">返回说明</router-link>。</p>
              </details>
              <details class="qa">
                <summary>access_token 过期怎么办？</summary>
                <p>TOKEN 默认 7200 秒有效。建议按 expires_in 提前刷新并缓存。见 <router-link to="/应用管理/获取授权TOKEN.html">获取授权 TOKEN</router-link>。</p>
              </details>
              <details class="qa">
                <summary>常见错误码有哪些？</summary>
                <p>鉴权失败、参数错误、余额不足等，见 <router-link to="/常见问题/常见错误.html">常见错误</router-link>。</p>
              </details>
            </div>
          </section>
        </main>
      </div>
    </div>

    <DocsFooter />
  </div>
</template>

<script>
import DocsHero from './DocsHero.vue'

const nav = require('../data/docsNav')

export default {
  name: 'HomeHero',
  components: { DocsHero },
  data () {
    return {
      services: nav.SERVICES,
      cats: nav.CATS,
      icons: nav.ICON,
      cat: '全部',
      q: '',
      command: 'composer require crmeb/yihaotong',
      copiedCmd: false,
      copiedSnip: false,
      contentEl: null,
      contentBackup: ''
    }
  },
  computed: {
    apiTotal () {
      return this.services.reduce((n, s) => n + s.n, 0)
    },
    listed () {
      const q = this.q.trim().toLowerCase()
      return this.services.filter((s) => {
        if (this.cat !== '全部' && s.cats.indexOf(this.cat) === -1) return false
        if (q && (s.name + s.desc + s.apis.join('')).toLowerCase().indexOf(q) === -1) return false
        return true
      })
    }
  },
  methods: {
    catCount (cat) {
      if (cat === '全部') return this.services.length
      return this.services.filter((s) => s.cats.indexOf(cat) !== -1).length
    },
    cardIcon (key) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${this.icons[key]}</svg>`
    },
    copyText (text, ok) {
      const done = (flag) => {
        this[flag] = true
        setTimeout(() => { this[flag] = false }, 1600)
      }
      const flag = text.indexOf('composer') === 0 ? 'copiedCmd' : 'copiedSnip'
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => done(flag))
        return
      }
      const input = document.createElement('textarea')
      input.value = text
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      done(flag)
    },
    copySnippet () {
      const el = this.$refs.codeBody
      this.copyText(el ? el.innerText.trim() : '', '已复制')
    },
    stretchContent () {
      const content = this.$el.closest('.theme-default-content')
      if (!content) return
      this.contentEl = content
      this.contentBackup = content.getAttribute('style')
      content.style.setProperty('max-width', 'none', 'important')
      content.style.setProperty('width', '100%', 'important')
      content.style.setProperty('margin', '0', 'important')
      content.style.setProperty('padding', '0', 'important')
    },
    onSlash (e) {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault()
        const input = this.$el.querySelector('.hero .search input')
        if (input) input.focus()
      }
    }
  },
  mounted () {
    this.stretchContent()
    document.body.classList.add('yht-home-page')
    document.addEventListener('keydown', this.onSlash)
  },
  beforeDestroy () {
    document.body.classList.remove('yht-home-page')
    document.removeEventListener('keydown', this.onSlash)
    if (this.contentEl) {
      if (this.contentBackup) this.contentEl.setAttribute('style', this.contentBackup)
      else this.contentEl.removeAttribute('style')
    }
  }
}
</script>

<style src="../public/yht-docs-base.css"></style>
<style src="../public/yht-docs-home.css"></style>
