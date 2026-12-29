/* 거울 너머의 두 장에서 얻는 도움. 메뉴에서 횟수를 채워 받는 것이 아니라, 이야기에서 고른 결과로만 받는다.
   본사(lobcorp): 무엇을 골랐는지에 따라 부장이 돕기로 한다. 표시는 lo_부장. 도서관(ruina): 무엇을 골랐는지에 따라 책을 빌려 온다. 표시는 bk_책.
   격리 구역과 도서관 메뉴는 두 장이 끝난 뒤에 열리고, 거기서 겪은 만큼 우리가 강해진다(js/drill.js). 말로 돌려보낸 손님은 세 명마다 감사 편지가 된다 */
const LOB={
 malkuth:['시간이 남는 날','사흘에 한 번, 하루에 쓸 수 있는 시간이 3칸에서 4칸이 된다','말쿠트가 앞으로의 일정을 수첩에 적어 버스로 보내 준다. 사흘에 한 번은 헛걸음이 줄어 시간이 남는다.'],
 yesod:['걸러 낸 보고서','의심이 오를 때 4분의 1쯤 덜 오른다','예소드가 보고서에서 이상해 보이는 말을 찾아내는 법을 가르쳐 주었다. 나는 말하기 전에 한 번 더 걸러 낸다.'],
 hod:['상담하는 법','버스에서 수감자에게 말을 걸면 신뢰가 1 더 오른다','호드가 상대의 말을 끝까지 듣는 법을 가르쳐 주었다. 같은 시간을 이야기해도 더 가까워진다.'],
 netzach:['깊은 잠','하루를 보낼 때 체력을 30%가 아니라 45% 회복한다','네짜흐가 약 없이 푹 자는 법을 가르쳐 주었다. 귀찮다면서 버스의 의자를 전부 눕혀 주기까지 했다.'],
 tiphereth:['같이 기억하기','이야기 속 사건으로 단테의 고통이 오를 때 4분의 1쯤 덜 오른다','티페리트가 단테와 이야기를 나누었다. 혼자만 기억하던 괴로운 일을 둘이 나누어 기억하기로 했다.'],
 gebura:['붉은안개의 눈','사건의 강적이 체력을 4% 잃은 채 싸움을 시작한다','게부라가 강한 적이 싸움을 시작할 때 어디를 비우는지 가르쳐 주었다. 우리는 그 틈을 먼저 친다.'],
 chesed:['한 번 더 살리기','도우러 온 사람이 전투에 휘말려 죽게 될 때, 한 회차에 한 번 다치기만 하고 살아남는다','헤세드가 다친 사람을 빼내는 길을 정해 두었다. 이번에는 숫자가 아니라 사람을 보고 정한 길이다.'],
 binah:['두려움을 부르는 이름','이야기 속 사건으로 침식이 오를 때 4분의 1쯤 덜 오른다','비나가 두려운 것에 이름을 붙이는 법을 가르쳐 주었다. 이름을 붙이면 파편의 목소리에 덜 휘둘린다.'],
 hokma:['되감기의 버릇','전투에서 쓰러진 사람을 되살릴 때 단테가 받는 고통이 3분의 1 줄어든다','호크마가 시간을 되감을 때 힘을 덜 쓰는 법을 단테에게 가르쳐 주었다. 누구보다 많이 되감아 본 사람의 요령이다.'],
 kether:['버리지 않은 마음','마지막에 이 몸의 원래 주인과 마주할 때 도움이 되고, 결말 하나를 고를 수 있는 조건이 쉬워진다','본사의 관리자 아인은 자기가 버린 사람에게 돌아간 직원을 처음 보았다고 했다. 그 말을 기억해 두면, 나도 이 몸의 원래 주인을 피하지 않을 수 있다.']};
const TYN=['slash','pierce','blunt'];
/* 도서관에서 빌려 온 책: 이름, 덜 아프게 되는 공격, 몇 %, 어떤 책인가 */
const BOOK={
 bk_roland:['롤랑의 무기 설명서','slash',12,'롤랑이 해결사였을 때 쓰던 무기의 설명서다. 칼이 어디서 멈추는지 손글씨로 적혀 있다.'],
 bk_angela:['접대의 기록','blunt',12,'앤젤라가 손님들의 싸움을 적은 기록이다. 무거운 무기가 떨어지기 전에 어깨가 먼저 움직인다고 적혀 있다.'],
 bk_guest:['두 사람의 편지','pierce',12,'밀레나와 막스가 주고받은 편지를 묶은 책이다. 찌르는 말을 받아넘기는 법이 적혀 있다.'],
 bk_self:['14','pierce',8,'원래 주인이 버린 네 시간의 기억이다. 밀레나에게 배운, 몸을 피하는 법이 적혀 있다. 원래 주인을 만나면 돌려주기로 했다.']};
Object.assign(C,{
 lob:(G,k)=>!!G.flags['lo_'+k],
 lobN:G=>Object.keys(LOB).filter(k=>G.flags['lo_'+k]).length,
 /* 메뉴가 열렸는가. 두 장이 끝났거나, 메뉴가 먼저 있던 판에서 이미 쓰고 있었던 경우 */
 zoneOk:G=>!!(G.done.lobcorp||G.flags.zone_ok||G.fin==2),recOk:G=>!!(G.done.ruina||G.flags.rec_ok||G.fin==2),
 libN:(G,v)=>Object.values((G.rec||{}).done||{}).filter(x=>!v||x==v).length,
 books:G=>Object.keys(BOOK).filter(k=>G.flags[k]&&!(k=='bk_self'&&G.flags.ru_gone)).sort((a,b)=>BOOK[b][2]-BOOK[a][2]),
 book:G=>C.books(G).includes(G.hold)?G.hold:'',
 lend:(G,k)=>G.hold=!k||G.hold==k||!C.books(G).includes(k)?'':k,
 foeT:l=>TYN.filter(t=>l.some(f=>FOE[f].sk.some(s=>s.t==t)))});
{const val=C.val,ps=C.pass,rs=C.rest,ap=C.apply,bt=C.battle,st=C.settle,fl=C.fall_,re=C.recEnd;
 C.val=(G,k)=>k=='lob_n'?C.lobN(G):k=='lib_n'?C.libN(G):k=='back_n'?C.libN(G,2):k.startsWith('lob_')?C.lob(G,k.slice(4))?1:0:val(G,k);
 C.apDay=G=>C.lob(G,'malkuth')&&G.day%3==0?4:3;
 C.pass=(G,n)=>{const d=G.day,r=ps(G,n);if(!G.fin&&G.day>d)G.ap=C.apDay(G);return r};
 C.restH=G=>C.lob(G,'netzach')?.45:.3;
 /* 도와주겠다는 약속과 빌린 책은 얻은 자리에서 무엇이 좋아지는지까지 알려 준다. 처음 빌린 책은 바로 지닌다 */
 const ap0=ap;
 const CUT=[['sus','yesod'],['pain','tiphereth'],['ero','binah']];
 C.apply=(G,fx)=>{if(fx)for(const[k,s]of CUT)if(C.lob(G,s))fx=fx.replace(new RegExp('(^|,)'+k+'\\+(\\d+)','g'),(_,a,n)=>a+k+'+'+Math.max(1,Math.round(n*.75)));const had={...G.flags},r=ap0(G,fx);for(const k in LOB)if(G.flags['lo_'+k]&&!had['lo_'+k])r.push({x:`${CNAME['bu_'+k]||'아인'}의 도움: ${LOB[k][1]}`});for(const k in BOOK)if(G.flags[k]&&!had[k]){if(!C.book(G))G.hold=k;r.push({x:`책 ‘${BOOK[k][0]}’: 지니면 우리 편 모두 ${{slash:'참격',pierce:'관통',blunt:'타격'}[BOOK[k][1]]} 피해 -${BOOK[k][2]}%`})}return r};
 C.battle=(G,n,kn)=>{const B=bt(G,n,kn),k=C.book(G);
  if(k){const i=TYN.indexOf(BOOK[k][1]),m=1-BOOK[k][2]/100;for(const u of B.al)if(u.res){u.res=[...u.res];u.res[i]=+(u.res[i]*m).toFixed(2)}B.bk=k}
  if(n.t=='boss'&&!G.run&&!G.tl&&C.lob(G,'gebura'))for(const u of B.en)if(u.boss)u.hp=Math.max(1,Math.round(u.hp-u.max*.04));
  return B};
 C.settle=(G,B,n)=>{const p=G.pain,r=st(G,B,n);if(r.pain&&C.lob(G,'hokma')){r.pain=Math.round(r.pain*2/3);G.pain=clamp(p+r.pain,0,100)}return r};
 C.fall_=(G,k)=>{if(G.cnt['fall_'+k]&&C.lob(G,'chesed')&&!G.flags.ch_saved){G.flags.ch_saved=1;C.person(G,'hurt',k);return{fall:k,gone:false,ch:1}}return fl(G,k)};
 C.recEnd=(G,M,k,won)=>{const r=re(G,M,k,won);if(!won&&C.libN(G,2)%3==0)r.push({x:'앤젤라의 감사 편지가 왔다'},...C.apply(G,'sus-6,cred+2').filter(x=>x.x));return r}}
