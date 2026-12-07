const SITE_ORIGIN = 'https://api.crmeb.com'
const BASE_PATH = '/docs'
const SITE_NAME = '一号通接口文档'
const LOGO = SITE_ORIGIN + '/statics/web/images/logo.png'
const DEFAULT_DESCRIPTION = '一号通接口文档：短信、物流、面单、发票、电子签与 AI 大模型 API 接入指南，包含鉴权、请求参数、返回结构与调用示例。'

function normalizePath (pagePath) {
    let p = pagePath || '/'
    if (p === '/index.html') return '/'
    p = p.replace(/\/index\.html$/, '/')
    return p
}

function canonicalUrl (path) {
    // VuePress 的 $page.path 已经是 URL 编码后的路径，不能再 encodeURI，否则会变成 %25E7...
    return SITE_ORIGIN + BASE_PATH + (path === '/' ? '/' : path)
}

module.exports = () => ({
    name: 'yht-docs-seo',
    extendPageData ($page) {
        if ($page.path === '/404.html') {
            $page.frontmatter.meta = [{ name: 'robots', content: 'noindex,follow' }]
            return
        }

        const path = normalizePath($page.path)
        const isHome = path === '/'
        const rawTitle = String($page.frontmatter.title || $page.title || '').trim()
        const title = isHome
            ? SITE_NAME
            : (rawTitle ? `${rawTitle} - ${SITE_NAME}` : SITE_NAME)
        const description = $page.frontmatter.description || (
            isHome
                ? DEFAULT_DESCRIPTION
                : `${rawTitle || '接口文档'} - 一号通接口文档，提供接口鉴权、请求参数、返回结构与调用示例。`
        )
        const url = canonicalUrl(path)

        $page.frontmatter.lang = $page.frontmatter.lang || 'zh-CN'
        $page.frontmatter.metaTitle = $page.frontmatter.metaTitle || title
        $page.frontmatter.description = description
        $page.frontmatter.canonicalUrl = $page.frontmatter.canonicalUrl || url
        $page.frontmatter.meta = [
            { name: 'description', content: description },
            { name: 'robots', content: 'index,follow' },
            { property: 'og:type', content: isHome ? 'website' : 'article' },
            { property: 'og:site_name', content: SITE_NAME },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:url', content: url },
            { property: 'og:image', content: LOGO },
            { name: 'twitter:card', content: 'summary' },
            { name: 'twitter:title', content: title },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: LOGO }
        ]
    }
})
