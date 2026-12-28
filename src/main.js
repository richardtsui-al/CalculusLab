const dlg=$('#panel');
function panel(title,html,kind=''){
 if(dlg.open)dlg.close();stopGraph();dlg.className=kind;
 dlg.innerHTML=`<div class="modalhead"><h2>${title}</h2><button class="iconbtn" data-act="close" aria-label="关闭">${ico('X',21)}</button></div>${html}`;
 dlg.setAttribute('aria-label',title);dlg.showModal();materialize(dlg);
}
function formula(){
 panel('公式速查',`<label class="searchline">${ico('Search',18)}<input type="search" placeholder="搜索知识点，如凑微分、极限、切线" aria-label="搜索公式" id="search" autocomplete="off"></label><div id="formlist"></div>`);
 const renderList=()=>{
  let key=$('#search').value.trim().toLowerCase();
  $('#formlist').innerHTML=ls.filter(l=>[l.c.title,l.title,l.formula,l.note,l.intro,l.qs.map(q=>q.prompt).join(' ')].join(' ').toLowerCase().includes(key)).map(l=>`<button data-act="read" data-v="${l.id}"><b>${l.key}　${l.title}</b><div>${math(l.formula)}</div><p>${md(l.note)}</p></button>`).join('')||'<p>没有找到，试试更短的关键词。</p>'
 };
 $('#search').oninput=renderList;renderList();$('#search').focus()
}
function backup(){
 panel('学习数据管理',`<p>${saved?'学习进度和错题保存在当前浏览器中。':'当前浏览器未允许自动保存，请在关闭页面前导出进度。'}在线版和离线版各自保存记录，换设备、移动文件或清理浏览器前，建议先导出。</p><div class="backup-row"><button class="primary" data-act="export">${ico('Download',16)}导出进度</button><button class="plain" data-act="import">${ico('Upload',16)}导入进度</button></div><input hidden type="file" id="file" accept=".json,application/json"><p class="quiet" id="import-note">导入前会请你确认。草稿纸只在本次打开时保留。</p>`);
 if(previousRaw!==null){$('#import-note').textContent='原学习记录未能读取，已保留原文件。请先备份原始记录，再导入有效的进度文件。';$('.backup-row').insertAdjacentHTML('beforeend','<button class="plain" data-act="copy-original">备份原始记录</button>')}
 $('#file').onchange=async e=>{
  try{
   const f=e.target.files[0];if(!f)return;if(f.size>250000)throw Error();
   const d=validate(JSON.parse(await f.text()));
   $('#import-note').textContent='文件包含 '+Object.keys(d.stats).length+' 道题的记录。导入会替换本机现有进度。';
   let b=document.createElement('button');b.className='primary';b.textContent='确认替换并导入';b.onclick=()=>{previousRaw=null;state=d;save();navigate('learn',byid[state.current]);msg('已导入学习进度')};$('#import-note').appendChild(b)
  }catch{$('#import-note').textContent='无法读取这个文件，请选用从研习室导出的 JSON 文件。'}
 }
}
const paper={};
function scratch(){
 const q=nowQ(),k=q.id;let strokes=paper[k]??(paper[k]=[]),redo=[],pen='#202126',ink=null;
 panel('草稿纸',`<div class="draft-q">${md(q.prompt)}</div><div class="padbtns"><button class="plain" data-color="#202126" aria-pressed="true">${ico('PenLine',16)}黑笔</button><button class="plain" data-color="#0078ed">蓝笔</button><button class="plain" data-color="#d15731">橙笔</button><button class="iconbtn" title="橡皮" aria-label="橡皮" data-color="erase">${ico('Eraser',17)}</button><span class="space"></span><button class="iconbtn" id="undo" title="撤销" aria-label="撤销">${ico('Undo2',18)}</button><button class="iconbtn" id="redo" title="恢复" aria-label="恢复">${ico('Redo2',18)}</button><button class="iconbtn" title="清空本题草稿" aria-label="清空本题草稿" id="clear">${ico('Trash2',17)}</button></div><canvas id="draft" width="1520" height="900"></canvas><p class="quiet">支持鼠标或触控笔，每道题有独立的草稿纸。刷新后清空。</p>`,'paper');
 const canvas=$('#draft'),ctx=canvas.getContext('2d');
 function paint(){
  ctx.clearRect(0,0,1520,900);
  for(const s of strokes){
   if(s.c==='clear'){ctx.clearRect(0,0,1520,900);continue}
   ctx.globalCompositeOperation=s.c==='erase'?'destination-out':'source-over';ctx.strokeStyle=s.c==='erase'?'black':s.c;
   ctx.lineWidth=s.c==='erase'?46:4;ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();
   ctx.moveTo(...s.p[0]);ctx.lineTo(s.p[0][0]+.2,s.p[0][1]);for(const t of s.p)ctx.lineTo(...t);ctx.stroke()
  }
  $('#undo').disabled=!strokes.length;$('#redo').disabled=!redo.length
 }
 const pos=e=>{let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*1520/r.width,(e.clientY-r.top)*900/r.height]};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);redo=[];ink={c:pen,p:[pos(e)]};strokes.push(ink);paint()};
 canvas.onpointermove=e=>{if(ink){ink.p.push(pos(e));paint()}};
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>ink=null;
 $('#undo').onclick=()=>{if(strokes.length)redo.push(strokes.pop());paint()};$('#redo').onclick=()=>{if(redo.length)strokes.push(redo.pop());paint()};
 $('#clear').onclick=()=>{strokes.push({c:'clear'});redo=[];paint()};
 for(let b of $$('[data-color]'))b.onclick=()=>{$$('[data-color]').forEach(x=>x.setAttribute('aria-pressed',x===b));pen=b.dataset.color};
 paint()
}
function inspect(l){
 if(dlg.open)dlg.close();
 if(mode!=='learn'&&queue.length&&!finish){
  review={mode,current,attempt};attempt={};navigate('learn',l,true)
 }else navigate('learn',l)
}
function zoom(){
 expanded=!expanded;document.body.classList.toggle('large',expanded);syncOverlay();
 const b=$('[data-act="expand"]');b.title=expanded?'还原图解':'放大图解';b.setAttribute('aria-label',b.title);b.innerHTML=ico(expanded?'Minimize2':'Maximize2',17);
 redraw();b.focus({preventScroll:true})
}
function chooseAction(act,v,b){
 switch(act){
 case 'nav':navigate(v);break;
 case 'menu': if(narrow.matches)moveDrawer(!drawer.target);else{document.body.classList.toggle('compact');focusIn(document.body.classList.contains('compact')?'.open-side':'.side-title button')}break;
 case 'jump':$('#quiz').scrollIntoView({block:'start'});focusIn('.qprompt');break;
 case 'chapter':{let y=$('#sections').scrollTop;if(openC.has(v))openC.delete(v);else openC.add(v);sidebar();$('#sections').scrollTop=y;
 let active=$('#sections [data-v="'+v+'"]').parentElement;if(openC.has(v))active.scrollIntoView({block:'nearest'});$('button',active).focus({preventScroll:true});break}
 case 'lesson':case 'read':inspect(byid[v]);break;
 case 'knowledge':inspect(nowQ().l);break;
 case 'back':if(review){let a=review;review=null;attempt=a.attempt;navigate(a.mode,a.current,true)}break;
 case 'prev':case 'next':{let to=ls[current.index+(act==='next'?1:-1)];if(to)navigate('learn',to);break}
 case 'star':{let has=state.fav.includes(current.id);state.fav=has?state.fav.filter(x=>x!==current.id):[...state.fav,current.id];save();b.classList.toggle('lit',!has);b.title=has?'收藏本节':'取消收藏';b.setAttribute('aria-pressed',String(!has));msg(has?'已取消收藏':'已收藏，可在学习进度中查看');break}
 case 'formula':formula();break;
 case 'close':hidePanel();break;
 case 'backup':backup();break;
 case 'copy-original':case 'export':{
  let u=URL.createObjectURL(new Blob([act==='copy-original'?previousRaw:JSON.stringify(state)],{type:'application/json'}));
  const a=document.createElement('a');a.href=u;a.download='微积分进度-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);break
 }
 case 'import':$('#file').click();break;
 case 'play':startGraph();break;
 case 'expand':zoom();break;
 case 'secant':case 'reset':case 'preset':{
  stopGraph();configure(current.id,act==='preset'?Number(v):act==='secant'?graphState.p:0,act==='secant'?!graphState.secant:act==='preset'&&graphState.secant);
  $('#visual').innerHTML=tuning();bindGraph();
  const src=$('[data-act="'+act+'"]'+(act==='preset'?'[data-v="'+v+'"]':''));if(src)src.focus({preventScroll:true});
  if(expanded){let btn=$('[data-act="expand"]');btn.innerHTML=ico('Minimize2',17);btn.title='还原图解';btn.setAttribute('aria-label',btn.title)}break
 }
 case 'scratch':scratch();break;
 case 'pick':if(!attempt.submitted){attempt.pick=Number(v);$$('.choice').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('picked',x===b)});$('[data-act="submit"]').disabled=false}break;
 case 'submit':answer();if(mode!=='learn')updateSession();break;
 case 'retry':if(mode!=='learn')delete results[nowQ().id];attempt={};question();updateSession();$('#quiz').scrollIntoView();break;
 case 'hint':attempt.hint=(attempt.hint||0)+1;question();focusIn('.hints');$('.hints').scrollIntoView({block:'nearest'});break;
 case 'goq':goQuestion(+v);break;
 case 'beforeq':goQuestion((mode==='learn'?qIndex(current):ps)-1);break;
 case 'afterq':{
  if(mode==='learn'){
   if(qIndex(current)<current.qs.length-1)goQuestion(qIndex(current)+1);
   else if(ls[current.index+1])navigate('learn',ls[current.index+1]);else navigate('progress')
  }else if(ps<queue.length-1)goQuestion(ps+1);else{finish=true;session();window.scrollTo(0,0)}
  break
 }
 case 'drill':start(byid[v].qs.slice(),byid[v].title);break;
 case 'focus-set':start(groups[v][1].split(' ').map(k=>byq[k]).sort((a,b)=>a.level-b.level),groups[v][0]);break;
 case 'filter':filter=+v;practice();break;
 case 'choose':chosen=v;filter=0;practice();window.scrollTo(0,0);break;
 case 'run':case 'mix':{
  const arr=qs.filter(q=>(chosen==='all'||q.l.id===chosen||q.l.c.id===chosen)&&(!filter||q.level===filter));
  start(act==='run'?arr.sort((a,b)=>a.level-b.level):shake(arr).slice(0,10),act==='run'?'分级练习':'随机练习');break
 }
 case 'wrongtab':onlyWrong=v==='1';wrong();break;
 case 'single':start([byq[v]],'错题重练','wrong');break;
 case 'reviewall':start(onlyWrong?wrongs():qs.filter(q=>done(q)&&state.stats[q.id].right<state.stats[q.id].tries),'错题重练','wrong');break;
 case 'redo':start(queue.filter(q=>results[q.id]&&results[q.id].pick!==q.correct),'错题重练',mode);break;
 case 'unfinished':start(queue.filter(q=>!results[q.id]),'补做练习',mode);break;
 }
}
function updateSession(){
 const n=Object.keys(results).length;if(!$('.sessiontop'))return;
 $('.sessiontop .track').setAttribute('aria-valuenow',n);$('.sessiontop .track i').style.width=(100*n/queue.length)+'%';$('.sessiontop span').textContent='已答 '+n+' / '+queue.length
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 chooseAction(b.dataset.act,b.dataset.v,b)
});
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hidePanel()}});
document.onkeydown=e=>{
 if(dlg.open)return;
 if(e.key==='Escape'){if(expanded)zoom();if(drawer.target)moveDrawer(false);return}
 if(drawer.target)return;
 if(e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(!expanded&&/^[a-dA-D]$/.test(e.key)&&$('#quiz')?.getBoundingClientRect().top<innerHeight-100)$$('.choice')['abcd'.indexOf(e.key.toLowerCase())]?.click()
};
let observer=new ResizeObserver(()=>{if($('#stage'))redraw()});observer.observe($('#main'));
window.addEventListener('resize',()=>{placeNavigation(true);if($('#stage'))redraw()});
window.addEventListener('storage',ev=>{if(ev.key===storeKey&&ev.newValue)try{let d=validate(JSON.parse(ev.newValue));state.stats=d.stats;state.fav=d.fav;keepSide();if(mode==='progress')progress();if(mode==='wrong'&&!queue.length)wrong()}catch{}});
initMotion();
navigate('learn',current);
if(previousRaw!==null)msg('原进度无法读取，已保留原始记录。请打开学习数据管理。');
