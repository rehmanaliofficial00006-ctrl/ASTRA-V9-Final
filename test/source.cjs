'use strict'
const fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module')
const parser=require('@babel/parser')
const root=path.resolve(__dirname,'..')
let js=0,json=0,imports=0,modules=0,embedded=0
const vm=require('node:vm')
const missing=new Map(),errors=[],skip=new Set(['node_modules','.git','.cache','tmp','sessions','logs','backups','.tmp-webadmin-test'])
function walk(dir) {
  for (const e of fs.readdirSync(dir,{withFileTypes:true})) {
    const f=path.join(dir,e.name)
    if(e.isDirectory()) {if(!skip.has(e.name)) walk(f); continue}
    if(!e.isFile()||!/\.(?:[cm]?js|json)$/i.test(f))continue
    const rel=path.relative(root,f).replace(/\\/g,'/')
    try {
      const s=fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
      if(f.endsWith('.json')) {json++; JSON.parse(s);continue}
      js++
      const req=createRequire(f),ast=parser.parse(s,{sourceType:'unambiguous',allowReturnOutsideFunction:true,createImportExpressions:true})
      if(vm.SourceTextModule){
        if(ast.program.sourceType==='module'||f.endsWith('.mjs')){new vm.SourceTextModule(s,{identifier:f});modules++}
        else new vm.Script('(function(exports,require,module,__filename,__dirname){\n'+s.replace(/^#!.*/,'')+'\n})',{filename:f})
      }
      const stack=[ast.program]
      while(stack.length){
        const n=stack.pop()
        if((n.type==='ArrowFunctionExpression'||n.type==='FunctionExpression')&&n.params.some(p=>p.name==='require')){
          embedded++
          continue
        }
        const arg=n.type==='ImportDeclaration'||n.type==='ImportExpression'||n.type==='ExportNamedDeclaration'||n.type==='ExportAllDeclaration'?n.source:n.type==='CallExpression'&&n.callee?.name==='require'?n.arguments[0]:null
        if(arg?.type==='StringLiteral'){
          imports++
          if(n.type!=='CallExpression' && ['file-type','got-scraping'].includes(arg.value)) {
            try { if (fs.existsSync(require('./esm-path.mjs').resolveFile(arg.value))) continue } catch {}
          }
          try{req.resolve(arg.value)}catch{
            const key=arg.value
            if(!missing.has(key))missing.set(key,[])
            missing.get(key).push(rel)
          }
        }
        for(const a of Object.values(n))if(a?.type)stack.push(a);else if(Array.isArray(a))for(const x of a)if(x?.type)stack.push(x)
      }
    }catch(e){errors.push([rel,e.reasonCode||e.name,e.loc?.line])}
  }
}
walk(root)
const results={js,json,imports,embedded,modules,errors,unresolved:[...missing]}
console.log({js,json,imports,errors,unresolved:missing.size})
if(process.argv.includes('--write'))fs.writeFileSync(path.join(root,'SOURCE_AUDIT.json'),JSON.stringify(results,null,2)+'\n')
if (missing.size) console.error('Unresolved imports', Object.fromEntries(missing))
if (errors.length || missing.size) process.exitCode = 1
