/* 전투 규칙. 화면을 전혀 모르는 순수 로직이라 그대로 시뮬레이션할 수 있다 */
const E={rng:Math.random};
E.clone=o=>JSON.parse(JSON.stringify(o));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pick=a=>a[Math.floor(E.rng()*a.length)],rint=(a,b)=>a+Math.floor(E.rng()*(b-a+1));

/* ===== 인격 조립 ===== */
E.cost=k=>k.b+Math.ceil(k.c*k.p*.6)+(BUILD.coin[k.c]??20)+k.e.reduce((s,e)=>s+EFFECT[e].c(k.c),0);
E.budget=(i,lv)=>BUILD.budget[i]+Math.floor((lv-1)/2);
E.buildSkill=(k,kw,type)=>{const o=S(k.n,k.sin,type,k.b,k.c,k.p,...k.e.flatMap(e=>EFFECT[e].f(kw)));const w=k.e.reduce((s,e)=>s+(EFFECT[e].w||0),0);if(w)o.w=w;return o};
E.scaleP=(p,g,h=1)=>{const f=(1+(g-1)*.5)*h,m={};for(const k in p.m)m[k]=k=='hp'?Math.round(p.m[k]*f):Math.abs(p.m[k])<1?Math.round(p.m[k]*f*100)/100:Math.floor(p.m[k]*f);
 return{n:p.n,m,cond:p.cond,on:p.on.map(s=>{const a=s.split(':');if(a[2]!==undefined&&+a[2])a[2]=Math.round(+a[2]*f);return a.join(':')})}};
/* 파편 기술은 몸의 레벨을 따라 자란다. 조립 점수가 느는 속도와 같다 */
E.shardSkill=(s,lv=1)=>{const d=SHARD[s.id],k=E.clone(d.sk);k.b+=s.g-1+Math.min(4,Math.floor((lv-1)/2));k.p+=s.g-1;k.shard=1;return k};
/* 투영: 소속, 무기, 수비, 약점, 기술을 통째로 바꿔 입는다. 더해지는 것은 없고, 기술 점수는 본체보다 1 낮으며, 파편은 패시브의 절반만 듣는다(기술은 나오지 않는다). 가장 강한 것은 언제나 직접 키운 몸이다 */
E.PCUT=1;
/* 급이 있는 자리는 높을수록 점수를 더 얹어 준다. i=기술 번호 */
E.bud=(i,lv,fac)=>{const f=FACTION[fac],t=f&&f.seat;return E.budget(i,lv)-E.PCUT+(t?SRANK[t][0]+E.PCUT+(SFIX[fac]||0):0)};
/* 점수를 남기지 않고 채운다: 코인 위력 둘에 기본 위력 하나 꼴 */
E.grow=(k,max,cap=1)=>{for(let n=0;n<90;n++){const p={...k,p:k.p+1},b={...k,b:k.b+1},ok=q=>E.cost(q)<=max&&(!cap||q.b<=BUILD.maxB&&q.p<=BUILD.maxP),l=k.b>k.p?[p,b]:[b,p],q=l.find(ok);if(!q)break;k.p=q.p;k.b=q.b}return k};
/* 자리마다 정해진 기술과 E.G.O. 몸의 레벨을 따라 자란다 */
E.seatSk=(f,sin,type,lv)=>{const s=SEAT[f],k=E.grow({b:3,c:s.sk.c,p:2,e:[]},E.budget(2,lv)+SRANK[s.t][0]+SRANK[s.t][2],0),o=S(s.sk.n,sin,type,k.b,k.c,k.p,...s.sk.fx);if(s.sk.w)o.w=s.sk.w;o.seat=1;return o};
E.trim=(k,i,lv,fac)=>{while(E.cost(k)>E.bud(i,lv,fac)&&k.b>1)k.p>2?k.p--:k.b--;return k};
E.proj=G=>G.pon?(G.proj||[]).find(p=>p.k==G.pon):null;
E.view=G=>{const p=E.proj(G);return p?{...G,fac:p.fac,wp:p.wp,def:p.def,weak:p.weak,sk:p.sk,pv:1,look:{...G.look,...p.look}}:G};
E.playerDef=(G,base)=>{if(!base)G=E.view(G);const f=FACTION[G.fac],type=WEAPON[G.wp][1];
 const sk=G.sk.map(k=>E.buildSkill(k,f.kw,type)),pas=[f.p],seat=f.seat?SEAT[G.fac]:null;if(f.p2)pas.push(f.p2);if(seat)sk[2]=E.seatSk(G.fac,G.sk[2].sin,type,G.lv);
 /* 파편은 언제나 효과와 기술을 함께 준다. 같은 번호를 바꾸는 파편이 둘 이상이면 그 번호에서 번갈아 나온다.
    다른 인격일 때는 효과가 절반이고, 기술은 그 인격의 기술만 나온다 */
 const at={};for(const s of G.on){pas.push(E.scaleP(SHARD[s.id].p,s.g,G.pv?.5:1));if(G.pv)continue;const t=SHARD[s.id].t,k=E.shardSkill(s,G.lv);if(at[t]){k.slot=t;sk.push(k)}else{at[t]=1;sk[t]=k}}
 const res=[1,1,1];res[{slash:0,pierce:1,blunt:2}[type]]=.75;res[{slash:1,pierce:2,blunt:0}[type]]=1.25;
 const col=G.sk[2].sin;
 return{id:'me',n:G.name,hp:92+f.hp+G.stat.hp*5,spd:[2+Math.floor(G.stat.spd/2),5+Math.ceil(G.stat.spd/2)],res,strong:G.sk[1].sin,weak:G.weak,sk,def:D(...{guard:['버티기','guard',9,8],evade:['비켜서기','evade',4,9],counter:['되받아치기','counter',5,7]}[G.def]),sp0:G.stat.sp*2,
  ego:seat?EGO(seat.ego[0],col,type,15+Math.round(seat.t*1.5),2,8+seat.t,{[G.sk[0].sin]:1,[G.sk[1].sin]:1,[col]:2},15,1,...seat.ego[1]):EGO('열네 번째 침',col,type,15,2,8,{[G.sk[0].sin]:1,[G.sk[1].sin]:1,[col]:2},15,1,E.kwSafe(f.kw)),ps:pas}};
E.kwSafe=kw=>({shield:'use:*shield:10',poise:'use:@poise:5:3',charge:'use:@charge:0:6'}[kw]||`hit:${kw}:3:2`);

/* ===== 유닛 ===== */
let uid=0;
E.unit=(d,side,lv,o={})=>{const ps=[...(d.ps||[]),...(d.p?(Array.isArray(d.p)?d.p:[d.p]):[]),...(o.ps||[])];
 const u={uid:++uid,id:o.id||d.id,n:d.n,side,lv,look:d.look||d.id,spd:d.spd,res:d.res,sr:d.sr||{},sp:0,sh:0,sk:d.sk,def:d.def,ego:d.ego,ps,nosp:d.nosp,boss:d.boss,d,st:{},b:{},nb:{},stag:0,th:d.boss?[.7,.4,.15]:side?[.4]:[.6,.25],dead:0};
 let hp=(side?d.hp*(1+(lv-1)*.045):d.hp+(lv-1)*4)*(o.hpm||1);hp+=ps.reduce((s,p)=>s+(p.m.hp||0),0);u.max=u.hp=Math.round(hp);
 if(d.strong)u.sr={...u.sr,[d.strong]:.75};if(d.weak)u.sr={...u.sr,[d.weak]:1.5};
 u.sp=clamp((d.sp0||0)+(o.sp||0),-45,45);if(o.hp!==undefined)u.hp=clamp(Math.round(u.max*o.hp),1,u.max);u.th=u.th.filter(t=>u.hp/u.max>t);
 return u};
const alive=u=>!u.dead,canAct=u=>!u.dead&&!u.stag&&!u.dan;

E.battle=(allies,foes,o={})=>{const B={al:allies,en:foes,turn:0,res:{},ev:[],over:0,ord:0,o};E.B=B;B.dt=allies.find(u=>u.dan)||null;B.tk={dh:0,ego:0,def:0,stg:0,sins:{}};B.ache=0;B.pains=[];B.pow0=o.pain||0;B.trust=o.trust||{};B.cred=o.cred||0;B.known=o.known||0;if(o.gim)B.g={k:o.gim,s:{},o:{},r:{},u:foes.find(f=>f.id==o.gim)||foes[0]};for(const k in SIN)B.res[k]=0;
 for(const u of allies){u.deck=[];u.hand=u.dan?[]:[E.draw(u),E.draw(u)]}
 for(const u of [...allies,...foes])E.on(B,u,'battle');E.start(B);return B};
E.draw=u=>{if(!u.deck.length){u.deck=[0,0,0,1,1,2];for(let i=5;i;i--){const j=Math.floor(E.rng()*(i+1));[u.deck[i],u.deck[j]]=[u.deck[j],u.deck[i]]}if(u.sk.some(k=>k.slot!==undefined)){const r=u.rt=u.rt||{};u.deck=u.deck.map(i=>{const v=[i,...u.sk.map((k,j)=>k.slot===i?j:-1).filter(j=>j>=0)];r[i]=(r[i]||0)+1;return v[(r[i]-1)%v.length]})}}return u.deck.pop()};
/* 한 번호에서 나오는 기술들 */
E.slotSk=(d,i)=>[d.sk[i],...d.sk.slice(3).filter(k=>k.slot===i)];
E.ok=(c,u,t,B)=>{if(!c)return true;if(c=='boss')return!!(t&&t.boss);if(c=='faster')return!!(t&&(u.cs||0)>(t.cs||0));if(c=='debuff')return!!(t&&(['burn','bleed','tremor','rupture','sink'].some(k=>t.st[k])||['bind','frag','para'].some(k=>t.b[k]>0)));if(c=='bigger')return!!(t&&t.max>u.max);if(c=='tsp')return!!(t&&(t.nosp||t.sp<0));if(c=='fallen')return!!(E.B&&(u.side?E.B.en:E.B.al).some(x=>x.dead));if(c.startsWith('t:'))return!!(t&&t.st[c.slice(2)]);
 const m=c.match(/(\w+)([<>])(-?\d+)/),v=m[1]=='hp'?u.hp/u.max*100:u.sp;return m[2]=='<'?v<+m[3]:v>+m[3]};
E.mod=(u,k,t)=>u.ps.reduce((s,p)=>s+(p.m[k]&&E.ok(p.cond,u,t)?p.m[k]:0),0);
E.on=(B,u,w,t)=>{if(u.dead)return;for(const p of u.ps)if(E.ok(p.cond,u,t,B)||p.cond&&p.cond.startsWith('t:'))for(const f of p.on)if(f.startsWith(w+':'))E.fx(B,f,u,t)};
E.fx=(B,f,u,t)=>{const a=f.split(':');let k=a[1],x=+a[2]||0,y=+a[3]||0,who=[t],now=0;
 if(k=='lead'){const l=(u.side?B.en:B.al).filter(alive)[0];if(l)E.buff(l,'pow',x,1);return}
 if(k[0]=='@'){who=[u];k=k.slice(1)}else if(k[0]=='*'){who=(u.side?B.en:B.al).filter(alive);k=k.slice(1)}else if(k[0]=='?'){const l=(u.side?B.al:B.en).filter(alive);who=l.length?[pick(l)]:[];k=k.slice(1)}
 if(k[0]=='!'){now=1;k=k.slice(1)}
 for(const v of who){if(!v||v.dead)continue;
  if(STN_[k])E.st(v,k,x,y);else if(BF[k])E.buff(v,k,x,now);
  else if(k=='sp')E.sp(v,x);else if(k=='shield')v.sh+=x;
  else if(k=='heal')v.hp=Math.min(v.max,v.hp+Math.round(v.max*x/100));
  else if(k=='burst'&&v.st.tremor){v.th=v.th.map((h,i)=>i==0?Math.min(.98,h+v.st.tremor.p/v.max):h);E.log(B,{k:'txt',u:v.uid,x:'진동 폭발'});if(--v.st.tremor.c<=0)delete v.st.tremor;E.chkStag(B,v)}}};
E.st=(u,k,p,c)=>{const s=u.st[k]||(u.st[k]={p:0,c:0});s.p=clamp(s.p+p,k=='charge'?0:1,99);s.c=clamp(s.c+c,1,k=='charge'?20:99)};
E.buff=(u,k,x,now)=>{const o=now?u.b:u.nb;o[k]=Math.min(10,(o[k]||0)+x)};
E.sp=(u,x)=>{if(!u.nosp)u.sp=clamp(u.sp+x,-45,45)};
E.head=u=>clamp(50+(u.nosp?0:u.sp),5,95)/100;

/* 이름이 같은 적이 둘 이상이면 번호를 붙여 구분한다. 한번 붙은 번호는 혼자 남아도 바뀌지 않고, 새로 나온 적은 비어 있는 번호를 받는다 */
E.number=B=>{const g={};for(const e of B.en)(g[e.n0||e.n]=g[e.n0||e.n]||[]).push(e);
 for(const k in g)if(g[k].length>1)for(const e of g[k])if(!e.no){let n=1;while(g[k].some(x=>x.no==n))n++;e.n0=k;e.no=n;e.n=k+' '+n}};
E.start=B=>{B.turn++;B.read=0;B.slip=0;B.slots=[];B.act={};
 for(const u of [...B.al,...B.en]){u.hd=0;if(u.dead)continue;if(u.stag)u.stag--;u.b=u.nb;u.nb={};u.sh=0;u.def1=null}
 for(const u of B.en)if(!u.dead){const d=u.d;
  if(d.phase&&!u.ph&&u.hp/u.max<=d.phase.at){u.ph=1;u.ps=[...u.ps,P('격화',{pow:d.phase.pow})];B.msg=d.phase.msg;u.stag=0}
  if(d.summon&&B.turn%d.summon.every==0&&B.en.filter(e=>alive(e)&&e.id==d.summon.id).length<d.summon.max&&!u.stag){B.en=B.en.filter(e=>!(e.dead&&e.id==d.summon.id));B.en.push(E.unit({...FOE[d.summon.id],id:d.summon.id},1,u.lv,{id:d.summon.id}))}}
 E.number(B);
 for(const u of [...B.al,...B.en])if(alive(u))E.on(B,u,'turn');
 E.rewind(B);
 const ta=B.al.filter(u=>alive(u)&&!u.eat),tz=ta.length?ta:B.al.filter(alive);
 for(const u of [...B.al,...B.en]){if(u.dead)continue;const r=()=>Math.max(1,rint(...u.spd)+E.mod(u,'spd')+(u.b.haste||0)-(u.b.bind||0));
  if(!u.side){u.cs=r();u.first=1;continue}
  u.first=1;u.cs=0;if(u.stag)continue;const pat=(u.ph?u.d.phase.pat:u.d.pat),row=u.d.boss?pat[(B.turn-1)%pat.length]:[pick(pat[0])];
  const mo=B.o.more&&(B.en.some(e=>e.d.boss&&alive(e))?u.d.boss:u===B.en.find(alive))?B.o.more:0,rw=mo?[...row.slice(0,u.d.slots),...Array.from({length:mo},()=>pick(pat.flat()))]:row;for(const si of rw.slice(0,Math.min(u.d.slots+mo,B.o.smax||9))){const spd=r();u.cs=Math.max(u.cs,spd);B.slots.push({id:B.slots.length,u,spd,sk:u.sk[si],si,t:E.aim(tz)})}}
 if(B.g){if(!alive(B.g.u)){const f=B.en.find(alive);if(f)B.g.u=f}E.gm(B,'start');for(const u of B.al)if(u.lock&&canAct(u))E.set(B,u,u.lock,u.lock=='def'?undefined:E.bestTgt(B,u,u.lock).tgt)}
 if(B.dt)E.open(B)};

/* ===== 단테와 되감기 =====
   단테가 살아 있는 한 쓰러진 수감자는 돌아온다. 괴롭게 죽을수록 되감는 데 오래 걸리고, 그 고통은 단테의 체력을 깎는다 */
E.AG=['','고통이 짧은 죽음','괴로운 죽음','끔찍한 죽음'];
E.DW=.3; /* 적이 단테를 노릴 확률의 무게. 수감자는 1 */
E.aim=l=>{const w=l.map(u=>u.dan?E.DW:1),t=w.reduce((a,b)=>a+b,0);let x=E.rng()*t;for(let i=0;i<l.length;i++)if((x-=w[i])<0)return l[i];return l[l.length-1]};
/* 단테를 노리는 기술은 누구든 속도와 상관없이 대신 받아칠 수 있다 */
E.reach=(u,s)=>s.t===u||!!s.t.dan||u.cs>s.spd;
/* 수비한 사람은 단테 앞을 막아선다 */
E.cover=B=>{if(!B.dt||B.dt.dead)return;const g=B.al.filter(u=>canAct(u)&&B.act[u.uid]&&B.act[u.uid].kind=='def'&&!u.eat);if(!g.length)return;let n=0;for(const s of B.slots)if(s.t===B.dt){s.t=g[n++%g.length];s.cv=1}if(n)E.log(B,{k:'txt',u:g[0].uid,x:'단테 앞을 막는다'})};
E.agony=(B,u,o)=>{if(u.side||u.dan||!B)return;const pct=u.hd/u.max;let g=1;if(o.pure||u.st.bleed||u.st.burn)g++;if(u.stag||pct>=.6)g++;u.ag=Math.min(3,g);u.hd=0;u.wait=u.ag+Math.min(2,Math.floor(B.ache/4))+(B.pow0>=60?1:0);u.wait0=u.wait;B.ache+=u.ag;B.pains.push(u.ag);u.cnt=(u.cnt||0)+1};
/* 단테는 한 번에 한 사람씩 되감는다. 부탁받은 사람(B.first)이 먼저고, 전부 쓰러지면 두 배로 서두른다 */
E.queue=B=>B.al.filter(u=>u.dead&&!u.dan&&u.wait>0).sort((a,b)=>(b.uid==B.first)-(a.uid==B.first)||a.wait-b.wait||a.uid-b.uid);
E.rewind=B=>{const d=B.dt;B.back=[];if(!d||d.dead||B.turn<2)return;const q=E.queue(B);if(!q.length)return;const all=!B.al.some(u=>alive(u)&&!u.dan),u=q[0];u.wait-=all?2:1;if(u.wait>0)return;
 const c=Math.min(d.hp-1,Math.round(d.max*(.05+.04*u.ag)));d.hp-=c;Object.assign(u,{dead:0,gone:0,stag:0,wait:0,eat:0,lock:0,nail:0,st:{},b:{},nb:{},sh:0,def1:null});u.hp=Math.round(u.max*.55);u.sp=clamp(Math.min(u.sp,0)-5*u.ag+10,-45,45);u.th=u.th.filter(t=>u.hp/u.max>t);if(B.first==u.uid)B.first=0;B.back.push([u,c]);B.rw=(B.rw||0)+1};
E.dante=(G,lv,o={})=>{const u=E.unit({id:'dante',n:'단테',hp:86,spd:[1,1],res:[1,1,1],sk:[],def:null,nosp:1,look:'dante'},0,lv,{id:'dante',...o});u.dan=1;u.th=[];u.cs=0;return u};

/* 기술 위력 */
E.cond=(sk,u,t,o)=>{let b=0;for(const f of sk.fx){const a=f.split(':');if(a[0]!='if')continue;let k=a[1],need=+a[2],v=+a[3];
  if(k=='clash'){if(o.clash)b+=v}else if(k=='@fast'){if(t&&(u.cs||0)>(t.cs||0))b+=v}else if(k=='@low'){if(u.hp/u.max*100<need)b+=v}
  else if(k=='@shield'){if(u.sh>=need)b+=v}
  else if(k=='@charge'){if(o.used||u.st.charge&&u.st.charge.c>=need)b+=v}
  else if(k[0]=='@'){const s=u.st[k.slice(1)];if(s&&s.p>=need)b+=v}else{const s=t&&t.st[k];if(s&&s.p>=need)b+=v}}
 return b};
E.stat=(B,sk,u,t,o={})=>({b:sk.b+(u.b.pow||0)+E.mod(u,'pow',t)+E.cond(sk,u,t,o)+(o.clash?E.mod(u,'clash',t)+Math.max(0,Math.floor((u.lv-(t?t.lv:u.lv))/3))+(o.res||0):0)+(B.g?E.gm(B,'pow',u,t,sk)||0:0),p:sk.p<0?sk.p:Math.max(0,sk.p-(u.b.para||0)),c:sk.c,h:E.head(u)});
const bin=(n,h)=>{const r=[];let c=1;for(let k=0;k<=n;k++){r.push(c*h**k*(1-h)**(n-k));c=c*(n-k)/(k+1)}return r};
E.winP=(x,y)=>{const M=[];for(let i=0;i<=x.c;i++){M[i]=[];for(let j=0;j<=y.c;j++){if(!i){M[i][j]=0;continue}if(!j){M[i][j]=1;continue}
  const A=bin(i,x.h),C=bin(j,y.h);let w=0,l=0;A.forEach((p,a)=>C.forEach((q,b)=>{const d=x.b+a*x.p-y.b-b*y.p;if(d>0)w+=p*q;else if(d<0)l+=p*q}));
  M[i][j]=w+l<1e-9?.5:(w*M[i][j-1]+l*M[i-1][j])/(w+l)}}return M[x.c][y.c]};
/* 규칙을 맞춘 턴에는 적의 공격이 눈에 익어 덜 맞는다 */
E.READ=.7;
E.mult=(sk,a,t)=>{let r=t.res[{slash:0,pierce:1,blunt:2}[sk.t]];if(t.stag)r=Math.max(2,r);const s=t.sr[sk.sin]||1;
 if(a.side&&!t.side&&E.B)r*=(E.B.o&&E.B.o.ease||1)*(E.B.read?E.READ:E.B.slip?1+(E.B.o&&E.B.o.bite||0):1);
 return r*s*(E.B&&E.B.g&&E.B.g.s?E.gm(E.B,'mult',a,t,sk)??1:1)*(1+clamp((a.lv-t.lv)*.03,-.3,.3))*Math.max(.2,1+E.mod(a,'dmg',t)+E.mod(t,'taken',a)-(t.b.prot||0)*.1+(t.b.frag||0)*.1)};
E.expDmg=(B,sk,u,t)=>{const s=E.stat(B,sk,u,t);let d=0;for(let i=1;i<=s.c;i++)d+=s.b+s.p*s.h*i;return d*E.mult(sk,u,t)};

/* 행동 지정: B.act[uid]={kind:'s0'|'s1'|'def'|'ego', tgt:슬롯id 또는 'u'+uid} */
E.skOf=(u,kind)=>kind=='def'?u.def:kind=='say'?SAY:kind=='ego'?u.ego:u.sk[u.hand[+kind[1]]];
E.canEgo=(B,u)=>u.ego&&Object.entries(u.ego.cost).every(([k,n])=>B.res[k]>=n);
E.egoReserved=(B,u)=>{const r={...B.res};for(const id in B.act){const v=B.al.find(x=>x.uid==id);if(v&&v!==u&&B.act[id].kind=='ego')for(const k in v.ego.cost)r[k]-=v.ego.cost[k]}return Object.entries(u.ego.cost).every(([k,n])=>r[k]>=n)};
E.pairs=B=>{const m={};for(const s of B.slots){let best=null;for(const u of B.al){const a=B.act[u.uid];if(!a||E.idle(a)||a.tgt!==s.id||!canAct(u))continue;if(!E.reach(u,s))continue;if(!best||a.ord>B.act[best.uid].ord)best=u}if(best)m[best.uid]=s}return m};
E.reso=B=>{const l=B.al.filter(u=>canAct(u)&&B.act[u.uid]&&!E.idle(B.act[u.uid])).sort((a,b)=>b.cs-a.cs||a.uid-b.uid),n={},run={};let prev,c=0;
 for(const u of l){const s=E.skOf(u,B.act[u.uid].kind).sin;n[s]=(n[s]||0)+1;c=s==prev?c+1:1;prev=s;run[s]=Math.max(run[s]||0,c)}return{n,run}};
E.resoBonus=(r,s)=>({dmg:Math.max(0,(r.n[s]||0)-1)*.1,pow:Math.max(0,(r.run[s]||0)-2)+((r.run[s]||0)>=3?1:0)});
E.tgtUnit=(B,a)=>a.tgt===undefined?null:typeof a.tgt=='string'?B.en.find(e=>'u'+e.uid==a.tgt):(B.slots.find(s=>s.id===a.tgt)||{}).u;
E.preview=(B,u)=>{const a=B.act[u.uid];if(!a||E.idle(a))return null;const s=E.pairs(B)[u.uid],sk=E.skOf(u,a.kind),t=E.tgtUnit(B,a);if(!s)return{t,dmg:E.expDmg(B,sk,u,t)};
 const r=E.resoBonus(E.reso(B),sk.sin);return{t,s,win:E.winP(E.stat(B,sk,u,s.u,{clash:1,res:r.pow}),E.stat(B,s.sk,s.u,u,{clash:1})),dmg:E.expDmg(B,sk,u,t)}};
const SAY={n:'설득',sin:'pride',t:'blunt',b:0,c:1,p:0,fx:[],say:1};
/* 공격하지 않는 행동: 수비와 말하기 */
E.idle=a=>a.kind=='def'||a.kind=='say';
E.set=(B,u,kind,tgt)=>{B.act[u.uid]={kind,tgt,ord:++B.ord}};
E.bestTgt=(B,u,kind,lean)=>{const sk=E.skOf(u,kind);let best=null,bs=-1e9;const used=new Set(Object.entries(E.pairs(B)).filter(([id])=>id!=u.uid).map(([,s])=>s.id));
 for(const s of B.slots){if(s.u.dead)continue;const can=E.reach(u,s)&&!used.has(s.id);let v;const d=E.expDmg(B,sk,u,s.u);
  if(can){const w=E.winP(E.stat(B,sk,u,s.u,{clash:1}),E.stat(B,s.sk,s.u,u,{clash:1}));v=w*(d+E.expDmg(B,s.sk,s.u,s.t)*(s.t.dan?2.2:.9))-(1-w)*E.expDmg(B,s.sk,s.u,u)*.5}else v=d*.7;if(lean)v=lean(B,can?s:null,s.u,sk,v);if(v>bs){bs=v;best=s.id}}
 for(const e of B.en)if(alive(e)&&!B.slots.some(s=>s.u===e)){let v=E.expDmg(B,sk,u,e)*(e.hp<E.expDmg(B,sk,u,e)?1.3:.9);if(lean)v=lean(B,null,e,sk,v);if(v>bs){bs=v;best='u'+e.uid}}
 return{tgt:best,v:bs}};
E.auto=B=>{const lk=B.al.filter(u=>u.lock&&canAct(u)&&B.act[u.uid]).map(u=>[u.uid,B.act[u.uid]]);B.act=Object.fromEntries(lk);for(const u of B.al.filter(u=>canAct(u)&&!u.lock).sort((a,b)=>b.cs-a.cs)){let b=null;for(const k of ['s0','s1','ego']){if(k=='ego'&&(!E.egoReserved(B,u)||u.sp-u.ego.sp<-10))continue;const r=E.bestTgt(B,u,k);if(k=='ego')r.v*=1.1;if(!b||r.v>b.v)b={...r,k}}
  if(b&&b.tgt!==null)E.set(B,u,b.k,b.tgt)}};

/* ===== 턴 실행 ===== */
E.snap=B=>Object.fromEntries([...B.al,...B.en].map(u=>[u.uid,{hp:u.hp,sp:u.sp,sh:u.sh,stag:u.stag,dead:u.dead,st:E.clone(u.st)}]));
E.log=(B,e)=>{e.s=E.snap(B);B.ev.push(e)};
/* 싸움 도중 닫아도 그 턴부터 잇는다: 유닛을 가리키는 값은 번호로 바꿔 적는다 */
E.pack=B=>{const all=[...new Set([...B.al,...B.en])],ids=new Set(all),{ev,back,node,...o}=B;o.back=(back||[]).map(([u,c])=>[u,c]);const w=v=>v&&typeof v=='object'?ids.has(v)?{$u:v.uid}:Array.isArray(v)?v.map(w):Object.fromEntries(Object.entries(v).filter(([,x])=>x!==undefined&&typeof x!='function').map(([k,x])=>[k,w(x)])):v;const un=u=>{const{sp1,sh1,x,y,...r}=u;return Object.fromEntries(Object.entries(r).map(([k,v])=>[k,w(v)]))};return JSON.stringify({u:all.map(un),b:w(o)})};
E.unpack=t=>{const p=JSON.parse(t),m={};for(const u of p.u)m[u.uid]={};const r=v=>v&&typeof v=='object'?v.$u!==undefined?m[v.$u]||null:Array.isArray(v)?v.map(r):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,r(x)])):v;for(const u of p.u){for(const k in u)m[u.uid][k]=r(u[k]);uid=Math.max(uid,u.uid)}const B=r(p.b);B.ev=[];E.B=B;return B};
E.chkStag=(B,u)=>{if(u.dead)return;let hit=0;while(u.th.length&&u.hp/u.max<=u.th[0]){u.th.shift();hit=1}if(hit&&!u.stag){u.stag=2;if(u.side)B.tk.stg++;E.log(B,{k:'stag',u:u.uid})}};
E.hurt=(B,u,d,o={})=>{if(u.dead)return 0;d=Math.max(0,Math.round(d));if(!o.pure&&u.sh){const a=Math.min(u.sh,d);u.sh-=a;d-=a}u.hp-=d;
 u.hd=(u.hd||0)+d;if(u.dan&&B&&!o.pure)B.tk.dh+=d;if(u.hp<=0){u.hp=0;u.dead=1;E.agony(B,u,o);u.st={};}else E.chkStag(B,u);
 return d};
E.death=(B,u,by)=>{if(!u.dead||u.gone)return;u.gone=1;if(u.side&&by)B.tk.last={id:by.id,ego:B.tk.eg,eat:by.eat?1:0};E.log(B,{k:'death',u:u.uid});const team=u.side?B.en:B.al,op=u.side?B.al:B.en;for(const x of team)if(alive(x))E.sp(x,-8);for(const x of op)if(alive(x))E.sp(x,x===by?10:4)};
E.checkEnd=B=>{if(B.over)return 1;const core=B.en.filter(e=>e.boss);if(B.dt?B.dt.dead:B.al.every(u=>u.dead))B.over=-1;else if(B.en.every(u=>u.dead)||core.length&&core.every(u=>u.dead))B.over=1;return B.over};
E.skFx=(B,sk,w,u,t)=>{for(const f of sk.fx)if(f.startsWith(w+':'))E.fx(B,f,u,t)};
E.use=(B,u,sk,t)=>{E.skFx(B,sk,'use',u,t);let used=0;for(const f of sk.fx)if(f.startsWith('if:@charge')){const n=+f.split(':')[2];if(u.st.charge&&u.st.charge.c>=n){u.st.charge.c-=n;used=1;if(u.st.charge.c<=0)delete u.st.charge}}
 if(!u.side)B.res[sk.sin]++;return used};
E.attack=(B,a,sk,t,c,o={})=>{if(a.dead||t.dead||a.stag)return;B.tk.eg=sk.ego?1:0;
 const ts=[t];if(sk.w){const l=(o.wild?[...B.al,...B.en]:(t.side?B.en:B.al)).filter(x=>alive(x)&&x!==t&&x!==a);ts.push(...l.slice(0,sk.w))}
 const s=E.stat(B,sk,a,t,{used:o.used});let pw=s.b;E.log(B,{k:'atk',a:a.uid,t:t.uid,sk,n:c});
 let ev=t.def1&&t.def1.k=='evade'?t.def1:null;
 for(let i=0;i<c;i++){if(a.dead||a.stag)break;
  if(a.st.bleed){const b=a.st.bleed;const d=E.hurt(B,a,b.p,{pure:1});E.log(B,{k:'dot',u:a.uid,d,st:'bleed'});if(a.st.bleed&&--b.c<=0)delete a.st.bleed;if(a.dead){E.death(B,a);break}if(a.stag)break}
  const h=E.rng()<s.h;if(h)pw+=s.p;
  if(ev&&alive(t)&&!t.stag){const r=ev.b+(E.rng()<E.head(t)?ev.p:0);if(r>=pw){E.sp(t,3);E.log(B,{k:'evade',a:a.uid,t:t.uid,i,h,pw,r});continue}ev=null;t.def1=null}
  const hits=[];
  for(const v of ts){if(v.dead)continue;const po=a.st.poise,cr=po&&E.rng()<Math.min(1,po.p*.05);if(cr&&--po.c<=0)delete a.st.poise;
   const d=E.hurt(B,v,pw*E.mult(sk,a,v)*(1+(o.dmg||0))*(cr?1.35+E.mod(a,'crit',v):1));const x={u:v.uid,d,cr,m:E.mult(sk,a,v)};hits.push(x);if(B.g)E.gm(B,'hit',a,v,sk,d);
   if(v.dead)continue;
   if(v.st.rupture){const r=v.st.rupture;x.r=E.hurt(B,v,r.p,{pure:1});if(v.st.rupture&&--r.c<=0)delete v.st.rupture}
   if(!v.dead&&v.st.sink){const r=v.st.sink;if(v.nosp||v.sp<=-45)x.k=E.hurt(B,v,r.p,{pure:1});else E.sp(v,-r.p);if(v.st.sink&&--r.c<=0)delete v.st.sink}
   if(v.dead)continue;
   for(const f of sk.fx){const w=f.split(':')[0];if(w=='hit'||w=='c1'&&i==0||w=='last'&&i==c-1||w=='head'&&h)if(v===t||!/^\w+:[@*]/.test(f))E.fx(B,f,a,v)}
   if(a.first){E.on(B,a,'first',v);a.first=0}}
  E.log(B,{k:'coin',a:a.uid,i,h,pw,hits,ty:sk.t,col:SIN[sk.sin][1]});
  for(const v of ts)if(v.dead&&!v.gone){E.death(B,v,a);E.skFx(B,sk,'kill',a,v);E.on(B,a,'kill',v)}
  if(ts.every(v=>v.dead))break}
 for(const v of ts)if(alive(v))E.on(B,v,'hurt',a);
 if(!o.ctr&&alive(t)&&!t.stag&&t.def1&&t.def1.k=='counter'&&alive(a)){const d=t.def1;t.def1=null;E.log(B,{k:'txt',u:t.uid,x:'반격'});E.attack(B,t,{n:d.n,sin:t.sk[0].sin,t:t.sk[0].t,b:d.b,c:2,p:d.p,fx:[]},a,2,{ctr:1})}
};
E.clash=(B,u,sk,s,res)=>{const e=s.u,es=s.sk,ua=E.use(B,u,sk,e),ub=E.use(B,e,es,u),x=E.stat(B,sk,u,e,{clash:1,res,used:ua}),y=E.stat(B,es,e,u,{clash:1,used:ub}),R=[];let g=0;
 const fl=(n,h)=>Array.from({length:n},()=>E.rng()<h?1:0),sum=a=>a.reduce((p,q)=>p+q,0);
 while(x.c&&y.c&&g++<60){const a=fl(x.c,x.h),b=fl(y.c,y.h),pa=x.b+sum(a)*x.p,pb=y.b+sum(b)*y.p;R.push({a,b,pa,pb});if(pa>pb)y.c--;else if(pb>pa)x.c--}
 if(x.c&&y.c)x.c>=y.c?y.c=0:x.c=0;
 const w=x.c>0,W=w?u:e,L=w?e:u;E.sp(W,7+Math.min(6,R.length));E.sp(L,-4);E.log(B,{k:'clash',a:u.uid,b:e.uid,sa:sk,sb:es,R,w});
 E.skFx(B,w?sk:es,'win',W,L);E.on(B,W,'win',L);E.on(B,L,'lose',W);if(B.g)E.gm(B,W.side?'lose':'win',W,L);
 return{w,c:w?x.c:y.c,used:w?ua:ub}};
E.resolve=B=>{E.B=B;B.ev=[];B.msg='';E.heed(B);if(B.g){const n=E.gm(B,'now');B.read=n&&n.ok===true?1:0;B.slip=n&&n.ok===false?1:0;if(B.read)B.reads=(B.reads||0)+1;E.gm(B,'plan');E.parley(B);if(B.over)return B.ev;for(const u of B.al)if(u.dead)delete B.act[u.uid];if(E.checkEnd(B))return B.ev}const pr=E.pairs(B),rs=E.reso(B),done=new Set(),q=[];E.cover(B);
 for(const u of B.al){const a=B.act[u.uid];if(!a||!canAct(u))continue;if(a.kind=='say')continue;if(a.kind=='ego')B.tk.ego++;if(u.id=='me'){if(a.kind=='def')B.tk.def++;else B.tk.sins[E.skOf(u,a.kind).sin]=1}if(a.kind=='def'){const d=u.def;if(d.k=='guard'){const v=d.b+(E.rng()<E.head(u)?d.p:0);u.sh+=Math.round(v*1.6);E.log(B,{k:'txt',u:u.uid,x:'방어 '+Math.round(v*1.6)})}else u.def1=d;continue}
  if(a.kind=='ego'){if(!E.canEgo(B,u)){a.kind='s0'}else{for(const k in u.ego.cost)B.res[k]-=u.ego.cost[k];E.sp(u,-u.ego.sp)}}
  const s=a.tgt!==undefined&&typeof a.tgt!='string'?B.slots.find(x=>x.id===a.tgt):null;q.push({u,spd:u.cs,a,sk:E.skOf(u,a.kind),s:pr[u.uid],t:E.tgtUnit(B,a)})}
 for(const s of B.slots)q.push({u:s.u,spd:s.spd,sk:s.sk,slot:s,t:s.t});
 q.sort((a,b)=>b.spd-a.spd||a.u.side-b.u.side);
 for(const x of q){if(B.over)break;const u=x.u;if(!canAct(u))continue;
  if(x.slot){if(done.has(x.slot.id))continue;const cl=q.find(z=>z.s===x.slot);if(cl&&canAct(cl.u)&&!cl.dn){x.cl=cl}
   if(!x.cl){let t=x.t;if(t.dead){t=E.aim(B.al.filter(u=>alive(u)&&!u.eat));if(!t)t=E.aim(B.al.filter(alive));if(!t||t.dead)break}done.add(x.slot.id);const us=E.use(B,u,x.sk,t);E.attack(B,u,x.sk,t,x.sk.c,{used:us});E.checkEnd(B);continue}}
  const y=x.cl||x;if(y.dn)continue;y.dn=1;const a=y.u,rb=E.resoBonus(rs,y.sk.sin);let t=y.t;
  const wild=y.a.kind=='ego'&&!a.nosp&&a.sp<=-25;
  if(wild){const l=[...B.al,...B.en].filter(v=>alive(v)&&v!==a);t=pick(l);E.log(B,{k:'txt',u:a.uid,x:'E.G.O 폭주'});const us=E.use(B,a,y.sk,t);E.attack(B,a,y.sk,t,y.sk.c,{used:us,wild:1});E.checkEnd(B);continue}
  if(y.s&&!done.has(y.s.id)&&canAct(y.s.u)){done.add(y.s.id);const r=E.clash(B,a,y.sk,y.s,rb.pow);if(r.w){E.attack(B,a,y.sk,y.s.u,r.c,{used:r.used,dmg:rb.dmg});E.crack(B,y.s,a)}else E.attack(B,y.s.u,y.s.sk,a,r.c,{used:r.used})}
  else{if(!t||t.dead)t=pick(B.en.filter(alive));if(!t)break;const us=E.use(B,a,y.sk,t);E.attack(B,a,y.sk,t,y.sk.c,{used:us,dmg:rb.dmg})}
  E.checkEnd(B)}
 if(!B.over){for(const u of [...B.al,...B.en]){if(u.dead)continue;const b=u.st.burn;if(b){const d=E.hurt(B,u,b.p,{pure:1});E.log(B,{k:'dot',u:u.uid,d,st:'burn'});if(u.st.burn&&--b.c<=0)delete u.st.burn;E.death(B,u)}
  if(u.dead)continue;for(const k of ['charge','poise'])if(u.st[k]&&--u.st[k].c<=0)delete u.st[k]}E.checkEnd(B);if(!B.over&&B.g){E.gm(B,'end');E.checkEnd(B)}}
 for(const u of B.al){const a=B.act[u.uid];if(!a||u.dead||a.kind=='say')continue;const i=a.kind=='s1'?1:0;if(a.kind=='ego')continue;u.hand.splice(i,1);u.hand.push(E.draw(u))}
 if(!B.over)E.start(B);return B.ev};

/* 설명문 */
const W={use:'사용 시',win:'합 승리 시',hit:'적중 시',c1:'첫 코인 적중 시',last:'마지막 코인 적중 시',head:'앞면 적중 시',kill:'처치 시',turn:'턴 시작 시',battle:'전투 시작 시',hurt:'공격받으면',first:'턴의 첫 적중 시',lose:'합 패배 시'};
E.fxText=f=>{const a=f.split(':');if(a[0]=='if'){const k=a[1],v=`위력 +${a[3]}`;if(k=='clash')return`합을 진행할 때 ${v}`;if(k=='@fast')return`대상보다 빠르면 ${v}`;if(k=='@low')return`내 체력이 ${a[2]}% 미만이면 ${v}`;if(k=='@shield')return`내게 보호막이 있으면 ${v}`;if(k=='@charge')return`충전 횟수 ${a[2]} 소모하고 ${v}`;return k[0]=='@'?`내 ${STN_[k.slice(1)][0]} 위력 ${a[2]} 이상이면 ${v}`:`대상의 ${STN_[k][0]} 위력 ${a[2]} 이상이면 ${v}`}
 let k=a[1],who='대상에게 ',nx='다음 턴 ';if(k=='lead')return`${W[a[0]]} 선두 아군이 위력 증가 ${a[2]} 획득`;const self=k[0]=='@';if(self)who='',k=k.slice(1);else if(k[0]=='*')who='아군 전체 ',k=k.slice(1);else if(k[0]=='?')who='무작위 적에게 ',k=k.slice(1);if(k[0]=='!')nx='',k=k.slice(1);
 const g=self||who=='아군 전체 '?'획득':'부여';let t;
 if(k=='charge')t=`충전 횟수 ${a[3]} ${g}`;else if(STN_[k])t=`${STN_[k][0]} 위력 ${a[2]}${+a[3]?', 횟수 '+a[3]:''} ${g}`;else if(BF[k])t=`${nx}${BF[k][0]} ${a[2]} ${g}`;else if(k=='sp')t=+a[2]<0?`정신력 ${-a[2]} 감소`:`정신력 ${a[2]} 회복`;else if(k=='heal')t=`체력 ${a[2]}% 회복`;else if(k=='shield')t=`보호막 ${a[2]} 획득`;else t='진동 폭발';
 return`${W[a[0]]} ${who}${t}`};
E.pText=p=>{const c=p.cond,M={dmg:v=>`가하는 피해 ${v>0?'+':''}${Math.round(v*100)}%`,taken:v=>`받는 피해 ${v>0?'+':''}${Math.round(v*100)}%`,crit:v=>`치명타 피해 +${Math.round(v*100)}%`,pow:v=>`기술 위력 +${v}`,clash:v=>`합 위력 +${v}`,spd:v=>`속도 ${v>0?'+':''}${v}`,hp:v=>`최대 체력 ${v>0?'+':''}${v}`};
 let ct='';if(c){if(c=='boss')ct='보스 상대로 ';else if(c=='faster')ct='대상보다 빠르면 ';else if(c=='debuff')ct='대상에게 해로운 효과가 걸려 있으면 ';else if(c=='bigger')ct='대상의 최대 체력이 나보다 높으면 ';else if(c=='tsp')ct='대상의 정신력이 0보다 낮으면 ';else if(c=='fallen')ct='쓰러진 아군이 있으면 ';else if(c.startsWith('t:'))ct=`대상에게 ${STN_[c.slice(2)][0]}이 있으면 `;else{const m=c.match(/(\w+)([<>])(\d+)/);ct=`${m[1]=='hp'?'체력':'정신력'}이 ${m[3]}${m[1]=='hp'?'%':''}${m[2]=='<'?'보다 낮으면 ':'보다 높으면 '}`}}
 const hp=p.m.hp?[M.hp(p.m.hp)]:[],o=Object.keys(p.m).filter(k=>k!='hp'&&p.m[k]).map(k=>M[k](p.m[k])),on=p.on.map(E.fxText);const state=c&&!c.startsWith('t:');
 return[...hp,...(o.length?[ct+o.join(', ')]:[]),...(state&&on.length&&!o.length?[ct+on.join(', ')]:state?on.map(x=>ct+x):on)].join('. ')};
if(typeof module!='undefined')module.exports=E;
