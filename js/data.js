/* 게임 데이터: 죄악, 상태이상, 소속, 수감자, 적, 거울 파편 */
const SIN={wrath:['분노','#d23a35'],lust:['색욕','#ec7a34'],sloth:['나태','#e6bd3c'],glut:['탐식','#86b53f'],gloom:['우울','#4aa3c9'],pride:['오만','#4a6fe0'],envy:['질투','#a457cf']};
const TYPE={slash:'참격',pierce:'관통',blunt:'타격'};
const STN_={burn:['화상','턴이 끝날 때 위력만큼 피해를 입는다. 그때마다 횟수가 1 줄고, 0이 되면 사라진다'],bleed:['출혈','공격하려고 코인을 던질 때마다 위력만큼 피해를 입는다. 그때마다 횟수가 1 준다'],tremor:['진동','쌓여 있는 것만으로는 피해가 없다. 진동을 폭발시키는 기술에 맞으면, 위력만큼 더 높은 체력에서도 흐트러진다'],rupture:['파열','공격에 맞을 때마다 위력만큼 피해를 더 입는다. 그때마다 횟수가 1 준다'],sink:['침잠','공격에 맞을 때마다 위력만큼 정신력이 준다. 정신력이 바닥이거나 정신력이 없는 적은 대신 체력이 준다'],poise:['호흡','위력 1마다 치명타가 날 확률이 5% 오른다. 치명타가 나면 횟수가 1 준다'],charge:['충전','충전을 쓰는 기술이 횟수를 소모하고 더 강해진다. 턴이 끝날 때마다 횟수가 1 준다']};
if(typeof window!='undefined')window.STN=STN_;
const BF={pow:['위력 증가','기술 위력 +1 (수치당)'],haste:['신속','속도 +1 (수치당)'],bind:['속박','속도 -1 (수치당)'],prot:['보호','받는 피해 -10% (수치당)'],frag:['취약','받는 피해 +10% (수치당)'],para:['마비','코인 위력 -1 (수치당)']};
/* 기술: 이름, 죄악, 유형, 기본 위력, 코인 수, 코인 위력, 효과... */
const S=(n,sin,t,b,c,p,...fx)=>({n,sin,t,b,c,p,fx});
const D=(n,k,b,p)=>({n,k,b,p});
const EGO=(n,sin,t,b,c,p,cost,sp,w,...fx)=>({n,sin,t,b,c,p,cost,sp,w,fx,ego:1});
const P=(n,m,on,cond)=>({n,m:m||{},on:on||[],cond});

/* ---- 소속(거울 세계) ---- */
const FACTION={
 /* 누구나 여기서 시작한다. 다른 소속은 진행하며 투영으로 연다 */
 lcb:{n:'림버스 컴퍼니',kw:'sink',d:'붉은 버스를 타고 황금가지를 찾는 회사. 나는 이곳의 열네 번째 수감자다. 내가 아는 앞일을 말해 적의 마음을 흔든다.',hp:0,p:P('열네 번째 좌석',{clash:1},['battle:@sp:6'])},
 kurokumo:{x:1,n:'흑운회',kw:'bleed',d:'구름무늬 옷을 입는 뒷골목 조직. 적을 베어 피를 흘리게 한 뒤 몰아붙인다.',hp:0,p:P('검은 구름의 규율',{dmg:.15},['win:bleed:2:1'],'t:bleed')},
 blade:{x:1,n:'검계',kw:'poise',d:'떠돌아다니는 검객들의 모임. 숨을 고르고 한 번에 정확히 벤다.',hp:-8,p:P('숨 고르기',{crit:.25},['turn:@poise:2:2'])},
 liu:{x:1,n:'리우 협회',kw:'burn',d:'전쟁을 맡는 해결사 협회. 주먹에 불을 둘러 적을 태운다.',hp:4,p:P('불씨 옮기기',{},['win:burn:2:2','kill:@!pow:1'])},
 seven:{x:1,n:'세븐 협회',kw:'rupture',d:'정보를 모으는 해결사 협회. 상대의 약점을 미리 조사하고 그곳을 찌른다.',hp:0,p:P('약점 기록',{clash:1},['first:rupture:2:1'],'t:rupture')},
 warp:{x:1,n:'W사 정리 요원',kw:'charge',d:'워프 열차를 치우는 W사의 직원. 전기를 모아 공간을 자르는 칼을 쓴다. 열차에서 본 일은 밖에서 말하지 않는다.',hp:-2,p:P('차원 가속',{},['turn:@charge:0:3'])},
 dieci:{x:1,n:'디에치 협회',kw:'sink',d:'지식을 모으는 해결사 협회. 책에서 배운 지식으로 싸운다.',hp:8,p:P('밑줄 친 문장',{taken:-.08},['win:sink:2:2'])},
 tcorp:{x:1,n:'T사 징수직',kw:'tremor',d:'시간을 세금으로 걷는 T사의 직원. 적의 시간을 빼앗아 느리게 만든다.',hp:6,p:P('시간 추징',{},['first:tremor:3:1','win:burst'])},
 zwei:{x:1,n:'츠바이 협회',kw:'shield',d:'사람을 지키는 해결사 협회. 의뢰인 앞에 서서 공격을 대신 막는다.',hp:18,p:P('의뢰인 보호',{taken:-.08},['turn:@shield:6','win:*shield:4'])},
 middle:{x:1,n:'중지',kw:'bleed',d:'의리를 중요하게 여기는 손가락 조직. 당한 일을 장부에 적어 두고 반드시 갚는다.',hp:4,p:P('원한 장부',{dmg:.05},['hurt:bleed:1:1'])},
 ncorp:{x:1,n:'N사',kw:'bleed',d:'기계 몸을 나쁘게 여기는 N사의 심문관. 옳지 않다고 믿는 사람에게 못을 박는다.',hp:2,p:P('정화의 확신',{dmg:.08},['win:@sp:4','kill:@sp:6'])},
 thumb:{x:1,n:'엄지',kw:'poise',d:'예의와 계급을 목숨처럼 여기는 손가락 조직. 총을 쓰고, 윗사람의 명령을 꼭 따른다.',hp:6,p:P('상급자의 명령',{clash:1},['kill:@poise:3:2'])},
 index:{x:1,n:'검지',kw:'sink',d:'지령이 적힌 쪽지를 따르는 손가락 조직. 까닭을 묻지 않고 적힌 대로 한다.',hp:0,p:P('지령 수행',{dmg:.1},['first:sink:2:1'])},
 ring:{x:1,n:'약지',kw:'rupture',d:'예술을 하는 손가락 조직. 사람의 피와 몸을 그림의 재료로 쓴다.',hp:-2,p:P('점묘 연습',{dmg:.08},['win:rupture:2:1'])},
 rabbit:{x:1,n:'R사 제 4무리 토끼팀',kw:'charge',d:'R사가 만든 빠른 병사들. 먼저 달려들어 싸움을 빨리 끝낸다.',hp:-2,p:P('속전속결',{spd:1},['turn:@charge:0:2'])},
 pequod:{x:1,n:'피쿼드호',kw:'burn',d:'흰 고래를 쫓는 배. 선원들은 작살과 뜨거운 고래기름을 들고 싸운다.',hp:6,p:P('고래기름',{},['win:burn:2:1','turn:@shield:4'])},
 rose:{x:1,n:'장미스패너 공방',kw:'tremor',d:'톱날 무기를 만드는 공방. 톱날을 돌릴수록 뜨거워져서 더 세진다.',hp:4,p:P('과열된 톱날',{dmg:.05},['first:tremor:2:1','win:burst'])}
};
/* 투영용 소속 정보: 열리는 길(하나만 맞아도 열린다. m 길에서 만남, a 사건, r 접대, k 적), 직급, 제복(옷, 옷 색, 고유색), 어울리는 무기와 죄악 */
const MIRROR={
 kurokumo:{q:['a:tower','r:kurocloud','k:kuro'],r:['와카슈'],u:['haori','#25232e','#d23a35'],w:'sword',s:['wrath','lust','pride']},
 blade:{q:['a:tower','r:swordgang','k:blade'],r:['칼잡이'],u:['haori','#e2dacb','#4aa3c9'],w:'sword',s:['pride','sloth','gloom']},
 liu:{q:['m:liu','r:liu'],r:['6과 해결사'],u:['open','#5a1c22','#ec7a34'],w:'fist',s:['wrath','envy','lust']},
 seven:{q:['m:seven','r:seven'],r:['6과 해결사'],u:['coat','#4a4d3c','#86b53f'],w:'sword',s:['glut','gloom','envy']},
 warp:{q:['m:warp','a:warpx','a:station','r:warpcrew'],r:['2등급 정리 요원'],u:['collar','#33475c','#4aa3c9'],w:'dagger',s:['gloom','envy','glut']},
 dieci:{q:['m:dieci','a:library'],r:['6과 해결사'],u:['cape','#33475c','#e8bd55'],w:'fist',s:['sloth','gloom','lust']},
 tcorp:{q:['m:tcorp','a:timetax'],r:['2등급 징수직 직원'],u:['coat','#6a6256','#e8bd55'],w:'hammer',s:['sloth','wrath','pride']},
 zwei:{q:['m:zwei','r:zwei'],r:['6과 해결사'],u:['army','#33475c','#ece6dc'],w:'great',s:['gloom','sloth','pride']},
 middle:{q:['k:midbro','k:punk','a:yuro'],r:['작은 아우'],u:['open','#2b2a33','#a457cf'],w:'fist',s:['envy','wrath','pride']},
 ncorp:{q:['k:inq','a:calw','a:photo'],r:['작은 망치'],u:['army','#e2dacb','#d23a35'],w:'hammer',s:['wrath','lust','pride']},
 thumb:{q:['k:thumb','r:thumbs','a:hong'],r:['솔다토'],u:['fur','#5a1c22','#e8bd55'],w:'spear',s:['pride','wrath','lust']},
 index:{q:['m:index','r:index','k:rien'],r:['수행자'],u:['cape','#e2dacb','#4aa3c9'],w:'great',s:['gloom','pride','sloth']},
 ring:{q:['k:painter','a:ring','a:skein'],r:['점묘파 스튜던트'],u:['worn','#6a6256','#ec7a34'],w:'spear',s:['lust','envy','glut']},
 rabbit:{q:['m:rabbit','r:rcorp'],r:['팀원'],u:['collar','#2b2a33','#ec7a34'],w:'dagger',s:['wrath','glut','envy']},
 pequod:{q:['a:umida','a:lake','k:ahab'],r:['선원'],u:['scarf','#5a1c22','#ec7a34'],w:'spear',s:['wrath','envy','gloom']},
 rose:{q:['k:rose','a:kcorp'],r:['해결사'],u:['brace','#33475c','#e8bd55'],w:'great',s:['envy','sloth','wrath']}
};
const WEAPON={sword:['도검','slash'],great:['대검','slash'],scythe:['낫','slash'],spear:['창','pierce'],dagger:['단검','pierce'],lance:['기창','pierce'],hammer:['전투망치','blunt'],fist:['건틀릿','blunt'],staff:['장봉','blunt']};

/* 인격 조립 규칙 */
const BUILD={budget:[13,18,24],coin:[0,0,2,5,9,14],maxB:10,maxP:15,maxC:5,stat:12};
const kwFx=(kw,mode)=>{const self=kw=='poise'||kw=='charge';
 if(kw=='shield')return{hit:'hit:@shield:3',c1:'c1:@shield:8',iff:'if:@shield:1:3'}[mode];
 if(kw=='charge')return{hit:'hit:@charge:0:1',c1:'use:@charge:0:3',iff:'if:@charge:4:4'}[mode];
 if(self)return{hit:'hit:@poise:1:1',c1:'use:@poise:3:2',iff:'if:@poise:5:3'}[mode];
 return{hit:`hit:${kw}:1:1`,c1:`c1:${kw}:3:2`,iff:`if:${kw}:5:3`}[mode]};
const EFFECT={
 none:{n:'없음',c:()=>0,f:()=>[]},
 hit:{n:'키워드 연타',c:n=>n,f:k=>[kwFx(k,'hit')]},
 c1:{n:'키워드 집중',c:()=>3,f:k=>[kwFx(k,'c1')]},
 iff:{n:'키워드 추격',c:()=>2,f:k=>[kwFx(k,'iff')]},
 clash:{n:'합 강화',c:()=>3,f:()=>['if:clash:0:2']},
 calm:{n:'평정',c:()=>2,f:()=>['win:@sp:6']},
 drain:{n:'갈취',c:()=>2,f:()=>['kill:@heal:14']},
 bind:{n:'발 묶기',c:()=>2,f:()=>['last:bind:2']},
 frag:{n:'틈 만들기',c:()=>3,f:()=>['last:frag:2']},
 wide:{n:'휩쓸기',c:()=>5,f:()=>[],w:1,s3:1}
};

/* ---- 수감자 12인 ---- */
/* 이름, 죄악, 공격 유형, 코인 수, 속도와 내성의 높낮이, E.G.O 자원은 원작 한국어 자료를 따른다. 위력과 효과의 크기는 이 게임에 맞춘 것이다 */
const SINNER={
 yisang:{n:'이상',no:1,hp:100,spd:[4,8],res:[1.25,.75,1],weak:'wrath',strong:'gloom',kw:'침잠',
  sk:[S('쳐내기','gloom','slash',5,1,8,'c1:sink:2:1'),S('밀어 찌르기','envy','pierce',5,2,5,'last:sink:2:2'),S('연격','sloth','slash',6,3,4,'hit:sink:1:1','last:frag:1')],
  def:D('가드','guard',10,8),ego:EGO('오감도','sloth','pierce',19,1,10,{wrath:1,sloth:3},10,1,'hit:para:2','hit:bind:2','use:*haste:2'),p:P('정보전달',{},['turn:lead:1'])},
 faust:{n:'파우스트',no:2,hp:104,spd:[2,5],res:[1.25,.75,1],weak:'lust',strong:'pride',kw:'보조',
  sk:[S('내려베기','pride','blunt',5,1,8,'last:para:1'),S('올려베기','sloth','blunt',5,2,5,'last:frag:1'),S('후벼찌르기','glut','pierce',8,2,6,'hit:para:1')],
  def:D('회피','evade',4,9),ego:EGO('표상 방출기','pride','blunt',19,1,6,{glut:2,pride:4},20,2,'use:*sp:10'),p:P('분석',{dmg:.12},[],'debuff')},
 donqui:{n:'돈키호테',no:3,hp:98,spd:[3,7],res:[1,.75,1.25],weak:'gloom',strong:'lust',kw:'출혈',
  sk:[S('찌르기','lust','pierce',5,1,8,'win:@haste:2'),S('모아 찌르기','envy','pierce',5,1,13,'win:@pow:1','last:bleed:2:1'),S('정의를 위해!','glut','pierce',7,3,4,'if:@fast:0:3','hit:bleed:2:1')],
  def:D('회피','evade',4,9),ego:EGO('라 샹그레 데 산쵸','lust','pierce',16,1,15,{lust:2,pride:2},10,1,'hit:bleed:6:3','last:@heal:15'),p:P('정의의 응징',{dmg:.15},['win:@sp:3'])},
 ryoshu:{n:'료슈',no:4,hp:96,spd:[3,6],res:[.75,1,1.25],weak:'sloth',strong:'lust',kw:'호흡',
  sk:[S('칠하기','glut','slash',5,1,8,'last:@poise:3:2'),S('흩뿌리기','lust','slash',6,2,5,'win:@poise:3:2'),S('그려내기','pride','slash',7,3,4,'last:@poise:3:2','if:@poise:5:2')],
  def:D('회피','evade',4,9),ego:EGO('삼라염상','lust','slash',20,1,12,{wrath:2,lust:2},10,1,'hit:burn:5:3','hit:frag:1'),p:P('무차별적 예술',{dmg:.3,taken:.15},[])},
 meur:{n:'뫼르소',no:5,hp:122,spd:[2,4],res:[1,1.25,.75],weak:'lust',strong:'sloth',kw:'진동',
  sk:[S('원, 투','sloth','blunt',5,2,4,'hit:tremor:1:1'),S('주먹꽂기','pride','blunt',7,1,11,'use:@prot:1','last:burst'),S('연격','gloom','blunt',5,4,3,'use:@prot:2','hit:tremor:1:1')],
  def:D('가드','guard',12,8),ego:EGO('타인의 사슬','pride','blunt',20,1,8,{sloth:1,gloom:1,envy:2},10,1,'hit:bind:4','hit:para:3','use:@prot:2'),p:P('각오',{taken:-.2},[],'hp<50')},
 honglu:{n:'홍루',no:6,hp:106,spd:[3,6],res:[1.25,1,.75],weak:'envy',strong:'pride',kw:'파열',
  sk:[S('내려베기','pride','blunt',5,1,8,'c1:sink:2:1'),S('이연격','sloth','slash',5,2,5,'c1:sink:2:1','last:rupture:2:1'),S('선풍','lust','blunt',7,2,7,'last:sink:3:1','last:rupture:3:1','last:para:1')],
  def:D('회피','evade',4,8),ego:EGO('허환경','gloom','blunt',16,1,12,{lust:1,gloom:5},15,2,'hit:sink:4:3','use:*sp:5'),p:P('유희',{},['turn:@sp:4'])},
 heath:{n:'히스클리프',no:7,hp:116,spd:[2,5],res:[1.25,1,.75],weak:'pride',strong:'envy',kw:'진동',
  sk:[S('배트 치기','envy','blunt',5,1,8,'c1:tremor:3:1'),S('내려박기','wrath','blunt',5,2,5,'use:@pow:1','c1:tremor:2:1'),S('분풀기','lust','blunt',6,2,9,'last:burst')],
  def:D('반격','counter',6,7),ego:EGO('시체자루','envy','blunt',19,1,12,{lust:2,envy:2},10,1,'use:@pow:1','use:@haste:3','kill:@pow:2'),p:P('르쌍티망',{dmg:.15},[],'bigger')},
 ishmael:{n:'이스마엘',no:8,hp:112,spd:[4,7],res:[1.25,1,.75],weak:'glut',strong:'wrath',kw:'진동',
  sk:[S('강타','wrath','blunt',6,1,8,'last:tremor:2:1'),S('슬라이딩','glut','blunt',7,1,11,'last:tremor:3:2'),S('방어','gloom','blunt',9,1,15,'last:burst','last:frag:1')],
  def:D('가드','guard',10,9),ego:EGO('작살박이','gloom','blunt',21,1,8,{wrath:2,gloom:2},10,1,'hit:tremor:3:2','hit:bind:4','last:burst'),p:P('발악',{clash:2,dmg:.1},[],'hp<70')},
 rodya:{n:'로쟈',no:9,hp:114,spd:[2,5],res:[.75,1.25,1],weak:'pride',strong:'gloom',kw:'출혈',
  sk:[S('내려찍기','glut','slash',5,1,8,'c1:bleed:2:1'),S('연속 베기','pride','slash',4,2,5,'c1:bleed:2:1'),S('처단','wrath','slash',4,4,3,'hit:bleed:1:1','if:bleed:6:1')],
  def:D('반격','counter',5,7),ego:EGO('던져지는 것','pride','slash',18,1,14,{gloom:1,pride:3},10,1,'hit:bleed:4:2','use:@sp:8'),p:P('단악',{},['first:bleed:2:1'])},
 sinclair:{n:'싱클레어',no:11,hp:100,spd:[3,7],res:[.75,1.25,1],weak:'gloom',strong:'wrath',kw:'파열',
  sk:[S('내려베기','pride','slash',5,1,8,'c1:rupture:2:1'),S('연속 베기','wrath','slash',5,3,3,'win:@!pow:2'),S('헤집어 베기','envy','slash',6,3,4,'win:@!pow:1','hit:rupture:1:1')],
  def:D('반격','counter',5,7),ego:EGO('지식나무의 가지','glut','slash',16,1,16,{wrath:1,glut:3},10,1,'hit:rupture:8:2','use:@pow:1'),p:P('각오',{pow:2},[],'fallen')},
 outis:{n:'오티스',no:12,hp:104,spd:[3,7],res:[.75,1,1.25],weak:'envy',strong:'gloom',kw:'파열',
  sk:[S('칼날 빼기','sloth','pierce',3,3,2,'last:rupture:2:1'),S('배후 베기','pride','slash',4,2,5,'if:@fast:0:2'),S('뚫어내기','gloom','pierce',7,1,14,'last:rupture:2:2')],
  def:D('회피','evade',4,9),ego:EGO('토 파토스 마토스','pride','pierce',21,1,7,{sloth:2,pride:2},10,1,'hit:rupture:4:3','kill:*pow:1'),p:P('처형',{dmg:.1},[],'tsp')},
 gregor:{n:'그레고르',no:13,hp:112,spd:[3,7],res:[1,.75,1.25],weak:'sloth',strong:'glut',kw:'파열',
  sk:[S('베기','gloom','slash',5,1,8,'c1:rupture:4:1'),S('후비기','glut','pierce',5,1,12,'last:rupture:2:2','last:frag:1'),S('썰어내기','sloth','pierce',7,2,7,'if:rupture:1:2','last:@heal:8')],
  def:D('가드','guard',10,8),ego:EGO('어느날 갑자기','sloth','blunt',17,1,15,{lust:3,gloom:1},10,1,'hit:tremor:4:2','hit:rupture:4:2'),p:P('강제생존',{},['turn:@heal:3'])}
};

/* ---- 적: res=[참,관,타], sr=죄악 내성 ---- */
const FOE={
 hunter:{n:'보냐텔리 가문 사냥꾼',hp:52,spd:[2,5],res:[1,1.25,1],sr:{gloom:1.5},slots:1,look:'hunter',sk:[S('도끼질','wrath','slash',3,2,3),S('쫓아가 내려찍기','wrath','slash',4,1,7)],pat:[[0,0,1]],shard:'hound',drop:.5},
 crossbow:{n:'보냐텔리 가문 석궁수',hp:44,spd:[3,6],res:[1.25,1,1],sr:{lust:1.5},slots:1,look:'crossbow',sk:[S('견제 사격','sloth','pierce',3,2,3),S('조준','sloth','pierce',4,1,8,'hit:bleed:2:1')],pat:[[0,0,1]],shard:'marks',drop:.5},
 wolf:{n:'늑대',hp:150,spd:[3,6],res:[1,1.25,1],sr:{pride:1.5,wrath:.75},slots:2,boss:1,look:'wolf',sk:[S('할퀴기','wrath','slash',4,2,3,'c1:bleed:2:1'),S('물어뜯기','glut','pierce',4,2,4,'hit:bleed:1:1'),S('숨통 끊기','wrath','slash',5,2,6)],pat:[[0,1],[0,0],[2,1]],shard:'wolf',death:'d_wolf',drop:1,p:[P('무리의 우두머리',{dmg:.05},[])]},
 rat:{n:'뒷골목의 쥐',hp:58,spd:[3,7],res:[1.25,1,1],sr:{wrath:1.5},slots:1,look:'rat',sk:[S('쑤시기','glut','pierce',3,3,2),S('주머니 털기','envy','slash',4,2,4,'win:@sp:5')],pat:[[0,1]],shard:'rat',drop:.4},
 gsold:{n:'G사 패잔병',hp:80,spd:[2,5],res:[1,1,1.25],sr:{pride:1.5},slots:1,look:'gsold',sk:[S('총검술','gloom','pierce',4,2,4),S('제압 사격','sloth','pierce',4,3,3,'last:bind:1')],pat:[[0,1]],shard:'gsold',drop:.45},
 gbug:{n:'침식된 G사 패잔병',hp:104,spd:[2,4],res:[.75,1.25,1],sr:{lust:1.5,glut:.75},slots:1,look:'gbug',sk:[S('집게 휘두르기','glut','slash',5,2,4,'c1:rupture:2:1'),S('갑각 돌진','glut','blunt',6,1,10,'hit:rupture:3:1')],pat:[[0,0,1]],shard:'gbug',drop:.45,p:[P('재생하는 갑각',{},['turn:@heal:3'])]},
 calendar:{n:'종말 달력',hp:330,spd:[2,5],res:[1,.75,1.25],sr:{gloom:1.5,wrath:.5},slots:2,boss:1,nosp:1,look:'calendar',sk:[S('한 장 찢기','wrath','slash',5,2,4,'hit:burn:1:1'),S('오늘의 운세: 흉','gloom','blunt',5,2,5,'win:sink:3:2'),S('종말의 날짜','wrath','blunt',7,2,7,'hit:burn:3:2')],pat:[[0,1],[0,0],[1,0],[2,1]],shard:'calendar',death:'d_calendar',drop:1},
 hopkins:{n:'홉킨스',hp:165,spd:[4,7],res:[1,1,1],sr:{lust:1.5},slots:2,boss:1,look:'hopkins',sk:[S('뒤통수치기','envy','pierce',4,2,4,'c1:bleed:2:2'),S('거래 파기','sloth','slash',5,2,5),S('이건 장사야','envy','slash',5,3,4,'last:frag:2')],pat:[[0,1],[1,0],[2,0]],shard:'hopkins',drop:1},
 larva:{n:'거짓 사과',hp:36,spd:[1,4],res:[1.25,1.25,1.25],sr:{wrath:1.5},slots:1,nosp:1,look:'larva',sk:[S('파먹기','glut','pierce',4,2,3,'win:rupture:1:1')],pat:[[0]],shard:'larva',drop:.2},
 apple:{n:'황금빛의 사과',hp:340,spd:[2,5],res:[1,1.25,.75],sr:{wrath:1.5,glut:.5},slots:3,boss:1,nosp:1,look:'apple',sk:[S('달콤한 향','lust','blunt',5,2,4,'win:sink:3:1'),S('뿌리 뻗기','glut','pierce',5,3,3,'hit:rupture:1:1'),S('과육 붕괴','glut','blunt',8,2,7,'hit:rupture:2:1')],pat:[[0,1],[1,1,0],[2,0]],summon:{id:'larva',every:3,max:2},phase:{at:.5,msg:'사과의 껍질이 갈라지고, 안에 숨어 있던 수많은 벌레의 입이 드러났다.',pow:1,pat:[[1,2],[0,1,1],[2,1,0]]},shard:'apple',death:'d_apple',drop:1},
 mblade:{n:'비친 검계 살수',hp:96,spd:[4,8],res:[.75,1.25,1],sr:{gloom:1.5},slots:1,look:'mblade',sk:[S('일섬','pride','slash',5,2,5,'use:@poise:3:2'),S('달 가르기','pride','slash',6,3,4,'if:@poise:5:2')],pat:[[0,0,1]],shard:'mblade',drop:.4},
 mclean:{n:'비친 W사 정리 요원',hp:104,spd:[3,6],res:[1,1,1.25],sr:{sloth:1.5},slots:1,look:'mclean',sk:[S('수하물 정리','gloom','slash',5,2,4,'use:@charge:0:3'),S('차원 절단','gloom','slash',6,3,4,'if:@charge:4:3')],pat:[[0,1]],shard:'mclean',drop:.4},
 mnail:{n:'비친 N사 작은 망치',hp:120,spd:[2,5],res:[1,.75,1.25],sr:{pride:1.5},slots:1,look:'mnail',sk:[S('못 박기','wrath','blunt',5,2,5,'c1:bleed:3:2'),S('정화','wrath','blunt',7,1,13,'hit:bleed:4:2')],pat:[[0,0,1]],shard:'mnail',drop:.4},

 /* ---- 구역의 적 ---- */
 punk:{n:'중지 작은 아우',hp:66,spd:[3,6],res:[1,1.25,1],sr:{gloom:1.5},slots:1,look:'punk',sk:[S('빚 독촉','envy','blunt',4,2,3),S('이자까지','wrath','blunt',4,2,5,'hit:tremor:2:1')],pat:[[0,0,1]],shard:'ledger',drop:.35},
 midbro:{n:'중지 큰 아우',hp:300,spd:[3,6],res:[1,1.25,.75],sr:{gloom:1.5,envy:.75},slots:2,boss:1,look:'midbro',sk:[S('장부 확인','envy','blunt',4,2,4,'c1:tremor:2:1'),S('머릿값 받기','wrath','blunt',5,2,5,'hit:bleed:2:1'),S('끝까지 갚아라','envy','blunt',6,3,4,'last:burst')],pat:[[0,1],[1,0],[2,0]],shard:'ledger',death:'d_field',drop:1,p:[P('셈이 맞지 않다',{},['hurt:tremor:1:1'])]},
 mariachi:{n:'마리아치 조직원',hp:160,spd:[4,7],res:[1.25,1,1],sr:{sloth:1.5},slots:1,look:'mariachi',sk:[S('흥겨운 찌르기','lust','pierce',4,3,2),S('파냐타 파티~!','lust','pierce',4,2,5,'hit:bleed:2:1')],pat:[[0,1]],shard:'marks',drop:.35},
 icefolk:{n:'다시 일어난 이웃',hp:88,spd:[1,4],res:[1,.75,1.25],sr:{wrath:1.5,gloom:.5},slots:1,nosp:1,look:'icefolk',sk:[S('차가운 손','gloom','blunt',4,2,4,'win:sink:2:1'),S('왜 우리였어','gloom','slash',5,2,4,'hit:bind:1')],pat:[[0,1]],shard:'frost',drop:.3},
 taxman:{n:'악덕 세금 수탈자',hp:385,spd:[2,5],res:[1.25,.75,1],sr:{wrath:1.5,gloom:.5},slots:2,boss:1,nosp:1,look:'taxman',sk:[S('명부 확인','gloom','slash',5,2,4,'win:sink:2:2'),S('체납 압류','sloth','pierce',5,3,3,'last:bind:2'),S('마지막 줄','gloom','slash',7,2,6,'hit:sink:3:1')],pat:[[0,1],[1,0],[2,0]],phase:{at:.5,msg:'노파의 장부 마지막 줄에 로쟈의 이름이 나타났다. 자기를 죽인 로쟈에게 빚을 받으려는 것이다.',pow:1,pat:[[2,1],[0,1,0]]},shard:'frost',death:'d_field',drop:1},
 villager:{n:'떡갈나무 마을 화관지기',hp:62,spd:[2,5],res:[1,1,1],sr:{sloth:1.5},slots:1,nosp:1,look:'villager',sk:[S('화관 씌우기','lust','blunt',4,2,3,'win:sink:1:2'),S('같이 웃어요','lust','blunt',4,3,3)],pat:[[0,1]],shard:'wreath',drop:.3},
 harvest:{n:'떡갈나무 마을 촌장 오벨',hp:380,spd:[2,5],res:[1.25,1,.75],sr:{wrath:1.5,lust:.5},slots:2,boss:1,nosp:1,look:'harvest',sk:[S('기쁨을 심다','lust','blunt',5,2,4,'win:sink:2:2'),S('슬픔을 베다','gloom','slash',5,3,3,'hit:bleed:1:1'),S('마흔다섯 번째 얼굴','glut','blunt',7,2,6,'hit:rupture:3:2')],pat:[[0,1],[1,0],[2,1]],phase:{at:.5,msg:'오벨의 등에서 가지가 더 자랐다. 마을 사람들에게서 받아 둔 얼굴들이 한꺼번에 울고 웃는다.',pow:1,pat:[[2,1],[0,1,0]]},shard:'wreath',death:'d_field',drop:1},
 inq:{n:'N사 이단 심문관',hp:78,spd:[3,6],res:[1,.75,1.25],sr:{pride:1.5},slots:1,look:'inq',sk:[S('못질','wrath','pierce',4,2,4,'c1:bleed:2:1'),S('이단 심판','wrath','blunt',5,1,9,'hit:bleed:3:1')],pat:[[0,0,1]],shard:'mnail',drop:.3},
 kromer:{n:'크로머',hp:290,spd:[3,7],res:[1.25,.75,1],sr:{lust:1.5,wrath:.75},slots:2,boss:1,look:'kromer',sk:[S('깊은 찌르기','wrath','pierce',5,2,5,'hit:bleed:2:2'),S('쥐어짐','lust','slash',5,3,3,'win:frag:1'),S('죄악을 꿰뚫는 못','wrath','blunt',7,2,7,'hit:bleed:4:2')],pat:[[0,1],[1,0],[2,0]],phase:{at:.5,msg:'“싱클레어~ 우리 아직 덜 놀았잖아?” 크로머의 몸속에 있던 황금가지의 힘이 끓어올라 몸이 더 크게 변했다.',pow:1,pat:[[2,1],[0,1,0]]},shard:'kromer',death:'d_field',drop:1},
 clerk:{n:'태영물산 영업 3팀 사원',hp:66,spd:[2,5],res:[1,1,1.25],sr:{wrath:1.5},slots:1,nosp:1,look:'clerk',sk:[S('네, 알겠습니다','sloth','blunt',4,2,3,'win:bind:1'),S('재검토 부탁드립니다','sloth','slash',4,3,3)],pat:[[0,1]],shard:'stamp',drop:.3},
 boxboss:{n:'태영물산 사장 권태영',hp:460,spd:[1,4],res:[.75,1.25,1],sr:{wrath:1.5,sloth:.5},slots:2,boss:1,nosp:1,look:'boxboss',sk:[S('반려','sloth','blunt',5,1,11,'hit:tremor:3:1'),S('승인','pride','blunt',5,2,5,'win:frag:1'),S('전원 야근','sloth','blunt',7,2,7,'hit:bind:2')],pat:[[0,1],[1,0],[2,0]],phase:{at:.5,msg:'권태영의 머리에 붙은 상자가 열렸다. 그동안 참고 미뤄 둔 분노가 한꺼번에 쏟아져 나온다.',pow:1,pat:[[2,0],[1,1,0]]},shard:'stamp',death:'d_field',drop:1},
 kguard:{n:'K사 경비',hp:84,spd:[3,6],res:[1,1,1.25],sr:{envy:1.5},slots:1,look:'kguard',sk:[S('제압','sloth','blunt',4,2,4),S('거수자 차단','gloom','pierce',4,3,3,'use:@heal:6')],pat:[[0,1]],shard:'ampule',drop:.35},
 rose:{n:'장미스패너 공방 해결사',hp:245,spd:[3,6],res:[1,1.25,1],sr:{gloom:1.5},slots:1,look:'rose',sk:[S('톱날 시동','envy','slash',4,3,3,'use:@charge:0:3'),S('해체','envy','slash',5,2,6,'if:@charge:3:2')],pat:[[0,0,1]],shard:'mclean',drop:.3},
 dongbaek:{n:'동백',hp:350,spd:[3,7],res:[1,1.25,1],sr:{gloom:1.5,lust:.5},slots:2,boss:1,look:'dongbaek',sk:[S('흩날리는 향기','lust','pierce',5,2,4,'win:burn:2:2'),S('피어나는 봉우리','lust','blunt',5,3,4,'hit:burn:1:1'),S('흐드러지는 꽃','wrath','pierce',7,2,7,'hit:burn:3:2')],pat:[[0,1],[1,0],[2,0]],shard:'camellia',death:'d_field',drop:1},
 dongrang:{n:'동랑',hp:350,spd:[3,6],res:[1,1,1],sr:{lust:1.5,envy:.5},slots:2,boss:1,look:'dongrang',sk:[S('가지치기','envy','blunt',5,2,5,'win:bind:1'),S('솎아내기','glut','slash',5,3,4,'hit:rupture:1:1'),S('채워야 해...','envy','slash',7,2,7,'hit:rupture:3:2')],pat:[[0,1],[1,0],[2,1]],phase:{at:.5,msg:'“하나쯤은 내 것이어도 되잖아.” 동랑의 몸에서 자란 울타리가 온 텃밭을 둘러막았다. 이제 아무것도 빼앗기지 않으려고 한다.',pow:1,pat:[[2,1],[0,1,0]]},shard:'camellia',death:'d_field',drop:1},
 mermaid:{n:'창백한 푸른 인어',hp:78,spd:[2,6],res:[1.25,1,1],sr:{wrath:1.5},slots:1,nosp:1,look:'mermaid',sk:[S('울부짖는 물결','gloom','blunt',4,2,4,'win:sink:2:1'),S('파도의 손아귀','glut','pierce',4,3,3,'hit:bind:1')],pat:[[0,1]],shard:'whale',drop:.3},
 pirate:{n:'쌍갈고리 해적단 조직원',hp:175,spd:[3,7],res:[1,1.25,1],sr:{pride:1.5},slots:1,look:'pirate',sk:[S('갈고리 걸기','envy','pierce',4,2,4,'c1:bleed:2:1'),S('갈고리 훅','envy','slash',4,3,3)],pat:[[0,1]],shard:'rat',drop:.35},
 pallid:{n:'창백해진 것',hp:96,spd:[1,4],res:[.75,1.25,1],sr:{wrath:1.5,gloom:.5},slots:1,nosp:1,look:'pallid',sk:[S('하얀 손','gloom','blunt',5,2,3,'win:sink:2:2'),S('막을 씌우다','sloth','blunt',5,2,5,'hit:bind:1')],pat:[[0,1]],shard:'whale',drop:.35},
 ahab:{n:'에이해브',hp:430,spd:[3,6],res:[1,1,1],sr:{sloth:1.5,pride:.75},slots:2,boss:1,look:'ahab',sk:[S('노련한 작살질','pride','pierce',5,1,12,'hit:bleed:3:1'),S('내 지시에 복종해','pride','slash',5,3,4,'win:@!pow:1'),S('불 같은 작살','wrath','pierce',8,2,7,'hit:rupture:3:2')],pat:[[0,1],[1,0],[2,0]],phase:{at:.5,msg:'“비켜라! 저것은 나의 고래다!” 에이해브가 작살 줄을 모두 자기 손에 감았다. 고래를 놓치지 않으려고 앞을 막는 사람은 누구든 찌를 생각이다.',pow:1,pat:[[2,1],[0,1,1]]},shard:'whale',death:'d_field',drop:1},
 butler:{n:'워더링하이츠 버틀러',hp:92,spd:[3,6],res:[1,1,1.25],sr:{lust:1.5},slots:1,look:'butler',sk:[S('정중한 거절','pride','slash',4,3,3),S('쫓아내기','pride','pierce',5,2,5)],pat:[[0,1]],shard:'hunt',drop:.3},
 hunt:{n:'와일드헌트',hp:100,spd:[3,7],res:[.75,1,1.25],sr:{gloom:1.5},slots:1,nosp:1,look:'hunt',sk:[S('쫓기는 자의 비명','wrath','slash',5,2,4,'win:sink:2:1'),S('목덜미','envy','pierce',5,3,3,'hit:bleed:1:1')],pat:[[0,1]],shard:'hunt',drop:.35},
 erlking:{n:'마왕 히스클리프',hp:335,spd:[3,7],res:[1,1,1],sr:{lust:1.5,envy:.75},slots:3,boss:1,look:'erlking',sk:[S('부러진 방망이','envy','blunt',5,2,5,'hit:tremor:2:1'),S('사냥 나팔','wrath','slash',5,3,4,'hit:sink:1:1'),S('모든 세계의 나에게','envy','blunt',8,2,7,'hit:sink:3:2')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'“네가 없어야 그 애가 웃는다.” 히스클리프가 사라져야 캐서린이 행복해진다고 믿는 마왕의 뒤로 유령들이 모여든다.',pow:1,pat:[[2,1,0],[1,1,0]]},shard:'hunt',death:'d_king',drop:1},
 bloodbag:{n:'피주머니',hp:96,spd:[2,5],res:[1.25,1,1],sr:{pride:1.5},slots:1,nosp:1,look:'bloodbag',sk:[S('목마른 이빨','lust','pierce',5,2,4,'hit:bleed:2:1'),S('행렬에 끼세요','lust','slash',5,3,3,'win:@heal:5')],pat:[[0,1]],shard:'thirst',drop:.3},
 dulcinea:{n:'돌시네아',hp:300,spd:[3,6],res:[1,1.25,1],sr:{pride:1.5,lust:.5},slots:2,boss:1,look:'dul',sk:[S('부채로 긋기','lust','slash',5,2,5,'hit:bleed:2:1'),S('이백 년의 허기','glut','pierce',5,3,4,'win:@heal:8'),S('여왕의 행차','lust','slash',7,2,7,'hit:bleed:3:2')],pat:[[0,1],[1,0],[2,0]],shard:'thirst',death:'d_field',drop:1},
 quixote:{n:'첫 번째 혈귀',hp:250,spd:[2,6],res:[1,1,1],sr:{gloom:1.5,lust:.5},slots:3,boss:1,look:'quixote',sk:[S('가시 창','lust','pierce',6,2,5,'hit:bleed:3:1'),S('풍차가 아니란다','pride','slash',6,3,4,'win:@heal:8'),S('꿈의 끝','lust','pierce',8,3,5,'hit:bleed:2:2')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'“산초야, 더 세게. 그래야 네가 기사다.” 아버지는 딸이 자기를 이기고 꿈을 끝내 주기를 바라며, 남은 힘을 모두 쏟는다.',pow:1,pat:[[2,1,0],[2,0,1]]},shard:'thirst',death:'d_king',drop:1},
 heishou:{n:'날렵한 박도 습격자',hp:195,spd:[4,7],res:[1,1.25,1],sr:{sloth:1.5},slots:1,look:'heishou',sk:[S('그림자 밟기','pride','slash',5,2,4,'use:@poise:2:2'),S('소리 없이','gloom','pierce',5,2,5,'if:@poise:4:2')],pat:[[0,1]],shard:'mblade',drop:.3},
 jiamu:{n:'가모',hp:330,spd:[2,5],res:[1.25,1,.75],sr:{envy:1.5,gloom:.5},slots:3,boss:1,nosp:1,look:'jiamu',sk:[S('보옥요람','gloom','blunt',6,2,4,'win:sink:3:2'),S('괴력난신 - 인사유','sloth','blunt',6,3,4,'hit:bind:1'),S('극선착적공양','gloom','slash',8,2,7,'hit:sink:3:2')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'가모의 몸에 꽂힌 황금가지가 울렸다. 가모의 목에서 벌레 ‘선황충’이 솟아, 지난 가주들의 목소리로 한꺼번에 말한다.',pow:1,pat:[[2,1,0],[1,1,0]]},shard:'jade',death:'d_king',drop:1},
 painter:{n:'약지 점묘파 스튜던트',hp:98,spd:[3,6],res:[1,1,1.25],sr:{gloom:1.5},slots:1,look:'painter',sk:[S('점 하나','lust','pierce',4,4,2,'hit:bleed:1:1'),S('번지는 색','envy','slash',5,2,5,'hit:rupture:2:1')],pat:[[0,1]],shard:'paint',drop:.35},
 docent:{n:'약지 도슨트 세라핀',hp:365,spd:[3,7],res:[1.25,1,1],sr:{sloth:1.5,lust:.5},slots:3,boss:1,look:'docent',sk:[S('작품 해설','lust','pierce',5,3,3,'hit:rupture:1:1'),S('덧칠','envy','slash',6,2,5,'win:frag:1'),S('작품 〈당신〉','lust','slash',8,3,5,'hit:rupture:2:1')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'“떼지 마시라니까요.” 작품이 망가지는 것에 화가 난 세라핀이 온 전시실에 물감을 쏟아부었다.',pow:1,pat:[[2,1,0],[0,0,1]]},shard:'paint',death:'d_king',drop:1},
 thumb:{n:'엄지 솔다토',hp:140,spd:[3,6],res:[1,1,1],sr:{envy:1.5},slots:1,look:'thumb',sk:[S('예의를 갖춰라','pride','pierce',5,2,4,'hit:tremor:2:1'),S('일제 사격','wrath','pierce',5,3,4,'hit:burn:1:1')],pat:[[0,1]],shard:'salute',drop:.35},
 yoru:{n:'소지 아비',hp:355,spd:[4,8],res:[.75,1.25,1],sr:{lust:1.5,pride:.75},slots:3,boss:1,look:'yoru',sk:[S('이연[二連]','pride','slash',6,2,4,'use:@poise:3:2'),S('쾌섬[快閃]','gloom','slash',6,3,4,'if:@poise:5:2'),S('절명[絶命]','pride','slash',8,2,7,'hit:sink:3:1')],pat:[[0,1],[1,0,0],[2,0]],shard:'web',death:'d_king',drop:1},
 valen:{n:'엄지 아비 발렌치나',hp:205,spd:[3,7],res:[1,1,1],sr:{envy:1.5,wrath:.75},slots:3,boss:1,look:'valen',sk:[S('콜피 디 탈리오','wrath','blunt',6,2,5,'hit:tremor:3:1'),S('세치오나투라 디 체르보','wrath','pierce',6,3,3,'hit:burn:2:1'),S('꿰뚫는 탄환','pride','pierce',7,2,6,'last:burst')],pat:[[0,1],[1,0,1],[2,0]],phase:{at:.5,msg:'“기꺼이 이 탄환으로 꿰뚫어 주지.” 발렌치나의 한쪽 눈에서 피가 흐른다. 무리해서 두 사람의 앞날을 한꺼번에 보고 있다.',pow:1,pat:[[2,1,0],[1,1,0]]},shard:'salute',death:'d_king',drop:1},
 rouge:{n:'르루주 고위 스태프',hp:108,spd:[4,7],res:[1.25,1,1],sr:{sloth:1.5},slots:1,look:'rouge',sk:[S('이 낫으로 답하나이다!','lust','slash',5,2,4,'hit:bleed:2:1'),S('남김없이 먹어치우겠나이다!','glut','pierce',5,3,4,'win:@heal:5')],pat:[[0,1]],shard:'appetite',drop:.35},
 noir:{n:'르누아르 메종',hp:195,spd:[3,6],res:[1,1,1.25],sr:{lust:1.5},slots:1,look:'noir',sk:[S('당신 가격은?','pride','blunt',5,2,5,'win:bind:1'),S('하자 투성이군','sloth','pierce',6,2,5,'hit:rupture:2:1')],pat:[[0,1]],shard:'receipt',drop:.35},
 brandm:{n:'르누아르 브랜드 매니저',hp:215,spd:[3,6],res:[1,1,1.25],sr:{lust:1.5,sloth:.75},slots:2,boss:1,look:'brandm',sk:[S('못 박히라','pride','pierce',5,2,5,'win:bind:1'),S('두드림','sloth','blunt',6,2,5,'hit:rupture:2:1'),S('탄생을 끊으리라','pride','pierce',7,3,4,'hit:rupture:2:1')],pat:[[0,1],[1,0],[2,0]],phase:{at:.5,msg:'“보존 신역을 선포한다.” 매니저가 벽에 못을 박자, 못이 박힌 자리마다 시간이 멈췄다.',pow:1,pat:[[2,1],[0,1]]},shard:'receipt',death:'d_field',drop:1},
 couture:{n:'재단사 잔느',hp:300,spd:[3,7],res:[1.25,1,1],sr:{wrath:1.5,gloom:.5},slots:3,boss:1,nosp:1,look:'couture',sk:[S('재단 못 준비','pride','pierce',5,3,3,'win:frag:1'),S('시점 고정','gloom','slash',6,2,5,'hit:sink:2:1'),S('패턴과 설계','envy','slash',6,3,4,'last:bind:1'),S('권한: 재구축','gloom','blunt',8,2,7,'hit:sink:3:2')],pat:[[0,1],[1,0,2],[2,1]],phase:{at:.5,msg:'잔느의 흰 옷자락이 붉은 풍차처럼 돌기 시작했다. 이제 방 안 어디에 숨어도 잔느에게 보인다.',pow:1,pat:[[3,1,0],[2,1,0]]},shard:'receipt',death:'d_king',drop:1},
 buffet:{n:'뷔페',hp:270,spd:[2,6],res:[1,1,1],sr:{gloom:1.5,glut:.5},slots:3,boss:1,nosp:1,look:'buffet',sk:[S('주 멕스퓔스','glut','pierce',6,2,4,'win:@heal:6'),S('주 므 크라슈','glut','slash',6,3,4,'hit:rupture:1:1'),S('라 퓔시옹','glut','blunt',9,2,7,'hit:rupture:3:2')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.45,msg:'괴물의 몸 안에서 아이의 작은 목소리가 들린다. “…배 안 고파지면, 또 따라가도 돼?” 배고픔을 참지 못해 괴물이 되었지만, 아이는 아직 안에 있다.',pow:1,pat:[[2,1,0],[1,1,0]]},shard:'appetite',death:'d_king',drop:1},
 warden:{n:'간수',hp:390,spd:[3,6],res:[.75,1.25,1],sr:{lust:1.5,pride:.5},slots:3,boss:1,nosp:1,look:'warden',sk:[S('죄악감이 그대를 옥죈다','sloth','pierce',6,3,3,'win:bind:1'),S('단죄','pride','slash',6,2,5,'last:frag:1'),S('심판','pride','blunt',9,2,7,'hit:tremor:4:2')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'간수가 두건 아래에서 한숨을 쉬었다. 벌을 받아도 뉘우치지 않는 사람들에게 화가 난 것이다. “몇 번을 돌려보내야 알아듣겠나. 뉘우쳐라. 뉘우치란 말이다.”',pow:1,pat:[[2,1,0],[1,0,1]]},shard:'receipt',death:'d_king',drop:1},
 book:{n:'책이 되다 만 손님',hp:92,spd:[4,8],res:[1.25,1.25,1],sr:{wrath:1.5},slots:1,nosp:1,look:'book',sk:[S('종이 모서리로 베기','gloom','slash',5,4,2,'hit:bleed:1:1'),S('밑줄 긋기','gloom','pierce',6,2,5,'win:sink:2:1')],pat:[[0,1]],shard:'page',drop:.35},
 silence:{n:'검은 침묵 롤랑',hp:290,spd:[4,8],res:[1,1,1],sr:{glut:1.5,gloom:.5},slots:3,boss:1,nosp:1,look:'silence',sk:[S('장갑 갈아 끼기','gloom','slash',6,3,3,'use:@poise:3:2'),S('그건 그거고','sloth','blunt',7,2,5,'hit:tremor:3:1'),S('이건 이거지','wrath','slash',8,4,4,'if:@poise:5:1')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'책이 저절로 넘어가 마지막 장이 펼쳐졌다. 아내를 잃은 날의 이야기다. 롤랑이 그 장을 보지 않으려고 고개를 돌리고 더 거칠게 싸운다.',pow:1,pat:[[2,1,0],[2,0,0]]},shard:'page',death:'d_king',drop:1},
 dough:{n:'반죽이 된 가마지기',hp:120,spd:[1,5],res:[.75,1,1.25],sr:{wrath:1.5},slots:1,nosp:1,look:'dough',sk:[S('얼굴 빌리기','envy','blunt',5,2,5,'win:frag:1'),S('들러붙기','sloth','blunt',6,2,4,'hit:bind:1')],pat:[[0,1]],shard:'crumb',drop:.35},
 gubo:{n:'구보',hp:250,spd:[4,8],res:[1,1.25,1],sr:{lust:1.5,gloom:.75},slots:2,boss:1,look:'gubo',sk:[S('굽은 칼로 베기','gloom','slash',5,2,4,'c1:bleed:2:1'),S('산책자의 관찰','pride','pierce',5,3,3,'win:frag:1'),S('소설의 결말','gloom','slash',7,2,6,'hit:sink:2:2')],pat:[[0,1],[1,0],[2,0]],shard:'crumb',death:'d_field',drop:1},
 hermann:{n:'헤르만',hp:270,spd:[3,6],res:[1,1,1],sr:{lust:1.5,sloth:.75},slots:3,boss:1,look:'hermann',sk:[S('너는 참 약하구나','gloom','blunt',6,2,5,'win:sink:3:2'),S('엄마 말 들어야지','pride','blunt',6,3,4,'hit:tremor:2:1'),S('모든 거울을 깨는 손','pride','blunt',9,2,7,'hit:sink:3:1')],pat:[[0,1],[1,0,0],[2,1]],phase:{at:.5,msg:'거울마다 비친 다른 세계의 헤르만들이 한꺼번에 말한다. “착하지.” 모든 헤르만이 힘을 합쳐 덤비려고 한다.',pow:1,pat:[[2,1,0],[1,1,0]]},shard:'crumb',death:'d_king',drop:1},
 conductor:{n:'종점역 역장 이그나츠',hp:310,spd:[3,6],res:[1.25,1,.75],sr:{envy:1.5,gloom:.5},slots:3,boss:1,nosp:1,look:'conductor',sk:[S('검표','sloth','pierce',6,2,4,'win:bind:2'),S('무임승차 적발','envy','blunt',6,2,6,'last:frag:1'),S('이번 역은 당신입니다','gloom','blunt',8,3,5,'hit:sink:2:1')],pat:[[0,1],[0,1,0],[2,0]],phase:{at:.45,msg:'“안내 말씀 드립니다. 좌석은 열두 개입니다.” 자리가 없는 열네 번째 승객, 곧 나를 내리게 하려는 것이다.',pow:1,pat:[[2,1],[0,1,2]]},shard:'conductor',death:'d_conductor',drop:1},
 origin:{n:'14번의 원본',hp:290,spd:[4,7],res:[1,1,1],sr:{},slots:3,boss:1,look:'origin',mirror:1,sk:[],pat:[[0,1],[0,0,1],[2,0]],phase:{at:.5,msg:'“그 몸짓, 그 숨, 그 이름. 전부 내 거였어.” 원래 주인이 몸을 되찾으려고 온 힘을 다한다.',pow:2,pat:[[2,1,0],[1,1,0],[2,2]]},shard:'origin',death:'d_origin',drop:0},
 clock:{n:'시간에 갇힌 시계공 콘라트',hp:460,spd:[3,7],res:[1,1,1],sr:{sloth:1.5,pride:.75},slots:3,boss:1,nosp:1,look:'clock',sk:[S('초침 찌르기','pride','pierce',5,4,3),S('분침 휘두르기','sloth','slash',6,2,6,'last:bind:2'),S('시침 내려찍기','gloom','blunt',9,1,14,'hit:tremor:5:2')],pat:[[0,1],[2,0,1],[1,1,0]],phase:{at:.5,msg:'콘라트의 몸에 박힌 톱니가 거꾸로 돌기 시작했다. 시간을 되돌려 싸움을 처음부터 다시 하려고 한다.',pow:1,pat:[[2,1,0],[2,0,0]]},shard:'clock',death:'d_clock',drop:1}
};

/* ---- 거울 파편 (정수) ----  ero=침식, t=대체할 기술 칸, voice=침식된 말투 */
const SHARD={
 hound:{n:'사냥개의 파편',life:'사냥개처럼 남의 명령을 받고 사람을 쫓던 나. 이름 대신 휘파람으로 불렸다.',sin:'wrath',ero:7,p:P('냄새 추적',{dmg:.08},[]),t:0,sk:S('쫓아가 내려찍기','wrath','slash',4,1,9),voice:'쫓아라. 피 냄새가 식기 전에.'},
 marks:{n:'명사수의 파편',life:'멀리서 총을 쏘며 살던 나. 한쪽 눈을 감고 숨을 참는 버릇이 들었다.',sin:'sloth',ero:7,p:P('숨 참기',{crit:.15},['battle:@poise:3:3']),t:0,sk:S('조준','sloth','pierce',4,2,4,'c1:@poise:2:1'),voice:'숨을 참아. 세상이 멈출 때까지.'},
 wolf:{n:'늑대의 파편',life:'스승에게 배운 사냥법만 믿고 살던 나',sin:'wrath',ero:14,p:P('우두머리',{dmg:.1,hp:10},['kill:*!pow:1']),t:1,sk:S('물어뜯기','glut','pierce',4,3,4,'hit:bleed:1:1'),voice:'시간 끌지 마. 냄새는 외웠어.'},
 rat:{n:'쥐의 파편',life:'뒷골목에서 빵을 훔쳐 친구들과 나눠 먹던 나',sin:'envy',ero:6,p:P('재빠른 손',{spd:1},['win:@sp:2']),t:0,sk:S('쑤시기','glut','pierce',3,4,2),voice:'먼저 먹어. 먼저 도망쳐.'},
 gsold:{n:'낙오병의 파편',life:'전쟁이 끝난 줄 모르고 혼자 계속 싸우던 나',sin:'gloom',ero:9,p:P('참호의 기억',{taken:-.06,hp:8},[]),t:1,sk:S('제압 사격','sloth','pierce',4,3,4,'last:bind:2'),voice:'전방에 적. 후방에도 적.'},
 gbug:{n:'갑각의 파편',life:'전쟁 때문에 몸이 벌레로 변한 나. 그 모습이 보기 싫어 거울을 모두 깨뜨렸다.',sin:'glut',ero:12,p:P('재생하는 갑각',{hp:12},['turn:@heal:3']),t:1,sk:S('갑각 돌진','glut','blunt',6,1,13,'hit:rupture:4:2'),voice:'등이 가렵다. 여섯 번째 다리가 가렵다.'},
 calendar:{n:'종말 달력 파편',life:'세상이 곧 끝난다고 믿고 내일을 준비하지 않던 나',sin:'wrath',ero:16,p:P('정해진 날',{},['turn:?burn:2:2','win:burn:1:1']),t:2,sk:Object.assign(S('종말의 날짜','wrath','blunt',7,2,8,'hit:burn:3:2'),{w:1}),voice:'오늘은 끝났다. 내일도 끝났다.'},
 hopkins:{n:'배신자의 파편',life:'돈을 받고 동료를 판 나. 누구를 보든 값부터 매겼다.',sin:'envy',ero:12,p:P('손익 계산',{clash:1},['win:frag:1'],'faster'),t:1,sk:S('거래 파기','sloth','slash',5,2,6,'last:frag:2'),voice:'이 사람은 얼마짜리지?'},
 larva:{n:'벌레 먹은 파편',life:'벌레에게 속을 파먹히고도 단맛에 취해 몰랐던 나',sin:'glut',ero:5,p:P('파먹기',{},['first:rupture:2:1']),t:0,sk:S('파먹기','glut','pierce',4,2,4,'win:rupture:2:1'),voice:'달다. 달다. 달다.'},
 apple:{n:'황금빛의 사과 파편',life:'행복해진다는 황금 사과를 한 입 먹고, 사과의 일부가 된 나',sin:'glut',ero:20,p:P('썩지 않는 과육',{hp:15,dmg:.08},['kill:@heal:15']),t:2,sk:Object.assign(S('과육 붕괴','glut','blunt',8,2,8,'hit:rupture:3:2'),{w:1}),voice:'한 입만 더. 한 사람만 더.'},
 mblade:{n:'검객의 파편',life:'꼭 베어야 하는 사람인지 언제나 먼저 생각하던 칼잡이인 나',sin:'pride',ero:12,p:P('한 호흡',{crit:.25},['turn:@poise:2:1']),t:1,sk:S('일섬','pride','slash',5,2,6,'use:@poise:3:2'),voice:'벨 가치가 있는가.'},
 mclean:{n:'정리 요원의 파편',life:'워프 열차를 치우며 승객들의 이름을 외웠다가 억지로 잊던 나',sin:'gloom',ero:12,p:P('비상 동력',{},['turn:@charge:0:2','kill:@!haste:2']),t:2,sk:S('차원 절단','gloom','slash',6,3,6,'if:@charge:4:4'),voice:'특이사항 없음. 특이사항 없음.'},
 mnail:{n:'작은 망치의 파편',life:'N사의 말이 옳다고 믿고 사람들에게 못을 박던 나',sin:'wrath',ero:13,p:P('확신',{pow:1},[],'sp>0'),t:2,sk:S('정화','wrath','blunt',7,1,17,'hit:bleed:5:3'),voice:'불순하다. 전부.'},
 conductor:{n:'역무원의 파편',life:'내릴 역을 찾지 못해 열차의 역무원이 된 나',sin:'sloth',ero:17,p:P('정시 운행',{spd:1,clash:1},['win:bind:1']),t:2,sk:S('이번 역은 당신입니다','gloom','blunt',7,3,6,'hit:sink:2:1'),voice:'다음 역은 없습니다.'},
 clock:{n:'시계의 파편',life:'똑같은 하루에 갇혀 만 번이나 되풀이해 산 나',sin:'pride',ero:18,p:P('되감기',{taken:-.08},['turn:@heal:4','turn:@sp:3']),t:1,sk:S('초침 찌르기','pride','pierce',5,4,4),voice:'다시. 다시. 다시.'},
 ledger:{n:'장부의 파편',life:'남에게 받을 빚만 세다가 늙어 버린 나',sin:'envy',ero:9,p:P('이자 계산',{},['first:tremor:2:1','win:burst']),t:0,sk:S('이자까지','envy','blunt',4,2,5,'hit:tremor:3:1'),voice:'하나 줬으면 둘을 받아야지.'},
 frost:{n:'서리의 파편',life:'추위에 얼어 죽어 가면서도 이웃에게 도와 달라고 하지 못한 나',sin:'gloom',ero:10,p:P('녹지 않는 것',{taken:-.05},['win:sink:1:1']),t:1,sk:S('마지막 줄','gloom','slash',5,2,6,'hit:sink:2:1'),voice:'춥다. 문을 열어 줘.'},
 wreath:{n:'화관의 파편',life:'슬픈 마음을 모두 남에게 떠넘기고 웃기만 하던 나',sin:'lust',ero:10,p:P('맡겨 둔 기분',{},['turn:@sp:3','battle:@sp:5']),t:1,sk:S('같이 웃어요','lust','blunt',4,3,4,'win:sink:2:1'),voice:'괜찮아. 다 괜찮아.'},
 kromer:{n:'심문관의 파편',life:'사랑한다고 말하며 사람에게 못을 박던 나',sin:'wrath',ero:15,p:P('순수의 증명',{dmg:.08},['first:bleed:1:1']),t:2,sk:S('죄악을 꿰뚫는 못','wrath','blunt',7,2,9,'hit:bleed:4:2'),voice:'너도 사실 원했잖아?'},
 stamp:{n:'도장의 파편',life:'회사에서 싫다는 말을 못 하고 석 달째 야근하던 나',sin:'sloth',ero:10,p:P('결재 대기',{hp:12},['win:bind:1']),t:1,sk:S('반려','sloth','blunt',5,1,13,'hit:tremor:3:1'),voice:'네. 알겠습니다. 네.'},
 ampule:{n:'앰플의 파편',life:'다칠 때마다 약으로 몸을 되돌리다가 약 없이는 살 수 없게 된 나',sin:'gloom',ero:10,p:P('초과 치유',{},['turn:@heal:3']),t:0,sk:S('거수자 차단','gloom','pierce',4,2,4,'use:@heal:6'),voice:'한 번만 더 맞으면 돼.'},
 camellia:{n:'동백의 파편',life:'천천히 시드느니 한창때 끝내겠다며 목숨을 건 나',sin:'lust',ero:13,p:P('낙화',{dmg:.05},['win:burn:2:1']),t:2,sk:Object.assign(S('피어나는 봉우리','lust','blunt',6,3,5,'hit:burn:2:1'),{w:1}),voice:'시들기 전에 떨어질 거야.'},
 whale:{n:'창백한 파편',life:'고래에게 삼켜져 하얗게 변하고 이름까지 잊은 나',sin:'gloom',ero:14,p:P('하얀 막',{taken:-.07,hp:8},[]),t:1,sk:S('작살 던지기','pride','pierce',5,1,14,'hit:bleed:3:1'),voice:'저기 있다. 하얗게, 저기.'},
 hunt:{n:'사냥꾼의 파편',life:'나만 없으면 모두 행복하다고 믿고, 다른 세계의 나를 죽이러 다닌 나',sin:'envy',ero:15,p:P('쫓는 자와 쫓기는 자',{dmg:.1},['kill:@sp:10'],'boss'),t:2,sk:S('모든 세계의 나에게','envy','blunt',7,2,9,'hit:sink:3:2'),voice:'나만 없으면 된다.'},
 thirst:{n:'갈증의 파편',life:'혈귀가 되었지만 이백 년 동안 피를 마시지 않고 참은 나',sin:'lust',ero:15,p:P('참는 법',{},['win:@heal:4','win:bleed:1:1']),t:1,sk:S('목마른 이빨','lust','pierce',5,3,4,'hit:bleed:2:1'),voice:'한 모금이면 된다고 했잖아.'},
 jade:{n:'옥의 파편',life:'부잣집에서 구경거리로 자라며 늘 웃어야 했던 나',sin:'gloom',ero:17,p:P('보고 있는 눈',{clash:1},['battle:@sp:10']),t:2,sk:Object.assign(S('극선착적공양','gloom','slash',7,2,8,'hit:sink:3:2'),{w:1}),voice:'웃으렴. 보고 계시잖니.'},
 paint:{n:'물감의 파편',life:'약지의 그림 재료가 되어 액자 속에 갇힌 나',sin:'lust',ero:13,p:P('덜 마른 색',{},['first:rupture:2:1']),t:0,sk:S('점 하나','lust','pierce',4,4,2,'hit:rupture:1:1'),voice:'움직이지 마. 번진다.'},
 salute:{n:'경례의 파편',life:'예의를 지키지 않았다는 이유로 사람을 쏘던 나',sin:'pride',ero:14,p:P('위계',{clash:1},['win:tremor:2:1']),t:2,sk:S('일제 사격','wrath','pierce',6,3,6,'hit:burn:1:1'),voice:'고개를 숙여라. 순서대로.'},
 web:{n:'거미줄의 파편',life:'거미집에서 자라며 자장가를 들려주듯 조용히 사람을 베던 나',sin:'pride',ero:16,p:P('한 가닥',{crit:.2},['turn:@poise:2:1']),t:2,sk:S('절명[絶命]','pride','slash',7,2,9,'use:@poise:4:2'),voice:'착하지. 움직이지 마라.'},
 appetite:{n:'식욕의 파편',life:'아무리 먹어도 배가 고파서 무엇이든 먹어 치우던 나',sin:'glut',ero:15,p:P('끝없는 식탁',{hp:10},['win:@heal:3','kill:@heal:10']),t:1,sk:S('주 므 크라슈','glut','slash',5,3,4,'win:@heal:5'),voice:'배고파. 아직도 배고파.'},
 receipt:{n:'영수증의 파편',life:'규칙을 한 번도 어기지 않으려고 사람이 죽어도 도와주지 않은 나',sin:'pride',ero:13,p:P('규정 준수',{taken:-.06,clash:1},[]),t:1,sk:S('당신 가격은?','pride','blunt',5,2,6,'win:bind:1'),voice:'규정에 없습니다. 불가합니다.'},
 page:{n:'책장의 파편',life:'도서관에서 책이 되었지만 아무도 끝까지 읽어 주지 않은 나',sin:'gloom',ero:15,p:P('다음 장',{},['turn:@haste:1','win:sink:1:1']),t:2,sk:S('이건 이거지','wrath','slash',6,4,5,'use:@poise:3:1'),voice:'그건 그거고, 이건 이거지.'},
 crumb:{n:'반죽의 파편',life:'빵 반죽으로 만들어져 얼굴도 이름도 받지 못한 나',sin:'envy',ero:16,p:P('빌린 얼굴',{pow:1},['turn:@sp:-2']),t:1,sk:S('얼굴 빌리기','envy','blunt',5,2,7,'win:frag:1'),voice:'나는 누구 얼굴이었지?'},
 origin:{n:'원본의 파편',life:'내가 들어오기 전에 이 몸을 쓰던 원래 주인',sin:'envy',ero:0,p:P('겹쳐진 두 사람',{pow:1,hp:20},['turn:@sp:4']),t:2,sk:S('돌려받은 이름','envy','slash',7,4,5,'win:@sp:8'),voice:'고마워.'},
 /* 사인 파편: 보스에게 죽었을 때 단 한 번 */
 d_wolf:{n:'죽음의 파편 · 찢긴 목',life:'이번 여정에서 늑대에게 물려 죽었던 나',sin:'lust',ero:10,death:1,p:P('두 번은 안 물려',{dmg:.12},['hurt:bleed:2:2']),t:1,sk:S('마지막 숨으로','lust','slash',5,2,7,'hit:bleed:2:2'),voice:'목이 시리다.'},
 d_field:{n:'죽음의 파편 · 이름 없는 골목',life:'이번 여정에서 이름 없는 골목의 싸움에 져서 죽었던 나',sin:'sloth',ero:10,death:1,p:P('두 번째 지도',{taken:-.08},['battle:@haste:2']),t:0,sk:S('막다른 길','sloth','blunt',4,2,6,'hit:tremor:2:1'),voice:'여기, 와 본 적 있어.'},
 d_king:{n:'죽음의 파편 · 왕의 발치',life:'이번 여정에서 강한 적에게 져서 죽었던 나',sin:'pride',ero:14,death:1,p:P('조연의 고집',{dmg:.12,clash:1},[],'boss'),t:2,sk:S('각본에 없는 한 수','pride','slash',7,3,7,'win:@sp:6'),voice:'이번엔 내 장면이다.'},
 d_calendar:{n:'죽음의 파편 · 타 버린 날짜',life:'이번 여정에서 종말 달력에게 져서 죽었던 나',sin:'wrath',ero:12,death:1,p:P('기일',{},['turn:?burn:3:1','battle:@!pow:2']),t:2,sk:S('내 제삿날','wrath','blunt',7,3,6,'hit:burn:2:2'),voice:'오늘이 그날이다.'},
 d_apple:{n:'죽음의 파편 · 삼켜진 이름',life:'이번 여정에서 황금빛의 사과에게 삼켜져 죽었던 나',sin:'glut',ero:14,death:1,p:P('안쪽에서부터',{hp:15},['hurt:rupture:3:1']),t:2,sk:S('역류','glut','pierce',6,4,5,'hit:rupture:1:1'),voice:'아직 소화되지 않았어.'},
 d_conductor:{n:'죽음의 파편 · 하차 처리',life:'이번 여정에서 열차의 역장에게 져서 죽었던 나',sin:'sloth',ero:14,death:1,p:P('명단에 없는 승객',{taken:-.1,spd:1},[]),t:1,sk:S('무임승차','sloth','slash',5,3,6,'last:frag:2'),voice:'나는 원래 없었다.'},
 d_origin:{n:'죽음의 파편 · 나에게 죽은 나',life:'이번 여정에서 이 몸의 원래 주인에게 져서 죽었던 나',sin:'envy',ero:12,death:1,p:P('자기혐오',{dmg:.15,clash:1},[],'boss'),t:2,sk:S('자문자답','envy','pierce',7,3,7,'win:@sp:8'),voice:'누가 누구를 죽였지?'},
 d_clock:{n:'죽음의 파편 · 멈춘 초침',life:'이번 여정에서 시계공 콘라트에게 져서 죽었던 나',sin:'pride',ero:14,death:1,p:P('영원한 찰나',{pow:1},['turn:@haste:1']),t:1,sk:S('영시','pride','slash',6,2,8),voice:'똑. 딱. 똑.'}
};
const GRADE=['','희미한','선명한','완전한'];
const POOL=[['hunter','crossbow','rat','larva','punk'],['rat','gsold','gbug','villager','mariachi','icefolk'],['gsold','gbug','inq','clerk','kguard','rose'],['mblade','mclean','mermaid','pallid','butler','hunt'],['mnail','bloodbag','heishou','painter','thumb','noir','rouge','book']];
if(typeof module!='undefined')module.exports={SIN,TYPE,STN_,BF,S,D,P,FACTION,MIRROR,WEAPON,BUILD,EFFECT,SINNER,FOE,SHARD,GRADE,POOL,kwFx};
