/* 선택의 결과를 게임에 끼운다. ECHO(echo1.js, echo2.js)의 선택지마다 표시 e_장면_번호 를 남기고,
   바로 뒤에 그 선택지만의 글을, 며칠 뒤 버스에 돌아왔을 때 그 선택이 낳은 일을 보여 준다. */
C.ECO={};
{const add=(id,n,now,late)=>{const L=C.scenes.o[id];let hit=0;for(let i=0;i<L.length&&!hit;i++)if(L[i].k=='ch'){let j=i;while(L[j]&&L[j].k=='ch')j++;const cs=L.slice(i,j),want=ECHO_AT[id]||0;if(want&&!cs.some(c=>c.x.includes(want))){i=j;continue}
  const c=cs[n],key='e_'+id+'_'+n;if(!c||c.to)throw Error('선택의 결과: 없는 선택지 '+key);c.fx=[c.fx,key].filter(Boolean).join(',');
  if(now){const ls=now.split(' / ').map((x,q)=>{const l=C_line(x);if(q)l.on=1;l.w=l.w?key+'&'+l.w:key;return l});L.splice(j+(L[j-1].ec||0),0,...ls)}
  if(late){const l=C_line(late),s='eco_'+id+'_'+n;C.scenes.o[s]=[C_line('!bus'),l.w?{...l,w:''}:l];C.scenes.ids.push(s);C.ECO[key]={s,c:l.w||'',d:id.startsWith('t_')?4:3}}hit=1}
  if(!hit)throw Error('선택의 결과: 자리 없음 '+id)};
 let ids=[];for(const l of ECHO.join('\n').split('\n')){const s=l.trim();if(!s)continue;if(s[0]=='#'){const k=s.slice(1);ids=k.endsWith('*')?C.scenes.ids.filter(x=>x.startsWith(k.slice(0,-1))):[k];if(!ids.length||!C.scenes.o[ids[0]])throw Error('선택의 결과: 없는 장면 '+k);continue}
  const m=s.match(/^(\d) ~ (.*?) ~ ?(.*)$/);if(!m)throw Error('선택의 결과: 줄 '+s);for(const id of ids)add(id,+m[1],m[2],m[3])}}
/* 그 뒤에 새로 움직이는 사람이 이미 죽었거나 떠났으면 그 일은 일어나지 않는다 */
for(const[k,l]of Object.entries({rd_lucio_1:['lucio'],rd_demian_1:['demian'],rd_doh_1:['doh'],rd_mid_2:['muk'],ph_in_3:['aengdu'],cu_shoes_no_0:['hohen'],cu_shoes_no_1:['hohen'],lk_casino_a_maro_0_1:['maro'],lk_kcorp_b_dongrang_0_1:['dongrang','dongbaek'],lk_hong_a_seol_0_0:['seol'],lk_hong_a_xiren_0_1:['xiren'],lk_library_a_roland_0_0:['roland'],lk_library_a_roland_0_1:['roland'],lk_umida_a_olga_0_0:['olga'],lk_umida_a_olga_0_1:['olga'],lk_tower_a_aengdu_0_1:['aengdu'],lk_tower_a_sinclair_0_1:['aengdu'],lk_checkup_a_hohen_0_1:['hohen'],lk_night_a_wei_0_0:['wei','xichun'],lk_skein_a_allen_0_0:['allen']})){const e=C.ECO['e_'+k];if(!e)throw Error('선택의 결과: 사람 조건 '+k);for(const p of l){if(!PPL[p])throw Error('사람 '+p);if(!e.c.includes(p))e.c+=(e.c?'&':'')+`!dead_${p}&!gone_${p}`}}
{const ap=C.apply,ar=C.arrive,bt=C.battle,st=C.settle,fl=C.flee;
 C.apply=(G,fx)=>{if(!fx||!/(^|,)(e_\w+|edge[+-]\d+)/.test(fx))return ap(G,fx);const out=[],rest=[];
  for(const f of fx.split(',')){const m=f.match(/^edge([+-]\d+)$/);if(m){const v=+m[1];G.edge=clamp((G.edge||0)+v,-10,15);out.push({x:v>0?`다음 강적의 시작 체력 ${v}% 감소`:`다음 강적의 시작 체력 ${-v}% 증가`,bad:v<0})}
   else if(f.startsWith('e_')&&/_\d$/.test(f)){const b=f.slice(0,-1);for(const k in G.flags)if(k.startsWith(b)&&k.length==f.length)delete G.flags[k];G.flags[f]=1;if(C.ECO[f]){G.eco=G.eco||{};for(const k in G.eco)if(k.startsWith(b)&&k.length==f.length)delete G.eco[k];G.eco[f]=G.day+C.ECO[f].d}}
   else rest.push(f)}
  return[...(rest.length?ap(G,rest.join(',')):[]),...out]};
 /* 버스에 돌아올 때마다 때가 된 결과를 오래된 것부터 둘까지. 관련된 사람이 이미 없으면 그 일은 일어나지 않는다 */
 C.ecoTurn=G=>{if(G.fin||!G.eco)return[];const l=Object.keys(G.eco).filter(k=>G.eco[k]<=G.day).sort((a,b)=>G.eco[a]-G.eco[b]),r=[];for(const k of l){const e=C.ECO[k];if(e&&r.length>=2)break;delete G.eco[k];if(e&&C.test(G,e.c))r.push({s:'scene',id:e.s})}return r};
 /* 예전 판에서 헤르만을 만나는 장면이 건너뛰어진 저장: 빠진 일을 버스에서 이어 본다 */
 C.arrive=G=>{if(!G.fin&&G.done.d02=='done'&&!G.flags.met_hermann&&!(G.own.d02=='us')){if(!G.own.d02)C.own(G,'d02','hermann');return[{s:'scene',id:'c1_late'},{s:'hub'}]}const r=ar(G);if(r||G.fin)return r;const l=C.ecoTurn(G);return l.length?[...l,{s:'hub'}]:null};
 C.battle=(G,n,kn)=>{const B=bt(G,n,kn);if(G.edge&&n.t=='boss'&&!G.run){for(const u of B.en||[])if(u.boss)u.hp=Math.min(u.max,Math.max(1,Math.round(u.hp*(1-Math.max(0,G.edge)/100)))),G.edge<0&&(u.max=Math.round(u.max*(1-G.edge/100)),u.hp=Math.round(u.hp*(1-G.edge/100)));B.edge=G.edge}return B};
 C.settle=(G,B,n)=>{if(B.edge)G.edge=0;return st(G,B,n)};C.flee=(G,B)=>{if(B.edge)G.edge=0;return fl(G,B)}}
