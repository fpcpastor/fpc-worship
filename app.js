const Z=document.documentElement.lang.startsWith('zh'),$=document.getElementById('app'),
T=Z?{home:'首頁',pick:'選擇年份',latest:'最新主日',search:'搜尋日期、講題或經文',m:m=>m+'月',none:'找不到符合的主日',cancel:'崇拜取消',read:'閱讀經文（和合本）',outline:'講道大綱',nooutline:'這個主日沒有講道大綱。',yt:'在 YouTube 觀看',nov:'沒有影片'}
:{home:'Home',pick:'Choose a year',latest:'Latest Sunday',search:'Search date, title or scripture',m:m=>['January','February','March','April','May','June','July','August','September','October','November','December'][m-1],none:'No matching Sunday',cancel:'Service cancelled',read:'Read the passage (WEB)',outline:'Sermon outline',nooutline:'No sermon outline for this Sunday.',yt:'Watch on YouTube',nov:'No video'},
V={'影片':'Video','追思聚會':'Memorial Service','追思禮拜':'Memorial Service','追思影集':'Memorial Video','教會活動':'Church Activity','教會聚會':'Church Gathering','教會排練':'Rehearsal','講道片段':'Sermon Excerpt','講台報告':'Announcements','講台信息':'Pulpit Message','禮拜堂':'Chapel','禮拜堂鋼琴':'Chapel Piano','音樂發表會':'Recital','主日活動':'Church Activity','主日禮拜':'Worship Service','聖禮':'Sacrament','講台分享':'Pulpit Sharing','聖歌隊獻詩':'Choir Anthem','獻詩・獻樂':'Anthem & Offering Music','讀經・啟應':'Scripture Reading','完整崇拜':'Full Service','受難日禮拜':'Good Friday Service','禱告':'Prayer','敬拜讚美':'Praise','講道':'Sermon','禱告・敬拜讚美':'Prayer & Praise','敬拜讚美＋講道':'Praise & Sermon'};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const link=(href,cls,text,out)=>{const a=el('a',cls,text);a.href=href;if(out){a.target='_blank';a.rel='noopener'}return a};
const date=s=>s.d.slice(5).replace('-','/'),title=s=>s.x?T.cancel:(Z?s.t:s.te),vname=v=>Z?v[0]:V[v[0]]||v[0];
const main=s=>(s.v||[]).find(v=>v[0].includes('講道'))||(s.v||[])[0];
// YouTube thumbnail over a painted backdrop; the backdrop stays if the picture cannot load
const pic=(v,cls)=>{const f=el('span','pic '+(cls||''));f.append(el('i','cross'));if(v){const im=el('img');im.loading='lazy';im.alt='';im.src='https://i.ytimg.com/vi/'+v[1]+'/'+(cls==='hero'?'hqdefault':'mqdefault')+'.jpg';im.onerror=()=>im.remove();f.append(im,el('i','play'))}return f};
const card=s=>{const a=link('#d'+s.d,'card'),t=el('span','info');t.append(el('b',null,s.d.replace(/-/g,'/')),el('span','name',title(s)),el('small',null,s.x?'':(Z?s.r:s.re)));a.append(pic(main(s)),t);return a};
const tile=(href,label,list)=>{const a=link(href,'tile'),s=[...list].reverse().find(main),t=el('span','label');const c=list.filter(s=>!s.o).length;t.append(el('b',null,label),el('small',null,c+(Z?' 個主日':c===1?' Sunday':' Sundays')));a.append(pic(s&&main(s)),t);return a};
const grid=items=>{const g=el('div','grid');g.append(...items);return g};
const nav=(...b)=>{const n=el('nav','nav');n.append(link('#','back home','⌂ '+T.home),...b.map(x=>link(x[0],'back','‹ '+x[1])));return n};
const YEARS=[...new Set(DATA.map(s=>s.d.slice(0,4)))].reverse();
function home(){const i=el('input');i.type='search';i.placeholder=T.search;const list=el('div','results'),rest=el('div','home-cols'),years=el('section');
const last=[...DATA].reverse().find(s=>!s.o&&main(s)),hero=link('#d'+last.d,'feature'),t=el('span','info');
t.append(el('em',null,T.latest),el('span','name',title(last)),el('small',null,[last.d.replace(/-/g,'/'),Z?last.r:last.re].filter(Boolean).join(' · ')));hero.append(pic(main(last),'hero'),t);
years.append(el('h2','rule',T.pick),grid(YEARS.map(y=>tile('#y'+y,y,DATA.filter(s=>s.d.startsWith(y))))));rest.append(hero,years);
i.oninput=()=>{const q=i.value.trim().toLowerCase();rest.hidden=!!q;list.replaceChildren();if(!q)return;
const f=DATA.filter(s=>[s.d.replace(/-/g,'/'),s.t,s.te,s.r,s.re].join(' ').toLowerCase().includes(q)).reverse();list.append(f.length?grid(f.slice(0,60).map(card)):el('p',null,T.none))};
$.append(i,list,rest)}
function year(y){const m=[];for(let n=1;n<=12;n++){const k=y+'-'+String(n).padStart(2,'0'),l=DATA.filter(s=>s.d.startsWith(k));if(l.length)m.push(tile('#m'+k,T.m(n),l))}
const n=nav();n.append(el('b','yr',y));$.append(n,grid(m))}
function month(k){const y=k.slice(0,4),m=+k.slice(5);$.append(nav(['#y'+y,y]),el('h2','rule',y+' · '+T.m(m)),grid(DATA.filter(s=>s.d.startsWith(k)).map(card)))}
function service(s){const y=s.d.slice(0,4);const head=el('div','day-head'),cols=el('div','day-cols'),left=el('div','play-col');$.append(head);head.append(nav(['#y'+y,y],['#m'+s.d.slice(0,7),T.m(+s.d.slice(5,7))]),el('h2','title',title(s)),el('p','meta',s.d.slice(0,4)+'/'+date(s)+(s.x?'':[Z?s.p:s.pe,Z?s.r:s.re].filter(Boolean).map(x=>' · '+x).join(''))));
if(s.x)return;cols.append(left);$.append(cols);const box=el('div','video'),bar=el('div','bar'),yt=el('p','yt');
const embed=v=>{const f=el('iframe');f.src='https://www.youtube-nocookie.com/embed/'+v[1]+'?autoplay=1';f.title=vname(v);f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';box.replaceChildren(f)};
const show=(v,b)=>{[...bar.children].forEach(x=>x.classList.toggle('on',x===b));const u='https://youtu.be/'+v[1];yt.replaceChildren(link(u,'ext',T.yt+' ↗',true));
const a=link(u,'poster',null,true);a.title=T.yt;a.append(pic(v,'hero'));if(location.protocol!=='file:')a.onclick=e=>{e.preventDefault();embed(v)};box.replaceChildren(a)};
s.v.forEach(v=>{const same=s.v.filter(x=>x[0]===v[0]),b=el('button');b.append(pic(v),el('span',null,vname(v)+(same.length>1?' '+(same.indexOf(v)+1):'')));b.onclick=()=>show(v,b);bar.append(b)});
if(s.v.length){left.append(box,yt);bar.classList.toggle('many',s.v.length>5);cols.append(bar);const k=Math.max(0,s.v.indexOf(main(s)));show(s.v[k],bar.children[k])}else{left.append(el('p',null,T.nov));cols.classList.add('solo')}
if(s.r)left.append(link('https://www.biblegateway.com/passage/?search='+encodeURIComponent(s.re)+'&version='+(Z?'CUV':'WEB'),'big',T.read,true));
if(s.o)return;const o=el('section','outline');o.append(el('h3','rule',T.outline));let L=Z?s.z:s.e;
if(!Z&&L.length<s.z.length*0.4){o.append(el('p','meta','The outline for this Sunday is mainly in Chinese.'));L=s.z}
if(!L.length)o.append(el('p',null,T.nooutline));
L.forEach(t=>o.append(el('p',/^([一二三四五六七八九十]+[、.]|[IVX]+\.|\d\.|引言|結[語論]|Introduction|Conclusion|帶回家|Questions)/.test(t)?'head':'line',t)));left.insertBefore(o,left.querySelector('.big'))}
function route(){const h=location.hash.slice(1);$.replaceChildren();const pg=/^d/.test(h)?'day':/^m\d/.test(h)?'month':/^y\d/.test(h)?'year':'home';document.body.className='is-'+pg;document.getElementById('lang').href=(Z?'en.html':'index.html')+location.hash;
const s=h[0]==='d'&&DATA.find(x=>x.d===h.slice(1));if(s)service(s);else if(/^m\d{4}-\d\d$/.test(h))month(h.slice(1));else if(/^y\d{4}$/.test(h))year(h.slice(1));else home();window.scrollTo(0,0)}
let big=0;try{big=+localStorage.getItem('size')||0}catch(e){}
const size=()=>{const w=innerWidth,h=innerHeight,k=Math.min(w,h)<600?.82:Math.max(1,Math.min(w/1920,h/950));document.documentElement.style.fontSize=[18,22,26][big]*k+'px'};size();addEventListener('resize',size);
document.getElementById('size').onclick=()=>{big=(big+1)%3;size();try{localStorage.setItem('size',big)}catch(e){}};
addEventListener('hashchange',route);route();