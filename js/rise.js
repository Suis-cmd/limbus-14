/* 직책 승진: 인격을 입은 채 싸우면 거울 저쪽의 나에게도 공이 쌓이고, 그곳 사람들이 다음 자리를 말하러 온다.
   적을 이겨 바로 앉는 길은 그대로 있다. 이쪽은 느린 대신, 물듦과 기술을 그대로 안고 올라간다 */
const RUNG={};
for(const l of `kurokumo kurovice kuroboss
blade salsu bladehead
liu liu4 liu4h fistdir
seven seven4 seven4h
warp warp3 cleaner
dieci dieci4 dieci4h
tcorp tcorp3 tcorp3s
zwei zwei4 zwei3
middle bigbro ricardo
ncorp nmid nbig kromer
thumb soldato2 capo underboss
index proxy prescript
ring docent maestro
rabbit rabbitcap rfourth
pequod harpoon mate ahab
rose roseboss`.split('\n')){const[b,...a]=l.split(' ');RUNG[b]=[b,...a.map(x=>'s_'+x)];for(const f of RUNG[b]){if(!MIRROR[f])throw Error('사다리 '+f);if(f!=b&&!C.scenes.o['pr_'+f.slice(2)])throw Error('승진 장면 '+f)}}
/* 승진으로만 앉는 자리의 단서: 어느 자리에서 올라가는지 그대로 알려 준다 */
for(const b in RUNG)RUNG[b].forEach((f,i)=>{if(i&&SEAT[f].how=='r'){const n=C.facN(RUNG[b][i-1]).trim();SEAT[f].hint=`‘${n}’ 인격을 입고 싸우며 공을 쌓아 승진한다.`}});
for(const f in SEAT)if(SEAT[f].how=='r'&&!Object.values(RUNG).some(l=>l.includes(f)))throw Error('사다리에 없는 자리 '+f);
/* 오를 자리의 급마다 필요한 [공, 레벨] */
const RISE={2:[6,4],3:[14,8],4:[24,13],5:[36,17]};
C.RISEW=5;
C.rungOf=f=>Object.keys(RUNG).find(b=>RUNG[b].includes(f))||'';
/* 지금 입은 자리 바로 위. 꼭대기거나 사다리가 없는 자리면 null */
C.rise=(G,p=E.proj(G))=>{const b=p&&C.rungOf(p.fac);if(!b)return null;const i=RUNG[b].indexOf(p.fac),to=RUNG[b][i+1];if(!to)return null;const[m,lv]=RISE[SEAT[to].t],half=(G.sees||{})[to]||(G.open||[]).includes(to),n=half?Math.ceil(m/2):m,v=Math.min(n,(G.merit||{})[b]||0),wait=G.fin!=2&&((G.risew||{})[b]||0)>G.day;return{b,to,v,n,lv,wait,ok:v>=n&&G.lv>=lv&&!wait}};
/* 어느 편의 사람인가: 그 편을 베면 공이 깎이고, 앙숙을 베면 더 인정받는다 */
C.rungCamp=b=>SWAY[RUNG[b][1]][0];
C.merit=(G,n,o={})=>{const p=E.proj(G),b=p&&C.rungOf(p.fac);if(!b)return 0;const c=C.rungCamp(b),l=n.foes.map(f=>FCAMP[f]).filter(Boolean),big=n.foes.some(f=>FOE[f].boss);
 let v=big?3:1;if(l.includes(c))v=o.peace||o.pass?2:-3;else if(l.some(x=>C.feud(c,x)))v+=big?2:1;const m=G.merit=G.merit||{};m[b]=clamp((m[b]||0)+v,0,99);return v};
C.riseGo=G=>{const r=C.rise(G);if(!r||!r.ok)return[];delete G.flags.pr_a;delete G.flags.pr_b;const q=[];if(!G.flags.rose_){G.flags.rose_=1;q.push({s:'scene',id:'pr_first'})}return[...q,{s:'scene',id:'pr_'+r.to.slice(2)},{s:'rise',b:r.b,to:r.to}]};
/* 장면이 끝난 뒤. 받았으면 입고 있던 인격이 그 자리에서 새 직책이 된다. 물러났으면 공이 깎이고 며칠 뒤 다시 부른다 */
C.riseEnd=(G,s)=>{const yes=G.flags.pr_a,p=E.proj(G),m=G.merit=G.merit||{};delete G.flags.pr_a;delete G.flags.pr_b;const l=RUNG[s.b],from=l[l.indexOf(s.to)-1];if(!p||p.fac!=from)return'';
 if(!yes){m[s.b]=Math.floor((m[s.b]||0)*.7);(G.risew=G.risew||{})[s.b]=G.day+C.RISEW;return''}
 const a=MIRROR[from],b=MIRROR[s.to],d=C.draft(G,s.to);if(a.r.some(r=>p.n==C.facN(from,r))||p.n==FACTION[from].n)p.n=d.n;
 const o=C.draft(G,from).look;p.look={...p.look};for(const k in d.look)if(p.look[k]===undefined||p.look[k]==o[k])p.look[k]=d.look[k];if(p.wp==a.w)p.wp=b.w;
 p.fac=s.to;p.sk=p.sk.map((k,i)=>{k=E.clone(k);if(i==2)k.sin=b.s[2];k=E.trim(k,i,G.lv,p.fac);return i<2?E.grow(k,E.bud(i,G.lv,p.fac)):k});if(p.weak==p.sk[1].sin)p.weak=d.weak;
 for(const t of['stain','swy']){const x=G[t];if(x&&x[from]!==undefined){x[s.to]=Math.max(x[from],x[s.to]||0);delete x[from]}}
 G.open=G.open||[];if(!G.open.includes(s.to))G.open.push(s.to);m[s.b]=0;return s.to};
if(typeof module!='undefined')module.exports={RUNG,RISE};
