/* 거울 너머 두 장의 규칙: 언제 버스에서 전조가 일어나는지, 강적, 뒷이야기, 예전 저장 옮기기 */
{const ar=C.arrive,G0=C.fresh,fx=C.fix,has=(G,k)=>G.flags[k],PRE=[['mb_s1',7],['mb_s2',13],['mb_s3',20]];
 C.fresh=()=>({...G0(),cv:6});
 /* 새벽 네 시의 거울. 한 장면씩, 사이를 사흘 넘게 둔다. 원래 이야기의 편지나 추궁보다 먼저 본다 */
 C.mirrorPre=G=>{if(G.fin||G.day>=END_DAY||G.arc||!G.done.d02)return'';const s=G.seen,go=k=>{s[k]=1;G.mbd=G.day;return k},gap=G.day-(G.mbd||-9)>(G.day>=26?0:2);if(!gap)return'';
  if(!G.done.lobcorp&&!has(G,'mb_call')&&(s.mb_s1||G.day<44)){const n=PRE.find(([k])=>!s[k]);if(n&&G.day>=n[1])return go(n[0])}
  if(G.done.lobcorp&&!G.done.ruina&&!s.ru_s1&&G.day>=36&&G.day<=78&&G.day>=(G.mbl||0)+4)return go('ru_s1');return''};
 C.arrive=G=>{if(G.done.lobcorp&&!G.mbl)G.mbl=G.day;const k=C.mirrorPre(G);return k?[{s:'scene',id:k},{s:'hub'}]:ar(G)};
 /* 판 6: 마지막 날에 칸이 하나 늘었고, 부장의 도움과 책이 이야기의 결과로 바뀌었다.
    예전에 이미 얻은 도움은 그대로 옮기고, 쓰던 메뉴는 열어 둔다. 이미 늦은 저장에는 새 장이 열리지 않고 벌도 없다 */
 C.fix=g0=>{if((g0.cv||0)>=6)return C.whole(g0);const r={...fx(g0),cv:6};r.flags={...r.flags};if(!r.run&&r.col>=0&&FORK6[r.arc])for(const i of FORK6[r.arc])if(r.col>=i)r.col++;
  const se=(r.ab||{}).se||{};for(const k in se)if(se[k]&&LOB[k])r.flags['lo_'+k]=1;
  if((r.rec||{}).hold&&!r.flags.bk_roland){r.flags.bk_roland=1;r.hold='bk_roland'}
  if((r.day||1)>=48||(r.ab||{}).n||(r.seen||{}).zone_in)r.flags.zone_ok=1;if((r.day||1)>=48||Object.keys((r.rec||{}).done||{}).length||(r.seen||{}).recep_in)r.flags.rec_ok=1;return r}}

/* 강적 다섯 */
{const W=(id,as,n,rule,o)=>{FOE[id]={...MKF(id,n,{boss:1,...o}),look:as};GIM[id]=RT(rule,n)};
W('mb_nothing','ab_nothing','아무 것도 없는','seventh',{hp:420,sin:'glut',t:'slash',sig:'목소리 흉내',names:['가죽 뒤집어쓰기','문틈으로 뻗은 손'],pw:2});
W('mb_gebura','bu_gebura','게부라','counter',{hp:450,sin:'wrath',t:'slash',sig:'이번에는 늦지 않는다',names:['대검 끌기','차단문 내려찍기'],pw:2});
W('ru_self','origin','책 속의 14호','echo',{hp:470,sin:'sloth',t:'blunt',sig:'넷에서 닫히는 문',names:['문손잡이 붙들기','뒷걸음질'],pw:3});
W('ru_milena','milena','밀레나','mercy',{hp:400,sin:'pride',t:'blunt',sig:'일곱까지 세기',names:['목발 후려치기','격리 절차'],pw:3});
W('ru_max','max','막스','quiet',{hp:450,sin:'gloom',t:'pierce',sig:'태우지 못한 편지',names:['종이 모서리','외운 문장'],pw:3})}

/* 뒷이야기 */
EPI.milena=[['e_late','거울 너머에서 우체국을 한다. 새 직원은 커피를 잘 탄다. 컵은 아직도 두 손으로 든다.'],['ru_give','얇은 책을 우체국 책장에 꽂아 두었다. 마지막 장은 누가 와서 쓸 때까지 비워 둔다.'],['ru_burn','우체국에서 일한다. 새벽 네 시에 깨는 날이면 일곱까지 세고 다시 잔다. 화를 낼 상대가 없다는 것이 가끔 섭섭하다.'],['ru_used','답장을 기다린다. 책에 적어 보낸 말이 전해졌는지 우리에게 한 번 물었고, 우리는 대답하지 못했다.']];
EPI.max=[['ru_along','원래 주인과 편지를 주고받는다. 첫 답장은 네 장이었고, 그중 세 장이 미안하다는 말이었다.'],['ru_burn','밀레나의 편지는 여전히 태우지 않는다. 책을 태운 날 이야기는 편지 가방 맨 밑에 넣어 두었다.'],['ru_give','편지와 얇은 책을 한 권으로 묶었다. 같은 날 아침이 두 사람의 글씨로 나란히 적혀 있다.']];

/* 카드마다 누구에게 보여 주면 좋을지 */
for(const l of `m_bfifty 내일을 계획하는 부장에게 말해 주면 사람들을 내보낼 준비를 할 것이다. 사람이 죽는 것을 견디지 못하는 관리자와, 이 회사를 아는 수감자도 있다.
m_bnoth 문 앞을 지키는 징계팀의 부장이 알아야 한다. 목소리에 속기 쉬운 어린 수감자와, 거울을 만든 수감자에게 말해도 된다.
e_mlog 사람을 두고 도망친 이야기를 그냥 넘기지 못할 수감자가 있다. 기록을 적었다가 지운 부장도 알고 있을 것이다.
e_mcup 상담실에 찻잔을 두 개 놓는 부장이 이 컵을 안다. 남을 잘 챙기는 수감자도 이름표를 알아볼 것이다.
e_mcup@ruina 이 컵에 이름표를 붙인 사람, 또는 그 사람의 편지를 전부 외운 친구에게 보여 주자.
e_mrule 빨간 줄을 그은 사람에게 물어보자. 문 앞에 설 부장과, 규정을 따지는 수감자에게 보여 줘도 된다.
e_mconc 콘크리트를 붓는 부장이 보아야 한다. 확인하지 않은 보고서를 싫어하는 군인 출신 수감자도 있다.
w_mcount 소리를 가만히 듣는 거울의 발명가와, 어릴 때 갇혀 본 적이 있는 수감자에게 말해 주자.
w_mcount@ruina 이 버릇의 주인, 또는 어릴 때 함께 술래잡기를 한 친구에게 말해 보자.
m_vrol 이 비밀에 얽힌 두 사람이 모두 이곳에 있다. 누구에게 말하는지에 따라 전혀 다른 일이 생길 것이다. 단테와 의논할 수도 있다.
e_vled 규칙을 있는 그대로 읽는 수감자에게 물어보자. 이 장부를 몰래 고칠 수 있는 사서도 있다.
e_vflour 발자국을 쫓을 줄 아는 군인 출신 수감자와, 이 냄새를 어릴 때부터 맡은 수감자가 있다.
e_vring 반지의 주인에게 돌려주자. 아니면 그 사람을 매일 보면서도 이 일을 모르는 관장에게 보여 줄 수도 있다.
w_vburn 이 말을 한 본인에게 그대로 돌려주자.`.split('\n')){const i=l.indexOf(' ');CLUE[l.slice(0,i)]=l.slice(i+1)}
