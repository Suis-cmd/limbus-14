/* 거절당한 이유와 바꿀 방법. 이유는 거절을 정하는 계산(E.agree, E.dagree, C.lock, C.need2)의 항목에서 뽑고,
   방법은 그 항목 하나를 실제로 바꿔 다시 계산했을 때 답이 바뀌는 것만 알려 준다. 모자란 숫자는 말하지 않는다 */
/* 성격 때문에 싫어하는 부탁 */
const TASTE={
 donqui:{def:'돈키호테는 앞에 나가 싸우고 싶어 해서, 수비만 하라는 부탁을 싫어한다.'},
 ryoshu:{def:'료슈는 먼저 베는 쪽을 좋아해서, 수비만 하라는 부탁을 싫어한다.'},
 heath:{def:'히스클리프는 물러서는 것을 싫어해서, 수비만 하라는 부탁을 잘 듣지 않는다.'},
 rodya:{def:'로쟈는 공격할 기회를 놓치는 것을 아까워해서, 수비만 하라는 부탁을 반기지 않는다.'},
 sinclair:{ego:'싱클레어는 E.G.O를 쓰는 것을 무서워한다.'}
};
const COLD={ryoshu:'료슈는 원래 남의 부탁을 잘 듣지 않는다.',heath:'히스클리프는 원래 남이 시키는 일을 싫어한다.',outis:'오티스는 관리자가 아닌 사람의 말을 잘 듣지 않는다.'};
const HARD={def:'한 턴 동안 공격을 포기하는 일이라 쉽게 들어주지 않는다.',ego:'E.G.O는 정신력을 많이 쓰는 기술이라, 나를 깊이 믿지 않으면 쓰지 않는다.',take:'공격을 대신 받으면 다칠 수 있어서, 나를 믿지 않으면 나서지 않는다.',hit:'노릴 적을 내가 정하는 일이라, 나를 믿지 않으면 듣지 않는다.',dante:'공격 앞에 대신 나서는 일이라, 나를 믿지 않으면 듣지 않는다.'};
const WHYASK={dante:'단테를 지켜 달라',def:'수비해 달라',ego:'E.G.O를 써 달라'};
/* 값 하나만 바꾼 사본. 원래 전투는 건드리지 않는다 */
const whyB=(B,o)=>Object.assign(Object.create(B),o);
const whyStep=(max,f)=>{for(let i=1;i<=max;i++)if(f(i))return i;return 0};
const whyAlt=(B,u,yes,not)=>{const l=[];
 for(const k of['dante','def','ego'])if(k!=not&&!E.canReq(B,u,k)&&yes(k))l.push(`‘${WHYASK[k]}’`);
 for(const e of B.en)if(l.length<2&&alive(e)&&not!='hit'&&!E.canReq(B,u,'hit',e.uid)&&yes('hit',e.uid)){l.push(`‘${C.josa(e.n,'을','를')} 공격해 달라’`);break}
 return l.slice(0,2)};
const whyTell=(B,f)=>B.g&&!B.known&&f(whyB(B,{known:1}));
const whyCred=(B,f)=>{const c=B.cred||0;for(let n=(Math.floor(c/25)+1)*25;n<=100;n+=25)if(f(whyB(B,{cred:n})))return 1;return 0};
/* 수감자가 거절하는 이유. 거절하지 않으면 null */
E.whyNo=(B,u,k,tgt)=>{if(E.agree(B,u,k))return null;const t=TEMPER[u.id]||{f:0},n=u.n,tr=(B.trust&&B.trust[u.id])||0,why=[],how=[],yes=b=>!!E.agree(b,u,k);
 if(k=='take'&&u.hp<u.max*.3)why.push(`${C.josa(n,'은','는')} 크게 다쳐서 다른 공격까지 막기 어렵다.`);
 if((t[k]||0)<0)why.push((TASTE[u.id]||{})[k]||'성격에 맞지 않는 부탁이다.');
 if(tr<=3)why.push(`${C.josa(n,'은','는')} 아직 나를 깊이 믿지 않는다.`);
 if(t.f<0&&COLD[u.id])why.push(COLD[u.id]);
 if(why.length<2)why.push(HARD[k]);
 const alt=whyAlt(B,u,(q,x)=>!E.against(B,u,q,x)&&E.agree(B,u,q),k);if(alt.length)how.push(`지금도 ${alt.join('거나 ')}는 부탁은 들어줄 것 같다.`);
 if(whyTell(B,yes))how.push('‘규칙 공유’를 눌러 이 싸움의 규칙을 먼저 알려 주면, 내 말에 근거가 생겨서 들어줄 것 같다.');
 if(k=='take'&&u.hp<u.max*.3&&E.agree(B,{id:u.id,hp:u.max,max:u.max},k))how.push('체력이 회복되면 들어줄 것 같다.');
 const w=(TEMPER[u.id]&&typeof SINNER!='undefined'&&SINNER[u.id])?whyStep(10-tr,i=>yes(whyB(B,{trust:{...B.trust,[u.id]:tr+i}}))):0;
 if(w)how.push(`싸움이 끝난 뒤 버스의 ‘동료’에서 이야기를 나누면 신뢰가 오른다. ${w<=2?'조금만 더 가까워지면':'많이 가까워지면'} 들어줄 것 같다.`);
 if(whyCred(B,yes))how.push('사건을 잘 끝내서 신용을 더 얻으면 들어줄 것 같다.');
 return{why:why.slice(0,2),how:how.slice(0,3)}};
/* 단테가 명령을 바꿔 주지 않는 이유 */
E.whyDan=(B,u,k,tgt)=>{if(E.dagree(B,u,k,tgt))return null;const n=u.n,tr=(B.trust&&B.trust.dante)||0,c=B.cred||0,why=[],how=[],yes=b=>E.dagree(b,u,k,tgt),e=k=='hit'?B.en.find(e=>e.uid==tgt):null;
 if(k=='take'&&u.hp<u.max*.3)why.push(`${C.josa(n,'이','가')} 크게 다쳐서, 단테가 다른 공격까지 막으라고 시키기를 망설인다.`);
 if(e&&e.hp>=e.max*.35)why.push(`${C.josa(e.n,'은','는')} 아직 체력이 많이 남아 있어서, 단테는 지금 바꿀 만큼 급하다고 보지 않는다.`);
 if(k=='ego')why.push('E.G.O는 정신력을 많이 쓰는 기술이라, 단테가 쉽게 시키지 않는다.');
 if(tr<4)why.push('단테가 아직 내 판단을 깊이 믿지 않는다.');
 if(why.length<2&&c<50)why.push('내 신용이 낮아서, 내 말만 듣고 명령을 바꾸지 않는다.');
 if(!why.length)why.push('이미 내린 명령을 바꿀 만큼 급한 상황은 아니라고 본다.');
 const alt=whyAlt(B,u,(q,x)=>E.against(B,u,q,x)?E.dagree(B,u,q,x):E.agree(B,u,q),k);if(alt.length)how.push(`지금도 ${n+'에게'} ${alt.join('거나 ')}는 부탁은 할 수 있을 것 같다.`);
 if(whyTell(B,yes))how.push('‘규칙 공유’를 눌러 이 싸움의 규칙을 먼저 알려 주면, 단테도 까닭을 알고 바꿔 줄 것 같다.');
 if(e&&e.hp>=e.max*.35&&yes(whyB(B,{en:B.en.map(x=>x==e?{...x,hp:0}:x)})))how.push(`${e.n+'의'} 체력이 3분의 1쯤까지 내려가면 바꿔 줄 것 같다.`);
 if(k=='def'&&u.hp>=u.max*.4&&E.dagree(B,{id:u.id,hp:0,max:u.max},k))how.push(`${n+'의'} 체력이 절반보다 더 줄어 위험해지면 바꿔 줄 것 같다.`);
 const w=whyStep(10-tr,i=>yes(whyB(B,{trust:{...B.trust,dante:tr+i}})));
 if(w)how.push(`이야기에서 단테의 뜻을 따르거나 단테를 도우면 신뢰가 오른다. ${w<=2?'조금만 더 쌓이면':'많이 쌓이면'} 바꿔 줄 것 같다.`);
 if(whyCred(B,yes))how.push('사건을 잘 끝내서 신용을 더 얻으면 바꿔 줄 것 같다.');
 return{why:why.slice(0,2),how:how.slice(0,3)}};
/* 이야기에서 잠긴 선택지를 여는 방법. 알려 주면 내용이 드러나는 것은 말하지 않는다 */
C.lockHow=(G,o)=>{if(!C.lock(G,o))return'';
 if(!C.lock0(G,o)){const T=(n,f)=>{const g={...G,trust:{...G.trust}};f(g);return C.heard(g,o)?n:''},l=[
   (G.arg||0)>0&&T('단테의 뜻을 따르는 선택을 몇 번 하면',g=>g.arg=0),C.susLv(G)&&T('버스의 ‘할 일’에서 의심을 낮추면',g=>g.sus=0),
   T('사건을 잘 끝내서 신용을 더 얻으면',g=>g.cred=100),T('단테의 신뢰를 더 얻으면',g=>g.trust.dante=10)].filter(Boolean);
  return l.length?`${l.slice(0,2).join(', 또는 ')} 다음에는 들어준다.`:'신용과 단테의 신뢰가 함께 더 올라야 들어준다.'}
 if(o.t=='K'&&C.ero(G)>=60)return'버스의 ‘할 일’에서 침식을 60 아래로 낮추면 다시 떠오른다.';
 if(o.t=='E'&&!G.on.length)return'파편을 몸에 넣어야 고를 수 있다.';
 if(o.t=='E'&&C.ero(G)<35)return'침식이 35 이상일 때만 고를 수 있다.';
 const p=o.c.split('&').find(q=>!C.test(G,q));if(p[0]=='!'||/<\d+$/.test(p))return'';const k=p.match(/^[\w.]+/)[0],s=k.slice(6);
 if(k=='trust.dante')return'단테의 뜻을 따르거나 단테를 돕는 선택을 하면 신뢰가 오른다.';
 if(k.startsWith('trust.')&&SINNER[s])return`버스의 ‘동료’에서 ${C.josa(SINNER[s].n,'과','와')} 이야기를 나누면 신뢰가 오른다.`;
 if(k=='trust.vergil')return'베르길리우스의 신뢰를 더 얻어야 고를 수 있다.';
 if(k=='crew')return'버스의 ‘동료’에서 여러 수감자와 이야기를 나누어 신뢰를 고루 쌓아야 한다.';
 if(k=='cred')return'사건을 잘 끝내면 신용이 올라 고를 수 있다.';
 if(PPL[k])return'앞선 사건에서 구해 동료가 된 사람이 있어야 고를 수 있다.';
 if(k.startsWith('cd.'))return'사건 현장을 살펴 그 단서를 찾아 두어야 보여 줄 수 있다.';
 return''};
/* 지도에서 내 말만으로는 갈 수 없는 이유와, 회의에서 쓸 수 있는 방법 */
C.goWhy=(G,id)=>{if(C.order(G)==id||G.cred>=C.need2(G,id))return null;const a=ARC[id],w=a.who,n=(SINNER[w]||{}).n,lv=C.susLv(G),how=[];
 const why=[C.order(G)?'본사 지시와 다른 곳이라, 내 신용만으로는 버스를 돌릴 수 없다.':'내 신용이 아직 낮아서, 내 말만 듣고 버스를 움직이지 않는다.'];if(lv)why.push('게다가 사람들이 나를 의심하고 있어서 더 큰 신용이 필요하다.');
 if(C.ero(G)<60)how.push('아직 일어나지 않은 일을 하나 말해서 증명한다. 대신 의심이 오른다.');
 if(n)how.push((G.trust[w]||0)>=3?`${C.josa(n,'이','가')} 내 편을 들어 줄 것이다. 잃는 것이 없다.`:`${C.josa(n,'과','와')} 더 가까워지면 내 편을 들어 준다. 버스의 ‘동료’에서 이야기를 나누면 된다.`);
 how.push('한 번만 믿어 달라고 할 수도 있다. 대신 의심이 크게 오르고 베르길리우스의 신뢰가 깎인다.');
 return{why,how}};
