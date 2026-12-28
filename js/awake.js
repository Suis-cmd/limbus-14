/* 맞섬: 높은 자리(간부 이상)를 덧쓰고 강적 앞에 서면, 상대도 아껴 둔 본모습을 꺼낸다.
   원래의 규칙은 그대로이고 두 번째 규칙이 하나 더 얹힌다. B.w={k,t,on,u,s} 는 글자와 숫자만 담아 싸움 도중 저장해도 이어진다 */
/* 자리의 급마다 [체력 배수, 위력, 본모습이 깨어나는 체력] */
const AWR={4:[1.06,2,.55],5:[1.14,3,.7],6:[1.28,5,.85]};
const AW_HAND=(B,k)=>Hp_.att(B).filter(k),AW_ON=(B,b)=>Hp_.pairs(B,b).length;
/* now: 지금 배치가 규칙에 맞는지 [글, 맞음]. end 는 턴이 끝날 때. plan 에서 지금 배치를 s 에 적어 두고 end 에서 갚는다 */
const AWAKE={
duel:{n:'일대일',r:'한 턴에 이 적을 공격하는 사람이 둘 이하면 적이 방심해 우리가 주는 피해가 25% 늘어난다. 셋 이상이 공격하면 우리가 주는 피해가 30% 줄고, 가장 빠른 사람이 반격당해 체력을 잃는다.',L:'“여럿이 오면 여럿을 벤다. 하나가 오면, 하나를 본다.”',
 v:(B,b)=>AW_HAND(B,x=>E.tgtUnit(B,x.a)===b).length,now:(n)=>[`이 적을 공격하는 사람을 둘 이하로 · 지금 ${n}명`,n?n<=2:null],mult:(s,a,t,b)=>t===b&&s.v?s.v<=2?1.25:.7:1,end:(B,b,s)=>{if(s.v>2){const u=Hp_.live(B).sort((x,y)=>y.cs-x.cs)[0];if(u){Hp_.say(B,`여럿이 덤볐다. 가장 빠른 ${C.josa(u.n,'이','가')} 베였다. 체력 -9%`,1);Hp_.pct(B,u,9)}}}},
guard:{n:'두꺼운 몸',r:'몸이 단단해서, 아무도 이 적과 합을 하지 않는 턴에는 우리가 주는 피해가 40% 줄어든다. 한 명이라도 합을 하는 턴에는 피해가 15% 늘어난다.',L:'“두드려 봐라. 문이 아니라 벽이다.”',
 v:AW_ON,now:n=>[n?'합을 건 사람이 있어 피해가 늘어난다':'한 명 이상 이 적에게 합 걸기',n>0],mult:(s,a,t,b)=>t===b?s.v?1.15:.6:1},
hunger:{n:'허기',r:'턴이 끝날 때 체력 비율이 가장 낮은 사람의 체력을 빼앗아 회복한다. 한 명이라도 수비하고 있으면 빼앗지 못하고 적이 체력을 잃는다.',L:'“아직 모자라. 너희 중 누가 제일 따뜻하지?”',
 v:B=>Hp_.def(B).length,now:n=>[n?'수비하는 사람이 있어 피를 빼앗기지 않는다':'한 명 이상 수비하기',n>0],end:(B,b,s)=>{if(s.v){Hp_.say(B,'피를 빼앗지 못해 제 살을 물었다. 체력 -3%');Hp_.pct(B,b,3)}else{const u=Hp_.live(B).sort((x,y)=>x.hp/x.max-y.hp/y.max)[0];if(u){Hp_.say(B,`${u.n}의 피를 빼앗아 회복했다`,1);Hp_.pct(B,u,8);Hp_.heal(b,3)}}}},
mirror:{n:'되비침',r:'셋 이상이 같은 죄악의 기술로 공격하면 우리가 주는 피해가 줄고, 우리 모두가 체력을 잃는다. 같은 죄악이 둘 이하면 피해가 18% 늘어난다.',L:'“네가 고른 색이구나. 돌려주지.”',
 v:B=>{const n={};for(const x of Hp_.att(B))n[x.k.sin]=(n[x.k.sin]||0)+1;return Math.max(0,...Object.values(n))},now:n=>[`같은 죄악으로 공격하는 사람을 둘 이하로 · 지금 ${n}명`,n?n<3:null],mult:(s,a,t,b)=>t===b&&s.v?s.v<3?1.18:.8:1,end:(B,b,s)=>{if(s.v>=3){Hp_.say(B,'셋 이상이 같은 죄악으로 공격했다. 전원 체력 -5%',1);for(const u of Hp_.live(B))Hp_.pct(B,u,5)}}},
fury:{n:'달아오름',r:'턴이 끝날 때마다 위력이 1씩 오른다(최대 4). 한 턴에 합에서 두 번 이기면 0으로 돌아간다.',L:'“이제야 몸이 풀린다.”',
 v:AW_ON,now:(n,s)=>[`이 적에게 합에서 두 번 이기기 · 지금 합 ${n}명 · 달아오름 ${s.h||0}`,n>=2],pow:(s,u,b)=>u===b?s.h||0:0,win:(B,s)=>{s.w=(s.w||0)+1},end:(B,b,s)=>{if((s.w||0)>=2){if(s.h)Hp_.say(B,'합에서 두 번 이겼다. 달아오름이 0이 되었다');s.h=0}else s.h=Math.min(4,(s.h||0)+1);s.w=0}},
chain:{n:'묶인 줄',r:'한 사람에게 줄이 걸린다. 그 사람이 수비하면 적이 끌려와 취약해진다. 수비하지 않으면 그 사람이 체력을 크게 잃는다.',L:'“도망칠 곳은 없다. 너희 중 하나에게 줄을 걸었으니.”',
 start:(B,b,s)=>{const l=Hp_.live(B);s.p=l.length?pick(l).uid:0},v:(B,b,s)=>{const u=B.al.find(x=>x.uid==s.p);return!u||u.dead?-1:Hp_.isDef(B,u)?1:0},now:(n,s,B)=>{const u=B.al.find(x=>x.uid==s.p);return u&&n>=0?[`줄에 묶인 ${u.id=='me'?'내가':C.josa(u.n,'이','가')} 수비하기`,n>0]:['이번 턴은 줄에 묶인 사람이 없다',null]},end:(B,b,s)=>{const u=B.al.find(x=>x.uid==s.p);if(!u||u.dead)return;if(s.v>0){Hp_.say(B,'수비하자 적이 끌려왔다. 취약 2');Hp_.frag(B,b,2)}else if(s.v==0){Hp_.say(B,`${C.josa(u.n,'이','가')} 줄에 끌려갔다. 체력 -11%`,1);Hp_.pct(B,u,11)}}},
count:{n:'초읽기',r:'매 턴 하나씩 센다. 셋을 다 세면 모두가 체력을 크게 잃는다. 그 전에 한 턴 안에 적에게 최대 체력의 7%만큼 피해를 입히면 처음부터 다시 센다.',L:'“셋까지만 세겠다. 둘까지 들은 사람은 많았지.”',
 v:()=>0,now:(n,s)=>[`한 턴에 체력 7% 깎아 다시 세게 하기 · 셋까지 ${3-(s.c||0)}턴`,(s.c||0)<2?null:false],start:(B,b,s)=>{s.hp=b.hp},end:(B,b,s)=>{if((s.hp||0)-b.hp>=b.max*.07){if(s.c)Hp_.say(B,'큰 피해를 받아 처음부터 다시 센다');s.c=0;return}s.c=(s.c||0)+1;if(s.c>=3){s.c=0;Hp_.say(B,'“셋.” 전원 체력 -13%',1);for(const u of Hp_.live(B))Hp_.pct(B,u,13)}else Hp_.say(B,s.c==1?'“하나.”':'“둘.”',1)}},
order:{n:'차례',r:'위에서 내려온 차례가 있다. 홀수 턴에는 두 사람까지만, 짝수 턴에는 세 사람 이상이 공격해야 한다. 어기면 단테가 체력을 잃는다. 지키면 피해가 22% 늘어난다.',L:'“차례를 지켜라. 살아서 나가고 싶다면.”',
 v:B=>Hp_.att(B).length,ok:(B,n)=>B.turn%2?n<=2:n>=Math.min(3,Hp_.can(B).length),now:(n,s,B)=>[B.turn%2?`두 명까지만 공격하기 · 지금 ${n}명`:`세 명 이상 공격하기 · 지금 ${n}명`,n?AWAKE.order.ok(B,n):null],mult:(s,a,t,b)=>t===b&&s.ok?1.22:1,plan:(B,b,s)=>{s.ok=AWAKE.order.ok(B,s.v)?1:0},end:(B,b,s)=>{if(!s.ok&&B.dt&&!B.dt.dead){Hp_.say(B,'차례를 어겼다. 단테 체력 -12%',1);Hp_.pct(B,B.dt,12)}}},
cloak:{n:'흐릿한 모습',r:'가장 빠른 사람과 가장 느린 사람만 이 적을 알아본다. 둘 중 하나라도 이 적을 공격하면 모두의 피해가 15% 늘고, 아무도 공격하지 않으면 35% 줄어든다.',L:'“보이는 쪽이 나라고 누가 그러던가.”',
 v:(B,b)=>{const l=Hp_.can(B).sort((x,y)=>x.cs-y.cs);if(!l.length)return 0;const e=[l[0],l[l.length-1]];return AW_HAND(B,x=>e.includes(x.u)&&E.tgtUnit(B,x.a)===b).length},now:(n,s,B)=>{const l=Hp_.can(B).sort((x,y)=>x.cs-y.cs);return[l.length?`가장 빠르거나 느린 사람이 공격하기: ${[...new Set([l[0],l[l.length-1]])].map(u=>u.id=='me'?'나':u.n).join(', ')}`:'이번 턴은 움직일 사람이 없다',n>0]},mult:(s,a,t,b)=>t===b?s.v?1.15:.65:1},
mind:{n:'속삭임',r:'턴이 끝날 때 정신력이 가장 낮은 사람이 정신력과 체력을 잃는다. 14번이 수비하면 대신 막아 낸다.',L:'“너희가 밤마다 혼자 하는 말을, 나도 들었다.”',
 v:B=>{const m=E.meU(B);return m&&canAct(m)&&Hp_.isDef(B,m)?1:0},now:n=>[n?'내가 수비해 속삭임을 막는다':'내가 수비해서 속삭임 막기',n>0],end:(B,b,s)=>{if(s.v){Hp_.say(B,'내가 속삭임을 대신 막았다. 취약 1');Hp_.frag(B,b,1);return}const u=Hp_.live(B).sort((x,y)=>x.sp-y.sp)[0];if(u){Hp_.say(B,`속삭임이 ${C.josa(u.n,'을','를')} 흔들었다. 정신력 -18`,1);E.sp(u,-18);Hp_.pct(B,u,4)}}}
};
const AWKS=Object.keys(AWAKE);
E.awkOf=id=>AWK_OF[id]||AWKS[[...id].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7)%AWKS.length];
/* 싸움이 시작될 때: 자리의 급이 넷 이상이면 상대가 몸을 고쳐 잡는다 */
E.wake=(B,t,soft=0)=>{const b=B.g&&B.g.u,r=AWR[t];if(!b||!r||!b.boss)return;const k=1+(r[0]-1)*(1-soft*.4);b.max=Math.round(b.max*k);b.hp=Math.round(b.hp*k);B.w={k:E.awkOf(b.id),t,on:0,s:{},id:b.id}};
E.wkU=B=>B.w&&B.w.on&&B.en.find(u=>u.id==B.w.id&&alive(u));
{const gm=E.gm;E.gm=(B,f,...a)=>{const r=gm(B,f,...a),w=B&&B.w;if(!w||!B.g)return r;
 if(f=='start'&&!w.on){const u=B.en.find(x=>x.id==w.id&&alive(x));if(u&&B.al.some(x=>alive(x)&&!x.dan)&&u.hp/u.max<=AWR[w.t][2]){w.on=1;w.s={};u.ps=[...u.ps,P('본모습',{pow:AWR[w.t][1]})];u.stag=0;B.msg=AWAKE[w.k].L}}
 const b=E.wkU(B);if(!b||!B.al.some(x=>alive(x)&&!x.dan))return r;const x=AWAKE[w.k],s=w.s;
 if(f=='mult')return r*(x.mult?x.mult(s,a[0],a[1],b):1);
 if(f=='pow')return r+(x.pow?x.pow(s,a[0],b):0);
 if(f=='start'&&x.start)x.start(B,b,s);
 if(f=='plan'){s.v=x.v(B,b,s);if(x.plan)x.plan(B,b,s)}
 if(f=='win'&&x.win&&a[1]===b)x.win(B,s);
 if(f=='end'&&x.end)x.end(B,b,s);
 /* 동료가 규칙을 알 때는 본모습까지 헤아려 움직인다 */
 if(f=='now'&&r&&typeof r.v=='number'&&B.known){const n=x.now(x.v(B,b,s),s,B);return{...r,v:r.v+(n[1]===true?.25:n[1]===false?-.25:0)}}
 return r}}
E.wkNow=B=>{const b=E.wkU(B);if(!b)return null;const x=AWAKE[B.w.k],n=x.now(x.v(B,b,B.w.s),B.w.s,B);return{n:x.n,x:n[0],ok:n[1]}};
