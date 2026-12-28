/* 악기: 소리 파일 없이 그 자리에서 계산해 만든 짧은 견본(AudioBuffer)이다. 악보는 js/score.js, 연주는 js/sound.js 가 한다.
   Band.get(문맥, 악기, 높이) 는 가까운 높이의 견본과 그 높이를 돌려준다. 견본마다 귀에 들리는 크기를 똑같이 맞춰 두므로 악보에서는 데시벨만 적으면 된다 */
const Band=(()=>{
const SR=32000,TAU=Math.PI*2,mid=m=>440*2**((m-69)/12);
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
/* 거르개. 종류: lp hp bp pk(봉우리) */
const bq=(a,ty,f,q=.7,g=0)=>{const w=TAU*Math.min(f,SR*.46)/SR,c=Math.cos(w),s=Math.sin(w)/(2*q),A=10**(g/40);let b0,b1,b2,a0,a1=-2*c,a2;
 if(ty=='lp'){b0=(1-c)/2;b1=1-c;b2=b0;a0=1+s;a2=1-s}else if(ty=='hp'){b0=(1+c)/2;b1=-1-c;b2=b0;a0=1+s;a2=1-s}else if(ty=='bp'){b0=s;b1=0;b2=-s;a0=1+s;a2=1-s}else{b0=1+s*A;b1=-2*c;b2=1-s*A;a0=1+s/A;a2=1-s/A}
 let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<a.length;i++){const x=a[i],y=(b0*x+b1*x1+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=x;y2=y1;y1=y;a[i]=y}return a};
const buf=d=>new Float32Array(Math.ceil(d*SR)),noise=d=>{const a=buf(d);for(let i=0;i<a.length;i++)a[i]=rnd();return a};
const mix=(a,b,v=1)=>{const n=Math.min(a.length,b.length);for(let i=0;i<n;i++)a[i]+=b[i]*v;return a},env=(a,f)=>{for(let i=0;i<a.length;i++)a[i]*=f(i/SR);return a},dec=(a,t,at=.001)=>env(a,x=>Math.min(1,x/at)*Math.exp(-x/t)),shape=(a,f)=>{for(let i=0;i<a.length;i++)a[i]=f(a[i]);return a};
const sin=(d,f,to,gl,t0=0)=>{const a=buf(d);let p=t0;for(let i=0;i<a.length;i++){const t=i/SR,h=to?to+(f-to)*Math.exp(-t/gl):f;a[i]=Math.sin(p);p+=TAU*h/SR}return a};
/* 배음표 하나를 한 주기 파형으로 */
const TN=2048,table=(f,amp)=>{const T=new Float32Array(TN+1),N=Math.min(70,Math.floor(13500/f));for(let n=1;n<=N;n++){const v=amp(n,n*f);if(Math.abs(v)<1e-4)continue;const ph=n*n*.7;for(let i=0;i<=TN;i++)T[i]+=v*Math.sin(TAU*n*i/TN+ph)}return T};
const form=(h,L)=>L.reduce((s,[f,w,g])=>s+g/(1+((h-f)/w)**2),0);
/* 길게 끄는 악기. 되풀이 구간에 떨림과 주기가 딱 맞아떨어지게 해서 이음매가 없다 */
function sus(f,o){const at=.6,lp=Math.max(1,Math.round(2*1))*1,L=Math.round(f*2)/f,len=Math.round(L*SR)/SR,a=buf(at+len+.02),n=o.v||1,vr=Math.round((o.vr||5.2)*len)/len,T=table(f,o.amp),D=o.dark?table(f,o.dark):null;
 for(let k=0;k<n;k++){const c=n>1?(k/(n-1)*2-1)*(o.det||8):0,fq=Math.round(f*2**(c/1200)*len)/len,vp=n>1?k*2.1:0,vd=(o.vd||0)*(n>1?.6:1);let p=(k*.37)%1;for(let i=0;i<a.length;i++){const t=i/SR,vi=vd?vd*Math.min(1,Math.max(0,t-.12)*3.5)*Math.sin(TAU*vr*t+vp):0;p+=fq*(1+vi*.000578)/SR;if(p>=1)p-=1;const x=p*TN,j=x|0,r=x-j;let v=T[j]+(T[j+1]-T[j])*r;if(D){const w=Math.exp(-t/(o.dt||.05));const u=D[j]+(D[j+1]-D[j])*r;v=v*(1-w)+u*w}a[i]+=v}}
 if(o.trem){const tr=Math.round(o.trem*len)/len;env(a,t=>1-.22*(1+Math.sin(TAU*tr*t)))}
 if(o.br){const z=noise(a.length/SR);bq(z,'bp',Math.min(9000,f*(o.bf||2)),o.bq||1.2);for(let i=0,s=Math.round((at)*SR),e=s+Math.round(len*SR),x=3200;i<x;i++){const w=i/x;z[e-x+i]=z[e-x+i]*Math.sqrt(1-w)+z[s-x+i]*Math.sqrt(w)}let q=0;for(const v of a)q=Math.max(q,Math.abs(v));mix(a,z,o.br*q)}
 const ta=o.a||.05;env(a,t=>t<ta?(t/ta)**.7*(o.over?1+o.over*Math.sin(Math.PI*t/ta):1):1);return{a,ls:at,le:at+len,r:o.r||.12}}
/* 뜯는 줄 */
function ks(f,o={}){const d=o.d||2,a=buf(d),P=SR/f,s=o.s??.5,D=P-s-.5,N=Math.floor(D),fr=D-N,C=(1-fr)/(1+fr),L=new Float32Array(N+1),ex=noise((N+2)/SR);bq(ex,'lp',o.b||6000,.6);const pk=Math.max(1,Math.round(N*(o.pos||.18)));for(let i=0;i<=N;i++)L[i]=ex[i]-(i>=pk?ex[i-pk]*.85:0);
 const rho=10**(-3/(f*(o.t60||d))),b=o.buzz||0;let i0=0,xp=0,ax=0,ay=0;for(let i=0;i<a.length;i++){const x=L[i0];a[i]=x;let y=rho*((1-s)*x+s*xp);xp=x;if(b)y=y>0?y*(1-b*Math.min(1,y)*.12):y;const z=C*y+ax-C*ay;ax=y;ay=z;L[i0]=z;if(++i0>=N)i0=0}return env(a,t=>Math.min(1,(d-t)*20))}
/* 배음이 저마다 다른 빠르기로 스러지는 소리: [배수, 크기, 줄어드는 시간] */
const ring=(f,L,d)=>{const a=buf(d);for(const[m,v,t]of L){const h=f*m;if(h>14000)continue;const w=TAU*h/SR,c=2*Math.cos(w),k=Math.exp(-1/(t*SR)),ph=m*1.3;let y1=Math.sin(ph-w),y2=Math.sin(ph-2*w),e=v;for(let i=0;i<a.length;i++){const y=c*y1-y2;y2=y1;y1=y;a[i]+=y*e;e*=k}}return env(a,t=>Math.min(1,t*900)*Math.min(1,(d-t)*20))};
const pno=(f,bright=1)=>{const L=[],N=Math.min(22,Math.floor(11000/f)),B=.0002+f*f*2e-9;for(let n=1;n<=N;n++){const v=Math.exp(-n*.23/bright)*(n%7==0?.35:1)*(n==1&&f<150?.6:1),t=(3.2*(200/(f+140))+.35)/(1+n*.17);L.push([n*Math.sqrt(1+B*n*n),v,t*.35],[n*Math.sqrt(1+B*n*n)*1.0006,v*.45,t*1.4])}const a=ring(f,L,2.8),k=dec(bq(noise(.08),'bp',1400,.6),.012);let p=0;for(let i=0;i<4000;i++)p=Math.max(p,Math.abs(a[i]));return mix(a,k,p*.3)};
const fm=(f,r,I,ti,d,t)=>{const a=buf(d);for(let i=0;i<a.length;i++){const x=i/SR;a[i]=Math.sin(TAU*f*x+I*Math.exp(-x/ti)*Math.sin(TAU*f*r*x))*Math.exp(-x/t)*Math.min(1,x*600)}return env(a,x=>Math.min(1,(d-x)*20))};
const cab=a=>bq(bq(bq(bq(a,'hp',95,.7),'pk',1300,.8,4),'lp',4300,.8),'lp',5200,.7);
const amp=(a,g)=>{let p=0;for(const v of a)p=Math.max(p,Math.abs(v));bq(a,'hp',120,.6);return cab(shape(a,x=>{const y=x/p*g;return Math.tanh(y+.18)-.177}))};
const saw=(n,h)=>1/n,str=(n,h)=>form(h,[[300,260,1],[700,400,.7],[1500,900,.45],[3000,1400,.3]])*1.6/Math.sqrt(n)*Math.min(1,14/n);
const I={
 /* 치거나 뜯는 것 */
 piano:f=>pno(f),mpno:f=>bq(pno(f,.55),'lp',2600,.6),grand:f=>pno(f,1.5),
 rhodes:f=>env(mix(fm(f,1,1.5,.5,2.4,.9),fm(f,14,.3,.05,2.4,.06),.18),t=>1-.12*(1+Math.sin(TAU*4.6*t))),
 harp:f=>ks(f,{d:2.4,t60:3.4,b:2600,pos:.42}),nylon:f=>bq(ks(f,{d:1.8,t60:2.4,b:2900,pos:.22}),'pk',220,1.2,4),steel:f=>ks(f,{d:2,t60:3,b:7000,pos:.13,s:.35}),
 shami:f=>{const a=ks(f,{d:1,t60:1.1,b:8000,pos:.08,s:.42,buzz:.8});mix(a,dec(bq(noise(.06),'bp',900,1),.012),.9);return bq(bq(a,'pk',1150,1.4,8),'hp',220,.7)},
 koto:f=>bq(ks(f,{d:2,t60:2.4,b:5200,pos:.1,s:.42}),'pk',900,1.2,4),zheng:f=>bq(ks(f,{d:2.4,t60:3.4,b:7500,pos:.12,s:.36}),'pk',1700,1,5),
 pipa:f=>bq(ks(f,{d:1,t60:1.2,b:7000,pos:.1,s:.45}),'pk',1500,1.5,6),banjo:f=>bq(ks(f,{d:.8,t60:.8,b:8000,pos:.1,s:.4}),'pk',800,1.2,6),
 hpsi:f=>bq(mix(ks(f,{d:1.8,t60:2,b:12000,pos:.06,s:.28}),ks(f*2,{d:1.8,t60:1.6,b:12000,pos:.06,s:.3}),.6),'hp',160,.7),pizz:f=>ks(f,{d:.5,t60:.45,b:2600,pos:.3}),
 vibes:f=>env(ring(f,[[1,1,1.3],[4,.25,.4],[10,.07,.08]],2.6),t=>1-.2*(1+Math.sin(TAU*5.4*t))),mar:f=>ring(f,[[1,1,.22],[3.93,.3,.07],[9.2,.1,.025]],.8),
 cel:f=>ring(f,[[1,1,.9],[3,.12,.4],[4.2,.22,.25],[8.6,.06,.1]],2.2),mbox:f=>ring(f,[[1,1,.8],[2,.1,.5],[6.27,.35,.16],[12.1,.08,.05]],2),
 bell:f=>ring(f,[[.5,.5,2.4],[1,1,1.7],[1.19,.45,1.3],[1.5,.35,1.1],[2,.6,.9],[2.51,.28,.6],[3.01,.2,.4],[4.17,.14,.25],[5.43,.08,.15]],3.4),glock:f=>ring(f,[[1,1,1],[2.76,.4,.35],[5.4,.2,.12]],1.8),
 /* 왜곡한 기타 */
 gtr:f=>{const a=ks(f,{d:2.4,t60:5,b:6500,pos:.12,s:.3});mix(a,ks(f*1.4983,{d:2.4,t60:5,b:6500,pos:.12,s:.3}),.85);mix(a,ks(f*2.002,{d:2.4,t60:4,b:6500,pos:.13,s:.3}),.5);return amp(a,9)},
 mute:f=>{const a=ks(f,{d:.34,t60:.34,b:2600,pos:.1,s:.5});mix(a,ks(f*1.4983,{d:.34,t60:.3,b:2600,pos:.1,s:.5}),.8);return env(amp(a,7),t=>Math.exp(-t/.13))},
 clean:f=>{const a=ks(f,{d:1.8,t60:2.4,b:5200,pos:.2,s:.4});return env(shape(a,x=>Math.tanh(x*1.4)),t=>1-.16*(1+Math.sin(TAU*5.2*t)))},
 /* 낮은음 */
 sbass:f=>{const a=ks(f,{d:1.2,t60:1.6,b:1700,pos:.2});mix(a,dec(sin(1.2,f),.5),.5);return shape(a,x=>Math.tanh(x*2))},upr:f=>bq(mix(ks(f,{d:1.2,t60:1.1,b:1300,pos:.3}),dec(sin(1.2,f),.35),.7),'pk',700,1,4),
 dbass:f=>{const T=table(f,(n,h)=>1/n*(h>2600?.3:1)),a=buf(1);let p=0;for(let i=0;i<a.length;i++){p=(p+f/SR)%1;a[i]=T[p*TN|0]}const lo=bq(a.slice(),'lp',320,.9);env(a,t=>Math.exp(-t/.09));mix(a,lo,.9);return env(shape(a,x=>Math.tanh(x*1.8)),t=>Math.min(1,t*500)*Math.exp(-t/.45))},
 /* 두드리는 높은음·낮은음 */
 timp:f=>mix(ring(f,[[1,1,.6],[1.5,.55,.35],[1.99,.4,.25],[2.44,.2,.15]],1.6),dec(bq(noise(.1),'lp',900),.02),.6),
 /* 길게 끄는 것 */
 strs:f=>sus(f,{v:6,det:11,vd:12,amp:str,a:.16,r:.28}),stac:f=>{const s=sus(f,{v:5,det:9,amp:str,a:.012});return env(s.a.slice(0,SR*.5|0),t=>Math.exp(-t/.11))},vln:f=>sus(f,{amp:str,vd:22,vr:5.7,br:.03,a:.07,r:.14,bf:5}),cello:f=>sus(f,{amp:(n,h)=>form(h,[[220,160,1],[480,240,.8],[1100,500,.4]])*1.5/Math.sqrt(n),vd:18,vr:5,br:.025,a:.08,r:.2}),
 erhu:f=>sus(f,{amp:(n,h)=>form(h,[[620,260,1],[1500,420,.9],[2700,700,.5]])*1.3/n**.35,vd:34,vr:5.9,br:.05,bf:4,a:.06,r:.13}),
 brass:f=>sus(f,{v:3,det:7,amp:(n,h)=>Math.exp(-h/2400)*(n<2?.8:1),dark:(n,h)=>Math.exp(-h/550),dt:.05,vd:5,a:.04,over:.15,r:.14}),horn:f=>sus(f,{v:2,det:5,amp:(n,h)=>Math.exp(-h/850),dark:(n,h)=>Math.exp(-h/330),dt:.09,vd:5,a:.07,r:.2}),
 mtpt:f=>sus(f,{amp:(n,h)=>form(h,[[1500,500,1],[2900,900,.6]])+.12*Math.exp(-h/900),dark:(n,h)=>Math.exp(-h/900),dt:.04,vd:14,br:.03,a:.03,r:.1}),sax:f=>sus(f,{amp:(n,h)=>form(h,[[560,300,1],[1250,420,.65],[2600,900,.3]])*1.2/n**.25,dark:(n,h)=>Math.exp(-h/600),dt:.05,vd:20,vr:5,br:.06,bf:3,a:.045,r:.12}),
 clar:f=>sus(f,{amp:(n,h)=>(n%2?1:.12)/n*Math.exp(-h/5200)*1.4,vd:6,br:.025,a:.045,r:.1}),flute:f=>sus(f,{amp:(n)=>[0,1,.38,.14,.05,.02][n]||0,vd:14,vr:5,br:.14,bf:2.5,a:.07,r:.14}),shaku:f=>sus(f,{amp:(n)=>[0,1,.22,.24,.05,.05][n]||0,vd:30,vr:4.6,br:.34,bf:1.6,a:.1,r:.18}),
 acc:f=>sus(f,{v:3,det:13,amp:(n,h)=>(n%2?1:.65)/n**.8*Math.exp(-h/4200),a:.04,r:.08}),org:f=>sus(f,{amp:n=>[0,.9,1,.55,.6,0,.3,0,.35][n]||0,trem:6.2,v:2,det:4,a:.012,r:.06}),pipe:f=>sus(f,{v:2,det:3,amp:n=>[0,1,.8,.35,.6,.1,.2,.06,.4,0,0,0,.12,0,0,0,.16][n]||0,a:.06,r:.35}),
 choir:f=>sus(f,{v:5,det:14,vd:16,vr:4.8,amp:(n,h)=>form(h,[[680,130,1],[1080,150,.6],[2600,260,.22],[3300,300,.12]])/n**.2+.05/n,br:.02,a:.22,r:.4}),mchor:f=>sus(f,{v:5,det:14,vd:10,vr:4.4,amp:(n,h)=>form(h,[[420,110,1],[820,130,.5],[2300,300,.1]])/n**.2+.05/n,br:.02,a:.12,r:.35}),
 pad:f=>sus(f,{v:4,det:13,amp:(n,h)=>1/n*Math.exp(-h/1400),a:.35,r:.6}),lead:f=>sus(f,{v:3,det:12,amp:(n,h)=>1/n*Math.exp(-h/5200),vd:8,a:.01,r:.09}),sq:f=>sus(f,{amp:(n,h)=>n%2?1/n*Math.exp(-h/6500):0,vd:7,a:.006,r:.05}),
 reese:f=>{const s=sus(f,{v:3,det:26,amp:(n,h)=>1/n*Math.exp(-h/1100),a:.01,r:.06});shape(s.a,x=>Math.tanh(x*1.6));return s},ther:f=>sus(f,{amp:n=>[0,1,.12,.05][n]||0,vd:34,vr:5.4,a:.12,r:.2}),
 whis:f=>sus(f,{amp:n=>[0,1,.03][n]||0,vd:16,vr:5.2,br:.12,bf:1,bq:5,a:.05,r:.1})
};
/* 북과 부딪는 것 */
const click=(d,f,q,t)=>dec(bq(noise(d),'bp',f,q),t),MT=[[1,1,.5],[1.48,.8,.4],[2.23,.7,.35],[3.17,.6,.3],[4.6,.5,.22],[6.3,.4,.16]];
const D={
 k:()=>{const a=dec(sin(.4,165,47,.035,1.2),.13);mix(a,click(.03,3200,.7,.004),.5);return shape(a,x=>Math.tanh(x*2.2))},kj:()=>mix(dec(sin(.4,105,56,.04),.12),click(.03,900,.7,.008),.35),ke:()=>shape(mix(dec(sin(.6,260,43,.028,1),.2),click(.02,5000,.6,.002),.5),x=>Math.tanh(x*3)),
 s:()=>{const a=dec(sin(.3,330,185,.02),.07);mix(a,dec(bq(bq(noise(.3),'hp',900),'pk',3600,.7,5),.085),.75);return shape(a,x=>Math.tanh(x*1.9))},sb:()=>env(bq(bq(noise(.3),'bp',2600,.5),'hp',500),t=>Math.min(1,t/.03)*Math.exp(-t/.09)),se:()=>shape(mix(dec(sin(.3,260,170,.02),.05),dec(bq(noise(.35),'hp',1500),.11),.9),x=>Math.tanh(x*2.6)),
 g:()=>dec(bq(noise(.12),'bp',2200,.6),.03),
 h:()=>dec(bq(mix(noise(.12),ring(3300,MT,.12),.12),'hp',7000,.8),.024),o:()=>dec(bq(mix(noise(.6),ring(3300,MT,.6),.12),'hp',6200,.8),.17),r:()=>mix(ring(2500,[[1,.5,.5],[1.63,.6,.7],[2.41,.5,.5],[3.3,.4,.4]],1),dec(bq(noise(1),'hp',6500),.12),.5),
 c:()=>dec(bq(mix(noise(1.8),ring(2700,MT,1.8),.15),'hp',3600,.6),.5,.002),t:()=>mix(dec(sin(.5,210,112,.06),.16),click(.05,1300,.7,.01),.3),u:()=>mix(dec(sin(.6,150,76,.07),.2),click(.05,900,.7,.012),.3),
 i:()=>ring(1750,[[1,1,.022],[1.52,.6,.014],[.42,.7,.02]],.12),w:()=>ring(980,[[1,1,.035],[2.6,.4,.012]],.15),p:()=>{const a=buf(.25);for(const x of[0,.011,.021]){const z=click(.2,1500,1,x>.02?.05:.006);for(let i=0;i<z.length&&i+x*SR<a.length;i++)a[i+(x*SR|0)]+=z[i]}return a},
 e:()=>env(bq(noise(.09),'hp',5200),t=>Math.min(1,t/.03)*Math.exp(-t/.022)),j:()=>env(bq(mix(noise(.22),ring(5200,[[1,1,.1],[1.27,.9,.1],[1.61,.8,.09],[2.1,.5,.08]],.22),.35),'hp',4500),t=>Math.min(1,t/.008)*Math.exp(-t/.05)),
 a:()=>shape(ring(620,[[1,1,.3],[2.76,.9,.26],[5.4,.7,.16],[1.7,.6,.2],[8.1,.3,.08]],1),x=>Math.tanh(x*1.2)),q:()=>shape(mix(dec(sin(.8,120,58,.07),.26),click(.08,520,.7,.02),.7),x=>Math.tanh(x*1.7)),b:()=>mix(ring(420,[[1,1,.05],[1.7,.4,.03]],.25),click(.03,1800,.8,.006),.6),
 l:()=>dec(bq(noise(.03),'bp',3600,5),.007),L:()=>dec(bq(noise(.04),'bp',2300,5),.009),z:()=>env(bq(noise(1.4),'bp',2600,.5),t=>(t/1.35)**2.4*(t>1.36?0:1)),
 G:()=>{const a=ring(92,[[1,1,1.6],[1.52,.8,1.5],[2.03,.7,1.3],[2.74,.8,1.1],[3.4,.6,1],[4.1,.7,.8],[5.3,.5,.6],[6.9,.4,.4],[8.7,.3,.3]],3.2);return env(a,t=>.55+.45*Math.min(1,t/.12))},
 V:()=>shape(mix(dec(sin(1.4,95,34,.12),.45),dec(bq(noise(1.4),'lp',420),.22),1.1),x=>Math.tanh(x*2.2)),m:()=>shape(click(.18,620,1.6,.045),x=>Math.tanh(x*2.5)),n:()=>env(bq(noise(.3),'bp',4200,.8),t=>Math.min(1,t/.02)*Math.exp(-t/.06)*(1+.8*Math.sin(TAU*31*t)))
};
/* 귀에 들리는 크기를 맞춘다: 낮은 울림을 덜고 2~4kHz 를 조금 더 친 뒤, 가장 큰 0.12초의 크기를 기준에 맞춘다 */
function level(a,tg){const w=bq(bq(a.slice(0,Math.min(a.length,SR*1.2|0)),'hp',130,.5),'pk',3000,.6,4),n=SR*.12|0;let s=0,b=0;for(let i=0;i<w.length;i++){s+=w[i]**2;if(i>=n)s-=w[i-n]**2;if(s>b)b=s}let g=tg/Math.sqrt(b/Math.min(n,w.length)+1e-12),p=0;for(const v of a)p=Math.max(p,Math.abs(v));g=Math.min(g,1.6/p);for(let i=0;i<a.length;i++)a[i]*=g;return a}
const mem=new Map(),STEP=5,root=m=>Math.round(m/STEP)*STEP;
function get(c,ins,m){const dr=ins=='dr',r=dr?m:root(m),k=ins+r;let e=mem.get(k);if(!e){seed=1+[...k].reduce((n,x)=>n*31+x.charCodeAt(0)|0,7)%99991;if(seed<=0)seed+=99991;let x=dr?(D[m]||D.h)():I[ins](mid(r));if(x instanceof Float32Array)x={a:x,r:.18};level(x.a,.12);const b=c.createBuffer(1,x.a.length,SR);b.getChannelData(0).set(x.a);e={b,r,ls:x.ls,le:x.le,rel:x.r,dr};mem.set(k,e)}e.at=++get.n;return e}
get.n=0;
/* 오래 안 쓴 견본은 버린다 */
const trim=(max=150)=>{if(mem.size<=max)return;for(const[k]of[...mem].sort((a,b)=>a[1].at-b[1].at).slice(0,mem.size-max))mem.delete(k)};
const has=(ins,m)=>mem.has(ins+(ins=='dr'?m:root(m)));
return{get,has,trim,root,I,D,mem}})();
