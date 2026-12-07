const fs = require('fs')
const path = require('path')

const DIST = process.env.DOCS_DIST
    ? path.resolve(process.env.DOCS_DIST)
    : path.resolve(__dirname, '../docs/.vuepress/dist')
const ORIGIN = 'https://api.crmeb.com'
const BASE = '/docs'

function walk (dir) {
    const result = []
    for (const name of fs.readdirSync(dir)) {
        const file = path.join(dir, name)
        const stat = fs.statSync(file)
        if (stat.isDirectory()) {
            result.push(...walk(file))
        } else if (file.endsWith('.html')) {
            result.push(file)
        }
    }
    return result
}

if (!fs.existsSync(DIST)) {
    console.error('[sitemap] dist not found:', DIST)
    process.exit(1)
}

const entries = []
for (const file of walk(DIST)) {
    let rel = path.relative(DIST, file).split(path.sep).join('/')
    if (rel === '404.html') continue
    if (rel === 'index.html') {
        rel = ''
    } else if (rel.endsWith('/index.html')) {
        rel = rel.slice(0, -'index.html'.length)
    }
    const loc = (ORIGIN + BASE + '/' + encodeURI(rel)).replace(/&/g, '&amp;')
    const stat = fs.statSync(file)
    const lastmod = new Date(stat.mtimeMs).toISOString()
    const isApi = rel.indexOf('/API/') !== -1
    const priority = rel === '' ? '1.0' : (isApi ? '0.7' : '0.8')
    const changefreq = isApi ? 'weekly' : 'monthly'
    entries.push(
        '  <url>' +
        '<loc>' + loc + '</loc>' +
        '<lastmod>' + lastmod + '</lastmod>' +
        '<changefreq>' + changefreq + '</changefreq>' +
        '<priority>' + priority + '</priority>' +
        '</url>'
    )
}

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') + '\n' +
    '</urlset>\n'

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml, 'utf8')
console.log('[sitemap] generated ' + entries.length + ' urls')
