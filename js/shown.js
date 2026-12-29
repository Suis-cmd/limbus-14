/* 보여 준 증거와 기억의 결과를 게임에 끼운다. 글은 shown1.js, shown2.js 에 있다.
   싸움: 그 사건의 다음 강적과 싸우는 중에 한 줄씩 나오고, 그때 효과가 난다. 버스: 사건을 마치고 버스로 돌아온 날 한꺼번에 본다 */
const SHOW={};
for(const l of SHOWN.join('\n').split('\n')){if(!l.trim())continue;const[k,w,t]=l.split('|'),m=t&&t.match(/^(.*) \{(.+)\}$/),id='cx_'+k,[a,f]=(w||'').split('@');
 if(!m||!C.scenes.o[id]||SHOW[id]||!['싸움','버스'].includes(a)||f&&!FOE[f])throw Error('보여 준 결과: '+l);SHOW[id]={k:a=='싸움'?'f':'b',foe:f||'',x:m[1],fx:m[2]}}
/* 싸움에서 나는 효과 */
const SHOW_FX={
 베기:(B,b)=>{b.hp=Math.max(1,b.hp-Math.round(b.max*.035))},
 흔들:(B,b)=>{for(const u of B.en)if(alive(u))E.buff(u,'pow',-2,1)},
 기세:B=>{for(const u of B.al)if(alive(u)&&!u.dan)E.buff(u,'pow',1,1)},
 숨:B=>{for(const u of B.al)if(alive(u))u.hp=Math.min(u.max,u.hp+Math.round(u.max*.08))},
 마음:B=>{for(const u of B.al)if(alive(u)&&!u.dan)u.sp=clamp(u.sp+8,-45,45)},
 막기:B=>{for(const u of B.al)if(alive(u))u.sh+=Math.round(u.max*.07)}};
const SHOW_SAY={베기:'강적의 체력이 줄었다.',흔들:'이번 턴 적의 위력이 2 줄어든다.',기세:'이번 턴 아군의 위력이 1 늘어난다.',숨:'모두의 체력이 조금 돌아왔다.',마음:'모두의 정신력이 8 올랐다.',막기:'모두가 보호막을 얻었다.'};
/* 보여 준 상대가 그사이 죽었으면 그 일은 일어나지 않는다. 홉킨스의 일은 죽은 뒤에도 서류로 남는다 */
C.showOk=(G,id)=>{const s=SHOW[id];if(!s)return false;if(id=='cx_m_root_hopkins')return true;const w=Object.keys(PPL).filter(k=>id.endsWith('_'+k)||id.includes('_'+k+'_')).sort((a,b)=>b.length-a.length)[0];return!w||!G.flags['dead_'+w]};
{const sh=C.show,bt=C.battle,st=C.settle,fl=C.flee,gm=E.gm,ar=C.arrive,ln=C.lines,fi=C.finish;
 C.show=(G,c,w,sc)=>{const r=sh(G,c,w,sc);if(typeof r=='string'&&SHOW[r]){G.shn=G.shn||[];if(!G.shn.some(x=>x[0]==r))G.shn.push([r,G.arc])}return r};
 /* 이 싸움에서 나올 줄. 넷까지. 적이 정해진 것은 그 적과 싸울 때만 */
 C.shownFor=(G,n)=>n.t!='boss'||G.run?[]:(G.shn||[]).filter(([i,a])=>{const s=SHOW[i];return s&&s.k=='f'&&a==G.arc&&(!s.foe||n.foes.includes(s.foe))&&C.showOk(G,i)}).map(x=>x[0]).sort((a,b)=>!!SHOW[b].foe-!!SHOW[a].foe).slice(0,4);
 /* 한 줄을 꺼내 효과를 내고 글을 돌려준다. 강적이 약해지거나 턴이 지날 때마다 하나씩 */
 const fire=B=>{if(!B||!B.shn||!B.shn.length||B.over)return'';const b=B.g&&B.g.u&&alive(B.g.u)?B.g.u:B.en.filter(alive).sort((x,y)=>(y.boss?1:0)-(x.boss?1:0)||y.max-x.max)[0];if(!b)return'';
  const q=Math.min(b.hp/b.max,B.turn>8?.45:B.turn>5?.65:B.turn>2?.85:1);if(q>B.shn[0][0])return'';const id=B.shn.shift()[1],s=SHOW[id];(B.shn_=B.shn_||[]).push(id);SHOW_FX[s.fx](B,b);return`${s.x} ${SHOW_SAY[s.fx]}`};
 C.battle=(G,n,kn)=>{const B=bt(G,n,kn),l=C.shownFor(G,n);if(l.length){B.shn=l.map((id,i)=>[[1.01,.85,.65,.45][i],id]);const x=fire(B);if(x)B.shx=x}return B};
 E.gm=(B,f,...a)=>{const r=gm(B,f,...a);if(f=='start'&&B&&B.shn){const x=fire(B);if(x)B.msg=x+(B.msg?' '+B.msg:'')}return r};
 const drop=(G,B)=>{if(B.shn_&&G.shn)G.shn=G.shn.filter(x=>!B.shn_.includes(x[0]))};
 C.settle=(G,B,n)=>{drop(G,B);return st(G,B,n)};C.flee=(G,B)=>{drop(G,B);return fl(G,B)};
 C.finish=(G,id)=>{const l=(G.shn||[]).filter(x=>x[1]==id&&SHOW[x[0]]&&SHOW[x[0]].k=='b').map(x=>x[0]);G.shn=(G.shn||[]).filter(x=>x[1]!=id);if(l.length)G.shb=[...(G.shb||[]),...l];return fi(G,id)};
 /* 한 번에 셋까지. 남은 것은 다음에 돌아온 날 이어진다 */
 C.arrive=G=>{const r=ar(G);if(r||G.fin||!(G.shb||[]).length)return r;G.shv=G.shb.filter(i=>C.showOk(G,i)).slice(0,3);G.shb=G.shb.filter(i=>C.showOk(G,i)&&!G.shv.includes(i));return G.shv.length?[{s:'scene',id:'shown'},{s:'hub'}]:r};
 C.scenes.o.shown=[C_line('!bus'),C_line('버스에 조용한 날이 하루 있었다.')];C.scenes.ids.push('shown');
 C.lines=(G,id)=>id!='shown'||!G||!(G.shv||[]).length?ln(G,id):C.drive(G,[C_line('!bus'),...G.shv.map(i=>C_line(SHOW[i].x+' {'+SHOW[i].fx+'}'))])}
