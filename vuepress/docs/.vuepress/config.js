const SEO_DESCRIPTION = '一号通接口文档：短信、物流、面单、发票、电子签与 AI 大模型 API 接入指南，包含鉴权、请求参数、返回结构与调用示例。'

module.exports = {
    title: '一号通接口文档',
    base: '/docs/',
    description: SEO_DESCRIPTION,
    head: [
        ['meta', {name: 'keywords', content: '一号通,接口文档,API文档,短信API,物流查询API,电子面单API,发票API,电子签API,AI大模型API,OpenAI兼容,DeepSeek,GLM'}],
        ['meta', {name: 'author', content: '一号通'}],
        ['meta', {name: 'robots', content: 'index,follow'}],
        ['meta', {name: 'theme-color', content: '#2f6bff'}],
        ['meta', {name: 'format-detection', content: 'telephone=no'}],
        ['link', {rel: 'icon', type: 'image/png', href: 'https://api.crmeb.com/statics/web/images/logo.png'}],
        ['link', {rel: 'apple-touch-icon', href: 'https://api.crmeb.com/statics/web/images/logo.png'}],
        ['meta', {property: 'og:site_name', content: '一号通接口文档'}],
        ['meta', {property: 'og:locale', content: 'zh_CN'}],
        ['meta', {property: 'og:type', content: 'website'}],
        ['meta', {property: 'og:image', content: 'https://api.crmeb.com/statics/web/images/logo.png'}],
        ['meta', {name: 'twitter:card', content: 'summary'}],
        ['meta', {name: 'twitter:image', content: 'https://api.crmeb.com/statics/web/images/logo.png'}],
        ['script', {type: 'application/ld+json'}, JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: '一号通接口文档',
            url: 'https://api.crmeb.com/docs/',
            description: SEO_DESCRIPTION,
            inLanguage: 'zh-CN',
            publisher: {
                '@type': 'Organization',
                name: '一号通',
                url: 'https://api.crmeb.com/',
                logo: {
                    '@type': 'ImageObject',
                    url: 'https://api.crmeb.com/statics/web/images/logo.png'
                }
            }
        })]
    ],
    plugins: [
        require('./seo')
    ],
    themeConfig: {
        logo: 'https://api.crmeb.com/statics/web/images/logo.png',
        smoothScroll: true,
        lastUpdated: '更新时间',
        repo: 'https://github.com/crmeb/yihaotong',
        editLinkText: '帮助我们改善此页面！',
        docsBranch: 'docs',
        editLinks: true,
        docsDir: 'vuepress/docs',
        sidebar: [
            {
                title: '快速入门',
                collapsable: false,
                children: [
                    '/快速入门/',
                    '/快速入门/API概况',
                    '/应用管理/APPID获取',
                    '/应用管理/获取授权TOKEN',
                ],
            },
            {
                title: '开放接口',
                path: '开放接口',
            },
            {
                title: '电子签',
                collapsable: false,
                children: [
                    '/电子签/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/电子签/API/上传文件',
                            '/电子签/API/获取转换任务',
                            '/电子签/API/创建电子签订单',
                            '/电子签/API/创建签署流程',
                            '/电子签/API/审核电子合同',
                            '/电子签/API/取消签署流程',
                            '/电子签/API/添加操作员',
                            '/电子签/API/删除操作员',
                            '/电子签/API/获取操作员角色列表',
                            '/电子签/API/获取操作员列表',
                            '/电子签/API/获取文件下载地址',
                            '/电子签/API/获取签署链接',
                            '/电子签/API/获取订单信息',
                            '/电子签/API/消息推送',
                        ],
                    }
                ],
            },
            {
                title: 'AI模型',
                collapsable: false,
                children: [
                    '/AI模型/使用说明',
                    '/AI模型/AI接口配置',
                    {
                        title: 'AI',
                        collapsable: false,
                        children: [
                            '/AI模型/API/开通AI会话服务',
                            '/AI模型/API/模型对话',
                            '/AI模型/API/创建或获取API Key',
                            '/AI模型/API/通用对话',
                            '/AI模型/API/DeepSeek对话',
                            '/AI模型/API/自然语言转SQL',
                            '/AI模型/API/向量转换',
                            '/AI模型/API/生成商品信息',
                            '/AI模型/API/生成商品图片'
                        ],
                    }
                ],
            },
            {
                title: '短信服务',
                collapsable: false,
                children: [
                    '/短信服务/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/短信服务/API/发送短信',
                            '/短信服务/API/批量发送短信',
                            '/短信服务/API/获取短信模板',
                            '/短信服务/API/获取短信账号信息',
                            '/短信服务/API/模板申请记录',
                            '/短信服务/API/发送记录',
                        ],
                    }
                ],
            },
            {
                title: '面单打印',
                collapsable: false,
                children: [
                    '/面单打印/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/面单打印/API/打印电子面单',
                            '/面单打印/API/电子面单复打',
                            '/面单打印/API/获取物流列表',
                            '/面单打印/API/获取面单模板列表',
                            '/面单打印/API/电子面单打印记录',
                        ],
                    }
                ],
            },
            {
                title: '物流查询',
                collapsable: false,
                children: [
                    '/物流查询/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/物流查询/API/查询物流',
                            '/物流查询/API/查询记录'
                        ],
                    }
                ],
            },
            {
                title: '条形码服务',
                collapsable: false,
                children: [
                    '/条形码服务/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/条形码服务/API/条码查询',
                            '/条形码服务/API/查询记录',
                            '/条形码服务/API/服务信息'
                        ],
                    }
                ],
            },
            {
                title: '商品采集',
                collapsable: false,
                children: [
                    '/商品采集/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/商品采集/API/商品采集',
                            '/商品采集/API/采集记录'
                        ],
                    }
                ],
            },
            {
                title: '发票开具',
                collapsable: false,
                children: [
                    '/发票开具/使用说明',
                    '/发票开具/开票操作说明',
                    '/发票开具/附件-参数说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/发票开具/API/获取发票开具iframe地址',
                            '/发票开具/API/获取商品类目',
                            '/发票开具/API/获取用户常用类目',
                            '/发票开具/API/发票登录',
                            '/发票开具/API/人脸识别',
                            '/发票开具/API/人脸识别状态',
                            '/发票开具/API/发票开具',
                            '/发票开具/API/查看发票详情',
                            '/发票开具/API/下载发票',
                            '/发票开具/API/PDF邮箱推送',
                            '/发票开具/API/申请红字发票',
                            '/发票开具/API/开具负数发票',
                            '/发票开具/API/开票成功回调',
                        ],
                    }
                ],
            },
            {
                title: '商家寄件',
                collapsable: false,
                children: [
                    '/商家寄件/使用说明',
                    {
                        title: 'API',
                        collapsable: false,
                        children: [
                            '/商家寄件/API/创建商家寄件订单',
                            '/商家寄件/API/查询价格',
                            '/商家寄件/API/取消寄件',
                            '/商家寄件/API/寄件订单列表',
                            '/商家寄件/API/获取商家寄件快递公司',
                            '/商家寄件/API/订单回调',
                        ],
                    }
                ],
            },
            {
                title: '常见问题',
                collapsable: false,
                children: [
                    '/常见问题/返回说明',
                    '/常见问题/常见错误',
                    '/常见问题/回调数据解密',
                ],
            },
        ],
        navbar: false,
    },
}
