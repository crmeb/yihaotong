<template>
  <section class="hero">
    <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="hero-inner">
      <h1>一号通，让开发更简单</h1>
      <p>提供专业 API 服务，让企业商城运营更简单</p>
      <div class="search">
        <span class="icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.6-3.6"></path></svg>
        </span>
        <input
          :value="value"
          type="search"
          placeholder="搜索..."
          autocomplete="off"
          @input="$emit('input', $event.target.value)"
        >
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'DocsHero',
  props: {
    value: { type: String, default: '' }
  }
}
</script>
