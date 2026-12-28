const Z=document.documentElement.lang.startsWith('zh'),$=document.getElementById('app'),
T=Z?{home:'首頁',pick:'選擇年份',latest:'最新主日',search:'搜尋日期、講題或經文',m:m=>m+'月',none:'找不到符合的主日',cancel:'崇拜取消',read:'閱讀經文（和合本）',outline:'講道大綱',nooutline:'這個主日沒有講道大綱。',yt:'在 YouTube 觀看',nov:'沒有影片'}
:{home:'Home',pick:'Choose a year',latest:'Latest Sunday',search:'Search date, title or scripture',m:m=>['January','February','March','April','May','June','July','August','September','October','November','December'][m-1],none:'No matching Sunday',cancel:'Service cancelled',read:'Read the passage (WEB)',outline:'Sermon outline',nooutline:'No sermon outline for this Sunday.',yt:'Watch on YouTube',nov:'No video'},
V={'影片':'Video','聖歌隊獻詩':'Choir Anthem','獻詩・獻樂':'Anthem & Offering Music','讀經・啟應':'Scripture Reading','完整崇拜':'Full Service','受難日禮拜':'Good Friday Service','禱告':'Prayer','敬拜讚美':'Praise','講道':'Sermon','禱告・敬拜讚美':'Prayer & Praise','敬拜讚美＋講道':'Praise & Sermon'};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const link=(href,cls,text,out)=>{const a=el('a',cls,text);a.href=href;if(out){a.target='_blank';a.rel='noopener'}return a};
const date=s=>s.d.slice(5).replace('-','/'),title=s=>s.x?T.cancel:(Z?s.t:s.te);
const card=s=>{const a=link('#d'+s.d,'card');a.append(el('b',null,s.d.replace(/-/g,'/')),el('span',null,title(s)),el('small',null,s.x?'':(Z?s.r:s.re)));return a};
const YEARS=[...new Set(DATA.map(s=>s.d.slice(0,4)))].reverse();
function home(){const i=el('input');i.type='search';i.placeholder=T.search;const g=el('div','months'),list=el('div');
YEARS.forEach(y=>g.append(link('#y'+y,'month',y)));
i.oninput=()=>{const q=i.value.trim().toLowerCase();g.hidden=!!q;list.replaceChildren();if(!q)return;
const f=DATA.filter(s=>[s.d.replace(/-/g,'/'),s.t,s.te,s.r,s.re].join(' ').toLowerCase().includes(q)).reverse();list.append(...(f.length?f.slice(0,100).map(card):[el('p',null,T.none)]))};
const last=[...DATA].reverse().find(s=>s.v&&s.v.length);$.append(el('h2',null,T.pick),i,g,list,link('#d'+last.d,'big',T.latest))}
function year(y){const g=el('div','months');for(let m=1;m<=12;m++){const k=y+'-'+String(m).padStart(2,'0');if(DATA.some(s=>s.d.startsWith(k)))g.append(link('#m'+k,'month',T.m(m)))}
$.append(link('#','back','‹ '+T.home),el('h2',null,y),g)}
function month(k){const y=k.slice(0,4),m=+k.slice(5);$.append(link('#y'+y,'back','‹ '+y),el('h2',null,y+' · '+T.m(m)),...DATA.filter(s=>s.d.startsWith(k)).map(card))}
function service(s){$.append(link('#m'+s.d.slice(0,7),'back','‹ '+s.d.slice(0,4)+' · '+T.m(+s.d.slice(5,7))),el('h2',null,title(s)),el('p','meta',s.d.slice(0,4)+'/'+date(s)+(s.x?'':[Z?s.p:s.pe,Z?s.r:s.re].filter(Boolean).map(x=>' · '+x).join(''))));
if(s.x)return;const box=el('div','video'),bar=el('div','bar'),yt=el('p');
const show=(v,b)=>{[...bar.children].forEach(x=>x.classList.toggle('on',x===b));const u='https://youtu.be/'+v[1];yt.replaceChildren(link(u,'ext',T.yt+' ↗',true));
if(location.protocol==='file:'){const a=link(u,'thumb',null,true),im=el('img');im.src='https://i.ytimg.com/vi/'+v[1]+'/hqdefault.jpg';im.alt=T.yt;a.append(im);box.replaceChildren(a);return}
const f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+v[1];f.title=Z?v[0]:(V[v[0]]||v[0]);f.allow='encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';box.replaceChildren(f)};
s.v.forEach(v=>{const b=el('button',null,(Z?v[0]:V[v[0]]||v[0])+(s.v.filter(x=>x[0]===v[0]).length>1?' '+(s.v.filter(x=>x[0]===v[0]).indexOf(v)+1):''));b.onclick=()=>show(v,b);bar.append(b)});
if(s.v.length){$.append(box,bar,yt);const k=Math.max(0,s.v.findIndex(v=>v[0].includes('講道')));show(s.v[k],bar.children[k])}else $.append(el('p',null,T.nov));
if(s.r)$.append(link('https://www.biblegateway.com/passage/?search='+encodeURIComponent(s.re)+'&version='+(Z?'CUV':'WEB'),'big',T.read,true));
$.append(el('h3',null,T.outline));let L=Z?s.z:s.e;
if(!Z&&L.length<s.z.length*0.4){$.append(el('p','meta','The outline for this Sunday is mainly in Chinese.'));L=s.z}
if(!L.length)$.append(el('p',null,T.nooutline));
L.forEach(t=>$.append(el('p',/^([一二三四五六七八九十]+[、.]|[IVX]+\.|\d\.|引言|結[語論]|Introduction|Conclusion|帶回家|Questions)/.test(t)?'head':'line',t)))}
function route(){const h=location.hash.slice(1);$.replaceChildren();document.getElementById('lang').href=(Z?'en.html':'index.html')+location.hash;
const s=h[0]==='d'&&DATA.find(x=>x.d===h.slice(1));if(s)service(s);else if(/^m\d{4}-\d\d$/.test(h))month(h.slice(1));else if(/^y\d{4}$/.test(h))year(h.slice(1));else home();window.scrollTo(0,0)}
let big=0;try{big=+localStorage.getItem('size')||0}catch(e){}
const size=()=>document.documentElement.style.fontSize=[18,22,26][big]+'px';size();
document.getElementById('size').onclick=()=>{big=(big+1)%3;size();try{localStorage.setItem('size',big)}catch(e){}};
addEventListener('hashchange',route);route();