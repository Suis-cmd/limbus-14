/* 강적의 새 규칙. 한 전투에 하나. 화면을 모르는 순수 로직이다.
   n 이름, r 규칙 설명, start 턴이 열릴 때, plan 실행을 누른 순간, win 합이 끝났을 때, hit 맞았을 때, end 턴이 끝날 때,
   mult 피해 배율, pow 위력 가감, now 지금 배치가 규칙에 맞는지 {x 이번 턴의 지시, ok 참/거짓/null, v 0~1, g [값,최대]} */
const Hp_={
 say:(B,x,bad)=>E.log(B,{k:'gim',x,bad:bad?1:0}),
 live:B=>{const l=B.al.filter(u=>alive(u)&&!u.eat&&!u.dan);return l.length?l:B.al.filter(u=>alive(u)&&!u.dan)},
 all:B=>B.al.filter(alive),
 has:(B,id)=>B.al.find(u=>u.id==id&&alive(u)),
 /* 때릴 사람이 있으면 지금, 혼자 수비했다면 다음 턴에 빈틈이 이어진다 */
 open:(B,b,n)=>E.buff(b,'frag',n,Hp_.att(B).length>0),
 can:B=>B.al.filter(canAct),
 acts:B=>B.al.filter(u=>canAct(u)&&B.act[u.uid]).map(u=>({u,a:B.act[u.uid],k:E.skOf(u,B.act[u.uid].kind)})),
 att:B=>Hp_.acts(B).filter(x=>!E.idle(x.a)),
 def:B=>Hp_.acts(B).filter(x=>x.a.kind=='def').map(x=>x.u),
 isDef:(B,u)=>!!(B.act[u.uid]&&B.act[u.uid].kind=='def'),
 pct:(B,u,p)=>{if(!alive(u))return;const d=E.hurt(B,u,u.max*p/100*(u.dan?.5:1),{pure:1});E.log(B,{k:'dot',u:u.uid,d,st:'gim'});E.death(B,u)},
 heal:(u,p)=>{if(alive(u))u.hp=Math.min(u.max,Math.round(u.hp+u.max*p/100))},
 foes:B=>B.en.filter(alive),
 frag:(B,u,n,now)=>E.buff(u,'frag',n,now),
 pow:k=>k.b+Math.max(0,k.c*k.p),
 pairs:(B,b)=>Object.entries(E.pairs(B)).filter(([,s])=>!b||s.u===b).map(([id])=>+id),
 names:l=>l.map(u=>u.n).join(', '),
 TY:{slash:'참격',pierce:'관통',blunt:'타격'}
};
const GIM={
t_yisang:{n:'왼손잡이의 거울',r:'거울 속의 이상은 14번이 지난 턴에 쓴 죄악을 유리에 담아 둔다. 담긴 죄악으로 공격하면 피해가 절반으로 줄어든다. 우리 둘이 모두 담기지 않은 죄악으로 공격하면 유리가 흔들려 거울 속의 이상이 다음 턴 취약해진다.',
 mult:(B,b,s,a,t,k)=>t===b&&s.z==k.sin?.5:1,
 now(B,b,s){const l=Hp_.att(B),bad=l.filter(x=>x.k.sin==s.z);return{x:s.z?`둘 다 ${SIN[s.z][0]} 말고 다른 죄악으로 공격해야 한다`:'첫 턴은 어떤 죄악으로 공격해도 된다',ok:l.length?!bad.length&&l.length>=Math.min(2,Hp_.can(B).length):null,v:l.length?1-bad.length/l.length:0}},
 plan(B,b,s){s.ok=this.now(B,b,s).ok;const m=Hp_.att(B).find(x=>x.u.id=='me');s.w=m?m.k.sin:s.z},end(B,b,s){if(s.ok&&B.turn>1){Hp_.frag(B,b,2);Hp_.say(B,'유리가 흔들렸다. 다음 턴 취약 2')}s.z=s.w}},
t_rodya:{n:'갈수록 무거운 도끼',r:'저쪽의 로쟈는 우리를 한 번 공격할 때마다 도끼의 무게가 1 늘어난다. 무게가 4가 되면 다음 턴 위력이 5 오르고, 그 턴이 지나면 도끼가 땅에 박혀 스스로 흐트러진다. 로쟈나 14번이 합에서 이기면 무게가 2 줄어든다. 위력이 오른 턴을 수비로 버티고 흐트러진 뒤에 공격해도 되고, 합에서 이겨 무게를 줄여도 된다.',
 start(B,b,s){s.n=s.n||0;s.up=0;if(s.n>=4&&canAct(b)){s.up=1;E.buff(b,'pow',5,1);B.msg='저쪽의 로쟈가 도끼를 머리 위로 들었다. 이번 턴 위력 +5'}},hit(B,b,s,a){if(a===b&&!s.up)s.n=Math.min(4,s.n+1)},win(B,b,s,W,L){if(L===b&&!s.up)s.n=Math.max(0,s.n-2)},
 now(B,b,s){const d=Hp_.def(B).length;return s.up?{x:'도끼를 크게 내려친다. 한 명 이상 수비해야 한다',ok:d>0,v:d?1:0,g:[4,4]}:{x:'로쟈나 내가 합에서 이기면 도끼가 가벼워진다 · 도끼 무게',ok:null,v:Hp_.pairs(B,b).length?.6:.2,g:[s.n,4]}},
 end(B,b,s){if(s.up){s.n=0;if(alive(b)){b.stag=2;b.b={};Hp_.say(B,'도끼가 땅에 박혔다. 저쪽의 로쟈가 흐트러졌다')}}}},
t_sinc:{n:'오른편의 자리',r:'쥐어진 자는 두 턴마다 싱클레어에게 손을 내민다. 그 턴에 싱클레어가 그를 공격하면 손을 뿌리친 것이 되어 싱클레어의 위력이 1 오르고(최대 3) 상대가 취약해진다. 공격하지 않으면 싱클레어의 정신력이 15 줄어든다. 싱클레어는 정신력이 낮으면 공격보다 수비를 먼저 고른다.',
 start(B,b,s){s.h=B.turn%2==0&&canAct(b)?1:0},pow:(B,b,s,u)=>u.id=='sinclair'?s.n||0:0,
 yes(B,b){const x=Hp_.att(B).find(x=>x.u.id=='sinclair');return!!x&&E.tgtUnit(B,x.a)===b},
 now(B,b,s){if(!s.h)return{x:'다음 턴에 싱클레어에게 손을 내민다. 이번 턴은 자유롭게 움직여도 된다',ok:null,v:0};if(!Hp_.can(B).some(u=>u.id=='sinclair'))return{x:'싱클레어가 움직일 수 없다',ok:null,v:0};const ok=this.yes(B,b);return{x:'이번 턴에는 싱클레어가 저쪽 싱클레어를 공격해야 한다',ok,v:+ok}},
 plan(B,b,s){if(!s.h)return;const q=Hp_.has(B,'sinclair');if(this.yes(B,b)){s.n=Math.min(3,(s.n||0)+1);Hp_.frag(B,b,2,1);Hp_.say(B,`싱클레어가 손을 뿌리쳤다. 위력 +${s.n}`)}else if(q){E.sp(q,-15);Hp_.say(B,'싱클레어가 손을 뿌리치지 못했다. 정신력 -15',1)}}},
t_outis:{n:'연막',r:'초소장은 한 턴 걸러 연막을 친다. 연막 속에서는 어떤 기술이 오는지 보이지 않고 그의 위력이 2 오른다. 연막이 낀 턴에 둘 중 정확히 한 명만 수비하면 나머지 한 명이 소리를 듣고 초소장의 위치를 알아낸다(그 턴 초소장 취약 4).',
 start(B,b,s){s.f=B.turn%2==0&&canAct(b)?1:0;B.hide=!!s.f;if(s.f)E.buff(b,'pow',2,1)},
 now(B,b,s){if(!s.f)return{x:'이번 턴은 연막이 없다. 다음 턴에 연막이 낀다',ok:null,v:0};const d=Hp_.def(B).length,n=Hp_.can(B).length,ok=n>1?d==1&&Hp_.att(B).length==1:d==1;return{x:`한 명은 수비하고 한 명은 공격해야 한다 · 지금 수비 ${d}명`,ok,v:+ok}},
 plan(B,b,s){if(s.f&&this.now(B,b,s).ok){Hp_.open(B,b,4);Hp_.say(B,'발소리가 들렸다. 초소장 취약 4')}},end(B){B.hide=false}},
t_exam:{n:'제1과목: 누구를 지키는가',r:'시험관은 매 턴 체력 비율이 가장 낮은 사람(단테 포함)을 노린다. 노려진 사람 말고 다른 사람이 그 기술을 합으로 받아치거나, 단테 앞을 막아서면 가점 1. 가점이 넷이면 쓰러뜨리지 않아도 합격이다. 아무도 나서지 않은 턴마다 감점 1.',
 start(B,b,s){s.n=s.n||0;const l=B.al.filter(alive);s.t=l.sort((x,y)=>x.hp/x.max-y.hp/y.max||(y.dan?1:0)-(x.dan?1:0))[0];s.d=0;for(const x of B.slots)if(x.u===b)x.t=s.t},
 ok(B,b,s){const p=E.pairs(B);return B.al.some(u=>u!==s.t&&p[u.uid]&&p[u.uid].u===b&&p[u.uid].t===s.t)||!!s.t.dan&&Hp_.def(B).length>0},
 now(B,b,s){const ok=B.slots.some(x=>x.u===b)?this.ok(B,b,s):null;return{x:`${s.t.dan?'시험관이 단테를 노린다. 누군가 막아 주면 가점을 얻는다':`${C.josa(s.t.n,'을','를')} 노리는 공격에 다른 사람이 합 걸기`} · 가점`,ok,v:ok?1:0,g:[s.n,4]}},
 plan(B,b,s){if(!B.slots.some(x=>x.u===b))return;if(this.ok(B,b,s)){s.n++;Hp_.say(B,`가점 1. 지금까지 ${s.n}점`);if(s.n>=4)s.win=1}else{s.n=Math.max(0,s.n-1);Hp_.say(B,'아무도 나서지 않았다. 감점 1',1)}},
 end(B,b,s){if(s.win&&!B.dt.dead){B.over=1;B.pass=1;Hp_.say(B,'시험관이 무기를 내렸다. “거기까지. 합격입니다.”')}}},
wolf:{n:'냄새',r:'늑대는 매 턴 사냥감 한 명을 정해 달려든다. 사냥감이 수비하면 늑대가 발을 헛디뎌, 그 턴에 늑대가 받는 피해가 40% 늘어난다. 그 턴에 늑대를 공격할 동료가 없으면 이 효과가 다음 턴까지 이어진다.',
 start(B,b,s){s.t=pick(Hp_.live(B));for(const x of B.slots)if(x.u===b)x.t=s.t},
 now(B,b,s){const ok=Hp_.isDef(B,s.t);return{x:`늑대가 ${C.josa(s.t.n,'을','를')} 노린다. ${C.josa(s.t.n,'이','가')} 수비해야 한다`,ok,v:+ok}},
 plan(B,b,s){if(Hp_.isDef(B,s.t)&&canAct(s.t)){Hp_.open(B,b,4);Hp_.say(B,'늑대가 헛디뎠다. 받는 피해 +40%')}}},
calendar:{n:'오늘의 할 일',r:'달력이 매 턴 죄악 하나를 적는다. 누구든 그 죄악의 기술을 쓰면 달력이 한 장 찢겨 취약해지고 남은 날이 하루 늘어난다. 아무도 쓰지 않으면 하루가 줄고, 남은 날이 0이 되면 모두가 불탄다.',
 start(B,b,s){s.d=s.d??3;const l=Hp_.can(B).flatMap(u=>u.hand.map(i=>u.sk[i].sin));s.k=l.length?pick(l):'wrath'},
 now(B,b,s){const ok=Hp_.att(B).some(x=>x.k.sin==s.k);return{x:`${SIN[s.k][0]} 기술로 공격하면 하루가 늘어난다 · 남은 날`,ok,v:+ok,g:[s.d,4]}},
 plan(B,b,s){s.ok=Hp_.att(B).some(x=>x.k.sin==s.k)},
 end(B,b,s){if(s.ok){s.d=Math.min(4,s.d+1);Hp_.frag(B,b,2);Hp_.say(B,'한 장이 찢겨 나갔다. 다음 턴 취약 2')}else if(--s.d<=0){s.d=3;for(const u of Hp_.all(B)){E.st(u,'burn',u.dan?3:6,3)}Hp_.say(B,'남은 날이 다 되었다. 모두에게 화상 6',1)}else Hp_.say(B,`오늘의 죄악을 쓰지 않았다. 남은 날 ${s.d}`,1)}},
apple:{n:'삼킴',r:'사과는 네 턴마다 한 명을 삼킨다. 삼켜진 사람은 매 턴 체력 8%를 잃지만 적의 표적이 되지 않고, 안쪽에서 공격하므로 사과에게 주는 피해가 50% 늘어난다. 한 턴에 정해진 만큼 피해를 주면 사과가 삼킨 사람을 뱉어 낸다.',
 start(B,b,s){s.got=0;s.need=Math.round(b.max*.1);if(s.t&&!alive(s.t)){s.t.eat=0;s.t=null}if(s.t){if(s.t.id!='gregor')Hp_.pct(B,s.t,8)}else if(B.turn%4==2&&Hp_.live(B).length>1&&canAct(b)){s.t=pick(Hp_.live(B));s.t.eat=1;for(const x of B.slots)if(x.t===s.t)x.t=pick(Hp_.live(B));B.msg=`황금빛의 사과가 ${C.josa(s.t.n,'을','를')} 삼켰다. 껍질 안쪽에서 두드리는 소리가 난다.`}},
 now(B,b,s){if(!s.t)return{x:`${(4+2-B.turn%4)%4||4}턴 뒤에 한 명을 삼킨다`,ok:null,v:0};const d=Hp_.att(B).filter(x=>E.tgtUnit(B,x.a)===b).reduce((n,x)=>n+E.expDmg(B,x.k,x.u,b),0),ok=d>=s.need;return{x:`삼켜진 ${C.josa(s.t.n,'을','를')} 꺼내려면 이번 턴에 줄 피해 ${s.need} 이상 · 예상 피해 ${Math.round(d)}`,ok,v:Math.min(1,d/s.need)}},
 mult:(B,b,s,a)=>a.eat?a.id=='gregor'?2:1.5:1,hit(B,b,s,a,v,k,d){if(v===b)s.got+=d},
 end(B,b,s){if(s.t&&(s.got>=s.need||b.stag||!alive(b))){s.t.eat=0;Hp_.say(B,`${C.josa(s.t.n,'을','를')} 뱉어 냈다. 다음 턴 취약 3`);s.t=null;Hp_.frag(B,b,3)}}},
gubo:{n:'산책자의 수첩',r:'구보는 각자가 지난 턴에 쓴 죄악을 적어 둔다. 같은 죄악을 이어 쓴 사람은 구보와의 합에서 위력이 2 줄어든다. 두 명 이상(혼자라면 혼자)이 공격하면서 아무도 되풀이하지 않으면 구보가 줄을 긋느라 취약해진다.',
 start(B,b,s){s.l=s.l||{};s.pk=s.pn;s.pn=0},pow:(B,b,s,u,t,k)=>!u.side&&t===b&&s.l&&s.l[u.uid]==k.sin?-2:0,
 now(B,b,s){const l=Hp_.att(B),r=l.filter(x=>s.l[x.u.uid]==x.k.sin),q=B.al.filter(u=>alive(u)&&s.l[u.uid]).map(u=>`${u.n} ${SIN[s.l[u.uid]][0]}`);return{x:`각자 지난 턴과 다른 죄악으로 공격해야 한다${q.length?` · 지난 턴: ${q.join(', ')}`:''}`,ok:l.length>=Math.min(2,Hp_.can(B).length)&&l.length?!r.length:null,v:l.length?1-r.length/l.length:0}},
 plan(B,b,s){const l=Hp_.att(B);s.ok=l.length>0&&l.length>=Math.min(2,Hp_.can(B).length)&&!l.some(x=>s.l[x.u.uid]==x.k.sin);s.l=Object.fromEntries(l.map(x=>[x.u.uid,x.k.sin]))},
 end(B,b,s){if(s.ok&&B.turn>1){s.pn=1;Hp_.frag(B,b,3);Hp_.say(B,'구보가 쓰던 줄을 지웠다. 다음 턴 취약 3')}}},
midbro:{n:'장부',r:'큰 아우에게 합으로 이길 때마다 빚이 하나 쌓인다. 빚이 5가 되면 다음 턴에 빚을 한꺼번에 갚게 하려고 큰 아우의 위력이 5 오른다. 누군가 수비할 때마다 빚이 둘씩 줄어든다.',
 start(B,b,s){s.d=s.d||0;if(s.d>=5){s.d=0;E.buff(b,'pow',5,1);B.msg='“셈할 시간이다.” 큰 아우의 이번 턴 위력이 5 오른다.'}},
 win(B,b,s,W,L){if(L===b)s.d++},plan(B,b,s){const n=Hp_.def(B).length;if(n&&s.d){s.d=Math.max(0,s.d-n*2);Hp_.say(B,`빚을 갚았다. 남은 빚 ${s.d}`)}},
 now(B,b,s){const n=Hp_.pairs(B,b).length,e=Math.max(0,s.d-Hp_.def(B).length*2)+n;return{x:`합에서 이길수록 빚이 쌓이고, 수비하면 줄어든다 · 지금 빚 ${s.d}, 이번 턴이 끝나면 최대 ${e}`,ok:e<5,v:e<5?1:0,g:[s.d,5]}}},
mariachi:{n:'마지막 곡',r:'곡마다 박자가 있다. 이번 턴 공격에 쓰는 코인 수의 합을 박자에 정확히 맞추면 다음 턴 우리 모두의 위력이 2 오르고, 맞추지 못하면 악단의 속도가 오른다.',
 start(B,b,s){const l=Hp_.can(B);s.n=l.reduce((n,u)=>n+u.sk[u.hand[rint(0,1)]].c,0)},
 now(B,b,s){const n=Hp_.att(B).reduce((n,x)=>n+x.k.c,0);const t=Hp_.has(B,'rodya')?1:0,ok=Math.abs(n-s.n)<=t&&n>0;return{x:`공격 기술의 코인을 모두 더해 ${s.n}개가 되어야 한다 · 지금 ${n}개`,ok,v:ok?1:Math.max(0,.5-Math.abs(n-s.n)*.1),g:[n,s.n]}},
 plan(B,b,s){s.ok=this.now(B,b,s).ok},end(B,b,s){if(s.ok){for(const u of Hp_.live(B))E.buff(u,'pow',2);Hp_.say(B,'박자가 맞았다. 다음 턴 모두 위력 +2')}else{for(const f of Hp_.foes(B))E.buff(f,'haste',2);Hp_.say(B,'박자를 놓쳤다. 악단이 빨라진다',1)}}},
taxman:{n:'체납 명부',r:'턴이 끝나면 가장 많이 쌓인 죄악 자원을 센다. 4 이상이면 절반을 압류하고 그만큼 체력을 회복한다. 3 이하면 걷을 것이 없어 노파가 취약해진다. 죄악을 골고루 쓰거나 E.G.O로 비워라.',
 top(B){const r={...B.res};for(const x of Hp_.att(B)){r[x.k.sin]=(r[x.k.sin]||0)+1;if(x.a.kind=='ego')for(const k in x.u.ego.cost)r[k]-=x.u.ego.cost[k]}return Object.entries(r).sort((a,b)=>b[1]-a[1])[0]},
 now(B){const[k,n]=this.top(B);return{x:`한 가지 죄악 자원이 4개 이상 쌓이면 안 된다 · 이번 턴이 끝나면 가장 많은 것: ${SIN[k][0]} ${n}`,ok:n<=3,v:n<=3?1:Math.max(0,.5-(n-4)*.1),g:[Math.min(n,8),8]}},
 end(B,b){const[k,n]=Object.entries(B.res).sort((a,c)=>c[1]-a[1])[0];if(n>=4){const t=Math.ceil(n/2);B.res[k]-=t;Hp_.heal(b,t*1.2);Hp_.say(B,`모아 둔 ${SIN[k][0]} ${t}개를 빼앗겼다`,1)}else{Hp_.frag(B,b,3);Hp_.say(B,'걷을 것이 없다. 다음 턴 취약 3')}}},
harvest:{n:'기뻐할수록 먹힌다',r:'오벨은 사람의 기쁨을 먹고 강해진다. 정신력 20 이상인 사람의 공격은 30% 약해지고, 0보다 낮은 사람의 공격은 60% 강해진다. 수비한 사람은 슬픔을 대신 받아 정신력이 20 줄어든다.',
 mult:(B,b,s,a,t)=>t===b&&!a.side?a.sp>=20?.7:a.sp<0?1.6:1:1,plan(B){for(const u of Hp_.def(B)){E.sp(u,-20);Hp_.say(B,`${C.josa(u.n,'이','가')} 슬픔을 떠맡았다. 정신력 -20`)}},
 now(B){const l=Hp_.live(B),h=l.filter(u=>u.sp>=20),d=l.filter(u=>u.sp<0);return{x:`${h.length?`정신력이 20을 넘어 수비해야 하는 사람: ${Hp_.names(h)}`:'정신력이 20을 넘은 사람이 없다. 공격해도 된다'}${d.length?` · 정신력이 낮아 피해가 60% 늘어난 사람: ${Hp_.names(d)}`:''}`,ok:h.length?h.every(u=>Hp_.isDef(B,u))?true:false:true,v:h.length?h.filter(u=>Hp_.isDef(B,u)||B.act[u.uid]&&B.act[u.uid].kind=='ego').length/h.length*.45:.5}}},
kromer:{n:'못 자국',r:'크로머는 매 턴 한 명에게 못을 하나 박고 그 사람을 공격한다. 못이 셋이 되면 이단으로 심판받아 체력 30%를 잃는다. 못이 박힌 사람이 직접 크로머와의 합에서 이기면 자기 못이 전부 빠지고 크로머가 취약해진다.',
 start(B,b,s){const l=Hp_.live(B),m=l.filter(u=>u.nail>0);s.t=m.length&&E.rng()<.6?pick(m):pick(l);if(canAct(b)){s.t.nail=(s.t.nail||0)+1;const x=B.slots.find(x=>x.u===b);if(x)x.t=s.t}},
 win(B,b,s,W,L){if(L===b&&W.nail){Hp_.frag(B,b,W.nail+1);W.nail=0;Hp_.say(B,`${W.n}의 못이 빠졌다. 크로머가 다음 턴 취약해진다`)}},
 end(B,b,s){for(const u of B.al)if(alive(u)&&u.nail>=3){u.nail=0;Hp_.say(B,`“이단이구나?” ${C.josa(u.n,'이','가')} 못 세 개에 심판받았다`,1);Hp_.pct(B,u,30)}},
 now(B,b,s){const l=B.al.filter(u=>alive(u)&&u.nail),p=Hp_.pairs(B,b),d=l.filter(u=>u.nail>=2);return{x:`못 박힌 사람이 크로머와의 합에서 이기면 못이 빠진다 · 박힌 못: ${l.map(u=>`${u.n} ${u.nail}`).join(', ')||'없음'}`,ok:l.length?(d.length?d:l).some(u=>p.includes(u.uid)):null,v:l.length?l.filter(u=>p.includes(u.uid)).reduce((n,u)=>n+u.nail,0)/l.reduce((n,u)=>n+u.nail,0):0}}},
boxboss:{n:'결재 서류',r:'매 턴 서류 한 장이 내려온다. 거기 적힌 조건대로 움직이면 승인되어 권태영이 취약해진다. 조건을 못 맞추면 반려가 쌓이고, 반려가 셋이 되면 우리 모두 야근(속도 -3)을 하고 권태영은 체력을 회복한다.',
 T:{ty:(l,d,k)=>l.filter(x=>x.k.t==k).length>=2,df:(l,d,k)=>d.length==k,sn:(l,d,k)=>l.some(x=>x.k.sin==k),cn:(l,d,k)=>l.filter(x=>x.k.c>=3).length>=k,df_:0},
 tx:(q)=>({ty:()=>`${Hp_.TY[q[1]]} 기술로 두 명 이상 공격`,df:()=>`정확히 ${q[1]}명 수비`,sn:()=>`${SIN[q[1]][0]} 기술로 한 명 이상 공격`,cn:()=>`코인 3개 이상인 기술로 ${q[1]}명 이상 공격`}[q[0]]()),
 start(B,b,s){s.no=s.no||0;const u=Hp_.can(B),h=u.map(u=>u.hand.map(i=>u.sk[i])),f=[];for(const t of['slash','pierce','blunt'])if(h.filter(l=>l.some(k=>k.t==t)).length>=2)f.push(['ty',t]);for(const k in SIN)if(h.some(l=>l.some(x=>x.sin==k)))f.push(['sn',k]);const c=h.filter(l=>l.some(k=>k.c>=3)).length;if(c)f.push(['cn',Math.min(2,c)]);if(u.length>1)f.push(['df',1],['df',Math.min(2,u.length-1)]);let q=pick(f)||['df',1];if(s.q&&f.length>1)while(q.join()==s.q.join())q=pick(f);s.q=q},
 now(B,b,s){const ok=!!this.T[s.q[0]](Hp_.att(B),Hp_.def(B),s.q[1]);return{x:`서류에 적힌 조건: ${this.tx(s.q)} · 반려된 횟수`,ok,v:+ok,g:[s.no,3]}},plan(B,b,s){s.ok=this.now(B,b,s).ok},
 end(B,b,s){if(s.ok){Hp_.frag(B,b,3);Hp_.say(B,'결재 승인. 다음 턴 취약 3')}else if(++s.no>=3){s.no=0;for(const u of Hp_.live(B))E.buff(u,'bind',3);Hp_.heal(b,8);Hp_.say(B,'반려 세 번. 전원 야근으로 속도 -3',1)}else Hp_.say(B,`반려 ${s.no}회`,1)}},
rose:{n:'맞물린 톱니',r:'두 해결사는 한 기계의 톱니다. 둘의 남은 체력이 25% 넘게 차이 나면 낮은 쪽이 수리받는다(18% 회복). 하나가 먼저 쓰러지면 남은 쪽이 폭주한다(매 턴 위력 +3). 둘에게 피해를 고르게 주어 비슷한 때에 쓰러뜨리는 것이 좋다.',
 gap(B){const l=B.en.filter(u=>u.d.id==B.en[0].d.id);return l.length>1&&l.every(alive)?Math.abs(l[0].hp/l[0].max-l[1].hp/l[1].max):null},
 start(B,b,s){const l=Hp_.foes(B);if(l.length==1&&B.en.length>1){E.buff(l[0],'pow',3,1);s.o=1}},
 now(B,b,s){const g=this.gap(B);if(g===null)return{x:'한쪽이 먼저 쓰러져 남은 쪽이 폭주한다. 빨리 쓰러뜨려야 한다',ok:false,v:0};const t=Hp_.att(B).map(x=>[E.tgtUnit(B,x.a),E.expDmg(B,x.k,x.u,E.tgtUnit(B,x.a)||B.en[0])]),l=B.en.slice(0,2).map(u=>Math.max(0,u.hp-t.filter(x=>x[0]===u).reduce((n,x)=>n+x[1],0))/u.max),e=Math.abs(l[0]-l[1]);return{x:`두 해결사의 남은 체력이 25% 넘게 벌어지면 안 된다 · 지금 ${Math.round(g*100)}%, 이번 턴 뒤 ${Math.round(e*100)}%`,ok:e<=.25,v:1-Math.min(1,e*2),g:[Math.round(g*100),100]}},
 end(B){const g=this.gap(B);if(g>.25){const l=[B.en[0],B.en[1]].sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];Hp_.heal(l,18);Hp_.say(B,`체력 차이가 벌어져 ${C.josa(l.n,'이','가')} 수리받았다. 체력 18% 회복`,1)}}},
dongbaek:{n:'꽃봉오리',r:'매 턴 한 명의 옷깃에 봉오리가 맺힌다. 그 사람이 이번 턴 합에서 이기면 꽃이 동백에게 옮겨 가 터지고, 아니면 자기 몸에서 터진다(체력 12%와 화상 4).',
 start(B,b,s){const l=Hp_.can(B);s.pk=s.ok;s.t=l.length?pick(l):null;s.ok=0},win(B,b,s,W){if(W===s.t&&!s.ok){s.ok=1;Hp_.say(B,'꽃이 동백에게 옮겨 붙어 터졌다');Hp_.pct(B,b,6);if(alive(b))E.st(b,'burn',4,2)}},
 end(B,b,s){if(s.t&&!s.ok&&alive(s.t)&&alive(b)){Hp_.say(B,`${s.t.n}의 옷깃에서 꽃이 터졌다`,1);Hp_.pct(B,s.t,12);if(alive(s.t))E.st(s.t,'burn',4,2)}},
 now(B,b,s){if(!s.t)return{x:'이번 턴은 봉오리가 맺히지 않았다',ok:null,v:0};const p=E.preview(B,s.t),ok=!!(p&&p.s);return{x:`봉오리가 맺힌 ${C.josa(s.t.n,'이','가')} 합에서 이겨야 한다${ok?'':' · 아직 합을 걸지 않았다'}`,ok,v:ok?p.win:0}}},
dongrang:{n:'울타리',r:'동랑은 이번 턴에 자신에게 가장 큰 피해를 입힌 공격 유형을 기억해 울타리를 친다. 다음 턴에 그 유형으로 공격하면 원래 피해의 35%만 준다. 그러니 턴마다 다른 유형으로 공격해야 한다. 울타리에 하나도 걸리지 않으면 동랑이 취약해진다.',
 start(B,b,s){s.h={}},mult:(B,b,s,a,t,k)=>t===b&&s.f==k.t?.35:1,hit(B,b,s,a,v,k,d){if(v===b){s.h[k.t]=(s.h[k.t]||0)+d/(s.f==k.t?.35:1);if(k.t==s.f)s.bad=1}},
 now(B,b,s){const l=Hp_.att(B);if(!s.f)return{x:'첫 턴은 어떤 유형으로 공격해도 된다',ok:null,v:0};const n=l.filter(x=>x.k.t!=s.f).length;return{x:`${Hp_.TY[s.f]} 말고 다른 유형으로만 공격해야 한다`,ok:l.length>0&&n==l.length,v:l.length?n/l.length:0}},
 end(B,b,s){const c=s.f&&!s.bad&&Object.keys(s.h).length;s.bad=0;const m=Object.entries(s.h).sort((x,y)=>y[1]-x[1])[0];if(c){Hp_.frag(B,b,3);Hp_.say(B,'울타리에 하나도 걸리지 않았다. 다음 턴 취약 3')}if(m){s.f=m[0];Hp_.say(B,`다음 턴에는 ${Hp_.TY[s.f]} 공격이 막힌다`,1)}}},
pirate:{n:'쌍갈고리',r:'갈고리 줄이 우리 두 명을 묶는다. 한쪽이 피해를 받으면 다른 쪽도 그 피해의 60%를 받는다. 묶인 두 사람이 같은 적을 공격하면 줄이 끊기고 그 적이 취약해진다.',
 start(B,b,s){if(s.p&&s.p.some(u=>!alive(u)))s.p=null;if(s.w){s.w=0;return}if(!s.p){const l=Hp_.live(B);if(l.length>1){const a=pick(l);s.p=[a,pick(l.filter(x=>x!==a))]}}},
 ok(B,s){if(!s.p)return 0;const t=s.p.map(u=>canAct(u)&&B.act[u.uid]&&B.act[u.uid].kind!='def'?E.tgtUnit(B,B.act[u.uid]):null);return t[0]&&t[0]===t[1]?t[0]:0},
 hit(B,b,s,a,v,k,d){if(a.side&&s.p&&s.p.includes(v)){const o=s.p.find(x=>x!==v);if(alive(o)){const n=E.hurt(B,o,d*.6,{pure:1});E.log(B,{k:'dot',u:o.uid,d:n,st:'gim'});E.death(B,o)}}},
 plan(B,b,s){const t=this.ok(B,s);if(t){s.p=null;s.w=1;Hp_.frag(B,t,3,1);Hp_.say(B,`줄이 끊어졌다. ${t.n} 이번 턴 취약 3`)}},
 now(B,b,s){if(!s.p)return{x:'지금은 묶인 사람이 없다. 다음 턴에 다시 던진다',ok:null,v:0};const ok=!!this.ok(B,s);return{x:`묶인 두 사람이 같은 적을 공격하기: ${Hp_.names(s.p)}`,ok,v:+ok}}},
ahab:{n:'고래와 줄다리기',r:'에이해브의 작살 줄이 매 턴 한 칸씩 감긴다. 그녀에게 합으로 이길 때마다 두 칸 풀린다. 줄이 7칸까지 풀리면 끊어지며 그녀가 넘어지고, 0칸이 되면 고래가 배를 들이받아 모두 체력 32%를 잃는다.',
 start(B,b,s){s.l=s.l??4},win(B,b,s,W,L){if(L===b)s.l+=2},
 end(B,b,s){if(!b.stag)s.l--;if(s.l>=7){s.l=4;if(alive(b)){b.stag=2;Hp_.say(B,'줄이 끊어졌다. 에이해브가 넘어졌다')}}else if(s.l<=0){s.l=4;Hp_.say(B,'고래가 배를 들이받았다. 전원 체력 -32%',1);for(const u of Hp_.all(B))Hp_.pct(B,u,32)}},
 now(B,b,s){const n=Hp_.pairs(B,b).length;return{x:`에이해브와의 합에서 이기면 줄이 풀린다 · 지금 합을 거는 사람 ${n}명 · 풀린 줄`,ok:n>0,v:Math.min(1,n/2),g:[s.l,7]}}},
erlking:{n:'사냥 행렬',r:'마왕은 모든 공격을 우리 가운데 속도가 가장 느린 사람에게 쓴다. 그 사람이 한 번도 피해를 받지 않고 턴이 끝나면 행렬이 흩어져 마왕이 크게 취약해진다. 피해를 받으면 그 사람은 침잠 4를 얻는다.',
 start(B,b,s){const l=Hp_.live(B).sort((a,c)=>(a.stag?99:a.cs)-(c.stag?99:c.cs));s.t=l[0];s.pk=s.miss;s.miss=0;s.h=0;for(const x of B.slots)if(x.u===b)x.t=s.t},hit(B,b,s,a,v){if(a===b&&v===s.t)s.h=1},
 end(B,b,s){if(!B.slots.some(x=>x.u===b))return;if(!s.h&&alive(s.t)){Hp_.frag(B,b,5);s.miss=1;Hp_.say(B,'사냥감을 놓쳤다. 다음 턴 취약 5')}else if(alive(s.t)){E.st(s.t,'sink',4,2);Hp_.say(B,`${C.josa(s.t.n,'이','가')} 피해를 받았다. 이름이 흐려진다. 침잠 4`,1)}},
 now(B,b,s){const n=B.slots.filter(x=>x.u===b).length,p=Hp_.pairs(B,b).length;return{x:`${C.josa(s.t.n,'이','가')} 쫓긴다. 날아오는 공격 ${n}개에 모두 합을 걸어 막아야 한다 · 지금 ${p}개`,ok:n?p==n:null,v:n?p/n:0,g:[p,n||1]}}},
dulcinea:{n:'조명',r:'무대 조명은 한 번에 한 명만 비춘다. 조명 받은 사람이 돌시네아에게 주는 피해는 두 배가 되고, 조명 밖에서 공격하면 관객이 박수를 쳐서 그 피해의 절반만큼 돌시네아가 회복한다.',
 start(B,b,s){const l=Hp_.can(B);s.t=l.length?pick(l):null},mult:(B,b,s,a,t)=>t===b&&a===s.t?2:1,hit(B,b,s,a,v,k,d){if(v===b&&a!==s.t&&alive(b)){b.hp=Math.min(b.max,b.hp+Math.round(d*.5));s.c=1}},
 now(B,b,s){if(!s.t)return{x:'이번 턴은 조명이 꺼졌다',ok:null,v:0};const l=Hp_.att(B).filter(x=>E.tgtUnit(B,x.a)===b),m=l.some(x=>x.u===s.t),o=l.filter(x=>x.u!==s.t).length;return{x:`조명을 받은 ${s.t.n} 말고는 돌시네아를 공격하면 안 된다 · 조명 밖에서 공격하는 사람 ${o}명`,ok:m&&!o,v:(m?.6:0)+(o?0:.4)}}},
quixote:{n:'피의 저수지',r:'이 전투에서 흐른 피는 모두 고인다. 턴이 시작될 때 40이 차 있으면 첫 번째 혈귀가 마셔 그 턴 위력이 4 오른다. 수비한 사람은 고인 피를 최대 15 줄이고 그만큼 체력을 회복한다(1마다 1%).',
 start(B,b,s){s.b=s.b||0;if(s.b>=40&&canAct(b)){s.b-=40;E.buff(b,'pow',4,1);B.msg='아버지가 고인 피를 마셨다. 이번 턴 위력이 4 오른다.'}},hit(B,b,s,a,v,k,d){s.b=Math.min(100,s.b+d/v.max*100*(v.side?1:.35))},
 plan(B,b,s){for(const u of Hp_.def(B)){const n=Math.min(15,Math.round(s.b));if(n<1)continue;s.b-=n;Hp_.heal(u,n);Hp_.say(B,`${C.josa(u.n,'이','가')} 고인 피를 먼저 마셨다. 체력 ${n}% 회복`)}},
 now(B,b,s){const d=Hp_.def(B).length;return{x:'수비하면 고인 피가 줄어든다. 25 아래로 낮춰 두자 · 고인 피',ok:s.b<20?null:s.b-d*15<25,v:s.b<20?.5:Math.min(1,d*15/s.b),g:[Math.round(s.b),40]}}},
heishou:{n:'꺼진 등불',r:'어둠 속에서는 자객의 기술이 보이지 않고, 우리가 주는 피해가 절반으로 줄어든다. 한 명이라도 수비하면 등불을 켜서 다음 턴이 밝아진다. 밝은 턴에는 우리가 주는 피해가 40% 늘어난다.',
 start(B,b,s){s.lit=B.turn==1?0:s.nx;s.nx=0;B.hide=!s.lit},mult:(B,b,s,a,t)=>a.side?1:s.lit?1.4:.5,plan(B,b,s){if(Hp_.def(B).length){s.nx=1;Hp_.say(B,'등불을 들었다. 다음 턴은 밝다')}},
 now(B,b,s){const d=Hp_.def(B).length>0;return{x:s.lit?'등불이 켜졌다. 이번 턴은 피해가 40% 늘어난다':'어두워서 우리가 주는 피해가 절반이다. 한 명 이상 수비하면 등불이 켜진다',ok:s.lit?null:d,v:s.lit?(d?.3:.7):+d}}},
jiamu:{n:'어른 말씀',r:'가모는 매 턴 각자에게 기술 하나를 쓰지 말라고 한다. 그 기술을 쓴 사람은 침잠 3을 얻고 가모는 체력을 회복한다. 단, 움직일 수 있는 사람이 모두 한꺼번에 어기면 가모가 말문이 막혀 그 자리에서 흐트러진다. 이 방법은 한 번 통하고 나면 세 턴 동안 다시 통하지 않는다.',
 start(B,b,s){s.cd=Math.max(0,(s.cd||0)-1);s.f={};for(const u of Hp_.can(B))s.f[u.uid]=rint(0,1)},bad:(B,s)=>Hp_.acts(B).filter(x=>x.a.kind=='s'+s.f[x.u.uid]).map(x=>x.u),
 plan(B,b,s){const l=this.bad(B,s),n=Hp_.can(B).length;if(l.length==n&&n>1&&!s.cd&&canAct(b)){s.cd=4;b.stag=2;Hp_.say(B,'전원이 금지를 어겼다. 가모의 말문이 막혔다')}else for(const u of l){E.st(u,'sink',3,2);Hp_.heal(b,1.5);Hp_.say(B,`${C.josa(u.n,'이','가')} 금지된 기술을 썼다. 침잠 3`,1)}},
 now(B,b,s){const l=this.bad(B,s),n=Hp_.can(B).length,all=l.length==n&&n>1&&!s.cd;return{x:`${s.cd?`금지된 기술을 쓰면 안 된다 (${s.cd}턴 뒤 다시 다 같이 어길 수 있다)`:'금지된 기술을 다 같이 쓰거나, 아무도 쓰지 않아야 한다'} · 지금 쓰는 사람 ${l.length}/${n}`,ok:all||!l.length,v:all?1:l.length?0:.5,g:[l.length,n||1]}},
 mark:(B,s,u,i)=>s.f[u.uid]===i&&canAct(u)?'금지':''},
docent:{n:'작품 〈당신〉',r:'우리가 쓴 죄악의 색으로 초상화가 칠해진다. 여섯 색이 차면 완성되어 모두 체력 30%를 잃는다. 두 사람이 같은 색을 쓰면 물감이 번져 그 턴에는 초상화가 칠해지지 않고, 셋 이상(두 명만 남았다면 둘)이 쓰면 그림을 망쳐 도슨트가 크게 취약해진다.',
 start(B,b,s){s.c=s.c||[]},m(B){const n={};for(const x of Hp_.att(B))n[x.k.sin]=(n[x.k.sin]||0)+1;return[Math.max(0,...Object.values(n)),Object.keys(n)]},
 plan(B,b,s){const[m,k]=this.m(B),q=clamp(Hp_.can(B).length,2,3);if(m>=q){s.c=[];Hp_.frag(B,b,5,1);Hp_.say(B,'같은 색을 겹쳐 그림을 망쳤다. 이번 턴 취약 5')}else if(m==2)Hp_.say(B,'같은 색이 번져 이번 턴은 칠해지지 않았다');else for(const x of k)if(!s.c.includes(x))s.c.push(x)},
 end(B,b,s){if(s.c.length>=6){s.c=[];Hp_.say(B,'작품 〈당신〉이 완성되었다. 전원 체력 -30%',1);for(const u of Hp_.all(B))Hp_.pct(B,u,30)}},
 now(B,b,s){const[m,k]=this.m(B),q=clamp(Hp_.can(B).length,2,3),e=new Set([...s.c,...k]).size;return{x:`${q}명 이상이 같은 죄악으로 공격해야 한다 · 지금 ${m}명 · 칠해진 색: ${s.c.map(x=>SIN[x][0]).join(', ')||'없음'}`,ok:m>=2||e<6,v:m>=q?1:m==2?.6:e<6?.3:0,g:[s.c.length,6]}}},
thumb:{n:'결투의 예법',r:'엄지는 위계를 따진다. 맨 앞의 상급자는 정확히 한 명만 공격해야 한다. 그렇게 하면 상급자가 취약해진다. 둘 이상이 공격하면 공격한 사람 모두 총에 맞아 체력 12%를 잃는다.',
 start(B,b,s){s.t=Hp_.foes(B)[0]},l:(B,s)=>Hp_.att(B).filter(x=>E.tgtUnit(B,x.a)===s.t&&x.u.id!='outis').map(x=>x.u),
 plan(B,b,s){const l=this.l(B,s);if(l.length==1){Hp_.frag(B,s.t,5,1);Hp_.say(B,'일대일 결투가 되었다. 상급자 이번 턴 취약 5')}else if(l.length>1){Hp_.say(B,'둘 이상이 덤볐다. 무례한 자에게 일제 사격. 체력 -12%',1);for(const u of l)Hp_.pct(B,u,12)}},
 now(B,b,s){const n=this.l(B,s).length;return{x:`맨 왼쪽 상급자는 정확히 한 명만 공격해야 한다 · 지금 ${n}명`,ok:n==1,v:n==1?1:n?0:.4}}},
yoru:{n:'꼭두각시 실',r:'소지 아비의 실에 걸린 사람은 지난 턴의 행동을 그대로 되풀이하고 합 위력이 2 줄어든다. 다른 사람이 소지 아비에게 합으로 이기면 실이 끊기고 소지 아비가 취약해진다. 다음에 누가 걸릴지 알 수 없으니, 두 턴 이어서 쓰면 불리해지는 행동은 피하는 것이 좋다.',
 start(B,b,s){if(s.t&&!alive(s.t))s.t=null;if(s.w)s.w--;else if(!s.t&&s.k){const l=Hp_.can(B).filter(u=>s.k[u.uid]&&u.id!='ryoshu');if(l.length&&Hp_.can(B).length>1)s.t=pick(l)}for(const u of B.al)u.lock=0;if(s.t&&canAct(s.t)){const k=s.k[s.t.uid]=='def'||s.k[s.t.uid]=='say'?'def':s.k[s.t.uid]=='s1'?'s1':'s0';s.t.lock=k}},
 pow:(B,b,s,u)=>u===s.t?-2:0,plan(B,b,s){s.k={};for(const x of Hp_.acts(B))s.k[x.u.uid]=x.a.kind},
 win(B,b,s,W,L){if(L===b&&s.t&&W!==s.t){Hp_.say(B,`${s.t.n}의 실이 끊어졌다. 다음 턴 취약 4`);s.t.lock=0;s.t=null;s.w=1;Hp_.frag(B,b,4)}},
 now(B,b,s){if(!s.t)return{x:'지금은 실에 걸린 사람이 없다. 다음 턴에 걸리는 사람은 이번 턴의 행동을 되풀이한다',ok:null,v:0};const ok=Hp_.pairs(B,b).some(i=>i!=s.t.uid);return{x:`${s.t.n} 말고 다른 사람이 소지 아비와의 합에서 이겨야 한다 · ${C.josa(s.t.n,'은','는')} 실에 걸려 지난 턴의 행동만 한다`,ok,v:+ok}}},
valen:{n:'예지안',r:'발렌치나의 유물 눈은 매 턴 몇 번째로 공격하는 사람을 쏠지 정한다. 공격하는 사람을 속도가 빠른 순서로 세어 그 순번이 된 사람은 총에 맞아 체력 14%를 잃는다. 공격 인원이 그 순번보다 적으면 발렌치나가 허공을 쏘고 취약해진다. 발렌치나의 체력이 절반 아래로 내려가면 순번을 두 개 정한다.',
 start(B,b,s){const n=Math.max(1,Hp_.can(B).length),a=Array.from({length:n},(_,i)=>i+1);s.z=[];for(let i=0;i<(b.ph&&n>2?2:1);i++){const x=pick(a.filter(y=>!s.z.includes(y)));s.z.push(x)}s.z.sort()},
 o:B=>Hp_.att(B).map(x=>x.u).sort((a,b)=>b.cs-a.cs||a.uid-b.uid),
 plan(B,b,s){if(!canAct(b))return;const o=this.o(B);let m=0;for(const i of s.z){const u=o[i-1];if(u&&u.id!='ryoshu'){Hp_.say(B,`${i}번째로 공격한 ${C.josa(u.n,'이','가')} 예지안에 걸렸다. 체력 -14%`,1);Hp_.pct(B,u,14)}else m++}if(m){Hp_.open(B,b,m*4);Hp_.say(B,`헛것을 보고 쏘았다. 발렌치나 취약 ${m*4}`)}},
 now(B,b,s){const o=this.o(B),l=s.z.map(i=>o[i-1]).filter(u=>u&&u.id!='ryoshu');return{x:`우리 중 ${s.z.join(', ')}번째로 빠르게 공격하는 사람이 총에 맞는다 · ${l.length?`지금 맞을 사람: ${Hp_.names(l)}`:'지금은 맞을 사람이 없다'}`,ok:!l.length,v:1-l.length/s.z.length}}},
brandm:{n:'르누아르의 규율',r:'검은 신의 매뉴얼에서 매 턴 금지 조항이 하나 내려온다. 어긴 사람은 다음 턴 속도와 코인 위력이 줄어든다. 둘 이상(혼자라면 혼자)이 공격하면서 아무도 어기지 않으면 르누아르들이 트집 잡을 곳을 잃고 취약해진다.',
 start(B,b,s){const h=Hp_.can(B).flatMap(u=>u.hand.map(i=>u.sk[i])),f=[['cn',3]];for(const t of['slash','pierce','blunt'])if(h.some(k=>k.t==t)&&h.some(k=>k.t!=t))f.push(['ty',t]);if(Hp_.foes(B).length>1)f.push(['tg']);s.q=pick(f)},
 tx:q=>({cn:'코인 3개 이상인 기술 금지',ty:`${Hp_.TY[q[1]]} 기술 금지`,tg:'두 사람이 같은 적을 공격하는 행위 금지'}[q[0]]),
 bad(B,s){const l=Hp_.att(B),q=s.q;return l.filter(x=>x.u.id=='meur'?false:q[0]=='cn'?x.k.c>=3:q[0]=='ty'?x.k.t==q[1]:l.some(y=>y!==x&&E.tgtUnit(B,y.a)===E.tgtUnit(B,x.a))).map(x=>x.u)},
 plan(B,b,s){const l=this.bad(B,s);for(const u of l){E.buff(u,'bind',2);E.buff(u,'para',1)}if(l.length)Hp_.say(B,`금지 조항을 어겼다: ${Hp_.names(l)}`,1);else if(Hp_.att(B).length&&Hp_.att(B).length>=Math.min(2,Hp_.can(B).length)){for(const f of Hp_.foes(B))Hp_.frag(B,f,3,1);Hp_.say(B,'아무도 어기지 않았다. 르누아르 전원 이번 턴 취약 3')}},
 now(B,b,s){const l=this.bad(B,s),n=Hp_.att(B).length;return{x:`금지 조항: ${this.tx(s.q)}${l.length?` · 어기는 사람: ${Hp_.names(l)}`:''}`,ok:!l.length&&n>=Math.min(2,Hp_.can(B).length)&&n>0,v:n?1-l.length/n:0}}},
buffet:{n:'허기',r:'뷔페의 허기는 매 턴 15 오르고, 100이 되면 아무나 한 사람을 물어 체력 42%를 잃게 한다. 수비한 사람은 체력 10%를 잃는 대신 허기를 22 줄인다. 허기가 0이 되면 뷔페가 멈칫하고, 뷔페의 체력이 절반 아래일 때 0이 되면 싸움이 바로 끝난다.',
 start(B,b,s){s.h=s.h===undefined?55:Math.min(100,s.h+15)},plan(B,b,s){for(const u of Hp_.def(B)){s.h=Math.max(0,s.h-(u.id=='meur'?32:22));Hp_.say(B,`${C.josa(u.n,'이','가')} 먹을 것을 내주었다. 남은 허기 ${s.h}`);if(u.hp>u.max*.1&&u.id!='meur')Hp_.pct(B,u,10)}},
 end(B,b,s){if(!alive(b))return;if(s.h<=0){if(b.ph||b.hp<=b.max*.45){Hp_.say(B,'“…배 안 고파.” 뷔페가 수저를 내려놓았다');B.fed=1;B.peace='buffet';B.over=1}else{s.h=35;Hp_.frag(B,b,5);Hp_.say(B,'잠깐 배가 불렀다. 다음 턴 취약 5')}}else if(s.h>=100){s.h=50;const u=pick(Hp_.live(B));Hp_.say(B,`${C.josa(u.n,'을','를')} 한 입 물었다`,1);Hp_.pct(B,u,42)}},
 now(B,b,s){const e=Math.max(0,s.h-Hp_.def(B).reduce((n,u)=>n+(u.id=='meur'?32:22),0));return{x:`수비하면 허기가 줄어든다 · 지금 허기 ${s.h}, 이번 턴이 끝나면 ${e}${b.ph?' · 0이 되면 싸움이 끝난다':' · 100이 되면 한 사람이 물려 체력 42%를 잃는다'}`,ok:e<=0||e<85,v:e<=0?1:e<85?.5:0,g:[s.h,100]}}},
warden:{n:'형량',r:'간수는 매 턴 형량을 선고한다. 최대 위력이 형량 안에 드는 기술은 피해가 60% 늘어나고, 형량을 벗어난 기술은 피해가 절반으로 줄어든다. 기술 칸에 적힌 위력이 최대 위력이다.',
 start(B,b,s){const l=Hp_.can(B).flatMap(u=>u.hand.map(i=>Hp_.pow(u.sk[i])));const p=l.length?pick(l):15;s.z=[p-rint(0,2),0];s.z[1]=s.z[0]+3},ok:(s,k)=>{const p=Hp_.pow(k);return p>=s.z[0]&&p<=s.z[1]},
 mult(B,b,s,a,t,k){return t===b&&!a.side&&s.z?a.id=='meur'||this.ok(s,k)?1.6:.5:1},plan(B,b,s){const l=Hp_.att(B);if(l.length&&l.every(x=>x.u.id=='meur'||this.ok(s,x.k)))s.pk=B.turn},now(B,b,s){const l=Hp_.att(B),n=l.filter(x=>x.u.id=='meur'||this.ok(s,x.k)).length;return{x:`최대 위력이 ${s.z[0]}에서 ${s.z[1]} 사이인 기술을 써야 피해가 늘어난다 · 조건에 맞는 사람 ${n}/${l.length}`,ok:l.length?n>=Math.ceil(l.length/2):false,v:l.length?n/l.length:0}},
 mark:(B,s,u,i)=>u.id=='meur'||GIM.warden.ok(s,u.sk[u.hand[i]])?'형량':''},
couture:{n:'왈츠',r:'잔느의 음악은 세 박자로 돈다. 첫 박에는 한 사람, 둘째 박에는 두 사람, 셋째 박에는 세 사람이 공격해야 한다(모자라면 전원). 나머지는 수비하며 기다린다. 박자를 맞추면 잔느가 그 턴에 취약해지고 다 같이 정신력이 오른다. 어긋나면 모두 어지러워서 정신력을 잃는다.',
 start(B,b,s){s.z=(s.z||0)%3+1},need:(B,s)=>Math.min(s.z,Hp_.can(B).length),
 plan(B,b,s){const n=Hp_.att(B).length,w=this.need(B,s);if(!w)return;if(n==w){s.pk=B.turn;Hp_.frag(B,b,4,1);for(const u of Hp_.live(B))E.sp(u,3);Hp_.say(B,`공격 인원을 맞췄다. 이번 턴 잔느 취약 4`)}else{for(const u of Hp_.live(B))if(u.id!='meur')E.sp(u,-6);Hp_.say(B,`${w}명이 공격할 차례에 ${n}명이 공격했다. 전원 정신력이 줄어든다`,1)}},
 now(B,b,s){const n=Hp_.att(B).length,w=this.need(B,s);return{x:`정확히 ${w}명이 공격해야 한다 · 지금 ${n}명 · 다음 턴에는 ${s.z%3+1}명`,ok:n==w,v:Math.max(0,1-Math.abs(n-w)/Math.max(1,Hp_.can(B).length))}}},
silence:{n:'장갑 갈아 끼기',r:'검은 침묵은 매 턴 무기를 바꿔 자세를 잡는다. 참격 자세일 때는 관통, 관통 자세일 때는 타격, 타격 자세일 때는 참격으로 공격하면 피해가 두 배가 된다. 자세와 같은 유형으로 공격하면 피해가 절반으로 줄어든다. 다음 자세까지 미리 보인다.',
 W:{slash:'pierce',pierce:'blunt',blunt:'slash'},start(B,b,s){const a=['slash','pierce','blunt'];s.pk=s.pn;s.pn=0;s.z=s.nx||pick(a);s.nx=pick(a)},hit(B,b,s,a,v,k){if(v===b&&k.t==this.W[s.z])s.pn=1},mult(B,b,s,a,t,k){return t===b&&!a.side&&s.z?k.t==this.W[s.z]?2:k.t==s.z?.5:1:1},
 now(B,b,s){const l=Hp_.att(B),w=l.filter(x=>x.k.t==this.W[s.z]).length,z=l.filter(x=>x.k.t==s.z).length;return{x:`${Hp_.TY[this.W[s.z]]}으로 공격해야 한다 · 지금은 ${Hp_.TY[s.z]} 자세, 다음 턴은 ${Hp_.TY[s.nx]} 자세`,ok:w>0&&!z,v:l.length?clamp((w-z)/l.length*.5+.5,0,1):0}}},
hermann:{n:'뒤집는 손거울',r:'세 턴마다 헤르만이 거울을 뒤집는다. 우리 모두의 정신력 부호가 바뀐다. 높던 정신력은 낮아지고, 낮던 정신력은 높아진다. 뒤집히는 턴에 헤르만에게 합에서 두 번 이기면 거울이 깨져 크게 취약해진다. 정신력을 일부러 낮춰 두고 뒤집히기를 기다려도 된다.',
 start(B,b,s){s.n=s.n===undefined||s.n<=1?3:s.n-1;s.w=0},win(B,b,s,W,L){if(L===b)s.w++},
 end(B,b,s){if(s.n!=1||!alive(b))return;const q=Math.min(2,Math.max(1,Hp_.can(B).length));if(s.w>=q||b.stag){s.brk=1;Hp_.frag(B,b,5);Hp_.say(B,'손거울이 깨졌다. 다음 턴 취약 5')}else{for(const u of B.al)if(alive(u)&&u.id!='gregor')u.sp=-u.sp;Hp_.say(B,'거울이 뒤집혔다. 정신력의 높고 낮음이 뒤바뀐다',1)}},
 now(B,b,s){const p=Hp_.pairs(B,b).length,l=Hp_.live(B),a=Math.round(l.reduce((n,u)=>n+u.sp,0)/l.length);return s.n>1?{x:`${s.n-1}턴 뒤에 정신력이 뒤집힌다 · 지금 평균 정신력 ${a}`,ok:null,v:0,g:[3-s.n,3]}:{x:`이번 턴에 헤르만과의 합에서 두 번 이겨야 한다 · 지금 합 ${p}개 · 실패하면 평균 정신력 ${a}이 뒤집힌다`,ok:p>=2||a<=0,v:Math.min(1,p/2),g:[2,3]}}},
conductor:{n:'정원 초과',r:'매 턴 이번 칸의 정원이 방송된다. 공격하는 인원이 정원과 정확히 같으면 검표를 통과해 역장이 취약해진다. 공격하는 인원이 정원보다 많으면 넘친 수만큼, 속도가 느린 사람부터 내쫓겨 체력 16%를 잃는다. 정원에 들지 못한 사람은 수비해야 한다.',
 start(B,b,s){s.ps=s.px;s.px=0;const n=Hp_.can(B).filter(u=>u.id!='outis').length;s.n=rint(Math.min(2,n),Math.max(1,n))||1;if(s.n==n&&n>2&&E.rng()<.5)s.n--},
 plan(B,b,s){const l=Hp_.att(B).map(x=>x.u).filter(u=>u.id!='outis').sort((a,b)=>b.cs-a.cs||a.uid-b.uid);if(l.length==s.n){s.px=1;Hp_.frag(B,b,3,1);Hp_.say(B,'정원을 맞췄다. 역장 이번 턴 취약 3')}else for(const u of l.slice(s.n)){Hp_.say(B,`정원을 넘겨 ${C.josa(u.n,'이','가')} 쫓겨났다. 체력 -16%`,1);Hp_.pct(B,u,16);E.buff(u,'bind',1)}},
 now(B,b,s){const n=Hp_.att(B).filter(x=>x.u.id!='outis').length;return{x:`정확히 ${s.n}명만 공격해야 한다 · 지금 공격하는 사람`,ok:n==s.n,v:n==s.n?1:n<s.n?.4:0,g:[n,s.n]}}},
origin:{n:'같은 몸',r:'원본은 내가 이번 턴에 쓴 기술을 다음 턴 그대로 되풀이한다. 내가 수비하면 원본도 다음 턴 멈춰 서서 무방비가 된다. 두 턴 연달아 수비하면 통하지 않는다. 내가 이번 턴에 위력이 높은 기술을 쓰면, 다음 턴에 원본도 그 기술로 나를 공격한다.',
 start(B,b,s){s.cd=Math.max(0,(s.cd||0)-1);s.x='';s.still=0;const l=B.slots.filter(x=>x.u===b);if(s.k=='def'&&!s.cd){B.slots=B.slots.filter(x=>x.u!==b);Hp_.frag(B,b,3,1);s.cd=3;s.still=1;s.x='원본이 멈춰 섰다. 지금이다'}else if(s.k>=0)for(const x of l){x.si=s.k;x.sk=b.sk[s.k]}},
 plan(B,b,s){const x=Hp_.acts(B).find(x=>x.u.id=='me');s.k=!x||x.a.kind=='say'?undefined:x.a.kind=='def'?'def':x.a.kind=='ego'?2:this.same(b,x)},
 /* 원본은 본래의 내 기술만 안다. 같은 이름이 없으면 같은 번호의 기술로 따라 한다 */
 same(b,x){const i=x.u.hand[+x.a.kind[1]],k=x.u.sk[i],j=b.sk.findIndex(z=>z.n==k.n);return j>=0?j:k.slot??i},
 now(B,b,s){const x=Hp_.acts(B).find(x=>x.u.id=='me');return{x:s.x||(x?x.a.kind=='def'?s.cd>1?`지금은 수비해도 원본이 멈추지 않는다 (${s.cd-1}턴 뒤에 다시 통한다)`:'내가 수비하면 다음 턴에 원본도 수비만 하느라 빈틈이 생긴다':`다음 턴에 원본이 따라 쓸 기술: ${b.sk[x.k.ego?2:this.same(b,x)].n}`:'내가 이번 턴에 하는 행동을 다음 턴에 원본이 따라 한다'),ok:x&&x.a.kind=='def'?s.cd<=1:null,v:x&&x.a.kind=='def'&&s.cd<=1&&!s.x?.8:.2}}},
clock:{n:'되감기',r:'콘라트의 시계는 네 턴마다 모두의 체력을 두 턴 전으로 되감는다. 적도 수감자도, 쓰러진 사람도 돌아온다. 단테만은 되감기지 않는다. 되감는 턴에 시계에게 최대 체력의 8% 이상 피해를 입히면 톱니가 걸려 되감기가 취소되고 시계가 흐트러진다.',
 start(B,b,s){s.h=s.h||[];s.h.push(Object.fromEntries([...B.al,...B.en].map(u=>[u.uid,u.hp])));s.d=0},hit(B,b,s,a,v,k,d){if(v===b)s.d+=d},
 end(B,b,s){if(B.turn%4||!alive(b))return;if(s.d>=b.max*(Hp_.has(B,'faust')?.05:.08)){b.stag=2;Hp_.say(B,'톱니에 걸려 되감기가 멈췄다');return}const o=s.h[Math.max(0,s.h.length-3)];for(const u of [...B.al,...B.en]){if(!o[u.uid]||u.dan)continue;u.hp=o[u.uid];if(u.dead){u.dead=0;u.gone=0;u.stag=0;u.wait=0}}Hp_.say(B,'모두의 체력이 두 턴 전으로 돌아갔다',1)},
 now(B,b,s){const n=(4-B.turn%4)%4,d=Hp_.att(B).filter(x=>E.tgtUnit(B,x.a)===b).reduce((n,x)=>n+E.expDmg(B,x.k,x.u,b),0),m=Math.round(b.max*(Hp_.has(B,'faust')?.05:.08));return n?{x:`${n}턴 뒤에 모두의 체력이 두 턴 전으로 돌아간다`,ok:null,v:0,g:[4-n,4]}:{x:`이번 턴에 피해를 ${m} 이상 주면 되감지 못한다 · 예상 피해 ${Math.round(d)}`,ok:d>=m,v:Math.min(1,d/m),g:[4,4]}}}
};
/* 원작 전투에서 가져온 기믹. 위의 새 규칙 위에 얹히며, 수치는 이 게임의 크기에 맞춰 줄였다 */
const OG={
apple:{n:'황금빛 광택',r:'턴이 시작될 때 광택 하나마다 체력을 0.8% 회복한다. 우리 코인이 하나 명중할 때마다 광택이 하나 벗겨진다.',
 start(B,b,s){s.n=s.n??3;if(B.turn>1&&!b.stag)Hp_.heal(b,s.n*.8);s.n=Math.min(6,s.n+2)},hit(B,b,s,a,v){if(v===b)s.n=Math.max(0,s.n-1)},now:(B,b,s)=>`광택 ${s.n}`},
kromer:{n:'고통을 받아들여라',r:'크로머는 출혈이나 화상을 입은 채 턴이 시작되면 체력을 3% 회복하고 그 턴 위력이 1 오른다.',
 start(B,b){if(b.st.bleed||b.st.burn){Hp_.heal(b,3);E.buff(b,'pow',1,1)}},now:(B,b)=>b.st.bleed||b.st.burn?'피 흘리는 중':'아직 아프지 않다'},
dongbaek:{n:'만개',r:'동백의 코인에 맞을 때마다 개화가 1 쌓이고 턴마다 1 줄어든다. 5가 되면 만개해 다음 턴 속도 -3, 취약 2.',
 hit(B,b,s,a,v){if(a===b&&alive(v)){s[v.uid]=(s[v.uid]||0)+1;if(s[v.uid]>=5){s[v.uid]=0;E.buff(v,'bind',3);E.buff(v,'frag',2);Hp_.say(B,`${v.n}에게 꽃이 만개했다. 다음 턴 속도 -3, 취약 2`,1)}}},end(B,b,s){for(const k in s)s[k]=Math.max(0,s[k]-1)},now:(B,b,s)=>'개화 '+(B.al.filter(u=>s[u.uid]).map(u=>`${u.n} ${s[u.uid]}`).join(', ')||'없음')},
dongrang:{n:'공허',r:'동랑이 합에서 이길 때마다 공허가 하나 쌓인다. 넷이 되면 동랑이 스스로 흐트러진다.',
 lose(B,b,s,W){if(W===b)s.n=(s.n||0)+1},end(B,b,s){if(s.n>=4){s.n=0;if(alive(b)){b.stag=2;Hp_.say(B,'공허가 넷 쌓였다. 동랑이 흐트러졌다')}}},now:(B,b,s)=>`공허 ${s.n||0}/4`},
ahab:{n:'강박',r:'이스마엘은 정신력이 25 깎인 채 싸움을 시작한다. 대신 정신력이 0보다 낮은 동안 위력이 3 오른다.',
 start(B){if(B.turn==1){const u=B.al.find(u=>u.id=='ishmael');if(u)E.sp(u,-25)}},pow:(B,b,s,u)=>u.id=='ishmael'&&u.sp<0?3:0,now:B=>{const u=B.al.find(u=>u.id=='ishmael');return u?`이스마엘 정신력 ${u.sp}`:'이스마엘이 이 자리에 없다'}},
erlking:{n:'폭발하는 감정',r:'매 턴 분노, 우울, 질투 중 하나가 터진다. 그 죄악의 기술로 공격하면 피해가 40% 늘어나고, 나머지 죄악의 기술은 피해가 15% 줄어든다.',
 start(B,b,s){s.k=pick(['wrath','gloom','envy'])},mult:(B,b,s,a,t,k)=>t===b&&s.k?k.sin==s.k?1.4:.85:1,now:(B,b,s)=>`폭발: ${SIN[s.k][0]}`},
dulcinea:{n:'행렬의 여주인',r:'행렬이 남아 있으면 그녀가 받는 피해가 30% 줄어든다. 한 턴 동안 피해를 받지 않으면 다음 턴 속도가 2 오른다.',
 mult:(B,b,s,a,t)=>t===b&&B.en.some(u=>u!==b&&alive(u))?.7:1,start(B,b,s){s.d=0},hit(B,b,s,a,v,k,d){if(v===b)s.d+=d},end(B,b,s){if(!s.d)E.buff(b,'haste',2)},now:(B,b)=>`남은 행렬 ${B.en.filter(u=>u!==b&&alive(u)).length}`},
jiamu:{n:'텅 빈 순종',r:'합에서 질 때마다 순종이 하나 쌓인다. 셋이 되면 두 턴 동안 가모와의 합에서 위력이 2 줄어든다.',
 lose(B,b,s,W,L){s.n=s.n||{};s.h=s.h||{};s.n[L.uid]=(s.n[L.uid]||0)+1;if(s.n[L.uid]>=3){s.n[L.uid]=0;s.h[L.uid]=3;Hp_.say(B,`${L.n}의 순종이 셋 쌓였다. 가모와의 합에서 위력 -2`,1)}},start(B,b,s){for(const k in s.h||{})if(s.h[k])s.h[k]--},pow:(B,b,s,u,t)=>t===b&&s.h&&s.h[u.uid]?-2:0,now:(B,b,s)=>'순종 '+(B.al.filter(u=>s.n&&s.n[u.uid]||s.h&&s.h[u.uid]).map(u=>`${u.n} ${s.h[u.uid]?'텅 빔':s.n[u.uid]}`).join(', ')||'없음')},
midbro:{n:'위압',r:'한 턴 동안 큰 아우를 공격했지만 입힌 피해가 12 이하인 사람은 정신력을 10 잃는다.',
 start(B,b,s){s.d={}},hit(B,b,s,a,v,k,d){if(v===b)s.d[a.uid]=(s.d[a.uid]||0)+d},end(B,b,s){for(const u of B.al)if(alive(u)&&s.d[u.uid]!==undefined&&s.d[u.uid]<=12){E.sp(u,-10);Hp_.say(B,`“간지럽지도 않다.” ${u.n}의 정신력 -10`,1)}}},
valen:{n:'예지안',r:'앞을 보는 의안이 매 턴 10씩 달아오른다. 20부터 위력이 1 오르고, 30을 넘긴 턴에는 과열되어 받는 피해가 25% 늘어난다.',
 start(B,b,s){s.n=(s.n||0)+10;s.hot=s.n>30;if(s.hot)s.n=0},pow:(B,b,s,u)=>u===b&&!s.hot&&s.n>=20?1:0,mult:(B,b,s,a,t)=>t===b&&s.hot?1.25:1,now:(B,b,s)=>s.hot?'과열':`열 ${s.n}/30`},
yoru:{n:'중첩된 잔상',r:'소지 아비가 코인을 맞힐 때마다 겹친 시간의 잔상이 남는다. 턴이 시작될 때 잔상 다섯 개마다 소지 아비에게 취약이 1씩 생긴다(최대 3).',
 hit(B,b,s,a){if(a===b)s.n=(s.n||0)+1},start(B,b,s){const n=Math.min(3,Math.floor((s.n||0)/5));if(n)Hp_.frag(B,b,n,1)},now:(B,b,s)=>`잔상 ${s.n||0}`},
thumb:{n:'격화하는 결투',r:'엄지와 합할 때마다 그 사람을 상대하는 엄지의 위력이 1 오른다(최대 4). 한 턴 동안 합을 하지 않으면 0으로 돌아간다.',
 c(s,u){s.n=s.n||{};s.t=s.t||{};s.n[u.uid]=Math.min(4,(s.n[u.uid]||0)+1);s.t[u.uid]=1},win(B,b,s,W){this.c(s,W)},lose(B,b,s,W,L){this.c(s,L)},end(B,b,s){for(const k in s.n||{})if(!s.t[k])s.n[k]=0;s.t={}},pow:(B,b,s,u,t)=>u.side&&t&&s.n?s.n[t.uid]||0:0,now:(B,b,s)=>'달아오른 상대 '+(B.al.filter(u=>s.n&&s.n[u.uid]).map(u=>`${u.n} ${s.n[u.uid]}`).join(', ')||'없음')},
docent:{n:'화폭의 감상',r:'작품은 천천히 봐야 한다. 처음 두 턴 동안 도슨트가 받는 피해가 30% 줄어든다.',mult:(B,b,s,a,t)=>t===b&&B.turn<=2?.7:1,now:B=>B.turn<=2?'감상 중':'감상이 끝났다'},
brandm:{n:'보존 신역',r:'르누아르는 잃은 체력 25%마다 위력이 1 오른다.',pow:(B,b,s,u)=>u.side?Math.min(3,Math.floor((1-u.hp/u.max)*4)):0,now:B=>Hp_.foes(B).map(u=>`위력 +${Math.min(3,Math.floor((1-u.hp/u.max)*4))}`).join(', ')},
rose:{n:'진동 동기화',r:'장미스패너의 코인에 맞으면 진동 1을 얻는다. 내 진동 위력 4마다 그들과의 합에서 위력이 1 줄어든다.',
 hit(B,b,s,a,v){if(a.side&&alive(v))E.st(v,'tremor',1,1)},pow:(B,b,s,u)=>!u.side&&u.st.tremor?-Math.floor(u.st.tremor.p/4):0},
buffet:{n:'아브젝트',r:'뷔페의 코인에 맞을 때마다 뱉어 낸 살점이 하나 달라붙는다(최대 5). 하나마다 뷔페에게 받는 피해가 4% 늘고, 둘마다 속도가 1 준다. 턴마다 하나 떨어진다.',
 hit(B,b,s,a,v){if(a===b)s[v.uid]=Math.min(5,(s[v.uid]||0)+1)},end(B,b,s){for(const u of B.al)if(s[u.uid]){s[u.uid]--;const n=Math.floor(s[u.uid]/2);if(n)E.buff(u,'bind',n)}},mult:(B,b,s,a,t)=>a===b?1+(s[t.uid]||0)*.04:1,now:(B,b,s)=>'살점 '+(B.al.filter(u=>s[u.uid]).map(u=>`${u.n} ${s[u.uid]}`).join(', ')||'없음')},
warden:{n:'두근거림과 고요',r:'매 턴 한 명은 두근거림(위력 +1, 받는 피해 -25%), 한 명은 고요(위력 +1, 주는 피해 +15%)를 얻는다.',
 start(B,b,s){const l=Hp_.live(B);s.p=pick(l);s.q=pick(l.length>1?l.filter(u=>u!==s.p):l)},pow:(B,b,s,u)=>(u===s.p)+(u===s.q),mult:(B,b,s,a,t)=>(t===s.p?.75:1)*(a===s.q?1.15:1),now:(B,b,s)=>`두근거림 ${s.p.n} · 고요 ${s.q.n}`},
couture:{n:'시점 고정',r:'잔느가 매 턴 한 사람만 바라본다. 그 사람은 위력이 1 오르는 대신 잔느에게 받는 피해가 20% 늘어난다.',start(B,b,s){s.t=pick(Hp_.live(B))},pow:(B,b,s,u)=>u===s.t?1:0,mult:(B,b,s,a,t)=>a===b&&t===s.t?1.2:1,now:(B,b,s)=>`시선이 닿은 사람 ${s.t?s.t.n:'없음'}`},
silence:{n:'푸리오소',r:'검은 침묵이 무기를 아홉 번 쓰면 다음 턴 전부를 한꺼번에 꺼낸다. 그 턴 위력이 4 오른다.',
 start(B,b,s){if(s.n>=9&&canAct(b)){s.n=0;E.buff(b,'pow',4,1);B.msg='무기 아홉 자루를 한꺼번에 꺼낸다. 푸리오소. 이번 턴 위력 +4'}},end(B,b,s){s.n=(s.n||0)+B.slots.filter(x=>x.u===b).length},now:(B,b,s)=>`쓴 무기 ${Math.min(9,s.n||0)}/9`},
clock:{n:'맞물린 시간',r:'콘라트의 시계는 받는 피해의 30%를 빌려 간다. 세 턴마다 빌린 만큼을 두 배로 돌려받는다.',
 mult:(B,b,s,a,t)=>t===b?.7:1,hit(B,b,s,a,v,k,d){if(v===b)s.n=(s.n||0)+d*3/7},end(B,b,s){if(B.turn%3==0&&s.n>0&&alive(b)){const d=E.hurt(B,b,s.n*2,{pure:1});E.log(B,{k:'dot',u:b.uid,d,st:'gim'});s.n=0;E.death(B,b)}},now:(B,b,s)=>`빌린 피해 ${Math.round(s.n||0)} · ${(3-B.turn%3)%3||'이번'}${B.turn%3?'턴 뒤':' 턴 끝에'} 정산`}
};
/* 인연 있는 수감자가 그 자리에 있으면 규칙이 바뀐다. 이름만 적힌 것은 위의 규칙 안에서 처리한다 */
const RX={
apple:{who:'gregor',n:'전쟁의 방',r:'그레고르는 삼켜져도 체력을 잃지 않고, 안쪽에서 공격할 때 피해가 두 배가 된다.'},
gubo:{who:'yisang',n:'옛 동인',r:'구보는 이상의 버릇을 읽지 못한다. 같은 죄악을 이어 써도 위력이 줄어들지 않는다.',pow:(B,b,s,u,t,k)=>u.id=='yisang'&&t===b&&B.g.s.l&&B.g.s.l[u.uid]==k.sin?2:0},
midbro:{who:'rodya',n:'마지막 한 줄',r:'큰 아우의 첫 기술은 언제나 로쟈를 노린다. 로쟈가 그에게 합으로 이기면 빚이 쌓이는 대신 둘이 지워진다.',
 start(B,b,s,q){const x=B.slots.find(x=>x.u===b);if(x&&!q.eat)x.t=q},win(B,b,s,q,W,L){if(W===q&&L===b)B.g.s.d=Math.max(0,B.g.s.d-3)}},
mariachi:{who:'rodya',n:'판을 읽는 눈',r:'로쟈가 있으면 코인 수가 박자와 하나 달라도 맞춘 것으로 친다.'},
taxman:{who:'rodya',n:'빈칸의 이름',r:'노파의 모든 기술이 로쟈를 노린다. 대신 로쟈는 노파와의 합에서 위력이 2 오른다.',
 start(B,b,s,q){for(const x of B.slots)if(x.u===b)x.t=q},pow:(B,b,s,u,t)=>u.id=='rodya'&&t===b?2:0},
harvest:{who:'yisang',n:'우울을 아는 자',r:'이상이 합에서 이기면 정신력이 가장 높은 사람의 정신력을 15 줄여 준다.',win(B,b,s,q,W){if(W!==q)return;const u=Hp_.live(B).sort((a,c)=>c.sp-a.sp)[0];if(u&&u.sp>=20){E.sp(u,-15);Hp_.say(B,`이상이 ${u.n}의 기쁨을 덜어 주었다. 정신력 -15`)}}},
kromer:{who:'sinclair',n:'열쇠를 훔친 아이',r:'싱클레어는 정신력 -20으로 시작하고 못은 전부 그에게 박힌다. 싱클레어가 크로머와의 합에서 이기면 모두의 못이 빠지고, 이 전투 내내 그의 위력이 1 오른다(최대 3).',
 start(B,b,s,q){if(B.turn==1)E.sp(q,-20);const g=B.g.s;if(g.t&&g.t!==q&&canAct(b)&&!q.eat){g.t.nail=Math.max(0,(g.t.nail||1)-1);q.nail=(q.nail||0)+1;g.t=q;const x=B.slots.find(x=>x.u===b);if(x)x.t=q}},
 win(B,b,s,q,W,L){if(W===q&&L===b){for(const u of B.al)u.nail=0;s.n=Math.min(3,(s.n||0)+1);Hp_.say(B,`싱클레어가 물러서지 않았다. 위력 +${s.n}`)}},pow:(B,b,s,u)=>u.id=='sinclair'?s.n||0:0},
boxboss:{who:'meur',n:'지시받은 대로',r:'뫼르소가 수비한 턴에는 반려가 쌓이지 않는다.',end(B,b,s,q){if(Hp_.isDef(B,q)&&!B.g.s.ok&&B.g.s.no)B.g.s.no--}},
dongbaek:{who:'yisang',n:'유리창 너머의 벗',r:'봉오리는 언제나 이상의 옷깃에 맺힌다. 이상이 이겨서 꽃을 돌려보낼 때마다 동백의 위력이 1 줄어든다(최대 2).',
 start(B,b,s,q){if(canAct(q))B.g.s.t=q},win(B,b,s,q,W){if(W===q&&B.g.s.ok&&s.k!=B.turn){s.k=B.turn;s.n=Math.min(2,(s.n||0)+1)}},pow:(B,b,s,u)=>u===b?-(s.n||0):0},
dongrang:{who:'yisang',n:'늦은 사과',r:'이상이 동랑에게 합으로 이길 때마다 동랑의 공허가 하나 쌓인다.',win(B,b,s,q,W,L){if(W===q&&L===b)B.g.o.n=(B.g.o.n||0)+1}},
pirate:{who:'ishmael',n:'매듭을 아는 손',r:'이스마엘이 합에서 이기면 누구를 묶었든 줄이 끊어진다.',win(B,b,s,q,W,L){const g=B.g.s;if(W===q&&g.p){g.p=null;g.w=1;Hp_.frag(B,L,2);Hp_.say(B,'이스마엘이 매듭을 풀었다')}}},
erlking:{who:'heath',n:'네가 없어야 하는 세계',r:'마왕은 누구보다 이 세계의 히스클리프를 쫓는다. 모든 공격이 그를 향하고, 히스클리프의 위력은 마왕 앞에서 2 오른다.',
 start(B,b,s,q){if(q.eat)return;B.g.s.t=q;for(const x of B.slots)if(x.u===b)x.t=q},pow:(B,b,s,u,t)=>u.id=='heath'&&t===b?2:0},
dulcinea:{who:'donqui',n:'집 나간 언니',r:'조명이 돈키호테를 더 자주 찾는다. 조명을 받은 돈키호테가 합에서 이기면 행렬 전원이 정신력 10을 잃고 취약해진다.',
 start(B,b,s,q){if(canAct(q)&&E.rng()<.5)B.g.s.t=q},win(B,b,s,q,W){if(W===q&&B.g.s.t===q)for(const f of Hp_.foes(B)){E.sp(f,-10);Hp_.frag(B,f,1)}}},
quixote:{who:'donqui',n:'산초의 창',r:'돈키호테가 아버지에게 합으로 이길 때마다 고인 피가 15 흩어진다.',win(B,b,s,q,W,L){if(W===q&&L===b)B.g.s.b=Math.max(0,(B.g.s.b||0)-15)}},
heishou:{who:'honglu',n:'이홍원의 지름길',r:'홍루는 등불이 어디 걸려 있는지 안다. 첫 턴이 밝다.',start(B){if(B.turn==1){B.g.s.lit=1;B.hide=false}}},
jiamu:{who:'honglu',n:'처음 하는 말대꾸',r:'홍루가 가모에게 합으로 이기면 모두의 침잠과 순종이 사라지고, 다 같이 금지를 어겨 가모의 말문을 막는 방법을 한 턴 빨리 다시 쓸 수 있다.',win(B,b,s,q,W,L){if(W!==q||L!==b)return;for(const u of B.al)delete u.st.sink;B.g.o.n={};B.g.o.h={};B.g.s.cd=Math.max(0,(B.g.s.cd||0)-1)}},
docent:{who:'ryoshu',n:'가짜 그림',r:'료슈가 공격한 턴에는 칠해진 색 하나가 벗겨진다.',plan(B,b,s,q){if(Hp_.att(B).some(x=>x.u===q)&&B.g.s.c.length){const c=B.g.s.c.shift();Hp_.say(B,`료슈가 ${SIN[c][0]}의 색을 긁어냈다`)}}},
thumb:{who:'outis',n:'옛 전쟁의 예법',r:'오티스는 상급자에게 덤빈 사람으로 세지 않는다.'},
yoru:{who:'ryoshu',n:'그물에서 자란 사람',r:'료슈에게는 실이 걸리지 않는다. 거미집에 이미 묶여 있는 사람이기 때문이다. 료슈가 소지 아비에게 합으로 이기면 소지 아비의 호흡이 흩어진다.',win(B,b,s,q,W,L){if(W===q&&L===b)delete b.st.poise}},
valen:{who:'ryoshu',n:'티켓',r:'발렌치나는 료슈만은 쏘지 않는다. 료슈의 순번에 걸린 총알은 언제나 빗나간다.'},
brandm:{who:'meur',n:'못 박는 자',r:'뫼르소는 이 백화점의 못을 박던 사람이다. 규율을 어겨도 벌을 받지 않고, 위반으로 세지도 않는다.'},
buffet:{who:'meur',n:'밥을 주던 사람',r:'뫼르소가 수비하면 허기를 32 덜어 주고, 제 몫을 내어 주어도 체력을 잃지 않는다.'},
warden:{who:'meur',n:'다시 여는 문',r:'뫼르소는 몇 번을 갇혀도 문을 다시 열었다. 그의 기술은 언제나 형량에 든다.'},
couture:{who:'meur',n:'같은 어지럼증',r:'뫼르소는 박자가 어긋나도 정신력을 잃지 않는다. 그가 잔느와의 합에서 이기면 잔느의 시점이 풀려 다음 턴 취약해진다.',win(B,b,s,q,W,L){if(W===q&&L===b)Hp_.frag(B,b,2)}},
hermann:{who:'gregor',n:'엄마의 아들',r:'거울이 뒤집혀도 그레고르의 정신력은 뒤바뀌지 않는다. 그가 헤르만에게 이긴 합은 두 번으로 센다.',win(B,b,s,q,W,L){if(W===q&&L===b)B.g.s.w++}},
conductor:{who:'outis',n:'돌아가는 표',r:'오티스는 표를 갖고 있어서, 공격해도 정원에 세지 않는다.'},
clock:{who:'faust',n:'엔진을 만든 손',r:'파우스트가 있으면 되감기를 막는 데 필요한 피해가 8%에서 5%로 줄어든다.'}
};
/* 말로 끝내는 길. 14번이 공격 대신 말을 걸고, c 가 맞는 턴에만 통한다. who 가 곁에 있으면 한 번 덜 말해도 된다 */
const PC={
gubo:{who:'yisang',n:'그의 소설 이야기',need:3,t:'구보가 줄을 지운 바로 다음 턴',c:(B,b,s)=>!!s.pk,L:['“그 문장, 끝까지 쓴 적 없죠?” 굽은 칼이 반 뼘 내려갔다.','“‘보고만 있는 것은 용기가 아니다.’ 당신이 쓰려다 지운 문장이에요.” 안경 너머의 눈이 흔들렸다.','구보가 수첩을 덮었다. “…오늘은 여기까지 적겠습니다.”']},
midbro:{who:'rodya',n:'장부의 셈을 따진다',need:3,t:'빚이 0이고 큰 아우의 체력이 60% 이하일 때',c:(B,b,s)=>!s.d&&b.hp<=b.max*.6,L:['“장부에 적힌 앙갚음이 스물일곱 줄이에요. 돌아가신 누님은 한 분인데.” 큰 아우의 손가락이 멈췄다.','“그럼 나머지 스물여섯 줄은 누구한테 갚아야 합니까?” 작은 아우들이 서로를 보았다.','큰 아우가 장부를 덮었다. “…셈이 안 맞는 건 이쪽이었군.”']},
taxman:{who:'rodya',n:'이름을 부른다',need:3,t:'가장 많은 죄악 자원이 3 이하일 때',c:B=>Math.max(...Object.values(B.res))<=3,L:['얼음 장부의 빈칸에 대고 이름을 불렀다. 도끼 자국이 난 머리가 돌아보았다.','로쟈가 세지 못했던 이름들이 하나씩 얼음 속에서 녹았다.','노파가 마지막 줄에 제 이름을 적었다. 그러고는 펜을 내려놓았다.']},
harvest:{who:'yisang',n:'슬픔을 돌려준다',need:3,t:'정신력 20 이상인 사람이 없고 오벨의 체력이 60% 이하일 때',c:(B,b)=>!Hp_.live(B).some(u=>u.sp>=20)&&b.hp<=b.max*.6,L:['“웃지 않아도 돼요.” 맨 위의 얼굴 하나가 울기 시작했다.','울음이 가지를 타고 번졌다. 저마다 제 것이었던 표정을 찾아갔다.','마흔네 개의 얼굴이 한꺼번에 울었다. 엉긴 가지가 스르르 풀렸다.']},
dongbaek:{who:'yisang',n:'아홉이던 시절',need:3,t:'지난 턴에 꽃을 돌려보냈을 때',c:(B,b,s)=>!!s.pk,L:['“그 폭죽, 색이 없었지요.” 동백의 손끝에서 꽃잎이 멈췄다.','“부수고 싶은 게 정말 기술이에요? 그날의 기억이 아니라?” 그가 처음으로 이상 쪽을 보았다.','동백이 꽃을 제 옷깃에 꽂았다. “…말로 하면 되는 거였어? 우리, 진짜 멍청했네.”']},
dongrang:{who:'yisang',n:'누렁이',need:3,t:'동랑의 공허가 2 이상일 때',c:B=>(B.g.o.n||0)>=2,L:['“누렁이를 살릴 때는 무엇을 바랐습니까?” 울타리 하나가 저절로 넘어갔다.','“아직 기다리고 있을 거예요.” 동랑이 웃다가 말았다. “못 알아볼 텐데.”','“…아무것도 안 바랐어. 그래도 괜찮은 세상인 줄 알았거든.” 동랑이 울타리에 등을 기댔다.']},
erlking:{who:'heath',n:'그 애가 한 말',need:3,t:'사냥감을 놓친 다음 턴',c:(B,b,s)=>!!s.pk,L:['“그 애한테 물어봤어요? 당신이 없으면 웃겠냐고?” 사냥 나팔이 멎었다.','“어느 세계에서 물어도 그 애는 아니라고 대답했을걸요.” 유령들이 걸음을 늦췄다.','마왕이 부러진 방망이를 내려다보았다. 자기 것과 똑같은 테이프가 감겨 있었다.']},
dulcinea:{who:'donqui',n:'한 컵의 약속',need:3,t:'행렬이 모두 흩어진 뒤',c:(B,b)=>!Hp_.foes(B).some(u=>u!==b),L:['“이백 년을 참은 건 당신들이잖아요. 그건 아무도 못 뺏어요.” 부채가 멈췄다.','돈키호테의 신발이 무대를 한 번 굴렀다. 돌시네아가 그 소리를 알아들었다.','“…박수는 됐어요. 한 컵만 주세요. 딱 한 컵.” 여왕이 의자에 주저앉았다.']},
quixote:{who:'donqui',n:'뒷장의 이야기',need:3,t:'고인 피가 25보다 적을 때',c:(B,b,s)=>(s.b||0)<25&&b.hp<=b.max*.7,L:['“이야기가 전부 지어낸 거라면, 다음 장도 지어낼 수 있잖아요.” 가시 창 끝이 떨렸다.','“그 뒷장에서 산초는 뭘 했는지 안 궁금해요?” 늙은 혈귀가 고개를 기울였다.','“…반칙이구나. 이야기꾼한테 뒷장을 들이밀다니.” 첫 번째 혈귀가 창을 바닥에 꽂았다.']},
jiamu:{who:'honglu',n:'싫다고 말한다',need:3,t:'전원이 함께 금지를 어긴 뒤 세 턴 안',c:(B,b,s)=>s.cd>0,L:['홍루가 웃지 않았다. 가모가 그 얼굴을 처음 보았다.','“할머니. 저 그거 싫어요.” 소매 안의 벌레가 몸을 말았다.','“…네가, 싫다고 했느냐.” 삼백 년 만에 가모가 다른 사람의 말을 들었다.']},
yoru:{who:'ryoshu',n:'실의 반대쪽 끝',need:3,t:'아무도 실에 걸려 있지 않은 턴',c:(B,b,s)=>!s.t&&B.turn>2,L:['“그 실의 반대쪽 끝, 누가 쥐고 있는지 보입니까?” 붉은 실이 한 가닥 느슨해졌다.','료슈가 칼집을 내렸다. “하나, 둘, 셋… 숫자 세면서 기다리라고 한 건 나다.” 흥얼거림이 끊겼다.','“…엄마는, 돌아오지 않는다고 했어.” “왔다. 늦었지만.” 겹쳐 있던 잔상들이 하나둘 주저앉았다.']},
silence:{who:'faust',n:'다음 장을 읽는다',need:3,t:'지금 자세의 약점을 공격한 다음 턴',c:(B,b,s)=>!!s.pk,L:['책장 위의 이름을 소리 내어 읽었다. 장갑 하나가 바닥에 떨어졌다.','“‘그건 그거고, 이건 이거고.’ 당신이 그 말로 덮어 버린 날이 여기 적혀 있어요.” 롤랑이 난간 위에서 숨을 멈췄다.','검은 침묵의 책이 스스로 덮였다. 마지막 장에는 아홉 번째 저녁 식사가 적혀 있었다.']},
hermann:{who:'gregor',n:'제일 나은 엄마',need:3,t:'손거울이 한 번 깨진 뒤',c:(B,b,s)=>!!s.brk,L:['“여섯 번째 거울의 당신은 아들 이름을 불렀어요. 번호 말고.” 헤르만의 손이 멈췄다.','“전부 부수면 그 사람도 없어져요. 당신이 되고 싶었던 사람이요.”','헤르만이 깨진 손거울을 주워 소매로 닦았다. 거기에는 아무도 비치지 않았다.']},
conductor:{who:'outis',n:'표를 보인다',need:3,t:'검표를 통과한 다음 턴',c:(B,b,s)=>!!s.ps,L:['주머니를 뒤집어 보였다. 표는 없고 버스 배지가 있었다. 역장이 그것을 오래 들여다보았다.','“좌석이 열둘이면, 서서 갈게요.” 얼굴 없는 역장이 고개를 기울였다.','역장이 승객 명단 맨 아래에 한 사람을 더 적었다. 표에 구멍을 뚫는 소리가 찰칵 났다.']},
origin:{who:'',n:'내 이름을 부른다',need:2,t:'원본이 멈춰 선 턴',c:(B,b,s)=>!!s.still,L:['멈춰 선 그에게 내 진짜 이름을 말했다. 그가 처음 듣는 이름이었다.','“네 자리였던 거 알아. 그래서 따뜻하게 해 뒀어.” 그가 무기를 내렸다.']}
};
E.pcNeed=B=>{const p=B.g&&PC[B.g.k];return p?p.need-(p.who&&Hp_.has(B,p.who)?1:0):0};
E.pcOk=B=>{const p=B.g&&PC[B.g.k];return!!(p&&alive(B.g.u)&&p.c(B,B.g.u,B.g.s))};
E.parley=B=>{const u=B.al.find(u=>u.id=='me');if(!u||!canAct(u)||!B.act[u.uid]||B.act[u.uid].kind!='say')return;const p=PC[B.g&&B.g.k];if(!p)return;if(!B.pcNow){Hp_.say(B,'설득이 통하지 않았다. 지금은 때가 아니다',1);return}
 B.pk=(B.pk||0)+1;const q=E.pcNeed(B),i=B.pk>=q?p.L.length-1:B.pk-1;Hp_.say(B,p.L[i]);if(B.pk>=q){B.peace=B.g.k;B.over=1}};
/* 엔진이 부르는 곳. 새 규칙, 원작 기믹, 수감자의 인연을 차례로 부른다 */
E.gm=(B,f,...a)=>{const g=B&&B.g;if(!g)return;const none=!B.al.some(u=>alive(u)&&!u.dan);if(none)return f=='mult'?1:f=='pow'?0:f=='now'?{x:'모두 쓰러졌다. 단테가 한 명씩 되살리는 중이다',ok:false,v:0}:undefined;
 const x=GIM[g.k],y=OG[g.k],z=RX[g.k],p=x[f]&&x[f](B,g.u,g.s,...a);if(f=='now'||f=='mark')return p;const q=y&&y[f]&&y[f](B,g.u,g.o,...a);let w;
 if(z&&z[f]){if(f=='mult'||f=='pow')w=z[f](B,g.u,g.r,...a);else{const v=Hp_.has(B,z.who);if(v)w=z[f](B,g.u,g.r,v,...a)}}
 if(f=='start')B.pcNow=E.pcOk(B);
 return f=='mult'?(p??1)*(q??1)*(w??1):f=='pow'?(p||0)+(q||0)+(w||0):p};
E.ognow=B=>{const y=B.g&&OG[B.g.k];const t=y&&y.now?y.now(B,B.g.u,B.g.o):'';return y?t.startsWith(y.n)?t:y.n+(t&&` · ${t}`):''};
E.gmark=(B,u,i)=>{const x=B.g&&GIM[B.g.k];return x&&x.mark&&canAct(u)?x.mark(B,B.g.s,u,i):''};
E.gimOf=ids=>ids.find(i=>GIM[i]&&FOE[i].boss)||(ids.length>1?ids.find(i=>GIM[i]):undefined);
/* 파괴 불가 코인: 합에서 져도 깨진 코인(코인 위력 1)이 남아 때린다. 흐트러지면 사라진다 */
E.UB={quixote:1,jiamu:1,valen:1,yoru:1,silence:1,erlking:1,hermann:1,origin:1};
E.ub=s=>s.u.boss&&s.si==2&&E.UB[s.u.id];
E.crack=(B,s,t)=>{const u=s.u;if(!E.ub(s)||!canAct(u)||!alive(t))return;E.log(B,{k:'txt',u:u.uid,x:'파괴 불가 코인'});E.attack(B,u,{...s.sk,p:1,fx:[]},t,Math.min(2,s.sk.c))};
/* ===== 동료의 판단 =====
   d 몸을 사리는 정도, g 단테를 지키려는 마음, r 큰 한 방을 고르는 버릇, k 다친 적을 고르는 버릇, h 강한 기술에 맞서는 버릇
   f 14번의 말을 듣는 정도, 그 뒤는 부탁의 종류마다 더하거나 뺀다 */
const TEMPER={
 yisang:{d:.9,g:.6,r:0,k:0,h:0,f:1,def:1},faust:{d:.9,g:.9,r:0,k:.2,h:0,f:0,rule:3,ego:1},donqui:{d:.2,g:1.2,r:.1,k:0,h:.5,f:2,def:-2,dante:2,take:1},
 ryoshu:{d:.1,g:.2,r:.2,k:.6,h:.1,f:-2,hit:2,def:-2,ego:1},meur:{d:1.1,g:.8,r:0,k:0,h:.1,f:4},honglu:{d:.6,g:.4,r:.1,k:0,h:.1,f:2},
 heath:{d:0,g:.4,r:.3,k:.2,h:.3,f:-2,hit:1,take:1,def:-3},ishmael:{d:.8,g:.8,r:0,k:.2,h:.1,f:0,def:2,take:1},rodya:{d:.5,g:.4,r:.5,k:.1,h:0,f:1,ego:1,def:-1},
 sinclair:{d:1.2,g:.6,r:0,k:0,h:-.1,f:2,def:1,ego:-1},outis:{d:.7,g:1.4,r:0,k:.3,h:0,f:-1,dante:4,take:1},gregor:{d:.9,g:1,r:0,k:0,h:.1,f:1,def:1,dante:1}
};
E.TEMPER=TEMPER;
E.comp=B=>B.al.filter(u=>u.id!='me'&&!u.dan&&canAct(u));
E.meU=B=>B.al.find(u=>u.id=='me');
E.leanF=u=>{const t=TEMPER[u.id]||{g:1,h:0,k:0,r:0,d:.6};return(B,s,e,sk,v)=>{const m=Math.abs(v)+4;return v+(s&&s.t.dan?t.g*m*.5:0)+(s?t.h*m*Math.min(1,(s.sk.b+s.sk.c*s.sk.p)/24)*.5:0)+t.k*m*(1-e.hp/e.max)*.6+t.r*m*clamp(sk.c*sk.p/16,0,1)*.4}};
E.incoming=(B,u)=>{const p=Object.values(E.pairs(B));return B.slots.filter(s=>s.t===u&&!p.includes(s)&&!s.u.dead).reduce((n,s)=>n+E.expDmg(B,s.sk,s.u,u),0)};
E.choose=(B,u)=>{const t=TEMPER[u.id]||{d:.6},L=E.leanF(u);let b=null;for(const k of['s0','s1','ego']){if(k=='ego'&&(!E.egoReserved(B,u)||u.sp-u.ego.sp<-10))continue;const r=E.bestTgt(B,u,k,L);if(k=='ego')r.v*=1.1;if(r.tgt!=null&&(!b||r.v>b.v))b={...r,k}}
 const inc=E.incoming(B,u),dg=B.dt&&!B.dt.dead?E.incoming(B,B.dt):0,low=inc>=u.hp*.8?1.6:u.hp<u.max*.35?1.1:.35,dn=dg>=(B.dt?B.dt.hp*.45:1e9)?1.5:.3;
 if(!b||inc*t.d*low+dg*(t.g||0)*dn>b.v)E.set(B,u,'def');else E.set(B,u,b.k,b.tgt)};
/* 약속한 행동(u.req)은 그대로 두고 나머지가 스스로 고른다. 규칙을 들은 뒤라면 14번까지 넣어 함께 맞춰 보고, 14번 몫은 제안으로만 남긴다 */
E.score=B=>{let v=0;const pr=E.pairs(B),cl=new Set(Object.values(pr));for(const u of Hp_.can(B)){const a=B.act[u.uid];if(!a||E.idle(a))continue;const p=E.preview(B,u);if(p)v+=p.s?p.dmg*p.win+E.expDmg(B,p.s.sk,p.s.u,p.s.t.dan?p.s.t:u)*(p.win-.3)*(p.s.t.dan?1.8:1):p.dmg*.7}
 if(B.dt&&!B.dt.dead&&!Hp_.def(B).length)for(const s of B.slots)if(s.t===B.dt&&!cl.has(s))v-=E.expDmg(B,s.sk,s.u,B.dt)*1.2;const n=B.g&&B.known?E.gm(B,'now'):null;return v+(n?n.v:0)*(B.g?E.W[B.g.k]??90:0)};
E.W={yoru:35,clock:30,t_exam:120,t_sinc:80,t_outis:70,t_rodya:50,t_yisang:60,warden:10,silence:10,dulcinea:15,harvest:10,erlking:60,kromer:45,hermann:50,dongbaek:60,gubo:60,ahab:40};
E.plan=(B,fix)=>{const me=E.meU(B),own=me&&B.act[me.uid];B.act={};for(const u of B.al){if(!canAct(u))continue;if(u.lock)E.set(B,u,u.lock,u.lock=='def'?undefined:E.bestTgt(B,u,u.lock).tgt);else if(u.req)E.set(B,u,u.req.kind,E.reqTgt(B,u))}
 const free=()=>Hp_.can(B).filter(u=>!u.lock&&!u.req&&(u!==me||!fix));if(fix&&own&&me&&canAct(me))B.act[me.uid]=own;for(const u of free().sort((a,b)=>b.cs-a.cs))E.choose(B,u);
 let best=E.score(B),keep=E.clone(B.act);const n=B.known?70:14;for(let i=0;i<n;i++){B.act=E.clone(keep);const l=free();if(!l.length)break;for(let j=0;j<1+i%2;j++){const u=pick(l),t=TEMPER[u.id]||{d:.6},k=pick(t.d<.15&&!B.known?['s0','s1']:['s0','s1','def']);if(k=='def')E.set(B,u,'def');else{const x=E.rng()<.6||!B.slots.length?E.bestTgt(B,u,k).tgt:pick(B.slots).id;if(x!=null)E.set(B,u,k,x)}}const v=E.score(B);if(v>best){best=v;keep=E.clone(B.act)}}
 B.act=keep;B.ord+=50;if(me&&!fix){B.hint=B.act[me.uid]||null;if(!me.lock)delete B.act[me.uid]}E.order(B)};
E.reqTgt=(B,u)=>u.req.kind=='def'?undefined:u.req.tgt!==undefined?u.req.tgt:E.bestTgt(B,u,u.req.kind).tgt;
/* 14번의 기술마다 어디를 노릴지, 동료들이 기대하는 배치 */
E.follow=B=>{const me=E.meU(B);if(me&&canAct(me)&&!me.lock&&B.hint)E.set(B,me,B.hint.kind,B.hint.tgt)};
/* ===== 의견 =====
   단테의 명령 안에서 할 수 있는 부탁이다. 신뢰, 성격, 신용을 더해 듣고, 모자라면 마지못해 듣거나(정신력 -5) 거절한다 */
E.NEED={dante:1,take:2,hit:2,def:3,ego:4};
E.agree=(B,u,k)=>{const t=TEMPER[u.id]||{f:0};let v=(B.trust&&B.trust[u.id]||0)+t.f+(t[k]||0)+Math.floor((B.cred||0)/25)+(B.known?1:0)-E.NEED[k];if(k=='def'&&u.hp<u.max*.4)v+=2;if(k=='take'&&u.hp<u.max*.3)v-=2;return v>=0?2:v>=-2?1:0};
E.canReq=(B,u,k,tgt)=>{if(!canAct(u)||u.lock)return'지금은 움직일 수 없다';if(k=='take'){const s=B.slots.find(s=>s.id===tgt);if(!s)return'없는 기술이다';if(!E.reach(u,s))return'속도가 느려서 닿지 않는다'}if(k=='dante'&&!B.slots.some(s=>s.t===B.dt))return'이번 턴에는 아무도 단테를 노리지 않는다';if(k=='ego'&&!E.canEgo(B,u))return'죄악 자원이 모자라다';return''};
/* 부탁을 행동으로 바꾼다 */
E.mkReq=(B,u,k,tgt)=>{const c=(B.cmd||{})[u.uid],free=e=>(B.slots.find(s=>s.u.uid==e&&E.reach(u,s)&&!Object.values(E.pairs(B)).includes(s))||{id:'u'+e}).id;
 if(k=='def')u.req={kind:'def'};else if(k=='ego')u.req=c&&c.k=='hit'&&!c.me?{kind:'ego',tgt:free(c.e)}:{kind:'ego'};else if(k=='take'||k=='hit'){let b=null;for(const x of['s0','s1']){const sk=E.skOf(u,x),s=k=='take'?B.slots.find(s=>s.id===tgt):null,e=s?s.u:B.en.find(e=>e.uid==tgt),d=E.expDmg(B,sk,u,e),v=s?E.winP(E.stat(B,sk,u,e,{clash:1}),E.stat(B,s.sk,e,u,{clash:1}))*100+d*.2:d;if(!b||v>b.v)b={v,x}}u.req={kind:b.x,tgt:k=='take'?tgt:free(tgt)}}
 else if(k=='dante'){const l=B.slots.filter(s=>s.t===B.dt);if(l.length>1)u.req={kind:'def'};else{let b=null;for(const x of['s0','s1']){const v=E.winP(E.stat(B,E.skOf(u,x),u,l[0].u,{clash:1}),E.stat(B,l[0].sk,l[0].u,u,{clash:1}));if(!b||v>b.v)b={v,x}}u.req=b.v>=.4?{kind:b.x,tgt:l[0].id}:{kind:'def'}}}};
E.talk=(B,u,k,tgt)=>{if(B.says<1||E.canReq(B,u,k,tgt)||E.against(B,u,k,tgt))return null;B.says--;const a=E.agree(B,u,k);if(!a)return{a};if(a==1)E.sp(u,-5);E.mkReq(B,u,k,tgt);E.plan(B,1);return{a}};
/* ===== 단테의 명령 =====
   수감자는 단테의 명령을 먼저 따른다. 턴이 열릴 때 세운 계획이 곧 단테의 명령이다.
   14번의 부탁은 명령과 어긋나지 않을 때만 통하고, 어긋나는 일은 단테를 설득해 명령을 바꿔야 한다.
   B.cmd[번호] = {k:'hit',e:적} | {k:'dante'} | {k:'def'}. 단테와 계약하지 않은 사람에게는 명령이 없다 */
E.cmdOf=(B,u)=>{const a=B.act[u.uid];if(!a)return null;if(a.kind=='def'){const p=Object.values(E.pairs(B));return B.slots.some(s=>s.t===B.dt&&!p.includes(s))?{k:'dante'}:{k:'def'}}const s=typeof a.tgt=='string'?null:B.slots.find(s=>s.id===a.tgt),t=E.tgtUnit(B,a);return s&&s.t===B.dt&&E.pairs(B)[u.uid]===s?{k:'dante'}:t?{k:'hit',e:t.uid}:null};
E.order=B=>{const o=B.cmd||{};B.cmd={};if(!B.dt||B.dt.dead)return;for(const u of B.al){if(u.id=='me'||!SINNER[u.id]||!canAct(u)||u.lock)continue;const c=u.req&&o[u.uid]||E.cmdOf(B,u);if(c)B.cmd[u.uid]=c}};
/* 부탁이 명령과 어긋나면 어떤 명령인지 돌려준다 */
E.against=(B,u,k,tgt)=>{const c=(B.cmd||{})[u.uid];if(!c)return null;const s=k=='take'?B.slots.find(s=>s.id===tgt):null;
 const ok=c.k=='hit'?k=='ego'||k=='hit'&&tgt==c.e||!!s&&s.u.uid==c.e:c.k=='dante'?k=='dante'||k=='def'||!!s&&s.t===B.dt:k=='def'||k=='dante';return ok?null:c};
/* 단테에게 명령을 바꾸자고 말한다. 단테의 신뢰와 내 신용, 지금 상황을 본다 */
E.DNEED={dante:1,def:3,take:3,hit:4,ego:4};
E.dagree=(B,u,k,tgt)=>{let v=Math.floor(((B.trust||{}).dante||0)/2)+Math.floor((B.cred||0)/25)+(B.known?1:0)-E.DNEED[k];if(k=='def'&&u.hp<u.max*.4)v+=2;if(k=='take'){const s=B.slots.find(s=>s.id===tgt);if(s&&s.t.hp<s.t.max*.4)v+=2;if(u.hp<u.max*.3)v-=2}if(k=='hit'){const e=B.en.find(e=>e.uid==tgt);if(e&&e.hp<e.max*.35)v++}if(k=='dante'&&B.dt.hp<B.dt.max*.5)v++;return v>=0};
E.ask=(B,u,k,tgt)=>{if(B.says<1||!B.dt||B.dt.dead||E.canReq(B,u,k,tgt)||!E.against(B,u,k,tgt))return null;B.says--;if(!E.dagree(B,u,k,tgt))return{a:0};const s=k=='take'?B.slots.find(s=>s.id===tgt):null;delete B.cmd[u.uid];E.mkReq(B,u,k,tgt);
 B.cmd[u.uid]=k=='hit'?{k,e:tgt,me:1}:s?s.t===B.dt?{k:'dante',me:1}:{k:'hit',e:s.u.uid,me:1}:{k:k=='dante'?'dante':'def',me:1};if(k=='ego'){const t=E.bestTgt(B,u,'ego').tgt;u.req.tgt=t;const e=E.tgtUnit(B,{kind:'ego',tgt:t});B.cmd[u.uid]={k:'hit',e:e?e.uid:B.en[0].uid,me:1}}
 E.plan(B,1);return{a:1}};
/* 규칙을 말해 준다: 이 뒤로 동료들도 규칙을 계산에 넣는다 */
E.tell=B=>{if(B.known||!B.g||B.says<1)return 0;B.says--;B.known=1;E.plan(B,1);return 1};
/* 턴이 열리면 동료가 먼저 계획을 세우고, 가끔 의견을 낸다 */
E.open=B=>{B.says=(B.cred||0)>=60?3:2;B.cmd={};for(const u of B.al)delete u.req;if(!B.known&&B.g&&B.turn>=3&&Hp_.has(B,'faust')&&!B.told){B.known=1;B.told='faust'}
 E.plan(B);const c=E.comp(B),me=E.meU(B);B.ask=null;B.adv=null;if(me&&canAct(me)&&!me.lock&&B.hint&&c.length){const u=pick(c);B.ask=u.uid;B.adv=E.advise(B,u,me)}};
/* 동료 한 사람의 추천. 저마다 눈이 달라서 틀릴 때가 있다: MISS는 잘못 볼 확률이고 신뢰와 규칙을 알수록 준다.
   잘못 볼 때는 자기 성격대로 고른다(큰 기술, 단테 앞, 강한 상대, 몸 사리기) */
E.MISS={faust:.12,outis:.18,meur:.18,ishmael:.22,yisang:.26,gregor:.26,honglu:.32,ryoshu:.34,rodya:.36,sinclair:.4,heath:.42,donqui:.45};
E.advise=(B,u,me)=>{const h=B.hint,ok={kind:h.kind,tgt:h.tgt},m=clamp((E.MISS[u.id]??.3)-(B.trust&&B.trust[u.id]||0)*.02-(B.known?.05:0),.05,.6);if(E.rng()>=m)return ok;
 const t=TEMPER[u.id]||{d:.6,g:.5,r:0,h:0,k:0},l=[{kind:'def',v:t.d*.7+E.rng()*.5}];for(const kind of['s0','s1']){const k=E.skOf(me,kind);for(const s of B.slots)if(alive(s.u))l.push({kind,tgt:s.id,v:.3+t.r*(k.b+k.p*k.c)/24+(s.t.dan?t.g*.4:0)+t.h*(s.sk.b+s.sk.p*s.sk.c)/24+t.k*(1-s.u.hp/s.u.max)+E.rng()*.6})}
 const w=l.filter(x=>x.kind!=ok.kind||x.kind!='def'&&x.tgt!==ok.tgt).sort((a,b)=>b.v-a.v)[0];return w?{kind:w.kind,tgt:w.tgt}:ok};
E.heedSet=B=>{const me=E.meU(B);if(me&&canAct(me)&&!me.lock&&B.adv)E.set(B,me,B.adv.kind,B.adv.tgt)};
/* 동료의 의견대로 움직였으면 둘 다 정신력이 오른다 */
E.heed=B=>{const me=E.meU(B),a=me&&B.act[me.uid],h=B.adv;if(!B.ask||!a||!h||a.kind!=h.kind||a.tgt!==h.tgt)return;const u=B.al.find(u=>u.uid==B.ask);if(u&&alive(u)){E.sp(u,3);E.sp(me,3);B.heeded=(B.heeded||0)+1}};
if(typeof module!='undefined')module.exports=GIM;
