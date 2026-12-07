// The page of one ready-made template, written by sync.js to contoh/<id>.html:
// the printed result, downloads in PDF and Excel, and how to use it in an application.
const site = 'https://gvjavx.github.io/DdDesignReport-website/'

// names and descriptions come from template pull requests: never trusted as HTML
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// the look of every generated page
const css = `  :root { --bg: #fff; --soft: #f5f7fb; --text: #162033; --muted: #5b667a; --line: #e3e8f0; --accent: #2457d6; --accent-text: #fff; --code-bg: #0f172a; --code-text: #e2e8f0; color-scheme: light }
  @media (prefers-color-scheme: dark) { :root { --bg: #0c111b; --soft: #121a28; --text: #e6ebf4; --muted: #9aa6ba; --line: #263247; --accent: #7aa2ff; --accent-text: #0c111b; --code-bg: #070b13; --code-text: #dbe4f3; color-scheme: dark } }
  * { box-sizing: border-box }
  body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif }
  .wrap { max-width: 980px; margin: 0 auto; padding: 0 16px }
  header { border-bottom: 1px solid var(--line); padding: 12px 0 }
  header a { color: var(--text); font-weight: 700; text-decoration: none; display: inline-flex; gap: 8px; align-items: center }
  h1 { font-size: clamp(26px, 5vw, 38px); line-height: 1.2; margin: 32px 0 8px }
  .lead { color: var(--muted); font-size: 18px; margin: 0 0 18px; max-width: 70ch }
  .by { color: var(--muted); font-size: 14px; margin: -10px 0 16px }
  .cta { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px }
  .btn { display: inline-flex; padding: 10px 18px; border-radius: 10px; font-weight: 700; text-decoration: none; border: 1px solid var(--line); background: var(--soft); color: var(--text) }
  .btn.primary { background: var(--accent); border-color: var(--accent); color: var(--accent-text) }
  .sheet { background: var(--soft); border: 1px solid var(--line); border-radius: 14px; padding: 12px }
  iframe { width: 100%; height: min(80vh, 900px); max-height: min(80vh, 900px); border: 0; border-radius: 8px; background: #fff }
  h2 { margin: 40px 0 8px; font-size: 24px }
  pre { background: var(--code-bg); color: var(--code-text); padding: 14px 16px; border-radius: 10px; overflow-x: auto; font-size: 14px }
  ol li { margin-bottom: 6px }
  .others { columns: 2 180px; padding-left: 18px }
  a { color: var(--accent) }
  footer { border-top: 1px solid var(--line); margin-top: 48px; padding: 20px 0; color: var(--muted); font-size: 14px }
`

exports.page = (t, all) => {
  const name = esc(t.name), desc = esc(t.description), id = esc(t.id)
  const by = t.author ? `<p class="by">Template oleh ${t.url && /^https:\/\//.test(t.url) ? `<a href="${esc(t.url)}" rel="noopener">${esc(t.author)}</a>` : esc(t.author)}</p>` : ''
  const others = all.filter(o => o.id !== t.id).map(o => `<li><a href="${esc(o.id)}.html">${esc(o.name)}</a></li>`).join('')
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Contoh ${name}: template gratis PDF dan Excel · DdDesignReport</title>
<meta name="description" content="${desc} Unduh contohnya dalam PDF atau Excel, ubah di designer gratis di browser, lalu cetak dari aplikasi Anda.">
<link rel="canonical" href="${site}contoh/${id}.html">
<link rel="icon" type="image/svg+xml" href="../logo.svg">
<style>
${css}</style>
</head>
<body>
<header><div class="wrap"><a href="../"><img src="../logo.svg" alt="" width="26" height="26">DdDesignReport</a></div></header>
<main class="wrap">
  <h1>Contoh ${name}</h1>
  <p class="lead">${desc}</p>
  ${by}
  <div class="cta">
    <a class="btn primary" href="../?t=${id}#coba">Ubah di designer</a>
    <a class="btn" href="../previews/${id}.pdf" download>Unduh PDF</a>
    <a class="btn" href="../previews/${id}.xlsx" download>Unduh Excel</a>
    <a class="btn" href="../templates/${id}.json" download>Template JSON</a>
    ${t.width <= 260 ? `<a class="btn" href="../previews/${id}.escpos" download>Printer struk (ESC/POS)</a><a class="btn" href="../previews/${id}.txt">Teks</a>` : ''}
  </div>
  <div class="sheet"><iframe id="sheet" src="../previews/${id}.html" title="Hasil cetak ${name}"></iframe></div>
  <script>
    // the printed pages are as wide as the paper: shrink them to fit a phone
    const sheet = document.getElementById('sheet')
    const fit = () => {
      try {
        const d = sheet.contentDocument?.documentElement
        if (!d) return
        const z = Math.min(1, sheet.clientWidth / d.scrollWidth)
        if ('zoom' in d.style) {
          d.style.zoom = z
        } else {
          d.style.transform = 'scale(' + z + ')'
          d.style.transformOrigin = 'top left'
          d.style.width = (100 / z) + '%'
        }
        sheet.style.height = (d.scrollHeight * z) + 'px'
      } catch (_) {}
    }
    sheet.onload = fit
    addEventListener('resize', fit)
  </script>
  <p class="by" style="margin-top:8px">Pratinjau di atas adalah hasil cetak asli DdDesignReport dengan data contoh, bukan gambar.</p>

  <h2>Pakai di aplikasi Anda</h2>
  <ol>
    <li>Unduh <a href="../templates/${id}.json" download>${id}.json</a>. Isinya <code>template</code> dan <code>data</code> contohnya.</li>
    <li>Ubah tata letaknya di <a href="../?t=${id}#coba">designer</a>, atau pasang designer-nya di aplikasi Anda agar klien bisa mengubahnya sendiri.</li>
    <li>Cetak dari backend dengan data Anda sendiri: Go, Java, Kotlin, Node.js, atau PHP, Python, dan .NET lewat HTTP.</li>
  </ol>
<pre><code>ddreport -format pdf &lt; ${id}.json &gt; ${id}.pdf     # atau xlsx, xls, html, csv</code></pre>
  <p>Langkah lengkapnya ada di <a href="../#mulai">Mulai dalam 5 menit</a>. Butuh disesuaikan dengan format perusahaan Anda, atau dipasangkan sekalian? Lihat <a href="../#jasa">jasa</a>.</p>

  <h2>Template lain</h2>
  <ul class="others">${others}</ul>
</main>
<footer><div class="wrap">DdDesignReport, library reporting berlisensi MIT. <a href="https://github.com/gvjavx/DdDesignReport">GitHub</a></div></footer>
</body>
</html>
`
}

// The integration guide, integrasi.html, from the library's INTEGRASI.md. The Markdown is only what
// that file uses: headings, paragraphs, lists, tables, code blocks, `code`, **bold** and [links](...).
const repo = 'https://github.com/gvjavx/DdDesignReport/blob/main/'
const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-') // as GitHub makes them
const inline = s => s.replace(/`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*|[^`[*]+|./g, (m, code, text, url, bold) =>
  code !== undefined ? `<code>${esc(code)}</code>`
    : text !== undefined ? `<a href="${esc(/^(https?:|#)/.test(url) ? url : repo + url)}">${inline(text)}</a>`
      : bold !== undefined ? `<b>${inline(bold)}</b>` : esc(m))

function markdown(md) {
  const out = [], lines = md.replace(/\r/g, '').split('\n')
  for (let i = 0; i < lines.length;) {
    const l = lines[i]
    if (l.startsWith('```')) {
      const code = []
      while (++i < lines.length && !lines[i].startsWith('```')) code.push(lines[i])
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`)
      i++
    } else if (/^#{1,3} /.test(l)) {
      const n = l.indexOf(' '), text = inline(l.slice(n + 1))
      out.push(n === 1 ? `<h1>${text}</h1>` : `<h${n} id="${slug(text)}">${text}</h${n}>`)
      i++
    } else if (l.startsWith('|')) {
      const rows = []
      for (; i < lines.length && lines[i].startsWith('|'); i++) rows.push(lines[i].slice(1, -1).split(' | ').map(c => inline(c.trim())))
      out.push(`<div class="table"><table><thead><tr>${rows[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>` +
        rows.slice(2).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>')
    } else if (/^(-|\d+\.) /.test(l)) {
      const tag = l[0] === '-' ? 'ul' : 'ol', items = []
      for (; i < lines.length && /^(-|\d+\.) /.test(lines[i]); i++) items.push(`<li>${inline(lines[i].replace(/^(-|\d+\.) /, ''))}</li>`)
      out.push(`<${tag}>${items.join('')}</${tag}>`)
    } else if (l.trim()) {
      const para = []
      for (; i < lines.length && lines[i].trim() && !/^(```|#|\||- |\d+\. )/.test(lines[i]); i++) para.push(lines[i])
      out.push(`<p>${inline(para.join(' '))}</p>`)
    } else i++
  }
  return out.join('\n')
}

// a page made from a Markdown file: the integration guide, and articles
const mdPage = (md, file, title, description) => `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · DdDesignReport</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site}${file}">
<link rel="icon" type="image/svg+xml" href="logo.svg">
<style>
${css}  h3 { margin: 28px 0 6px; font-size: 19px }
  :not(pre) > code { background: var(--soft); border: 1px solid var(--line); border-radius: 5px; padding: 0 4px; font-size: .9em; overflow-wrap: anywhere }
  .table { overflow-x: auto }
  table { border-collapse: collapse; width: 100%; font-size: 15px }
  th, td { text-align: left; vertical-align: top; padding: 8px 10px; border-bottom: 1px solid var(--line) }
  th { background: var(--soft) }
</style>
</head>
<body>
<header><div class="wrap"><a href="./"><img src="logo.svg" alt="" width="26" height="26">DdDesignReport</a></div></header>
<main class="wrap">
${markdown(md)}
</main>
<footer><div class="wrap">DdDesignReport, library reporting berlisensi MIT. <a href="https://github.com/gvjavx/DdDesignReport">GitHub</a></div></footer>
</body>
</html>
`

exports.guide = md => mdPage(md, "integrasi.html", "Integrasi dalam 10 menit", "Pasang designer laporan di aplikasi Anda: template per pelanggan, bentuk data, render PDF dan Excel dari Node.js atau Laravel, cetak struk ESC/POS, dan masalah yang sering muncul.")

// articles: artikel/<name>.md becomes <name>.html; the first heading is the title
exports.articles = [
  { file: "kuitansi-terbilang-laravel.html", description: "Cetak kuitansi PDF A5 dengan terbilang dari Laravel lewat HTTP, tanpa paket PHP tambahan, dan ubah tata letaknya di designer." },
]
exports.article = (md, a) => mdPage(md, a.file, md.match(/^# (.+)$/m)[1], a.description)

// The waiting list of the hosted render API, cloud.html. The site is static: the list is the WhatsApp chat.
const daftar = 'https://wa.me/6289679066300?text=' + encodeURIComponent(`Halo, saya mau masuk daftar tunggu DdDesignReport Cloud.
Aplikasi:
Bahasa/framework:
Hosting:
Perkiraan dokumen per bulan:`)

exports.cloud = () => `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Daftar tunggu Cloud · DdDesignReport</title>
<meta name="description" content="Rencana render API DdDesignReport untuk aplikasi di shared hosting: kirim template dan data lewat HTTP, terima PDF atau Excel. Belum tersedia; daftar tunggu dibuka.">
<link rel="canonical" href="${site}cloud.html">
<link rel="icon" type="image/svg+xml" href="logo.svg">
<style>
${css}  .table { overflow-x: auto }
  table { border-collapse: collapse; width: 100%; max-width: 560px }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--line) }
  th { background: var(--soft) }
  .cta + .by { margin-top: 0 }
</style>
</head>
<body>
<header><div class="wrap"><a href="./"><img src="logo.svg" alt="" width="26" height="26">DdDesignReport</a></div></header>
<main class="wrap">
  <h1>Cetak PDF dari shared hosting, tanpa memasang apa pun</h1>
  <p class="lead">Aplikasi Anda mengirim template dan data lewat HTTP, lalu menerima PDF, Excel, atau struk. Layanan ini <b>belum tersedia</b> dan akan dibangun bila peminatnya cukup.</p>
  <div class="cta"><a class="btn primary" href="${esc(daftar)}" target="_blank" rel="noopener">Daftar lewat WhatsApp</a></div>
  <p class="by">WhatsApp terbuka dengan empat isian singkat. Mendaftar gratis dan tidak mengikat. Jawaban Anda hanya dipakai untuk merencanakan layanan ini dan mengabari Anda.</p>

  <h2>Rencana harga</h2>
  <div class="table"><table>
    <thead><tr><th>Render per bulan</th><th>Harga per bulan</th></tr></thead>
    <tbody>
      <tr><td>sampai 100</td><td>gratis</td></tr>
      <tr><td>sampai 3.000</td><td>Rp 49.000</td></tr>
      <tr><td>sampai 30.000</td><td>Rp 199.000</td></tr>
    </tbody>
  </table></div>
  <p>Harga bisa berubah sebelum layanan dibuka.</p>

  <h2>Untuk siapa</h2>
  <p>Aplikasi yang hosting-nya tidak mengizinkan binary atau Docker, misalnya PHP di shared hosting yang mematikan <code>proc_open</code>. Punya VPS? Anda tidak perlu menunggu: <a href="./#backend">jalankan server ddreport sendiri</a>, gratis dan berlisensi MIT.</p>
  <p>Permintaannya direncanakan sama dengan server itu (<code>POST /render?format=pdf</code> dengan token), jadi template yang Anda buat sekarang tetap terpakai.</p>
</main>
<footer><div class="wrap">DdDesignReport, library reporting berlisensi MIT. <a href="https://github.com/gvjavx/DdDesignReport">GitHub</a></div></footer>
</body>
</html>
`

// The JasperReports (.jrxml) migration guide, migrasi-jasper.html.
exports.jasper = () => `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Migrasi dari JasperReports · DdDesignReport</title>
<meta name="description" content="Pindahkan laporan JasperReports (.jrxml) ke template JSON DdDesignReport: bagian yang ikut, bagian yang dilewati atau perlu disesuaikan, cara impor lewat CLI, Go, dan HTTP, serta pemeriksaan hasil cetak.">
<link rel="canonical" href="${site}migrasi-jasper.html">
<link rel="icon" type="image/svg+xml" href="logo.svg">
<style>
${css}  h3 { margin: 28px 0 6px; font-size: 19px }
  :not(pre) > code { background: var(--soft); border: 1px solid var(--line); border-radius: 5px; padding: 0 4px; font-size: .9em; overflow-wrap: anywhere }
  .table { overflow-x: auto }
  table { border-collapse: collapse; width: 100%; font-size: 15px }
  th, td { text-align: left; vertical-align: top; padding: 8px 10px; border-bottom: 1px solid var(--line) }
  th { background: var(--soft) }
  ul li { margin-bottom: 6px }
</style>
</head>
<body>
<header><div class="wrap"><a href="./"><img src="logo.svg" alt="" width="26" height="26">DdDesignReport</a></div></header>
<main class="wrap">
  <h1>Migrasi dari JasperReports</h1>
  <p class="lead">File <code>.jrxml</code> dapat dibaca menjadi template JSON DdDesignReport. Bagian yang tidak punya padanan dicatat saat impor agar bisa diperiksa dan disesuaikan di designer.</p>

  <h2>Cara mengimpor</h2>
  <h3>CLI</h3>
  <p>Binary <code>ddreport</code> membaca <code>.jrxml</code> dari stdin, menulis template JSON ke stdout, dan mencetak setiap catatan (<code>note: ...</code>) ke stderr.</p>
<pre><code>ddreport -from-jrxml &lt; report.jrxml &gt; template.json</code></pre>

  <h3>Go</h3>
  <p>Fungsi <code>ddreport.FromJRXML</code> mengembalikan JSON template, daftar catatan (<code>notes</code>), dan error bila XML tidak valid atau elemen akarnya bukan <code>&lt;jasperReport&gt;</code>.</p>
<pre><code>template, notes, err := ddreport.FromJRXML(jrxmlBytes)</code></pre>

  <h3>HTTP</h3>
  <p>Saat menjalankan <code>ddreport -serve</code>, endpoint <code>POST /import/jrxml</code> menerima isi file <code>.jrxml</code> mentah di body (batas ukuran 32 MB) dan menjawab JSON <code>{"template": ..., "notes": [...]}</code> (atau status 400 jika gagal). Bila <code>DDREPORT_TOKEN</code> diisi, kirim header <code>Authorization: Bearer &lt;token&gt;</code>; tanpa token, server hanya melayani <code>localhost</code> dan alamat IP tanpa header <code>Origin</code> situs lain.</p>
<pre><code>curl -X POST "http://127.0.0.1:8080/import/jrxml" --data-binary @report.jrxml
# dengan DDREPORT_TOKEN:
curl -X POST "http://127.0.0.1:8080/import/jrxml" -H "Authorization: Bearer rahasia-panjang" --data-binary @report.jrxml</code></pre>

  <h3>Designer standalone</h3>
  <p>Pada designer yang dijalankan lewat <code>ddreport -serve</code>, tombol <b>Open…</b> menerima file <code>.jrxml</code>, mengirimkannya ke <code>POST /import/jrxml</code>, memuat template ke kanvas, dan menampilkan isi <code>notes</code> di bilah pesan bila ada bagian yang tidak ikut.</p>

  <h2>Bagian <code>.jrxml</code> yang ikut</h2>
  <div class="table"><table>
    <thead><tr><th>Bagian di <code>.jrxml</code></th><th>Hasil di template DdDesignReport</th></tr></thead>
    <tbody>
      <tr><td>Format</td><td>Format JasperReports 6 (<code>&lt;staticText&gt;</code>, <code>&lt;reportElement&gt;</code>) dan format JasperReports 7 yang ditulis Jaspersoft Studio 7 (<code>&lt;element kind="..."&gt;</code>) sama-sama dibaca. Nama di tabel ini memakai format 6; padanannya di format 7 ikut, misalnya <code>bold</code> untuk <code>isBold</code>, <code>hTextAlign</code> untuk <code>textAlignment</code>, dan <code>&lt;expression&gt;</code> untuk <code>&lt;textFieldExpression&gt;</code>.</td></tr>
      <tr><td>Halaman &amp; margin</td><td><code>pageWidth</code>, <code>pageHeight</code>, <code>topMargin</code>, <code>rightMargin</code>, <code>bottomMargin</code>, <code>leftMargin</code> menjadi <code>page</code> (default 595 × 842 bila <code>pageWidth</code> 0); <code>dataKey</code> diset ke <code>"rows"</code>.</td></tr>
      <tr><td>Band</td><td><code>pageHeader</code> → <code>header</code>; <code>title</code> → <code>header</code> dengan <code>"pages": "first"</code> bila tidak ada <code>pageHeader</code>, atau ditumpuk di atas <code>header</code> dengan <code>showIf: "page = 1"</code> bila <code>pageHeader</code> ada; <code>columnHeader</code> → <code>columnHeader</code>; semua <code>&lt;band&gt;</code> di <code>detail</code> digabung berurutan ke <code>detail</code>; <code>pageFooter</code> → <code>footer</code>; <code>lastPageFooter</code> → <code>footer</code> dengan <code>"pages": "last"</code> bila tidak ada <code>pageFooter</code>; <code>summary</code> → <code>summary</code> (<code>isSummaryNewPage="true"</code> menjadi <code>"newPage": true</code>).</td></tr>
      <tr><td>Grup &amp; urutan</td><td><code>&lt;group&gt;</code> pada satu <code>$F{...}</code> atau <code>$P{...}</code> sampai 6 tingkat → <code>groupBy</code> beserta <code>groupHeader</code>/<code>groupFooter</code> (sampai <code>groupHeader6</code>/<code>groupFooter6</code>); <code>isStartNewPage="true"</code> pada grup pertama menjadi <code>groupPageBreak: true</code>. <code>&lt;sortField&gt;</code> → <code>sortBy</code> (awalan <code>-</code> untuk <code>Descending</code>).</td></tr>
      <tr><td>Field &amp; parameter</td><td><code>&lt;field&gt;</code> memakai <code>&lt;fieldDescription&gt;</code> (selama tidak memuat <code>$</code>, <code>[</code>, <code>]</code>, <code>(</code>, <code>)</code>) atau atribut <code>name</code>; <code>&lt;parameter&gt;</code> memakai <code>&lt;parameterDescription&gt;</code> bila berbentuk path (huruf, angka, <code>_</code>, <code>.</code>).</td></tr>
      <tr><td>Teks (<code>staticText</code>, <code>textField</code>)</td><td>Menjadi elemen <code>text</code> dengan posisi, ukuran, <code>forecolor</code>, <code>backcolor</code> (saat <code>mode="Opaque"</code>), garis <code>&lt;box&gt;</code> paling tebal, perataan mendatar/tegak, <code>fontName</code>, <code>size</code>, <code>isBold</code>, <code>isItalic</code>, <code>isUnderline</code>, <code>markup="styled"</code> (<code>&lt;style&gt;</code> bold/italic/underline menjadi <code>&lt;b&gt;</code>, <code>&lt;i&gt;</code>, <code>&lt;u&gt;</code>), dan <code>textAdjust="StretchHeight"</code> atau <code>isStretchWithOverflow="true"</code> menjadi <code>grow: true</code>. <code>SansSerif</code>/<code>Arial</code>/<code>Helvetica</code>/<code>DejaVu Sans</code> memakai font default; <code>Serif</code>/<code>Times New Roman</code>/<code>DejaVu Serif</code> → <code>Times</code>; <code>Monospaced</code>/<code>Courier New</code>/<code>DejaVu Sans Mono</code> → <code>Courier</code>; nama font lain dipertahankan.</td></tr>
      <tr><td>Style</td><td>Yang tidak ditulis elemen sendiri diambil dari <code>&lt;style&gt;</code>-nya (<code>style="..."</code>), lalu dari style induknya, atau dari style bawaan (<code>isDefault="true"</code>) bila elemen tidak menyebut style: <code>fontName</code>, <code>fontSize</code>, <code>isBold</code>, <code>isItalic</code>, <code>isUnderline</code>, <code>forecolor</code>, <code>backcolor</code> dengan <code>mode</code>, <code>hTextAlign</code>/<code>vTextAlign</code> (atau <code>hAlign</code>/<code>vAlign</code>), garis <code>&lt;box&gt;</code> dan <code>&lt;pen&gt;</code>, serta <code>pattern</code>.</td></tr>
      <tr><td>Ekspresi &amp; <code>pattern</code></td><td>Gabungan string literal (<code>+</code>), <code>$F{...}</code>, <code>$P{...}</code>, <code>$V{PAGE_NUMBER}</code> (<code>pages</code> saat <code>evaluationTime="Report"</code>, selainnya <code>page</code>), <code>$V{CURRENT_PAGE}</code>, <code>$V{MASTER_CURRENT_PAGE}</code>, <code>$V{MASTER_TOTAL_PAGES}</code>, <code>$V{REPORT_COUNT}</code> atau variabel <code>*_COUNT</code> (<code>index</code>), <code>new java.util.Date()</code> (<code>now</code>), variabel <code>Sum</code>/<code>Average</code>/<code>Lowest</code>/<code>Highest</code>/<code>Count</code> (<code>sum</code>/<code>avg</code>/<code>min</code>/<code>max</code>/<code>count()</code>), aritmetika (<code>+ - * /</code>), perbandingan (<code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>), logika (<code>&amp;&amp;</code>, <code>||</code>, <code>!</code>), dan <code>kondisi ? a : b</code> (<code>if(...)</code>). <code>pattern</code> berisi <code>#</code> atau <code>0</code> menjadi jumlah desimal <code>:N</code>; <code>pattern</code> lain menjadi format tanggal <code>:pola</code>.</td></tr>
      <tr><td><code>printWhenExpression</code></td><td>Menjadi <code>showIf</code> bila berupa kondisi sederhana atas field/parameter (boleh dibungkus <code>new Boolean(...)</code> atau <code>Boolean.valueOf(...)</code>, tanpa <code>$V{...}</code>, <code>!</code>, <code>?</code>, <code>{</code>, <code>}</code>, <code>;</code>, atau <code>.equals</code>).</td></tr>
      <tr><td>Bentuk &amp; frame</td><td><code>rectangle</code> → <code>rect</code>; <code>line</code> → <code>line</code> (termasuk garis miring, <code>direction="BottomUp"</code> menjadi <code>slope: "up"</code>); isi <code>frame</code> diekstrak dengan koordinat relatif dan border/warnanya menjadi <code>rect</code> di belakang isinya.</td></tr>
      <tr><td>Gambar &amp; barcode</td><td><code>&lt;image&gt;</code> dengan Base64 literal (<code>decode("...")</code>, PNG atau JPEG) atau field/parameter (<code>decode($F{...})</code>) → <code>image</code>; <code>&lt;jr:QRCode&gt;</code> dan <code>&lt;jr:Code128&gt;</code> → <code>barcode</code> (<code>qr</code> / <code>code128</code>).</td></tr>
      <tr><td>Chart</td><td><code>barChart</code>, <code>bar3DChart</code>, <code>stackedBarChart</code>, <code>stackedBar3DChart</code> (<code>bar</code>, atau <code>hbar</code> jika <code>orientation="Horizontal"</code>), <code>lineChart</code> (<code>line</code>), dan <code>pieChart</code>/<code>pie3DChart</code> (<code>pie</code>) dengan kategori satu field/parameter dan nilai ekspresi yang didukung.</td></tr>
      <tr><td>List &amp; crosstab</td><td><code>&lt;jr:list&gt;</code> → <code>subreport</code> dengan <code>data</code> dari field/parameter pertama (selain <code>$V{}</code> dan <code>REPORT_*</code>) pada <code>dataSourceExpression</code> dan <code>detail</code> dari <code>jr:listContents</code>. <code>&lt;crosstab&gt;</code> → <code>crosstab</code> memakai <code>rowGroup</code> pertama, <code>columnGroup</code> pertama, dan <code>measure</code> pertama (<code>Sum</code>, <code>Average</code>, <code>Lowest</code>, <code>Highest</code>, <code>Count</code>, <code>DistinctCount</code>).</td></tr>
    </tbody>
  </table></div>
  <p>File <code>.jrxml</code> yang dibuat DdDesignReport (<code>ToJRXML</code> / <code>-format jrxml</code>) juga menyimpan properti <code>ddreport.*</code> sehingga kembali menjadi template semula saat dibaca dengan <code>FromJRXML</code>.</p>

  <h2>Bagian yang tidak ikut dan perlakuannya</h2>
  <ul>
    <li><b>Band <code>columnFooter</code>, <code>background</code>, dan <code>noData</code></b> dilewati dan dicatat di <code>notes</code>. Jika <code>pageFooter</code> dan <code>lastPageFooter</code> sama-sama ada, <code>lastPageFooter</code> dilewati dan dicatat di <code>notes</code>.</li>
    <li><b>Band <code>title</code> bersama <code>pageHeader</code></b> tetap digabung di atas <code>header</code> dengan <code>showIf: "page = 1"</code>, sehingga pada halaman kedua dan seterusnya ruangnya di atas <code>header</code> tetap kosong; hal ini dicatat di <code>notes</code>.</li>
    <li><b>Grup lebih dari 6 tingkat atau bukan satu field</b> dilewati dan dicatat di <code>notes</code>.</li>
    <li><b>Ekspresi Java/Groovy lain</b> (seperti method <code>.substring(...)</code>, variabel di luar daftar di atas, atau penggabungan teks di dalam satu ekspresi nilai) disimpan apa adanya di dalam <code>[kurung siku]</code> dan dicatat di <code>notes</code> agar bisa diganti placeholder DdDesignReport.</li>
    <li><b><code>printWhenExpression</code> kompleks</b> (memakai <code>$V{...}</code>, <code>.equals</code>, <code>!</code>, <code>?</code>, <code>{</code>, <code>}</code>, <code>;</code>, atau <code>%</code>) dilewati sehingga elemen tetap tercetak tanpa <code>showIf</code>, dan dicatat di <code>notes</code>.</li>
    <li><b>Gambar dari file atau ekspresi lain</b> dibuat dengan <code>src</code> kosong (<code>""</code>) dan dicatat di <code>notes</code> untuk dipilih ulang di designer.</li>
    <li><b><code>&lt;subreport&gt;</code> ke file <code>.jrxml</code> terpisah</b> tidak membaca file tujuan; elemennya menjadi <code>subreport</code> kosong (dengan <code>data</code> dari <code>dataSourceExpression</code> bila ada) dan dicatat di <code>notes</code> agar file sub-laporan diimpor terpisah lalu band-nya disalin. Jika <code>&lt;jr:list&gt;</code> atau <code>&lt;subreport&gt;</code> tidak menyebut field/parameter pada <code>dataSourceExpression</code>, <code>data</code> dibiarkan kosong dan dicatat di <code>notes</code>.</li>
    <li><b><code>&lt;ellipse&gt;</code></b> diubah menjadi kotak (<code>rect</code>) dan dicatat di <code>notes</code>.</li>
    <li><b>Chart yang kategori atau nilainya di luar pola yang didukung</b> dibuat tanpa isian field tersebut dan dicatat di <code>notes</code> untuk dipilih ulang di designer. Jenis chart lain dilewati dan dicatat di <code>notes</code>.</li>
    <li><b>Crosstab multi-grup atau ekspresi lain</b>: bila ada lebih dari satu <code>rowGroup</code>, <code>columnGroup</code>, atau <code>measure</code>, hanya yang pertama yang dipakai dan dicatat di <code>notes</code>. Jika grup tidak berupa satu field/parameter atau perhitungan di luar <code>Sum</code>, <code>Average</code>, <code>Lowest</code>, <code>Highest</code>, <code>Count</code>, <code>DistinctCount</code>, seluruh crosstab dilewati dan dicatat di <code>notes</code>.</li>
    <li><b>Komponen dan elemen lain</b> di luar daftar di atas (termasuk <code>&lt;componentElement&gt;</code> selain <code>list</code>, <code>QRCode</code>, dan <code>Code128</code>) dilewati dan dicatat di <code>notes</code>.</li>
    <li><b>Query SQL (<code>&lt;queryString&gt;</code>)</b> tidak dibaca oleh <code>FromJRXML</code>; template memakai <code>dataKey: "rows"</code> dan menerima data JSON dari backend Anda.</li>
    <li><b><code>&lt;conditionalStyle&gt;</code></b> tidak ikut dan dicatat di <code>notes</code>; pakai <i>colour from data</i> / <i>fill from data</i> di designer untuk warna yang bergantung pada data.</li>
    <li><b>Tata letak multi-kolom (<code>columnCount &gt; 1</code>)</b> dijadikan satu kolom dan dicatat di <code>notes</code>.</li>
  </ul>

  <h2>Checklist membandingkan hasil cetak</h2>
  <ol>
    <li>Periksa seluruh pesan di <code>notes</code> (atau stderr pada <code>-from-jrxml</code>), lalu cari <code>[</code> di template JSON untuk mengganti ekspresi Java yang tersimpan dalam tanda kurung siku.</li>
    <li>Lengkapi elemen yang kosong atau dilewati: pilih ulang gambar yang semula dari file (<code>src: ""</code>), impor file <code>.jrxml</code> sub-laporan secara terpisah lalu salin band-nya, dan pindahkan isi <code>columnFooter</code> atau <code>lastPageFooter</code> bila dilewati.</li>
    <li>Siapkan JSON contoh dengan kunci <code>rows</code> dan field sesuai nama/<code>fieldDescription</code>, lalu uji cetak dengan <code>DDREPORT_STRICT=1</code> (atau <code>ddreport.Missing</code> di Go) agar field yang belum cocok langsung dilaporkan, bukan tercetak kosong.</li>
    <li>Set <code>thousands</code>, <code>decimal</code>, dan <code>locale</code> bila format angka atau tanggal bukan bawaan (<code>,</code>, <code>.</code>, Inggris). Bila <code>.jrxml</code> memakai nama font di luar <code>Helvetica</code>/<code>Times</code>/<code>Courier</code>, daftarkan file <code>.ttf</code>-nya lewat <code>DDREPORT_FONTS</code> atau <code>ddreport.AddFonts</code> sebelum membandingkan PDF.</li>
    <li>Bandingkan PDF hasil cetak dengan PDF dari JasperReports untuk data sedikit dan banyak: periksa pembungkusan teks panjang (<code>grow</code>), posisi elemen di bawah <code>title</code> + <code>pageHeader</code> pada halaman 2+, urutan <code>sortBy</code>, pengelompokan <code>groupBy</code>, serta nilai agregat per grup.</li>
  </ol>

  <p>Ingin laporan <code>.jrxml</code> dipindahkan dan diperiksa hasil cetaknya satu per satu? Lihat <a href="./#jasa">jasa migrasi dari JasperReports</a>.</p>
</main>
<footer><div class="wrap">DdDesignReport, library reporting berlisensi MIT. <a href="https://github.com/gvjavx/DdDesignReport">GitHub</a></div></footer>
</body>
</html>
`

exports.sitemap = all => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}</loc></url>
  <url><loc>${site}integrasi.html</loc></url>
  <url><loc>${site}cloud.html</loc></url>
  <url><loc>${site}migrasi-jasper.html</loc></url>
${exports.articles.map(a => `  <url><loc>${site}${a.file}</loc></url>`).join('\n')}
${all.map(t => `  <url><loc>${site}contoh/${esc(t.id)}.html</loc></url>`).join('\n')}
</urlset>
`
