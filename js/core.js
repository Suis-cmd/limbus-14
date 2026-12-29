/* 진행 규칙: 저장 상태, 장면 해석, 성장, 파편. 화면 없이 동작한다 */
const C={};
C.scenes=(()=>{const o={};let id;for(const l of STORY.join('\n').split('\n')){const s=l.trim();if(!s)continue;if(s[0]==':'){id=s.slice(1);if(o[id])throw Error('장면 겹침 '+id);o[id]=[]}else o[id].push(C_line(s))}for(const[s,a,x]of GRAFT){const L=o[s],i=L?L.findIndex(l=>[l.who,l.x].filter(Boolean).join('| ').includes(a)||l.k=='bg'&&a=='!'+l.v):-1;if(i<0)throw Error('끼울 자리 '+s+' '+a);let j=i+1;L.splice(j,0,...x.split('\n').map(C_line))}
 for(const[s,a,x]of WILL){const L=o[s];if(!L)throw Error('단테의 뜻: 없는 장면 '+s);const l=L.map((c,i)=>c.k=='ch'&&c.x.includes(a)?i:-1).filter(i=>i>=0);if(l.length!=1)throw Error('단테의 뜻 '+l.length+'곳 '+s+' '+a);const d=L[l[0]];let i=l[0],j=l[0];while(i&&L[i-1].k=='ch')i--;while(L[j+1]&&L[j+1].k=='ch')j++;d.dan=1;for(let k=i;k<=j;k++)if(L[k]!==d){L[k].dw=d;if(!d.w)L[k].fx=[L[k].fx,'arg+1'].filter(Boolean).join(',')}d.fx=[d.fx,'arg-1'].filter(Boolean).join(',');const t=C_line(`단테| 〈${x}〉`);if(d.w)t.w=d.w;L.splice(i,0,t)}
 return{o,ids:Object.keys(o)}})();
/* [조건] 을 앞에 붙이면 그 줄은 조건이 맞을 때만 나온다 */
function C_line(s){let m;
 /* 대사와 서술 끝의 {효과} 는 그 줄을 보여 준 다음 적용한다 */
 if(!/^[\[!>{@?]/.test(s)&&(m=s.match(/^(.*\S) ?\{([^}]*)\}$/)))return{...C_line(m[1]),fx:m[2]};
 if(s[0]=='['){m=s.match(/^\[([^\]]+)\] (.+)$/);if(!m)throw Error('줄 '+s);const l=C_line(m[2]);l.w=m[1];return l}
 if(s[0]=='!')return{k:'bg',v:s.slice(1)};
 if(s[0]=='=')return{k:'sys',x:s.slice(1).trim()};
 if(s[0]=='>')return{k:'go',to:s.slice(1)};
 if(s[0]=='{')return{k:'fx',fx:s.slice(1,-1)};
 if(s[0]=='@'){m=s.match(/^@(.+?) >(\w+)$/);return{k:'if',c:m[1],to:m[2]}}
 if(s[0]=='?'){m=s.match(/^\?([?KET]) (.*)$/);let x=m[2],o={k:'ch',t:m[1]};x=x.replace(/ >(\w+)$/,(_,a)=>(o.to=a,''));x=x.replace(/ ?\{([^}]*)\}$/,(_,a)=>(o.fx=a,''));x=x.replace(/ ?\[([^\]]*)\]$/,(_,a)=>(o.c=a,''));o.x=x.trim();return o}
 if(m=s.match(/^([^|]{1,12})\| (.*)$/))return{k:'say',who:m[1],x:m[2]};
 return{k:'nar',x:s}}
/* 갈래가 끝나고 이어지는 장면. 갈래 끝에 > 가 없으면 여기에 적어야 뒷장면이 나온다 */
C.fall={p0b:'p0c',p1a:'p1b',c1_save:'c1_herm',o_end_m:'o_end_z',a_end_s:'a_end_z',g_dr_save:'g_dr_end',l_ric_s:'l_ric_z',l_end_s:'l_end_a',w_end_s:'w_end_z',s_vend_l:'s_vend_z',s_end_l:'s_end_z',z_end:'z_end_w',z_end_f:'z_end_z',z_waltz:'z_out',r_end_both:'r_end_z',e_end_s:'e_end_z',c2_boss_a:'c2_boss_b',xv_end_home:'xv_end_z',xg_end:'xg_end_b',xu_end:'xu_end_l',xj_end_w:'xj_end_z'};
C.on=(G,l)=>!l.w||C.test(G,l.w);

C.fresh=()=>({v:3,day:1,cred:30,dev:0,own:{},done:{},got:{},wh:{},hurt:{},aid:{},cnt:{},news:[],arc:'',at:'d4',shift:{},fin:0,t:0,name:'',look:null,fac:'lcb',wp:'sword',def:'guard',stat:{hp:4,spd:4,sp:4},weak:'sloth',sk:[],lv:1,exp:0,on:[],bag:[],resid:0,sus:5,pain:0,trust:{},flags:{},col:-1,run:null,ap:3,party:['faust','heath','yisang'],cond:{},deaths:{},seen:{},screen:'title',diff:1,eroSeen:0,mirror:0,proj:[],pon:'',kills:{},loop:0,past:null,tale:{},bt:'',tl:'',hid:{},deeds:{},idn:{},idu:{},cd:{},cdr:{},lk:{},cv:5});
C.slots=G=>3+(G.lv>=4?1:0)+(G.lv>=7?1:0);
C.ero=G=>clamp(G.resid+G.on.reduce((s,x)=>s+C.shardEro(x),0),0,100);
C.shardEro=s=>Math.round(SHARD[s.id].ero*(1+(s.g-1)*.3));
C.crew=G=>Object.keys(SINNER).reduce((s,k)=>s+(G.trust[k]||0),0);
C.domi=G=>[...G.on].sort((a,b)=>C.shardEro(b)-C.shardEro(a))[0];
C.need=lv=>Math.round(34+lv*16+lv*lv*2.2);
C.addExp=(G,n)=>{let up=0;G.exp+=n;while(G.exp>=C.need(G.lv)&&G.lv<20){G.exp-=C.need(G.lv);G.lv++;up++}return up};
/* 이름 뒤에 괄호가 붙으면 괄호 앞 글자로 조사를 고른다. ‘으로/로’는 ㄹ 받침을 모음처럼 다룬다 */
C.josa=(n,a,b)=>{const m=n.replace(/\s*\([^)]*\)$/,'')||n,c=m.charCodeAt(m.length-1)-44032;const has=c>=0&&c<11172?c%28>0&&!(/으로$/.test(a)&&c%28==8):/[lmnr0136-8]$/i.test(m);return n+(has?a:b)};
C.text=(G,x)=>{const d=C.domi(G),n=G.name||'나';return x.replace(/\$은/g,C.josa(n,'은','는')).replace(/\$이/g,C.josa(n,'이','가')).replace(/\$을/g,C.josa(n,'을','를')).replace(/\$과/g,C.josa(n,'과','와')).replace(/\$아/g,C.josa(n,'아','야')).replace(/\$N/g,n).replace(/\$S/g,()=>{const f=C.seatOn(G);return f?SEAT[f].n:'거울 속 나'}).replace(/\$D/g,(G.last||{}).day||1).replace(/\$K/g,((G.last||{}).fell&&FOE[G.last.fell]||{n:'이름 모를 것'}).n).replace(/\$V/g,d?SHARD[d.id].voice.replace(/\.$/,''):'비켜').replace(/\$L/g,d?SHARD[d.id].life:'살아 본 적 없는 나')};
C.val=(G,k)=>k.startsWith('p.')?G.past&&G.past[k.slice(2)]?1:0:k=='loop'?G.loop:k.startsWith('at_')?G.at==k.slice(3)?1:0:k.startsWith('rec_')?((G.rec||{}).done||{})[k.slice(4)]?1:0:k.startsWith('done_')?G.done[k.slice(5)]=='done'?1:0:k.startsWith('over_')?G.done[k.slice(5)]?1:0:k.startsWith('own_')?G.own[k.slice(4)]=='us'?1:0:k.startsWith('arc_')?G.arc==k.slice(4)?1:0:k.startsWith('with_')?G.party.includes(k.slice(5))?1:0:k=='ero'?C.ero(G):k=='crew'?C.crew(G):k=='sus'?G.sus:k=='pain'?G.pain:k=='lv'?G.lv:k=='day'||k=='cred'||k=='dev'?G[k]:k=='ours'?C.ours(G):k=='herm'?C.owned(G,'hermann'):k=='allies'?C.allies(G).length:k.startsWith('cnt.')?G.cnt[k.slice(4)]||0:PPL[k]?(C.up(G,k)?1:0):k.startsWith('hurt_')?(C.hurtNow(G,k.slice(5))?1:0):k.startsWith('trust.')?G.trust[k.slice(6)]||0:k.startsWith('cd.')?(G.cd||{})[k.slice(3)]?1:0:k.startsWith('camp_')?C.camp(G)==k.slice(5)?1:0:k.startsWith('voice_')?C.voice(G)==k.slice(6)?1:0:k.startsWith('as_')?C.seatOn(G)=='s_'+k.slice(3)?1:0:G.flags[k]?1:0;
C.test=(G,c)=>!c||c.split('&').every(p=>{const m=p.match(/^([\w.]+)(>=|<)(\d+)$/);if(m){const v=C.val(G,m[1]);return m[2]=='<'?v<+m[3]:v>=+m[3]}return p[0]=='!'?!C.val(G,p.slice(1)):!!C.val(G,p)});
/* 왜 고를 수 없는지는 까닭만 말하고, 얼마가 모자란지는 말하지 않는다 */
/* 단테의 뜻과 다른 일을 하려면 단테가 내 말을 들어 줘야 한다. 신용과 단테의 신뢰를 보고, 근거가 있으면(기억, 신뢰, 앞서 알아낸 것) 더 잘 듣는다.
   G.arg: 단테의 뜻을 거스른 횟수. 거스를수록 다음번에는 설득하기 어렵고, 단테의 뜻을 따르면 줄어든다 */
C.HEAR=45;
C.heard=(G,o)=>(G.cred||0)+(G.trust.dante||0)*4+(o.t!='?'||o.w||o.c?15:0)>=C.HEAR+(G.arg||0)*13;
C.against=(G,o)=>!!o.dw&&C.on(G,o.dw)&&!C.lock(G,o.dw);
C.OKD=['〈…알았어. 이번에는 $N 말대로 하자.〉','〈그렇게까지 말한다면 믿어 볼게.〉','〈내 생각과는 다르지만, 좋아. 그렇게 하자.〉','〈$N에게 생각이 있는 거지? 그럼 맡길게.〉'];
C.okLine=o=>({k:'say',who:'단테',x:C.OKD[[...o.x].reduce((n,c)=>n+c.charCodeAt(0),0)%C.OKD.length]});
C.lock=(G,o)=>{const k=C.lock0(G,o);return k||(C.against(G,o)&&!C.heard(G,o)?(G.arg||0)>1?'단테가 들어주지 않는다. 요즘 단테의 뜻을 여러 번 거슬렀다':'단테가 바라는 것과 달라서 할 수 없다. 단테의 신뢰나 신용이 더 필요하다':'')};
C.lock0=(G,o)=>{if(o.t=='K'&&C.ero(G)>=60)return'기억이 떠오르지 않는다';if(o.t=='E'&&(C.ero(G)<35||!G.on.length))return'몸속의 파편이 잠잠하다';if(C.test(G,o.c))return'';const p=o.c.split('&').find(q=>!C.test(G,q)).replace('!',''),k=p.match(/^[\w.]+/)[0];return/^trust\.|^crew$/.test(k)?'아직 그럴 사이가 아니다':k=='cred'?'아직 내 말을 믿지 않는다':PPL[k]?'곁에 없는 사람이다':k.startsWith('cd.')?'손에 든 것이 없다':'지금은 고를 수 없다'};
/* ---- 인물: 만남, 동료, 부상, 사망, 이탈을 따로 기록한다 ---- */
C.hurtNow=(G,k)=>(G.hurt[k]||0)>G.day;
C.up=(G,k)=>!!G.flags['al_'+k]&&!G.flags['dead_'+k]&&!C.hurtNow(G,k);
C.allies=G=>Object.keys(PPL).filter(k=>G.flags['al_'+k]&&!G.flags['dead_'+k]);
C.life=(G,k)=>G.flags['dead_'+k]?'dead':C.hurtNow(G,k)?'hurt':G.flags['al_'+k]?'ally':G.flags['gone_'+k]?'gone':G.flags['met_'+k]?'met':'';
C.HURT=16;
C.person=(G,a,k)=>{if(!PPL[k])throw Error('인물 '+k);const j=(x,y)=>C.josa(PPL[k].n,x,y),F=G.flags,had=F['dead_'+k];F['met_'+k]=1;
 if(a=='met')return null;if(had)return null;
 if(a=='ally'){delete F['gone_'+k];if(F['al_'+k])return null;F['al_'+k]=1;G.got[k]=G.day;return null}
 if(a=='hurt'){G.hurt[k]=G.day+C.HURT;return{x:`${j('이','가')} 크게 다쳤다`,bad:1}}
 if(a!='hurt')G.wh[k]=[G.arc&&ARC[G.arc]?ARC[G.arc].n:'',G.day,G.done[G.arc]=='miss'?1:0];
 if(a=='gone'){delete F['al_'+k];F['gone_'+k]=1;return{x:`${j('이','가')} 떠났다`,bad:1}}
 delete F['al_'+k];F['dead_'+k]=1;return{x:`${j('이','가')} 죽었다`,bad:1}};
const TN=s=>({dante:'단테',vergil:'베르길리우스',charon:'카론'}[s]||SINNER[s].n);
/* 효과 적용. 화면에 보여 줄 변화 목록을 돌려준다 */
C.apply=(G,fx)=>{const out=[];if(!fx)return out;for(const f of fx.split(',')){let m;
 if(f.startsWith('shard:')){const s=f.slice(6);const r=C.gain(G,s);out.push({x:r.broken?'보관함이 가득 차 파편이 부서졌다. 경험 +25':r.fused?`${SHARD[s].n} 융합: ${GRADE[r.s.g]} 등급`:`${SHARD[s].n} 획득`,shard:s});continue}
 if(f.startsWith('idn:')){C.idOpen(G,f.slice(4));continue}
 if(f.startsWith('card:')){const c=f.slice(5);if(!CARD[c])throw Error('카드 '+c);if(!G.cd[c]){G.cd[c]=G.day;out.push({x:`「${CARD[c].n}」`,card:c})}continue}
 if(f.startsWith('drop:')){const c=f.slice(5);if(G.cd[c]){delete G.cd[c];out.push({x:`건넸다: 「${CARD[c].n}」`,bad:1})}continue}
 if(f.startsWith('clr:')){delete G.flags[f.slice(4)];continue}
 if(f.startsWith('end:')){out.push({end:f.slice(4)});continue}
 if(m=f.match(/^(own|met|ally|hurt|gone|dead):(\w+)$/)){const[,a,b]=m;if(a=='own'){if(!OWN[b])throw Error('효과 '+f);C.own(G,G.arc,b);out.push({x:b=='us'?`황금가지 회수 (우리 ${C.ours(G)})`:`황금가지: ${OWN[b]}`,bad:b!='us'&&b!='none'})}else{const x=C.person(G,a,b);if(x)out.push(x)}continue}
 if(m=f.match(/^([\w.]+)([+-])(\d+)$/)){const v=+(m[2]+m[3]),k=m[1];let n=0;if(!v)continue;const lab=(n,bad)=>out.push({x:`${n} ${v>0?'+':''}${v}`,bad:bad?v>0:v<0});
  if(k=='sus'){G.sus=clamp(G.sus+(v>0&&G.diff===0?Math.ceil(v/2):v),0,100);out.push({x:v>0?v>5?'사람들이 나를 더 의심한다':'누군가 나를 수상하게 여긴다':'나를 의심하는 마음이 조금 줄었다',bad:v>0})}else if(k=='pain'){G.pain=clamp(G.pain+v,0,100);lab('단테의 고통',1)}
  else if(k=='ero'){G.resid=clamp(G.resid+v,-60,100);lab('침식',1)}
  else if(k=='cred'){G.cred=clamp(G.cred+v,0,100);out.push({x:v>0?'신용이 올랐다. 사람들이 내 말을 더 믿는다':'신용이 떨어졌다. 사람들이 내 말을 덜 믿는다',bad:v<0})}else if(k=='dev'){G.dev=Math.max(0,G.dev+v);C.drift(G)}
  else if(k=='day'){C.pass(G,v);out.push({x:`${v}일이 지났다`})}else if(k=='boughs'){for(const a in G.own)if(G.own[a]=='us'&&n++<-v)G.own[a]='none';out.push({x:`황금가지 ${v}`,bad:1})}else if(k.startsWith('cnt.')){const q=k.slice(4);G.cnt[q]=(G.cnt[q]||0)+v}
  else if(k=='arg')G.arg=clamp((G.arg||0)+v,0,9);
  else if(k=='exp'){lab('경험');const u=C.addExp(G,v);if(u)out.push({x:`레벨 ${G.lv}`})}
  else if(k=='sp'||k=='heal'){for(const id of ['me','dante',...Object.keys(SINNER)]){const c=C.cond(G,id);if(k=='sp')c.sp=clamp(c.sp+v,-45,45);else c.hp=clamp(c.hp+v/100,.05,1)}lab(k=='sp'?'정신력':'체력')}
  else if(k=='trust.all'){for(const s in SINNER)G.trust[s]=Math.min(10,(G.trust[s]||0)+v)}
  else if(k.startsWith('trust.')){const s=k.slice(6);G.trust[s]=clamp((G.trust[s]||0)+v,0,10)}
  else throw Error('효과 '+f);continue}
 if(f=='sus=0'){G.sus=0;out.push({x:'의심이 사라졌다'});continue}
 if(!/^\w+$/.test(f))throw Error('효과 '+f);if(f.startsWith('mt_')&&!G.flags[f]){const m=f.slice(3);if(MIRROR[m]&&!SEAT[m]&&!(G.open||[]).includes(m))out.push({x:`${C.facN(m)}: 나의 새 인격을 만들 수 있다`});else out.push({x:'수감자의 새 인격이 유리에 비쳤다'})}G.flags[f]=1}
 return out};
C.cond=(G,id)=>G.cond[id]||(G.cond[id]={hp:1,sp:0});

/* ---- 파편 ---- */
C.sid=0;
C.gain=(G,id,g=1)=>{const same=[...G.on,...G.bag].find(s=>s.id==id&&s.g<3);if(same&&!SHARD[id].death){same.g++;return{s:same,fused:1}}if(G.bag.length>=C.BAG&&!SHARD[id].death&&id!='origin'){C.addExp(G,25);return{broken:1}}const s={id,g,k:Date.now().toString(36)+(C.sid++)};G.bag.push(s);return{s}};
C.BAG=8;
C.equip=(G,s)=>{if(G.on.length>=C.slots(G))return'빈 자리가 없습니다';G.bag=G.bag.filter(x=>x!==s);s.act=1;G.on.push(s);return''};
/* 떼어 내면 파편은 부서지고, 침식의 절반은 몸에 남는다 */
C.remove=(G,s)=>{const e=C.shardEro(s);G.on=G.on.filter(x=>x!==s);G.resid=clamp(G.resid+Math.floor(e/2),-60,100)};

/* ---- 거울 세계의 나 (투영) ---- */
C.PAIN=4;
C.pslots=G=>2+Math.min(3,Math.floor(C.ours(G)/2));
/* 그 단체와 얽힌 일 가운데 하나만 겪으면 열린다. v 는 지금 할 수 있는 일일수록 크다. 놓친 길은 보여 주지 않는다 */
C.reqOk=(G,s)=>{const[t,x]=s.split(':');return t=='m'?!!G.flags['mt_'+x]:t=='a'?G.done[x]=='done':t=='r'?!!((G.rec||{}).done||{})[x]:(G.kills||{})[x]>0};
C.reqNow=(G,s)=>{const[t,x]=s.split(':');return t=='m'?(G.day>=MEET[x].d&&(!MEET[x].c||C.test(G,MEET[x].c))?.8:.2):t=='a'?(G.done[x]?0:C.openArcs(G).includes(x)?.9:.3):t=='r'?(C.recOpen(G).some(y=>y.k==x)?.7:.1):.4};
/* 이 구역에서 아직 만나지 않은 단체 */
C.meets=(G,r)=>Object.keys(MEET).filter(k=>MEET[k].r==r&&!G.flags['mt_'+k]&&!G.seen['mt_'+k]&&(!MEET[k].c||C.test(G,MEET[k].c)));
C.req=(G,f)=>{if(SEAT[f])return C.seatReq(G,f);const q=MIRROR[f].q,ok=G.fac==f||(G.open||[]).includes(f)||q.some(s=>C.reqOk(G,s)),l=q.map(s=>[s,C.reqNow(G,s)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);const n=l.map(([s])=>C.srcName(s)+(s[0]=='m'&&G.day<MEET[s.slice(2)].d?` (${MEET[s.slice(2)].d}일째부터)`:''));return{ok,l:n,t:n.join(' / '),v:ok?1:l.length?l[0][1]:0,n:1}};
/* 자리: 이기든 말로 끝내든 열린다. 전에 비친 적 있는 자리(G.sees)는 그 사람과 다시 마주 서거나 곁에 두기만 해도 열린다 */
C.seatReq=(G,f)=>{const s=SEAT[f],K=G.kills||{},old=(G.sees||{})[f],o=(G.open||[]).includes(f),k=s.src[0];let ok=o;
 /* 승진으로만 앉는 자리는 싸움으로 열리지 않는다 */
 if(s.how=='r')return{ok:o,t:s.hint,v:o?1:0,n:1,old:!!old};
 if(!ok)ok=s.how=='k'?s.src.some(x=>K[x]>0||PPL[x]&&C.up(G,x)||old&&(G.faced||{})[x]):!!G.flags['st_'+k]||!!old&&(SMOM[k].solo?C.test(G,SMOM[k].c):C.up(G,k));
 return{ok,t:s.hint,v:ok?1:0,n:1,old:!!old}};
/* 결정적 순간: 곁에 온 지 사흘이 지나야 말을 꺼낸다. 잘못 도우면 엿새 뒤에 다시 온다 */
C.MOMW=3;C.MOMR=6;
C.moms=G=>Object.keys(SMOM).filter(k=>{const m=SMOM[k];if(G.flags['st_'+k]||(G.open||[]).includes(m.seat)||((G.mom||{})[k]||0)>G.day&&G.fin!=2)return false;return(m.solo?G.day>=(m.day||0):C.up(G,k)&&(G.fin==2||G.day>=(G.got[k]||0)+C.MOMW))&&C.test(G,m.c)});
C.momGo=(G,k)=>{delete G.flags.mo_no;delete G.flags.mo_no2;(G.mom=G.mom||{})[k]=G.day+C.MOMR;return[{s:'scene',id:'mo_'+k}]};
C.seats=G=>(G.open||[]).filter(f=>SEAT[f]);
/* 지금 덧씌운 자리. 처음 덧씌우면 알아본 사람이 한마디 한다 */
C.seatOn=G=>{const p=E.proj(G);return p&&SEAT[p.fac]?p.fac:''};
/* ---- 자리가 몸에 배는 일 ---- 입고 다니고 싸울수록 물들고, 벗어 두면 조금씩 옅어진다 */
C.camp=G=>{const f=C.seatOn(G);return f&&SWAY[f]?SWAY[f][0]:''};
C.voice=G=>{const f=C.seatOn(G);return f&&SWAY[f]?SWAY[f][1]:''};
C.stain=(G,f=C.seatOn(G))=>f?(G.stain||{})[f]||0:0;
C.stainLv=G=>{const n=C.stain(G);return n>=70?2:n>=40?1:0};
C.stainAdd=(G,n)=>{const f=C.seatOn(G);if(!f)return;const o=G.stain=G.stain||{},v=(o[f]||0)+Math.round(n*(.6+SEAT[f].t*.1));o[f]=clamp(v,0,G.fin?99:100)};
C.stainDay=G=>{const f=C.seatOn(G),o=G.stain=G.stain||{};for(const k in o)if(k!=f&&(o[k]-=6)<=0)delete o[k];C.stainAdd(G,3)};
/* 깊이 물들면 혼자서는 벗을 수 없다. 이름을 불러 줄 사람이 있거나, 뜯어내야 한다 */
C.stuck=G=>C.stain(G)>=50;
C.caller=G=>Object.keys(SINNER).filter(k=>(G.trust[k]||0)>=3).sort((a,b)=>G.trust[b]-G.trust[a])[0]||'';
C.tear=(G,who)=>{const f=C.seatOn(G);if(!f)return;if(who)G.stain[f]=Math.max(0,C.stain(G)-30);else{G.stain[f]=Math.max(0,C.stain(G)-12);const c=C.cond(G,'me');c.hp=clamp(c.hp-.25,.1,1);c.sp=clamp(c.sp-10,-45,45)}};
/* 물든 입이 내는 선택지. 어느 선택지에 얹힐지는 글에서 정해지므로 다시 그려도 바뀌지 않는다 */
const swHash=s=>[...s].reduce((n,c)=>(n*33+c.charCodeAt(0))>>>0,5381);
C.sway=(G,l)=>{const lv=C.stainLv(G),v=VOICE[C.voice(G)];if(!lv||!v||l.length<2)return l;const ok=l.filter(o=>o.t=='?'&&!C.lock(G,o)&&!/end:|_end/.test(o.fx||''));if(!ok.length)return l;const h=swHash(l.map(o=>o.x).join('|'));if(lv<2&&h%2)return l;
 const o=ok[h%ok.length],q={...o,x:v.t[h%v.t.length],sw:1,fx:[o.fx,v.x].filter(Boolean).join(',')};return lv<2?[...l,{...q,near:o.x}]:l.map(y=>y===o?{...q,was:o.x}:y)};
/* 그 편의 사람들은 길을 터 주고, 앙숙은 놓아주지 않는다 */
C.feud=(a,b)=>!!a&&!!b&&FEUD.some(p=>p.includes(a)&&p.includes(b)&&a!=b);
C.stand=(G,n)=>{const c=C.camp(G),l=n.foes.map(f=>FCAMP[f]).filter(Boolean);if(c&&l.some(x=>x==c))return'pass';if(G.flags.sp_pass&&!G.run&&!G.tl)return'open';return c&&l.some(x=>C.feud(c,x))?'feud':''};
C.split=(G,id)=>{const c=C.camp(G),s=c&&SPLIT.find(([a,x])=>a==id&&x==c);return s?s[2]:''};
C.unsplit=G=>{for(const k of['sp_pass','sp_soft','sp_hard'])delete G.flags[k]};
/* 수감자의 인격은 단테의 시계가 입히고 단테가 아파한다. 14번은 혼자 바꾸고, 값도 제 정신으로 치른다 */
C.wearSp=f=>Math.round((SEAT[f]?SRANK[SEAT[f].t][3]:C.PAIN)*1.5);
/* 한 번 열린 조건은 다시 닫히지 않는다. 새로 열린 소속을 돌려준다 */
C.home=G=>{if(G.fac!='lcb'){if(MIRROR[G.fac]){G.open=G.open||[];if(!G.open.includes(G.fac))G.open.push(G.fac)}G.fac='lcb'}return G};
C.unlock=G=>{G.open=G.open||[];const l=Object.keys(MIRROR).filter(f=>!G.open.includes(f)&&C.req(G,f).ok);G.open.push(...l);const w=l.filter(f=>SEAT[f]);if(w.length)G.nseat=[...(G.nseat||[]),...w];return l};
C.seatLines=(G,f)=>{const s=SEAT[f],w=s.re[0],n={dante:'단테',vergil:'베르길리우스',charon:'카론'}[w]||SINNER[w].n;return['!bus',`단테의 시계를 쓰지 않고 내 힘으로 인격을 바꾸었다. 창문 속의 내가 먼저 움직이자 내 몸도 따라 움직였다. 저쪽 세계의 나는 ${C.josa(FACTION[f].n,'이었','였')}다.`,`거울 속의 나| ${s.say}`,`${n}| ${s.re[1]}`].map(C_line)};
for(const f in SEAT)C.scenes.o['sx_'+f]=C.seatLines(null,f);
/* 처음으로 혼자 인격을 바꾼 날 */
C.scenes.o.selfwear=['!bus','버스의 창문에 다른 옷을 입은 내가 비쳤다. 손을 뻗자 저쪽도 손을 뻗었다. 눈을 한 번 감았다 뜨니 그 옷을 내가 입고 있었다.','단테의 시계는 움직이지 않았다.','단테| 〈잠깐. 나는 아무것도 안 했는데?〉','파우스트| 관리자의 시계를 거치지 않은 인격 교체입니다. 파우스트가 아는 기록에는 없는 일이에요.','베르길리우스| 수감자가 무엇을 입을지는 관리자가 정한다. 적어도 너를 뺀 열두 명은 그렇지.','관자놀이가 지끈거렸다. 단테가 아파해야 할 몫을 내가 치르는 모양이었다.','나는 까닭을 알 것 같았지만 말하지 않았다. 나는 처음부터 남의 몸에 들어와 앉은 사람이다. 한 번 해 본 일은 두 번째가 쉽다.','베르길리우스| 네가 골라 입었으니, 벗는 것도 네 몫이다.','=이제 단테에게 묻지 않고 내 인격을 바꿀 수 있다. 값은 내 정신력으로 치른다.'].map(C_line);
/* 고르는 것은 공격 유형뿐이다. wp 는 휘두르는 동작을 정하는 속값이고, 소속의 동작이 고른 유형과 같으면 그것을, 다르면 유형마다 정해진 동작을 쓴다 */
C.TW={slash:'sword',pierce:'spear',blunt:'fist'};
C.typeW=(t,f)=>{const w=MIRROR[f]&&MIRROR[f].w;return w&&WEAPON[w][1]==t?w:C.TW[t]};
C.typeOf=w=>(WEAPON[w]||WEAPON.sword)[1];
C.draft=(G,f)=>{const m=MIRROR[f];return{k:'',n:C.facN(f),fac:f,wp:m.w,def:'guard',weak:Object.keys(SIN).find(x=>!m.s.includes(x)),sk:null,look:{fit:m.u[0],c:m.u[1],t:m.u[2]}}};
C.project=(G,k)=>{if(!k){G.pon='';return''}if(G.pon==k)return'';if(!(G.proj||[]).some(p=>p.k==k))return'사라진 투영입니다';const pn=C.wearSp(G.proj.find(p=>p.k==k).fac,G),c=C.cond(G,'me');if(c.sp-pn<-45)return'정신이 버티지 못합니다. 하루 쉬고 나서 바꾸세요';c.sp-=pn;G.pon=k;return''};

/* ---- 전투 준비와 정산 ---- */
const DIFF=[{n:'이야기',hp:1.05,pow:0,dm:1,lo:0,bt:0,d:'전투보다 이야기를 보고 싶을 때'},{n:'표준',hp:1.42,pow:0,dm:1.15,lo:.35,bt:0,d:'위력과 속도를 보고 골라야 이긴다'},{n:'악몽',hp:1.47,pow:1,dm:1.25,lo:.5,bt:.8,d:'거의 매번 최선을 골라야 끝을 본다'}];
C.foe=(G,id,lv,dp=0,gp=0)=>{const d={...FOE[id],id},df=DIFF[G.diff];if(d.mirror){const p=E.playerDef({...G,lv:Math.ceil(G.lv*.6)},1);d.sk=p.sk;d.res=p.res;d.n=`원본 ${G.name}`;d.sr={[G.weak]:1.5}}
 const pw=df.pow+(d.boss?1:0)+(lv>=6?1:0)+(lv>=13&&!d.mirror?1:0)+(d.boss?dp:gp);return E.unit(d,1,lv,{id,hpm:df.hp*(d.boss?1.25:1)*(d.mirror?1:1+Math.max(0,lv-5)*.018),ps:pw?[P('기세',{pow:pw})]:[]})};
C.ally=(G,id,l=[])=>{const sl=id=='me'?C.stainLv(G):0;const c=C.cond(G,id),tr=G.trust[id]||0,ps=id!='me'&&tr>=3?[P('신뢰',{dmg:.04*Math.floor(tr/3)},['battle:@sp:5'])]:[];if(sl)ps.push(P('몸에 밴 자리',{dmg:sl*.04}));ps.push(...C.synPs(G,l,id));return E.unit(id=='me'?E.playerDef(G):C.sin(G,id),0,G.lv,{id,hp:c.hp,sp:c.sp,ps})};
/* 자리의 크기만큼 싸움도 달라진다. 좁은 자리에서는 서로 등을 대고 서므로 덜 맞는다. [적 체력, 적이 한 턴에 쓰는 기술 수, 우리가 받는 피해] */
C.SCALE={1:[.3,2,.55],2:[.55,2,.68],3:[.8,3,.84],4:[1,3,.95],5:[1.18,3,1],6:[1.34,4,1]};
C.cap=n=>n.cap||4;
/* 반드시 가야 하는 사람을 앞에 세우고, 갈 수 없는 사람을 빼고, 자리만큼 자른다 */
C.squad=(G,n,l=G.party)=>{const no=n.no||{},m=[].concat(n.must||[]).filter(k=>!no[k]);return[...new Set([...m,...l])].filter(k=>SINNER[k]&&!no[k]).slice(0,C.cap(n)-1)};
C.dante=G=>{const c=C.cond(G,'dante');return E.dante(G,G.lv,{hp:c.hp,ps:(G.trust.dante||0)>=3?[P('믿음',{taken:-.04*Math.floor(G.trust.dante/3)})]:[]})};
/* 난이도의 무게는 몇몇 강적이 아니라 모든 싸움에 고르게 건다. dm 은 우리가 받는 피해, lo 는 강적의 무게(HEFT)가 덜 실리는 중반(레벨 10~14)에 더 얹는 몫. 첫 강적과 마지막 강적에는 얹지 않는다. bt 는 규칙을 어긴 턴에 더 받는 피해(BITE)에 더하는 값 */
C.early=(G,lv)=>(DIFF[G.diff]||DIFF[1]).lo*Math.max(0,Math.min(1,(lv-5)/5,(19-lv)/5));
C.press=(G,lv)=>(DIFF[G.diff]||DIFF[1]).dm*(1+C.early(G,lv));
C.battle=(G,node,known)=>{G.faced=G.faced||{};for(const x of node.foes)G.faced[x]=1;const cap=C.cap(node),fit=C.fit(G,node),hd=node.t=='bt'?[1,0,1]:C.hard(G,node),[hs,sm,ez]=C.SCALE[cap],crew=!node.foes.some(x=>FOE[x].boss),ease=ez*hd[2]*C.press(G,node.lv),f=node.foes.map(x=>{const u=C.foe(G,x,node.lv,fit[1]+hd[1],crew?hd[1]:0);u.max=u.hp=Math.max(1,Math.round(u.hp*hs*fit[0]*hd[0]*C.TUNE*(1+C.early(G,node.lv)*.5)));return u}),h=C.helper(G,node);
 if(node.vr)for(const u of f)if(u.boss){VAR[node.vr].f(u);u.n=VAR[node.vr].n+' '+u.n}
 if(h)for(const u of f){u.hp=Math.round(u.hp*(u.boss?.82:.65));u.th=u.th.filter(t=>u.hp/u.max>t)}
 const g=node.t=='bt'?undefined:E.gimOf(node.foes),B=E.battle([...['me',...C.squad(G,node)].map((x,_,l)=>C.ally(G,x,l)),C.dante(G)],f,{gim:g,smax:sm,cap,ease,bite:C.bite(G,node),more:hd[3]||0,pain:G.pain,trust:Object.fromEntries(Object.keys(SINNER).map(k=>[k,(G.trust[k]||0)+(G.flags['pt_'+k]?3:0)]).concat([['dante',G.trust.dante||0]])),cred:G.cred,known:known?1:0});if(h)B.aid=h;
 if(node.t!='bt'){const s=C.seatOn(G),inA=!G.run&&!G.tl,so=inA&&G.flags.sp_soft?1:0,ha=inA&&G.flags.sp_hard?1:0,b=B.g&&B.g.u;if(s)E.wake(B,SEAT[s].t,so-ha);if(b&&b.boss&&so!=ha){b.max=Math.round(b.max*(so?.92:1.08));b.hp=Math.min(b.max,Math.round(b.hp*(so?.92:1.08)));if(ha)B.hard=1}}return B};
C.TUNE=1;
/* 강적마다 [체력 배수, 위력 가감]. 규칙을 알고 동료에게 맞춰 움직이면 단테가 버티도록 test/tune.js 로 맞춘 값 */
C.key=n=>n.foes[n.foes.length>1&&FOE[n.foes[1]].boss?1:0];
C.fkey=(G,n)=>(G.run?'run'+C.cap(n):G.tl?'tale':G.arc)+'.'+C.key(n);C.fit=(G,n)=>FIT[C.fkey(G,n)]||[1,0];
/* 도우러 오는 일은 한 사람에 두 번까지, 한 번 온 뒤에는 열흘을 쉰다 */
C.AID=2;
C.helper=(G,n)=>(n.aid||[]).map(k=>{const[a,c]=k.split('?');return C.test(G,c)?a:''}).filter(Boolean).find(k=>C.up(G,k)&&(G.aid[k]||{n:0}).n<C.AID&&G.day>=((G.aid[k]||{}).d||0));
/* 잔챙이는 전투 화면 없이 한 번의 선택으로 끝난다. all=정면 돌파, know=예지로 급습, skip=비켜 간다 */
C.NEW=1.15;C.OLD=.35;
/* 정면으로 부딪히기 전에 얻을 공적을 미리 보여 줄 때 쓴다 */
C.quickExp=(G,n)=>{const s={};return n.foes.reduce((a,id)=>{const w=!(G.kills||{})[id]&&!s[id];s[id]=1;return a+Math.round((12+n.lv*2)*(w||s[id]&&!(G.kills||{})[id]?C.NEW:C.OLD)*(C.stand(G,n)=='feud'?1.5:1))},0)};
C.quickLoss=(G,n)=>{const h=C.helper(G,n);return Math.round(clamp(9+n.foes.length*3-(G.lv-n.lv)*3+G.diff*3,5,30)*(h?.5:1)*(C.stand(G,n)=='feud'?1.4:1))};
C.quick=(G,n,m)=>{const who=['me',...G.party.slice(0,3)];if(m=='skip')return{skip:1,exp:0,shards:[],loss:0};if(m=='seat'){const st=C.stand(G,n),e=Math.round(C.quickExp(G,n)*.4);if(st=='open')delete G.flags.sp_pass;else{C.stainAdd(G,5);C.merit(G,n,{pass:1})}return{seat:st,exp:e,shards:[],deeds:[],dead:0,pain:0,loss:0,up:C.addExp(G,e)}}const fd=C.stand(G,n)=='feud';const h=C.helper(G,n),loss=m=='know'?0:C.quickLoss(G,n);if(m=='know')G.sus=clamp(G.sus+6,0,100);
 for(const id of who){const c=C.cond(G,id);c.hp=clamp(c.hp-loss/100,.1,1);c.sp=clamp(c.sp+4,-45,45)}
 const r={...C.settle(G,{al:[],aid:m=='all'?h:0},n),loss};if(fd){const x=Math.round(r.exp*.5);r.up+=C.addExp(G,x);r.exp+=x}return r};
C.settle=(G,B,node)=>{const r={exp:0,shards:[],deeds:[],dead:0,up:0,pain:0},pn=B.pains||[];
 if(B.aid){const a=G.aid[B.aid]||{n:0};G.aid[B.aid]={n:a.n+1,d:G.day+10};r.aid=B.aid;if(pn.length>=C.FALL)Object.assign(r,C.fall_(G,B.aid))}
 for(const u of B.al){const c=C.cond(G,u.id);if(u.dead){c.hp=.6;c.sp=0}else{c.hp=Math.min(1,u.hp/u.max+(u.dan?.15:.08));c.sp=u.dan?0:Math.round(u.sp*.6)}}
 G.kills=G.kills||{};const nw={};for(const id of node.foes){if(!G.kills[id])nw[id]=1;G.kills[id]=(G.kills[id]||0)+1}
 r.dead=pn.length;r.pain=pn.reduce((n,g)=>n+g*2,0);G.pain=clamp(G.pain+r.pain,0,100);
 if(B.peace){r.peace=B.peace;G.pcd=B.peace;G.flags['pc_'+B.peace]=1}
 /* 한 번 죽었다 돌아온 14번에게만 그 죽음의 기억이 남는다 */
 const me=B.al.find(u=>u.id=='me');if(me&&me.cnt){const b=node.foes.map(x=>FOE[x]).find(f=>f.death);if(b&&!G.deaths[b.death]){G.deaths[b.death]=1;r.shards.push({id:b.death,mine:1,...C.gain(G,b.death,1,b.id||node.foes.find(x=>FOE[x]===b))})}}
 /* 공적: 처음 이긴 적에게서만 크게 배운다. 같은 싸움을 되풀이해서는 거의 자라지 않는다 */
 const key=C.key(node),hid=HID[key],found=!!(B.tk&&hid&&!(G.hid||{})[key]&&hid.c(B,B.tk,B.g&&B.g.u,G)),deed=(k,n,e)=>{if((G.deeds=G.deeds||{})[k])return;G.deeds[k]=1;r.exp+=e;r.deeds.push([n,e])};
 for(const id of node.foes){const f=FOE[id],x=f.boss?75+node.lv*6:12+node.lv*2;r.exp+=Math.round(x*(f.xp||1)*(nw[id]?C.NEW:C.OLD));if(f.shard&&E.rng()<(node.vr&&f.boss?1:f.drop)&&!(found&&id==key)){const g=node.vr&&f.boss?2:1;r.shards.push({id:f.shard,...C.gain(G,f.shard,g,id)})}}
 if(found){(G.hid=G.hid||{})[key]=1;r.hid=key;if(FOE[key].shard)r.shards.push({id:FOE[key].shard,...C.gain(G,FOE[key].shard,2,key)})}
 if(B.tk&&FOE[key].boss){if(B.peace)deed('say_'+key,'설득으로 끝냄',15+node.lv*2);else if(!pn.length)deed('all_'+key,'아무도 쓰러지지 않음',10+node.lv*2);if(B.o.cap==1)deed('solo_'+key,'혼자 이김',20+node.lv*2)}
 C.stainAdd(G,node.t=='bt'?2:6);C.merit(G,node,{peace:B.peace});if(B.w&&B.w.on&&B.over>0)deed('awk_'+key,'본모습과 맞섬',25+B.w.t*15);if(B.hard)r.exp=Math.round(r.exp*1.3);
 if(node.t=='boss'){if(!node.foes.some(x=>FOE[x].boss))r.exp+=30+node.lv*3;for(const u of B.al)if(SINNER[u.id])G.trust[u.id]=Math.min(10,(G.trust[u.id]||0)+1)}
 r.up=C.addExp(G,r.exp);return r};
/* 도우러 온 사람은 되감기지 않는다. 다섯 번 이상 쓰러지는 싸움이나 후퇴에 휘말리면 다치고, 두 번째에는 죽는다 */
C.FALL=5;
C.fall_=(G,k)=>{const gone=!!G.cnt['fall_'+k];C.person(G,gone?'dead':'hurt',k);G.cnt['fall_'+k]=1;return{fall:k,gone}};
/* ---- 후퇴 ---- 사건은 우리가 가지 않은 것처럼 끝난다. 관련된 사람도, 가지도 잃는다 */
C.canFlee=G=>G.run||G.tl?1:G.arc&&!ARC[G.arc].x?1:0;
C.flee=(G,B)=>{const r={};if(B.aid)Object.assign(r,C.fall_(G,B.aid));for(const u of B.al){const c=C.cond(G,u.id);c.hp=u.dead?.35:Math.max(.2,u.hp/u.max);c.sp=u.dead?-10:Math.round(u.sp*.6)}
 r.pain=(B.pains||[]).reduce((n,g)=>n+g*2,0)+6;G.pain=clamp(G.pain+r.pain,0,100);G.bt='';
 if(G.run){const z=G.run.zone;G.run=null;r.x=z?'밖으로 나오자 등 뒤에서 문이 닫혔다. 던전이었던 거울은 평범한 거울로 돌아왔다.':'거울 던전에서 빠져나왔다.';r.kind='run'}
 else if(G.tl){const k=G.tl;G.tl='';G.flags['tale_lost_'+k]=1;G.trust[k]=Math.max(0,(G.trust[k]||0)-1);r.x=`${SINNER[k].n}의 일은 끝을 보지 못했다.`;r.kind='tale'}
 else{const id=G.arc,a=ARC[id],n0=G.news.length;G.done[id]='miss';C.cardEnd(G,id);G.flags['fled_'+id]=1;r.fx=C.apply(G,a.missfx).filter(x=>x.x);if(a.canon&&G.own[id]===undefined)G.own[id]='none';r.x=C.text(G,a.miss);C.tell(G,'우리가 물러난 뒤. '+r.x);G.cred=clamp(G.cred-10,0,100);G.arc='';G.col=-1;C.pass(G,1);r.kind='arc';r.id=id}
 G.q=[{s:'hub'}];return r};
/* ---- 회차 ---- 능력도 파편도 남지 않는다. 남는 것은 본 강적의 규칙, 만난 사람의 기록, 그리고 지난번에 무엇을 골랐는가 */
C.remember=(G,M,why)=>{const o={...G.flags};for(const k in G.done)o[(G.done[k]=='done'?'done_':'miss_')+k]=1;for(const k in PPL){const s=C.life(G,k);if(s=='ally'||s=='hurt')o[k]=1}for(const k in SINNER)if((G.trust[k]||0)>=6)o['near_'+k]=1;for(const k in G.tale)if(G.tale[k]>=9)o['tale_'+k]=1;if(why)o['end_'+why]=1;if(G.fell)o['fell_'+G.fell]=o.fell_any=1;if(C.ours(G)>=6)o.rich=1;if(C.allies(G).length>=8)o.many=1;
 M.seats=M.seats||{};for(const f of C.seats(G))M.seats[f]=1;
 M.past=o;M.loop=(M.loop||0)+1;M.last={n:G.name,day:G.day,lv:G.lv,why,arc:G.arc,fell:G.fell||'',ally:C.allies(G).length,ours:C.ours(G),shape:{name:G.name,look:G.look,fac:G.fac,wp:G.wp,def:G.def,weak:G.weak,stat:G.stat,sk:null}};return M};
C.reborn=(M,diff)=>{const G=C.fresh();G.diff=diff;G.loop=M.loop||0;G.past=M.past||null;G.last=M.last?{day:M.last.day,fell:M.last.fell}:null;if(G.loop&&M.last&&M.last.shape){const h=E.clone(M.last.shape);delete h.sk;delete h.fac;Object.assign(G,h)}G.q=G.loop?[{s:'scene',id:'p0_re'},{s:'create'},{s:'scene',id:'p1_re'},{s:'map'}]:[{s:'scene',id:'p0'},{s:'create'},{s:'scene',id:'p1'},{s:'map'}];G.arc='pro';G.sees={...(M.seats||{})};C.grant(G);return G};
/* 만난 강적의 규칙은 회차를 넘어 남는다 */
C.know=(M,k,won)=>{M.know=M.know||{};const x=M.know[k]=M.know[k]||{n:0,w:0};if(won)x.w++;else x.n++;return x};
/* ---- 수감자의 이야기 ---- 신뢰와 조건이 맞으면 버스에서 열린다 */
C.taleOf=(G,k)=>{const t=TALE[k],i=G.tale[k]||0;return t&&t[i]?{...t[i],i,k}:null};
C.taleOk=(G,k)=>{const t=C.taleOf(G,k);return!!(t&&!G.flags['tale_lost_'+k]&&C.test(G,t.c)&&(G.seen[k]||0)>=2)};
C.taleGo=(G,k)=>{const t=C.taleOf(G,k);G.tl=k;return[...t.q.map(x=>typeof x=='string'?{s:'scene',id:x}:[{s:'sortie',node:C.node(G,{t:'boss',l:0,...x})},{s:'battle',node:C.node(G,{t:'boss',l:0,...x})}]).flat(),{s:'taleend',k,last:t.i+1>=TALE[k].length}]};
C.RUNCAP=[{cap:2,why:'거울이 깨져 있어서 두 명까지만 들어갈 수 있다.'},{cap:3,why:'계단이 좁아서 세 명까지만 들어갈 수 있다.'},{cap:4,why:'거울이 많이 깨지지 않아서 네 명까지 들어갈 수 있다.'},{cap:5,why:'거울 다섯 장이 둥글게 서 있다. 한 장에 한 명씩, 다섯 명까지 들어갈 수 있다.'}];
C.tier=G=>Math.min(POOL.length-1,Math.floor(C.ours(G)/2)+(G.lv>=5?1:0));
/* 어느 거울을 열지: 파편 하나를 바치면 마지막 거울을 고를 수 있다 */
C.mirrors=G=>[['wolf','calendar'],['wolf','calendar','kromer'],['apple','harvest','conductor'],['clock','conductor','erlking'],['clock','quixote','warden']][C.tier(G)];
C.VAR=.35;
C.dungeon=(G,boss)=>{const p=POOL[C.tier(G)],pk=n=>Array.from({length:n},()=>pick(p)),b=boss||pick(C.mirrors(G)),vr=E.rng()<C.VAR?pick(Object.keys(VAR)):'';
 return{n:'거울 던전',s:'비치지 않은 층',bg:'station',cols:[[nB('첫 번째 층',pk(2)),nB('붐비는 층',pk(3))],[{t:'shard',n:'깨진 거울'},nR],[nX(vr?VAR[vr].n+' 거울':'마지막 거울',[b],0,null,null,{...C.RUNCAP[rint(0,3)],...(vr?{vr}:{})})]]}};
C.checkBad=G=>C.ero(G)>=100?'bad_ero':G.sus>=100?'bad_sus':G.pain>=100?'bad_pain':null;

/* ---- 도시와 시계 ---- */
const OWN={us:'우리 손에',hermann:'헤르만 쪽이 가져갔다',sonya:'소냐에게 맡겼다',demian:'데미안이 가져갔다',finger:'손가락이 가져갔다',lib:'도서관에 꽂혔다',none:'아무도 갖지 못했다'};
const END_DAY=90;
C.owned=(G,w)=>Object.values(G.own).filter(x=>x==w).length;
C.ours=G=>C.owned(G,'us');
C.own=(G,a,w)=>{if(a)G.own[a]=w};
C.dist=(a,b)=>{if(a==b)return 0;const p=REG[a],q=REG[b];return clamp(Math.round(Math.hypot(p.x-q.x,(p.y-q.y)*.8)/19),1,4)};
C.due=(G,id)=>ARC[id].due-(G.shift[id]||0);
C.state=(G,id)=>{const a=ARC[id];return G.done[id]?G.done[id]:G.day<a.open||a.iff&&!G.flags['if_'+id]||a.c&&!C.test(G,a.c)?'wait':G.day>C.due(G,id)?'miss':'open'};
C.openArcs=(G,r)=>Object.keys(ARC).filter(k=>(!r||ARC[k].r==r)&&!ARC[k].x&&C.state(G,k)=='open');
/* 베르길리우스가 받은 지시: 기한이 가장 가까운 원작 임무 */
C.order=G=>C.openArcs(G).filter(k=>ARC[k].canon).sort((a,b)=>C.due(G,a)-C.due(G,b))[0]||null;
C.acc=G=>clamp(100-G.dev*4,10,100);
/* 이탈이 쌓이면 남은 사건들이 예지보다 일찍 터진다. 진행 중인 사건은 건드리지 않는다 */
C.drift=G=>{const n=G.dev>=18?3:G.dev>=11?2:G.dev>=5?1:0;while((G.cnt.drift||0)<n){G.cnt.drift=(G.cnt.drift||0)+1;for(const k in ARC){const a=ARC[k];if(a.x||G.done[k]||k==G.arc)continue;const h=(k.length*7+k.charCodeAt(0)*3+G.cnt.drift*5)%4,room=C.due(G,k)-Math.max(a.open+6,G.day+4);G.shift[k]=(G.shift[k]||0)+clamp(h,0,Math.max(0,room))}}};
C.tell=(G,x)=>{G.news.push({d:G.day,x});if(G.news.length>60)G.news.shift()};
/* 하루씩 넘기며, 기한이 지난 사건은 우리 없이 끝난다 */
/* 갈림 사건은 한꺼번에 넷까지만 열린다. 먼저 끝나거나 지나간 자리에 다음 것이 들어온다. 열린 날부터 스무 날(늦어도 여든여덟째 날)이 마감이고,
   조건이 맞아도 자리가 없어 못 열린 것은 놓친 것으로 치지 않는다. 차례는 회차마다 다르다 */
C.IFMAX=4;
C.iff=G=>{const l=Object.keys(ARC).filter(k=>ARC[k].iff),on=k=>G.flags['if_'+k],n=l.filter(k=>on(k)&&C.state(G,k)=='open').length;
 const w=l.filter(k=>!on(k)&&!G.done[k]&&G.day>=ARC[k].open&&G.day<=ARC[k].due&&C.test(G,ARC[k].c));if(!w.length||n>=C.IFMAX)return;
 const o=k=>(ARC[k].top?0:1e3)+(l.indexOf(k)*7+(G.loop||0)*11+(G.name||'').length*5)%l.length;w.sort((a,b)=>o(a)-o(b));
 for(const k of w.slice(0,C.IFMAX-n)){G.flags['if_'+k]=1;G.shift[k]=(G.shift[k]||0)+ARC[k].due-Math.min(88,G.day+20);if(ARC[k].news)C.tell(G,C.text(G,ARC[k].news))}};
C.pass=(G,n)=>{for(let i=0;i<n;i++){if(G.fin)return;G.day++;G.ap=3;C.stainDay(G);C.iff(G);for(const k in ARC){const a=ARC[k];if(a.x)continue;if(!a.iff&&G.day==a.open&&a.news&&!G.done[k]&&C.test(G,a.c))C.tell(G,C.text(G,a.news));if(k!=G.arc&&!G.done[k]&&G.day>C.due(G,k)&&(!a.iff||G.flags['if_'+k])&&C.test(G,a.c))C.shut(G,k)}}};
/* 우리 없이 끝난다 */
C.shut=(G,k)=>{const a=ARC[k];G.done[k]='miss';const ar=G.arc;G.arc=k;C.apply(G,a.missfx);G.arc=ar;C.tell(G,C.text(G,a.miss))};
/* 앞뒤가 정해진 두 사건: 뒤의 일에 먼저 나서면 앞의 일은 기다려 주지 않는다. ARC[앞].till = 뒤 */
C.tills=(G,id)=>Object.keys(ARC).filter(k=>ARC[k].till==id&&!G.done[k]&&G.arc!=k&&C.test(G,ARC[k].c));
C.rest=(G,h=.4,p=4)=>{for(const k of['me','dante',...Object.keys(SINNER)]){const c=C.cond(G,k);c.hp=Math.min(1,c.hp+h);c.sp=clamp(c.sp+10,-45,45)}G.pain=Math.max(0,G.pain-p)};
/* 노드의 실제 레벨: 사건의 최소와 최대 안에서 내 레벨을 따라간다 */
C.lv=(G,n)=>{const a=G.run||G.tl?[1,21]:(ARC[G.arc]||{lv:[1,21]}).lv;return clamp(G.lv+(G.tl?0:G.diff<2&&!G.run?Math.min(n.l||0,G.lv<10?n.l||0:1):n.l||0),a[0],a[1])};
C.shift=(G,n)=>n.foes&&!G.run&&!G.tl?SHIFT.find(x=>x.a==G.arc+'.'+C.key(n)&&n.foes.length>1&&C.test(G,x.c)):null;
C.node=(G,n0)=>{const v=C.shift(G,n0),n=v?{...n0,foes:v.f,whs:v.x}:n0;return C.node_(G,n)};
C.node_=(G,n)=>({...n,...(n.foes&&!G.run&&!G.tl&&FIELD[G.arc+'.'+C.key(n)]||{}),lv:C.lv(G,n)});
C.col=(G,c,i)=>(c.cols[i]||[]).filter(n=>!n.if||C.test(G,n.if));
/* 다음 열. 조건에 맞는 노드가 없는 열은 건너뛴다. 끝이면 -1 */
C.next=(G,c,from)=>{for(let i=from+1;i<c.cols.length;i++)if(C.col(G,c,i).length)return i;return-1};
C.finish=(G,id)=>{G.done[id]='done';C.cardEnd(G,id);const a=ARC[id];if(a.canon&&G.own[id]===undefined)G.own[id]='none';C.pass(G,a.days);G.arc='';G.col=-1;C.unsplit(G);C.rest(G,1,6)};
/* ---- 행선지 회의 ---- */
C.need2=(G,id)=>25+(ARC[id].canon?0:12)+(ARC[id].risk||0);
C.meet=(G,id)=>{const a=ARC[id],o=C.order(G),d=C.dist(G.at,a.r),L=['!bus','단테| 〈다음 행선지를 정하자. $N, 뭐 보이는 거 있어?〉',`“${REG[a.r].n}. ${a.pitch}”`,...C.tills(G,id).map(k=>`파우스트| 그곳에 먼저 가면 ${REG[ARC[k].r].n}의 ‘${ARC[k].n}’ 건은 우리 없이 끝날 것입니다.`)];
 if(id==o)L.push('베르길리우스| 마침 본사 지시도 그곳이다. 출발하지.',a.react?`${a.by||SINNER[a.who].n}| ${a.react}`:'카론| 부릉부릉.','{go_ok}');
 else{L.push(o?`베르길리우스| 지시서에는 ${C.josa(REG[ARC[o].r].n,'이라고','라고')} 적혀 있다. 기한은 ${Math.max(0,C.due(G,o)-G.day)}일 남았다.`:'베르길리우스| 지시서는 비어 있다. 아무 데나 가도 된다는 뜻은 아니지만.');if(a.react)L.push(`${a.by||SINNER[a.who].n}| ${a.react}`);
  if(G.cred>=C.need2(G,id))L.push('단테| 〈지금까지 $N 말이 맞았어. 그쪽으로 가자.〉','베르길리우스| …당신이 정했다면 됐습니다, 단테. 저는 운전석에 전할 뿐이니.','{go_ok}');
  else L.push(G.cred+15>=C.need2(G,id)?'단테의 초침이 망설였다. 조금만 더 밀면 넘어올 것 같았다.':'단테의 초침이 망설였다. 아직 내 말 하나로 버스를 돌릴 수는 없었다.','?K 아직 일어나지 않은 일을 하나 꺼내 증명한다 {cred+5,sus+7,go_ok}',`?T ${C.josa(SINNER[a.who].n,'이','가')} 거들어 준다 [trust.${a.who}>=3] {trust.${a.who}+1,go_ok}`,'?? 단테에게 한 번만 믿어 달라고 한다. “이번에는 지시서가 틀렸습니다.” {sus+12,trust.vergil-1,go_ok}','?? 이번에는 접는다','[!go_ok] 베르길리우스| 현명하군. 보는 것과 우기는 것은 다르다.','[!go_ok] >_end','단테| 〈…알았어. 이번에는 $N 말대로 하자. 베르길리우스, 그쪽으로 가 줘.〉')}
 if(d)L.push('카론| 카론은 길 알아. 버스가 알아.');return C.drive(G,L.map(C_line))};
C.travel=(G,r)=>{const d=C.dist(G.at,r);G.at=r;C.pass(G,d);return d};
/* 길에서 만나는 일: 조건이 맞는 것 가운데, 인물의 뒷이야기를 먼저 고른다 */
C.road=G=>{const l=ROAD.filter(([id,c])=>!G.seen[id]&&C.test(G,c));if(!l.length)return null;const h=l.filter(x=>x[2]);if(!h.length&&E.rng()>.6)return null;const r=pick(h.length?h:l);G.seen[r[0]]=1;return r[0]};
C.letter=G=>{for(const[id,k,d]of LETTER)if(!G.seen[id]&&C.up(G,k)&&G.day>=(G.got[k]||0)+d){G.seen[id]=1;return id}return null};
/* 마지막에 와 준 사람들: 화면을 채우지 않게 넷까지만 말한다 */
C.gather=G=>{const l=C.allies(G).filter(k=>!C.hurtNow(G,k)),h=C.allies(G).filter(k=>C.hurtNow(G,k)),s=[...l].sort((a,b)=>(PPL[b].oc||0)-(PPL[a].oc||0)||(G.got[b]||0)-(G.got[a]||0)),o=s.filter(k=>PPL[k].oc).slice(0,2),c=s.filter(k=>!PPL[k].oc).slice(0,4-o.length),t=[...o,...c];
 const L=t.map(k=>`${PPL[k].n}| ${C.pp(G,k).fin}`);if(l.length>t.length)L.push(`그 뒤로 ${l.length-t.length}명이 더 서 있었다. 전부 이름을 아는 얼굴이었다.`);if(h.length)L.push(`오지 못한 사람도 있었다. 아직 다친 몸을 추스르는 중이라고 했다. ${h.slice(0,3).map(k=>PPL[k].n).join(', ')}.`);if(!l.length)L.push('아무도 오지 않았다. 부르지 않은 게 아니라, 부를 사람을 만들지 못한 것이다.');return L.map(C_line)};
/* 한 장면에 찾아오는 사람은 둘까지. 덜 나온 사람이 먼저 온다 */
C.CAMEO=2;
/* 카론이 떠나고 라피스가 운전석에 앉은 뒤(charon_gone). 이름과 조사를 바꾸고, 카론의 말버릇이 든 줄은 js/lapis.js 의 새 줄로 바꾼다 */
C.pp=(G,k)=>k=='lapis'&&G.flags.charon_gone?{...PPL[k],...LAPIS.ppl}:PPL[k];
C.lapis=x=>x.replace(/카론(이라고|이라|이랑|으로|은|이|을|과|아|(?=[^가-힣]|$)|(?=[가-힣]))/g,(_,j)=>'라피스'+({이라고:'라고',이라:'라',이랑:'랑',으로:'로',은:'는',이:'가',을:'를',과:'와',아:'야'}[j]||''));
C.drive=(G,L)=>G.flags.charon_gone?L.flatMap(l=>{if(!l.x||!/카론/.test((l.who||'')+l.x))return[l];const s=(l.who?l.who+'| ':'')+l.x;for(const[a,b]of LAPIS.say)if(s.startsWith(a))return b?[{...l,who:undefined,...C_line(b),w:l.w,fx:l.fx}]:[];if(LAPIS.keep.some(k=>s.includes(k)))return[l];return[{...l,...(l.who?{who:C.lapis(l.who)}:{}),x:C.lapis(l.x)}]}):L;
/* 장면의 줄. 회의는 그때그때 만들고, *gather 자리에는 와 준 사람들이 들어간다 */
C.lines=(G,id)=>{if(id=='meet')return C.meet(G,G.goal);if(id.startsWith('idn_'))return C.idLines(G,typeof M!='undefined'?M:{},id.slice(4));let L=C.scenes.o[id];if(!L)throw Error('장면 '+id);if(!id.startsWith('end_')){const who=l=>l.w&&l.k!='ch'&&PPL[l.w.replace(/^al_/,'')]?l.w.replace(/^al_/,''):'',w=[...new Set(L.map(who))].filter(k=>k&&C.up(G,k));if(w.length>C.CAMEO){const n=k=>G.cnt['cm_'+k]||0,go=w.map((k,i)=>[k,n(k),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).slice(0,C.CAMEO).map(x=>x[0]);for(const k of go)G.cnt['cm_'+k]=n(k)+1;L=L.filter(l=>{const k=who(l);return!k||go.includes(k)})}}return C.drive(G,L.some(l=>l.x=='*gather')?L.flatMap(l=>l.x=='*gather'?C.gather(G):[l]):L)};
/* 회의가 끝난 뒤: 이동하고, 길에서 일이 생기고, 도착한다. 할 일 목록을 돌려준다 */
C.depart=G=>{const id=G.goal,ok=G.flags.go_ok,free=id&&id[0]=='@';delete G.flags.go_ok;G.goal='';if(!id||!ok&&!free)return[{s:'hub'}];if(!free){for(const k of C.tills(G,id))C.shut(G,k);G.arc=id;C.grant(G)}const d=C.travel(G,free?id.slice(1):ARC[id].r),r=C.road(G),q=[];if(r)q.push({s:'scene',id:r});if(free){if(!d)C.pass(G,1);return[...q,{s:'hub'}]}G.col=-1;C.unsplit(G);const sp=C.split(G,id);return[...q,{s:'scene',id:ARC[id].intro},...(sp?[{s:'scene',id:sp}]:[]),{s:'map'}]};
/* 버스로 돌아왔을 때 먼저 일어나는 일 */
C.swayTurn=G=>{const f=C.seatOn(G);if(!f)return'';const n=C.stain(G),v=C.voice(G),o=G.swy=G.swy||{};if(n>=100){G.stain[f]=60;o[f]=2;return'sv3_'+v}if(n>=70&&(o[f]||0)<2){o[f]=2;return'sv2_'+v}if(n>=40&&!o[f]){o[f]=1;return'sv1_'+v}return''};
C.arrive=G=>{if(!G.fin&&G.day>=END_DAY){G.fin=1;G.arc='fin';G.at='hid';G.col=-1;G.run=null;C.grant(G);C.unsplit(G);const sp=C.split(G,'fin');return[{s:'scene',id:ARC.fin.intro},...(sp?[{s:'scene',id:sp}]:[]),{s:'map'}]}if(G.fin)return null;const sv=C.swayTurn(G);if(sv)return[{s:'scene',id:sv},{s:'hub'}];const l=C.letter(G);return l?[{s:'scene',id:l},{s:'hub'}]:null};
/* 결말 뒤에 남은 것들 */
/* 언제 어디서 그렇게 됐는지 */
C.where=(G,k)=>{const w=G.wh[k];return w?`${w[1]}일째, ${w[0]?w[0]+'에서 ':''}${w[2]?'우리가 없는 동안 ':''}`:''};
/* 살아남은 사람의 마지막 한 줄. 내가 한 일이 그 사람의 하루에 남는다 */
C.epi=(G,k)=>{const e=(EPI[k]||[]).find(x=>C.test(G,x[0]));return e?e[1]:C.pp(G,k).epi};
/* 떠났지만 어디서 무엇을 하는지 우리가 아는 사람 */
C.epiGone=(G,k)=>{const e=((typeof EPIG!='undefined'&&EPIG[k])||[]).find(x=>C.test(G,x[0]));return e?e[1]:''};
C.after=G=>{const p=[];for(const k in PPL){const s=C.life(G,k);if(!s||s=='met')continue;p.push([C.full(G,PPL[k].n),s=='dead'?C.where(G,k)+'죽었다.':s=='gone'?C.epiGone(G,k)||C.where(G,k)+'떠났다. 어디 있는지 아무도 모른다.':C.epi(G,k),s])}const c={};for(const k in G.own)c[G.own[k]]=(c[G.own[k]]||0)+1;return{people:p,own:Object.entries(c).map(([k,n])=>`${OWN[k]} ${n}`)}};
if(typeof module!='undefined')module.exports=C;

/* ---- 카드 ---- 손에 든 것은 지금 사건의 것만 보인다. 이미 지나간 일은 손에서 사라진다 */
C.colOf=(a,sc)=>ARC[a].cols.findIndex(c=>c.some(n=>[n.sc,n.pre,n.post].includes(sc)));
C.uses=k=>[CARD[k].a,...(CARD[k].to||[])];
C.hand=G=>Object.keys(G.cd||{}).filter(k=>{const c=CARD[k];return c&&C.uses(k).includes(G.arc)&&(c.a!=G.arc||!c.till||G.col<=C.colOf(c.a,c.till))}).sort((a,b)=>'mew'.indexOf(CARD[a].t)-'mew'.indexOf(CARD[b].t));
/* 다른 사건에서도 쓸 수 있는 것은 가방에 남는다 */
C.bag=G=>Object.keys(G.cd||{}).filter(k=>CARD[k]&&CARD[k].t!='m'&&C.uses(k).some(a=>!G.done[a]));
/* 사건에 들어설 때, 그 사건에 대해 아는 것이 떠오른다 */
C.grant=G=>{for(const k of SITES.grant[G.arc]||[])if(!G.cd[k]&&C.test(G,CARD[k].if))G.cd[k]=G.day};
/* 그 사건의 이야기에 속하는 장면들. 카드는 여기서만 꺼낼 수 있다 */
C.sceneOf=(m=>a=>{if(m[a])return m[a];const A=ARC[a],o=C.scenes.o,s=new Set(),q=[A.intro,...A.cols.flat().flatMap(n=>[n.sc,n.pre,n.post])].filter(Boolean);while(q.length){const x=q.pop();if(s.has(x)||!o[x])continue;s.add(x);for(const l of o[x])if(l.to&&l.to!='_end')q.push(l.to);if(C.fall[x])q.push(C.fall[x])}return m[a]=s})({});
C.cardLock=(G,k)=>CARD[k].t=='m'&&C.ero(G)>=60?'침식 60 이상: 기억이 떠오르지 않는다':'';
C.cardEnd=(G,a)=>{for(const k in G.cd)if(CARD[k]&&C.uses(k).includes(a)&&(CARD[k].t=='m'?CARD[k].a==a:C.uses(k).every(x=>x==a||G.done[x])))delete G.cd[k]};
C.whoN=w=>CNAME[w]||(SINNER[w]||PPL[w]||{}).n||TN(w);
/* 지금 말을 건넬 수 있는 사람. seen 은 이 자리에서 이미 입을 연 사람들. 자리마다 적어 둔 명단(HERE)이 있으면 그것이 먼저다 */
C.here=(G,sc,seen)=>HERE[sc]||[...new Set([...(SITES.here[sc]||[]),...(seen||[])])];
/* 줄에서 그 자리에 나타난 사람을 찾는다: 말한 사람, 소개된 사람 */
C.speak=(l,seen)=>{const k=l.k=='say'?whoKey(l.who):'';if(k&&(PPL[k]||SINNER[k]||CNAME[k]||['dante','vergil','charon'].includes(k))&&k!='dante')seen.add(k);for(const m of(l.fx||'').matchAll(/\bmet:(\w+)/g))if(PPL[m[1]])seen.add(m[1])};
/* 그 자리에 있는 사람. main 은 이 장면의 사람, side 는 곁에 있는 수감자들 */
C.near=(G,l,bg)=>{const F=G.flags,main=[];for(const s of l){const m=s.match(/^(\w+)(?:@(\w+))?(?:\?(.+))?$/),k=m[1];if(k=='charon'&&F.charon_gone||m[2]&&m[2]!=bg||m[3]&&!C.test(G,m[3])||F['dead_'+k]||F['gone_'+k]||C.hurtNow(G,k))continue;main.push(k)}return{main,side:['dante',...Object.keys(SINNER)].filter(k=>!main.includes(k))}};
/* 카드를 꺼낸다. 장면 이름이나 줄 목록을 돌려준다. 사람마다 같은 카드에 한 번만 제대로 반응한다 */
C.heedId=(G,c,w,sc)=>[`cx_${c}_${w}_${sc}`,`cx_${c}_${w}_${G.arc}`,`cx_${c}_${w}`].find(i=>C.scenes.o[i]&&C.test(G,CARDIF[i]));
/* 이 사람이 이 단서에 아직 들려주지 않은 이야기가 있는지 */
C.heed=(G,c,w,sc)=>{const i=C.heedId(G,c,w,sc);return!!i&&!G.cdr[i]&&!C.cardLock(G,c)};
C.heeds=(G,w,sc)=>C.hand(G).some(c=>C.heed(G,c,w,sc));
/* 이 물건에 쓸 단서를 들고 있는지 */
C.heedObj=(G,s,p)=>!!p.use&&!C.look(G,s).d[p.k]&&C.hand(G).some(c=>p.use[c]&&!C.cardLock(G,c));
/* 두 번 빗나간 단서와 이야기 난이도에서는 알아볼 사람을 직접 짚어 준다 */
C.missed=(G,c)=>Object.keys(G.cdr).filter(k=>k.startsWith(c+'>')&&!Object.keys(G.cdr).some(i=>i.startsWith(`cx_${c}_${k.split('>')[1]}`))).length;
C.point=(G,c)=>G.diff==0||C.missed(G,c)>1;
/* 이 사건에서 이 단서로 들을 이야기가 더 남았는지 */
C.left=(G,c)=>Object.keys(C.scenes.o).some(i=>{if(!i.startsWith(`cx_${c}_`)||G.cdr[i])return false;const a=i.slice(4+c.length).replace(/^bu_/,'').split('_')[1];return!a||!ARC[a]||a==G.arc})||ARC[G.arc].cols.flat().some(n=>n.lk&&LOOK[n.lk].l.some(p=>p.use&&p.use[c]&&!((G.lk[n.lk]||{d:{}}).d[p.k])));
C.clue=(G,c)=>CLUE[c+'@'+G.arc]||(CARD[c].a==G.arc||!G.arc?CLUE[c]:'')||CLUE[c]||'';
C.show=(G,c,w,sc)=>{const id=C.heedId(G,c,w,sc),key=c+'>'+w,n=k=>G.cnt[k]=(G.cnt[k]||0)+1;
 if(id&&!G.cdr[id]){G.cdr[id]=G.cdr[key]=1;n('cdhit');return id}
 const again=G.cdr[key];G.cdr[key]=1;const t=again?2:CARD[c].t=='m'?0:1,m=n('cdmiss'),sus=w=='doh'||w=='dante'?0:CARD[c].t=='m'?(again?2:w=='vergil'?6:4):m>2?2:0,fx=sus?'sus+'+sus:'';
 if(GEN[w])return[{k:'say',who:C.whoN(w),x:GEN[w][t],fx}];
 const l=GENX[t],h=[...key].reduce((a,x)=>(a*31+x.charCodeAt(0))%9973,7),N=C.whoN(w);return[{k:'nar',x:l[h%l.length].replace('$은',C.josa(N,'은','는')).replace('$의',N+'의'),fx}]};
/* ---- 현장 ---- */
C.look=(G,s)=>G.lk[s]||(G.lk[s]={t:0,d:{}});
C.lookL=(G,s)=>LOOK[s].l.filter(p=>(!p.if||C.test(G,p.if))&&(p.p||C.near(G,[p.k]).main.length));
C.lookCost=(G,s)=>{const o=C.look(G,s).t-LOOK[s].free;return o<0?0:4+o*2};
C.lookWorn=G=>Math.min(C.cond(G,'me').hp,C.cond(G,'dante').hp)<.3;
C.lookLock=(G,s,p)=>!p.a[C.look(G,s).d[p.k]||0]?'':C.lookTired(G,s);
/* 조사하거나 단서를 꺼낼 때마다 한 칸을 쓴다. 시간이 넘으면 모두가 다치고, 그동안 강적이 싸울 준비를 마친다 */
C.lookSpend=(G,s)=>{const c=C.lookCost(G,s),r=c?C.apply(G,'heal-'+c+',edge-2'):[];C.look(G,s).t++;return r};
C.lookTired=(G,s)=>C.lookCost(G,s)&&C.lookWorn(G)?'더 버티면 쓰러진다':'';
C.lookShow=(G,s,c,w)=>{const r=C.lookSpend(G,s);return{id:C.show(G,c,w,s),r}};
/* 남긴 시간(셋까지)은 싸울 준비에 쓴다 */
C.lookLeft=(G,s)=>clamp(LOOK[s].free-C.look(G,s).t,0,3)*2;
C.lookEnd=(G,s)=>{const n=C.lookLeft(G,s);return n?C.apply(G,'edge+'+n):[]};
C.lookGo=(G,s,p)=>{const st=C.look(G,s),d=st.d[p.k]||0,r=C.lookSpend(G,s);st.d[p.k]=d+1;return{id:p.a[d][1],r}};
/* 카드를 물건에 쓴다. 맞으면 그 물건은 끝까지 본 것이 된다 */
C.lookUse=(G,s,p,c)=>{const id=(p.use||{})[c];if(!id||C.look(G,s).d[p.k])return'';C.look(G,s).d[p.k]=p.a.length;G.cnt.cdhit=(G.cnt.cdhit||0)+1;return id};
/* 예전 판의 저장: 사건 도중이면 새로 생긴 칸만큼 자리를 옮기고, 그 사건의 기억을 쥐여 준다. d02 는 한 판 먼저 옮겼으므로 카드가 없던 저장만 옮긴다 */
/* 예전에는 효과만 받은 파편이 있었다. 기술까지 받게 하고, 그 때문에 침식이 갑자기 오르지 않게 차이만큼 덜어 준다 */
C.whole=g=>{const h=(g.on||[]).filter(s=>SHARD[s.id]&&!s.act);if(!h.length)return g;const d=h.reduce((n,s)=>n+C.shardEro(s)-Math.round(SHARD[s.id].ero*(1+(s.g-1)*.3)*.6),0);return{...g,resid:clamp((g.resid||0)-d,-60,100),on:g.on.map(s=>s.act?s:{...s,act:1})}};
C.fix=g0=>{const g=C.whole(g0),o=g.cv||0,r=C.fix2(g);return o>=3?r:{...r,cv:3,col:r.arc=='sisyphe'&&!r.run&&r.col>=ARC.sisyphe.add7?r.col+1:r.col}};
/* 갈림길 화면을 없애고 칸을 늘린 판(4). 예전 칸 번호를 새 번호로 옮긴다. REMAP 은 path.js 에 있다 */
C.fix3=C.fix;C.fix=g0=>{if((g0.cv||0)>=4)return C.whole(g0);const r={...C.fix3(g0),cv:4},m=!r.run&&REMAP[r.arc];if(!m||!(r.col>=0))return r;r.flags={...r.flags};if(m.fx)m.fx(r,r.col);r.col=m.to[r.col]??r.col;return r};
/* 갈림 이야기에 이어지는 장면을 끼운 판(5). fork.js 가 칸 번호를 옮긴다 */
C.fix4=C.fix;C.fix=g0=>{if((g0.cv||0)>=5)return C.whole(g0);const r={...C.fix4(g0),cv:5};if(!r.run&&r.col>=0&&FORKED[r.arc])r.col=FORK_COL(r.arc,r.col);return r};
C.fix2=g=>{if(g.cv>=2)return g;const a=g.arc&&ARC[g.arc],r={...g,cv:2,cd:{...g.cd},cdr:g.cdr||{},done:g.done||{}};if(!a)return r;const old=g.arc=='d02'&&g.cd;const mv=REMAP[g.arc]?REMAP[g.arc].mv:a.moved;if(mv&&!old&&g.col>=0)r.col=g.col+mv.filter(i=>g.col>=i).length;if(g.arc=='d02'){if(!g.cd&&g.col>=0)Object.assign(r.cd,{m_root:1,m_mask:1,m_apple:1,m_hand:1})}else C.grant(r);return r};
