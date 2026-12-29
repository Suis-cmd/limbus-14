/* 사건마다의 현장과 카드를 적는 법. site1.js 부터 SITE(글) 로 적고, 여기서 카드·현장·반응 장면으로 바꾼다. core.js 보다 먼저 불러야 한다
 /arc 사건          아래 내용이 속하는 사건. 여러 번 나와도 이어 붙는다
 /card id 이름 | 설명 | i=그림 till=이 장면까지 to=다른 사건,…  if=기억 카드를 받는 조건     id 첫 글자: m 기억, e 증거, w 들은 말
 /more 카드 사건     이미 있는 카드를 다른 사건에서도 쓰게 한다
 /site a 이름 | before=이 장면이 든 고비 앞 bg=배경 free=시간 if=조건     다음 줄들은 들어올 때의 글
 /obj 키 그림 이름 | 설명     /man 인물 | 설명     /do 한 칸짜리 조사     /use 카드     /out 나갈 때의 글
 /to 카드 상대 [장면 또는 사건]     카드를 꺼냈을 때의 반응
 /graft 장면 | 글귀     그 글귀가 든 줄 뒤에 끼운다
 /here 장면 인물 …     말도 하지 않고 이름도 뜨지 않지만 그 자리에 있는 사람 */
const ALIAS={조시마:'muk',반죽:'dough','K사 직원':'kguard',경비원:'kguard',빚쟁이:'triaxe','중지 아우':'punk','하얀 사람':'queequeg',이웃:'villager',심문관:'inq','담당 직원':'clerk',장사꾼:'taxman','N사 직원':'clerk','듀이의 어머니':'villager','떡집 주인':'cook','주머니를 뒤지던 아이':'ire','시오미 요루':'yoru','소지 아비':'yoru','브랜드 매니저':'brandm',라피스:'lapis','쪽빛노인':'indigo','거울 속의 이상':'t_yisang','도끼를 든 로쟈':'t_rodya','쥐어진 싱클레어':'t_sinc',초소장:'t_outis',시험관:'t_exam',주인:'villager',아이:'pip',단테:'dante',베르길리우스:'vergil',카론:'charon',원본:'origin','G사 패잔병':'gbug',늑대:'wolf','눈이 붉은 자':'vergil',패잔병:'gbug',역무원:'conductor',이그나츠:'conductor',화관지기:'villager','촌장 오벨':'villager','영업 3팀 사원':'clerk',하녀장:'cook',레안드로:'leandro',오타비아:'ottavia',소드:'sode',산초:'donqui','큰 아우':'midbro',간수:'warden',은둔자:'heinrich','브랜드 디렉터':'rouge','푸른 여인':'bluelady',뷔페:'buffet',도슨트:'docent',임대옥:'daiyu',아세아:'asea',슈렌느:'shrenne',카르멘:'carmen',마왕:'erlking',돌시네아:'dul',리카르도:'ricardo',아이드:'aida',스미:'pirate',촌장:'villager',재봉사:'inq',선인:'jiamu','푸른 옷의 여인':'bluelady','석상 머리':'alex',사장:'bong','흑운회 조직원':'kuro','유로지비 대장':'tcap',브누아:'benoit','20구 유로지비':FOE.yuroT.look,'기록부 직원':'censor',카세티:'cassetti','시간 살인마':'timekiller',산타타:'santata','붉은 눈':'vergil',할머니:'cook','부엌 할머니':'cook'};
Object.assign(CNAME,{cassetti:'카세티',censor:'기록부 직원',conductor:'이그나츠',docent:'도슨트',midbro:'큰 아우',santata:'산타타',timekiller:'시간 살인마',villager:'촌장',cook:'부엌 할머니'});
/* 거울 너머 본사의 부장들. bu_ 는 이야기에 나오는 사람 모습이고, se_ 는 격리 구역에서 마음이 터져 나온 모습이다 */
for(const[k,n]of[['malkuth','말쿠트'],['yesod','예소드'],['hod','호드'],['netzach','네짜흐'],['tiphereth','티페리트'],['gebura','게부라'],['chesed','헤세드'],['binah','비나'],['hokma','호크마']]){CNAME['bu_'+k]=n;ALIAS[n]='bu_'+k}
ALIAS['14호']='origin';
/* 말하는 이름을 인물로. 사람 자료에 있는 이름이 먼저다 */
const whoKey=(()=>{const m={...ALIAS};for(const k in CNAME)m[CNAME[k]]=k;for(const k in SINNER)m[SINNER[k].n]=k;const p={};for(const k in PPL)if(!p[PPL[k].n])p[PPL[k].n]=m[PPL[k].n]=k;return n=>{if(m[n])return m[n];for(const k in PPL)if(PPL[k].n==n)return m[n]=k;return''}})();
/* 현장에서 얻는 경험은 덤이다. 전투로 크는 속도를 앞지르지 않게 줄여 준다 */
const SITEXP=.4;
const SITES={rx:[],here:{},grant:{}};
function SITE(t){
 const out=[],fxp=s=>s.replace(/\bexp\+(\d+)/g,(_,n)=>'exp+'+Math.max(5,Math.round(n*SITEXP)));
 let arc='',S=null,P=null,buf=null;const kv=s=>Object.fromEntries((s||'').trim().split(/\s+/).filter(Boolean).map(x=>{const i=x.indexOf('=');return[x.slice(0,i),x.slice(i+1)]}));
 const open=id=>{buf=[];out.push([id,buf])};let G_=null;
 for(const raw of t.split('\n')){const s=raw.trim();if(!s)continue;
  if(s[0]!='/'){if(G_)G_.push(fxp(s));else if(buf)buf.push(fxp(s));else throw Error('현장 글 자리 '+s);continue}
  const c=s.match(/^\/(\w+) ?/)[1],r=s.slice(c.length+1).trim(),q=r.split(' | ').map(x=>x.trim());buf=null;G_=null;
  if(c=='arc'){arc=r;if(!ARC[arc])throw Error('사건 '+r);S=P=null}
  else if(c=='card'){const[,id,n]=q[0].match(/^(\S+) (.+)$/),o=kv(q[2]);if(CARD[id])throw Error('카드 겹침 '+id);if(!/^[mew]_[a-z]+$/.test(id)||!q[1])throw Error('카드 '+s);CARD[id]={a:arc,t:id[0],n,d:q[1],i:o.i||'paper',...(o.till?{till:o.till}:{}),...(o.to?{to:o.to.split(',')}:{}),...(o.if?{if:o.if}:{})};if(id[0]=='m')(SITES.grant[arc]=SITES.grant[arc]||[]).push(id)}
  else if(c=='more'){const[k,a]=r.split(' ');if(!CARD[k]||!ARC[a])throw Error('더 '+r);(CARD[k].to=CARD[k].to||[]).push(a)}
  else if(c=='site'){const[,a,n]=q[0].match(/^(\w+) (.+)$/),o=kv(q[1]),id=arc+'_'+a;if(LOOK[id])throw Error('현장 겹침 '+id);S=LOOK[id]={a:arc,n,bg:o.bg,free:+o.free,in:`lk_${id}_in`,out:`lk_${id}_out`,l:[],before:o.before,id,...(o.if?{if:o.if}:{})};P=null;open(S.in)}
  else if(c=='obj'){const m=q[0].match(/^(\w+) (\w+) (.+)$/);P={k:m[1],p:m[2],n:m[3],v:q[1],a:[],...(['crack','board','poster','door'].includes(m[2])?{w:1}:{})};if(S.l.some(p=>p.k==P.k))throw Error('물건 겹침 '+s);S.l.push(P)}
  else if(c=='man'){P={k:q[0],v:q[1],a:[]};S.l.push(P)}
  else if(c=='do'){const id=`lk_${S.id}_${P.k}_${P.a.length}`;P.a.push([r,id]);open(id)}
  else if(c=='use'){const id=`lk_${S.id}_${P.k}_u_${r}`;(P.use=P.use||{})[r]=id;open(id)}
  else if(c=='out')open(S.out)
  else if(c=='to'){const[k,w,at]=r.split(/\s+/);SITES.rx.push({c:k,w,at:at||'',a:arc});open(`cx_${k}_${w}${at?'_'+at:CARD[k]&&CARD[k].a!=arc?'_'+arc:''}`)}
  else if(c=='graft'){G_=[];GRAFT.push([q[0],q[1],G_])}
  else if(c=='here'){const[k,...l]=r.split(/\s+/);SITES.here[k]=l}
  else throw Error('모르는 줄 '+s)}
 STORY.push(out.map(([id,b])=>{if(!b.length)throw Error('빈 글 '+id);return`:${id}\n${b.join('\n')}`}).join('\n\n'))}
/* 다 적은 뒤에 한 번: 자리를 고르게 놓고, 사건의 갈림길에 현장을 끼운다 */
function SITEEND(){for(const g of GRAFT)if(Array.isArray(g[2]))g[2]=g[2].join('\n');
 for(const id in LOOK){const D=LOOK[id];if(!D.before)continue;D.l.forEach((p,i)=>p.x=48+i*66);D.W=96+(D.l.length-1)*66}
 for(const a in ARC){const o=ARC[a].cols,l=Object.values(LOOK).filter(D=>D.before&&D.a==a).map(D=>[o.findIndex(c=>c.some(n=>[n.sc,n.pre,n.post].includes(D.before))),D]).sort((x,y)=>x[0]-y[0]);if(!l.length)continue;
  for(const[i,D]of l)if(i<0)throw Error('현장 자리 '+D.id+' '+D.before);
  ARC[a].moved=l.map(x=>x[0]);[...l].reverse().forEach(([i,D])=>o.splice(i,0,[{t:'look',n:/을$|를$/.test(D.n)?D.n:`${D.n} 둘러보기`,lk:D.id,...(D.if?{if:D.if}:{})}]))}}
/* 정해 둔 대사가 없는 사람의 반응. [기억, 물건이나 들은 말, 이미 본 것]. 카드와 사람에 따라 늘 같은 것이 나온다 */
const GENX=[[
 '$은 대답하지 않았다. 대신 내가 언제부터 그걸 알았는지 세어 보는 눈을 했다.',
 '$은 웃지도 화내지도 않았다. 다만 나와의 거리를 반걸음 늘렸다.',
 '말이 끝나고 한참 조용했다. $은 내 말을 못 들은 것으로 하기로 한 모양이었다.',
 '$은 뒤를 한 번 돌아보았다. 내가 다른 누군가에게 말한 줄 안 것이다.',
 '$은 고개를 갸웃했다. 맞는 말일지는 몰라도, 이 사람에게 할 말은 아니었다.',
 '아무 일도 일어나지 않았다. $의 눈초리만 조금 가늘어졌다.'],[
 '$은 받아 들지 않고 눈으로만 훑었다. 모르는 물건이라는 얼굴이었다.',
 '$은 잠깐 들여다보고 도로 내 쪽으로 밀었다.',
 '$은 고개를 저었다. 여기서는 쓸모가 없는 듯했다.',
 '$의 표정은 그대로였다. 이걸 알아볼 사람은 따로 있을 것이다.',
 '$은 어깨를 으쓱했다. 나도 도로 집어넣었다.',
 '한참 기다렸지만 $은 그것에 대해 아무 말도 하지 않았다.'],[
 '$은 이미 본 것이라는 듯 손을 내저었다.',
 '두 번째였다. $은 이번에는 보지도 않았다.',
 '$은 아까와 같은 얼굴을 했다. 바뀐 것은 없었다.']];
