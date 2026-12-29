/* 소리: 음악, 효과음, 주변 소리를 전부 그 자리에서 만든다. 소리 파일은 하나도 없다(fetch 를 쓰지 않아 파일로 열어도 난다).
   Snd.fx(이름, 덧붙임)  효과음.   Snd.scene(이름)  배경음을 1.4초에 걸쳐 바꾼다. 같은 이름이면 아무 일도 하지 않는다.
   Snd.heat(0~1)  강적이 다칠수록 음악의 겹을 늘린다.   Snd.vol('m'|'f'|'a', 0~1)  음악·효과음·주변 소리의 크기 */
const Snd=(()=>{
const R=()=>Math.random(),mid=m=>440*2**((m-69)/12),clip=(v,a,b)=>Math.max(a,Math.min(b,v));
/* 배경음 악보는 js/score.js, 악기는 js/band.js 에 있다 */
const SONG=Score.SONG,ALIAS=Score.ALIAS,BOSS=Score.BOSS;

/* ---------- 소리를 만드는 몸통. 화면 없는 검사(OfflineAudioContext)도 같은 것을 쓴다 ---------- */
const WAVE={key:[1,.5,.22,.14,.05,.03],reed:[1,.6,.7,.35,.3,.15,.1],string:[1,.7,.5,.4,.3,.22,.16,.12,.08],organ:[1,.9,.1,.6,0,.25,0,.3],glass:[1,0,.12,0,.35,0,0,.1],pad:[1,.45,.25,.12,.06]};
function build(c){const g=(v,to)=>{const n=c.createGain();n.gain.value=v;if(to)n.connect(to);return n};
 const comp=c.createDynamicsCompressor();comp.threshold.value=-15;comp.knee.value=12;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.2;
 const cap=c.createWaveShaper(),cv=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;cv[i]=Math.abs(x)<.7?x:Math.sign(x)*(.7+.27*Math.tanh((Math.abs(x)-.7)/.27))}cap.curve=cv;
 const out=g(.9,comp);comp.connect(cap);cap.connect(c.destination);
 const S={c,out,duck:g(1,out),n:0,w:{}};/* 폰 스피커에서 답답하지 않게 음악의 아주 낮은 소리를 조금 던다 */const ls=c.createBiquadFilter();ls.type='lowshelf';ls.frequency.value=130;ls.gain.value=-4.5;ls.connect(S.duck);S.mus=g(1.4,ls);S.fx=g(2.2,out);S.amb=g(1.1,S.duck);
 const len=Math.floor(c.sampleRate*2),b=c.createBuffer(1,len,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<len;i++)a[i]=R()*2-1;S.noise=b;
 const rl=Math.floor(c.sampleRate*1.7),rb=c.createBuffer(2,rl,c.sampleRate);for(let ch=0;ch<2;ch++){const d=rb.getChannelData(ch);let lp=0;for(let i=0;i<rl;i++){const x=(R()*2-1)*(1-i/rl)**3;lp+=(x-lp)*(.55-.4*i/rl);d[i]=lp}}
 S.rev=c.createConvolver();S.rev.buffer=rb;S.rev.connect(g(.55,S.duck));S.wet=g(1,S.rev);S.fxw=g(.25,S.rev);S.fx.connect(S.fxw);
 for(const k in WAVE){const w=WAVE[k],re=new Float32Array(w.length+1),im=new Float32Array(w.length+1);w.forEach((v,i)=>im[i+1]=v);S.w[k]=c.createPeriodicWave(re,im)}
 return S}
const end=(S,src,nodes)=>{S.n++;src.onended=()=>{S.n--;for(const n of nodes)try{n.disconnect()}catch(e){}}};
/* 음 하나. f 높이, to 끝 높이, d 길이, v 크기, w 파형, a 앞머리, lp 거르기, det 어긋난 짝, wet 울림 */
function tone(S,o){const c=S.c,t=Math.max(o.t||0,c.currentTime),d=o.d||.2,v=o.v||.1,a=Math.min(o.a||.004,d*.5),env=c.createGain(),ns=[env];let head=env;
 if(o.lp){const f=c.createBiquadFilter();f.type=o.ft||'lowpass';f.Q.value=o.q||.7;f.frequency.setValueAtTime(o.lp,t);if(o.lpTo)f.frequency.exponentialRampToValueAtTime(o.lpTo,t+d);f.connect(env);head=f;ns.push(f)}
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(v,t+a);if(o.hold){env.gain.setValueAtTime(v,t+Math.max(a,d*o.hold));env.gain.linearRampToValueAtTime(.0001,t+d)}else env.gain.exponentialRampToValueAtTime(.0001,t+d);
 let last;for(const dt of o.det?[-o.det,o.det]:[0]){const s=c.createOscillator();if(S.w[o.w])s.setPeriodicWave(S.w[o.w]);else s.type=o.w||'sine';s.frequency.setValueAtTime(o.f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.glide||d));if(dt)s.detune.value=dt;s.connect(head);s.start(t);s.stop(t+d+.03);ns.push(s);last=s}
 env.connect(o.bus||S.fx);if(o.wet){const w=c.createGain();w.gain.value=o.wet;env.connect(w);w.connect(S.wet);ns.push(w)}end(S,last,ns)}
/* 바람 소리 한 토막. fq 가운데, to 끝, q 좁기, ty 거르기 */
function hiss(S,o){const c=S.c,t=Math.max(o.t||0,c.currentTime),d=o.d||.1,s=c.createBufferSource(),f=c.createBiquadFilter(),e=c.createGain();s.buffer=S.noise;f.type=o.ty||'bandpass';f.Q.value=o.q||.8;f.frequency.setValueAtTime(o.fq||1200,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);
 e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(o.v||.1,t+Math.min(o.a||.002,d*.6));e.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(e);e.connect(o.bus||S.fx);const ns=[s,f,e];if(o.wet){const w=c.createGain();w.gain.value=o.wet;e.connect(w);w.connect(S.wet);ns.push(w)}s.start(t,R()*(2-Math.min(1.9,d)-.05));s.stop(t+d+.02);end(S,s,ns)}
const ding=(S,f,v,d,ps,o={})=>ps.forEach(([m,a,l],i)=>tone(S,{f:f*m,d:d*(l||1/(1+i*.5)),v:v*a,...o}));
const METAL=[[1,1],[2.76,.6],[5.4,.35],[8.9,.18]],BELL=[[.5,.4,1.3],[1,1],[2,.5],[2.4,.3],[3,.25],[4.5,.12]];

/* ---------- 악보 읽기 ---------- */
/* 음악 파일. js/bgm.js 에 파일 이름을 적은 자리는 악보 대신 그 파일을 되풀이해 튼다. 못 여는 파일이면 악보로 돌아간다 */
const LOCAL=typeof location!='undefined'&&location.protocol=='file:',BAD={},cue=n=>{const v=typeof BGM=='undefined'||BAD[n]?0:BGM[n];return v?typeof v=='string'?{src:v}:v.src?v:0:0};
/* 재생기 둘을 번갈아 쓴다. 첫 손짓 때 풀어 두어야 사파리에서도 나중에 바뀌는 곡이 난다 */
const DECK=[];let turn=0;
const deck=(S,i)=>{let d=DECK[i];if(!d){d=DECK[i]={el:new Audio(),own:null};d.el.preload='auto'}if(!d.g&&!LOCAL&&S){d.g=S.c.createGain();S.c.createMediaElementSource(d.el).connect(d.g);d.g.connect(S.mus)}return d};
const HUSH='data:audio/wav;base64,'+btoa('RIFFD\x03\x00\x00WAVEfmt \x10\x00\x00\x00\x01\x00\x01\x00@\x1f\x00\x00@\x1f\x00\x00\x01\x00\x08\x00data \x03\x00\x00'+'\x80'.repeat(800));
const unlock=S=>{if(typeof BGM=='undefined'||!Object.values(BGM).some(Boolean))return;for(let i=0;i<2;i++){const d=deck(S,i);if(d.ok)continue;d.ok=1;if(d.own)continue;d.el.src=HUSH;const p=d.el.play();if(p)p.catch(()=>{d.ok=0})}};
class Tape{constructor(S,name,o,fail){this.S=S;this.name=name;this.v=clip(o.vol==null?1:+o.vol,0,2);this.k=0;const d=this.d=deck(S,turn=1-turn),e=d.el;if(d.own)d.own.end();d.own=this;d.ok=1;this.from=Math.max(0,+o.start||0);this.loop=Math.max(0,+o.loop||0);
  e.onerror=()=>{if(d.own==this&&!this.dead){this.end();fail()}};e.onended=()=>{if(d.own==this&&!this.dead){try{e.currentTime=this.loop}catch(x){}e.play().catch(()=>{})}};e.loop=!this.loop&&!this.from;e.src=o.src;if(this.from)e.onloadedmetadata=()=>{e.onloadedmetadata=null;if(d.own==this)e.currentTime=this.from};this.fade(1,1.4);this.go()}
 go(){if(this.dead||document.hidden)return;const p=this.d.el.play();if(p)p.catch(x=>{if(x&&x.name=='NotAllowedError')this.wait=1})}
 /* 1.4초에 걸쳐 커지고 작아진다. 내려받은 폴더에서 열면 소리 통로에 이을 수 없어 재생기의 크기를 직접 바꾼다 */
 fade(to,s,then){clearInterval(this.tm);const a=this.k,t0=performance.now();const f=()=>{const p=Math.min(1,(performance.now()-t0)/(s*1000));this.k=a+(to-a)*p;this.level();if(p>=1){clearInterval(this.tm);if(then)then()}};this.tm=setInterval(f,40);f()}
 level(){if(this.dead)return;const q=this.k*this.v;if(this.d.g)this.d.g.gain.value=q*.5;else this.d.el.volume=clip(q*.9*(X.lv.m**1.5),0,1)}
 run(){if(this.wait){this.wait=0;this.go()}}
 stop(s){this.off=1;this.fade(0,s,()=>this.end())}
 end(){if(this.dead)return;this.dead=1;clearInterval(this.tm);const e=this.d.el;if(this.d.own==this){this.d.own=null;e.onended=e.onerror=e.onloadedmetadata=null;e.pause()}}}
class Play{constructor(S,name,t){const s=this.s=Score.make(name);this.S=S;this.name=name;this.g=S.c.createGain();this.g.gain.value=1;this.g.connect(S.mus);this.ag=S.c.createGain();this.ag.connect(S.amb);
  this.st=60/s.b/4;this.t0=t;this.i=0;this.heat=0;this.live=[];this.nx={};this.sg=S.c.createGain();this.sg.gain.value=s.g;this.sg.connect(this.g);this.lh=s.L.map(l=>l.h?0:1);
  /* 겹마다 크기·좌우·울림을 정해 둔 통로 하나를 쓴다 */
  this.ch=s.L.map(l=>{const g=S.c.createGain(),p=S.c.createStereoPanner?S.c.createStereoPanner():null,w=S.c.createGain();g.gain.value=10**(l.v/20);if(p){p.pan.value=l.p;g.connect(p)}(p||g).connect(this.sg);w.gain.value=l.w;(p||g).connect(w);w.connect(S.wet);return g});
  for(const a of s.a||[])this.bed(a,t)}
 /* 화면이 멈췄다 돌아오면 밀린 음을 쏟지 않고 지금부터 이어 간다 */
 run(to){const S=this.S,s=this.s,now=S.c.currentTime;let t=this.t0+this.i*this.st;if(t<now-.3){this.t0=now+.05-this.i*this.st;t=now+.05}
  while(t<to){this.step(this.i,t);this.i++;t=this.t0+this.i*this.st}for(const k in this.nx)while(this.nx[k]<to)this.nx[k]=SHOT[k](S,Math.max(this.nx[k],now),this.ag)}
 step(i,t){const s=this.s,k=i<s.tot?i:s.lp+(i-s.lp)%(s.tot-s.lp),E=s.ev[k];if(s.bar[k])s.L.forEach((l,n)=>{if(l.h)this.lh[n]=this.heat>=l.h?1:0});if(!E)return;const q=k%4,sw=s.sw?[0,.5*s.sw,s.sw,.5*s.sw][q]*this.st:0;
  for(const e of E)if(this.lh[e.l])this.note(e,t+sw+(e.dr?0:R()*.007))}
 note(e,t){const c=this.S.c,x=Band.get(c,e.ins,e.m);t=Math.max(t,c.currentTime);const s=c.createBufferSource(),g=c.createGain(),v=e.v*(1+(R()-.5)*.1),r=e.dr?1:2**((e.m-x.r)/12);s.buffer=x.b;
  if(e.gl){s.playbackRate.setValueAtTime(r*2**(e.gl/12),t);s.playbackRate.exponentialRampToValueAtTime(r,t+.09)}else s.playbackRate.value=r*(e.dr?1+(R()-.5)*.02:1);
  s.connect(g);g.connect(this.ch[e.l]);const d=e.d*this.st,rel=x.rel||.15;let end;g.gain.setValueAtTime(v,t);
  if(x.ls){s.loop=true;s.loopStart=x.ls;s.loopEnd=x.le;end=t+Math.max(.05,d)+rel}else{const L=x.b.duration/r;end=e.dr||e.rg?t+L:Math.min(t+L,t+d+rel)}
  if(!e.dr&&end-rel>t){g.gain.setValueAtTime(v,end-rel);g.gain.linearRampToValueAtTime(.0001,end)}
  this.S.n++;s.onended=()=>{this.S.n--;try{s.disconnect();g.disconnect()}catch(z){}};s.start(t);s.stop(end+.01)}
 bed(a,t){const B=BED[a];if(B)for(const o of B){const c=this.S.c,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();s.buffer=this.S.noise;s.loop=true;f.type=o[0];f.frequency.value=o[1];f.Q.value=o[2];g.gain.value=o[3];l.frequency.value=o[4];lg.gain.value=o[3]*o[5];l.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(this.ag);s.start(t,R());l.start(t);this.live.push(s,l);this.S.n++;s.onended=()=>{this.S.n--;for(const n of[s,f,g,l,lg])try{n.disconnect()}catch(e){}}}
  if(SHOT[a])this.nx[a]=t+.4+R()}
 fade(to,d){const t=this.S.c.currentTime;for(const g of[this.g,this.ag]){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(.0001,g.gain.value),t);g.gain.linearRampToValueAtTime(to,t+d)}}
 stop(d){this.fade(0,d);const t=this.S.c.currentTime+d+.05;for(const s of this.live)try{s.stop(t)}catch(e){}this.live=[];setTimeout(()=>{try{this.g.disconnect();this.ag.disconnect();for(const g of this.ch)g.disconnect()}catch(e){}},(d+3)*1000)}}
/* 주변 소리의 바닥: [거르기, 가운데, 좁기, 크기, 흔들리는 빠르기, 흔들리는 폭] */
const BED={engine:[['lowpass',260,.7,.11,.13,.18],['bandpass',420,2,.02,.31,.4]],wind:[['bandpass',420,1.1,.05,.07,.7],['bandpass',1300,1.6,.012,.11,.8]],blizzard:[['bandpass',700,.9,.075,.09,.65],['highpass',3800,.5,.012,.17,.7]],air:[['lowpass',420,.6,.03,.05,.3]],leaves:[['bandpass',3400,.6,.016,.13,.85]],waves:[['lowpass',700,.5,.085,.09,.8],['bandpass',2300,.5,.018,.09,.9]],town:[['bandpass',330,.6,.035,.06,.4]],crowd:[['bandpass',620,.8,.035,.23,.35],['bandpass',1150,1.2,.014,.41,.5]],machine:[['bandpass',240,5,.09,.5,.15],['bandpass',980,8,.012,.2,.4]],threads:[['bandpass',2800,9,.012,.08,.8]]};
/* 이따금 한 번 나는 소리. 다음에 날 때를 돌려준다 */
const SHOT={clock:(S,t,B)=>{hiss(S,{t,d:.018,v:.03,fq:3400,q:4,bus:B});return t+1},
 bugs:(S,t,B)=>{const f=3600+R()*900,n=3+R()*4|0;for(let i=0;i<n;i++)tone(S,{f,t:t+i*.075,d:.05,v:.006,bus:B});return t+2.5+R()*5},
 drip:(S,t,B)=>{tone(S,{f:700+R()*500,to:1500,glide:.05,t,d:.09,v:.022,bus:B,wet:1});return t+1.5+R()*4},
 ropes:(S,t,B)=>{for(let i=0;i<5;i++)tone(S,{f:270+i*24+R()*20,t:t+i*.09,d:.09,v:.01,w:'sawtooth',lp:900,q:7,ft:'bandpass',bus:B,wet:.4});return t+5+R()*7},
 threads:(S,t,B)=>{tone(S,{f:1200+R()*900,t,d:1.3,v:.007,bus:B,wet:1});return t+2+R()*5},
 machine:(S,t,B)=>{tone(S,{f:880,t,d:.07,v:.009,w:'square',lp:2400,bus:B,wet:.3});return t+4+R()*6},
 birds:(S,t,B)=>{const n=2+R()*3|0;for(let i=0;i<n;i++)tone(S,{f:2400+R()*1100,to:3000+R()*900,t:t+i*.13,d:.09,v:.01,bus:B,wet:.5});return t+2+R()*5},
 town:(S,t,B)=>{R()<.5?tone(S,{f:330+R()*40,t,d:.5,v:.006,w:'reed',lp:800,bus:B,wet:1}):hiss(S,{t,d:.8,v:.012,fq:500,to:240,a:.3,bus:B,wet:.6});return t+5+R()*8}};

/* ---------- 효과음. 부를 때마다 높이와 길이가 조금씩 다르다 ---------- */
const j=(x,a=.06)=>x*(1+(R()-.5)*2*a);
const HIT={
 slash:(S,h,q)=>{hiss(S,{d:.11*q,v:.26+h*.12,fq:j(5200,.12),to:1500,q:.9});hiss(S,{t:S.c.currentTime+.015,d:.07*q,v:.2,fq:j(2300),q:1.2});ding(S,j(1750,.1),.05,.16*q,[[1,1],[2.3,.5]])},
 pierce:(S,h,q)=>{hiss(S,{d:.045*q,v:.34+h*.1,fq:j(3400),q:1.8});tone(S,{f:j(620),to:190,glide:.05,d:.1*q,v:.17,w:'triangle'});hiss(S,{t:S.c.currentTime+.03,d:.09*q,v:.1,fq:j(1200),q:1})},
 blunt:(S,h,q)=>{tone(S,{f:j(230),to:62,glide:.07,d:.18*q,v:.3+h*.1,w:'triangle'});hiss(S,{d:.09*q,v:.32,fq:j(850),q:.6});hiss(S,{d:.025,v:.16,fq:2600})}};
const MAT={machine:(S,q)=>ding(S,j(720,.12),.075,.28*q,METAL,{wet:.2}),glass:(S,q)=>{for(let i=0;i<3;i++)tone(S,{f:j(2600+i*800,.12),t:S.c.currentTime+i*.02,d:.12*q,v:.035,w:'glass'})},abno:(S,q)=>{tone(S,{f:j(300,.15),to:190,d:.22*q,v:.09,w:'reed',lp:1300,q:5,wet:.4});tone(S,{f:j(317,.15),to:170,d:.2*q,v:.06,w:'sawtooth',lp:1000,wet:.3})},flesh:(S,q)=>hiss(S,{t:S.c.currentTime+.01,d:.06*q,v:.1,fq:j(520),q:1.4})};
const ARM={gun:S=>{hiss(S,{d:.05,v:.34,fq:j(2600),q:.5});tone(S,{f:j(420),to:90,glide:.05,d:.12,v:.2,w:'square',lp:2200});hiss(S,{t:S.c.currentTime+.04,d:.3,v:.05,fq:900,to:400,wet:.6})},chain:S=>{for(let i=0;i<4;i++)ding(S,j(2100,.2),.03,.07,[[1,1],[1.5,.6]],{t:S.c.currentTime+i*.028})},fire:S=>hiss(S,{d:.35,v:.12,fq:700,to:1900,q:.6,a:.05}),big:S=>tone(S,{f:j(180),to:60,d:.26,v:.18,w:'triangle'}),none:S=>hiss(S,{d:.05,v:.12,fq:j(1500),q:1})};
const seq=(S,fs,gap,o)=>{const t=S.c.currentTime;fs.forEach((f,i)=>tone(S,{f,t:t+i*gap,...o}))};
const FX={
 tap:S=>{tone(S,{f:j(620),to:520,d:.045,v:.04,w:'triangle'});hiss(S,{d:.012,v:.02,fq:3200})},
 toss:(S,o,q)=>{ding(S,j(2350,.05),.03,.22*q,[[1,1],[1.48,.7],[2.1,.35]]);for(let i=1;i<4;i++)tone(S,{f:j(2900+i*160,.03),t:S.c.currentTime+i*.05*q,d:.03,v:.012})},
 head:(S,o,q)=>{ding(S,j(1660,.02),.075,.24*q,[[1,1],[2.02,.55],[3.1,.25]],{wet:.2});tone(S,{f:2490,t:S.c.currentTime+.05*q,d:.16*q,v:.035,wet:.2})},
 tail:(S,o,q)=>{tone(S,{f:j(430,.03),to:300,d:.09*q,v:.075,w:'triangle'});hiss(S,{d:.03,v:.05,fq:1100})},
 brk:(S,o,q)=>{for(let i=0;i<5;i++)tone(S,{f:j(2200+i*700,.15),to:1400,t:S.c.currentTime+i*.014,d:.07*q,v:.04,w:'glass'});hiss(S,{d:.11*q,v:.2,fq:5200,to:2200});tone(S,{f:360,to:150,d:.1,v:.08,w:'square',lp:1800})},
 hit:(S,o,q)=>{const h=o.p>=18?1:0;(HIT[o.t]||HIT.blunt)(S,h,q);(MAT[o.m]||MAT.flesh)(S,q);if(ARM[o.w])ARM[o.w](S);if(h)tone(S,{f:j(170),to:52,d:.22*q,v:.22,w:'triangle'})},
 crit:(S,o,q)=>{FX.hit(S,{...o,p:20},q);ding(S,j(980,.03),.075,.42*q,[[1,1],[1.5,.6],[2.5,.35]],{wet:.4});hiss(S,{d:.22*q,v:.14,fq:6000,to:1800})},
 clash:(S,o,q)=>{const n=Math.min(o.n||0,8),f=j(820*2**(n/12),.03);ding(S,f,.1,.3*q,METAL,{wet:.25});hiss(S,{d:.06,v:.26,fq:j(4300),q:.7});tone(S,{f:260,to:120,d:.07,v:.12,w:'square',lp:1500})},
 cwin:(S,o,q)=>{seq(S,[660,990],.07*q,{d:.2*q,v:.08,w:'key',wet:.3});hiss(S,{d:.14*q,v:.14,fq:1800,to:5200})},
 clost:(S,o,q)=>{seq(S,[392,277],.08*q,{d:.2*q,v:.09,w:'reed',lp:1500});hiss(S,{d:.12*q,v:.12,fq:1500,to:400})},
 cdraw:(S,o,q)=>{seq(S,[520,520],.07*q,{d:.08*q,v:.07,w:'square',lp:1800})},
 swish:(S,o,q)=>hiss(S,{d:.1*q,v:.075,fq:j(1500,.2),to:j(4200,.2),q:1.4,a:.03}),
 miss:(S,o,q)=>hiss(S,{d:.16*q,v:.1,fq:900,to:3600,q:1.8,a:.06}),
 stag:(S,o,q)=>{hiss(S,{d:.3,v:.28,fq:2600,to:300,q:.5});tone(S,{f:330,to:58,glide:.35,d:.5,v:.2,w:'sawtooth',lp:1600,lpTo:300,wet:.3});ding(S,440,.05,.5,METAL,{wet:.5})},
 fall:(S,o,q)=>{tone(S,{f:200,to:48,d:.45,v:.26,w:'triangle'});hiss(S,{d:.3,v:.16,fq:700,to:260,q:.5});seq(S,[440,330,247],.13,{d:.5,v:.045,w:'key',wet:.6})},
 rewind:(S,o,q)=>{const t=S.c.currentTime;for(let i=0;i<9;i++)hiss(S,{t:t+.62-.62*(1-i/9)**1.6,d:.025,v:.1,fq:3200+i*170,q:4});tone(S,{f:220,to:880,glide:.65,d:.8,v:.06,w:'reed',a:.4,wet:.6});ding(S,1320,.06,.7,BELL,{t:t+.68,wet:.5})},
 ego:(S,o,q)=>{const t=S.c.currentTime;tone(S,{f:165,to:660,glide:.4,d:.65,v:.1,w:'string',a:.3,lp:600,lpTo:4200,wet:.6});hiss(S,{d:.45,v:.14,fq:500,to:5200,q:.8,a:.35});ding(S,j(523,.01),.09,1,BELL,{t:t+.4,wet:.7})},
 shard:(S,o,q)=>{const r=[0,3,5,7][R()*4|0];seq(S,[0,7,12,19].map(n=>740*2**((n+r)/12)),.055,{d:.45,v:.04,w:'glass',wet:.7})},
 rule:(S,o,q)=>{ding(S,j(392,.01),.1,.8,BELL,{wet:.5});hiss(S,{d:.05,v:.1,fq:2400})},
 ruleok:(S,o,q)=>seq(S,[523,784,1047],.07,{d:.4,v:.06,w:'key',wet:.4}),
 rulebad:(S,o,q)=>{tone(S,{f:311,to:293,d:.5,v:.1,w:'reed',lp:1400,wet:.4});tone(S,{f:330,to:277,d:.5,v:.08,w:'reed',lp:1200});hiss(S,{d:.2,v:.12,fq:700})},
 talk:(S,o,q)=>{seq(S,[392,494,587,784],.2,{d:1.4,v:.07,w:'key',wet:.7});tone(S,{f:196,d:2,v:.05,w:'pad',a:.5,wet:.5})},
 win:S=>{seq(S,[440,587,523,659,880],.13,{d:.8,v:.085,w:'key',wet:.5});tone(S,{f:220,d:1.6,v:.07,w:'string',a:.1,lp:2000,wet:.4})},
 lose:S=>{seq(S,[330,294,262,196],.24,{d:.9,v:.085,w:'reed',lp:1200,wet:.6});tone(S,{f:110,d:2,v:.08,w:'pad',a:.3,wet:.4});tone(S,{f:220,d:1.8,v:.03,w:'string',a:.4,lp:900})},
 hoof:S=>{const t=S.c.currentTime;for(const[i,v]of[[0,.24],[.075,.17],[.15,.2]]){hiss(S,{t:t+i,d:.05,v,fq:j(640),q:1.6});tone(S,{f:j(250),to:140,t:t+i,d:.05,v:v*.6,w:'triangle'})}},
 horn:S=>{for(const[f,v]of[[220,.07],[330,.05],[440,.025]])tone(S,{f:f*.96,to:f,glide:.2,d:1.1,v,w:'reed',a:.12,hold:.6,lp:1900,wet:.7})},
 boom:S=>{tone(S,{f:j(210),to:38,glide:.25,d:.42,v:.32,w:'triangle'});hiss(S,{d:.36,v:.34,fq:j(1100),to:260,q:.4});hiss(S,{d:.05,v:.2,fq:3600});hiss(S,{t:S.c.currentTime+.1,d:.5,v:.05,fq:500,wet:.7})},
 gun:S=>ARM.gun(S),tick:S=>hiss(S,{d:.03,v:.16,fq:j(4200),q:4}),
 burn:(S,o,q)=>{for(let i=0;i<4;i++)hiss(S,{t:S.c.currentTime+i*.035+R()*.02,d:.05,v:.09,fq:j(2300,.3),q:1.5});hiss(S,{d:.25*q,v:.08,fq:700,to:1500,a:.05})},
 bleed:(S,o,q)=>{hiss(S,{d:.09*q,v:.13,fq:j(1100),to:500,q:2});tone(S,{f:j(520),to:260,t:S.c.currentTime+.05,d:.07,v:.06})},
 tremor:(S,o,q)=>{for(let i=0;i<5;i++)tone(S,{f:j(240,.04),t:S.c.currentTime+i*.045,d:.04,v:.09,w:'square',lp:900})},
 trburst:(S,o,q)=>{FX.tremor(S,o,q);ding(S,j(300),.12,.5*q,METAL,{t:S.c.currentTime+.16,wet:.3})},
 rupture:(S,o,q)=>{hiss(S,{d:.05,v:.2,fq:j(3000),q:2});tone(S,{f:j(900),to:300,d:.09,v:.08,w:'square',lp:2600})},
 sinking:(S,o,q)=>tone(S,{f:j(560),to:210,d:.35*q,v:.09,w:'pad',lp:1200,lpTo:400,wet:.6}),
 poise:(S,o,q)=>hiss(S,{d:.3*q,v:.07,fq:900,to:2600,q:1,a:.18}),
 charge:(S,o,q)=>{for(let i=0;i<4;i++)tone(S,{f:j(600+i*220),t:S.c.currentTime+i*.04,d:.05,v:.05,w:'sawtooth',lp:3400})},
 shield:(S,o,q)=>{ding(S,j(660),.07,.4*q,[[1,1],[2,.4],[3,.2]],{wet:.3});hiss(S,{d:.07,v:.09,fq:1700,q:1.5})},
 door:S=>{const t=S.c.currentTime;for(let i=0;i<6;i++)tone(S,{f:240+i*22+R()*30,t:t+i*.055,d:.06,v:.02,w:'sawtooth',lp:900,q:6,ft:'bandpass',wet:.4});hiss(S,{t:t+.42,d:.09,v:.16,fq:480,q:.8,wet:.3});tone(S,{f:210,to:110,t:t+.42,d:.12,v:.13,w:'triangle'})},
 step:S=>{const t=S.c.currentTime;for(let i=0;i<4;i++){hiss(S,{t:t+i*.42,d:.06,v:.07+i*.015,fq:j(560),q:1.4,wet:.3});hiss(S,{t:t+i*.42+.05,d:.04,v:.03,fq:j(1500),q:1})}},
 phone:S=>{const t=S.c.currentTime;for(let r=0;r<2;r++)for(let i=0;i<9;i++)tone(S,{f:i%2?1180:940,t:t+r*1.1+i*.055,d:.06,v:.035,w:'key',wet:.3})},
 rain:S=>{hiss(S,{d:1.8,v:.07,fq:2600,q:.4,a:.5});hiss(S,{d:1.9,v:.05,fq:800,q:.4,a:.6})},
 bell:S=>{const t=S.c.currentTime;ding(S,330,.11,2.4,BELL,{t,wet:.7});ding(S,330,.07,2.2,BELL,{t:t+1.2,wet:.7})},
 glass:S=>{for(let i=0;i<9;i++)tone(S,{f:1800+R()*3600,t:S.c.currentTime+i*.02+R()*.03,d:.16,v:.03,w:'glass',wet:.3});hiss(S,{d:.16,v:.16,fq:5400,to:2600})},
 whistle:S=>{for(const f of[660,784])tone(S,{f:f*.97,to:f,glide:.15,d:1.2,v:.045,w:'reed',a:.1,hold:.7,lp:3000,wet:.8})}
};
/* 겹쳐도 되는 간격(초). 짧은 사이에 같은 소리가 몰리면 하나만 낸다. 무거운 소리는 음악을 잠시 낮춘다 */
const GAP={tap:.04,hit:.045,crit:.06,swish:.05,toss:.04,head:.035,tail:.035,step:1.6,rain:2,phone:2.4,bell:2.6,door:.8},DUCK={crit:.72,boom:.7,ego:.5,stag:.6,fall:.5,rewind:.45,talk:.35,win:.4,lose:.3,rulebad:.7,horn:.6,bell:.7},LIGHT={swish:1,tick:1,toss:1,tail:1,head:1,poise:1,burn:1,bleed:1};
/* 지문에 적힌 소리를 들려준다. 나지 않았다는 말에는 울리지 않는다 */
const WORDS=[[/전화(벨|가|기가)[^.]{0,8}울[렸리]|벨이 울[렸리]/,'phone'],[/종(이|소리가)[^.]{0,8}(울[렸리]|들[렸리])/,'bell'],[/기적(이|을|소리)/,'whistle'],[/유리[^.]{0,14}(깨[졌지]|부서[졌지])|거울이 깨[졌지]/,'glass'],[/총(성|소리)/,'gun'],[/발소리가/,'step'],[/문(이|을) (열|닫|두드)|문이 [^.]{0,8}(열렸|닫혔)/,'door'],[/비가 (내|쏟|오기)|빗소리/,'rain']],NOT=/않|없|멎|멈|그쳤|안 났|못 /;

const X={on:1,ctx:null,S:null,want:null,now:null,h:0,lv:{m:.8,f:.9,a:.8},last:{},spd:1,tm:0,off:0,SONG,ALIAS,BOSS,FX,Play,build,
 init(){if(!this.on)return;try{if(!this.ctx){this.ctx=new(window.AudioContext||window.webkitAudioContext)();this.S=build(this.ctx);this.gains();if(!this.tm)this.tm=setInterval(()=>this.pump(),180)}
   unlock(this.S);if(this.ctx.state!='running'&&!document.hidden)this.ctx.resume().then(()=>this.pump()).catch(()=>{});if(this.want&&!this.now&&this.ldw!=this.want){this.ldw=this.want;this.start(this.want)}}catch(e){this.ctx=null;this.S=null}},
 gains(){const S=this.S;if(!S)return;const t=S.c.currentTime;for(const[k,n]of[['m',S.mus],['f',S.fx],['a',S.amb]])n.gain.setTargetAtTime((this.lv[k]**1.5)*(k=='m'?1.9:k=='f'?2.6:1.5),t,.03);if(this.now&&this.now.level)this.now.level()},
 vol(k,v){this.lv[k]=clip(+v||0,0,1);this.gains()},
 set(on){this.on=on;this.ldw=null;if(on){this.init();return}if(this.now){this.now.stop(.2);this.now=null}if(this.ctx)setTimeout(()=>{if(!this.on&&this.ctx)this.ctx.suspend().catch(()=>{})},350)},
 pick(n){return SONG[n]||cue(n)?n:SONG[ALIAS[n]]?ALIAS[n]:'home'},
 /* 악기 견본을 조금씩 나눠 만들어 화면이 멈칫하지 않게 하고, 앞부분에 쓸 것이 다 되면 부른다 */
 load(n,then){const c=this.S.c,l=Score.make(n).need.filter(([i,m])=>!Band.has(i,m)),my=++this.ld;const go=()=>{if(my!=this.ld)return;const t=performance.now();while(l.length&&performance.now()-t<9)Band.get(c,...l.shift());if(l.length)setTimeout(go,6);else{Band.trim();then()}};go()},ld:0,
 /* 장면 이름을 받아 음악을 바꾼다. 소리가 아직 켜지지 않았으면(첫 손짓 전) 기억해 두었다가 켜질 때 시작한다 */
 scene(n){n=this.pick(n);if(this.want==n)return;this.want=n;this.h=0;if(this.S&&this.on)this.start(n)},
 start(n){if(cue(n)){this.ld++;if(!(this.now&&this.now.name==n))this.play(n);return}this.load(n,()=>{if(this.want==n&&this.S&&this.on&&!(this.now&&this.now.name==n))this.play(n)})},
 play(n){const t=this.S.c.currentTime,old=this.now;if(old)old.stop(n=='grief'?.5:1.4);const q=cue(n);if(q){this.now=new Tape(this.S,n,q,()=>{BAD[n]=1;if(this.want!=n)return;this.now=null;SONG[n]?this.start(n):this.scene('home')});this.now.heat=this.h;return}this.now=new Play(this.S,n,t+(n=='grief'?1.6:.12));this.now.heat=this.h;for(const g of[this.now.g,this.now.ag]){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+1.4)}this.pump()},
 heat(v){this.h=clip(v,0,1);if(this.now)this.now.heat=this.h},
 pump(){if(!this.on||!this.now||!this.ctx||this.ctx.state!='running')return;this.now.run(this.ctx.currentTime+.7)},
 duck(v,d=.7){const g=this.S.duck.gain,t=this.S.c.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,.02);g.setTargetAtTime(1,t+d,.25)},
 fx(k,o={}){const S=this.S,f=FX[k];if(!S||!this.on||!f||S.c.state=='suspended')return;const t=S.c.currentTime,g=GAP[k]||.05;if(t-(this.last[k]??-9)<g)return;if(this.busy(t)>=24&&LIGHT[k])return;this.last[k]=t;this.used.push(t);const q=1/Math.sqrt(Math.max(1,this.spd||1));try{f(S,o,q);if(DUCK[k])this.duck(DUCK[k],k=='talk'||k=='win'||k=='lose'?2:.5)}catch(e){}},
 used:[],busy(t){this.used=this.used.filter(x=>t-x<.25);return this.used.length*3},
 story(x){if(!x||NOT.test(x))return;for(const[r,k]of WORDS)if(r.test(x)){this.fx(k);return}}};
if(typeof document!='undefined'&&document.addEventListener){document.addEventListener('visibilitychange',()=>{const c=X.ctx;if(!c)return;for(const d of DECK)if(d.own)document.hidden?d.el.pause():d.own.go();if(document.hidden)c.suspend().catch(()=>{});else if(X.on)c.resume().then(()=>X.pump()).catch(()=>{})});
 /* 사파리는 돌아온 뒤 손짓이 한 번 있어야 다시 켜 준다 */
 for(const e of['pointerdown','keydown'])document.addEventListener(e,()=>{if(X.on&&X.ctx&&X.ctx.state!='running')X.init()},{passive:true,capture:true})}
return X})();
