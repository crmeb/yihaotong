<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled }">
    <div class="nav-inner">
      <a class="brand" href="/" aria-label="一号通" @click.prevent="go('/')">
        <img class="brand-logo" src="/statics/web/images/logo.png" alt="一号通 · 提供专业 API 服务">
      </a>
      <nav class="nav-links">
        <a href="/#apps" @click.prevent="go('/#apps')">应用矩阵</a>
        <a href="/#eco" @click.prevent="go('/#eco')">通道与生态</a>
        <a href="/#ability" @click.prevent="go('/#ability')">平台能力</a>
        <a href="/#start" @click.prevent="go('/#start')">接入流程</a>
        <a href="/app/chat/ai-studio" @click.prevent="go('/app/chat/ai-studio')">AI 绘图</a>
        <a href="/models" @click.prevent="go('/models')">模型广场</a>
      </nav>
      <div class="nav-right">
        <a class="ghost-btn is-on" href="/docs" @click.prevent="go('/docs')">接口文档</a>
        <a class="primary-btn" href="/index" @click.prevent="go('/index')">前往控制台</a>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'DocsTopNav',
  data () {
    return { scrolled: false }
  },
  mounted () {
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.onScroll()
  },
  beforeDestroy () {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll () {
      this.scrolled = window.scrollY > 8
    },
    go (url) {
      window.location.href = url
    }
  }
}
</script>
