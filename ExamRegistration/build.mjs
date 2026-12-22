import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const {outputFiles} = await build({
  entryPoints:['src/main.jsx'], bundle:true, write:false,
  minify:true, outdir:'dist', loader:{'.woff2':'dataurl','.woff':'dataurl'}
})
const get = ext => outputFiles.find(f=>f.path.endsWith(ext)).text
const html = readFileSync('index.html','utf8')
  .replace('</head>',()=>'<style>'+get('.css')+'</style></head>')
  .replace(/<script.*<\/script>/,()=>'<script>'+get('.js')+'</script>')
writeFileSync('ExamRegistration.html',html)
