const fmt=(x,d=3)=>Math.abs(x)<.5*10**-d?'0':String(+x.toFixed(d)).replace('-','−');
const trimN=(x,d=4)=>String(+x.toFixed(d)), plus=x=>x<0?'− '+fmt(-x):'+ '+fmt(x);
const blue='#0878f9',orange='#ff7336',purple='#8063de';
const R=String.raw;
let graphState,anim,expanded=false;
const gentleMotion=matchMedia('(prefers-reduced-motion: reduce)');
const presets={
derivative:['x^3-3x','x^2',R`\sin x`],
domain:[R`\sqrt{x-a}`,R`\ln(x-a)`,'|x-a|'],
property:[R`\sin x`,R`\cos x`,'x^2'],
compose:['u^2',R`\sin u`,R`\sqrt{u}`],
breaks:['可去间断','跳跃间断','无穷间断'],
basic:['2x',R`\cos x`,'3x^2'],
trigsub:[R`a\sin t`,R`a\tan t`,R`a\sec t`],
sub:[R`1-2x`,R`\sqrt{x}`,R`1/x`],
square:['3x+5','5x+8','4x+7'],
trig:[R`\sin x`,R`\cos x`,R`\tan\frac{x}{2}`]
};
const scenes={
 derivative:['切点位置', 'x_0',-1.8,1.8,.01,.5],
 domain:['平移量','a',-3,3,.1,1],
 property:['观察位置','x',-3,3,.1,1.2],
 compose:['输入值','x',-.5,2,.05,.5],
 sequence:['项数','n',1,30,1,6],
 limit:['靠近零点','x',-2.5,2.5,.01,.6],
 equiv:['靠近零点','x',-2,2,.01,.8],
 continuity:['函数在零点的值','a',-1,3,.1,2],
 breaks:['观察位置','x',-2.6,2.6,.05,.6],
 chain:['内层系数','k',1,5,.1,2],
 higher:['自变量增量',R`\Delta x`,-1,1,.02,.5],
 hopital:['靠近零点','x',-3,3,.02,1.6],
 shape:['观察位置','x',-1.9,1.9,.05,-1],
 asymptote:['观察位置','x',-5,11,.1,5],
 economy:['销售量','q',0,10,.1,3],
 mean:['区间右端点','b',.2,3,.1,2],
 basic:['积分常数','C',-3,3,.1,1],
 split:['分母中 x 的幂','n',2,8,2,4],
 sub:['推导步骤','',1,3,1,1],
 trigsub:['锐角度数','t',10,75,1,35],
 parts:['推导步骤','',1,4,1,1],
 cycle:['推导步骤','',1,4,1,1],
 rational:['分子常数项','b',5,10,1,7],
 square:['拆分系数','A',0,3,.5,1],
 trig:['推导步骤','',1,3,1,1]
};
const mathScenes=['split','sub','parts','cycle','rational','square','trig'];
const sceneTitle={sub:'选哪个部分求导？',split:'分母的幂次逐次降低',parts:'两次分部积分',cycle:'让原来的积分再次出现',square:'把分子凑成分母导数的倍数',trig:'根据奇偶性选择换元',rational:'逆向通分，比较系数'};
function configure(id,p=0,secant=false){
 let [label,variable,min,max,step,value]=scenes[id];
 if(id==='derivative'&&p===2){min=-3;max=3;step=.05}
 if(id==='derivative'&&p===1){value=1}
 if(id==='square')value=p===1?1.5:1;
 if(secant){label='两点横坐标之差';variable='h';min=0;max=1.5;step=.01;value=1.2}
 graphState={id,p,label,variable,min,max,step,v:value,secant,direction:secant?-1:1}
}
function tuning(){
 const {id,p,label,variable,min,max,step,v}=graphState;
 const buttons=presets[id];
 let heading=({compose:'外层函数',trigsub:'代换方式',sub:'选取内层',square:'原来的分子',trig:'换元方式',breaks:'间断点类型',basic:'被积函数'})[id]||'选择函数';
 return `<div class="plot" id="plot"><div class="chart">
 <div class="charthead"><div id="legend"></div><button data-act="expand" class="iconbtn" title="放大图解" aria-label="放大图解">${ico('Maximize2',17)}</button></div>
 <div id="stage"></div>
 <div class="chartfoot"><span id="guide"></span>${id==='derivative'?`<button data-act="secant" aria-pressed="${graphState.secant}" class="chord">${graphState.secant?'返回切线':'割线逼近'}</button>`:''}<div><button data-act="play" class="toolplay">${ico('Play',15)}自动演示</button><button data-act="reset" title="重置图解" aria-label="重置图解" class="iconbtn">${ico('RotateCcw',16)}</button></div></div>
 </div><div class="control">
 ${buttons?`<div class="rowlabel">${heading}</div><div class="seg">${buttons.map((f,i)=>`<button data-act="preset" data-v="${i}" aria-pressed="${i===p}">${id==='breaks'?f:math(f)}</button>`).join('')}</div>`:''}
 <div class="rowlabel"><label for="slider">${label} ${variable?math(variable):''}</label><output id="value" for="slider"></output></div>
 <input type="range" id="slider" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${label}"><div class="ticks"><span>${fmt(min)}</span>${min<0&&min===-max?'<span>0</span>':''}<span>${fmt(max)}</span></div>
 <div id="metrics" aria-live="off"></div>
 </div></div>`;
}
function redraw(){
 const holder=$('#stage');if(!holder)return;
 const {id,p,v,min,max}=graphState;
 const W=holder.clientWidth||590,H=holder.clientHeight||300,mobile=W<440;
 if(graphState.last?.holder===holder&&graphState.last.v===v&&graphState.last.W===W&&graphState.last.H===H)return;
 graphState.last={holder,v,W,H};
 $('#value').textContent=fmt(v)+(id==='trigsub'?'°':'');
 let slider=$('#slider');slider.value=v;slider.style.setProperty('--pc',(v-min)/(max-min)*100+'%');
 let legend='',metrics='',guide='',svg='',desc='';
 function info(a,b,c,d,e,g){
  metrics=[a,b,c,d,e,md(g)];
  const text=t=>String(t).split('<span class="katex">')[0].trim();
  desc=`${fmt(v)}${id==='trigsub'?' 度':''}`;
  if(!text(b).includes('<')&&text(b))desc+=`，${text(a)} ${text(b)}`;
  if(!text(d).includes('<')&&text(d))desc+=`，${text(c)} ${text(d)}`;
 }
 function keys(a,b){legend=`<span><i style="background:${blue}"></i>${a}</span>${b?`<span><i style="background:${orange}"></i>${b}</span>`:''}`}
 if(mathScenes.includes(id)){
  let lines=[];
  legend=`<span>${ico('Layers3',17)} ${sceneTitle[id]}</span>`;
  guide='调整右侧参数，观察等式变化';
  if(id==='sub'){
   let f=[R`\int \frac{dx}{1-2x}`,R`\int \frac{\sin\sqrt x}{\sqrt x}\,dx`,R`\int \frac{e^{1/x}}{x^2}\,dx`][p];
   let u=['1-2x',R`\sqrt x`,R`\frac1x`][p], coeff=['−1/2','2','−1'][p];
   lines=[f,R`u=${u},\quad du=${['-2',R`\frac1{2\sqrt x}`,R`-\frac1{x^2}`][p]}\,dx`,[R`-\tfrac12\int\frac{du}{u}`,R`2\int\sin u\,du`,R`-\int e^u\,du`][p],[R`-\tfrac12\ln|1-2x|+C`,R`-2\cos\sqrt x+C`,R`-e^{1/x}+C`][p]];
   info('内层函数',math(u),'补偿系数',coeff,'观察重点',['分母的导数是常数，记得除以它。','根号求导后，分母正好出现根号。','指数的导数与外面的因子差一个负号。'][p])
  }
  if(id==='parts'){
   lines=[R`I=\int x^2\cos x\,dx`,R`u=x^2,\quad dv=\cos x\,dx`,R`I=x^2\sin x-2\int x\sin x\,dx`,R`\int x\sin x\,dx=-x\cos x+\sin x`,R`I=x^2\sin x+2x\cos x-2\sin x+C`];
   info('分部次数','2','幂次变化','2 → 0','选取原则','让幂函数求导，三角函数积分。代回时，括号前的负号要分配到每一项。')
  }
  if(id==='cycle'){
   lines=[R`I=\int\cos(\ln x)\,dx\quad(x>0)`,R`t=\ln x,\quad I=\int e^t\cos t\,dt`,R`I=e^t\cos t+\int e^t\sin t\,dt`,R`I=e^t(\cos t+\sin t)-I`,R`I=\tfrac{x}{2}[\cos(\ln x)+\sin(\ln x)]+C`];
   info('先换元',math('t=\\ln x'),'再移项',math('I+I'),'最后一步','当等号两边都出现 $I$ 时，把它们移到同一边，除以 2，再换回原变量。')
  }
  if(id==='trig'){
   lines=[
    [R`\int\sin^2 x\cos x\,dx`,R`u=\sin x,\quad du=\cos x\,dx`,R`\int u^2\,du=\frac{u^3}{3}+C`,R`\frac{\sin^3 x}{3}+C`],
    [R`\int\frac{\sin x}{2+\cos x}\,dx`,R`u=\cos x,\quad du=-\sin x\,dx`,R`-\int\frac{du}{2+u}`,R`-\ln(2+\cos x)+C`],
    [R`\int\frac{dx}{2+\cos x}`,R`t=\tan\frac{x}{2},\quad \cos x=\frac{1-t^2}{1+t^2}`,R`\int\frac{2\,dt}{3+t^2}`,R`\frac2{\sqrt3}\arctan\frac{\tan(x/2)}{\sqrt3}+C`]
   ][p];
   info('换元对象',math(presets[id][p]),'步骤',v+' / 3','选择依据',['留出 $\\cos x\\,dx$，剩下的正好是正弦的平方。','留出 $\\sin x\\,dx$，补上负号。','用 $dx=2\\,dt/(1+t^2)$。本式在 $-\\pi<x<\\pi$ 上推导。'][p])
  }
  if(lines.length){
   guide='拖动滑块逐步推导';
   svg=`<div class="derive">${lines.slice(0,v+1).map((f,i)=>`<div class="${i===v?'now':''}">${math(f)}</div>`).join('')}</div>`
  }else{
   if(id==='split'){
    lines=[R`\frac{1}{x^{${v}}(1+x^2)}`,R`=\frac{1+x^2-x^2}{x^{${v}}(1+x^2)}`,R`=\frac{1}{x^{${v}}}-\frac{1}{${v===2?'1+x^2':'x^{'+(v-2)+'}(1+x^2)'}}`];
    info('原幂次',v,'新幂次',v-2,'拆分要点','在分子加上再减去 $x^2$，每拆一次降两次幂。到 $1/(1+x^2)$ 就可以停。')
   }
   if(id==='rational'){
    lines=[R`\frac{5x+${v}}{(x+1)(x+2)}=\frac A{x+1}+\frac B{x+2}`,R`A+B=5,\quad 2A+B=${v}`,R`A=${v-5},\quad B=${10-v}`];
    info('系数 A',v-5,'系数 B',10-v,'通分检验','分子应等于 $A(x+2)+B(x+1)$，对照一次项和常数项。')
   }
   if(id==='square'){
    let a=[3,5,4][p],b=[5,8,7][p],k=a-v*2,r=b-2*v;
    let s=(k===0?'':(k===1?'':k===-1?'-':k)+'x')+(r===0?(k?'':'0'):(k&&r>0?'+':'')+r);
    lines=[R`\int\frac{${a}x+${b}}{x^2+2x+5}\,dx`,R`${a}x+${b}=A(2x+2)+R(x)`,R`R(x)=${s}`];
    info('目标系数 A',math('a/2'),'剩余项',math(s),'怎样才算凑好？',k?'调节 $A$，让剩余项里 $x$ 的系数变成 0。这里 $a$ 是原分子的一次项系数。':'正好！剩余项是常数，再把分母写成 $(x+1)^2+4$。')
   }
   svg=`<div class="derive">${lines.map((f,i)=>`<div class="${i===2?'now':''}">${math(f)}</div>`).join('')}</div>`
  }
  holder.innerHTML=svg; holder.classList.remove('draggable');
 }else if(id==='trigsub'){
  keys('直角三角形回代','角 t');
  let angle=v*Math.PI/180,sc=Math.min((W-102)/Math.cos(angle),(H-67)/Math.sin(angle)),w=sc*Math.cos(angle),h=sc*Math.sin(angle);
  let ax=(W-w)/2,ay=(H+h)/2,bx=ax+w,cy=ay-h,labels=[['a','x','√(a²−x²)'],['√(a²+x²)','x','a'],['x','√(x²−a²)','a']][p];
  svg=`<path d="M${ax} ${ay}H${bx}V${cy}Z" fill="#e2f0ff" stroke="#0878f9" stroke-width="2.5"/><path d="M${bx-11} ${ay}v-11h11" fill="none" stroke="#0878f9"/><path d="M${ax+30} ${ay} A30 30 0 0 0 ${ax+30*Math.cos(angle)} ${ay-30*Math.sin(angle)}" fill="none" stroke="#ff7336" stroke-width="2"/><g font-family="Georgia,serif" font-size="17" text-anchor="middle"><text x="${ax+38*Math.cos(angle/2)}" y="${ay-36*Math.sin(angle/2)+4}" fill="#c84b12">t</text><text transform="translate(${(ax+bx)/2},${(ay+cy)/2}) rotate(${-v})" y="-11">${labels[0]}</text><text transform="translate(${bx+22},${(ay+cy)/2}) rotate(-90)" font-size="16">${labels[1]}</text><text x="${(ax+bx)/2}" y="${ay+24}">${labels[2]}</text></g>`;
  guide='本图取正边长，a > 0';
  info('代换',math('x='+presets[id][p]),'比值 x/a',fmt([Math.sin(angle),Math.tan(angle),1/Math.cos(angle)][p]),'反向代回',['$\\cos t=\\dfrac{\\sqrt{a^2-x^2}}a$','$\\sin t=\\dfrac{x}{\\sqrt{a^2+x^2}}$','$\\tan t=\\dfrac{\\sqrt{x^2-a^2}}a$'][p]);
  holder.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="角 t 为 ${v} 度，斜边 ${labels[0]}，对边 ${labels[1]}，邻边 ${labels[2]}">${svg}</svg>`;holder.classList.remove('draggable')
 }else{
  let range=[-3.6,3.6,-3.3,3.3],curves=[],points=[],ext='',axis='',grid='',vx=true;
  const line=(f,c=blue,dash=false,lo=-Infinity,hi=Infinity,width=mobile?3:3.5)=>curves.push({f,c,dash,lo,hi,width});
  const point=(x,y,c=blue,label='',empty=false)=>points.push({x,y,c,label,empty});
  function refX(x){ext+=`<path d="M${X(x)} 0v${H}" stroke="${orange}" stroke-width="1.7" stroke-dasharray="6 5"/>`}
  const cubic=x=>x*x*x-3*x;
  let plotX,plotY,pointSlope;
  if(id==='derivative'&&graphState.secant){
   const f=[cubic,x=>x*x,Math.sin][p],a=.5,y=f(a),x=a+v;
   const slope=[3*a*a-3,2*a,Math.cos(a)][p],k=v?(f(x)-y)/v:slope;
   if(p===1)range=[-1.8,3.2,-1.3,4.6];
   if(p===2)range=[-3,4,-2,2];
   line(t=>y+slope*(t-a),orange,true);line(f);
   if(v>0)line(t=>y+k*(t-a),purple,false,undefined,undefined,2.5);
   point(a,y,blue,'P');if(v>.03)point(x,f(x),purple,v<.27?'':'Q');
   keys(math('f(x)='+presets.derivative[p]),'切线');
   legend+='<span><i style="background:#8063de"></i>割线</span>';
   info('割线斜率',v?fmt(k,4):'未定义','切线斜率',fmt(slope,4),'固定 P 的横坐标为 0.5',v?'把 h 调小，观察割线斜率怎样靠近导数。':'两点重合时差商没有定义，但极限就是切线斜率。');
   vx=false;
  }else if(id==='derivative'||id==='shape'){
   let f=[cubic,x=>x*x,Math.sin][p],m=[3*v*v-3,2*v,Math.cos(v)][p],y=f(v);
   if(p===1)range=[-3.5,3.5,-1.1,4.2];
   if(p===2)range=[-5,5,-2,2];
   if(id==='shape') {point(-1,2,blue,'极大');point(1,-2,blue,'极小')}
   let b=y-v*m;
   let eq='y='+(Math.abs(m)<.00001?trimN(b):(Math.abs(m-1)<.00001?'':Math.abs(m+1)<.00001?'-':trimN(m))+'x'+(Math.abs(b)<.00001?'':(b>0?'+':'')+trimN(b)));
   line(x=>y+m*(x-v),orange,false,undefined,undefined,mobile?2.4:2.7);line(f);
   plotX=v;plotY=y;pointSlope=m;if(id!=='shape'||Math.abs(Math.abs(v)-1)>.15)point(v,y,blue,'P');
   keys(math('f(x) = '+presets.derivative[p]),'切线');
   info('函数值 '+math('f(x_0)'),fmt(y),'斜率 '+math("f'(x_0)"),fmt(m),id==='shape'?'局部变化':'切线方程',id==='shape'?(m===0?v<0?'左增右减，极大值点':'左减右增，极小值点':m>0?'斜率为正，函数在附近递增。':'斜率为负，函数在附近递减。'):'$'+eq+'$')
  }
  if(id==='domain'){
   let f=[x=>Math.sqrt(x-v),x=>Math.log(x-v),x=>Math.abs(x-v)][p];range=[-5,5,-2,4];
   line(f);if(p!==1)point(v,0,blue,'A');
   keys(math('f(x)='+presets[id][p]),'分界位置');
   info('边界',fmt(v),'能否取到',['可以','不可以','可以'][p],'定义域',[`$[${v},+\\infty)$`,`$(${v},+\\infty)$`,'$\\mathbb{R}$'][p])
  }
  if(id==='property'){
   let f=[Math.sin,Math.cos,x=>x*x][p];range=p===2?[-4,4,-1,10]:[-6.8,6.8,-1.7,1.7];line(f);
   point(-v,f(-v),orange,'−x');point(v,f(v),blue,'x');keys(math(presets[id][p]),'对称点');
   info('f(x)',fmt(f(v)),'f(−x)',fmt(f(-v)),'对称性',p?'关于 y 轴对称，$f(-x)=f(x)$。':'关于原点对称，$f(-x)=-f(x)$。')
  }
  if(id==='compose'){
   let u=x=>2*x+1,f=[x=>u(x)**2,x=>Math.sin(u(x)),x=>Math.sqrt(u(x))][p];
   range=[-2.4,2.6,-2,p===0?28:6];
   line(u,orange,true);line(f);point(v,f(v),blue,'P');point(v,u(v),orange,'u');
   keys(math('f(2x+1)'),'内层 2x+1');
   info('内层 u',fmt(u(v)),'外层 f(u)',fmt(f(v)),'先内后外','先算 $u=2x+1$，再算 $'+presets[id][p]+'$。')
  }
  if(id==='sequence'){
   range=[-2,32,-1.3,1.3];line(x=>1/x,blue,false,1);line(x=>-1/x,blue,false,1);
   for(let i=1;i<=30;i++)point(i,(-1)**i/i,i===v?orange:purple,i===v?'n':'');
   keys('上下界 ±1/n','当前项');
   info('下界',fmt(-1/v),'上界',fmt(1/v), '夹逼准则','$a_n=(-1)^n/n$ 在两条曲线之间，最终趋近 0。')
  }
  if(id==='limit'||id==='equiv'||id==='hopital'){
   let a=id==='limit',h=id==='hopital';let f=a?x=>Math.exp(Math.sin(x)):h?x=>x-Math.sin(x):Math.sin,g=a?Math.sin:h?x=>x**3/6:x=>x;
   range=a?[-3,3,-1.6,3.1]:h?[-3.3,3.3,-4.8,4.8]:[-2.8,2.8,-2.4,2.4];
   line(g,orange,true);line(f);point(v,g(v),orange);point(v,f(v),blue,'P');
   keys(math(a?'e^{\\sin x}':h?'x-\\sin x':'\\sin x'),math(a?'\\sin x':h?'x^3/6':'x'));
   if(a) info('内层 sin x',fmt(g(v)),'外层结果',fmt(f(v)),'复合函数极限','内层趋近 0，指数函数在 0 处连续，因此极限为 1。');
   else info(h?'分子':'sin x',fmt(f(v),5),h?'分子 / x³':'sin x / x',v?fmt(f(v)/(h?v**3:v),5):'未定义','观察极限',h?'比值趋近 $1/6$。直接把 $\\sin x$ 换成 $x$ 会丢掉三阶项。':'比值趋近 1，注意在零点本身不能相除。')
  }
  if(id==='continuity'){
   line(x=>x+1);if(v!==1)point(0,1,blue,'',true);point(0,v,orange,'A');keys(math('x+1\\;(x\\ne0)'),'函数值');vx=false;
   info('左右极限',1,'函数值',fmt(v),'判断',v===1?'函数值与极限相同，在零点连续。':'极限存在，函数值与极限不等，是可去间断点。')
  }
  if(id==='breaks'){
   let f=[x=>.5*x+1,x=>x<0?-1:1,x=>1/x][p];
   line(f,blue,false,-4,-.00001);line(f,blue,false,.00001,4);
   if(p===0)point(0,1,blue,'',true);if(p===1){point(0,-1,blue,'',true);point(0,1,blue,'',true)}
   if(v)point(v,f(v),orange,'P');keys(presets.breaks[p],'观察点');
   info('左极限',['1','−1','−∞'][p],'右极限',['1','1','+∞'][p],'观察零点',['两侧极限相同，补上函数值 1 即可连续。','两侧极限存在但不相等。','两侧的函数值无界。'][p])
  }
  if(id==='chain'){
   range=[-3.5,3.5,-1.9,1.9];line(x=>v*x,orange);line(x=>Math.sin(v*x));point(0,0,blue,'P');keys(math('\\sin(kx)'),'原点切线');vx=false;
   info('内层导数',fmt(v),'原点斜率',fmt(v),'链式法则',`$f'(x)=${v}\\cos(${v===1?'':v}x)$`)
  }
  if(id==='higher'||id==='mean'){
   let b=id==='mean',x=b?v:1+v;
   range=b?[-1.5,3.5,-1,10]:[-1.5,2.5,-1,4.6];line(z=>z*z);
   if(b){line(z=>v*z,purple,true,0,v);line(z=>v*z-v*v/4,orange);point(0,0);point(v,v*v);point(v/2,v*v/4,orange,'ξ')}
   else{line(z=>2*z-1,orange);point(1,1);point(x,x*x,blue,'P');point(x,2*x-1,orange)}
   keys(math('x^2'),b?'平行切线':'线性近似');vx=b;
   info(b?'割线斜率':'实际增量 Δy',fmt(b?v:x*x-1),b?'中值点 ξ':'微分 dy',fmt(b?v/2:2*v),b?'平行的两条线':'近似误差',b?'在区间 $[0,b]$，取 $\\xi=b/2$ 时，切线与虚线所示的割线平行。':`$\\Delta y-dy=(\\Delta x)^2=${trimN(v*v)}$`)
  }
  if(id==='asymptote'){
   range=[-6,12,-7,10];let f=x=>2+7/(x-3);
   line(x=>2,orange,true);line(f,blue,false,-10,2.999);line(f,blue,false,3.001);
   if(v!==3)point(v,f(v),blue,'P');keys(math('\\frac{2x+1}{x-3}'),'渐近线');
   info('竖直','x = 3','水平','y = 2','当前函数值',v===3?'分母为零，函数无定义。':'$f(x)='+trimN(f(v))+'$')
  }
  if(id==='economy'){
   let f=x=>x*(10-x),m=10-2*v;range=[-1,11,-4,30];line(x=>f(v)+(x-v)*m,orange);line(f,blue,false,0,10);point(v,f(v),blue,'P');keys(math('R(q)=q(10-q)'),'边际收益');
   info('总收益',fmt(f(v)),'边际收益',fmt(m),'收益变化',m===0?'边际收益为零，总收益取最大值。':m>0?'在附近增加销量，总收益上升。':'在附近增加销量，总收益下降。')
  }
  if(id==='basic'){
   let f=[x=>x*x,Math.sin,x=>x**3][p];range=[-3.5,3.5,-4,5];for(let i=-3;i<=3;i++)line(x=>f(x)+i,'#b8d9ff',false,undefined,undefined,1.15);
   line(x=>f(x)+v);point(0,v,orange,'C');vx=false;keys('原函数族','纵截距');
   info('常数 C',fmt(v),'导数',math(presets[id][p]),'当前原函数','$F(x)='+['x^2','\\sin x','x^3'][p]+(v?(v>0?'+':'')+v:'')+'$')
  }
  let [x1,x2,y1,y2]=range;const X=x=>(x-x1)/(x2-x1)*W,Y=y=>(y2-y)/(y2-y1)*H,F=x=>Math.round(x*100)/100;
  const x0=X(0),y0=Y(0),tick=mobile?12:13;
  const tx=(x,y,t,c='#556274',size=tick,anchor='middle',font='inherit')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-family="${font}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  // Grid, axes, and all curves that don't depend on the slider stay mounted during dragging.
  const frame=graphState.frame,fresh=frame?.holder!==holder||frame.W!==W||frame.H!==H;
  if(fresh){
   const scale=(size,space)=>[.2,.5,1,2,5,10,20,50].find(s=>size*s>=space)||50;
   const dx=scale(W/(x2-x1),mobile?40:53),dy=scale(H/(y2-y1),32);
   const nx=W*dx/(x2-x1)<64?2:4,ny=H*dy/(y2-y1)<64?2:4;
   let major='',minor='';
   for(let i=Math.ceil(x1/dx*nx);i<=x2/dx*nx;i++){
    const x=X(i*dx/nx),d=`M${F(x)} 0V${H}`;
    if(i%nx)minor+=d;
    else{major+=d;if(i&&x>12&&x<W-23)axis+=tx(x,y0+18,fmt(i*dx/nx))}
   }
   for(let i=Math.ceil(y1/dy*ny);i<=y2/dy*ny;i++){
    const y=Y(i*dy/ny),d=`M0 ${F(y)}H${W}`;
    if(i%ny)minor+=d;
    else{major+=d;if(i&&y>22&&y<H-10)axis+=tx(x0-9,y+4,fmt(i*dy/ny),'#556274',tick,'end')}
   }
   grid=`<path d="${minor}" stroke="#f0f3f9"/><path d="${major}" stroke="#dfe7f2"/>`;
   axis+=`<path d="M0 ${y0}H${W-4}m-6 -3l6 3-6 3 M${x0} ${H}V4m-3 6l3-6 3 6" stroke="#8492a7" stroke-width="1.35" fill="none" stroke-linecap="round"/>`+tx(x0-10,y0+18,'0')+tx(W-13,y0-10,id==='sequence'?'𝑛':id==='economy'?'𝑞':'𝑥','#344459',17)+tx(x0+14,16,'𝑦','#344459',17);
  }
  if(id==='domain')refX(v);if(id==='asymptote')refX(3);
  let staticLines='';
  for(let {f,c,dash,lo,hi,width} of curves){
   const fixed=['property','compose','sequence','limit','equiv','hopital','continuity','breaks','higher','asymptote'].includes(id)
     ||(c===blue&&['derivative','shape','mean','economy'].includes(id))
     ||(id==='basic'&&c!==blue)||(graphState.secant&&c===orange);
   if(!fresh&&fixed)continue;
   let path='',move=true;
   const left=Math.max(x1,lo),right=Math.min(x2,hi);
   const straight=(c!==blue&&!fixed&&id!=='basic')||(id==='domain'&&p===2);
   if(straight){
    path=`M${F(X(left))} ${F(Y(f(left)))}`+(id==='domain'?`L${F(X(v))} ${F(y0)}`:'')+`L${F(X(right))} ${F(Y(f(right)))}`;
   }else{
    const samples=Math.ceil(X(right)-X(left));
    for(let i=0;i<=samples;i++){
     const x=left+(right-left)*i/samples,y=Y(f(x));
     if(!Number.isFinite(y)||Math.abs(y)>H*10){move=true;continue}
     path+=(move?'M':'L')+F(X(x))+' '+F(y);move=false
    }
   }
   const el=`<path d="${path}" stroke="${c}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${dash?'stroke-dasharray="7 6"':''}/>`;
   if(fixed)staticLines+=el;else svg+=el;
  }
  if(plotX!==undefined)svg+=`<path d="M${X(plotX)} ${y0}V${Y(plotY)}H${x0}" stroke="#619bed" stroke-dasharray="4 4" fill="none" stroke-width="1.3"/>`;
  let caption='';
  for(const {x,y,c,label,empty} of points){
   let a=X(x),b=Y(y);if(b<0||b>H)continue;
   const showCoords=label==='P'&&id==='derivative'&&!graphState.secant;
   if(label&&!empty)svg+=`<circle cx="${a}" cy="${b}" r="${showCoords?15:13}" fill="${c}" opacity=".15"/>`;
   svg+=`<circle cx="${a}" cy="${b}" r="${showCoords?7:!label&&id==='sequence'?3:6}" stroke-width="2.5" stroke="${empty?c:'white'}" fill="${empty?'white':c}"/>`;
   if(showCoords){
    const text=`P (${fmt(x,2)}, ${fmt(y)})`;
    const size=mobile?12:13,w=Math.min(W-12,Math.ceil(text.length*size*.57+17)),h=mobile?26:29;
    // Place the label off the tangent, with room for its halo and all coordinate digits.
    const clamp=(n,max)=>Math.max(6,Math.min(n,max-6));
    const right=a+16+w<=W-6&&(a-16-w<6||a<W*.70);
    const above=b>h+20&&(b+h+20>H||((pointSlope<0)===right));
    const left=clamp(right?a+16:a-w-16,W-w);
    let top=clamp(above?b-h-15:b+15,H-h);
    if(top<y0+20 && top+h>y0+3 && b>y0)top=clamp(y0+22,H-h);
    caption=`<g transform="translate(${F(left)} ${F(top)})" pointer-events="none"><rect width="${w}" height="${h}" rx="9" fill="#fff" stroke="#dbe7f7" style="filter:drop-shadow(0 2px 3px rgb(22 63 113 / 12%))"/><text x="${w/2}" y="${h/2+.5}" text-anchor="middle" dominant-baseline="middle" font-size="${size}" font-weight="600" style="font-variant-numeric:tabular-nums" fill="#0061cb">${text}</text></g>`;
   }else if(label)svg+=tx(a+(a>W-45?-18:17),b+(b<29?26:-12),label,c,16,'middle','Georgia,serif');
  }
  if(fresh){
   if((id==='derivative'||id==='shape')&&p===0&&!mobile)staticLines+=tx(X(2.06)+17,Y(2.16),'ƒ(x)',blue,18,'start','Georgia,serif');
   holder.innerHTML=`<svg aria-hidden="true" viewBox="0 0 ${W} ${H}">${grid}${axis}${staticLines}<g></g></svg>`;
   graphState.frame={holder,W,H,dynamic:holder.firstElementChild.lastElementChild};
  }
  graphState.frame.dynamic.innerHTML=ext+svg+caption;
  holder.classList.toggle('draggable',vx);graphState.map=vx?[x1,x2]:null;
  guide=vx?'在图中拖动观察点':'拖动滑块观察变化';
 }
 if(graphState.legend!==legend||graphState.root!==holder)$('#legend').innerHTML=legend;
 if(graphState.guide!==guide||graphState.root!==holder)$('#guide').innerHTML=ico('MousePointer2',14)+guide.replace('右侧','');
 if(graphState.root!==holder){
  $('#metrics').innerHTML='<div class="reads"><div><span></span><strong></strong></div><div><span></span><strong></strong></div></div><div class="eqn"><span></span><div></div></div>';
  graphState.readouts=[...$('#metrics').querySelectorAll('.reads>div>*, .eqn>*')];
  graphState.metrics=[];
  if(graphState.map){
   holder.tabIndex=0;
   holder.setAttribute('role','slider');
   holder.setAttribute('aria-label','图中'+graphState.label+'，可用方向键调整');
   holder.setAttribute('aria-valuemin',min);
   holder.setAttribute('aria-valuemax',max);
   holder.style.touchAction='pan-y pinch-zoom';
  }else if(graphState.frame){
   holder.setAttribute('role','img');
   holder.setAttribute('aria-label',graphState.label+'变化示意图');
   holder.setAttribute('aria-describedby','metrics');
  }
 }
 if(graphState.map){
  holder.setAttribute('aria-valuenow',v);
  holder.setAttribute('aria-valuetext',desc);
 }
 slider.setAttribute('aria-valuetext',desc);
 metrics.forEach((value,i)=>{
  if(value===graphState.metrics[i])return;
  const node=graphState.readouts[i];
  if(String(value).includes('<'))node.innerHTML=value;else node.textContent=value
 });
 Object.assign(graphState,{metrics,legend,guide,root:holder});
}
function setV(t){
 const s=graphState;
 const v=+Math.min(s.max,Math.max(s.min,s.min+Math.round((t-s.min)/s.step)*s.step)).toFixed(5);
 if(v!==s.v){s.v=v;redraw()}
}
function stopGraph(){
 if(anim==null)return;
 cancelAnimationFrame(anim);anim=null;
 const b=$('.toolplay');if(b){b.innerHTML=ico('Play',15)+'自动演示';b.setAttribute('aria-pressed','false')}
}
function startGraph(){
 if(anim!=null)return stopGraph();
 const g=graphState,incremental=mathScenes.includes(g.id),span=g.max-g.min;
 if(g.secant&&g.v===g.min)setV(g.max);
 if(incremental&&g.v===g.max)setV(g.min);
 if(g.secant||g.v===g.max)g.direction=-1;
 else if(g.v===g.min||incremental)g.direction=1;
 const b=$('.toolplay');b.innerHTML=ico('Pause',15)+'暂停演示';b.setAttribute('aria-pressed','true');
 let prev=0,elapsed=0,a=g.v;
 function loop(t){
  if(graphState!==g||!g.root?.isConnected)return stopGraph();
  const dt=prev?Math.min(68,t-prev):0;prev=t;
  if(incremental||gentleMotion.matches){
   elapsed+=dt;
   const delay=incremental?Math.min(1800,8000*g.step/span):450;
   if(elapsed>=delay){
    elapsed-=delay;
    a+=g.direction*(incremental?g.step:Math.max(g.step,span/24));
   }
  }else a+=dt*span*g.direction/8000;
  setV(a);
  if(a>=g.max||a<=g.min){
   if(dt&&(a>=g.max&&g.direction>0||a<=g.min&&g.direction<0)){
    if(incremental||g.secant||gentleMotion.matches)return stopGraph();
    a=g.v;g.direction*=-1;
   }
  }
  anim=requestAnimationFrame(loop)
 }
 anim=requestAnimationFrame(loop)
}
function bindGraph(){
 const d=$('#stage');if(!d)return;
 redraw();
 const range=$('#slider'),g=graphState;
 range.onpointerdown=stopGraph;
 range.oninput=e=>{stopGraph();setV(Number(e.target.value))};
 if(!g.map)return;
 d.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const step=g.step*(e.shiftKey?10:1);
  const values={ArrowRight:g.v+step,ArrowUp:g.v+step,ArrowLeft:g.v-step,ArrowDown:g.v-step,Home:g.min,End:g.max,PageUp:g.v+step*10,PageDown:g.v-step*10};
  if(!Object.hasOwn(values,e.key))return;
  e.preventDefault();stopGraph();setV(values[e.key])
 };
 let drag=null,raf=null;
 function apply(x){
  if(!drag||g!==graphState)return;
  const [lo,hi]=g.map;
  setV(lo+(x-drag.rect.left-drag.offset)*(hi-lo)/drag.rect.width);
 }
 function cancel(){
  if(raf!=null)cancelAnimationFrame(raf);
  raf=null;drag=null;
 }
 function move(e){
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.active){
   const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);
   if(Math.max(dx,dy)<8)return;
   if(dy>dx){cancel();return}
   drag.active=true
  }
  drag.latest=e.clientX;
  if(raf==null)raf=requestAnimationFrame(()=>{raf=null;if(drag)apply(drag.latest)})
 }
 d.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||g!==graphState)return;
  stopGraph();
  const rect=d.getBoundingClientRect(),[lo,hi]=g.map;
  const distance=e.clientX-rect.left-(g.v-lo)*rect.width/(hi-lo);
  const touch=e.pointerType==='touch';
  drag={id:e.pointerId,rect,x:e.clientX,y:e.clientY,active:!touch,offset:Math.abs(distance)<(touch?23:14)?distance:0};
  d.setPointerCapture(e.pointerId);
  if(!touch)apply(e.clientX)
 };
 d.onpointermove=move;
 d.onpointerup=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(drag.active||Math.abs(e.clientY-drag.y)<8)apply(e.clientX);
  cancel()
 };
 d.onlostpointercapture=d.onpointercancel=e=>{if(drag?.id===e.pointerId)cancel()};
}
