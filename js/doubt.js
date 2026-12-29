/* 의심: 빙의자라는 것을 들킬 위험. 30, 55, 80 을 처음 넘은 뒤 버스에 돌아오면 추궁 장면(sus1~sus3)이 한 번씩 나온다.
   높을수록 단테를 설득하기도, 행선지를 바꾸기도 어려워진다. 정체를 스스로 밝힌 뒤(confess)에는 더 오르지 않는다 */
C.susLv=G=>G.flags.confess?0:G.sus>=80?3:G.sus>=55?2:G.sus>=30?1:0;
{const HP=[0,5,11,18],ar=C.arrive,hd=C.heard,nd=C.need2,ap=C.apply;
 C.heard=(G,o)=>{const p=HP[C.susLv(G)];if(!p)return hd(G,o);const c=G.cred;G.cred=(c||0)-p;try{return hd(G,o)}finally{G.cred=c}};
 C.need2=(G,id)=>nd(G,id)+[0,3,6,10][C.susLv(G)];
 C.apply=(G,fx)=>{if(!fx||!G.flags.confess||!/(^|,)sus\+/.test(fx))return ap(G,fx);const f=fx.split(',').filter(x=>!/^sus\+/.test(x.trim())).join(',');return f?ap(G,f):[]};
 /* 의심 때문에 막힌 것이라면 까닭을 그렇게 알려 준다 */
 const lk=C.lock;C.lock=(G,o)=>{const k=lk(G,o);return k&&k==AG&&C.susLv(G)&&hd(G,o)?'사람들이 나를 의심하고 있어서, 단테가 내 말만 듣고 정할 수 없다. 의심을 낮추거나 단테의 신뢰를 더 얻어야 한다':k};
 const AG='단테가 바라는 것과 달라서 할 수 없다. 단테의 신뢰나 신용이 더 필요하다';
 /* 지시서와 다른 곳으로 가자고 하면 의심하는 사람이 먼저 막아선다 */
 const mt=C.meet,ST=['','이스마엘| 잠깐만요. 지난번에도 $N 말대로 움직였잖아요. 이번에는 왜 그쪽이어야 하는지부터 듣고 정해요.','오티스| 관리자님, 또 저자의 말로 길을 바꾸시는 겁니까. 저자가 적이라면 이것이 바로 함정입니다. 근거부터 받으십시오.','베르길리우스| 네가 가자고 하는 것만으로도 그쪽에 가지 않을 이유가 된다. 그래도 가야 한다면, 여기 있는 모두를 납득시켜라.'];
 C.meet=(G,id)=>{const L=mt(G,id),v=C.susLv(G);if(!v||id==C.order(G))return L;const i=L.findIndex(l=>/지시서/.test(l.x||''));if(i>=0)L.splice(i+1,0,C_line(ST[v]));return L};
 /* 한 번에 두 단계를 넘었으면 낮은 단계부터 하나씩. 이미 지나간 단계는 다시 묻지 않는다 */
 C.arrive=G=>{const r=ar(G);if(r||G.fin)return r;const n=G.susSeen||0;if(C.susLv(G)>n){G.susSeen=n+1;return[{s:'scene',id:'sus'+(n+1)},{s:'hub'}]}return null}}
