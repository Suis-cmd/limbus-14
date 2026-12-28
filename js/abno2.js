/* 환상체와 접대 손님이 함께 쓰는 규칙 틀. n 은 그 이름, 문장은 틀마다 하나 */
const RT=(()=>{const {say,att,def,can,live,pairs,open,pct,heal,has}=Hp_;
const J=(n,a,b)=>{const m=n.replace(/\s*\([^)]*\)$/,'')||n,c=m.charCodeAt(m.length-1)-44032;return n+(c>=0&&c<11172?c%28>0?a:b:a)};
const at=(B,b)=>att(B).filter(x=>E.tgtUnit(B,x.a)===b),coins=B=>att(B).reduce((n,x)=>n+x.k.c+(x.a.kind=='ego'?1:0),0);
const all=(B,n)=>{for(const u of live(B))E.sp(u,n)},one=B=>{const l=live(B);return l[Math.floor(E.rng()*l.length)]};
const kinds=B=>[...new Set(can(B).flatMap(u=>u.sk.map(k=>k.t)))],sins=B=>[...new Set(can(B).flatMap(u=>u.sk.map(k=>k.sin)))];
const roll=(l,old)=>{const m=l.filter(x=>x!=old);return(m.length?m:l)[Math.floor(E.rng()*(m.length||l.length))]};
const T={
watch:(n)=>({n:'지켜보는 눈',r:`${J(n,'은','는')} 혼자 공격해서는 약해지지 않는다. 매 턴 두 사람 이상이 ${J(n,'을','를')} 공격하면 취약해진다. 그러지 못하면 모두의 정신력이 8 깎이고 ${n}의 다음 턴 위력이 2 오른다.`,
 now(B,b){const c=at(B,b).length,q=Math.min(2,can(B).length);return{x:`${J(n,'을','를')} ${q}명 이상 공격해야 한다 · 지금 ${c}명`,ok:q?c>=q:null,v:q?Math.min(1,c/q):0}},
 plan(B,b,s){const o=this.now(B,b,s);if(o.ok){open(B,b,2);say(B,'눈을 떼지 않았다. 취약 2')}else if(o.ok===false){all(B,-8);E.buff(b,'pow',2);say(B,'눈을 뗀 사이 가까이 다가왔다. 정신력 -8',1)}}}),
avert:(n)=>({n:'보면 안 되는 것',r:`${J(n,'은','는')} 두 턴마다 똑바로 보면 안 되는 모습을 드러낸다. 그 턴에 ${J(n,'을','를')} 공격한 사람은 정신력이 14 줄어든다. 모두가 수비하거나 다른 적을 공격하면 크게 취약해진다.`,
 start(B,b,s){s.h=B.turn%2==0&&canAct(b)?1:0},now(B,b,s){const c=at(B,b).length;return s.h?{x:`이번 턴에는 ${J(n,'을','를')} 공격하면 안 된다`,ok:!c,v:c?0:1}:{x:'이번 턴은 공격해도 된다 · 다음 턴에는 공격하면 안 된다',ok:null,v:c?.6:0}},
 plan(B,b,s){if(!s.h)return;const l=at(B,b);if(l.length){for(const x of l)E.sp(x.u,-14);say(B,'똑바로 보고 말았다. 정신력 -14',1)}else{open(B,b,4);say(B,'아무도 똑바로 보지 않았다. 취약 4')}}}),
type:(n)=>({n:'매 턴 바뀌는 약점',r:`${n}의 약점은 매 턴 참격, 관통, 타격 가운데 하나로 바뀐다. 약점인 유형으로 공격하면 피해가 1.35배, 다른 유형이면 0.8배가 된다. 두 사람 이상이 약점을 공격하면 취약해진다.`,
 start(B,b,s){s.t=roll(kinds(B),s.t)||'slash'},mult:(B,b,s,a,t,k)=>t===b&&a!==b?k.t==s.t?1.35:.8:1,
 now(B,b,s){const l=at(B,b),g=l.filter(x=>x.k.t==s.t).length;return{x:`${Hp_.TY[s.t]}으로 ${Math.min(2,can(B).length)}명 이상 공격해야 한다 · 지금 ${g}명`,ok:l.length?g>=Math.min(2,can(B).length):null,v:l.length?g/l.length:0}},
 plan(B,b,s){if(this.now(B,b,s).ok){open(B,b,2);say(B,'약점을 제대로 찔렀다. 취약 2')}}}),
sin:(n)=>({n:'요구하는 죄악',r:`${J(n,'은','는')} 매 턴 죄악 하나를 요구한다. 그 죄악의 기술로 공격한 사람은 정신력 6을 회복하고, ${J(n,'은','는')} 취약해진다. 아무도 쓰지 않으면 모두의 정신력이 7 깎인다.`,
 start(B,b,s){s.z=roll(sins(B),s.z)},now(B,b,s){const l=att(B),g=l.filter(x=>x.k.sin==s.z).length;return{x:s.z?`${SIN[s.z][0]} 기술로 한 명 이상 공격해야 한다 · 지금 ${g}명`:'이번 턴은 요구가 없다',ok:s.z&&can(B).length?g>0:null,v:g?1:0}},
 plan(B,b,s){const o=this.now(B,b,s);if(o.ok){open(B,b,3);for(const x of att(B))if(x.k.sin==s.z)E.sp(x.u,6);say(B,'요구를 들어주었다. 취약 3')}else if(o.ok===false){all(B,-7);say(B,'요구를 들어주지 않았다. 정신력 -7',1)}}}),
charge:(n)=>({n:'힘 모으기',r:`${J(n,'은','는')} 매 턴 힘을 1칸 모은다. 합에서 이길 때마다 2칸이 줄어든다. 4칸이 되면 모은 힘을 터뜨려 모두가 체력 14%를 잃는다(수비한 사람은 7%). 터뜨린 다음 턴에는 크게 취약해진다.`,
 start(B,b,s){s.n=s.n||0},win(B,b,s,W,L){if(L===b)s.n=Math.max(0,s.n-2)},
 now(B,b,s){const f=s.n>=3,d=def(B).length,p=pairs(B,b).length;return{x:f?'이번 턴에 터진다. 합에서 이겨 힘을 빼거나, 수비로 버텨야 한다 · 모은 힘':'합에서 이기면 모은 힘이 줄어든다 · 모은 힘',ok:can(B).length?(f?d+p>0:p>0||null):null,v:f?Math.min(1,(d+p)/2):p?.7:.2,g:[s.n,4]}},
 plan(B,b,s){s.d=def(B).map(u=>u.uid)},end(B,b,s){if(!alive(b))return;if(!b.stag)s.n++;if(s.n>=4){s.n=0;say(B,`${J(n,'이','가')} 모은 힘을 터뜨렸다`,1);for(const u of live(B))pct(B,u,(s.d||[]).includes(u.uid)?7:14);E.buff(b,'frag',4)}}}),
mark:(n)=>({n:'한 사람만 노린다',r:`${J(n,'은','는')} 매 턴 한 사람을 정해 노린다. 그 사람이 수비하면 ${J(n,'이','가')} 취약해지니, 나머지가 그 틈에 공격하면 된다. 그 사람이 수비하지 않으면 체력 15%를 잃는다.`,
 start(B,b,s){const l=can(B);s.m=l.length?l[Math.floor(E.rng()*l.length)].uid:0},who:(B,s)=>B.al.find(u=>u.uid==s.m&&alive(u)),
 now(B,b,s){const u=this.who(B,s);if(!u)return{x:'이번 턴은 노리는 사람이 없다',ok:null,v:0};const d=Hp_.isDef(B,u);return{x:`${J(u.n,'을','를')} 노린다. ${J(u.n,'이','가')} 수비해야 한다${d?'':' · 아직 수비를 고르지 않았다'}`,ok:d,v:d?1:0}},mark(B,s,u){return u.uid==s.m?'노려짐':''},
 plan(B,b,s){const u=this.who(B,s);if(!u)return;if(Hp_.isDef(B,u)){open(B,b,2);say(B,`${J(u.n,'이','가')} 막아 냈다. 취약 2`)}else{pct(B,u,15);say(B,`${J(u.n,'이','가')} 막지 못했다`,1)}}}),
lonely:(n)=>({n:'다 같이 움직이기',r:`${J(n,'은','는')} 우리의 행동이 서로 다를 때 강해진다. 모두 공격하거나 모두 수비하면 취약해진다. 공격과 수비가 섞이면 모두의 정신력이 6 깎이고 ${n}의 다음 턴 위력이 1 오른다. 모두 수비하는 방법은 연달아 통하지 않는다.`,
 now(B){const a=att(B).length,c=can(B).length;return{x:`다 같이 공격하거나, 다 같이 수비해야 한다 · 지금 공격 ${a}명, 수비 ${c-a}명`,ok:c?a==0||a==c:null,v:c?Math.max(a,c-a)/c:0}},
 plan(B,b,s){const o=this.now(B);if(o.ok&&(att(B).length||!s.q)){s.q=att(B).length?0:1;open(B,b,2);say(B,'모두가 똑같이 움직였다. 취약 2')}else if(o.ok===false){all(B,-6);E.buff(b,'pow',1);say(B,'손발이 맞지 않았다. 정신력 -6',1)}}}),
music:(n)=>({n:'악장마다 정해진 인원',r:`${J(n,'은','는')} 매 턴 다른 악장을 연주한다. 악장마다 공격해야 하는 사람 수가 정해져 있다. 정확히 맞추면 취약해지고, 틀리면 모두의 정신력이 7 깎인다.`,
 start(B,b,s){const c=can(B).length;s.q=c?Math.max(0,Math.min(c,[1,2,3,0,2][(B.turn-1)%5])):0},
 now(B,b,s){const a=att(B).length;return{x:`${(B.turn-1)%5+1}악장: 정확히 ${s.q}명만 공격해야 한다 · 지금 ${a}명`,ok:can(B).length?a==s.q:null,v:Math.max(0,1-Math.abs(a-s.q)/2)}},
 plan(B,b,s){const o=this.now(B,b,s);if(o.ok){open(B,b,3);say(B,'인원을 맞췄다. 취약 3')}else if(o.ok===false){all(B,-7);say(B,'인원이 틀렸다. 정신력 -7',1)}}}),
echo:(n)=>({n:'한 번 본 공격을 외운다',r:`${J(n,'은','는')} 사람마다 마지막으로 쓴 죄악을 외운다. 같은 사람이 같은 죄악으로 또 공격하면 ${J(n,'이','가')} 체력을 5% 회복한다. 공격한 사람이 모두 전과 다른 죄악을 쓰면 취약해진다.`,
 bad:(B,s)=>att(B).filter(x=>(s.p||{})[x.u.uid]==x.k.sin),now(B,b,s){const l=att(B),g=this.bad(B,s).length;return{x:`각자 저번과 다른 죄악으로 공격해야 한다${g?` · 똑같이 쓰는 사람 ${g}명`:''}`,ok:l.length?!g:null,v:l.length?1-g/l.length:0}},
 plan(B,b,s){const l=att(B),g=this.bad(B,s).length;if(g){heal(b,5*g);say(B,'외운 공격이었다. 체력을 회복했다',1)}else if(l.length&&B.turn>1){open(B,b,2);say(B,'처음 보는 공격뿐이었다. 취약 2')}s.p={...s.p};for(const x of l)s.p[x.u.uid]=x.k.sin}}),
scale:(n)=>({n:'공격과 수비를 반반으로',r:`${J(n,'은','는')} 공격하는 사람과 수비하는 사람의 수를 견준다. 차이가 한 명 이하면 취약해진다. 두 명 이상 벌어지면 모두 체력 5%를 잃는다.`,
 now(B){const a=att(B).length,d=can(B).length-a;return{x:`공격하는 사람과 수비하는 사람의 수가 비슷해야 한다 · 공격 ${a}명, 수비 ${d}명`,ok:can(B).length?Math.abs(a-d)<=1:null,v:Math.max(0,1-Math.abs(a-d)/4)}},
 plan(B,b){const o=this.now(B);if(o.ok){open(B,b,3);say(B,'공격과 수비가 균형을 이뤘다. 취약 3')}else if(o.ok===false){for(const u of live(B))pct(B,u,5);say(B,'한쪽으로 기울었다. 체력 -5%',1)}}}),
seventh:(n)=>({n:'코인 일곱 개',r:`${J(n,'은','는')} 우리가 공격에 쓴 코인을 턴을 넘겨 가며 센다. 합계가 정확히 7이 되면 크게 취약해진다. 7을 넘기면 아무나 한 사람이 체력 18%를 잃는다. 어느 쪽이든 다시 0부터 센다.`,
 now(B,b,s){const c=(s.n||0)+coins(B);return{x:`우리가 쓴 코인을 모두 더해 정확히 7이 되어야 한다 · 이번 턴까지 ${c}개`,ok:att(B).length?c<=7:null,v:c==7?1:c<7?.55:0,g:[Math.min(7,c),7]}},
 plan(B,b,s){const c=(s.n||0)+coins(B);if(c==7){s.n=0;open(B,b,5);say(B,'정확히 일곱 개였다. 취약 5')}else if(c>7){s.n=0;const u=one(B);if(u){pct(B,u,18);say(B,`코인이 일곱 개를 넘었다. ${J(u.n,'이','가')} 체력을 잃었다`,1)}}else s.n=c}}),
quiet:(n)=>({n:'코인은 다섯 개까지',r:`${J(n,'은','는')} 우리가 코인을 적게 쓰면 방심한다. 한 턴에 공격에 쓰는 코인이 모두 합쳐 5개 이하면 취약해진다. 5개를 넘기면 모두의 정신력이 4 깎이고 ${n}의 다음 턴 위력이 2 오른다.`,
 now(B){const c=coins(B);return{x:`공격 기술의 코인을 모두 더해 5개 이하여야 한다 · 지금 ${c}개`,ok:att(B).length?c<=5:null,v:c&&c<=5?1:c?0:.3}},
 plan(B,b){if(!att(B).length)return;if(coins(B)<=5){open(B,b,3);say(B,'방심하고 있다. 취약 3')}else{E.buff(b,'pow',2);all(B,-4);say(B,'코인을 너무 많이 썼다. 정신력 -4',1)}}}),
feed:(n)=>({n:'공격한 만큼 회복한다',r:`${J(n,'은','는')} 수비하지 않은 사람을 공격하면 코인 하나마다 체력을 2% 회복한다(한 턴에 10%까지). 모두가 합에서 이기거나 수비해서 합 없이 공격받는 사람이 없으면 다음 턴 크게 취약해진다.`,
 start(B,b,s){s.h={}},hit(B,b,s,a,t){if(a===b&&t&&!t.side)s.h[t.uid]=(s.h[t.uid]||0)+(Hp_.isDef(B,t)?0:1)},
 now(B,b,s){const p=pairs(B,b).length,d=def(B).length,q=B.slots.filter(x=>x.u===b).length;return{x:`날아오는 공격 ${q}개를 모두 합이나 수비로 막아야 한다 · 지금 ${Math.min(q,p+d)}개`,ok:q?p+d>=q:null,v:q?Math.min(1,(p+d)/q):0}},
 end(B,b,s){if(!alive(b))return;const n_=Object.values(s.h||{}).reduce((x,y)=>x+y,0);if(n_){heal(b,Math.min(10,2*n_));say(B,'공격한 만큼 체력을 회복했다',1)}else if(!b.stag){E.buff(b,'frag',3);say(B,'합 없이 공격하지 못했다. 다음 턴 취약 3')}}}),
onesided:(n)=>({n:'한 번에 한 사람만',r:`${J(n,'은','는')} 여럿이 한꺼번에 공격하면 반격한다. 매 턴 정확히 한 사람만 공격하고 나머지가 수비하면 크게 취약해진다. 둘 이상이 공격하면 모두 체력 4%를 잃는다.`,
 now(B){const a=att(B).length;return{x:`정확히 한 명만 공격해야 한다 · 지금 ${a}명`,ok:can(B).length?a==1:null,v:a==1?1:a==0?.4:0}},
 plan(B,b){const a=att(B).length;if(a==1){open(B,b,5);say(B,'한 사람만 나섰다. 취약 5')}else if(a>1){for(const u of live(B))pct(B,u,4);say(B,'둘 이상이 나섰다. 체력 -4%',1)}}}),
mercy:(n)=>({n:'공격할수록 쌓이는 업보',r:`우리가 공격에 쓴 코인만큼 업보가 쌓인다. 12를 넘기면 그 턴에 코인을 가장 많이 쓴 사람이 체력 20%를 잃는다. 그 전에 모두가 한 턴 수비하면 업보가 0이 되고 ${J(n,'이','가')} 크게 취약해진다.`,
 now(B,b,s){const c=(s.n||0)+coins(B),a=att(B).length;return{x:a?'업보가 12를 넘기 전에 다 같이 수비해야 한다 · 이번 턴까지':'다 같이 수비하면 업보가 사라진다 · 쌓인 업보',ok:can(B).length?(a?c<=12:s.n>0||null):null,v:a?(c<=12?.7:0):(s.n>6?1:.3),g:[Math.min(12,a?c:s.n||0),12]}},
 plan(B,b,s){const l=att(B);if(!l.length){if(s.n>0){open(B,b,5);say(B,'업보가 풀렸다. 취약 5')}s.n=0;s.w=0;return}s.n=(s.n||0)+coins(B);const m=l.sort((x,y)=>y.k.c-x.k.c)[0].u;if(s.n>12){s.n=0;pct(B,m,20);say(B,`업보가 ${m.n}에게 돌아왔다`,1)}}}),
counter:(n)=>({n:'합에서 이겨라',r:`${n}에게 합에서 이길 때마다 다음 턴 취약이 2씩 쌓인다. 한 턴에 한 번도 이기지 못하면 아무나 한 사람이 체력 10%를 잃는다.`,
 start(B,b,s){s.w=0},win(B,b,s,W,L){if(L===b)s.w++},now(B,b){const p=pairs(B,b).length;return{x:`합에서 한 번 이상 이겨야 한다 · 합을 거는 사람 ${p}명`,ok:can(B).length&&B.slots.some(x=>x.u===b)?p>0:null,v:Math.min(1,p/2)}},
 end(B,b,s){if(!alive(b))return;if(s.w){E.buff(b,'frag',2*s.w);say(B,`합에서 ${s.w}번 이겼다. 다음 턴 취약 ${2*s.w}`)}else if(!b.stag){const u=one(B);if(u){pct(B,u,10);say(B,`합에서 한 번도 이기지 못했다. ${J(u.n,'이','가')} 체력을 잃었다`,1)}}}})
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

/* ===== 시련 ===== 색과 시간대는 설정집의 표. 여명과 정오는 잔챙이, 어스름과 자정은 강적이다 */
const ORD_T=['여명','정오','어스름','자정'];
const ORDEAL=`green|녹빛|1111|machine|envy|slash|기계|자기 몸이 누구의 것인지 알고 싶어서, 사람의 몸을 뜯어보는 기계들이 온다|왜 만들어졌는지 알고 싶어 하는 거대한 철탑이 회사를 태우며 내려온다|charge|type
violet|자색|1101|eye|gloom|blunt|이형|말이 통하지 않는 덩어리들이 자기를 이해해 달라며 다가온다|사랑한다는 뜻으로 거대한 기둥을 떨어뜨리는 것이 온다||onesided
crimson|핏빛|1110|doll|lust|slash|광대|재미있게 해 주겠다며 격리실 문을 열고 다니는 광대들이 온다|광대 셋이 하나로 합쳐진 것이 온다|mark|
amber|호박색|1011|bug|glut|pierce|벌레|배부르게 먹을 것을 찾는 벌레 떼가 바닥에서 올라온다|무엇이든 잡아먹는 가장 큰 벌레가 땅을 파고 올라온다|feed|feed
indigo|쪽빛|0100|ghost|glut|slash|청소부|새벽 세 시가 되어, 남은 사람을 모두 녹이는 청소부들이 들어온다|||
white|백색|1111|knight|pride|pierce|해결사|아주 강한 해결사들이 회사의 비밀을 빼앗으러 온다|도시를 다스리는 머리가 회사를 없애려고 발톱을 보낸다|scale|onesided`.split('\n').map(l=>{const[k,n,t,form,sin,ty,who,a,b,g2,g3]=l.split('|');return{k,n,t,form,sin,ty,who,a,b,g:[0,0,g2,g3]}});
for(const o of ORDEAL)[...o.t].forEach((x,i)=>{if(x=='0')return;const k=`or_${o.k}${i}`,n=`${o.n} ${ORD_T[i]}`,b=i>1;FOE[k]={...MKF(k,n,{hp:b?300+60*(i-2):62+i*18,sin:o.sin,t:o.ty,sig:n,boss:b?1:0}),ord:i,form:o.form,nosp:1,...(b?{ab:1}:{})};if(b)GIM[k]=RT(o.g[i]||'type',n)});

/* ===== 죄종 ===== 거울 던전의 층을 채우던 잔챙이 자리에 섞인다 */
const PECC=`wrath|분노|beast|blunt|화가 나서 이를 가는 짐승
lust|색욕|worm|slash|서로 껴안은 몸이 떨어지지 않고 함께 자란 것
sloth|나태|orb|blunt|움직이기 싫어서 바닥에 누워 있는 것. 모르고 밟으면 덤벼든다
glut|탐식|flower|pierce|뿌리에 입이 달려서 땅에 있는 것을 모두 먹는 꽃
gloom|우울|fish|blunt|너무 울어서 눈물이 비늘로 굳은 물고기
pride|오만|knight|slash|남을 내려다보고 싶어서 목이 길어진 것
envy|질투|ghost|pierce|남이 부러워서 남의 얼굴을 자꾸 바꿔 쓰는 것`.split('\n').map(l=>{const[k,n,form,t,d]=l.split('|');FOE['pc_'+k]={...MKF('pc_'+k,n+' 죄종',{hp:66,sin:k,t,sig:n+'의 이빨',boss:0}),form,nosp:1};return{k,n,d}});
POOL[0].push('pc_sloth','pc_gloom');POOL[1].push('pc_envy','pc_sloth');POOL[2].push('pc_glut','pc_wrath');POOL[3].push('pc_lust','pc_envy');POOL[4].push('pc_pride','pc_wrath');

/* ===== 부서 ===== 세피라와 코어 억제. 장면의 말은 새로 썼고, 결핍과 깨달음은 설정집의 표를 따른다 */
const SEPH=`malkuth|말쿠트|지휘팀|0|pride|slash|music|업무 지시|실수를 하지 않으려고 모든 것을 수첩에 적는 부장. 벌써 세 권째다. 적느라 바빠서 오히려 새로운 실수를 한다.|“괜찮아요! 다시 적으면 돼요. 처음부터, 전부 다시.” 인정받고 싶은 마음이 너무 커져서 스스로를 멈추지 못한다. 지시서가 뒤섞여, 누구도 무엇을 해야 할지 모르게 되었다.|말쿠트가 수첩을 덮고 똑바로 섰다. 남이 칭찬해 주지 않아도 혼자 설 수 있다는 것을 알았다. 그것이 말쿠트가 찾던 ‘똑바로 설 수 있는 의지’였다.|cred+5
yesod|예소드|정보팀|3|gloom|pierce|avert|검열된 문장|규칙을 아주 엄격하게 지키는 부장. 장갑을 두 겹 끼고 있다. 예전에 자기 때문에 직원들이 병에 걸려 죽었다고 여겨서, 남과 닿지 않으려고 한다.|“보지 마십시오. 오염된 것은 정보가 아니라 저입니다.” 자기를 더럽다고 여기는 마음이 터져 나와, 화면이 온통 얼룩으로 덮였다.|얼룩은 예소드가 스스로 더럽다고 믿어서 보인 것이었다. 사실과 두려움을 구별하게 된 예소드가 장갑을 한 겹 벗었다. 그것이 ‘분별할 수 있는 이성’이었다.|sus-8
hod|호드|교육팀|6|lust|blunt|lonely|친절한 상담|언제나 친절한 부장. 상담하러 올 사람을 위해 찻잔을 두 개 놓고 기다린다. 하지만 아무도 오지 않아, 하나는 늘 식은 채로 치운다.|“저는 여러분을 위해서…! 위해서였다고요!” 착한 사람으로 보이고 싶었던 마음을 들키자, 호드는 상담실에 숨어 문을 잠갔다.|“착한 척이었어요. 그래도 다음에는 진짜로 할 수 있을지도 몰라요.” 호드는 자기 잘못을 인정하고, 더 나은 사람이 될 수 있다는 희망을 얻었다.|trust.all+1
netzach|네짜흐|안전팀|9|sloth|blunt|quiet|초록 병|늘 소파에 누워 있는 부장. 귀찮은 척하지만, 직원이 다쳤다고 하면 제일 먼저 일어난다. 들키면 부끄러워한다.|“깨우지 말랬잖아. 또 아침이야?” 끝나지 않는 하루가 괴로워 약과 술로 잊으려 한다. 병 깨지는 소리가 복도에 울렸다.|“…뭐, 내일도 한번 있어 볼까.” 살고 싶지 않다던 네짜흐가 하품을 하며 말했다. 그것이 ‘계속 살아가려는 용기’였다.|heal+30
tiphereth|티페리트|중앙본부|12|envy|pierce|scale|둘이 하나|똑같은 옷을 입은 두 아이, 티페리트와 에녹. 에녹은 망가질 때마다 새 에녹으로 바뀐다. 티페리트만 그것을 모두 기억한다.|“이번 에녹은 저번 에녹이 아니야. 나만 알아. 나만 매번 처음부터 알아야 해.” 친구를 되풀이해서 잃은 티페리트가 더는 참지 못했다.|“왜 있는지 몰라도, 있어 보자고 했어. 걔가.” 티페리트는 에녹이 남긴 말을 떠올렸다. 에녹의 의자는 비었지만 치우지 않기로 했다. 그것이 ‘살아 있는 까닭에 대한 기대’였다.|pain-10
gebura|게부라|징계팀|15|wrath|slash|counter|붉은 전류|몸이 기계로 된 부장. 예전에는 도시에서 가장 강한 해결사 ‘붉은안개’ 칼리였다. 동료를 지키지 못하고 죽은 일이 아직도 분하다.|“전부 부순다. 이번엔 하나도 안 놓친다.” 지키지 못한 분노로 기계 팔 네 개에 모두 무기를 들었다. 하나는 칼리가 쓰던 대검이었다.|“지키는 건, 부수는 것보다 오래 걸리더군.” 게부라가 대검을 도로 멨다. 부수는 힘이 아니라 ‘지켜 내는 용기’가 필요했다는 것을 알았다.|exp+30
chesed|헤세드|복지팀|18|gloom|blunt|mercy|식은 커피|커피를 좋아하고 느긋한 부장. 일을 열심히 하지 않으려고 한다. 예전에 회사가 시키는 대로 열심히 했다가 직원들이 많이 죽었기 때문이다.|“열심히 하면 누가 죽던가요? 저는 셌습니다.” 아무리 애써도 직원을 지킬 수 없었다는 마음이 터져 나와, 바닥이 뜨겁게 달아올랐다.|“맡겨 볼까요. 이번에는 사람을 보고.” 헤세드는 우리를 믿고 일을 맡겨 보기로 했다. 그것이 ‘기꺼이 믿고 맡길 수 있는 상대’였다. 커피는 아직 따뜻했다.|sp+15,trust.all+1
binah|비나|추출팀|21|pride|pierce|onesided|요정|홍차를 마시는 부장. 예전에는 도시를 다스리는 ‘머리’의 조율자였다. 만나자마자 내가 이 세계 사람이 아니라는 것을 알아챘다.|“두려움을 가르쳐 주지. 이름부터 부를 수 있게.” 비나는 우리가 두려움 앞에서도 설 수 있는지 시험하려고 한다. 소리도 없이 검은 기둥들이 세워졌다.|“굴레가 보이나? 보이면 됐네. 끊는 것은 그다음 일이야.” 비나는 우리가 두려움을 똑바로 보았다고 인정했다. 그리고 나에게만 홍차를 한 잔 더 주었다.|ero-12
hokma|호크마|기록팀|24|sloth|slash|echo|되감기|시계를 거꾸로 찬 부장. 이 회사의 똑같은 하루가 끝없이 되풀이되기를 바란다. 하루가 끝나지 않으면 관리자도 죽지 않기 때문이다.|“멈추게. 이 하루를 백 번 더 주겠네. 아무도 죽지 않은 채로.” 호크마는 관리자를 잃지 않으려고 시간을 되감는다. 단테의 시계가 그 힘에 끌려 흔들렸다.|“과거를 안고도 앞을 만들 수 있다는 건가.” 호크마가 시계를 바로 찼다. 지난 일을 잊지 않고도 앞으로 나아갈 수 있다는 것을 받아들였다. 단테가 고개를 끄덕였다.|pain-16
kether|케테르|설계팀|27|gloom|slash|type|세 개의 문|회사를 만든 관리자의 마음이 셋으로 나뉜 것이다. 아벨은 다 포기하자고 하고, 아브람은 이대로 주저앉자고 하고, 아담은 사람들의 욕망을 풀어 놓자고 한다.|세 사람이 차례로 앞을 막았다. 말하는 것은 달랐지만 목소리는 모두 같았다. 셋 다 관리자 한 사람이 버리고 싶어 한 마음이었기 때문이다.|관리자가 세 마음을 모두 자기 것으로 받아들였다. 버리고 싶은 자기 자신과 마주 본 것이다. 나는 고개를 돌렸다. 나도 언젠가 내 과거와 마주 보아야 하는데, 아직 용기가 없었다.|ero-15,pain-10`.split('\n').map((l,i)=>{const[k,n,t,q,sin,ty,g,sig,d,a,b,fx]=l.split('|'),id='se_'+k;FOE[id]={...MKF(id,n,{hp:300+i*14,sin,t:ty,sig,pw:i>6?1:0,sh:null}),ab:1,form:i==9?'mirror':'machine'};GIM[id]=RT(g,n);return{k,id,n,t,q:+q,d,a,b,fx}});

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
