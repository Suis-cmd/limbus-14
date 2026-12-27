/* 자리의 차림: 나의 기본 도트 위에 쓰개, 뒤에 망토와 등에 멘 무기를 덧그린다. 좌표는 기본 도트(77x103) 기준.
   색은 옷 빛깔 c, 고유색 t. 한 겹씩 칠한 뒤 테두리와 명암을 저절로 넣어 원래 그림의 굵은 윤곽과 맞춘다 */
const REGAL={};
for(const l of `bigbro|chain,shades|fist
fryer|cooks,apron|ladle
guido|helm|cross
gubo|fedora,mono|sword
kromer|visor,cross_|nail
dongbaek|flowerr,ropes|spear
dongrang|glass,medal|staff
redhood|hood|gun
ahab|tricorn,peg|harpoon
dulcinea|crown,rose_|dagger
docent|beret,palette|brush
kimsat|gat|sword
brandm|top,tapem|shears
timekiller|gogg,watch|dagger
cassetti|fedora,scarf_|dagger
captx|cap,lamp|staff
capo|furc,cigar|great
erlking|antler,cape|hammer
bloodfiend|crown,batw|lance
gaju|guan,tassel|staff
conductor|cap,blank|lamp_
sancho|batw,ruff|lance
warden|cap,chain|key
couture|veil,tapem|shears
ricardo|furc,shades,chain|fist
hohen|gogg,medal|syringe
rufo|beret,palette,mane|brush
im|helmp,cape|great
hermann|top,mono,branch|staff
fmiddle|furc,chain,chain2|fist
findex|hood,strips|spear
fring|beret,rings,palette|brush
fthumb|cap,furc,cigar|gun
fpinky|veil,web|sword
silence|gloves_,cape,feath|great
origin|halo,crack|sword
cleaner|visor,tube|sword
shiblade|maskh,scarf_|sword
libran|books,ribb|staff
prescript|hood,strips|great
underboss|cap,furc,cigar,epaul|gun
hana|medal,cape,laurel|great
rfourth|gogg,ears|gun
fistdir|headb,flame|fist
apostle|halo,wingw|scythe
twilight|eyes,wingb|great
redmist|mist,cape,cigar|great
purpletear|hatw,snake|sword
bluereverb|notes,cape|scythe
arbiter|halo2,cape|key
manager|screens,badge|staff
guide|badge,lamp|dagger
soup|headb,apron|ladle
scout|gogg,badge|dagger
theorist|ushan,scarf_|book_
harpoon|headb,ropes|harpoon
kurovice|smoke,watch|sword
salsu|flowerr,scarf_|sword
tusk|fang,headb|fist
detective|deer,pipe|staff
steward|keys,ribb|staff
rosechev|rose_,ruff|sword
fanghunter|tricorn,cross_|gun
tigerhead|gat|great
fingerkid|headb,star|fist
udjat|cap,eye_|spear
yellowharpoon|souw,ropes|harpoon
indigoelder|gat2,anchor|harpoon
famous|star,scarf_|sword
unboarded|umbr|dagger
redclock|clock,cape|staff
kuroboss|smoke,shades,cape|sword
bladehead|gat,cape|sword
liu4|headb|fist
liu4h|headb,epaul|fist
seven4|mono,scarf_|sword
seven4h|top,mono|sword
warp3|visor,badge|dagger
dieci4|ribb,medal|book_
dieci4h|books,keys|book_
tcorp3|cap,watch|hammer
tcorp3s|helm,watch|hammer
zwei4|cape,badge|great
zwei3|helm,epaul|great
nmid|hood,cross_|hammer
nbig|helm,cross_,cape|hammer
soldato2|cap,epaul|spear
proxy|hood,chain|great
maestro|beret,ruff,cape|brush
rabbitcap|ears,scarf_|dagger
mate|tricorn,ropes|harpoon
roseboss|gogg,apron|great`.split('\n')){const[k,h,w]=l.split('|');REGAL['s_'+k]=[h.split(','),w]}
const Regal=(()=>{
const PL=34,PR=36,PT=34,K='#17131f',mix=(a,b,z)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*z).toString(16).padStart(2,'0')).join('')};
/* 한 겹 */
const layer=(W,H)=>{const d=new Map(),o={d,px(x,y,c){x=Math.round(x)+PL;y=Math.round(y)+PT;if(x>=0&&y>=0&&x<W&&y<H)d.set(y*W+x,c);return o},
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)o.px(x+i,y+j,c);return o},
 poly(P,c){const Y=P.map(p=>p[1]);for(let y=Math.floor(Math.min(...Y));y<=Math.max(...Y);y++){const X=[];for(let i=0;i<P.length;i++){const[a,b]=P[i],[e,f]=P[(i+1)%P.length];if(b<=y+.5!=f<=y+.5)X.push(a+(y+.5-b)*(e-a)/(f-b))}X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2)for(let x=Math.round(X[i]);x<X[i+1];x++)o.px(x,y,c)}return o},
 disc(x,y,r,c,ry=r){for(let j=-ry;j<=ry;j++)for(let i=-r;i<=r;i++)if(i*i/(r*r+.4)+j*j/(ry*ry+.4)<=1)o.px(x+i,y+j,c);return o},
 ring(x,y,r,c,w=2,ry=r){for(let j=-ry;j<=ry;j++)for(let i=-r;i<=r;i++){const q=i*i/(r*r+.4)+j*j/(ry*ry+.4),s=i*i/((r-w)**2+.4)+j*j/(Math.max(1,ry-w)**2+.4);if(q<=1&&s>1)o.px(x+i,y+j,c)}return o},
 line(a,b,e,f,c,w=2){const n=Math.max(Math.abs(e-a),Math.abs(f-b));for(let i=0;i<=n;i++){const x=a+(e-a)*i/n,y=b+(f-b)*i/n;for(let j=0;j<w;j++)for(let k=0;k<w;k++)o.px(x+j,y+k,c)}return o},
 /* 명암과 테두리를 넣어 그림에 얹는다 */
 put(g,plain){const has=(x,y)=>d.has(y*W+x);if(!plain){g.fillStyle=K;for(const q of d.keys()){const x=q%W,y=q/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!has(x+a,y+b))g.fillRect(x+a,y+b,1,1)}}for(const[q,c]of d){const x=q%W,y=q/W|0;g.fillStyle=plain?c:!has(x,y-1)||!has(x-1,y-1)?mix(c,'#ffffff',.24):!has(x,y+1)||!has(x+1,y)?mix(c,K,.36):c;g.fillRect(x,y,1,1)}}};return o};
const ST='#aeb4c0',SD='#6d7382',WD='#6a4630',GD='#d9a848',IV='#ece6dc';
/* 등에 멘 무기. 오른쪽 뒤에 비스듬히 선다 */
const pole=(o,c=WD,y=-20)=>o.line(70,100,86,y,c,3);
const WPN={
 sword:(o,c,t)=>o.poly([[66,98],[69,99],[92,-14],[91,-22],[86,-16]],ST).line(90,-18,69,92,'#e4e8ee',1).poly([[64,76],[82,80],[81,83],[63,79]],t),
 great:(o,c,t)=>o.poly([[66,92],[74,96],[101,-10],[97,-26],[84,-20]],SD).poly([[69,92],[72,94],[97,-12],[95,-20],[90,-17]],t).poly([[60,84],[84,91],[83,95],[59,88]],GD),
 dagger:(o,c,t)=>{for(const x of[0,9])o.poly([[72+x,66],[76+x,66],[85+x,30],[82+x,24],[77+x,32]],ST).rect(69+x,66,10,3,t).line(72+x,69,70+x,78,WD,3)},
 lance:(o,c,t)=>o.line(68,102,78,50,WD,3).poly([[70,56],[88,60],[92,-28]],t).line(80,52,91,-20,mix(t,'#ffffff',.5),1).rect(68,54,22,4,GD),
 spear:(o,c,t)=>pole(o,c,-8).poly([[82,-6],[92,-6],[90,-30],[85,-18]],ST).poly([[80,-4],[78,8],[84,6],[90,10],[92,-4]],t),
 harpoon:(o,c,t)=>pole(o,WD,-10).poly([[81,-8],[92,-6],[92,-30]],ST).poly([[80,-8],[74,2],[84,-4]],ST).poly([[90,-6],[96,4],[94,-10]],ST).line(76,60,96,70,'#c9b38a',1).line(96,70,82,84,'#c9b38a',1),
 scythe:(o,c,t)=>pole(o,'#3a3644',-16).poly([[86,-20],[92,-14],[68,-26],[34,-22],[18,-10],[36,-32],[70,-34],[90,-28]],t),
 staff:(o,c,t)=>pole(o,mix(c,'#000000',.25),-10).ring(87,-16,8,GD).disc(87,-16,4,t),
 key:(o,c,t)=>o.line(72,98,86,-4,GD,4).ring(87,-14,9,GD,3).rect(56,86,14,5,GD).rect(58,78,10,4,GD).disc(87,-14,3,t),
 hammer:(o,c,t)=>pole(o,WD,-6).poly([[70,-24],[102,-18],[99,-2],[67,-8]],SD).poly([[82,-22],[90,-20],[87,-4],[79,-6]],t),
 nail:(o,c,t)=>o.poly([[70,96],[74,97],[90,-10],[80,-12]],SD).poly([[72,-18],[102,-12],[101,-5],[71,-11]],t).line(85,-8,73,84,'#d0d4dc',1),
 cross:(o,c,t)=>o.poly([[68,96],[75,97],[93,-20],[86,-21]],t).poly([[70,8],[104,14],[103,21],[69,15]],t).line(88,-16,73,90,mix(t,'#ffffff',.6),1),
 fist:(o,c,t)=>{for(const[x,y]of[[-10,72],[78,72]])o.poly([[x-8,y-8],[x+8,y-8],[x+11,y+4],[x+8,y+14],[x-8,y+14],[x-11,y+4]],t).rect(x-7,y-12,14,5,GD).rect(x-7,y+1,3,5,K).rect(x-1,y+1,3,5,K).rect(x+5,y+1,3,5,K)},
 gun:(o,c,t)=>o.poly([[66,98],[76,102],[82,70],[74,68]],WD).line(77,72,92,-18,SD,5).line(80,66,94,-14,ST,1).rect(76,60,9,6,t).rect(90,-24,6,5,GD),
 brush:(o,c,t)=>pole(o,'#c9b38a',-2).rect(80,-6,11,6,ST).poly([[79,-6],[92,-6],[95,-18],[88,-32],[84,-22],[78,-16]],t),
 shears:(o,c,t)=>o.poly([[72,60],[78,62],[96,-20],[88,-14]],ST).poly([[80,62],[86,58],[84,-22],[78,-10]],ST).ring(69,74,9,t,3).ring(88,72,9,t,3).disc(80,56,2,GD),
 syringe:(o,c,t)=>o.line(84,20,90,-24,ST,1).poly([[72,74],[86,77],[94,20],[80,17]],'#dfe9ee').poly([[74,68],[85,70],[90,38],[79,36]],t).line(78,76,74,94,SD,3).rect(66,92,18,4,SD),
 ladle:(o,c,t)=>pole(o,ST,-4).disc(88,-10,12,SD,9).disc(88,-12,8,t,4),
 lamp_:(o,c,t)=>pole(o,'#3a3644',-16).line(86,-18,100,-14,GD,2).rect(93,-10,14,18,'#3a3644').rect(96,-7,8,12,'#ffe08a').rect(95,-13,10,3,GD),
 book_:(o,c,t)=>o.poly([[74,40],[100,34],[104,66],[78,72]],t).poly([[77,42],[99,37],[102,63],[80,69]],IV).line(82,46,97,43,SD,1).line(83,52,98,49,SD,1).line(84,58,94,56,SD,1),
};
/* 뒤에 붙는 것 */
const BACK={
 cape:(o,c,t)=>o.poly([[18,58],[58,58],[74,74],[84,103],[74,99],[64,104],[12,104],[2,99],[-10,103],[2,74]],mix(c,t,.25)).poly([[-10,103],[2,99],[4,94],[-4,94]],t).poly([[84,103],[74,99],[72,94],[80,94]],t),
 batw:(o,c,t)=>{for(const s of[-1,1]){const X=x=>38+s*x;o.poly([[X(20),70],[X(40),40],[X(66),26],[X(62),48],[X(68),64],[X(54),62],[X(54),80],[X(42),72],[X(34),86]],c).line(X(22),68,X(64),28,t,2).line(X(40),42,X(54),76,t,1)}},
 wingw:(o,c,t)=>{for(const s of[-1,1]){const X=x=>38+s*x;for(const[a,b,w]of[[66,6,0],[70,26,6],[66,46,14],[56,64,22]])o.poly([[X(18),70-w/3],[X(24),58+w/2],[X(a),b],[X(a-6),b+16],[X(28),76]],IV);o.line(X(24),66,X(60),14,t,1)}},
 wingb:(o,c,t)=>{for(const s of[-1,1]){const X=x=>38+s*x;for(const[a,b,w]of[[60,-8,0],[72,14,6],[72,38,14],[62,60,22]])o.poly([[X(18),70-w/3],[X(24),56+w/2],[X(a),b],[X(a-5),b+20],[X(28),78]],'#33303f');o.disc(X(48),34,4,t).disc(X(56),56,3,t).disc(X(40),12,3,t)}},
 mane:(o,c,t)=>{for(let i=0;i<13;i++){const a=Math.PI*(1.12+i*.063*1.1),r=i%2?44:56;o.poly([[38+Math.cos(a-.16)*34,40+Math.sin(a-.16)*30],[38+Math.cos(a)*r,40+Math.sin(a)*(r+4)],[38+Math.cos(a+.16)*34,40+Math.sin(a+.16)*30]],t)}},
 branch:(o,c,t)=>{for(const s of[-1,1]){const X=x=>38+s*x;o.line(X(24),70,X(50),30,GD,3).line(X(50),30,X(58),-4,GD,2).line(X(50),30,X(66),20,GD,2).line(X(42),42,X(62),44,GD,2).disc(X(58),-4,3,t).disc(X(66),20,3,t).disc(X(62),44,3,t)}},
 web:(o,c,t)=>{const P=[[-28,0],[-30,40],[-26,80],[8,-28],[68,-28],[104,0],[106,42],[102,82]];for(const[x,y]of P)o.line(38,40,x,y,t,1);for(const z of[.62,.82,1]){for(let i=0;i<8;i++){const a=i/8*6.283,b=(i+1)/8*6.283,r=62*z;o.line(38+Math.cos(a)*r,38+Math.sin(a)*r,38+Math.cos(b)*r,38+Math.sin(b)*r,t,1)}}},
 mist:(o,c,t)=>{for(const[x,y,r]of[[-14,92,12],[2,98,9],[-22,70,9],[-18,48,7],[84,92,13],[96,72,10],[90,48,8],[98,30,5],[-24,28,5]])o.disc(x,y,r,mix(t,'#1a1218',.35),r*.7|0)},
 smoke:(o,c,t)=>{for(const[x,y,r]of[[-16,94,11],[0,99,8],[-22,76,7],[88,94,12],[98,78,8]])o.disc(x,y,r,'#3a3644',r*.65|0)},
 flame:(o,c,t)=>{for(const[x,h]of[[-18,40],[-6,56],[6,30],[70,34],[84,60],[96,42]])o.poly([[x-8,104],[x-7,104-h*.5],[x+1,104-h],[x+7,104-h*.45],[x+8,104]],t).poly([[x-3,104],[x-2,104-h*.3],[x+1,104-h*.55],[x+4,104]],'#ffe08a')},
 snake:(o,c,t)=>{let p;for(let i=0;i<=60;i++){const a=i/60*7,x=38+Math.sin(a)*(56-i*.1),y=100-i*1.9;if(p)o.line(p[0],p[1],x,y,t,4);p=[x,y]}o.disc(p[0],p[1],5,t,4).px(p[0]+2,p[1]-1,'#ffe08a')},
 screens:(o,c,t)=>{for(const[x,y]of[[-30,6],[-32,34],[82,4],[84,32]])o.rect(x,y,22,18,'#2b2f3c').rect(x+3,y+3,16,11,t).rect(x+5,y+6,8,1,IV).rect(x+5,y+9,11,1,IV)},
 books:(o,c,t)=>{for(const[x,y,q]of[[-28,8,t],[-30,40,'#8a3a34'],[84,2,'#3f6a4a'],[88,34,t]])o.rect(x,y,17,21,q).rect(x+13,y+2,3,17,IV).rect(x+3,y+5,7,2,GD)},
 notes:(o,c,t)=>{for(const[x,y]of[[-24,20],[-14,-8],[84,30],[-28,52]])o.disc(x,y,4,t,3).line(x+3,y,x+3,y-15,t,2).line(x+4,y-15,x+10,y-11,t,2)},
 halo:(o,c,t)=>o.ring(38,-16,26,t,3,8),
 halo2:(o,c,t)=>{o.ring(38,30,52,GD,3);for(let i=0;i<12;i++){const a=i/12*6.283;o.line(38+Math.cos(a)*52,30+Math.sin(a)*52,38+Math.cos(a)*61,30+Math.sin(a)*61,GD,2)}},
 strips:(o,c,t)=>{for(const[x,y,h]of[[-20,58,38],[-10,66,34],[78,60,38],[-28,34,24]])o.rect(x,y,7,h,IV).rect(x+2,y+4,1,h-12,t).rect(x+4,y+4,1,h-18,t)},
 furc:(o,c,t)=>o.poly([[8,58],[68,58],[82,72],[76,102],[0,102],[-6,72]],c),
 anchor:(o,c,t)=>o.line(-18,20,-18,84,SD,4).ring(-17,12,7,SD,3).rect(-29,28,24,4,SD).poly([[-36,70],[-30,70],[-26,82],[-17,88],[-8,82],[-4,70],[2,70],[-2,86],[-16,96],[-32,86]],SD).line(-10,16,8,64,'#c9b38a',2),
 umbr:(o,c,t)=>o.line(80,104,80,-10,SD,3).poly([[-20,-6],[0,-24],[40,-33],[80,-24],[98,-6],[84,-10],[60,-6],[38,-11],[16,-6],[-4,-10]],t),
 feath:(o,c,t)=>{for(const[x,y]of[[-24,20],[-18,50],[-28,74],[-10,-10]])o.poly([[x,y+10],[x+3,y+2],[x+10,y-6],[x+8,y+4],[x+3,y+10]],'#33303f')},
 eyes:(o,c,t)=>{for(const[x,y,r]of[[-20,-14,7],[8,-24,8],[68,-24,8]])o.disc(x,y,r,IV,r*.6|0).disc(x,y,3,t)},
};
/* 앞에 얹는 것 */
const hat=(o,c,t,h,b)=>o.poly([[18,10],[24,-h],[54,-h],[60,10]],c).poly([[18,3],[60,3],[61,10],[17,10]],t).poly([[-b,12],[8,7],[70,7],[78+b,12],[70,16],[8,16]],c);
const FRONT={
 cap:(o,c,t)=>o.poly([[6,8],[2,-8],[18,-18],[58,-18],[74,-8],[70,8]],c).rect(7,6,63,6,t).poly([[24,12],[72,12],[80,19],[60,21],[34,19]],K).poly([[33,-9],[38,-14],[43,-9],[40,-1],[36,-1]],GD),
 helm:(o,c,t)=>o.poly([[2,26],[6,4],[20,-12],[38,-16],[56,-12],[70,4],[74,26],[64,30],[38,24],[12,30]],ST).rect(36,-16,5,40,t).poly([[2,26],[12,30],[12,40],[4,38]],SD).poly([[74,26],[64,30],[66,40],[73,38]],SD),
 helmp:(o,c,t)=>o.poly([[4,20],[10,-2],[26,-14],[50,-14],[66,-2],[72,20]],SD).poly([[-8,24],[4,16],[72,16],[84,24],[70,24],[6,24]],GD).line(38,-32,38,-14,GD,2).poly([[38,-34],[48,-28],[56,-14],[44,-22],[38,-20]],t),
 visor:(o,c,t)=>o.poly([[4,22],[10,0],[26,-10],[50,-10],[66,0],[72,22]],c).rect(4,18,69,6,t).rect(35,-8,7,26,t),
 hood:(o,c,t)=>o.poly([[-6,64],[-8,30],[2,6],[20,-10],[42,-16],[60,-8],[76,10],[84,34],[80,64],[72,60],[73,36],[64,20],[44,12],[22,16],[8,28],[4,44],[6,60]],mix(c,t,.35)).poly([[8,28],[22,16],[44,12],[64,20],[66,24],[44,17],[24,20],[10,33]],t),
 tricorn:(o,c,t)=>o.poly([[14,8],[20,-14],[38,-20],[56,-14],[62,8]],c).poly([[-14,8],[4,-8],[20,2],[38,6],[56,2],[72,-8],[90,8],[64,17],[38,20],[12,17]],c).line(-10,9,12,15,t,2).line(12,15,64,15,t,2).line(64,15,86,9,t,2),
 crown:(o,c,t)=>o.poly([[14,10],[8,-14],[22,-4],[30,-20],[38,-6],[46,-20],[54,-4],[68,-14],[62,10]],GD).rect(14,6,48,3,mix(GD,K,.4)).disc(38,2,3,t).disc(23,3,2,t).disc(53,3,2,t),
 top:(o,c,t)=>hat(o,c,t,26,4),fedora:(o,c,t)=>o.poly([[14,10],[18,-10],[30,-15],[38,-10],[48,-15],[59,-9],[62,10]],c).rect(14,2,49,7,t).poly([[-12,12],[6,7],[72,7],[90,10],[74,17],[4,17]],c),
 hatw:(o,c,t)=>o.poly([[14,10],[24,-14],[34,-30],[52,-33],[46,-22],[62,10]],c).rect(15,2,46,7,t).poly([[-20,14],[4,7],[72,7],[96,14],[74,19],[2,19]],c),
 gat:(o,c,t)=>o.poly([[24,6],[26,-20],[50,-20],[52,6]],'#23202b').poly([[-20,9],[20,4],[56,4],[96,9],[60,14],[16,14]],'#23202b').rect(24,0,28,3,t).line(8,16,6,56,t,1).line(69,16,71,56,t,1).disc(6,50,2,t).disc(71,50,2,t),
 gat2:(o,c,t)=>o.poly([[-24,20],[38,-26],[100,20],[72,15],[38,11],[4,15]],'#c9a868').line(38,-22,14,12,WD,1).line(38,-22,62,12,WD,1).line(38,-22,38,10,WD,1).line(10,20,8,58,t,2).line(68,20,70,58,t,2),
 beret:(o,c,t)=>o.poly([[2,12],[-6,0],[8,-12],[34,-16],[58,-10],[70,4],[66,12],[36,8]],t).line(34,-20,36,-14,t,2),
 cooks:(o,c,t)=>o.poly([[14,10],[14,-6],[4,-14],[14,-26],[28,-24],[38,-32],[50,-24],[64,-26],[72,-14],[62,-6],[62,10]],IV).rect(14,4,49,6,t),
 ushan:(o,c,t)=>o.poly([[4,20],[4,-4],[20,-14],[56,-14],[72,-4],[72,20],[38,14]],'#5a4638').rect(2,4,73,11,'#8a7058').poly([[-2,14],[10,16],[8,50],[-4,48]],'#8a7058').poly([[78,14],[68,16],[70,50],[80,48]],'#8a7058').poly([[34,5],[38,0],[43,5],[38,12]],t),
 deer:(o,c,t)=>o.poly([[6,14],[8,-4],[24,-16],[52,-16],[68,-4],[70,14]],'#6e5a42').poly([[38,12],[74,10],[86,17],[60,20]],'#57452f').poly([[4,12],[16,14],[14,30],[4,28]],'#57452f').rect(7,8,63,3,t).disc(38,-17,3,t),
 souw:(o,c,t)=>o.poly([[8,12],[12,-6],[28,-16],[50,-16],[64,-6],[68,12]],t).poly([[-16,24],[4,10],[72,10],[92,24],[70,18],[6,18]],t),
 guan:(o,c,t)=>o.poly([[24,8],[20,-14],[30,-20],[46,-20],[56,-14],[52,8]],'#23202b').rect(22,2,33,5,GD).line(4,-6,72,-6,GD,2).disc(38,-10,4,t).disc(4,-5,3,t).disc(73,-5,3,t),
 antler:(o,c,t)=>{for(const s of[-1,1]){const X=x=>38+s*x;o.line(X(16),10,X(30),-10,IV,4).line(X(30),-10,X(46),-22,IV,3).line(X(30),-10,X(26),-30,IV,3).line(X(38),-15,X(54),-8,IV,3)}},
 ears:(o,c,t)=>{for(const s of[-1,1]){const X=x=>38+s*x;o.poly([[X(12),8],[X(34),14],[X(32),-16]],c).poly([[X(18),7],[X(29),10],[X(29),-6]],t)}},
 veil:(o,c,t)=>o.poly([[4,12],[20,-10],[38,-16],[56,-10],[72,12],[82,60],[86,96],[74,90],[70,58],[66,26],[38,14],[10,26],[4,58],[2,90],[-10,96],[-6,60]],IV).poly([[10,24],[38,11],[66,24],[66,28],[38,16],[10,28]],t),
 headb:(o,c,t)=>o.poly([[5,26],[38,20],[71,26],[72,33],[38,27],[4,33]],t).poly([[4,28],[-14,34],[-22,48],[-10,44],[4,34]],t),
 gogg:(o,c,t)=>o.poly([[4,18],[38,13],[72,18],[72,24],[38,19],[4,24]],WD).disc(25,17,10,SD).disc(25,17,7,t).disc(53,17,10,SD).disc(53,17,7,t).px(22,14,IV).px(50,14,IV),
 laurel:(o,c,t)=>{for(const s of[-1,1])for(let i=0;i<6;i++){const x=38+s*(8+i*5),y=8+i*i*.5;o.poly([[x,y],[x+s*3,y-9],[x+s*8,y-4]],GD)}},
 flowerr:(o,c,t)=>{for(const[x,y]of[[0,-7],[7,-2],[4,6],[-4,6],[-7,-2]])o.disc(64+x,14+y,5,t);o.disc(64,14,3,GD)},
 rose_:(o,c,t)=>o.disc(12,16,9,t).ring(12,16,6,mix(t,K,.35),2).disc(12,16,2,mix(t,K,.5)).poly([[18,22],[28,24],[22,30]],'#4f8a4a').poly([[4,22],[-6,26],[2,31]],'#4f8a4a'),
 ribb:(o,c,t)=>o.poly([[60,14],[74,2],[78,18],[62,18]],t).poly([[60,16],[52,2],[46,12],[58,20]],t).disc(60,16,3,mix(t,K,.3)),
 star:(o,c,t)=>o.poly([[62,-10],[66,2],[78,3],[69,10],[72,22],[62,15],[52,22],[55,10],[46,3],[58,2]],t),
 clock:(o,c,t)=>o.disc(38,-10,20,'#23202b').ring(38,-10,20,t,4).line(38,-10,38,-23,t,2).line(38,-10,48,-5,t,2).disc(38,-9,2,IV),
 mono:(o,c,t)=>o.ring(58,49,8,GD,2).line(66,52,68,72,GD,1),
 glass:(o,c,t)=>o.ring(37,49,10,t,2).ring(58,49,9,t,2).rect(46,48,4,2,t),
 shades:(o,c,t)=>o.poly([[28,43],[47,43],[45,54],[32,54]],'#23202b').poly([[51,43],[67,43],[64,54],[53,54]],'#23202b').rect(46,44,6,2,t).line(31,45,36,45,t,1).line(54,45,59,45,t,1),
 maskh:(o,c,t)=>o.poly([[27,53],[64,53],[60,60],[46,64],[32,61]],t),
 blank:(o,c,t)=>o.poly([[29,37],[64,37],[64,54],[56,61],[34,61],[28,54]],IV).rect(36,48,8,1,SD).rect(52,48,8,1,SD),
 crack:(o,c,t)=>o.line(64,36,56,46,'#e8fbff',1).line(56,46,60,54,'#e8fbff',1).line(60,54,52,62,'#e8fbff',1).line(56,46,50,48,'#e8fbff',1),
 eye_:(o,c,t)=>o.line(50,56,50,62,t,2).line(58,56,63,61,t,2).rect(50,55,14,2,t),
 cigar:(o,c,t)=>o.line(53,57,65,60,WD,2).px(66,60,'#ff7a3a').px(66,61,'#ff7a3a').px(67,61,'#ffd08a'),
 pipe:(o,c,t)=>o.line(54,57,66,62,WD,2).rect(65,56,7,8,WD).rect(66,55,5,2,'#ff9a4a'),
 fang:(o,c,t)=>o.poly([[44,56],[47,56],[45,61]],IV).poly([[56,56],[59,56],[58,61]],IV),
 furc:(o,c,t)=>{for(const[x,y]of[[12,64],[18,67],[25,65],[31,68],[52,68],[58,65],[65,67],[71,64]])o.disc(x,y,6,mix(t,'#e8d8c0',.45),5)},
 epaul:(o,c,t)=>{for(const x of[8,62])o.rect(x,70,14,4,GD).rect(x+1,74,2,5,GD).rect(x+5,74,2,5,GD).rect(x+9,74,2,5,GD)},
 ruff:(o,c,t)=>{for(let i=0;i<7;i++)o.disc(23+i*5,64+(i%2),4,IV,3)},
 scarf_:(o,c,t)=>o.poly([[20,60],[58,60],[60,69],[38,73],[18,69]],t).poly([[20,66],[6,74],[-10,92],[4,90],[16,80],[26,70]],t),
 chain:(o,c,t)=>{for(let i=0;i<9;i++)o.ring(22+i*4.4,66+Math.sin(i/8*3.14)*13,3,GD,1)},chain2:(o,c,t)=>{for(let i=0;i<9;i++)o.ring(16+i*5.6,72+Math.sin(i/8*3.14)*20,3,ST,1)},
 apron:(o,c,t)=>o.poly([[32,76],[54,76],[58,98],[28,98]],IV).rect(28,76,30,3,t),
 medal:(o,c,t)=>o.poly([[29,72],[35,72],[34,79],[30,79]],t).disc(32,82,4,GD),
 badge:(o,c,t)=>o.line(38,62,34,82,t,1).rect(28,82,12,9,IV).rect(30,84,4,5,t).rect(35,85,4,1,SD),
 watch:(o,c,t)=>o.line(46,80,34,84,GD,1).disc(32,87,6,GD).disc(32,87,4,IV).line(32,87,32,84,K,1).line(32,87,34,87,K,1),
 tapem:(o,c,t)=>o.poly([[24,62],[29,62],[33,94],[28,94]],'#ffe08a').poly([[56,62],[61,62],[59,94],[54,94]],'#ffe08a').rect(29,70,3,1,K).rect(30,78,3,1,K).rect(31,86,3,1,K).rect(56,70,3,1,K).rect(55,78,3,1,K),
 palette:(o,c,t)=>o.disc(66,86,12,'#c9a878',9).disc(60,82,2,t).disc(67,80,2,'#4aa3c9').disc(73,85,2,'#e6bd3c').disc(62,90,2,'#86b53f'),
 rings:(o,c,t)=>{for(let i=0;i<3;i++)o.ring(63,90+i*4,5,GD,1,2)},
 ropes:(o,c,t)=>o.line(24,64,54,92,'#c9b38a',3).line(28,64,58,92,'#a08858',1),
 cross_:(o,c,t)=>o.rect(43,64,4,17,GD).rect(38,68,14,4,GD),
 tassel:(o,c,t)=>o.line(34,82,34,92,t,2).disc(34,82,3,t).rect(32,92,6,9,t),
 keys:(o,c,t)=>o.ring(32,84,5,GD,1).line(30,89,28,97,GD,2).line(34,89,36,98,GD,2),
 lamp:(o,c,t)=>o.line(66,80,66,86,SD,1).rect(61,86,11,13,'#3a3644').rect(63,88,7,9,'#ffe08a'),
 tube:(o,c,t)=>o.line(24,66,20,96,t,3).line(56,66,62,96,t,3).disc(46,84,4,t),
 gloves_:(o,c,t)=>o.disc(63,91,6,'#0d0c12').disc(13,87,6,'#0d0c12'),
 peg:(o,c,t)=>o.rect(47,92,6,10,WD).rect(44,88,12,4,WD),
};
/* im: 물들인 기본 도트 → 차림을 얹은 새 그림. 급이 높으면 바깥에 고유색 빛 테두리가 붙는다 */
const deck=(im,f,c,t)=>{const R=REGAL[f],W=im.width+PL+PR,H=im.height+PT,z=im.fz||1;if(!R||Math.abs(z-1)>.02)return im;const mk=()=>{const q=document.createElement('canvas');q.width=W;q.height=H;return q},o=mk(),g=o.getContext('2d');
 const run=(fn,plain)=>{const l=layer(W,H);fn(l,c,t);l.put(g,plain)};
 for(const k of R[0])if(BACK[k])run(BACK[k],k=='web');run(WPN[R[1]]);g.drawImage(im,PL,PT);for(const k of R[0])if(FRONT[k])run(FRONT[k],k=='crack');
 let out=o;const T=SEAT[f].t;if(T>=5){out=mk();const h=out.getContext('2d'),d=g.getImageData(0,0,W,H).data,n=T-4;h.fillStyle=t;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>90)for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(Math.abs(a)+Math.abs(b)<=n)h.fillRect(x+a,y+b,1,1);h.drawImage(o,0,0)}
 out.ax=(im.ax||im.width/2)+PL;out.pt=PT;out.fz=im.fz;if(im.fc)out.fc=[im.fc[0]+PL,im.fc[1]+PT];return out};
return{deck,FRONT,BACK,WPN}})();
for(const f in SEAT){const r=REGAL[f];if(!r)throw Error('차림 없음 '+f);if(!Regal.WPN[r[1]])throw Error('무기 그림 '+f);for(const k of r[0])if(!Regal.FRONT[k]&&!Regal.BACK[k])throw Error('차림 그림 '+f+' '+k)}
