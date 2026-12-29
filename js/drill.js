/* 거울 너머에서 익힌 것. 강한 적일수록 뒤로 갈수록 ‘거울의 기운’을 끌어 쓰고, 우리는 로보토미 본사와 도서관에서 익힌 만큼 그것을 버틴다.
   점수: 두 장을 끝내면 6점씩, 시련을 막거나 부장을 깨닫게 하면 3점, 손님과 싸워 이기면 2점, 말로 돌려보내면 1점. 3점마다 한 단계, 여덟 단계까지.
   LEAK: 적에게 실리는 한 단계의 [체력, 주는 피해] 비율. 난이도마다 다르다 */
const LEAK=[[.03,.025],[.065,.052],[.045,.04]],DR={arc:6,ord:3,se:3,win:2,talk:1,step:3,max:8,dmg:.055,tk:.045};
Object.assign(C,{
 drillP:G=>{const a=G.ab||{},r=(G.rec||{}).done||{},w=Object.values(r);return(G.done.lobcorp=='done'?DR.arc:0)+(G.done.ruina=='done'?DR.arc:0)+(a.ord||0)*DR.ord+Object.values(a.se||{}).filter(Boolean).length*DR.se+w.filter(x=>x==1).length*DR.win+w.filter(x=>x==2).length*DR.talk},
 drill:G=>Math.min(DR.max,Math.floor(C.drillP(G)/DR.step)),
 /* 적에게 실린 기운. 레벨 12부터 조금씩, 19에서 다섯 단계. 거울 안의 싸움과 수감자의 이야기, 그리고 거울 너머의 두 장에는 실리지 않는다 */
 leak:(G,n)=>n.t=='bt'||G.run||G.tl||G.fin==2||G.flags.leak_off||['pro','lobcorp','ruina'].includes(G.arc)||!n.foes.some(f=>FOE[f]&&FOE[f].boss)?0:Math.max(0,Math.min(5,Math.round((n.lv-11)*.65))),
 /* 새로 오른 단계가 있으면 알려 줄 말을 돌려준다 */
 drillNew:G=>{const s=C.drill(G);if(s<=(G.drs||0))return'';G.drs=s;return`거울 너머에서 익힌 것이 ${s}단계가 되었습니다. 우리가 주는 피해 +${C.drP(s,'dmg')}%, 받는 피해 -${C.drP(s,'tk')}%`},
 /* 화면에 쓰는 말 */
 lkTx:(G,n)=>{const l=C.leak(G,n),s=C.drill(G),d=LEAK[G.diff]||LEAK[1];return l?`거울의 기운 ${l}단계: 적의 체력 +${Math.round(l*d[0]*100)}%, 적이 주는 피해 +${Math.round(l*d[1]*100)}%. 거울 속에 있는 다른 자신의 힘을 끌어 쓴 것이다.`:''},
 drTx:G=>{const s=C.drill(G);return s?`거울 너머에서 익힌 것 ${s}단계: 우리가 주는 피해 +${C.drP(s,'dmg')}%, 받는 피해 -${C.drP(s,'tk')}%`:'거울 너머에서 익힌 것이 아직 없다'},
 drNx:G=>C.drill(G)>=DR.max?'끝까지 익혔다':`다음 단계까지 ${DR.step-C.drillP(G)%DR.step}점`,
 drP:(s,k)=>+(s*DR[k]*100).toFixed(1)});
{const bt=C.battle,val=C.val,fx=C.fix,pre=C.mirrorPre;
 C.val=(G,k)=>k=='drill'?C.drill(G):val(G,k);
 C.battle=(G,n,kn)=>{const B=bt(G,n,kn),s=C.drill(G),l=C.leak(G,n),d=LEAK[G.diff]||LEAK[1];
  if(s)for(const u of B.al)u.ps=[...u.ps,P('거울 너머에서 익힌 것',u.dan?{taken:-s*DR.tk}:{dmg:+(s*DR.dmg+(u.id=='me'&&G.flags.lk_me?.05:0)).toFixed(3),taken:-+(s*DR.tk+(u.id!='me'&&G.flags.lk_all?.02:0)).toFixed(3)})];
  if(l)for(const u of B.en){const h=Math.round(u.max*l*d[0]);u.max+=h;u.hp+=h;u.ps=[...u.ps,P('거울의 기운',{dmg:+(l*d[1]).toFixed(3)})]}
  B.lk=l;return B};
 /* 거울의 기운을 처음 알게 되는 날 */
 C.mirrorPre=G=>{const k=pre(G);if(k)return k;if(!G.fin&&!G.arc&&G.done.d02&&!G.seen.mb_leak&&!G.flags.leak_off&&G.day>=30&&G.day<END_DAY&&G.day-(G.mbd||-9)>1){G.seen.mb_leak=1;G.mbd=G.day;return'mb_leak'}return''};
 /* 이 규칙이 없던 때에 시작해 이미 중반을 넘긴 저장에는 기운을 싣지 않는다 */
 C.fix=g0=>{const r=fx(g0);if((g0.cv||0)<6&&(g0.day||1)>=30)r.flags={...r.flags,leak_off:1};return r}}
