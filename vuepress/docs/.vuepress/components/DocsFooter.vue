<template>
  <footer class="site-foot">
    <div class="site-foot-inner">
      <div class="foot-top">
        <div class="foot-brand">
          <a class="brand" href="/" aria-label="一号通">
            <img class="brand-logo" src="/statics/web/images/logo.png" alt="一号通">
          </a>
          <p>企业接口业务平台：短信、物流、电商、财税与 AI 能力，<br>统一账号、按需开通、文档齐全。</p>
        </div>
        <div class="foot-cols">
          <div class="foot-col">
            <h4>产品</h4>
            <a href="/app/sms">短信服务</a>
            <a href="/models">AI 大模型</a>
            <a href="/app/expres">物流查询</a>
            <a href="/app/dump">电子面单</a>
          </div>
          <div class="foot-col">
            <h4>能力</h4>
            <a href="/app/copy">商品采集</a>
            <a href="/app/invoice">发票服务</a>
            <a href="/app/signature">电子签</a>
            <a href="/app/barcode">条码查询</a>
          </div>
          <div class="foot-col">
            <h4>开发者</h4>
            <a href="/docs">接口文档</a>
            <a href="/index">控制台</a>
            <span class="foot-plain" title="即将上线">更新日志</span>
            <span class="foot-plain" title="即将上线">服务状态</span>
          </div>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© {{ year }} 一号通 · 企业接口业务平台</span>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'DocsFooter',
  data () {
    return { year: new Date().getFullYear() }
  }
}
</script>
