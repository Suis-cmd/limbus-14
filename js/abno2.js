/* 환상체와 접대 손님이 함께 쓰는 규칙 틀. n 은 그 이름, 문장은 틀마다 하나 */
const RT=(()=>{const {say,att,def,can,live,pairs,open,pct,heal,has}=Hp_;
const J=(n,a,b)=>{const c=n.charCodeAt(n.length-1)-44032;return n+(c>=0&&c<11172?c%28>0?a:b:a)};
const at=(B,b)=>att(B).filter(x=>E.tgtUnit(B,x.a)===b),coins=B=>att(B).reduce((n,x)=>n+x.k.c+(x.a.kind=='ego'?1:0),0);
const all=(B,n)=>{for(const u of live(B))E.sp(u,n)},one=B=>{const l=live(B);return l[Math.floor(E.rng()*l.length)]};
const kinds=B=>[...new Set(can(B).flatMap(u=>u.sk.map(k=>k.t)))],sins=B=>[...new Set(can(B).flatMap(u=>u.sk.map(k=>k.sin)))];
const roll=(l,old)=>{const m=l.filter(x=>x!=old);return(m.length?m:l)[Math.floor(E.rng()*(m.length||l.length))]};
const T={
watch:(n)=>({n:'지켜보는 눈',r:`${J(n,'은','는')} 보고 있는 동안에만 얌전하다. 매 턴 두 사람 이상이 ${J(n,'을','를')} 노리면 다음 턴 취약해진다. 눈을 떼면 모두의 정신력이 8 깎이고 다음 턴 위력이 2 오른다.`,
 now(B,b){const c=at(B,b).length,q=Math.min(2,can(B).length);return{x:`지켜보는 사람 ${c}명, ${q}명이 필요하다`,ok:q?c>=q:null,v:q?Math.min(1,c/q):0}},
 plan(B,b,s){const o=this.now(B,b,s);if(o.ok){open(B,b,2);say(B,'모두가 똑바로 보았다. 취약 2')}else if(o.ok===false){all(B,-8);E.buff(b,'pow',2);say(B,'눈을 뗀 사이 한 걸음 다가왔다',1)}}}),
avert:(n)=>({n:'보면 안 되는 것',r:`${J(n,'은','는')} 두 턴에 한 번 본모습을 드러낸다. 그 턴에는 ${J(n,'을','를')} 직접 노리지 말고 수비하거나 다른 적을 친다. 참으면 다음 턴 크게 취약해지고, 노린 사람은 정신력이 14 깎인다.`,
 start(B,b,s){s.h=B.turn%2==0&&canAct(b)?1:0},now(B,b,s){const c=at(B,b).length;return s.h?{x:'본모습이 보인다. 직접 노리지 마라',ok:!c,v:c?0:1}:{x:'다음 턴에 본모습이 보인다. 지금 쳐라',ok:null,v:c?.6:0}},
 plan(B,b,s){if(!s.h)return;const l=at(B,b);if(l.length){for(const x of l)E.sp(x.u,-14);say(B,'보고 말았다',1)}else{open(B,b,4);say(B,'아무도 보지 않았다. 취약 4')}}}),
type:(n)=>({n:'바뀌는 껍질',r:`${n}의 겉은 매 턴 달라진다. 지금 무른 방식으로 때리면 1.35배, 다른 방식으로 때리면 0.8배만 들어간다. 두 사람 이상이 맞는 방식으로 때리면 껍질이 벗겨져 취약해진다.`,
 start(B,b,s){s.t=roll(kinds(B),s.t)||'slash'},mult:(B,b,s,a,t,k)=>t===b&&a!==b?k.t==s.t?1.35:.8:1,
 now(B,b,s){const l=at(B,b),g=l.filter(x=>x.k.t==s.t).length;return{x:`지금 무른 방식: ${Hp_.TY[s.t]}`,ok:l.length?g>=Math.min(2,can(B).length):null,v:l.length?g/l.length:0}},
 plan(B,b,s){if(this.now(B,b,s).ok){open(B,b,2);say(B,'껍질이 벗겨졌다. 취약 2')}}}),
sin:(n)=>({n:'부르는 이름',r:`${J(n,'은','는')} 매 턴 죄악 하나를 부른다. 불린 죄악으로 대답하면 정신력이 돌아오고 ${J(n,'이','가')} 취약해진다. 아무도 대답하지 않으면 모두의 정신력이 7 깎인다.`,
 start(B,b,s){s.z=roll(sins(B),s.z)},now(B,b,s){const l=att(B),g=l.filter(x=>x.k.sin==s.z).length;return{x:`부르는 죄악: ${s.z?SIN[s.z][0]:'없음'}`,ok:s.z&&can(B).length?g>0:null,v:g?1:0}},
 plan(B,b,s){const o=this.now(B,b,s);if(o.ok){open(B,b,3);for(const x of att(B))if(x.k.sin==s.z)E.sp(x.u,6);say(B,'대답을 들었다. 취약 3')}else if(o.ok===false){all(B,-7);say(B,'아무도 대답하지 않았다',1)}}}),
charge:(n)=>({n:'차오르는 것',r:`${J(n,'은','는')} 매 턴 하나씩 차오르고, 합에서 이기면 둘 줄어든다. 넷이 차면 터진다(모두 체력 14%, 수비한 사람은 절반). 터진 뒤에는 텅 비어 크게 취약해진다.`,
 start(B,b,s){s.n=s.n||0},win(B,b,s,W,L){if(L===b)s.n=Math.max(0,s.n-2)},
 now(B,b,s){const f=s.n>=3,d=def(B).length,p=pairs(B,b).length;return{x:f?'곧 터진다. 합으로 꺾거나 막아라':'차오른 정도',ok:can(B).length?(f?d+p>0:p>0||null):null,v:f?Math.min(1,(d+p)/2):p?.7:.2,g:[s.n,4]}},
 plan(B,b,s){s.d=def(B).map(u=>u.uid)},end(B,b,s){if(!alive(b))return;if(!b.stag)s.n++;if(s.n>=4){s.n=0;say(B,`${J(n,'이','가')} 터졌다`,1);for(const u of live(B))pct(B,u,(s.d||[]).includes(u.uid)?7:14);E.buff(b,'frag',4)}}}),
mark:(n)=>({n:'지목',r:`${J(n,'은','는')} 매 턴 한 사람을 고른다. 고른 사람이 수비하는 동안 다른 사람이 공격하면 빈틈이 난다. 고른 사람이 막지 않으면 체력 15%를 잃는다. 혼자 남았다면 막기만 해도 된다.`,
 start(B,b,s){const l=can(B);s.m=l.length?l[Math.floor(E.rng()*l.length)].uid:0},who:(B,s)=>B.al.find(u=>u.uid==s.m&&alive(u)),
 now(B,b,s){const u=this.who(B,s);if(!u)return{x:'고를 사람이 없다',ok:null,v:0};const d=Hp_.isDef(B,u);return{x:`지목된 사람: ${u.n}`,ok:d,v:d?1:0}},mark(B,s,u){return u.uid==s.m?'지목':''},
 plan(B,b,s){const u=this.who(B,s);if(!u)return;if(Hp_.isDef(B,u)){open(B,b,2);say(B,`${u.n} 쪽으로 몸이 쏠렸다. 취약 2`)}else{pct(B,u,15);say(B,`${J(u.n,'이','가')} 붙잡혔다`,1)}}}),
lonely:(n)=>({n:'한마음',r:`${J(n,'은','는')} 흩어진 마음을 파고든다. 모두 함께 공격하거나 모두 함께 수비하면 다음 턴 취약해진다. 마음이 갈리면 모두의 정신력이 6 깎이고 위력이 1 오른다.`,
 now(B){const a=att(B).length,c=can(B).length;return{x:a&&a<c?'마음이 갈려 있다':'한마음이다',ok:c?a==0||a==c:null,v:c?Math.max(a,c-a)/c:0}},
 plan(B,b,s){const o=this.now(B);if(o.ok&&(att(B).length||!s.q)){s.q=att(B).length?0:1;open(B,b,2);say(B,'모두가 같은 쪽을 보았다. 취약 2')}else if(o.ok===false){all(B,-6);E.buff(b,'pow',1);say(B,'갈라진 틈으로 목소리가 들어왔다',1)}}}),
music:(n)=>({n:'악장',r:`${J(n,'은','는')} 매 턴 다른 악장을 연주한다. 악장마다 공격할 사람의 수가 정해져 있다. 수를 맞추면 다음 턴 취약해지고, 틀리면 모두의 정신력이 7 깎인다.`,
 start(B,b,s){const c=can(B).length;s.q=c?Math.max(0,Math.min(c,[1,2,3,0,2][(B.turn-1)%5])):0},
 now(B,b,s){const a=att(B).length;return{x:`${(B.turn-1)%5+1}악장. 공격 ${s.q}명, 지금 ${a}명`,ok:can(B).length?a==s.q:null,v:Math.max(0,1-Math.abs(a-s.q)/2)}},
 plan(B,b,s){const o=this.now(B,b,s);if(o.ok){open(B,b,3);say(B,'박자를 맞췄다. 취약 3')}else if(o.ok===false){all(B,-7);say(B,'박자가 어긋났다',1)}}}),
echo:(n)=>({n:'되풀이',r:`${J(n,'은','는')} 한 번 본 것을 외운다. 지난 턴에 쓴 죄악을 같은 사람이 또 쓰면 체력을 5% 되찾는다. 모두 지난번과 다르게 공격하면 외운 것이 엉켜 취약해진다.`,
 bad:(B,s)=>att(B).filter(x=>(s.p||{})[x.u.uid]==x.k.sin),now(B,b,s){const l=att(B),g=this.bad(B,s).length;return{x:g?`외운 동작 ${g}개`:'처음 보는 동작뿐이다',ok:l.length?!g:null,v:l.length?1-g/l.length:0}},
 plan(B,b,s){const l=att(B),g=this.bad(B,s).length;if(g){heal(b,5*g);say(B,'이미 본 동작이었다',1)}else if(l.length&&B.turn>1){open(B,b,2);say(B,'외운 것이 엉켰다. 취약 2')}s.p={...s.p};for(const x of l)s.p[x.u.uid]=x.k.sin}}),
scale:(n)=>({n:'기운 저울',r:`${n}의 저울은 공격하는 사람과 수비하는 사람의 수를 잰다. 둘의 차이가 1 이하면 저울이 멎고 크게 취약해진다. 기울면 모두 체력 5%를 잃는다.`,
 now(B){const a=att(B).length,d=can(B).length-a;return{x:`공격 ${a}, 수비 ${d}`,ok:can(B).length?Math.abs(a-d)<=1:null,v:Math.max(0,1-Math.abs(a-d)/4)}},
 plan(B,b){const o=this.now(B);if(o.ok){open(B,b,3);say(B,'저울이 멎었다. 취약 3')}else if(o.ok===false){for(const u of live(B))pct(B,u,5);say(B,'저울이 기울었다',1)}}}),
seventh:(n)=>({n:'일곱 번째',r:`${J(n,'은','는')} 우리가 쓴 코인을 센다. 합계가 정확히 7에서 멈추면 탄환이 제 주인에게 돌아가 취약 5. 7을 넘기면 무작위 한 사람이 체력 18%를 잃는다. 어느 쪽이든 다시 0부터 센다.`,
 now(B,b,s){const c=(s.n||0)+coins(B);return{x:`이번 턴까지 합계 ${c}`,ok:att(B).length?c<=7:null,v:c==7?1:c<7?.55:0,g:[Math.min(7,c),7]}},
 plan(B,b,s){const c=(s.n||0)+coins(B);if(c==7){s.n=0;open(B,b,5);say(B,'일곱 번째는 주인에게 돌아갔다. 취약 5')}else if(c>7){s.n=0;const u=one(B);if(u){pct(B,u,18);say(B,`일곱 번째가 ${J(u.n,'을','를')} 찾아냈다`,1)}}else s.n=c}}),
quiet:(n)=>({n:'깨우지 말 것',r:`한 턴에 쓰는 코인이 5개 이하면 ${J(n,'은','는')} 반쯤 잠든 채다(다음 턴 취약 3). 넘기면 깨어나 다음 턴 위력이 2 오르고 모두의 정신력이 4 깎인다.`,
 now(B){const c=coins(B);return{x:`이번 턴 코인 ${c}개, 5개까지`,ok:att(B).length?c<=5:null,v:c&&c<=5?1:c?0:.3}},
 plan(B,b){if(!att(B).length)return;if(coins(B)<=5){open(B,b,3);say(B,'아직 졸고 있다. 취약 3')}else{E.buff(b,'pow',2);all(B,-4);say(B,'완전히 깼다',1)}}}),
feed:(n)=>({n:'굶주림',r:`${J(n,'은','는')} 때린 만큼 먹는다. 턴이 끝날 때 맞힌 공격 하나마다 체력을 2% 되찾는다. 합에서 이기거나 수비해 한 번도 먹지 못하게 하면 허기로 크게 취약해진다.`,
 start(B,b,s){s.h={}},hit(B,b,s,a,t){if(a===b&&t&&!t.side)s.h[t.uid]=(s.h[t.uid]||0)+(Hp_.isDef(B,t)?0:1)},
 now(B,b,s){const p=pairs(B,b).length,d=def(B).length,q=B.slots.filter(x=>x.u===b).length;return{x:`노리는 공격 ${q}개, 막거나 맞붙은 것 ${Math.min(q,p+d)}개`,ok:q?p+d>=q:null,v:q?Math.min(1,(p+d)/q):0}},
 end(B,b,s){if(!alive(b))return;const n_=Object.values(s.h||{}).reduce((x,y)=>x+y,0);if(n_){heal(b,Math.min(10,2*n_));say(B,'배를 채웠다',1)}else if(!b.stag){E.buff(b,'frag',3);say(B,'먹지 못했다. 다음 턴 취약 3')}}}),
onesided:(n)=>({n:'한 사람의 말',r:`${J(n,'은','는')} 한 번에 한 사람의 말만 듣는다. 정확히 한 사람만 공격하고 나머지가 수비하면 크게 취약해진다. 둘 이상이 나서면 모두 체력 4%를 잃는다.`,
 now(B){const a=att(B).length;return{x:`나선 사람 ${a}명. 한 사람만`,ok:can(B).length?a==1:null,v:a==1?1:a==0?.4:0}},
 plan(B,b){const a=att(B).length;if(a==1){open(B,b,5);say(B,'한 사람의 말이 닿았다. 취약 5')}else if(a>1){for(const u of live(B))pct(B,u,4);say(B,'여럿의 말은 소음이다',1)}}}),
mercy:(n)=>({n:'쌓이는 업',r:`${J(n,'을','를')} 때린 코인이 업으로 쌓인다. 열둘을 넘기면 가장 많이 때린 사람에게 돌아온다(체력 20%). 모두 손을 멈추고 수비하는 턴이 있으면 업이 풀리고 크게 취약해진다.`,
 now(B,b,s){const c=(s.n||0)+coins(B),a=att(B).length;return{x:a?'이번 턴까지 쌓이는 업':'모두 손을 멈췄다',ok:can(B).length?(a?c<=12:s.n>0||null):null,v:a?(c<=12?.7:0):(s.n>6?1:.3),g:[Math.min(12,a?c:s.n||0),12]}},
 plan(B,b,s){const l=att(B);if(!l.length){if(s.n>0){open(B,b,5);say(B,'업이 풀렸다. 취약 5')}s.n=0;s.w=0;return}s.n=(s.n||0)+coins(B);const m=l.sort((x,y)=>y.k.c-x.k.c)[0].u;if(s.n>12){s.n=0;pct(B,m,20);say(B,`업이 ${m.n}에게 돌아왔다`,1)}}}),
counter:(n)=>({n:'되돌려주기',r:`${J(n,'은','는')} 매 턴 무언가를 던진다. 합에서 이기면 던진 것이 제자리에 박혀 취약해진다(이긴 만큼). 한 번도 되돌려주지 못하면 무작위 한 사람이 체력 10%를 잃는다.`,
 start(B,b,s){s.w=0},win(B,b,s,W,L){if(L===b)s.w++},now(B,b){const p=pairs(B,b).length;return{x:`맞받는 사람 ${p}명`,ok:can(B).length&&B.slots.some(x=>x.u===b)?p>0:null,v:Math.min(1,p/2)}},
 end(B,b,s){if(!alive(b))return;if(s.w){E.buff(b,'frag',2*s.w);say(B,`${s.w}개를 되돌려주었다. 다음 턴 취약 ${2*s.w}`)}else if(!b.stag){const u=one(B);if(u){pct(B,u,10);say(B,`${J(u.n,'이','가')} 맞았다`,1)}}}})
};return Object.assign((k,n)=>T[k](n),{T,J})})();

/* ===== 능력치 틀 ===== 등급이 같으면 세기도 같다. 고유한 것은 규칙과 기술 */
const MKF=(()=>{const hs=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h},SK=Object.keys(SIN);
const BN={slash:['할퀴기','베어 가르기','긋기'],pierce:['찌르기','쪼아 대기','꿰뚫기'],blunt:['들이받기','내리누르기','후려치기']};
const FX={wrath:'burn',lust:'bleed',sloth:'tremor',glut:'rupture',gloom:'sink',pride:'rupture',envy:'bleed'};
/* 죄악마다 파편은 이미 있는 것에서 고른다. 새 파편을 더하지 않아 힘이 불어나지 않는다 */
const SH={wrath:['oil','silver','tiger'],lust:['paint','thread','velvet'],sloth:['marks','secs','photo','gift'],glut:['rat','gbug','appetite'],gloom:['ampule','shell','frost','poem'],pride:['mblade','clock','receipt'],envy:['ledger','broom','deck','crumb']};
return(k,n,{hp,sin,t,sig,names,boss=1,look,xp=.5,dep=3,pw=0,sh,...o})=>{const h=hs(k),z=SK[(SK.indexOf(sin)+1+h%6)%7],z2=SK[(SK.indexOf(sin)+3+h%4)%7],T3=['slash','pierce','blunt'],R=[1,.75,1.25],nm=names||[BN[t][h%3],BN[T3[(T3.indexOf(t)+1+h%2)%3]][(h>>>3)%3]],f=FX[sin],g=FX[z];
 return{n,hp,spd:[2+h%3,5+h%3],res:T3.map((_,i)=>R[(i+h)%3]),sr:{[z2]:1.5,[sin]:.75},slots:boss?2:1,...(boss?{boss:1}:{}),look:look||k,shard:sh||SH[sin][h%SH[sin].length],xp,sk:boss?[S(nm[0],z,t,5+pw,2,4,`hit:${g}:1:1`),S(nm[1],sin,T3[(T3.indexOf(t)+1+h%2)%3],5+pw,3,3,`hit:${f}:1:1`),S(sig,sin,t,7+pw,2,7,`hit:${f}:3:1`)]:[S(nm[0],z,t,4,2,4,`hit:${g}:1:1`),S(sig,sin,t,5,2,5,`hit:${f}:2:1`)],pat:boss?[[0,1],[1,0],[2,0],[0,1]]:[[0,1]],drop:boss?.5:.2,...o}}})();

/* ===== 환상체 ===== */
const ABGR=['ZAYIN','TETH','HE','WAW','ALEPH'],WORK=['본능','통찰','애착','억압'];
const ABNO={};
{const HP=[250,285,320,360,400],NOTES={bald:'작업 확률이 네 가지 모두 0이다. 다만 우리 버스에는 해당 사항이 없다.',donttouch:''};
for(const l of AB_L){const[k,n,g,w,form,sin,t,gm,sig,d]=l.split('|'),id='ab_'+k;ABNO[k]={k,id,n,g:+g,w:w.split('/').map(x=>x=='-'?null:+x),form,sin,d,note:NOTES[k]||'',esc:gm!='-'};
 FOE[id]={...MKF(id,n,{hp:HP[+g],sin,t,sig,pw:+g>=4?1:0}),ab:1,nosp:1,form};if(gm!='-')GIM[id]=RT(gm,n);else FOE[id].still=1}
for(const l of AB_E){const[k,n,g,form,d,...c]=l.split('|');ABNO[k]={k,id:'ab_'+k,n,g:g=='t'?0:+g,tool:g=='t'?1:0,form,d,ch:c.map(x=>{const[a,b,fx]=x.split('>');return{a,b,fx}})};
 FOE['ab_'+k]={...MKF('ab_'+k,n,{hp:250,sin:'gloom',t:'blunt',sig:n}),ab:1,still:1,form}}}

/* ===== 시련 ===== 색과 시간대는 설정집의 표. 새벽과 정오는 잔챙이, 어스름과 자정은 강적이다 */
const ORD_T=['새벽','정오','어스름','자정'];
const ORDEAL=`green|녹빛|1111|machine|envy|slash|기계|이 몸은 누구의 것이냐고 묻는 기계들|왜 만들어졌는지 묻는 철탑|charge|type
violet|자색|1101|eye|gloom|blunt|이형|이해해 달라고 말하는 덩어리|사랑한다는 말을 기둥으로 세우는 것||onesided
crimson|진홍|1110|doll|lust|slash|광대|웃겨 주겠다며 격리실 문을 여는 광대|셋이 하나로 접힌 광대|mark|
amber|호박색|1011|bug|glut|pierce|벌레|완벽한 한 끼를 찾는 벌레 떼|먹이사슬의 맨 위에서 땅을 파고 온 것|feed|feed
indigo|쪽빛|0100|ghost|glut|slash|청소부|언제나처럼 새벽 세 시에 온 사람들|||
white|백색|1111|knight|pride|pierce|해결사|특색에 버금가는 해결사|머리를 대신해 온 발톱|scale|onesided`.split('\n').map(l=>{const[k,n,t,form,sin,ty,who,a,b,g2,g3]=l.split('|');return{k,n,t,form,sin,ty,who,a,b,g:[0,0,g2,g3]}});
for(const o of ORDEAL)[...o.t].forEach((x,i)=>{if(x=='0')return;const k=`or_${o.k}${i}`,n=`${o.n} ${ORD_T[i]}`,b=i>1;FOE[k]={...MKF(k,n,{hp:b?300+60*(i-2):62+i*18,sin:o.sin,t:o.ty,sig:n,boss:b?1:0}),ord:i,form:o.form,nosp:1,...(b?{ab:1}:{})};if(b)GIM[k]=RT(o.g[i]||'type',n)});

/* ===== 죄종 ===== 거울 던전의 층을 채우던 잔챙이 자리에 섞인다 */
const PECC=`wrath|분노|beast|blunt|이를 가는 소리가 먼저 온다
lust|색욕|worm|slash|껴안은 채로 자라난 것
sloth|나태|orb|blunt|굴러오지도 않는다. 우리가 밟는다
glut|탐식|flower|pierce|입이 뿌리 쪽에 있다
gloom|우울|fish|blunt|눈물이 마른 자리에 비늘이 났다
pride|오만|knight|slash|내려다보려고 목이 길어졌다
envy|질투|ghost|pierce|남의 얼굴을 빌려 쓰고도 모자란다`.split('\n').map(l=>{const[k,n,form,t,d]=l.split('|');FOE['pc_'+k]={...MKF('pc_'+k,n+' 죄종',{hp:66,sin:k,t,sig:n+'의 이빨',boss:0}),form,nosp:1};return{k,n,d}});
POOL[0].push('pc_sloth','pc_gloom');POOL[1].push('pc_envy','pc_sloth');POOL[2].push('pc_glut','pc_wrath');POOL[3].push('pc_lust','pc_envy');POOL[4].push('pc_pride','pc_wrath');

/* ===== 부서 ===== 세피라와 코어 억제. 장면의 말은 새로 썼고, 결핍과 깨달음은 설정집의 표를 따른다 */
const SEPH=`malkuth|말쿠트|지휘팀|0|pride|slash|music|업무 지시|수첩이 벌써 세 권째인 부장. 실수를 적느라 새 실수를 할 틈이 없다.|“괜찮아요! 다시 적으면 돼요. 다시, 처음부터, 전부.” 지시서가 섞이기 시작했다. 어느 줄이 먼저였는지 본인도 모른다.|수첩을 덮은 손이 허리를 폈다. 똑바로 설 수 있는 의지. 그것은 누가 인정해 주지 않아도 되는 자세였다.|cred+5
yesod|예소드|정보팀|3|gloom|pierce|avert|검열된 문장|장갑을 두 겹 낀 부장. 규정집의 모서리가 전부 직각이다.|“보지 마십시오. 오염된 것은 정보가 아니라 저입니다.” 화면이 얼룩으로 덮였다.|얼룩은 처음부터 화면 바깥에 있었다. 분별할 수 있는 이성. 그가 장갑 하나를 벗었다.|sus-8
hod|호드|교육팀|6|lust|blunt|lonely|친절한 상담|찻잔을 두 개 놓고 기다리는 부장. 하나는 늘 식은 채로 치워진다.|“저는 여러분을 위해서…! 위해서였다고요!” 상담실 문이 안쪽에서 잠겼다.|“착한 척이었어요. 그래도, 다음에는 진짜로 할 수 있을지도 몰라요.” 더 나은 존재가 될 수 있다는 희망.|trust.all+1
netzach|네짜흐|안전팀|9|sloth|blunt|quiet|초록 병|소파에 누운 부장. 누가 다쳤다고 하면 제일 먼저 일어나는데, 일어났다는 걸 들키기 싫어한다.|“깨우지 말랬잖아. 또 아침이야?” 병 깨지는 소리가 복도를 따라 이어졌다.|“…뭐, 내일도 한번 있어 볼까.” 삶을 이어 나갈 것이라는 용기는 하품처럼 생겼다.|heal+30
tiphereth|티페리트|중앙본부|12|envy|pierce|scale|둘이 하나|똑같은 옷의 아이 둘. 한쪽이 묻고 한쪽이 투덜댄다. 묻는 쪽은 벌써 여러 번 바뀌었다.|“이번 에녹은 저번 에녹이 아니야. 나만 알아. 나만 매번 처음부터 알아야 해.” 저울 양쪽에 같은 아이가 앉았다.|“왜 있는지 몰라도, 있어 보자고 했어. 걔가.” 존재의 의미에 대한 기대. 의자 하나가 비어 있었고, 치우지 않기로 했다.|pain-10
gebura|게부라|징계팀|15|wrath|slash|counter|붉은 전류|담배 대신 부품이 타는 부장. 환상체를 이야기할 때만 목소리가 사람 같다.|“전부 부순다. 이번엔 하나도 안 놓친다.” 기계 팔 넷이 서로 다른 무기를 들었다. 하나는 내가 아는 대검이었다.|“지키는 건, 부수는 것보다 오래 걸리더군.” 지켜 내는 용기. 그가 대검을 등에 도로 멨다.|exp+30
chesed|헤세드|복지팀|18|gloom|blunt|mercy|식은 커피|커피 향이 나는 부장. 최선을 다하지 않는 데 최선을 다한다. 한 번 다해 본 적이 있어서다.|“열심히 하면 누가 죽던가요? 저는 셌습니다.” 잔이 기울고, 바닥이 뜨거워졌다.|“맡겨 볼까요. 이번에는 사람을 보고.” 기꺼이 믿으며 맡길 수 있는 상대. 커피가 아직 따뜻했다.|sp+15,trust.all+1
binah|비나|추출팀|21|pride|pierce|onesided|요정|홍차를 마시는 옛 조율자. 우물가에서 이쪽을 다 읽은 얼굴로 기다린다.|“두려움을 가르쳐 주지. 이름부터 부를 수 있게.” 기둥이 소리 없이 세워졌다. 내가 아는 어떤 싸움보다 조용했다.|“굴레가 보이나? 보이면 됐네. 끊는 것은 그다음 일이야.” 그가 나에게만 잔을 하나 더 내밀었다.|ero-12
hokma|호크마|기록팀|24|sloth|slash|echo|되감기|시계를 거꾸로 차는 부장. 끝나지 않는 하루가 곧 천국이라고 믿는다. 끝을 본 적이 있어서.|“멈추게. 이 하루를 백 번 더 주겠네. 아무도 죽지 않은 채로.” 단테의 시계가 처음으로 다른 시계의 눈치를 보았다.|“과거를 안고도 앞을 만들 수 있다는 건가.” 그가 시계를 바로 찼다. 단테가 고개를 끄덕였다.|pain-16
kether|케테르|설계팀|27|gloom|slash|type|세 개의 문|한 사람이 버린 세 얼굴. 문을 닫는 자, 가라앉자는 자, 풀어 버리자는 자.|아벨이 문을 닫았다. 아브람이 사직서를 돌렸다. 아담이 천장을 가리켰다. 셋 다 같은 목소리였다. 관리자의 목소리였다.|세 얼굴이 한 사람에게 돌아갔다. 자기 자신과 마주 보는 일. 나는 고개를 돌렸다. 아직 내 차례는 아니었다.|ero-15,pain-10`.split('\n').map((l,i)=>{const[k,n,t,q,sin,ty,g,sig,d,a,b,fx]=l.split('|'),id='se_'+k;FOE[id]={...MKF(id,n,{hp:300+i*14,sin,t:ty,sig,pw:i>6?1:0,sh:null}),ab:1,form:i==9?'mirror':'machine'};GIM[id]=RT(g,n);return{k,id,n,t,q:+q,d,a,b,fx}});

/* ===== 진행 규칙 ===== */
Object.assign(C,{
 ab:G=>G.ab||(G.ab={n:0,o:{},deck:[],d:0,se:{},ord:0,due:0}),
 /* 회차를 넘어 남는 관찰 기록 */
 abSeen:(M,k)=>((M.abn||{})[k]||0),
 abLearn:(M,k,v)=>{M.abn=M.abn||{};M.abn[k]=Math.min(4,Math.max(M.abn[k]||0,v))},
 abMax:G=>Math.min(4,1+C.tier(G)),
 abPool:G=>{const a=C.ab(G),m=C.abMax(G);return Object.keys(ABNO).filter(k=>ABNO[k].g<=m&&(a.o[k]||0)<(ABNO[k].ch?1:3))},
 /* 하루에 세 칸이 열린다. 문을 하나 고르면 나머지는 닫힌다 */
 abDeck:G=>{const a=C.ab(G);if(a.d!=G.day||!a.deck.length||a.deck.every(k=>!k)){const l=C.abPool(G),m=C.abMax(G),wt=k=>(ABNO[k].g==m?3:ABNO[k].g==m-1?2:1)*(ABNO[k].ch?.55:1),o=[];while(o.length<3&&l.length){let r=E.rng()*l.reduce((n,k)=>n+wt(k),0),i=0;while((r-=wt(l[i]))>0&&i<l.length-1)i++;o.push(l.splice(i,1)[0])}a.deck=o;a.d=G.day}return a.deck},
 HAND:{yisang:[0,2,1,0],faust:[0,2,0,1],donqui:[1,0,2,0],ryoshu:[0,1,0,2],meur:[1,0,0,2],honglu:[0,1,2,0],heath:[2,0,0,1],ishmael:[1,1,0,1],rodya:[2,0,1,0],sinclair:[0,1,2,0],outis:[0,2,0,1],gregor:[1,0,1,1]},
 abOdds:(G,k,who,i)=>{const w=ABNO[k].w[i];if(w===null)return null;if(w<=0)return Math.max(0,w);const c=C.cond(G,who);return Math.round(clamp(w+(C.HAND[who][i]||0)*8+(G.trust[who]||0)+(c.sp<-10?-10:0)+8,3,96))},
 /* 상자 열 개를 하나씩 뽑는다. 7개부터 좋음, 4개부터 보통 */
 abWork:(G,M,k,who,i)=>{const a=C.ab(G),x=ABNO[k],p=C.abOdds(G,k,who,i),r={box:[],p};for(let j=0;j<10;j++)r.box.push(E.rng()*100<(p||0)?1:0);const n=r.box.reduce((q,v)=>q+v,0),c=C.cond(G,who);r.n=n;r.g=n>=7?2:n>=4?1:0;a.n++;a.deck=[];
  if(k=='bald'){r.g=1;r.bald=1}
  if(r.g){const e=Math.round((22+G.lv*3)*(r.g>1?1.15:.65));r.exp=e;r.up=C.addExp(G,e);a.o[k]=(a.o[k]||0)+(r.g>1?1:.5)}
  if(r.g==2)c.sp=clamp(c.sp+4,-45,45);else c.hp=clamp(c.hp-(r.g?.05:.2),.1,1);if(!r.g)c.sp=clamp(c.sp-12,-45,45);
  C.abLearn(M,k,r.g==2?2:1);if(a.o[k]>=3){a.o[k]=3;C.abLearn(M,k,3);const s=FOE[x.id].shard;r.s={id:s,...C.gain(G,s)}}
  r.esc=!r.g&&x.esc;C.abTick(G);return r},
 abPick:(G,M,k,i)=>{const a=C.ab(G),c=ABNO[k].ch[i];a.n++;a.o[k]=1;a.deck=[];C.abLearn(M,k,3);const r={t:c.b,fx:C.apply(G,c.fx).filter(x=>x.x)};C.abTick(G);return r},
 /* 다섯 번 일할 때마다 시련이 온다 */
 abTick:G=>{const a=C.ab(G);if(a.n%5==0){a.due=1}},
 abOrd:G=>{const a=C.ab(G),i=Math.min(3,a.ord%4,C.tier(G)+1),l=ORDEAL.filter(o=>o.t[i]=='1'),o=l[Math.floor(E.rng()*l.length)];return`or_${o.k}${i}`},
 zone:(G,n,s,bg)=>{G.run={n,s,bg,cols:[],col:0,zone:1};return G.run},
 zoneNode:(G,n,foes,o)=>({t:'boss',n,foes,l:0,lv:C.lv(G,{t:'boss',l:0,foes}),cap:3,...o}),
 sephOpen:G=>{const a=C.ab(G),i=SEPH.findIndex(s=>!a.se[s.k]);return i>=0&&a.n>=SEPH[i].q?SEPH[i]:null}
});
