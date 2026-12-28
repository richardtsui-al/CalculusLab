const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ico=(key,size=19)=>`<svg class="ico" width="${size}" height="${size}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]||''}</svg>`;
const mcache=new Map();
function math(s,block=false){
 const k=(block?'b':'s')+s;if(mcache.has(k))return mcache.get(k);
 const out=katex.renderToString(s,{throwOnError:true,displayMode:block,trust:false,strict:false,output:'htmlAndMathml'});
 if(mcache.size>1100)mcache.clear();mcache.set(k,out);return out;
}
const md=s=>String(s).split('$').map((t,i)=>i%2?math(t):esc(t)).join('');
const pad=n=>String(n).padStart(2,'0');
const mark=`<svg viewBox="0 0 48 48" class="brandmark" aria-hidden="true"><defs><linearGradient id="logo" x1="0" x2=".7" y1="0" y2="1"><stop stop-color="#55caff"/><stop offset=".57" stop-color="#0a83ff"/><stop offset="1" stop-color="#1656da"/></linearGradient></defs><rect x="1" y="1" width="46" height="46" rx="14" fill="url(#logo)"/><path d="M7 17Q16 42 24 24T41 30" fill="none" stroke="white" stroke-width="3.4" stroke-linecap="round"/><path d="M10 37L37 9" stroke="#c3f3ff" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="23" r="3.7" fill="white"/></svg>`;
const ls=[],qs=[],byid={},byq={};
chapters.forEach((c,ci)=>{
 c.index=ci;c.ids=[];
 c.lessons.forEach((l,i)=>{
  l.index=ls.length;l.no=i;l.c=c;l.key=(ci+1)+'.'+(i+1);ls.push(l);byid[l.id]=l;
  l.qs.forEach((q,j)=>{q.id=l.id+'-'+j;q.l=l;q.n=j;byq[q.id]=q;qs.push(q);c.ids.push(q.id)})
 })
});
const storeKey='study.calc.1',blank=()=>({version:1,current:'derivative',stats:{},index:{},fav:[]});
function validate(o){
 if(o?.version!==1||!ls.some(l=>l.id===o.current)||!o.stats||!o.index||!Array.isArray(o.fav))throw Error('not valid');
 let d=blank();d.current=o.current;d.fav=ls.map(l=>l.id).filter(x=>o.fav.includes(x));
 for(const q of qs){let a=o.stats[q.id];if(!a)continue;
  if(!Number.isSafeInteger(a.tries)||!Number.isSafeInteger(a.right)||a.tries<1||a.right<0||a.right>a.tries||typeof a.ok!=='boolean')throw Error('invalid stats');
  d.stats[q.id]={tries:a.tries,right:a.right,ok:a.ok,when:Number(a.when)||0}
 }
 for(let l of ls) if(Number.isInteger(o.index[l.id])&&l.qs[o.index[l.id]])d.index[l.id]=o.index[l.id];
 return d;
}
let state=blank(),saved=true,previousRaw=null;
try{
 const raw=localStorage.getItem(storeKey);
 if(raw){previousRaw=raw;state=validate(JSON.parse(raw));previousRaw=null}
}catch{saved=false}
let mode='learn',current=byid[state.current],openC=new Set([current.c.id]),shortSide=false;
let queue=[],ps=0,attempt={},origin='',finish=false,results={},review=null,onlyWrong=true,chosen='all',filter=0;
const titles=['','基础','巩固','进阶','综合','挑战'],tabDefs=[['learn','BookOpen','图解学习'],['practice','PencilLine','专项练习'],['wrong','Bookmark','错题本'],['progress','ChartNoAxesColumn','学习进度']];
const done=q=>!!state.stats[q.id]?.ok;
const wrongs=()=>qs.filter(q=>state.stats[q.id]?.ok===false).sort((a,b)=>state.stats[b.id].when-state.stats[a.id].when);
const solved=()=>qs.filter(done).length;
const qIndex=l=>state.index[l.id]??0;
const nowQ=()=>mode==='learn'?current.qs[qIndex(current)]:queue[ps];
const msg=(t)=>{let box=$('#toast');box.textContent=t;box.classList.add('show');clearTimeout(msg.timer);msg.timer=setTimeout(()=>box.classList.remove('show'),2650)};
function save(){
 if(previousRaw!==null){saved=false;return}
 try{localStorage.setItem(storeKey,JSON.stringify(state));saved=true}catch{saved=false;msg('浏览器未允许保存，可从数据管理导出进度。')}
}
function header(){
 $('#head').innerHTML=`<div class="brand"><button class="iconbtn showmenu" data-act="menu" aria-label="章节目录">${ico('Menu',22)}</button><button class="wordmark" data-act="nav" data-v="learn">${mark}<span>微积分研习室</span></button></div>
 <nav aria-label="学习方式"><span class="selection" aria-hidden="true"></span>${tabDefs.map(([s,i,t])=>`<button data-act="nav" data-v="${s}" ${s===mode?'aria-current="page"':''}>${ico(i,18)}${t}${s==='wrong'&&wrongs().length?' <b>'+wrongs().length+'</b>':''}</button>`).join('')}</nav>
 <div class="tools"><button class="formula-btn" data-act="formula" title="公式速查">${ico('Sigma',18)}公式速查</button><span></span><button class="iconbtn" aria-label="学习数据管理" title="导入或导出学习进度" data-act="backup">${ico('Settings2',20)}</button></div>`
}
function sidebar(){
 $('#side').innerHTML=`<div class="side-title">章节目录<button class="iconbtn" title="收起目录" aria-label="收起目录" data-act="menu">${ico('PanelLeftClose',18)}</button></div><div id="sections">${chapters.map(c=>{
  let active=current.c===c&&mode==='learn',open=openC.has(c.id);
  return `<section class="chapter ${active?'active':''}"><button class="chapter-row" data-act="chapter" data-v="${c.id}" aria-expanded="${open}"><span class="chindex">${pad(c.index+1)}</span>${c.title}${ico(open?'ChevronUp':'ChevronDown',16)}</button>
  ${open?`<div class="lessons">${c.lessons.map(l=>`<button data-act="lesson" data-v="${l.id}" ${active&&l===current?'aria-current="true"':''}><i></i>${l.title}${l.qs.every(done)?ico('CircleCheck',15):''}</button>`).join('')}</div>`:''}</section>`}).join('')}</div>
 <button class="side-end" data-act="nav" data-v="progress"><span>${ico('ChartPie',17)}练习进度 <b>${solved()} / ${qs.length}</b></span><span class="track" role="progressbar" aria-label="已掌握" aria-valuenow="${solved()}" aria-valuemin="0" aria-valuemax="${qs.length}"><i style="width:${solved()/qs.length*100}%"></i></span><small>${saved?'学习记录保存在本机':'未能保存，请导出记录'}</small></button>`;
}
function keepSide(force=false){
 let sc=$('#sections')?.scrollTop||0;header();placeNavigation();sidebar();$('#sections').scrollTop=sc;
 let active=$('#sections [aria-current]');
 if(active&&force)active.scrollIntoView({block:'nearest'});
}
function navigate(m,l=current,carry=false){
 stopGraph();expanded=false;document.body.classList.remove('large');syncOverlay();if(drawer.target||drawer.value)moveDrawer(false);
 if(m==='learn'&&mode==='learn'&&review){carry=true;attempt={}}
 if($('#panel').open)$('#panel').close();
 if(!carry){review=null;attempt={};finish=false;queue=[];results={};ps=0}
 mode=m;current=l;
 if(m==='learn'){state.current=l.id;save();openC=new Set([l.c.id]);configure(current.id)}
 render();window.scrollTo(0,0);
}
function render(){
 keepSide(true);
 let body=$('#main');
 body.innerHTML=`<button class="open-side iconbtn" title="展开目录" aria-label="展开目录" data-act="menu">${ico('PanelLeftOpen')}</button><div class="wrap" id="body"></div>`;
 if(mode==='learn')learn();
 else if(mode==='progress')progress();
 else if(queue.length)session();
 else if(mode==='wrong')wrong();
 else practice();
}
function learn(){
 const l=current;
 $('#body').innerHTML=`${review?`<button data-act="back" class="back">${ico('Undo2',16)} 回到刚才的题目</button>`:''}
 <div class="topline"><div class="crumb">第 ${l.c.index+1} 章<span>·</span>${l.c.title}<span>/</span>第 ${l.no+1} 节</div><div class="turn"><button data-act="prev" title="上一节" ${l.index===0?'disabled':''}>${ico('ChevronLeft',16)}上一节</button><i></i><button data-act="next" title="下一节" ${l.index===ls.length-1?'disabled':''}>下一节${ico('ChevronRight',16)}</button></div></div>
 <div class="lesson-title"><h1>${l.title}</h1><button class="iconbtn star ${state.fav.includes(l.id)?'lit':''}" data-act="star" title="收藏本节" aria-label="收藏本节" aria-pressed="${state.fav.includes(l.id)}">${ico('Star',21)}</button><button class="jump" data-act="jump">${ico('PencilLine',17)}随堂练习</button></div>
 <p class="intro">${md(l.intro)}</p>
 <div id="visual">${tuning()}</div>
 <div class="concept"><div><b>${ico('SquareFunction',19)}核心公式</b><div>${math('\\displaystyle '+l.formula)}</div></div><div><b>${ico('Lightbulb',18)}解题提醒</b><p>${md(l.note)}</p></div></div>
 <section id="quiz"></section>
 <footer>${l.index>0?`<button data-act="prev"><small>上一节</small>${ls[l.index-1].title}</button>`:''}${l.index<ls.length-1?`<button data-act="next"><small>下一节</small>${ls[l.index+1].title}</button>`:''}</footer>`;
 bindGraph();question()
}
const levelTag=n=>`<span class="level n${n}"><i>${[1,2,3,4,5].map(i=>`<em class="${i<=n?'fill':''}"></em>`).join('')}</i>${titles[n]}</span>`;
function question(){
 let q=nowQ(),l=q.l,learnMode=mode==='learn',a=attempt;
 let locked=a.submitted,ok=a.pick===q.correct,n=a.hint||0;
 let nav=learnMode?l.qs:queue,i=learnMode?q.n:ps,last=i===nav.length-1;
 const el=$('#quiz');
 el.innerHTML=`<div class="quizhead"><h2>${learnMode?'随堂练习':origin}</h2>${levelTag(q.level)}<span class="space"></span><button class="plain pad" data-act="scratch">${ico('NotebookPen',17)} 草稿纸</button>${learnMode?`<button class="topic-link" data-act="drill" data-v="${l.id}">专项练习</button>`:''}</div>
 <div class="quizbox">
 <div class="qbar"><span>第 ${i+1} / ${nav.length} 题</span>${learnMode?'':`<button data-act="knowledge">${ico('BookOpen',16)} ${l.title}</button>`}<div class="steps">${nav.length<=12?nav.map((x,j)=>{
 const r=learnMode?state.stats[x.id]:results[x.id],ok=r&&(learnMode?r.ok:r.pick===x.correct),desc='第 '+(j+1)+' 题，'+(!r?'未作答':ok?'答对':'待订正');
 return `<button title="${desc}" aria-label="${desc}" ${i===j?'aria-current="step"':''} class="${i===j?'here':!r?'':ok?'good':'miss'}" data-act="goq" data-v="${j}"></button>`
 }).join(''):''}</div></div>
 <div class="qprompt" tabindex="-1">${md(q.prompt)}</div>
 <div class="choices" role="group" aria-label="答案">${q.opts.map((o,j)=>`<button data-act="pick" data-v="${j}" class="choice ${locked?(j===q.correct?'yes':j===a.pick?'no':''):j===a.pick?'picked':''}" ${locked?'disabled':''} aria-pressed="${a.pick===j}"><b>${'ABCD'[j]}</b><span>${md(o)}</span>${locked&&j===q.correct?ico('CircleCheck',18):locked&&j===a.pick?ico('CircleX',18):''}</button>`).join('')}</div>
 ${n>0&&!locked?`<div class="hints" role="status">${q.hints.slice(0,n).map((h,j)=>`<p><b>提示 ${j+1}</b> ${md(h)}</p>`).join('')}</div>`:''}
 ${locked?`<div class="feedback ${ok?'ok':'bad'}" role="status"><strong>${ico(ok?'CircleCheck':'CircleX',20)}${ok?'答对了':`正确答案是 ${'ABCD'[q.correct]}，已加入错题本`}</strong><p>${md(q.trap)}</p></div><details ${ok?'':'open'}><summary>分步解析 ${ico('ChevronDown',17)}</summary><ol>${q.steps.map(s=>`<li>${md(s)}</li>`).join('')}</ol></details>`:''}
 <div class="qactions">${locked?`<button class="plain" data-act="retry">${ico('RotateCcw',16)}再做一次</button>`:`<button class="plain" data-act="hint" ${n===q.hints.length?'disabled':''}>${ico('Lightbulb',17)}${n===q.hints.length?'已看完提示':n?'下一条提示':'看提示'}</button>`}
 <span class="space"></span>${i>0?'<button class="plain" data-act="beforeq">上一题</button>':''}
 ${locked?`<button class="primary" data-act="afterq">${!last?'下一题':learnMode?(l.index===ls.length-1?'查看进度':'下一节'):'练习小结'}</button>`:`<button class="primary" data-act="submit" ${a.pick==null?'disabled':''}>提交答案</button>`}</div></div>`;
}
function goQuestion(j){
 if(mode==='learn'){state.index[current.id]=j;attempt={};save()}else{ps=j;attempt=results[queue[ps].id]||{}}
 question();focusIn('.qprompt');$('#quiz').scrollIntoView({block:'start'})
}
function answer(){
 let a=attempt,q=nowQ();if(a.submitted||a.pick==null)return;
 let ok=a.pick===q.correct;let old=state.stats[q.id];
 state.stats[q.id]={ok,tries:(old?.tries||0)+1,right:(old?.right||0)+(ok?1:0),when:Date.now()};
 a.submitted=true;
 if(mode!=='learn')results[q.id]=a;
 save();keepSide();question();focusIn('.feedback');
 $('#quiz').scrollIntoView({block:'nearest'});
}
const titleBlock=(title,copy,more='')=>`<div class="sectionhead"><h1>${title}</h1>${more}</div><p class="intro">${copy}</p>`;
const groups=[
 ['等价替换与洛必达','equiv-0 equiv-1 equiv-2 hopital-2 hopital-3 equiv-4 hopital-4'],
 ['换元时的系数和符号','sub-0 sub-1 basic-1 sub-2 sub-3 chain-4'],
 ['分式拆项与配方','rational-0 square-0 split-2 square-3 split-3 rational-3 split-4 rational-4'],
 ['三角回代与分部积分','trigsub-0 parts-0 trigsub-1 parts-2 cycle-2 parts-3 trigsub-4']
];
function practice(){
 const scope=chosen==='all'?qs:byid[chosen]?byid[chosen].qs:qs.filter(q=>q.l.c.id===chosen);
 const selected=filter?scope.filter(q=>q.level===filter):scope;
 $('#body').innerHTML=titleBlock('专项练习','选择练习范围，按难度递进，或打乱顺序检验自己。')+`<div class="practice-set"><label class="picklabel">知识点<select id="scope"><option value="all">全部章节</option>${chapters.map(c=>`<optgroup label="${c.title}"><option value="${c.id}" ${c.id===chosen?'selected':''}>${c.title} · 全章</option>${c.lessons.map(l=>`<option value="${l.id}" ${l.id===chosen?'selected':''}>${l.key} ${l.title}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="picklabel">难度<div class="pills">${['全部',...titles.slice(1)].map((k,j)=>`<button aria-pressed="${j===filter}" data-act="filter" data-v="${j}">${k}</button>`).join('')}</div></div>
 <div class="startrow"><span>共 ${selected.length} 题</span><button class="plain" data-act="mix" ${!selected.length?'disabled':''}>${ico('Shuffle',17)}随机 ${Math.min(selected.length,10)} 题</button><button class="primary" data-act="run" ${!selected.length?'disabled':''}>按难度练习</button></div>
 ${!selected.length?'<p class="quiet">这个知识点没有该难度的题，请选择其他难度。</p>':''}</div>
 <h2>易错点专练</h2><div class="targeted">${groups.map(([t,ids],idx)=>`<button data-act="focus-set" data-v="${idx}">${ico('Target',18)}${t}<span>${ids.split(' ').length} 题</span></button>`).join('')}</div>
 <div class="sectionhead"><h2>按章节选题</h2></div><div class="listing">${chapters.map(c=>`<button data-act="choose" data-v="${c.id}"><i>${pad(c.index+1)}</i><div><b>${c.title}</b><p>${c.lessons.map(l=>l.title).join('、')}</p></div><span>${c.ids.length} 题</span></button>`).join('')}</div>`;
 $('#scope').onchange=e=>{chosen=e.target.value;filter=0;practice()};
}
function shake(arr){
 let items=arr.slice();for(let i=items.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[items[j],items[i]]=[items[i],items[j]]}return items
}
function start(arr,label,m='practice'){
 if(!arr.length)return;
 stopGraph();if(drawer.target)moveDrawer(false);mode=m;queue=arr;origin=label;ps=0;attempt={};results={};review=null;finish=false;render();window.scrollTo(0,0)
}
function session(){
 const sorted=queue.filter(q=>results[q.id]),mistakes=sorted.filter(q=>results[q.id].pick!==q.correct);
 $('#body').innerHTML=`<div class="sessiontop"><button class="plain" data-act="nav" data-v="${mode}">${ico('ListChecks',18)}${mode==='wrong'?'返回错题本':'重新选题'}</button><div class="track" role="progressbar" aria-label="本轮进度" aria-valuemin="0" aria-valuemax="${queue.length}" aria-valuenow="${sorted.length}"><i style="width:${100*sorted.length/queue.length}%"></i></div><span>已答 ${sorted.length} / ${queue.length}</span></div>`+(finish?`<div class="summary"><h1>练习小结</h1><p>共作答 ${sorted.length} 题，答对 ${sorted.length-mistakes.length} 题。${sorted.length<queue.length?`还有 ${queue.length-sorted.length} 题未完成。`:''}</p><div class="pills">${mistakes.length?'<button data-act="redo">重练错题</button>':''}${sorted.length<queue.length?'<button data-act="unfinished">补做未答题</button>':''}<button data-act="nav" data-v="progress">查看学习进度</button></div></div>`:'<section id="quiz"></section>');
 if(!finish)question()
}
function wrong(){
 const all=qs.filter(q=>{let a=state.stats[q.id];return a&&a.right<a.tries}).sort((a,b)=>state.stats[b.id].when-state.stats[a.id].when);
 const items=onlyWrong?wrongs():all.filter(done);
 $('#body').innerHTML=titleBlock('错题本','答错的题会留在这里，重做正确后会移入「已订正」。')+`<div class="sectionhead"><div class="pills"><button data-act="wrongtab" data-v="1" aria-pressed="${onlyWrong}">待订正 ${wrongs().length}</button><button data-act="wrongtab" data-v="0" aria-pressed="${!onlyWrong}">已订正 ${all.length-wrongs().length}</button></div>${items.length?`<button class="primary" data-act="reviewall">全部重练</button>`:''}</div>
 ${items.length?items.map(q=>`<article class="wrongrow"><div class="qbar"><button data-act="lesson" data-v="${q.l.id}">${ico('BookOpen',16)}${q.l.title}</button>${levelTag(q.level)}</div><p>${md(q.prompt)}</p><div class="qactions"><span class="quiet">错过 ${state.stats[q.id].tries-state.stats[q.id].right} 次</span><button class="plain" data-act="single" data-v="${q.id}">${ico('RotateCcw',16)}重做本题</button></div></article>`).join(''):`<div class="empty">${ico('BookOpenCheck',45)}<h2>${onlyWrong?'暂无待订正的题目':'暂无已订正的题目'}</h2><p>${onlyWrong?'做几道题，检验一下掌握情况。':'重做答对的错题会收在这里。'}</p><button class="primary" data-act="nav" data-v="practice">选择练习</button></div>`}`;
}
function progress(){
 let stats=Object.values(state.stats),tries=stats.reduce((s,a)=>s+a.tries,0),rights=stats.reduce((s,a)=>s+a.right,0);
 $('#body').innerHTML=titleBlock('学习进度','每题以最近一次作答为准，再次答错会重新计入待订正。',`<button data-act="backup" class="plain">${ico('Database',17)}数据管理</button>`)+
 `<div class="numbers">${[['已掌握',solved()+' / '+qs.length],['累计作答',tries],['累计正确率',tries?Math.round(rights*100/tries)+'%':'—'],['待订正',wrongs().length]].map(([a,b])=>`<div><span>${a}</span><strong>${b}</strong></div>`).join('')}</div>
 ${state.fav.length?`<h2>收藏的知识点</h2><div class="pills favs">${state.fav.map(id=>`<button data-act="lesson" data-v="${id}">${byid[id].title}</button>`).join('')}</div>`:''}
 <h2>知识点掌握情况</h2><p class="quiet">点击知识点回到图解。进度条表示最近答对的题数占比。</p>
 ${chapters.map(c=>`<section class="status"><h3>${pad(c.index+1)}　${c.title}</h3>${c.lessons.map(l=>`<div><button data-act="lesson" data-v="${l.id}">${l.title}</button><span class="track"><i style="width:${100*l.qs.filter(done).length/l.qs.length}%"></i></span><span>${l.qs.filter(done).length} / ${l.qs.length}</span><button data-act="drill" data-v="${l.id}">练习</button></div>`).join('')}</section>`).join('')}`;
}
