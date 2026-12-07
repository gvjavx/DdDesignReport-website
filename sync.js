// Brings the website in line with the library. Run it after every library change:
//   node sync.js [path to DdDesignReport]
// It copies the designer, the bundled fonts, the ready-made templates, the template JSON Schema and
// llms.txt (the guide for LLMs, at the site's root), and renders each template
// to previews/<id>.html and previews/<id>.pdf with the real ddreport binary.
// The binary comes from DDREPORT_BIN, or is built from the library with Go.
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { execFileSync } = require('node:child_process')

const lib = path.resolve(process.argv[2] || path.join(__dirname, '..', 'DdDesignReport'))
const site = __dirname

let bin = process.env.DDREPORT_BIN
if (!bin) {
  bin = path.join(os.tmpdir(), 'ddreport-site' + (process.platform === 'win32' ? '.exe' : ''))
  execFileSync('go', ['build', '-o', bin, './cmd/ddreport'], { cwd: lib, stdio: 'inherit' })
}

fs.copyFileSync(path.join(lib, 'designer', 'designer.js'), path.join(site, 'designer.js'))
fs.copyFileSync(path.join(lib, 'logo.svg'), path.join(site, 'logo.svg'))
fs.copyFileSync(path.join(lib, 'designer', 'template.schema.json'), path.join(site, 'template.schema.json'))
fs.copyFileSync(path.join(lib, 'llms.txt'), path.join(site, 'llms.txt'))
fs.rmSync(path.join(site, 'templates'), { recursive: true, force: true })
fs.rmSync(path.join(site, 'previews'), { recursive: true, force: true })
fs.rmSync(path.join(site, 'fonts'), { recursive: true, force: true })
fs.cpSync(path.join(lib, 'fonts'), path.join(site, 'fonts'), { recursive: true }) // the demo designer draws the bundled fonts
fs.cpSync(path.join(lib, 'designer', 'templates'), path.join(site, 'templates'), { recursive: true })
fs.mkdirSync(path.join(site, 'previews'))

const index = JSON.parse(fs.readFileSync(path.join(site, 'templates', 'index.json'), 'utf8'))
for (const entry of index) {
  const { template, data } = JSON.parse(fs.readFileSync(path.join(site, 'templates', entry.id + '.json'), 'utf8'))
  // a receipt also for receipt printers, and as the text they print
  for (const format of ['html', 'pdf', 'xlsx', ...template.page.width <= 260 ? ['escpos', 'txt'] : []]) {
    const out = execFileSync(bin, ['-format', format], { input: JSON.stringify({ template, data }), maxBuffer: Infinity })
    fs.writeFileSync(path.join(site, 'previews', `${entry.id}.${format}`), out)
  }
  // the page needs the paper size to scale the preview
  entry.width = template.page.width
  entry.height = template.page.height
}
fs.writeFileSync(path.join(site, 'previews', 'index.json'), JSON.stringify(index, null, 2) + '\n')

// a page of its own for every template, for people searching for "contoh kwitansi" and the like,
// and a sitemap of them for search engines
const pages = require('./pages.js')
fs.rmSync(path.join(site, 'contoh'), { recursive: true, force: true })
fs.mkdirSync(path.join(site, 'contoh'))
for (const entry of index) fs.writeFileSync(path.join(site, 'contoh', entry.id + '.html'), pages.page(entry, index))
fs.writeFileSync(path.join(site, 'sitemap.xml'), pages.sitemap(index))
// the integration guide, from the library's INTEGRASI.md
fs.writeFileSync(path.join(site, 'integrasi.html'), pages.guide(fs.readFileSync(path.join(lib, 'INTEGRASI.md'), 'utf8')))
// the waiting list of the hosted render API
fs.writeFileSync(path.join(site, 'cloud.html'), pages.cloud())
// the JasperReports migration guide
fs.writeFileSync(path.join(site, 'migrasi-jasper.html'), pages.jasper())
// the articles, from artikel/*.md
for (const a of pages.articles) fs.writeFileSync(path.join(site, a.file), pages.article(fs.readFileSync(path.join(site, 'artikel', a.file.replace(/html$/, 'md')), 'utf8'), a))

// the small examples in the docs (examples/, written for this site): each is shown above its own JSON
fs.mkdirSync(path.join(site, 'previews', 'examples'))
const examples = fs.readdirSync(path.join(site, 'examples')).filter(f => f.endsWith('.json'))
for (const f of examples) {
  const out = execFileSync(bin, ['-format', 'html'], { input: fs.readFileSync(path.join(site, 'examples', f)), maxBuffer: Infinity })
  fs.writeFileSync(path.join(site, 'previews', 'examples', f.replace(/\.json$/, '.html')), out)
}
console.log(`synced designer.js, the schema, llms.txt, fonts, ${index.length} templates (each with its page) and ${examples.length} examples from ${lib}`)
