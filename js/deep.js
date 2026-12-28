/* 둘째 겹: 강적의 규칙에 이야기가 같은 요구를 하나 더 얹는다. 원래 규칙(GIM)은 그대로 둔다.
   규칙을 모르고 싸우면 어떤 벌을 왜 받았는지 턴마다 보이고, 알고 싸우면 요구가 턴마다 달라져 고민이 바뀐다.
   n 이름, r 설명({p}는 다치는 체력), p 벌의 세기(test/deeptune.js 가 잰 값), st 턴이 열릴 때 고를 것, t 지금 배치 [할 일, 맞음], bad 어겼을 때, ok 지켰을 때 할 말.
   체력이 절반 아래로 내려가면 h 가 있는 것은 요구가 한 단계 달라진다. 상태(B.g.dz)에는 숫자만 담아 싸움 도중 저장해도 이어진다 */
const DEEP=(()=>{const{live,can,att,def,isDef,pairs,pct,heal,say}=Hp_,U=(B,s)=>B.al.find(u=>u.uid==s.u),nm=u=>u.id=='me'?'내':u.n,ig=u=>u.id=='me'?'내가':C_j(u.n,'이','가'),C_j=(n,a,b)=>C.josa(n,a,b);
 const by=(B,f)=>can(B).sort(f)[0],slow=(a,b)=>a.cs-b.cs,fast=(a,b)=>b.cs-a.cs,weakU=(a,b)=>a.hp/a.max-b.hp/b.max,strong=(a,b)=>b.hp/b.max-a.hp/a.max;
 const set=(B,s,u)=>{s.u=u?u.uid:0},cap=(B,n)=>Math.max(1,Math.min(n,can(B).length-1)),low=b=>b.hp<=b.max*.5;
 const one=(B,b,s,p)=>{const u=U(B,s);for(const x of live(B))pct(B,x,x===u?p:Math.max(1,Math.round(p*.3)))},all=(B,b,s,p)=>{for(const u of live(B))pct(B,u,Math.max(2,Math.round(p*.45)))};
 /* 정해진 사람이 수비한다 */
 const guard=(f,w)=>({st:(B,b,s)=>set(B,s,by(B,typeof f=='function'?f:f[low(b)?1:0])),t:(B,b,s)=>{const u=U(B,s);return!u||!canAct(u)?['이번 턴은 부르지 않는다',null]:[`${w} ${ig(u)} 수비하기`,isDef(B,u)]},bad:one});
 /* 정해진 사람을 다른 사람이 지킨다 */
 const cover=(f,w)=>({st:(B,b,s)=>set(B,s,can(B).length>1?live(B).sort(f)[0]:null),t:(B,b,s)=>{const u=U(B,s);return!u||!alive(u)||can(B).filter(x=>x!==u).length<1?['이번 턴은 노리지 않는다',null]:[`${w} ${nm(u)} 앞을 다른 사람이 수비로 막기`,def(B).some(x=>x!==u)]},bad:one});
 /* 수비하는 사람 수를 맞춘다 */
 const defs=(f,w)=>({st:(B,b,s)=>{s.m=can(B).length>1?cap(B,f(B.turn,low(b))):0},t:(B,b,s)=>s.m?[`${w}: 정확히 ${s.m}명 수비 · 지금 ${def(B).length}명`,def(B).length==s.m]:['이번 턴은 넘어간다',null],bad:all});
 /* 공격하는 사람 수가 지난 턴과 달라야 한다 */
 const vary=w=>({st:(B,b,s)=>{s.m=s.c==null||can(B).length<2?-1:s.c},t:(B,b,s)=>{const n=att(B).length;return s.m<0?['첫 턴은 몇 명이 공격해도 된다',null]:[`${w}: 공격 인원을 지난 턴(${s.m}명)과 다르게 · 지금 ${n}명`,n>0&&n!=s.m]},pl:(B,b,s)=>{s.c=att(B).length},bad:all});
 /* 공격하는 사람 수를 부른 대로 */
 const order=(f,w)=>({st:(B,b,s)=>{const n=can(B).length;s.m=n>1?Math.max(1,Math.min(n,f(B.turn,low(b),n))):0},t:(B,b,s)=>{const n=att(B).length;return s.m?[`${w}: 정확히 ${s.m}명 공격 · 지금 ${n}명`,n==s.m]:['이번 턴은 넘어간다',null]},bad:all});
 /* 합을 거는 사람 수를 줄인다 */
 const few=(f,w)=>({st:(B,b,s)=>{s.m=f(B.turn,low(b))},t:(B,b,s)=>{if(s.m<0)return['이번 턴은 몇 명이 합을 걸어도 된다',null];const n=Object.keys(E.pairs(B)).length;return[`${w}: 합을 거는 사람 ${s.m}명까지 · 지금 ${n}명`,n<=s.m]},bad:all});
 /* 셋째 턴마다 큰 것이 온다. 한 턴 앞서 알린다 */
 const wave=(m,w)=>({st:(B,b,s)=>{s.m=B.turn%3==0&&can(B).length>1?cap(B,m):B.turn%3==2?-1:0},t:(B,b,s)=>s.m>0?[`${w} ${s.m}명 이상 수비 · 지금 ${def(B).length}명`,def(B).length>=s.m]:[s.m<0?`다음 턴 ${w} 온다`:'아직은 조용하다',null],bad:(B,b,s,p)=>all(B,b,s,p*2)});
 /* 내가 직접 막아야 하는 턴에, 쓰러졌거나 흐트러졌거나 다른 행동에 묶여 있으면 요구하지 않는다 */
 const mine=m=>m&&canAct(m)&&(!m.lock||m.lock=='def'),skip='지금은 내가 수비할 수 없어서 이번 턴은 따지지 않는다';
 const R={
 kromer:{n:'이단 심문',r:'크로머가 이번 턴에 심문할 이단의 수를 부른다. 부른 수만큼만 <b>공격</b>해야 한다. 많으면 못이 쏟아지고, 모자라면 숨긴 사람을 찾으러 살덩이가 기어 온다. 어긋나면 모두 체력을 잃는다.',...order((t,l,n)=>l?[n-1,n-2,2][t%3]:[n-2,n-1][t%2],'심문'),ok:'크로머의 셈이 틀렸다'},
 guido:{n:'기도문',r:'귀도는 두 턴 동안 기도하고 셋째 턴에 거대한 못을 내리찍는다. 그 턴에 <b>두 명 이상 수비</b>하지 않으면 모두가 체력을 크게 잃는다.',...wave(2,'거대한 못이'),ok:'못을 받아 냈다'},
 dongbaek:{n:'폭죽 심지',r:'발밑에 폭죽 심지가 깔린다. 홀수 턴에는 <b>가장 빠른 사람</b>, 짝수 턴에는 <b>가장 느린 사람</b>이 수비하며 심지를 밟아야 한다. 아니면 그 사람이 체력 {p}%를 잃는다.',...guard((a,b)=>E.B&&E.B.turn%2?slow(a,b):fast(a,b),'심지를 밟을'),st:(B,b,s)=>set(B,s,by(B,B.turn%2?fast:slow)),ok:'심지가 꺼졌다'},
 dongrang:{n:'같은 상장',r:'동랑은 같은 성과를 두 번 인정하지 않는다. <b>공격하는 사람 수</b>가 지난 턴과 같으면 울타리가 튀어나와 모두 체력을 잃는다.',...vary('울타리'),ok:'동랑의 계산이 어긋났다'},
 ahab:{n:'선장의 명령',r:'에이해브가 배를 흔든다. 홀수 턴에는 <b>두 명</b>, 짝수 턴에는 <b>한 명</b>이 밧줄을 잡고 수비해야 한다. 수가 맞지 않으면 모두 갑판에 부딪힌다.',...defs(t=>t%2?2:1,'밧줄 잡기'),ok:'배가 바로 섰다'},
 erlking:{n:'사냥 나팔',r:'나팔이 울리면 유령들이 <b>두 번째로 느린 사람</b>에게 몰린다. 그 사람이 수비하지 않으면 체력 {p}%를 잃는다. 마왕의 체력이 절반 아래로 내려가면 가장 빠른 사람에게 몰린다.',...guard(slow,'유령에게 쫓기는'),st:(B,b,s)=>{const l=can(B).sort(slow);set(B,s,low(b)?l[l.length-1]:l[1]||l[0])},ok:'유령들이 비켜 갔다'},
 dulcinea:{n:'객석 질서',r:'굶은 관객이 무대로 올라오려 한다. 매 턴 <b>정확히 한 명</b>이 수비하며 막아서야 한다. 적의 체력이 절반 아래로 내려가면 두 명이 필요하다. 어긋나면 모두 체력을 잃는다.',...defs((t,l)=>l?2:1,'관객 막기'),ok:'관객이 자리로 돌아갔다'},
 quixote:{n:'가시 창의 끝',r:'창끝이 체력 비율이 가장 낮은 사람을 향한다. <b>다른 사람이 수비</b>하며 끼어들지 않으면 그 사람이 체력 {p}%를 잃는다.',...cover(weakU,'창끝이 향한'),ok:'창끝이 빗나갔다'},
 leiheng:{n:'위아래',r:'뇌횡이 체력 비율이 가장 높은 사람에게 뒤로 빠져 있으라고 한다. 그 사람이 <b>수비</b>하며 물러서면 콧방귀만 뀐다. 수비하지 않으면 체력 {p}%를 잃는다. 적의 체력이 절반 아래로 내려가면 가장 빠른 사람을 부른다.',...guard([strong,fast],'뒤로 빠질'),ok:'뇌횡이 콧방귀를 뀌었다'},
 callisto:{n:'구도',r:'칼리스토는 매 턴 관객에게 자리를 정해 준다. 부른 수만큼만 <b>공격</b>해야 한다. 어긋나면 액자가 무너져 모두 체력을 잃는다.',...order((t,l,n)=>[n-1,n-2,2][t%3],'구도'),ok:'구도가 맞아 칼리스토가 멈칫했다'},
 hermann:{n:'이번 가마의 수',r:'헤르만이 이번 가마에 넣을 재료의 수를 부른다. 부른 수만큼만 <b>공격</b>해야 한다. 많으면 끌려가고, 모자라면 찾으러 온다. 어긋나면 모두 체력을 잃는다.',...order((t,l,n)=>l?[2,n-1][t%2]:[n-1,2,n-2][t%3],'재료 수'),ok:'헤르만이 고를 재료가 남지 않았다'},
 origin:{n:'돌려받는 턴',first:1,r:'원본은 내가 쓴 것을 모아 두었다가 <b>셋째 턴마다</b> 한꺼번에 돌려준다. 그 턴에 <b>수비</b>하지 않으면 나는 체력 {p}%를 잃고, 막지 못한 것이 단테의 시계까지 긁는다. 원본의 체력이 절반 아래로 내려가면 두 턴마다 돌려준다. 한 턴 앞서 거울에 금이 간다.',st:(B,b,s)=>{const m=E.meU(B),n=low(b)?2:3,k=B.turn-(s.t0||0);s.u=m?m.uid:0;s.m=k>=n?1:k==n-1?-1:0},t:(B,b,s)=>{const m=E.meU(B);return s.m>0?mine(m)?['돌려받는 턴이다. 내가 수비하기',isDef(B,m)]:[skip,null]:[s.m<0?'거울에 금이 갔다. 다음 턴에 돌려준다':'원본이 내 기술을 외우고 있다',null]},pl:(B,b,s)=>{if(s.m>0)s.t0=B.turn},bad:(B,b,s,p)=>{one(B,b,s,p);if(B.dt)pct(B,B.dt,p)},ok:'돌려받은 것을 전부 막아 냈다'},
 taxman:{n:'독촉장',r:'노파가 매 턴 체력 비율이 가장 높은 사람 앞으로 독촉장을 쓴다. 그 사람이 <b>수비</b>하며 문을 잠그지 않으면 체력 {p}%를 빼앗긴다.',...guard(strong,'독촉장을 받은'),ok:'문이 잠겨 돌아갔다'},
 rose:{n:'교대 근무',r:'두 해결사가 번갈아 몰아친다. 홀수 턴에는 <b>두 명</b>, 짝수 턴에는 <b>한 명</b>이 수비해야 톱니를 멈출 수 있다. 수가 맞지 않으면 모두 체력을 잃는다.',...defs(t=>t%2?2:1,'톱니 막기'),ok:'톱니가 헛돌았다'},
 barber:{n:'다음 손님',r:'이발사가 체력 비율이 가장 낮은 사람을 의자로 부른다. 그 사람이 <b>수비</b>하며 앉아 있으면 머리만 다듬는다. 수비하지 않으면 가위에 베여 체력 {p}%를 잃는다.',...guard(weakU,'의자에 앉을'),ok:'이발사가 앞머리를 다듬고 물러났다'},
 rufo:{n:'빈 액자',r:'루포는 화면이 꽉 찬 것을 좋아한다. <b>두 명</b>이 수비하며 여백을 남겨야 한다. 여백이 모자라거나 남으면 물감이 튀어 모두 체력을 잃는다.',...defs(()=>2,'여백 남기기'),ok:'루포가 붓을 멈췄다'},
 cassetti:{n:'어머니의 식탁',r:'카세티가 가장 느린 승객을 식탁에 앉히려 한다. <b>다른 사람이 수비</b>하며 막지 않으면 그 사람이 체력 {p}%를 잃는다.',...cover(slow,'식탁으로 끌려가는'),ok:'식탁이 비었다'},
 santata:{n:'폭약 상자',r:'셋째 턴마다 큰 상자가 굴러온다. <b>두 명 이상 수비</b>해 막지 않으면 모두가 체력을 크게 잃는다.',...wave(2,'폭약 상자가'),ok:'상자를 도로 굴려 보냈다'},
 matthias:{n:'나눠 갚기',r:'마티아스는 한 사람이 전부 갚는 것을 인정하지 않는다. <b>정확히 두 명</b>이 수비해야 셈이 맞는다. 적의 체력이 절반 아래로 내려가면 한 명이다. 어긋나면 모두 체력을 잃는다.',...defs((t,l)=>l?1:2,'빚 나누기'),ok:'셈이 맞았다'},
 yoru:{n:'숨바꼭질',r:'소지 아비가 하나, 둘, 하고 센다. 센 수만큼 <b>수비</b>하며 숨어야 한다. 홀수 턴에는 한 명, 짝수 턴에는 두 명이다. 어긋나면 실이 모두를 당긴다.',...defs(t=>t%2?1:2,'숨기'),ok:'찾지 못한 채 다 셌다'},
 silence:{n:'넘어가는 책장',first:1,r:'롤랑은 혼자 읽는 손님에게만 책장을 넘긴다. <b>셋째 턴마다</b> 책장이 통째로 넘어온다. 그 턴에 내가 <b>수비</b>하며 받치지 않으면 나는 체력 {p}%를 잃고, 단테의 시계도 긁힌다. 적의 체력이 절반 아래로 내려가면 두 턴마다 넘어온다. 한 턴 앞서 책장이 흔들린다. 책장이 넘어오는 턴에는 자세의 약점을 공격하지 않아도 된다.',st:(B,b,s)=>{const m=E.meU(B),n=low(b)?2:3,k=B.turn-(s.t0||0);s.u=m?m.uid:0;s.m=k>=n?1:k==n-1?-1:0},t:(B,b,s)=>{const m=E.meU(B);return s.m>0?mine(m)?['책장이 넘어온다. 내가 수비하기',isDef(B,m)]:[skip,null]:[s.m<0?'책장이 흔들린다. 다음 턴에 넘어온다':'롤랑이 책장을 짚고 있다',null]},pl:(B,b,s)=>{if(s.m>0)s.t0=B.turn},bad:(B,b,s,p)=>{one(B,b,s,p);if(B.dt)pct(B,B.dt,p)},ok:'책장을 등으로 받쳐 냈다'},
 im:{n:'진중의 법',r:'임경업은 매 턴 진을 부른다. 부른 수만큼만 <b>공격</b>해야 한다. 어긋나면 대환도가 줄을 가로지른다.',...order((t,l,n)=>t%2?n-1:2,'진'),ok:'임경업이 칼끝을 내렸다'},
 buffet:{n:'한 접시씩',r:'뷔페는 차례로 차려 주기를 바란다. 부른 수만큼 <b>공격</b>하면 얌전히 기다린다. 어긋나면 식탁이 모두를 문다.',...order((t,l,n)=>[2,n-1,n-2][t%3],'접시'),ok:'뷔페가 접시를 비우고 기다렸다'},
 docent:{n:'같은 관람평',r:'세라핀은 지난번과 같은 감상을 못 견딘다. <b>공격하는 사람 수</b>가 지난 턴과 같으면 물감이 튀어 모두 체력을 잃는다.',...vary('새 감상'),ok:'세라핀이 고개를 갸웃했다'},
 midbro:{n:'형님의 주먹',r:'셋째 턴마다 큰 아우가 장부를 덮고 달려든다. <b>한 명 이상 수비</b>하지 않으면 모두 체력을 잃는다.',...wave(1,'큰 주먹이'),ok:'주먹을 받아 냈다'},
 hindley:{n:'판돈',r:'힌들리는 체력 비율이 가장 높은 사람을 판돈으로 건다. 그 사람이 <b>수비</b>하며 버티면 판이 깨진다. 아니면 체력 {p}%를 잃는다.',...guard(strong,'판돈이 된'),ok:'판돈이 돌아왔다'},
 priest:{n:'한 번뿐인 고해',r:'같은 사람이 두 턴 이어 고해할 수 없다. <b>지난 턴에 수비하지 않은 사람</b>만 이번 턴에 수비해야 한다. 어긋나면 모두 체력을 잃는다.',st:(B,b,s)=>{s.l=s.c||[]},t:(B,b,s)=>{const d=def(B);return['지난 턴에 수비하지 않은 사람이 수비하기',d.length>0&&d.every(u=>!(s.l||[]).includes(u.uid))]},pl:(B,b,s)=>{s.c=def(B).map(u=>u.uid)},bad:all,ok:'고해가 받아들여졌다'},
 kimsat:{n:'등 뒤의 자리',r:'김삿갓의 칼은 뒤처진 등을 찾는다. <b>가장 느린 사람</b>이 수비하며 등을 붙이지 않으면 체력 {p}%를 잃는다.',...guard(slow,'등을 노려진'),ok:'베일 등이 없었다'},
 valen:{n:'부상병 앞자리',r:'발렌치나는 아직 참호에 있다. 총구가 체력 비율이 가장 낮은 사람을 먼저 겨눈다. <b>다른 사람이 수비</b>하며 그 앞에 서지 않으면 그 사람이 체력 {p}%를 잃는다.',...cover(weakU,'총구가 향한'),ok:'발렌치나가 방아쇠에서 손가락을 뗐다'},
 brandm:{n:'오늘의 마네킹',r:'매니저가 매 턴 <b>가장 느린 사람</b>을 마네킹으로 세운다. 그 사람이 <b>수비</b>하며 가만히 서 있지 않으면 못에 체력 {p}%를 잃는다. 적의 체력이 절반 아래로 내려가면 가장 빠른 사람을 세운다.',...guard([slow,fast],'마네킹이 된'),ok:'매장이 조용해졌다'},
 warden:{n:'점호',r:'간수가 매 턴 가장 빠른 사람의 번호를 부른다. 그 사람이 <b>수비</b>하며 제자리에 서 있지 않으면 탈주로 보고 체력 {p}%를 잃게 한다.',...guard(fast,'점호에 불린'),ok:'인원 이상 없음'},
 hohen:{n:'재현 실험',r:'호엔하임이 이번 실험의 인원을 부른다. 부른 수만큼만 <b>공격</b>하면 결과가 나오지 않아 멈칫한다. 어긋나면 감전되어 모두 체력을 잃는다.',...order((t,l,n)=>[2,n-1,n-2][t%3],'실험 인원'),ok:'오차가 커졌다'},
 gubo:{n:'벤치의 동행',r:'구보는 산책에 말동무를 하나 고른다. <b>가장 느린 사람</b>이 수비하며 벤치에 앉지 않으면 체력 {p}%를 잃는다.',...guard(slow,'벤치에 앉을'),ok:'구보가 한 줄을 적고 지나갔다'},
 crab:{n:'집게',r:'킹크랲게가 가장 느린 사람을 집는다. <b>다른 사람이 수비</b>하며 떼어 내지 않으면 그 사람이 체력 {p}%를 잃는다.',...cover(slow,'집게에 잡힌'),ok:'집게가 풀렸다'},
 chicken:{n:'주문이요',r:'사장이 매 턴 <b>가장 빠른 사람</b>에게 접시를 떠안긴다. 그 사람이 <b>수비</b>하며 접시를 들고 있지 않으면 뜨거운 기름에 체력 {p}%를 잃는다.',...guard(fast,'접시를 받은'),ok:'주문이 맞았다'},
 censor:{n:'움직이지 마세요',r:'기록부 직원이 가장 빠른 사람에게 초점을 맞춘다. 그 사람이 <b>수비</b>하며 멈춰 있지 않으면 사진에 잘려 체력 {p}%를 잃는다.',...guard(fast,'초점이 맞은'),ok:'사진이 흔들리지 않았다'},
 couture:{n:'치수 재기',r:'잔느는 옷이 맞을 사람을 하나 고른다. <b>체력 비율이 가장 낮은 사람</b> 앞을 <b>다른 사람이 수비</b>로 막지 않으면 바늘에 체력 {p}%를 잃는다.',...cover(weakU,'바늘이 향한'),ok:'바늘이 빈 천을 찔렀다'},
 cleaner:null};
 delete R.cleaner;for(const k in R)R[k].p=12;return R})();
/* 강적마다 잰 벌의 세기. test/deeptune.js 가 고친다. [벌, 체력 배수, 위력] 뒤의 둘은 규칙을 아는 쪽이 너무 힘들 때만 쓴다 */
const DEEPV={
 'd02.gubo':[36,1,0],/* Lv7 알고 98% 8.4턴, 모르고 75% 8.2턴 */
 'casino.taxman':[26,1,0],/* Lv9 알고 100% 8.6턴, 모르고 57% 10.7턴 */
 'chicken.chicken':[50,1,0],/* Lv10 알고 100% 6.3턴, 모르고 76% 8.3턴 */
 'umida.crab':[45,1,0],/* Lv11 알고 100% 6.8턴, 모르고 79% 9.4턴 */
 'kcorp.dongbaek':[50,1.15,0],/* Lv13 알고 96% 6.9턴, 모르고 73% 7.4턴 */
 'lake.ahab':[34,1,0],/* Lv14 알고 100% 8.9턴, 모르고 69% 10.9턴 */
 'heights.hindley':[30,1,0],/* Lv15 알고 100% 6.2턴, 모르고 74% 9.3턴 */
 'mancha.dulcinea':[24,0.94,0],/* Lv15 알고 92% 10.6턴, 모르고 60% 10.4턴 */
 'tower.kimsat':[15,1,0],/* Lv16 알고 100% 7.1턴, 모르고 85% 8.6턴 */
 'mancha.priest':[33,1,0],/* Lv16 알고 100% 6.2턴, 모르고 79% 9.4턴 */
 'ring.docent':[26,1,0],/* Lv16 알고 98% 8.0턴, 모르고 80% 9.0턴 */
 'hong.leiheng':[24,1,0],/* Lv18 알고 90% 7.9턴, 모르고 48% 8.8턴 */
 'spider.matthias':[22,1,0],/* Lv19 알고 100% 8.3턴, 모르고 72% 11.0턴 */
 'library.silence':[50,1.45,0],/* 추천이 수비 턴을 알아보게 된 뒤 다시 잼 */
 'sisyphe.brandm':[50,1.15,1],/* Lv20 알고 96% 7.3턴, 모르고 55% 9.5턴 */
 'sisyphe.warden':[40,0.95,0],/* Lv20 알고 83% 12.9턴, 모르고 40% 13.1턴 */
 'photo.censor':[26,1,0],/* Lv21 알고 99% 8.5턴, 모르고 73% 11.9턴 */
 'photo.im':[14,1,0],/* Lv21 알고 99% 14.5턴, 모르고 75% 17.0턴 */
 'fin.hermann':[32,1.08,0],/* Lv21 알고 96% 10.1턴, 모르고 55% 11.3턴 */
 'yuro.midbro':[45,1.1,0],/* Lv7 알고 100% 7.9턴, 모르고 75% 12.4턴 */
 'calw.guido':[50,1.2,1],/* Lv10 알고 99% 9.9턴, 모르고 60% 13.5턴 */
 'calw.kromer':[50,1.45,2],/* Lv11 알고 92% 13.5턴, 모르고 74% 14.2턴 */
 'kcorp.rose':[35,1,0],/* Lv12 알고 100% 9.2턴, 모르고 74% 12.6턴 */
 'kcorp.dongrang':[48,1,0],/* Lv13 알고 98% 8.0턴, 모르고 81% 10.2턴 */
 'miracle.santata':[44,1,0],/* Lv14 알고 100% 6.3턴, 모르고 84% 9.0턴 */
 'heights.erlking':[27,1.05,0],/* Lv15 알고 93% 9.4턴, 모르고 47% 10.8턴 */
 'warpx.cassetti':[42,1,0],/* Lv15 알고 99% 8.2턴, 모르고 76% 9.3턴 */
 'checkup.hohen':[35,1,0],/* Lv16 알고 100% 6.4턴, 모르고 84% 9.5턴 */
 'mancha.barber':[29,1,0],/* Lv16 알고 100% 7.4턴, 모르고 72% 9.6턴 */
 'mancha.quixote':[24,1,0],/* Lv17 알고 100% 7.1턴, 모르고 78% 8.5턴 */
 'hermann.gubo':[20,1,0],/* Lv18 알고 100% 9.3턴, 모르고 59% 10.8턴 */
 'spider.callisto':[30,1.15,2],/* Lv19 알고 98% 10.0턴, 모르고 65% 12.0턴 */
 'spider.valen':[46,1,0],/* Lv19 알고 100% 5.5턴, 모르고 41% 8.8턴 */
 'spider.yoru':[45,1.2,1],/* Lv20 알고 100% 8.3턴, 모르고 77% 12.0턴 */
 'sisyphe.buffet':[24,0.73,0],/* Lv20 알고 98% 6.9턴, 모르고 62% 9.0턴 */
 'sisyphe.couture':[30,1,0],/* Lv21 알고 99% 8.5턴, 모르고 66% 11.1턴 */
 'skein.rufo':[27,1,0],/* Lv21 알고 100% 9.1턴, 모르고 76% 12.0턴 */
 'fin.origin':[80,1.55,-3],/* Lv21 알고 86% 7.1턴, 모르고 44% 5.6턴 */
};
E.dp=B=>{const g=B&&B.g;return g&&!B.nodeep&&g.u&&alive(g.u)?DEEP[g.k]:null};
E.dpP=B=>{const k=B.dk||B.g.k,v=DEEPV[k]||DEEPV[B.g.k];return Math.max(1,Math.round((v?v[0]:DEEP[B.g.k].p)*([.15,1,1.1][B.dd??1])))};
E.dpText=B=>{const x=E.dp(B);return x?`<b>${x.n}</b> ${x.r.replace('{p}',E.dpP(B))}${/{p}/.test(x.r)&&!x.first?' 곁에 있던 사람들도 체력을 조금 잃는다.':''}${x.first?'':' 두 규칙을 함께 지킬 길이 없는 턴에는 따지지 않는다.'}`:''};
E.dpNow=B=>{const x=E.dp(B);if(!x||!B.al.some(u=>alive(u)&&!u.dan))return null;const s=B.g.dz=B.g.dz||{},t=s.off?[`${x.n}: 이번 턴은 따지지 않는다`,null]:x.t(B,B.g.u,s);return{n:x.n,x:t[0],ok:t[1]}};
/* 두 규칙을 함께 지킬 배치가 있는가. 턴이 열릴 때 한 번 찾아보고, 없으면 그 턴에는 둘째 겹을 따지지 않는다(s.off).
   난수는 따로 굴려 싸움의 난수를 건드리지 않는다. 찾는 동안 바꾼 배치는 되돌린다 */
E.dpFree=(B,x,b,s,gm)=>{const L=Hp_.can(B).filter(u=>!u.lock);if(!L.length)return 1;const act=B.act,ord=B.ord;let z=(B.turn*7919+B.al.length*31+Math.round(b.hp))%233280;const rnd=n=>{z=(z*9301+49297)%233280;return Math.floor(z/233280*n)},en=B.en.filter(alive);let base=0,both=0,deep=0;
 for(let t=0;t<140&&!both;t++){B.act={...act};for(const u of L){const k=['s0','s1','def'][rnd(3)];E.set(B,u,k,k=='def'?undefined:B.slots.length&&rnd(4)?B.slots[rnd(B.slots.length)].id:'u'+en[rnd(en.length)].uid)}
  const g=gm(B,'now'),q=!g||g.ok!==false,d=x.t(B,b,s)[1]!==false;if(q)base=1;if(d)deep=1;if(q&&d)both=1}
 B.act=act;B.ord=ord;s.nb=!base;return both||!base&&deep};
/* 혼자 막는 규칙은 벌이 커서, 어기면 나와 단테가 잃을 체력만큼 동료의 추천에서 점수를 깎는다. 이것이 없으면 수비할 턴에 공격을 권한다 */
E.dpCost=B=>{const p=E.dpP(B)/100,m=E.meU(B);return((m?Math.min(m.hp,m.max*p):0)+(B.dt&&!B.dt.dead?Math.min(B.dt.hp,B.dt.max*p)*1.8:0))*1.2};
{const gm=E.gm;E.gm=(B,f,...a)=>{const r=gm(B,f,...a),x=E.dp(B);if(!x||!B.al.some(u=>alive(u)&&!u.dan))return r;const b=B.g.u,s=B.g.dz=B.g.dz||{};
 if(f=='start'){s.o=0;s.off=0;s.nb=0;x.st(B,b,s);if(B.slots&&!E.dpFree(B,x,b,s,gm)){if(x.first)s.nb=1;else s.off=1}}
 else if(f=='now'&&r){const ok=s.off?null:x.t(B,b,s)[1];return{...r,ok:r.ok===false&&!s.nb||ok===false?false:r.ok===true||ok===true?true:s.nb?null:r.ok,v:(typeof r.v=='number'?r.v:0)+((ok===true?90:0)-(ok===false&&x.first?E.dpCost(B):0))/(E.W[B.g.k]??90)}}
 else if(f=='plan'){const ok=s.off?null:x.t(B,b,s)[1];s.o=ok===true?1:ok===false?-1:0;if(x.pl)x.pl(B,b,s)}
 else if(f=='end'&&!B.over){if(s.o>0){Hp_.frag(B,b,1);Hp_.say(B,`${x.ok}. 다음 턴 취약 1`)}else if(s.o<0){Hp_.say(B,`${x.n}: 지키지 못했다`,1);x.bad(B,b,s,E.dpP(B))}s.o=0}
 return r}}
if(typeof module!='undefined')module.exports=DEEP;
