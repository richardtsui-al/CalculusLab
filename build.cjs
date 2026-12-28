const fs=require('fs'),path=require('path'),lucide=require('lucide'),katex=require('katex'),vm=require('vm');
process.chdir(__dirname);
const read=f=>fs.readFileSync(path.isAbsolute(f) ? f : path.join('src',f),'utf8');
const dependency=name=>path.dirname(require.resolve(name+'/package.json'));
const db=['first','derivatives','integrals'].map(x=>read(x+'.js')).join('\n;\n');
const chapters=[];
vm.runInNewContext(db,{addChapters:a=>chapters.push(...a)});
const lessons=chapters.flatMap(c=>c.lessons), questions=lessons.flatMap(l=>l.qs);
if (chapters.length!==8||lessons.length!==25||new Set(lessons.map(l=>l.id)).size!==25) throw Error('chapter mismatch');
function tex(s){katex.renderToString(s,{throwOnError:true,strict:false,trust:false})}
for(const l of lessons){
 tex(l.formula);
 if(l.qs.length<3||!l.title||!l.note||!l.intro)throw Error(l.id);
 for(const [i,q] of l.qs.entries()){
  if(!Number.isInteger(q.correct)||!q.opts[q.correct]||new Set(q.opts).size!==4||q.opts.length!==4||q.level<1||q.level>5||q.level<(l.qs[i-1]?.level||0)||!q.prompt||q.hints.length<2||q.steps.length<2||!q.trap) throw Error(l.id+i+JSON.stringify(q));
  for(const t of [l.intro,l.note,q.prompt,...q.opts,...q.hints,...q.steps,q.trap]){
   if((t.split('$').length%2)===0||/[\u0008\u000c\r\t]/.test(t))throw Error(l.id+' '+t);
   for (const m of t.matchAll(/\$([^$]+)\$/g))tex(m[1])
  }
 }
}
let iconList='BookOpen PencilLine CircleArrowDown Bookmark ChartNoAxesColumn Search Sigma PanelLeftClose PanelLeftOpen ChevronDown ChevronUp ChevronLeft ChevronRight ChevronsUpDown Check CircleCheck X CircleX Menu SlidersHorizontal RotateCcw Maximize2 Minimize2 Play Pause Lightbulb BookMarked NotebookPen Eraser Undo2 Redo2 Trash2 CircleHelp Save Download Upload Database CloudCheck ChartSpline GraduationCap ListChecks BookOpenCheck ListFilter RefreshCw CheckCheck Eye Target Shuffle Flag ArrowUpRight CircleDot Compass CircleMinus PenLine House Calculator FileText Timer Clock3 LocateFixed Highlighter Monitor Smartphone Files Settings2 RotateCw Layers3 Minus Plus Info SquarePen BrainCircuit Star ChartColumn ChartLine Keyboard MousePointer2 PenTool NotepadText CircleAlert Ellipsis MoreHorizontal FolderOpen XCircle StickyNote HardDriveDownload Import LibraryBig CheckCircle2 FolderClosed BookX ChartPie SquareFunction'.split(' ');
let icons=Object.fromEntries(iconList.filter(k=>lucide[k]).map(k=>[k,lucide[k].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')]));
const k=path.join(dependency('katex'),'dist')+path.sep;
let css=read(k+'katex.min.css').replace(/src:url\((fonts\/[\w-]+\.woff2)\)[^}]+/g,(_,f)=>'src:url(data:font/woff2;base64,'+fs.readFileSync(k+f).toString('base64')+') format("woff2")');
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f5f6fa"><meta name="description" content="微积分图解，分级习题与分步解析。可离线使用。"><title>微积分研习室</title><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='10' fill='%230878f9'/%3E%3Cpath d='M5 28C19 28 15 10 35 10M5 18Q22 6 35 30' fill='none' stroke='white' stroke-width='3'/%3E%3C/svg%3E">
<style>${css}\n${read('google-sans.css')}\n${read('main.css')}\n${read('extra.css')}
${read('finish.css')}</style></head>
<body><header id="head"></header><aside id="side"></aside><div id="veil" data-act="menu"></div><main id="main"></main>
<dialog id="panel"></dialog><div id="toast" role="status"></div>
<noscript>请使用浏览器打开本文件并启用 JavaScript。</noscript>
<!-- ${read(path.join(dependency('katex'),'LICENSE'))}\n${read(path.join(dependency('lucide'),'LICENSE'))} -->
<script>${read(k+'katex.min.js')}</script>
<script>(()=>{'use strict';const icons=${JSON.stringify(icons)},chapters=[],addChapters=a=>chapters.push(...a);
${db}
${read('diagram.js')}
${read('ui.js')}
${read('motion.js')}
${read('main.js')}
})();</script></body></html>`;
fs.writeFileSync('index.html',html);
console.log(chapters.length,lessons.length,questions.length,Buffer.byteLength(html));
