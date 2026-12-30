/* 전투 진행판: 턴이 움직이는 동안 아래 칸에 누가 누구에게 무엇을 했고 어떻게 되었는지를 차례대로 적는다.
   사건 목록(ev)을 행동 단위의 줄로 묶어 둔 뒤, 화면이 그 사건에 이를 때마다 결과를 채운다. 턴이 끝나면 같은 줄을 '지난 턴'에서 다시 볼 수 있다 */
const Flow=(()=>{
let rows=[],of=[],box=null,at=-1,tot=null,says=[],sat=0;
const nm=u=>u.id=='me'?'나':sName(u),face=u=>`<i class="fc ${u.side?'en':''}">${u.sp1||A.foe(u.id,G)?A.bust(A.foe(u.id,G)):''}</i>`,ic=k=>k&&k.sin?`<i class="fk" style="--c:${SIN[k.sin][1]}">${skHx(k)}</i>`:'';
function make(ev,us,s0){rows=[];of=[];at=-1;const by=id=>us.find(u=>u.uid==id);let cur=null,prev=s0;const put=r=>(rows.push(r={hurt:{},tag:[],...r}),cur=r);
 ev.forEach((e,i)=>{
  if(e.k=='clash')put({k:'cl',a:by(e.a),b:by(e.b),sa:e.sa,sb:e.sb,w:e.w});
  else if(e.k=='atk'){if(!(cur&&cur.k=='cl'&&!cur.hit&&(cur.w?cur.a:cur.b).uid==e.a))put({k:'at',a:by(e.a),b:by(e.t),sa:e.sk});cur.hit=1}
  else if(e.k=='gim')put({k:'gm',x:e.x,bad:e.bad});
  /* 출혈은 때리는 사람이 때리는 도중에 입는다. 나머지는 턴이 끝날 때 한꺼번에 들어온다 */
  else if(e.k=='dot'){const own=cur&&e.st=='bleed'&&cur.hit&&(cur.k=='at'||cur.k=='cl')&&[cur.a.uid,cur.b.uid].includes(e.u);if(!own&&!(cur&&(cur.k=='st'||cur.k=='gm'&&e.st=='gim')))put({k:'st',x:e.st=='gim'?'강적의 규칙으로 받은 피해':'턴이 끝날 때'})}
  else if(!cur)put({k:'st',x:'턴 시작'});
  const r=cur;of[i]=rows.length-1;
  if(e.k=='evade')r.tag.push([i,`${nm(by(e.t))} 회피`]);if(e.k=='stag')r.tag.push([i,`${nm(by(e.u))} 흐트러짐`,'bad']);if(e.k=='death')r.tag.push([i,`${nm(by(e.u))} 쓰러짐`,'bad']);
  if(e.s){for(const u in e.s){const p=prev&&prev[u],d=p?p.hp-e.s[u].hp:0;if(d>0&&by(u))(r.hurt[u]=r.hurt[u]||[]).push([i,d])}prev=e.s}});
 /* 때렸는데 보여 줄 결과가 없는 줄에는 막혔다고 적는다 */
 tot={us,by};return rows}
const sum=(n=1e9)=>{let o=0,i=0,w=0,l=0;for(const r of rows){for(const u in r.hurt)for(const[k,d]of r.hurt[u])if(k<n)tot.by(u).side?o+=d:i+=d;if(r.k=='cl'&&of.lastIndexOf(rows.indexOf(r))<n){const us=r.a.side?!r.w:r.w;us?w++:l++}}return{o,i,w,l}};
const res=(r,n)=>{const L=[];if(r.k=='cl'){const us=r.a.side?!r.w:r.w;L.push(`<b class="${us?'g':'r'}">합 ${us?'승리':'패배'}</b>`)}for(const u in r.hurt){const d=r.hurt[u].filter(x=>x[0]<n).reduce((s,x)=>s+x[1],0),t=tot.by(u);if(d)L.push(`<span class="${t.side?'g':'r'}">${esc(nm(t))} 체력 -${d}</span>`)}for(const[k,x,c]of r.tag)if(k<n)L.push(`<span class="${c||''}">${esc(x)}</span>`);if(!Object.keys(r.hurt).length&&!r.tag.length&&(r.k=='at'||r.k=='cl')&&r.hit)L.push('<span>피해 없음</span>');return L.join(' ')};
const row=(r,i,n)=>{const last=of.lastIndexOf(i),st=n>last?'done':of.indexOf(i)<n?'now':'yet';if(r.k=='gm'||r.k=='st')return st=='yet'?'<div hidden></div>':`<div class="fr ${st} ${r.k}" data-i="${i}"><p>${r.k=='gm'?`<b class="${r.bad?'r':'g'}">규칙</b> `:''}${esc(r.x)}</p><small>${res(r,n)}</small></div>`;
 /* 우리 편을 늘 왼쪽에 둔다 */
 const flip=r.a.side&&!r.b.side,L=flip?r.b:r.a,R=flip?r.a:r.b,kl=flip?r.sb:r.sa,kr=flip?r.sa:r.sb,mid=r.k=='cl'?'<u class="x">합</u>':`<u>${flip?'←':'→'}</u>`,hid=st=='yet'&&B&&B.hide;
 return`<div class="fr ${st}" data-i="${i}">${face(L)}<span class="l"><b>${esc(nm(L))}</b><small>${kl?esc(kl.n):''}</small></span>${mid}<span class="r"><b>${esc(nm(R))}</b><small>${kr?hid?'보이지 않는 공격':esc(kr.n):''}</small></span>${face(R)}<em>${st=='yet'?'':st=='now'&&n<=of.indexOf(i)+1&&r.k=='cl'?'겨루는 중':res(r,n)||(st=='now'?'공격 중':'')}</em></div>`};
function head(n){const s=sum(n),e=box.querySelector('.fh');e.innerHTML=`<b>이번 턴</b><span class="fdmg"><span>준 피해 <strong class="g">${s.o}</strong></span> <span>받은 피해 <strong class="r">${s.i}</strong></span></span>`}
/* 아래 칸 위에 똑같은 크기로 얹는다: 무대의 크기가 흔들리지 않는다 */
function open(sy){says=sy||[];sat=0;const c=$('.con');box=document.createElement('div');box.className='flow';/* 말풍선은 무대가 아니라 이 칸의 정해진 자리에만 나온다. 말이 없을 때도 자리는 비워 두어 줄이 움직이지 않는다 */box.innerHTML='<div class="fh"></div><div class="fl_"></div><div class="fsay" aria-live="polite"></div>';c.append(box);place();const l=box.querySelector('.fl_');l.innerHTML=rows.map((r,i)=>row(r,i,0)).join('');head(0)}
function place(){let t=1e9,b=0,l=1e9,r=0;for(const e of document.querySelectorAll('.con .info,.con .tl,.con .sm,.con .mates,.con .low_')){const z=e.getBoundingClientRect();if(!z.height||z.top<$('.con').getBoundingClientRect().top-2)continue;t=Math.min(t,z.top);b=Math.max(b,z.bottom);l=Math.min(l,z.left);r=Math.max(r,z.right)}Object.assign(box.style,{left:l+'px',top:t-5+'px',width:r-l+'px',height:b-t+11+'px'})}
/* n 번째 사건이 시작될 때 부른다. 그 앞까지의 결과가 줄에 적힌다 */
function step(n){if(!box)return;const i=of[Math.min(n,of.length-1)],l=box.querySelector('.fl_');for(let j=Math.max(0,Math.min(at,i));j<=i;j++){const h=document.createElement('div');h.innerHTML=row(rows[j],j,n<of.length?n+1e-6:1e9);l.children[j].replaceWith(h.firstChild)}
 at=i;talk(n);const e=l.children[i];if(e)l.scrollTop=Math.max(0,e.offsetTop-l.clientHeight*.4);head(n)}
/* 앞의 말을 읽을 틈이 없으면 뒤의 말은 건너뛴다 */
function talk(n){let q=null;while(says.length&&says[0].i<=n)q=says.shift();if(!q||!box)return;const now=Date.now();if(sat&&now-sat<1700/M.spd)return;sat=now;const e=box.querySelector('.fsay');e.innerHTML=`<div class="by">${face(q.u)}<p><b style="color:color-mix(in srgb,${A.of(q.u.id,G).sg} 55%,#fff)">${esc(nm(q.u))}</b> <span>${esc(q.x)}</span></p></div>`;fitTx(e.querySelector('p'),e.querySelector('p'),11)}
function close(){if(box)box.remove();box=null;const s=sum();return{o:s.o,i:s.i,w:s.w,l:s.l,h:rows.map((r,i)=>row(r,i,1e9)).join('')}}
return{make,open,step,close,place,on:()=>!!box}})();
