<template>
  <div>
    <ParentLayout v-if="isHome" />
    <div
      v-else
      class="theme-container yht-detail-root no-sidebar no-navbar"
    >
      <DocsDetail />
    </div>
  </div>
</template>

<script>
import ParentLayout from '@vuepress/theme-default/layouts/Layout.vue'
import DocsDetail from '../../components/DocsDetail.vue'

export default {
  name: 'Layout',
  components: { ParentLayout, DocsDetail },
  computed: {
    isHome () {
      const p = this.$page.path || this.$route.path
      return p === '/' || p === '/index.html'
    }
  }
}
</script>
