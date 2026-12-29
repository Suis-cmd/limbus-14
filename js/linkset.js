/* 갈래끼리 잇기의 규칙. 사건으로 떠날 때, 앞에서 고른 것 때문에 버스에서 벌어지는 일을 둘까지 도착 장면 앞에 넣는다. 한 회차에 한 번씩만 나온다 */
{const dp=C.depart;C.depart=G=>{const q=dp(G),id=G.arc,i=q.findIndex(s=>s.s=='scene'&&ARC[id]&&s.id==ARC[id].intro);if(i<0||G.fin||ARC[id].late)return q;
 const l=LINK.filter(x=>x.a==id&&!G.seen[x.id]&&C.test(G,x.c)).slice(0,2);for(const x of l)G.seen[x.id]=1;q.splice(i,0,...l.map(x=>({s:'scene',id:x.id})));return q}}
/* 소냐가 아는 사람들을 먼저 데려온 덕에 광장을 막는 사람이 줄어든다 */
SHIFT.push({a:'timetax.yuroT',c:'lk_yuro',f:['yuroT','yuroT'],x:'소냐가 먼저 데려간 사람 하나가 무기를 내려놓고 밥을 먹고 있었다.'});
/* 마지막 날 문 앞에 돌아온 일들(last.js). 사건이 여럿이면 회차마다 다른 것이 나오도록 차례를 돌린다 */
C.lastPick=G=>{const h=(G.loop||0)*7+(G.name||'').length*3+(G.dev||0),l=LAST.filter(x=>C.test(G,x[0])),r=a=>{const i=a.length?h%a.length:0;return[...a.slice(i),...a.slice(0,i)]};return[...r(l.filter(x=>!x[3])).slice(0,2),...r(l.filter(x=>x[3])).slice(0,3)]};
{const ar=C.arrive,li=C.lines;
 C.arrive=G=>{const q=ar(G);if(!q||!G.fin||!q.some(s=>s.id==ARC.fin.intro)||G.lpk)return q;const p=C.lastPick(G);if(!p.length)return q;G.lpk=p.map(x=>x[0]);if(p.some(x=>x[3]))G.flags.last_good=1;const i=q.findIndex(s=>s.s=='map');q.splice(i<0?q.length:i,0,{s:'scene',id:'fin_link'});return q};
 C.lines=(G,id)=>{const L=li(G,id);if(id!='fin_link')return L;const p=(G.lpk||[]).map(c=>LAST.find(x=>x[0]==c)).filter(Boolean);return L.flatMap(l=>l.x=='*links'?p.map(x=>C_line(`${x[1]} {${x[2]}}`)):[l])}}
