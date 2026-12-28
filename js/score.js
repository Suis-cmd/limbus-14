/* 배경음 악보. 이 게임을 위해 새로 지은 가락이다(원작의 음악이나 가락은 쓰지 않는다).
   b 빠르기, t 한 마디의 박(보통 4), sw 흔들리는 박(0~1), F 마디 묶음의 차례, lp 되풀이할 때 돌아갈 자리, S 묶음마다의 화음(칸 = 한 마디, 쉼표 = 마디를 나눔), a 주변 소리
   L 겹: [악기, 하는 일, {묶음 이름들:악보}, {v 데시벨, p 좌우, o 옥타브, h 싸움이 이만큼 달아올라야 들림, c 화음의 가운데 높이, w 울림}]
   하는 일  m 가락(음/길이, 길이는 16분음표 수, 이어서 같으면 생략, r 쉼, ~ 미끄러져 들어감, ! 세게)   a 화음을 차례로(숫자가 화음의 몇 번째 음인지)
            c 화음을 끊어 치기(x 치고 - 끌고 . 쉼)   p 화음을 길게   b 낮은음(r 으뜸 5 다섯째 3 셋째 o 옥타브 위 a 다음 음으로 가는 반음)   d 북(이름:x..o) */
const Score=(()=>{
const N={c:0,d:2,e:4,f:5,g:7,a:9,b:11},Q={'':[0,4,7],m:[0,3,7],5:[0,7],7:[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],m9:[0,3,7,10,14],9:[0,4,7,10,14],M9:[0,4,7,11,14],6:[0,4,7,9],m6:[0,3,7,9],69:[0,4,7,9,14],dim:[0,3,6],dim7:[0,3,6,9],m7b5:[0,3,6,10],sus4:[0,5,7],sus2:[0,2,7],'7sus4':[0,5,7,10],aug:[0,4,8],'7b9':[0,4,7,10,13],'7s9':[0,4,7,10,15],add9:[0,4,7,14],madd9:[0,3,7,14],mM7:[0,3,7,11],'7b13':[0,4,8,10]};
const pc=x=>(N[x[0].toLowerCase()]+[...x.slice(1)].reduce((n,c)=>n+(c=='#'?1:c=='b'?-1:0),0)+12)%12;
const note=x=>{const m=/^([a-g])([#b]*)(\d)$/.exec(x);if(!m)throw Error('음 '+x);return 12*(+m[3]+1)+N[m[1]]+[...m[2]].reduce((n,c)=>n+(c=='#'?1:-1),0)};
const chord=x=>{const m=/^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/.exec(x);if(!m||!Q[m[2]])throw Error('화음 '+x);const r=pc(m[1]);return{r,b:m[3]?pc(m[3]):r,i:Q[m[2]],x}};
/* 가운데 높이에 가장 가까운 자리바꿈 */
const voice=(c,ct,n)=>{let L=c.i.map(i=>(c.r+i)%12);if(L.length>4)L=L.filter((_,i)=>i!=0);const o=L.map(p=>{let m=ct-6+((p-(ct-6))%12+12)%12;return m}).sort((a,b)=>a-b);while(n&&o.length<n)o.push(o[o.length-L.length]+12);return o};
const DV={k:1,kj:.7,ke:1.05,s:.85,sb:.42,se:.85,g:.3,h:.2,o:.26,r:.24,c:.42,t:.75,u:.8,i:.32,w:.4,p:.6,e:.2,j:.22,a:.5,q:.95,b:.35,l:.22,L:.26,z:.35,G:.6,V:.7,m:.5,n:.35};
const DR={m:0,a:-7.5,c:-9,p:-15,b:-1.5,d:0},WT={m:.32,a:.3,c:.22,p:.45,b:.03,d:.07},PN={a:.28,c:-.28};
const SONG={},ALIAS={},BOSS={},GAIN={},memo={};
const pats=x=>x.replace(/[\s|]/g,'');
function make(name){if(memo[name])return memo[name];const s=SONG[name],bl=(s.t||4)*4,at={},ev=[],bar=[];let p=0;const secs=[...s.F].map((k,i)=>{const C=s.S[k].trim().split(/\s+/).map(b=>b.split(',').map(chord)),o={k,p,n:C.length,C};at[i]=p;p+=C.length*bl;return o}),tot=p,need=new Map();
 const cat=(sc,st)=>{const b=sc.C[Math.floor(st/bl)],q=Math.floor((st%bl)/(bl/b.length));return b[q]},nextc=(sc,si)=>(sc.C[si]||(secs[(secs.indexOf(sc)+1)%secs.length].C[0]))[0];
 const L=s.L.map(([ins,job,parts,o={}],l)=>{const vol=DR[job]+(o.v||0),oc=12*(o.o||0),put=(t,m,d,v,x)=>{(ev[t]=ev[t]||[]).push({l,ins:job=='d'?'dr':ins,m,d,v,...x});need.set((job=='d'?'dr':ins)+'|'+(job=='d'?m:Band.root(m)),[job=='d'?'dr':ins,m])};
  secs.forEach((sc,si)=>{const pk=Object.keys(parts).find(k=>k=='*'||k.includes(sc.k));if(!pk||!parts[pk])return;const src=parts[pk],len=sc.n*bl;
   if(job=='m'){let q=0,d=4,i=0;for(const w of src.split(/[\s|]+/)){if(!w)continue;let x=w;const g=x[0]=='~',ac=x.endsWith('!');x=x.replace(/[~!]/g,'');const[a,b]=x.split('/');if(b)d=+b;if(q>=len)break;if(a!='r'){const m=note(a)+oc;put(sc.p+q,m,d*(d>2?.97:.9),(ac?1.18:1)*(q%bl==0?1:q%4==0?.94:.86)*(d>=6?1.02:.96),g?{gl:-2}:0)}q+=d}return}
   if(job=='p'){let q=0;while(q<len){const c=cat(sc,q);let d=1;while(q+d<len&&cat(sc,q+d)===c)d++;const e=Math.min(d,bl*2);for(const m of voice(c,(o.c||60)+oc,src.length>1?+src:0))put(sc.p+q,m,e*1.02,.8);q+=e}return}
   if(job=='d'){for(const v of src.split(';')){const[k,z]=v.split(':'),K=k.trim(),x=pats(z);for(let q=0;q<len;q++){const ch=x[q%x.length];if(!'xXo'.includes(ch))continue;if(o.f!==0&&sc.n>3&&q>=len-4&&'k ke s se sb h'.split(' ').includes(K))continue;put(sc.p+q,K,0,DV[K]*(ch=='X'?1.3:ch=='o'?.45:1),{dr:1})}}
    if(o.f!==0&&sc.n>3){['s','s','t','u'].forEach((k,i)=>put(sc.p+len-4+i,k,0,DV[k]*(.62+.12*i),{dr:1}));put(sc.p,'c',0,DV.c,{dr:1})}return}
   const x=pats(src);for(let q=0;q<len;q++){const ch=x[q%x.length];if(ch=='.'||ch=='-')continue;const c=cat(sc,q);let d=1;while(q+d<len&&x[(q+d)%x.length]=='-')d++;
    if(job=='c'){for(const m of voice(c,(o.c||60)+oc))put(sc.p+q,m,d,(q%bl==0?1:.88)*(ch=='X'?1.25:1))}
    else if(job=='a'){const V=voice(c,(o.c||60)+oc,8);put(sc.p+q,V[+ch],Math.max(d,3),q%bl==0?1:q%4==0?.92:.8,{rg:o.rg})}
    else if(job=='b'){const lo=o.c||38,b=lo-5+((c.b-(lo-5))%12+12)%12,third=c.i.includes(3)?3:4,m=ch=='5'?b+7:ch=='3'?b+third:ch=='o'?b+12:ch=='7'?b+10:ch=='a'?(z=>z-1)(lo-5+((nextc(sc,Math.floor(q/bl)+1).b-(lo-5))%12+12)%12):b;put(sc.p+q,m+oc,d*(d>1?.95:.9),q%bl==0?1:.9)}}});
  return{v:vol,p:o.p??(PN[job]||0),w:o.w??WT[job],h:o.h||0,ins,job}});
 for(let i=0;i<tot;i+=bl)bar[i]=1;return memo[name]={b:s.b,sw:s.sw?s.sw*.66:0,t:s.t||4,a:s.a,L,ev,bar,tot,lp:at[s.lp||0]||0,g:GAIN[name]??.5,need:[...need.values()],secs}}
return{SONG,ALIAS,BOSS,GAIN,make,chord,voice,note}})();
