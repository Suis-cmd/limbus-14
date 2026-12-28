/* 기술 안무: 기술마다 코인별 자세와 붓자국을 정해 두고 전투 화면이 순서대로 보여 준다.
   한 동작 = "자세!:머무는 시간 효과=값". !가 맞는 순간, ;가 다음 동작, /가 다음 코인, ^가 준비 동작 */
Object.assign(POSE,{
 iai:()=>({hip:[43,67],nk:[52,48],f:[[28,90],[62,90]],h:[[46,62],[40,64]],wa:-124}),
 bu:()=>({hip:[46,65],nk:[54,46],f:[[29,90],[64,90]],h:[[64,62],[34,37]],wa:-56,up:1}),
 bl:()=>({hip:[48,67],nk:[58,49],f:[[27,90],[66,90]],h:[[54,60],[37,61]],wa:-108}),
 over:()=>({hip:[46,62],nk:[46,41],f:[[35,90],[57,90]],h:[[45,20],[50,17]],wa:-42,up:1}),
 down:()=>({hip:[47,68],nk:[57,50],f:[[30,90],[64,90]],h:[[63,65],[70,68]],wa:124}),
 thrust:()=>({hip:[50,67],nk:[58,47],f:[[26,90],[68,90]],h:[[38,55],[79,50]],wa:90}),
 hold:()=>({hip:[44,65],nk:[46,43],f:[[31,90],[58,90]],h:[[34,58],[51,56]],wa:88}),
 pull:()=>({hip:[41,65],nk:[40,44],f:[[30,90],[56,90]],h:[[52,54],[27,52]],wa:86}),
 rise:()=>({hip:[47,64],nk:[50,42],f:[[33,90],[60,90]],h:[[38,56],[67,28]],wa:32}),
 jab:()=>({hip:[49,66],nk:[57,47],f:[[27,90],[64,90]],h:[[44,52],[81,47]],wa:90}),
 cross:()=>({hip:[50,66],nk:[58,46],f:[[28,90],[66,90]],h:[[81,49],[48,54]],wa:70}),
 upper:()=>({hip:[46,62],nk:[48,41],f:[[34,90],[58,90]],h:[[36,54],[67,26]],wa:14}),
 leap:()=>({hip:[46,60],nk:[55,41],f:[[30,79],[58,74]],h:[[66,46],[35,38]],wa:-70,up:1}),
 run:()=>({hip:[48,64],nk:[60,47],f:[[22,80],[64,89]],h:[[70,58],[38,57]],wa:-102}),
 slam:()=>({hip:[44,74],nk:[56,57],f:[[26,90],[60,90]],h:[[66,74],[72,77]],wa:104}),
 slide:()=>({hip:[46,82],nk:[28,75],f:[[64,87],[76,85]],h:[[22,87],[40,66]],wa:-64}),
 bash:()=>({hip:[51,65],nk:[60,46],f:[[28,90],[66,90]],h:[[80,53],[42,59]],wa:-132}),
 shup:()=>({hip:[45,65],nk:[45,44],f:[[33,90],[58,90]],h:[[60,50],[40,62]],wa:158}),
 aim:()=>({hip:[46,64],nk:[46,42],f:[[34,90],[58,90]],h:[[67,47],[60,47]],wa:90}),
 kick:()=>({hip:[46,64],nk:[38,44],f:[[44,90],[83,60]],h:[[30,54],[52,54]],wa:-30}),
 cast:()=>({hip:[46,62],nk:[45,40],f:[[38,90],[55,90]],h:[[29,31],[65,25]],wa:2}),
 stand:()=>({hip:[46,62],nk:[47,40],f:[[41,90],[52,90]],h:[[40,60],[57,62]],wa:152}),
 throw:()=>({hip:[49,66],nk:[58,47],f:[[28,90],[66,90]],h:[[42,56],[78,42]],wa:52}),
 knee:()=>({hip:[44,76],nk:[47,56],f:[[24,90],[58,90]],h:[[38,72],[58,74]],wa:150,eye:1})
});
/* 환상체는 두 자세만 가지므로 가까운 쪽으로 바꾼다 */
const STRIKE={thrust:1,down:1,bu:1,rise:1,jab:1,cross:1,upper:1,slam:1,bash:1,kick:1,throw:1,bl:1,slide:1,hit:1};
{const g=Px.get;Px.get=(l,p='idle0')=>g(l,l.art&&!(p in{idle0:1,idle1:1,wind:1,hit:1,hurt:1,guard:1})?(STRIKE[p]?'hit':'wind'):p)}
const REACH={lance:58,spear:54,harpoon:54,bspear:56,glaive:50,halberd:47,great:50,scythe:46,staff:46,axe:43,sword:44,bat:42,mace:40,hammer:43,saw:42,kara:36,nail:44,brush:46,parasol:46,cane:42,horn:42,pen:40,syringe:38,dagger:36,claw:42,claw2:36,fan:36,hook:34,ladle:36,podao:54,fist:32,none:32};

/* ---- 붓자국과 폭발 ---- */
const Q_=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.max(1,Math.round(w)),Math.max(1,Math.round(h||w)))};
const INK={
 arc(x,f,k){const n=Math.max(14,Math.round(f.r*Math.abs(f.a1-f.a0)/85)),hd=Math.min(1,k*3.6),tl=Math.max(0,k*1.5-.5);for(const[pass,col]of[[0,'#08060c'],[1,f.c],[2,'#fff']])for(let i=0;i<=n;i++){const t=i/n;if(t>hd||t<tl)continue;const v=(t-tl)/Math.max(.01,hd-tl),a=(f.a0+(f.a1-f.a0)*t)*Math.PI/180,w=f.w*Math.sin(Math.min(1,v*1.06)*Math.PI*.86)*(1-k*.55),g=pass==1?w*.5:pass==2?w*.2:w;if(g<.7&&pass||w<.4)continue;const r=f.r+(pass?w*.24:0)+(hash(i*3.1+f.s)-.5)*1.6;Q_(x,col,f.x+f.f*Math.cos(a)*r-g/2,f.y-Math.sin(a)*r*f.ry-g/2,g)}},
 line(x,f,k){const h=1-k,l=f.r*Math.min(1,k*5);for(let i=-3;i<=3;i++){const s=l*(1-Math.abs(i)*.16),y=f.y+i*3+(hash(i+f.s)-.5)*2;Q_(x,i%2?'#08060c':f.c,f.f>0?f.x-s*.3:f.x-s*.7,y,s,i?1:1+3*h);if(!i)Q_(x,'#fff',f.f>0?f.x:f.x-s*.7,y+1,s*.7,1)}const p=f.x+f.f*l*.72;for(let i=0;i<7;i++){Q_(x,'#08060c',p-f.f*i*2-1,f.y-i,2,1);Q_(x,'#08060c',p-f.f*i*2-1,f.y+i+2,2,1)}},
 cut(x,f,k){const h=1-k,a=f.a0*Math.PI/180,n=f.r;for(let i=-n;i<=n;i+=1.2){const w=(1-Math.abs(i)/n)*4*h+.6;if(Math.abs(i)>n*Math.min(1,k*6))continue;Q_(x,'#08060c',f.x+Math.cos(a)*i*f.f-w,f.y-Math.sin(a)*i-w,w*2);Q_(x,Math.abs(i)<n*.6?'#fff':f.c,f.x+Math.cos(a)*i*f.f-w/2,f.y-Math.sin(a)*i-w/2,w)}},
 boom(x,f,k){const n=11;for(let i=0;i<n;i++){const a=i/n*6.283+f.s,r=f.r*(.35+.65*hash(i+f.s))*Math.min(1,k*3.2),q=f.r*.42*(1-k)*(.6+hash(i*7+f.s)*.6);Q_(x,'#120a0c',f.x+Math.cos(a)*r-q/2-1,f.y+Math.sin(a)*r*.8-q/2-1-k*8,q+2);if(k<.75)Q_(x,k<.2?'#fff6d0':k<.42?'#ffc24a':f.c||'#e8522a',f.x+Math.cos(a)*r*.86-q*.36,f.y+Math.sin(a)*r*.68-q*.36-k*8,q*.72)}if(k<.16)Q_(x,'#ffffff',f.x-f.r*.4,f.y-f.r*.35,f.r*.8,f.r*.7)},
 muz(x,f,k){for(let i=0;i<8;i++){const a=(i/7-.5)*1.1,r=f.r*(1-k)*(i%2?.6:1);for(let j=4;j<r;j+=2)Q_(x,j<r*.5?'#fff3c0':'#ffa83a',f.x+f.f*Math.cos(a)*j,f.y+Math.sin(a)*j,2)}},
 shot(x,f,k){const p=Math.min(1,k*2.6);for(let i=0;i<9;i++){const q=p-i*.035;if(q<0)continue;Q_(x,i?i<4?'#ffd98a':f.c:'#fff',f.x+(f.x2-f.x)*q-2,f.y+(f.y2-f.y)*q,4,i<3?2:1)}},
 crack(x,f,k){for(let i=0;i<9;i++){let a=(i/9)*6.283+f.s,p=f.x,y=f.y;const n=f.r*(.5+hash(i+f.s)*.6)*Math.min(1,k*6)/2;for(let j=0;j<n;j++){a+=(hash(i*31+j+f.s)-.5)*.9;p+=Math.cos(a)*2;y+=Math.sin(a)*.62;Q_(x,j%5==4?f.c:'#08060c',p,y,2,1)}}},
 dust(x,f,k){for(let i=0;i<9;i++){const d=(hash(i+f.s)-.5)*2*f.r*Math.min(1,k*2.4),q=5*(1-k)*(.6+hash(i*5+f.s));Q_(x,i%2?'#6a6270':'#a59a96',f.x+d-q/2,f.y-hash(i*3+f.s)*12*k-q/2,q)}},
 bolt(x,f,k){if(k>.12&&k<.2)return;let p=f.x+(hash(f.s)-.5)*30,y=-4;while(y<f.y){const nx=p+(f.x-p)*.16+(hash(y+f.s)-.5)*13,ny=y+5;for(let j=0;j<5;j++){const w=(3.4*(1-k))+1;Q_(x,f.c,p+(nx-p)*j/5-w,y+j,w*2,1);Q_(x,'#fff',p+(nx-p)*j/5-w*.4,y+j,w*.9,1)}p=nx;y=ny}},
 spike(x,f,k){const u=k<.25?k*4:k>.7?(1-k)/.3:1;for(let i=0;i<9;i++){const p=f.x+(i-4)*f.r/4.6+(hash(i+f.s)-.5)*5,h=(f.r*.5+hash(i*3+f.s)*f.r*.9)*u,b=(i-4)*.12;for(let j=0;j<h;j++){const w=3.6*(1-j/h)+.6;Q_(x,'#08060c',p+b*j-w-1,f.y-j,w*2+2,1);Q_(x,j>h*.6?'#fff':f.c,p+b*j-w*.3,f.y-j,w*1.1,1)}}},
 wave(x,f,k){const p=f.x+f.f*(k-.35)*f.r*2;for(let i=0;i<22;i++){const h=(Math.sin(i/21*3.1)*34+hash(i+f.s)*6)*(1-Math.abs(k-.4)),q=p-f.f*i*2.4;Q_(x,'#0a1420',q-1,f.y-h-1,4,h+2);Q_(x,f.c,q,f.y-h,3,h);Q_(x,'#fff',q,f.y-h,3,2)}},
 chain(x,f,k){const n=Math.round(f.r/6),s=Math.min(1,k*4);for(let i=0;i<n*s;i++){const p=f.x+f.f*i*6,y=f.y+Math.sin(i*.6+k*8)*4*(1-s*.6);Q_(x,'#08060c',p-3,y-2,6,5);Q_(x,i%2?'#c9ccd6':'#8a8d9a',p-2,y-1,4,i%2?1:3)}},
 ring(x,f,k){for(let i=0;i<46;i++){const a=i/46*6.283,r=f.r*(.25+.75*Math.min(1,k*2.2));Q_(x,i%3?f.c:'#fff',f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*f.ry,2*(1-k)+1)}},
 splat(x,f,k){for(let i=0;i<13;i++){const a=hash(i+f.s)*6.283,r=f.r*hash(i*3+f.s)*Math.min(1,k*5),q=(2+hash(i*7+f.s)*6)*(1-k*.5),c=Array.isArray(f.c)?f.c[i%f.c.length]:f.c;Q_(x,c,f.x+Math.cos(a)*r-q/2,f.y+Math.sin(a)*r*.8-q/2+k*k*16,q,q*.8);if(i%4==0)Q_(x,c,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r*.8,1.4,k*18)}},
 fly(x,f,k){for(let i=0;i<f.r;i++){const a=hash(i+f.s)*6.283+k*2,r=(8+hash(i*3+f.s)*44)*(.2+k);const px=f.x+Math.cos(a)*r,py=f.y+Math.sin(a)*r*.7+k*14*hash(i*9);const c=Array.isArray(f.c)?f.c[i%f.c.length]:f.c;Q_(x,'#08060c',px-1,py-1,5,3);Q_(x,c,px,py,3,1.6)}},
 wpn(x,f,k){const p=Math.min(1,k*1.8),im=Mv.wim(f.w);x.save();x.translate(Math.round(f.x+(f.x2-f.x)*p),Math.round(f.y+(f.y2-f.y)*p));x.scale(f.f,1);x.rotate(f.spin?k*22:Math.PI/2);if(k<.62)x.drawImage(im,-32,-32);x.restore()},
 beam(x,f,k){const h=f.r*(1-k),X=f.f>0?f.x:0,w=f.f>0?999:f.x;Q_(x,'#08060c',X,f.y-h*.6,w,h*1.2);Q_(x,f.c,X,f.y-h*.45,w,h*.9);Q_(x,'#fff',X,f.y-h*.2,w,h*.4)},
 eye(x,f,k){const o=Math.sin(Math.min(1,k*1.15)*3.14)*f.r*.42;for(let i=-f.r;i<=f.r;i++){const h=o*Math.sqrt(Math.max(0,1-(i/f.r)**2));Q_(x,'#08060c',f.x+i,f.y-h-1,1,h*2+2);Q_(x,'#efe6da',f.x+i,f.y-h,1,h*2);if(Math.abs(i)<f.r*.3)Q_(x,Math.abs(i)<f.r*.12?'#08060c':f.c,f.x+i,f.y-Math.min(h,f.r*.3),1,Math.min(h,f.r*.3)*2)}}
};
const IDUR={arc:.34,line:.26,cut:.3,boom:.5,muz:.14,shot:.24,crack:1.1,dust:.5,bolt:.34,spike:.62,wave:.6,chain:.5,ring:.42,splat:.7,fly:.8,wpn:.5,beam:.5,eye:.75},UNDER={crack:1,dust:0};
Object.assign(Stage.prototype,{
 ink(k,o){if(calm&&(k=='bolt'||k=='boom'&&o.r>40))o.r=Math.min(o.r||20,24);(this.ik=this.ik||[]).push({k,t:0,d:(IDUR[k]||.4)*(o.long||1),s:Math.random()*99,f:1,ry:1,...o})},
 ghost(u,c){if(calm)return;(this.gh=this.gh||[]).push({l:u.l,p:u.pose||'idle0',x:u.x,y:u.y-(u.j||0),f:u.f,z:u.z||1,c,t:0,d:.34})},
 inkUnder(x,dt){if(this.gh)this.gh=this.gh.filter(g=>(g.t+=dt)<g.d);for(const g of this.gh||[]){const im=Px.get(g.l,g.p),[fx,fy]=Px.foot(g.l),c=Stage.tm2||(Stage.tm2=document.createElement('canvas'));c.width=im.width;c.height=im.height;const q=c.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='source-in';q.fillStyle=g.c;q.fillRect(0,0,c.width,c.height);x.save();x.globalAlpha=.5*(1-g.t/g.d);x.translate(Math.round(g.x),Math.round(g.y));x.scale(g.f*g.z,g.z);x.drawImage(c,-fx,-fy);x.restore()}
  if(this.ik){this.ik=this.ik.filter(f=>(f.t+=dt)<f.d);for(const f of this.ik)if(UNDER[f.k]){x.globalAlpha=1-(f.t/f.d)**3;INK[f.k](x,f,f.t/f.d)}}x.globalAlpha=1},
 inkOver(x){if(!this.ik)return;for(const f of this.ik)if(!UNDER[f.k]){const k=f.t/f.d;x.globalAlpha=k<.6?1:(1-k)/.4;INK[f.k](x,f,k)}x.globalAlpha=1}
});

/* ---- 원작 기본 기술: 실제 동작의 순서를 따랐다 ---- */
const MV={
 /* 이상: 낮게 웅크렸다가 등 뒤로 올려 벤다 */
 'yisang.쳐내기':'^iai:130/bu!:130 arc=-30,165/flat!:150 arc=150,-35',
 'yisang.밀어 찌르기':'^iai:90/bu!:130 arc=-10,350,42,.34;run:70 x=4/thrust!:190 line=70 ghost x=10',
 'yisang.연격':'^iai:90/bu!:100 arc=-30,165/thrust!:120 line=66 x=8;iai:60 x=0/bu:60 arc=-30,165;over:90;down!:200 arc=120,-70,50 ghost',
 /* 파우스트: 등 뒤로 든 대검을 바닥을 쓸며 돌린다. 세 번째는 드릴처럼 찌른다 */
 'faust.내려베기':'^bu:150/bl!:220 arc=150,-165,52,.8,9',
 'faust.올려베기':'^bl:110/thrust:60 flip;bl!:110 arc=20,-170,50,.5 flip/bu!:210 arc=-60,190,58,.95,10',
 'faust.후벼찌르기':'^bl:90;run:70 x=-6/thrust!:110 line=80 x=4 ghost/thrust!:90 line=84 x=8 drill/thrust!:240 line=96 x=14 drill boom=16,1',
 /* 돈키호테: 허리에 기창을 끼고 찌른다. 세 번째는 적을 꿰뚫고 지나갔다가 되돌아온다 */
 'donqui.찌르기':'^hold:120/thrust!:120 line=70/pull:70;thrust!:190 line=82 x=8',
 'donqui.모아 찌르기':'^hold:100/thrust!:90 line=64 x=2/pull:50 x=-2;thrust!:90 line=70 x=6/pull:60;thrust!:180 line=84 x=12 ghost',
 'donqui.정의를 위해!':'^hold:120 x=-16/thrust!:150 line=90 x=pass ghost/pull:70 x=pass flip;thrust!:150 line=90 x=-10 ghost flip/hold:80 x=-22;thrust!:250 line=110 x=pass ghost dust sh=8',
 /* 료슈: 칼끝을 낮췄다가 붉은 고리를 그린다 */
 'ryoshu.칠하기':'^iai:150/bu!:150 arc=-70,170,58,.62,9,#c4141c/down!:190 arc=140,-60,54,.8,9,#c4141c',
 'ryoshu.흩뿌리기':'^iai:100/bl!:130 arc=30,-190,56,.34,9,#c4141c x=pass ghost/rise!:210 arc=-60,80,54,1,9,#c4141c flip',
 'ryoshu.그려내기':'^iai:120/bu!:110 arc=-80,175,60,.9,11,#c4141c/down!:100 arc=160,-70,56,.9,10,#c4141c/bu!:100 arc=-80,175,60,.9,11,#c4141c flip x=6/stand:150 flip;bu!:300 arc=-90,220,68,.9,14,#c4141c splat=26,#c4141c sh=9',
 /* 뫼르소: 곧은 주먹, 돌려 치기, 갈고리 */
 'meur.원, 투':'^wind:130/jab!:140 line=44/upper!:200 arc=-80,60,36,1,7',
 'meur.주먹꽂기':'^wind:110/cross!:110 line=40/bl:90 flip;jab!:120 arc=180,-10,40,.5,8/wind:70;jab!:220 arc=150,-20,44,.7,11 splat=22,#14101a sh=6',
 'meur.연격':'^wind:160/cross!:150 arc=170,0,42,.5,9/bl:80 flip;cross:70 arc=200,20,40,.5;wind:120;upper!:320 arc=-95,80,50,1.1,13 boom=18,1 sh=11',
 /* 홍루: 언월도를 길게 돌린다. 마지막은 뛰어올라 내리꽂는다 */
 'honglu.내려베기':'^bu:110/bl!:140 arc=20,-185,60,.36,9/bu!:180 arc=-40,170,56,.6,8',
 'honglu.이연격':'^down:120/stand:90;bu!:130 arc=-70,170,56,.8/bu:60;bl!:230 arc=30,-300,66,.42,12 ghost',
 'honglu.선풍':'^bu:90/bl!:120 arc=20,-185,60,.36,9/bl:60 flip;bu!:110 arc=-60,180,58,.5/leap:170 j=38 flip;leap:110 j=46 arc=0,360,52,1,9;slam!:320 j=0 arc=110,-80,60,1,13 crack=44 sh=11',
 /* 히스클리프: 어깨에 얹은 방망이를 휘두르고 내려친다 */
 'heath.배트 치기':'^wind:120/bl!:130 arc=60,-200,52,.36,8/flat!:170 arc=200,-15,50,.5,8',
 'heath.내려박기':'^wind:110/bl!:120 arc=60,-200,52,.36,8/over:130;down!:240 arc=100,-75,52,1,11 crack=28 sh=7',
 'heath.분풀기':'^wind:90;bl:80 arc=60,-200,50,.36;over:110;down:70 arc=100,-75,48;wind:210/flat!:380 arc=215,-10,60,.5,14 splat=26,#14101a boom=20,1 sh=13',
 /* 이스마엘: 철퇴로 쓸고, 미끄러져 걷어차고, 방패를 치켜든 뒤 내려친다 */
 'ishmael.강타':'^wind:120/bl!:130 arc=70,-190,48,.7,8/bash!:180 line=36 x=6',
 'ishmael.슬라이딩':'^run:110 x=-10/slide!:170 dust x=8/slide!:220 dust x=20 crack=20',
 'ishmael.방어':'^shup:140/bash!:120 line=36 x=6/shup:60;bash!:110 line=40 x=10/bu:80;down!:250 arc=130,-80,50,1,10 sh=7',
 /* 로쟈: 도끼를 내려찍고, 뛰어 찍고, 온몸으로 휘두른다 */
 'rodya.내려찍기':'^over:130/down!:130 arc=110,-80,52,1,10/bu:60;down!:200 arc=130,-80,54,1,10',
 'rodya.연속 베기':'^wind:120/bl!:130 arc=20,-190,52,.34,8/leap:130 j=30;down!:260 j=0 arc=110,-85,56,1.05,12 crack=26 sh=7',
 'rodya.처단':'^bl:80 flip;bl:90 arc=0,180,48,.4;stand:120 flip;wind:240/flat!:400 arc=230,-15,64,.5,15 boom=20,1 crack=30 sh=13',
 /* 싱클레어: 도끼창으로 큰 고리를 그린다 */
 'sinclair.내려베기':'^bl:130/down!:130 arc=250,-75,54,1,9/bl!:190 arc=-10,-190,56,.36,8',
 'sinclair.연속 베기':'^bl:110/down!:130 arc=250,-75,54,1,10/bl:80;bl!:110 arc=0,-190,54,.36,9/flat!:210 arc=190,-190,60,.4,11',
 'sinclair.헤집어 베기':'^hold:120/thrust!:140 line=74 x=6/pull:70 x=0;bl!:120 arc=0,-190,56,.36,9/bl:70 flip;bl!:300 arc=20,-330,66,.42,13 ghost sh=8',
 /* 오티스: 되베기, 짧은 돌진, 뒤로 당겼다 찌르기 */
 'outis.칼날 빼기':'^hold:110/bu!:120 arc=-20,165,46,.6/thrust!:190 line=66;guard:60',
 'outis.배후 베기':'^run:90 x=-8/bu!:120 arc=0,340,48,.34 x=0/flat!:120 arc=190,-160,50,.34;down:90',
 'outis.뚫어내기':'^bu:130/thrust!:100 line=70/pull:60;thrust!:100 line=76 x=6/pull:120;thrust!:240 line=96 x=14 ghost sh=6',
 /* 그레고르: 팔을 채찍처럼 휘두르고, 모아서 꿰뚫는다 */
 'gregor.베기':'^bu:130/thrust!:130 arc=170,-40,50,.55,8,#7a4a24/flat!:180 arc=-60,60,46,.8,7,#7a4a24',
 'gregor.후비기':'^iai:90;pull:120 arc=0,180,40,.5,6,#7a4a24/thrust!:130 line=66 splat=12,#3a1c14/pull:70;thrust!:210 line=80 x=6 splat=18,#3a1c14',
 'gregor.썰어내기':'^run:100 x=-10/thrust!:130 arc=200,-150,56,.42,10,#7a4a24/bu!:110 arc=-20,190,54,.7,9,#7a4a24/pull:150;thrust!:300 line=96 x=12 splat=24,#3a1c14 sh=9',
 /* E.G.O */
 '오감도':'^cast:260 j=12 fly=26,#15141c,#2c3a48;cast:240 j=16 eye=30/cast!:460 j=8 beam=26 fly=30,#15141c,#4aa3c9 sh=12',
 '표상 방출기':'^stand:200;over:320 ring=34 fly=14,#bcd0ff,#fff/down!:460 j=0 arc=110,-85,66,1.1,16 beam=30 sh=14',
 '라 샹그레 데 산쵸':'^hold:260 splat=20,#c01c28 x=-22/thrust!:200 line=120 x=pass ghost splat=26,#c01c28/pull:110 x=pass flip;thrust!:380 line=130 x=-14 ghost flip splat=34,#c01c28 boom=22,#c01c28 sh=13',
 '삼라염상':'^iai:300 fly=22,#ff7a2e,#ffd86a/bu!:180 arc=-80,190,66,.9,15,#ff6a2a boom=20/over:120 j=18;down!:420 j=0 arc=140,-80,70,1.1,17,#ff6a2a boom=34 spike=26,#ff7a2e sh=14',
 '타인의 사슬':'^wind:220 chain=70;wind:240 chain=90/leap:180 j=34;slam!:460 j=0 chain=80 crack=56 boom=26,#4a6fe0 sh=16',
 '허환경':'^cast:300 ring=40 fly=22,#8fe0c8,#f0a8d8;leap:240 j=42/slam!:460 j=0 ring=70 fly=34,#8fe0c8,#f0a8d8 crack=40 sh=12',
 '시체자루':'^wind:280 bolt/jab!:200 bolt boom=20,#a375e6 sh=8/wind:120 bolt;upper!:420 bolt boom=30,#a375e6 arc=-95,80,54,1.1,14,#a375e6 sh=16',
 '작살박이':'^shup:240;bl:200/flat!:220 wave=70,#3f7f92 sh=8/over:120;down!:400 wave=90,#4aa3c9 sh=13',
 '던져지는 것':'^bl:160 flip;bu:260 flip ring=30/throw:200 x=-14 wpn=axe,1;throw!:420 x=-14 arc=0,360,40,.8,12 boom=24,#4aa3c9 sh=13',
 '지식나무의 가지':'^knee:320 splat=16,#d8a92c/cast!:260 spike=40,#a457cf/hold:90;thrust!:400 line=90 spike=60,#a457cf sh=12',
 '토 파토스 마토스':'^guard:240 ring=30;pull:200/thrust!:220 beam=16 x=-8/pull:140;thrust!:400 beam=30 line=110 x=6 ghost sh=12',
 '어느날 갑자기':'^knee:320 crack=26/slam!:240 spike=44,#7a4a24/bu:120;thrust!:400 spike=64,#86b53f splat=24,#3a1c14 sh=12',
 '열네 번째 침':'^stand:220 ring=26;cast:300 ring=46 fly=18,#e23b2f,#ffe0b0/thrust!:220 cut=30,60 line=80 x=pass ghost/stand:200 flip;cast!:440 flip ring=64 cut=-35,70 cut=35,70 boom=26,1 sh=14',
 /* 뇌횡: 호표탄을 터뜨리며 여섯 번. 매번 폭발이 박도를 밀어 준다 */
 '이연참':'^bu:130/down!:150 arc=130,-80,58,1,11,#ff8a3a/bl:60;rise!:210 arc=-80,90,58,1,11,#ff8a3a boom=18',
 '삼연참':'^bu:110/down!:120 arc=130,-80,58,1,11,#ff8a3a/rise!:120 arc=-80,90,58,1,11,#ff8a3a/bl:70;flat!:240 arc=220,-20,64,.5,13,#ff8a3a boom=24 sh=8',
 '폭쇄참':'^over:200/down!:140 arc=110,-80,60,1.05,12,#ff8a3a boom=20/bu:70;down!:140 arc=130,-80,60,1.05,12,#ff8a3a boom=24/leap:150 j=30;slam!:320 j=0 arc=100,-90,64,1.1,15,#ff8a3a boom=34 crack=46 sh=13',
 '쾌도난마':'^iai:340/bl!:380 arc=40,-200,70,.32,15,#ff8a3a x=pass ghost cut=0,80 boom=26 sh=13',
 /* 마왕: 말을 일으켜 세웠다가 달려들어 짓밟는다. 나팔은 행렬이 앞뒤로 휩쓸고 지나간다 */
 'erlking.부러진 방망이':'^rear:260 x=-52;gal0:75 x=-50 hoof;gal1:70 x=-44/gal2:75 x=-34 hoof ghost;gal3!:150 x=-14 line=84 hoof sh=6/gal1:80 x=-28;rear:170 x=-26 j=8;stomp!:300 x=-14 j=0 crack=42 hoof boom=20,1 sh=11',
 'erlking.사냥 나팔':'^rear:420 x=-46 horn ring=46 fly=18,#3a2a50,#b9a8ff;gal0:80 x=-52 hoof;gal1:70 x=-40/gal2!:130 x=pass hoof ghost arc=30,-190,62,.36,11/gal0:80 x=pass flip hoof;gal1:70 x=30 flip;gal2!:130 x=-52 flip hoof ghost arc=30,-190,62,.36,11/gal3:80 x=-50 hoof;rear:190 x=-30 j=12;stomp!:290 x=-12 j=0 crack=46 hoof ghost sh=9',
 'erlking.모든 세계의 나에게':'^rear:380 x=-60 horn ring=60 fly=30,#3a2a50,#c01c28,#b9a8ff;gal0:70 x=-64 hoof ghost;gal1:70 x=-52 ghost;gal2:70 x=-34 hoof ghost/gal3!:170 x=pass hoof ghost cut=8,64 splat=20,#c01c28 sh=8/gal0:80 x=pass flip hoof ghost;rear:260 x=94 flip j=34 ghost;stomp!:460 x=84 flip j=0 crack=66 boom=34,1 spike=46,#7a3ac0 hoof sh=16',
 '초절맹호살격난참':'^stand:260 fly=16,#ff8a3a,#ffd86a;iai:300 dust ring=40/bu!:170 x=8 arc=-80,180,62,.9,14,#ff8a3a boom=22 ghost/down!:160 x=pass arc=150,-80,62,.9,14,#ff8a3a boom=22 ghost/bl!:160 x=0 flip arc=30,-200,68,.36,14,#ff8a3a boom=24 ghost/rise!:160 x=pass arc=-90,100,64,1,14,#ff8a3a boom=26 ghost/bl:60 flip;flat!:170 x=2 arc=230,-30,70,.45,16,#ff8a3a boom=28 ghost sh=9/leap:220 j=54 arc=0,360,54,1,10,#ffd86a;leap:140 j=62 fly=20,#ff8a3a,#ffd86a;slam!:620 j=0 arc=95,-95,76,1.15,20,#ff8a3a boom=48 crack=70 sh=20',
 '천퇴성도 장전':'^stand:180/stand:140 muz=10;bash!:170 line=30/stand:150 muz=12;jab!:220 line=40',
 '심 · 천퇴성':'^stand:360 ring=30/thrust!:420 line=110 x=pass ghost cut=0,90 boom=22 sh=14'
};
/* ---- 소속별 안무: 거울 너머의 나는 싸우는 법도 다르다 ---- */
const MVF={
 kurokumo:['iai:80;bu!:130 arc=-40,170,50,.7,8,#d23a35','bl:60 x=-4;flat!:130 arc=200,-20,52,.4,9,#d23a35 x=6','over:110;down!:230 arc=130,-85,58,1,12,#d23a35 splat=20,#c01c28 kick'],
 blade:['iai:150;bu!:120 cut=25,52','iai:120;bl!:130 cut=-20,60 x=pass ghost flip','iai:260;stand!:260 cut=12,90 cut=-32,80 fly=14,#e8788a,#fff x=pass ghost flip sh=7'],
 liu:['wind:60;jab!:110 line=40 boom=10','cross!:110 line=40 boom=10;kick:70','wind:100;kick!:120 boom=16;leap:90 j=22;slam!:220 j=0 boom=28 sh=8'],
 seven:['guard:90;thrust!:130 line=60','iai:70;bu!:120 arc=-20,160 cut=45,34','stand:140;thrust!:230 line=84 cut=0,60 x=pass ghost'],
 warp:['run:50 x=-10;bu!:110 cut=40,46 ghost','stand:60 x=pass ghost;bl!:120 cut=-40,46 flip ghost','cast:120 ring=26 ghost;leap:90 x=pass j=20 ghost;down!:260 j=0 flip cut=90,70 cut=0,70 cut=45,60 bolt sh=9'],
 dieci:['wind:80;jab!:120 line=40 ring=20','cross!:120 fly=8,#f4ead0,#e8bd55','cast:160 fly=16,#f4ead0,#e8bd55;slam!:260 crack=36 ring=48 sh=8'],
 tcorp:['over:110;down!:140 arc=100,-80,48,1,10 ring=20','bl:70;flat!:140 arc=200,-10,50,.5,10','over:240 ring=44;slam!:320 ring=60 crack=44 boom=20,#e8bd55 sh=12'],
 zwei:['guard:100;bash!:120 line=30','over:90;down!:140 arc=110,-80,54,1,10','guard:120 ring=30;bl:80;flat!:250 arc=210,-20,60,.5,13 dust sh=7'],
 middle:['wind:70;jab!:120 line=44','chain:0;wind:80 chain=60;cross!:130 line=44','wind:200 chain=70;jab!:120 boom=14,#a457cf;upper!:260 arc=-95,80,48,1,12,#a457cf boom=22,#a457cf sh=10'],
 ncorp:['pull:90;thrust!:130 line=52 splat=10,#c01c28','over:110;down!:150 arc=100,-80,48,1,10','stand:140;over:200;slam!:320 crack=36 spike=34,#d8cdb8 splat=22,#c01c28 sh=11'],
 thumb:['aim:90 muz=16;thrust!:120 line=60 boom=12','bl:60;flat!:130 arc=200,-20,52,.5,10,#ffb03a boom=14','stand:140;aim:90 muz=24;thrust!:290 line=96 boom=30 x=10 sh=10'],
 index:['stand:120;down!:140 arc=130,-80,54,1,10','guard:80;thrust!:130 line=70 ring=18','cast:200 fly=14,#f4ead0,#4aa3c9;over:110;down!:300 arc=120,-85,64,1.1,14 beam=18 sh=9'],
 ring:['pull:60;thrust!:110 line=56 splat=16,#e85a5a,#e8c03a,#4a8ae8','bl:60;flat!:120 arc=200,-20,50,.5,9 splat=20,#e85a5a,#4a8ae8','cast:160 fly=18,#e85a5a,#e8c03a,#4a8ae8;leap:120 j=26;slam!:300 j=0 splat=36,#e85a5a,#e8c03a,#4a8ae8 sh=9'],
 rabbit:['aim:50 muz=12;aim!:80 gun','run:50 x=-6;flat!:90 arc=180,-30,40 ghost','run:60 x=pass ghost;bu!:90 arc=-40,170,44 flip;aim!:180 gun muz=20 boom=14 flip'],
 pequod:['pull:80;thrust!:130 line=60','wind:110;throw!:170 wpn=harpoon x=-14','wind:220 x=-20;throw:90 wpn=harpoon x=-20 chain=80;leap:110 j=24;slam!:290 j=0 splat=22,#c01c28 crack=30 sh=10'],
 rose:['bl:70;flat!:130 arc=190,-20,50,.5,9,#e8bd55 bolt','over:90;down!:140 grind arc=110,-80,52,1,10','pull:110;thrust!:110 grind;thrust!:280 grind boom=20,#e8bd55 sh=10']
};
/* ---- 나머지: 무기와 유형, 붙은 상태이상에 맞춰 고른다. 같은 기술은 늘 같은 동작이다 ---- */
const MVW=w=>({sword:'b',great:'h',kara:'b',dagger:'b',saw:'h',scythe:'h',glaive:'h',halberd:'h',axe:'h',podao:'h',fan:'c',lance:'p',spear:'p',harpoon:'p',bspear:'p',nail:'m',hammer:'m',mace:'m',bat:'m',ladle:'m',staff:'m',cane:'m',horn:'m',pen:'c',pipe:'c',brush:'c',parasol:'c',syringe:'p',fist:'f',claw2:'k',claw:'k',hook:'k',rifle:'g',pistol:'g',xbow:'g',bow:'g',none:'n'}[w]||'b');
const MVG={
 b:{slash:['over:60;down!:120 arc=120,-65','iai:60;bu!:120 arc=-35,165','bl:50;flat!:120 arc=195,-20,46,.45'],pierce:['pull:60;thrust!:130 line=58','run:50 x=-6;thrust!:130 line=62 x=6 ghost'],blunt:['bash!:130 line=34','over:70;down!:140 arc=100,-70,44,1'],fin:['run:80 x=-10;bl!:230 arc=30,-190,54,.34,10 x=pass ghost','iai:150;bu!:240 arc=-60,190,56,.8,11','leap:120 j=28;down!:250 j=0 arc=120,-85,54,1.1,11']},
 h:{slash:['over:100;down!:140 arc=110,-80,54,1,10','bl:80;flat!:140 arc=205,-20,56,.45,10','bu:70;bl!:140 arc=30,-190,56,.4,10'],pierce:['pull:90;thrust!:150 line=74'],blunt:['over:110;slam!:170 arc=100,-80,52,1,10 crack=22'],fin:['bl:90 flip;flat!:270 arc=230,-30,64,.45,13 flip sh=7','leap:150 j=32;slam!:290 j=0 arc=100,-90,60,1.1,13 crack=36 sh=9']},
 p:{slash:['bl:70;flat!:130 arc=195,-25,56,.45,8','bu:70;down!:130 arc=130,-70,56,1,8'],pierce:['pull:70;thrust!:120 line=74','hold:50;thrust!:120 line=78 x=5'],blunt:['bash!:140 line=34','over:80;down!:140 arc=110,-70,52,1,8'],fin:['hold:110 x=-16;thrust!:260 line=104 x=pass ghost sh=6','leap:140 j=36;down!:260 j=0 line=60 crack=26 sh=7']},
 m:{slash:['bl:70;flat!:130 arc=200,-20,50,.5,9'],pierce:['pull:80;thrust!:140 line=54'],blunt:['over:90;down!:150 arc=100,-78,48,1,10','bl:80;flat!:140 arc=205,-15,50,.5,9','rise!:140 arc=-80,80,46,1,9'],fin:['over:180;slam!:300 arc=95,-90,52,1.1,13 crack=42 sh=11','wind:170;flat!:280 arc=220,-10,58,.5,13 boom=16,1 sh=9']},
 f:{slash:['wind:60;jab!:120 arc=150,-20,36,.6'],pierce:['wind:60;jab!:120 line=44'],blunt:['wind:60;jab!:110 line=40','cross!:110 line=40','wind:50;upper!:130 arc=-85,70,36,1','kick!:130 line=34'],fin:['wind:150;upper!:270 arc=-95,80,46,1.1,11 boom=16,1 sh=9','leap:130 j=28;slam!:270 j=0 crack=36 sh=10']},
 k:{slash:['wind:60;flat!:120 arc=160,-40,40,.8 arc=140,-60,32,.8','bu!:120 arc=-40,150,42,.8'],pierce:['pull:60;thrust!:120 line=50','leap:70 j=14;thrust!:130 j=0 line=50'],blunt:['bash!:130 line=34','over:70;slam!:140 crack=20'],fin:['run:80 x=-10;bl!:230 arc=20,-190,50,.5,9 x=pass ghost splat=16,#c01c28','leap:130 j=30;slam!:260 j=0 arc=100,-80,50,1,11 splat=18,#c01c28 sh=7']},
 g:{far:1,slash:['bash!:130 line=30'],pierce:['aim:90;aim!:120 gun muz=18','aim:50;aim!:100 gun muz=16'],blunt:['run:60 x=near;bash!:140 line=30','run:60 x=near;kick!:140 line=30'],fin:['aim:220;aim!:240 gun muz=28 boom=16 sh=6','aim:60 gun muz=14;aim:60 gun muz=14;aim!:220 gun muz=24 sh=6']},
 c:{slash:['cast:70;flat!:120 arc=180,-30,40,.6','bu!:120 arc=-30,160,42,.7'],pierce:['pull:70;thrust!:130 line=52'],blunt:['cast:80;down!:130 ring=20'],fin:['cast:200 ring=34;thrust!:260 fly=20,1 ring=44 sh=5','bl:90 flip;bu!:250 flip arc=-60,200,54,.7,10 fly=14,1']},
 n:{slash:['cast:90;flat!:130 arc=160,-30,40,.6'],pierce:['cast:90;throw!:130 line=50'],blunt:['cast:80;jab!:130 ring=18','wind:60;cross!:130 line=34'],fin:['cast:220 ring=40;cast!:280 ring=54 fly=18,1 sh=6']},
 z:{slash:['wind:80 x=-4;hit!:150 x=8 arc=150,-50,56,.8,10','hit!:140 x=6 arc=-50,140,56,.8,10'],pierce:['wind:80 x=-8;hit!:140 x=14 line=70','wind:80;hit!:150 spike=30'],blunt:['wind:90 j=8;hit!:160 j=0 crack=36 sh=6','wind:80;hit!:140 x=12 ring=40'],fin:['wind:200 j=30;hit!:320 j=0 crack=60 boom=28,1 sh=13','wind:220 ring=50;hit!:320 x=16 arc=170,-60,72,.9,15 spike=40 sh=11']}
};
/* 붙은 상태이상이 맞는 순간의 모양을 정한다 */
const MVS={burn:'boom=12',bleed:'splat=12,#c01c28',sink:'fly=7,#5ac0ea,#15141c',rupture:'cut=60,22',tremor:'crack=20',charge:'bolt',poise:'cut=20,40'};
/* 큰 기술 이름을 코인마다 붓글씨로 찍는다 */
const SIG={'초절맹호살격난참':['초','절','맹','호','살격','난참'],'쾌도난마':['쾌도난마'],'심 · 천퇴성':['심']};

const Mv={
 wims:{},wim(w){return this.wims[w]||(this.wims[w]=Px.make(64,64,L=>{for(const[p,c,s]of WPX[w]||WPX.sword)L(p,c=='S'?'#c9ccd6':c,{w:s,cap:'butt',tr:[32,34,0,.62]})}))},
 memo:{},
 parse(s){if(this.memo[s])return this.memo[s];const o={pre:[],c:[]};s.split('/').forEach((g,i)=>{const pre=g[0]=='^',fr=(pre?g.slice(1):g).split(';').map(x=>{const[h,...op]=x.trim().split(/\s+/),[p,ms]=h.split(':');return{p:p.replace('!',''),hit:p.endsWith('!'),ms:+ms||0,op:op.map(q=>{const[k,v='']=q.split('=');return[k,v?v.split(','):[]]})}});pre?o.pre=fr:o.c.push(fr)});return this.memo[s]=o},
 /* 이 사람이 이 기술을 쓸 때의 안무 */
 of(u,sk,n,l){const h=Math.floor(hash(sk.n.length*13.7+[...sk.n].reduce((a,c)=>a+c.charCodeAt(0),0)*.37)*97),cls=l.art?'z':MVW(l.w),L=MVG[cls],far=!!L.far;let o;
  const mv=!l.art&&(MV[u.id+'.'+sk.n]||MV[sk.n]);if(mv)o={...this.parse(mv),far:0};
  else{let segs;const fac=u.id=='me'&&!sk.ego&&typeof G=='object'&&G?(f=>SEAT[f]?SEAT[f].b:f)(E.view(G).fac):null;
   if(fac&&MVF[fac]&&!(u.sk||[]).some((k,i)=>0)){const t=Math.min(2,sk.slot??Math.max(0,(u.sk||[]).findIndex(k=>k.n==sk.n))),f=MVF[fac];segs=Array.from({length:n},(_,i)=>i==n-1?f[t]:f[(t+i+1)%2])}
   else{const a=L[sk.t]||L.slash,big=n<2||sk.b+sk.c*sk.p>=15||n>=3;segs=Array.from({length:n},(_,i)=>i==n-1&&big?L.fin[h%L.fin.length]:a[(h+i)%a.length])}
   const st=(sk.fx||[]).map(f=>f.replace(/[@*?!]/g,'').split(':')[1]).find(k=>MVS[k]),em=st&&MVS[st];segs=segs.map(s=>em&&!s.includes(em.split('=')[0])?s.replace(/(!:\d+)(?!.*!:)/,'$1 '+em):s);
   o={pre:[],c:segs.map(s=>this.parse(s).c[0]),far}}
  /* 안무가 코인보다 길면 남는 동작을 마지막 코인에 이어 붙인다 */
  if(mv&&n>0&&o.c.length>n)o={...o,c:[...o.c.slice(0,n-1),o.c.slice(n-1).flat()]};
  const c=Array.from({length:n},(_,i)=>i==n-1?o.c[o.c.length-1]:o.c.length>1?o.c[i%(o.c.length-1)]:o.c[0]);return{pre:o.pre,c,far:o.far}},
 poses(u,l){const s=new Set();if(l.art)return['wind','hit'];for(const k of[...(u.sk||[]),...(u.ego?[u.ego]:[])]){const m=this.of(u,k,k.c,l);for(const f of[...m.pre,...m.c.flat()])s.add(f.p)}return[...s].map(p=>p=='flat'?'hit':p)},
 /* 미리 그려 두어 첫 동작이 끊기지 않게 한다 */
 warm(list){clearTimeout(this.wt);const q=list.flatMap(([u,l])=>this.poses(u,l).map(p=>[l,p]));const go=()=>{const e=performance.now()+9;while(q.length&&performance.now()<e){const[l,p]=q.shift();Px.get(l,p)}if(q.length)this.wt=setTimeout(go,16)};this.wt=setTimeout(go,60)},
 start(st,q,z,u,sk,n){const l=q.l,dir=z.tx>=q.tx?1:-1,m=this.of(u,sk,n,l),d=(l.art?56:(REACH[l.w]||40)*(l.z||1))+(z.l.art?26:0)-(l.art&&z.l.art?10:0);return{st,q,z,u,sk,n,dir,f:l.art?q.f:dir,ax:z.tx-dir*d,ay:z.ty+1,d,far:m.far,m,col:SIN[sk.sin][1]}},
 async run(o,frames,hit,nap){const{q,z,st,dir}=o;let done=0;const lh=frames.map(f=>f.hit).lastIndexOf(true);for(const f of frames){if(!f.ms&&!f.hit)continue;q.pose=f.p=='flat'?'hit':f.p;let flip=0,flag={};
   for(const[k,v]of f.op){if(k=='x'){const base=o.far?q.hx+dir*8:o.ax,p=v[0]=='pass'?o.ax+dir*(o.d+30):v[0]=='near'?o.ax:base+dir*+v[0];q.tx=clamp(p,12,st.W-12);if(v[0]=='near')o.far=0}else if(k=='j')q.tj=calm?0:+v[0];else if(k=='flip')flip=1;else if(k=='sh'){if(f.hit)flag.sh=+v[0]}}
   q.f=o.f*(flip?-1:1);const face=q.l.art?dir:q.f;
   const go=()=>this.ops(o,f,face);if(f.hit){go();if(!done&&f===frames[lh]){done=1;hit()}else st.spark(z.x,z.y-34,o.col);if(flag.sh&&!calm)st.sh=Math.max(st.sh,flag.sh)}else go();
   await nap(f.ms)}if(!done)hit()},
 ops(o,f,face){const{q,z,st}=o,sz=q.l.art?1.25:(q.l.z||1)*(q.z||1),y=q.y-(q.tj||0),cx=q.x+(q.tx-q.x)*.7+face*6,cy=y-(q.l.art?58:36)*sz,tx=z.x,ty=z.y-(z.l.art?56:36),C_=(v,i)=>{const c=v.slice(i).map(s=>s=='1'?o.col:s).filter(s=>s[0]=='#');return c.length>1?c:c[0]};
  for(const[k,v]of f.op){const N=(i,d)=>v[i]!==undefined&&v[i][0]!='#'&&!isNaN(v[i])?+v[i]:d;
   if(k=='arc')st.ink('arc',{x:cx,y:cy,f:face,a0:N(0,120),a1:N(1,-60),r:N(2,44)*sz,ry:N(3,.8),w:N(4,7)*1.45,c:C_(v,2)||o.col});
   else if(k=='line')st.ink('line',{x:cx+face*22,y:cy+2,f:face,r:N(0,60)*sz,c:o.col});
   else if(k=='cut')st.ink('cut',{x:tx,y:ty,f:face,a0:N(0,20),r:N(1,40),c:o.col});
   else if(k=='boom')st.ink('boom',{x:f.hit?tx-face*6:cx+face*30,y:f.hit?ty+4:cy,r:N(0,20),c:C_(v,1)}),Snd.fx('boom');
   else if(k=='muz')st.ink('muz',{x:cx+face*(q.l.w=='none'?18:44),y:cy-2,f:face,r:N(0,18)}),Snd.fx('gun');
   else if(k=='gun')st.ink('shot',{x:cx+face*34,y:cy-2,x2:tx,y2:ty,f:face,c:o.col}),Snd.fx('gun');
   else if(k=='crack')st.ink('crack',{x:f.hit?tx-face*8:q.x,y:f.hit?z.y+1:q.y,r:N(0,30),c:o.col});
   else if(k=='dust')st.ink('dust',{x:q.x,y:q.y-1,r:30});
   else if(k=='hoof'){st.ink('dust',{x:q.x-face*26,y:q.y-1,r:26});st.ink('dust',{x:q.x+face*24,y:q.y-1,r:16});Snd.fx('hoof')}
   else if(k=='horn')Snd.fx('horn');
   else if(k=='bolt')st.ink('bolt',{x:tx,y:z.y,c:o.col});
   else if(k=='spike')st.ink('spike',{x:tx,y:z.y+3,r:N(0,36),c:C_(v,1)||o.col});
   else if(k=='wave')st.ink('wave',{x:tx-face*20,y:z.y+3,f:face,r:N(0,70),c:C_(v,1)||o.col});
   else if(k=='chain')st.ink('chain',{x:cx,y:cy+2,f:face,r:N(0,60)});
   else if(k=='ring')st.ink('ring',{x:f.hit?tx:q.x,y:f.hit?z.y:q.y,r:N(0,30),ry:.36,c:o.col});
   else if(k=='splat')st.ink('splat',{x:f.hit?tx+face*8:cx,y:f.hit?ty:cy,r:N(0,18),c:C_(v,1)||o.col});
   else if(k=='fly')st.ink('fly',{x:f.hit?tx:q.x,y:f.hit?ty:cy,r:N(0,12),c:C_(v,1)||o.col});
   else if(k=='wpn')st.ink('wpn',{x:cx+face*20,y:cy-4,x2:tx,y2:ty,f:face,w:v[0],spin:v[1]});
   else if(k=='beam')st.ink('beam',{x:cx+face*24,y:cy,f:face,r:N(0,20),c:o.col});
   else if(k=='eye')st.ink('eye',{x:q.x,y:Math.max(20,y-96),r:N(0,26),c:'#d6202c'});
   else if(k=='drill')for(let i=0;i<3;i++)st.ink('arc',{x:cx+face*(26+i*16),y:cy+2,f:face,a0:80+i*60,a1:-220+i*60,r:11-i*2,ry:1.2,w:3,c:'#fff'});
   else if(k=='grind')for(let i=0;i<3;i++)setTimeout(()=>st.spark(z.x,z.y-34,'#ffd45a'),i*45);
   else if(k=='ghost'){st.ghost(q,o.col);setTimeout(()=>st.ghost(q,o.col),40);setTimeout(()=>st.ghost(q,o.col),85)}}
  if(f.hit||f.op.some(p=>p[0]=='arc'))Snd.fx('swish')}
};
