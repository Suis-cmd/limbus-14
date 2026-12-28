/* 소리: 음악, 효과음, 주변 소리를 전부 그 자리에서 만든다. 소리 파일은 하나도 없다(fetch 를 쓰지 않아 파일로 열어도 난다).
   Snd.fx(이름, 덧붙임)  효과음.   Snd.scene(이름)  배경음을 1.4초에 걸쳐 바꾼다. 같은 이름이면 아무 일도 하지 않는다.
   Snd.heat(0~1)  강적이 다칠수록 음악의 겹을 늘린다.   Snd.vol('m'|'f'|'a', 0~1)  음악·효과음·주변 소리의 크기 */
const Snd=(()=>{
const R=()=>Math.random(),mid=m=>440*2**((m-69)/12),clip=(v,a,b)=>Math.max(a,Math.min(b,v));
const SCALE={min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],phr:[0,1,3,5,7,8,10],maj:[0,2,4,5,7,9,11],lyd:[0,2,4,6,7,9,11],har:[0,2,3,5,7,8,11]};
const deg=(m,d)=>{const s=SCALE[m];return s[((d%7)+7)%7]+12*Math.floor(d/7)};
/* 이 게임의 가락. 네 번 오르고 한 번 물러서는 꼴이 표지, 버스, 마지막 날, 결말에 모습을 바꿔 나온다. [음, 박] */
const TH=[[0,1.5],[3,.5],[2,1],[4,1],[3,1.5],[1,.5],[2,2],[0,1.5],[3,.5],[4,1],[6,1],[5,1],[4,1],[1,2]];
const BACK=[...TH].reverse(),UP=TH.map(([d,b])=>[d+2,b]);
const rests=(n,m)=>[[null,n],...m];
/* 배경음 악보. b 빠르기, k 으뜸음(미디), m 음계, n 마디 수, c 마디마다의 화음, L 겹 [악기, 하는 일, 크기, 덧붙임], a 주변 소리
   하는 일: pad 화음을 길게 / b:x..x 낮은음 / r:0.2.1. 화음 속 음을 차례로 / d:k..s 북 / 가락 배열. 덧붙임 o 옥타브, p 울릴 확률, h 이만큼 달아올라야 들리는 겹, e 몇 마디마다 */
const SONG={
 title:{b:63,k:57,m:'min',n:16,c:[0,5,3,4,0,2,3,0],L:[['glass',TH,.1,{o:1}],['pad','pad',.05],['bass','b:x.......x...x...',.075],['pluck','r:0...2...1...3...',.035,{p:.7}]],a:['clock','air']},
 bus:{b:54,k:55,m:'dor',n:20,c:[0,3,0,4,5,3,1,0,3,0],L:[['pad','pad',.03],['key',rests(16,TH),.036,{o:1}],['key','r:0.....2.....1...',.018,{p:.55}],['bass','b:x...............',.045]],a:['engine']},
 street:{b:76,k:50,m:'min',n:14,c:[0,0,5,4,0,3,4],L:[['pad','pad',.032],['pluck','r:0..2..1.0..3..1.',.045,{o:1,p:.8}],['bass','b:x.....x...x.....',.075],['drum','d:k.......t.......',.05,{p:.8}],['reed',[[4,3],[3,1],[2,4],[null,16],[1,3],[2,1],[0,4],[null,24]],.022,{o:1}]],a:['town','wind']},
 casino:{b:104,k:53,m:'dor',n:20,c:[0,3,4,0,5],L:[['pluck','r:0.21.3.20.12.3.1',.05,{o:1,p:.85}],['bass','b:x...x.x.x...x...',.085],['drum','d:t.h.t.hht.h.t.h.',.035],['pad','pad',.022],['reed',[[4,1],[5,.5],[4,.5],[2,2],[null,4],[3,1],[2,.5],[1,.5],[0,2],[null,8]],.028,{o:1}]],a:['crowd']},
 snow:{b:58,k:52,m:'phr',n:12,c:[0,1,0,5],L:[['pad','pad',.04],['glass','r:3.......2.......',.045,{o:1,p:.7}],['bass','b:x...............',.06],['reed',[[0,4],[1,4],[null,8],[2,3],[1,1],[0,4],[null,8]],.022]],a:['blizzard']},
 ruin:{b:60,k:50,m:'phr',n:12,c:[0,0,1,0,5,1],L:[['pad','pad',.045],['bass','b:x.......x.......',.07],['metal','r:0...........1...',.03,{p:.55}],['key',[[4,2],[3,2],[1,4],[null,16],[2,2],[1,2],[0,4],[null,16]],.034,{o:1}]],a:['wind']},
 forest:{b:66,k:55,m:'min',n:14,c:[0,3,5,4,0,2,1],L:[['pad','pad',.035],['pluck','r:0..1..2...3..2..',.045,{o:1,p:.75}],['reed',[[0,2],[2,1],[3,1],[4,4],[null,8],[3,2],[2,1],[1,1],[2,4],[null,16]],.027,{o:1}],['bass','b:x.........x.....',.06]],a:['leaves','bugs']},
 manor:{b:69,k:49,m:'har',n:16,c:[0,3,4,0,5,3,4,4],L:[['string','pad',.038],['key','r:0.2.3.2.1.2.3.2.',.036,{o:1,p:.9}],['bass','b:x.......x.......',.075],['string',[[4,3],[5,1],[4,2],[3,2],[2,4],[null,4],[3,3],[4,1],[6,2],[4,2],[0,4],[null,4]],.03,{o:1}]],a:['wind','clock']},
 garden:{b:63,k:54,m:'min',n:12,c:[0,2,5,3,0,4],L:[['pluck','r:0...2.3.....1.2.',.06,{o:1,p:.85}],['pad','pad',.028],['bass','b:x...............',.055],['reed',[[4,3],[3,.5],[4,.5],[2,4],[null,8],[1,2],[2,2],[0,4],[null,8]],.028,{o:1}]],a:['leaves','drip']},
 sea:{b:56,k:47,m:'dor',n:12,c:[0,0,3,3,5,4],L:[['pad','pad',.045],['reed',[[0,3],[2,1],[4,4],[3,3],[2,1],[1,4],[null,16]],.032,{o:1}],['bass','b:x.......x.......',.08],['glass','r:....2.......3...',.026,{o:1,p:.6}]],a:['waves','ropes']},
 park:{b:96,k:55,m:'har',n:24,c:[0,4,0,3,0,4],t:3,L:[['glass','r:0...2...2...',.055,{o:1}],['bass','b:x...........',.085],['key',[[4,2],[5,1],[4,3],[2,2],[3,1],[1,3],[2,2],[4,1],[6,3],[4,3],[null,3]],.045,{o:1}],['pad','pad',.026]],a:['crowd','wind']},
 mall:{b:88,k:56,m:'lyd',n:16,c:[0,4,1,0,3,4,1,1],L:[['key','r:0..2..3..2..1.2.',.048,{o:1,p:.9}],['bass','b:x.....x.x.......',.075],['pad','pad',.03],['drum','d:t...h...t...h...',.022],['glass',[[4,1.5],[2,.5],[1,2],[null,4],[5,1.5],[4,.5],[6,2],[null,12]],.032,{o:1}]],a:['crowd']},
 spider:{b:72,k:48,m:'phr',n:14,c:[0,0,1,0,4,1,0],L:[['pluck','r:0.0.1.0.0.2.0.1.',.045,{o:1,p:.85}],['pad','pad',.04],['bass','b:x...x.......x...',.085],['drum','d:k...........k...',.06],['string',[[1,3],[0,1],[null,4],[4,3],[3,1],[1,4],[null,16]],.03,{o:1}]],a:['threads']},
 lab:{b:80,k:51,m:'dor',n:15,c:[0,0,3,0,4],L:[['glass','r:0.....1.....2...',.04,{o:1,p:.7}],['pad','pad',.034],['bass','b:x...x...x...x...',.05],['tickk','r:0.0.0.0.0.0.0.0.',.012]],a:['machine']},
 library:{b:58,k:50,m:'min',n:12,c:[0,5,3,4,2,3],L:[['key','r:0...1...2...3...',.05,{o:1,p:.85}],['string','pad',.034],['bass','b:x...............',.06],['glass',[[2,4],[4,4],[null,8],[3,4],[1,4],[null,24]],.03,{o:1}]],a:['air','clock']},
 home:{b:60,k:52,m:'dor',n:12,c:[0,3,4,0,1,3],L:[['pad','pad',.04],['key','r:0.......2...1...',.035,{o:1,p:.7}],['bass','b:x...............',.05]],a:['air']},
 fight:{b:126,k:50,m:'min',n:24,c:[0,0,5,4,0,3,5,4],L:[['bass','b:x.xx..x.x.xx..x.',.095],['drum','d:k..hs..hk.khs..h',.1],['pluck','r:0.2.1.3.0.2.1.2.',.045,{o:1,p:.9}],['string','pad',.03],['reed',[[0,1.5],[2,.5],[3,2],[4,1.5],[3,.5],[2,2],[null,8],[4,1],[5,1],[4,1],[2,1],[1,4],[null,8]],.032,{o:1,h:.35}]],a:[]},
 fight2:{b:138,k:47,m:'phr',n:26,c:[0,1,0,4,0,1,3,1],L:[['bass','b:xx.xx.x.xx.xx.x.',.09],['drum','d:k.hsk.h.k.hskhs.',.095],['metal','r:0.....1.....0...',.04,{p:.8}],['string','r:0...1...2...1...',.036,{o:1}],['reed',[[4,1],[3,1],[1,2],[null,4],[0,1],[1,1],[4,2],[null,12]],.03,{o:1,h:.35}]],a:[]},
 boss:{b:116,k:45,m:'har',n:22,c:[0,0,3,4,0,5,3,4],L:[['bass','b:x..x..x.x..x..x.',.1],['drum','d:k...s..kk...s.h.',.11],['string','pad',.045],['pluck','r:0.1.2.3.2.1.0.1.',.04,{o:1,h:.25}],['reed',[[0,2],[4,2],[3,1.5],[2,.5],[1,4],[null,4],[0,2],[5,2],[4,3],[2,1],[null,8]],.036,{o:1,h:.1}],['drum','d:..h...hh..h...ht',.06,{h:.55}],['string',[[4,1],[6,1],[7,2],[null,4]],.04,{o:1,h:.75}]],a:[]},
 last:{b:72,k:57,m:'min',n:16,c:[0,5,3,4,0,2,3,4],L:[['string',TH,.06,{o:1}],['pad','pad',.05],['bass','b:x...x...x...x...',.08],['drum','d:k...............',.09],['glass','r:3...2...1...0...',.03,{o:1,p:.8}],['key',rests(8,UP),.03,{o:1}]],a:['air','clock']},
 grief:{b:50,k:52,m:'min',n:12,c:[0,0,3,0],L:[['key',[[4,4],[2,4],[null,8],[3,4],[1,4],[null,24]],.026,{o:1}]],a:['air']},
 end_good:{b:66,k:60,m:'maj',n:16,c:[0,3,4,0,5,3,4,0],L:[['key',TH,.07,{o:1}],['string','pad',.045],['bass','b:x.......x.......',.08],['glass','r:0..2..3..2..1...',.035,{o:1}],['string',rests(16,UP),.035,{o:1}]],a:['birds']},
 end_mid:{b:58,k:57,m:'dor',n:12,c:[0,3,0,4,1,0],L:[['key',TH,.055,{o:1}],['pad','pad',.045],['bass','b:x...............',.06]],a:['engine']},
 end_bad:{b:48,k:50,m:'phr',n:12,c:[0,1,0,0],L:[['reed',TH.slice(0,7),.045],['pad','pad',.06],['metal','r:0...............',.035,{p:.8}],['bass','b:x...............',.08]],a:['wind']}
};
/* 큰 강적은 저마다 다른 박자와 음색으로 싸운다 */
const boss=(o,L)=>({...SONG.boss,...o,L:L||SONG.boss.L});
Object.assign(SONG,{
 b_kromer:boss({b:84,k:43,m:'phr',n:16},[['metal','r:0.......0.......',.09],['drum','d:k...k...k...k.k.',.12],['organ','pad',.05],['bass','b:x...x...x...x...',.1],['reed',[[0,2],[1,2],[0,4],[4,2],[3,2],[1,4]],.04,{o:1}],['metal','r:..1...2...1...2.',.05,{o:1,h:.45}],['string',[[4,1],[5,1],[4,2],[1,4]],.045,{o:1,h:.7}]]),
 b_ahab:boss({b:92,k:42,m:'dor',n:24,t:3},[['bass','b:x.....x.x...',.1],['rope','r:0.....0.....',.06],['drum','d:k.....t...t.',.11],['pad','pad',.05],['reed',[[0,2],[2,1],[4,3],[3,2],[2,1],[1,3]],.045,{o:1}],['drum','d:k.k.t.k.k.t.',.06,{h:.5}],['string',[[4,3],[6,3],[7,3],[4,3]],.04,{o:1,h:.7}]]),
 b_erlking:boss({b:144,k:45,m:'har',n:26},[['drum','d:k.hk.hk.k.hk.hkh',.095],['bass','b:x..x..x.x..x..x.',.095],['string','r:0.1.2.3.2.1.3.2.',.045,{o:1}],['reed',[[0,3],[4,1],[4,4],[5,3],[4,1],[2,4],[null,8]],.05],['string','pad',.035,{h:.3}],['reed',[[7,2],[6,1],[4,1],[5,4]],.035,{o:1,h:.7}]]),
 b_blood:boss({b:120,k:49,m:'har',n:28,t:3},[['string','r:0...2...2...',.05,{o:1}],['bass','b:x...........',.1],['key','r:0.2.3.2.1.2.',.04,{o:1}],['drum','d:k...t...t...',.075],['string',[[4,2],[5,1],[4,2],[2,1],[3,2],[1,1],[2,3]],.045,{o:1}],['drum','d:k.h.s.h.s.h.',.06,{h:.5}],['reed',[[7,3],[6,3],[4,3],[5,3]],.035,{o:1,h:.7}]]),
 b_jiamu:boss({b:100,k:44,m:'min',n:18},[['pluck','r:0..1..2.3..2..1.',.06,{o:1}],['drum','d:k.....t.k...t.t.',.1],['bass','b:x.......x...x...',.09],['reed',[[4,3],[3,.5],[4,.5],[2,2],[1,2],[0,4],[null,4]],.042,{o:1}],['string','pad',.035,{h:.3}],['pluck','r:3.3.2.2.1.1.0.0.',.045,{o:1,h:.6}]]),
 b_rien:boss({b:112,k:48,m:'phr',n:20},[['string','r:0...0..1....0...',.05],['bass','b:x...x..x....x...',.1],['drum','d:k......kk.......',.1],['glass','r:3.......2.......',.05,{o:1}],['string',[[4,1],[1,1],[4,1],[0,5]],.045,{o:1}],['drum','d:h.h.h.h.h.h.h.h.',.05,{h:.45}],['reed',[[7,2],[5,2],[4,4]],.035,{o:1,h:.7}]]),
 b_couture:boss({b:132,k:51,m:'lyd',n:22},[['tickk','r:0.0.0.0.0.0.0.0.',.05],['key','r:0.3.2.1.3.2.0.1.',.045,{o:1}],['bass','b:x.....x.x.......',.09],['drum','d:k.h.s.h.k.h.s.hh',.075],['string',[[4,2],[6,2],[5,1],[4,1],[1,2]],.045,{o:1}],['glass','r:3.3.3.3.2.2.2.2.',.03,{o:1,h:.5}]]),
 b_hermann:boss({b:96,k:46,m:'har',n:16},[['organ','pad',.05],['machine_','r:0...0...0...0...',.07],['drum','d:k...s...k.k.s...',.1],['bass','b:x.x.x.x.x.x.x.x.',.075],['reed',[[0,1],[1,1],[2,1],[3,1],[4,2],[1,2],[null,8]],.045,{o:1}],['string',UP,.045,{o:1,h:.5}]]),
 b_origin:boss({b:110,k:57,m:'min',n:22,c:[0,3,2,0,4,3,5,0]},[['glass',BACK,.075,{o:1}],['bass','b:x..x..x.x..x..x.',.095],['drum','d:h..s..k.h..s..k.',.09],['string','pad',.04],['string',TH,.05,{o:1,h:.45}],['drum','d:k.k.k.k.k.k.k.k.',.06,{h:.7}]])
});
/* 이름이 다른 배경을 악보로 잇는다 */
const ALIAS={cover:'title',room:'home',station:'home',apple:'forest',harvest:'forest',outskirts:'forest',calw:'ruin',whale:'sea',food:'mall',ring:'spider',hq:'lab',oven:'end_bad',spool:'spider',booth:'home'};
const BOSS={kromer:'b_kromer',ahab:'b_ahab',erlking:'b_erlking',quixote:'b_blood',jiamu:'b_jiamu',rien:'b_rien',couture:'b_couture',hermann:'b_hermann',origin:'b_origin'};

/* ---------- 소리를 만드는 몸통. 화면 없는 검사(OfflineAudioContext)도 같은 것을 쓴다 ---------- */
const WAVE={key:[1,.5,.22,.14,.05,.03],reed:[1,.6,.7,.35,.3,.15,.1],string:[1,.7,.5,.4,.3,.22,.16,.12,.08],organ:[1,.9,.1,.6,0,.25,0,.3],glass:[1,0,.12,0,.35,0,0,.1],pad:[1,.45,.25,.12,.06]};
function build(c){const g=(v,to)=>{const n=c.createGain();n.gain.value=v;if(to)n.connect(to);return n};
 const comp=c.createDynamicsCompressor();comp.threshold.value=-15;comp.knee.value=12;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.2;
 const cap=c.createWaveShaper(),cv=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;cv[i]=Math.abs(x)<.7?x:Math.sign(x)*(.7+.27*Math.tanh((Math.abs(x)-.7)/.27))}cap.curve=cv;
 const out=g(.9,comp);comp.connect(cap);cap.connect(c.destination);
 const S={c,out,duck:g(1,out),n:0,w:{}};S.mus=g(1.4,S.duck);S.fx=g(2.2,out);S.amb=g(1.1,S.duck);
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

/* ---------- 악기 ---------- */
const INST={
 pad:(S,f,t,d,v,B)=>tone(S,{f,t,d:d*1.15,v:v*.8,w:'pad',a:d*.3,hold:.6,det:6,lp:Math.min(2600,f*7),bus:B,wet:.5}),
 string:(S,f,t,d,v,B)=>tone(S,{f,t,d:d*1.08,v:v*.8,w:'string',a:Math.min(.18,d*.35),hold:.7,det:8,lp:clip(f*7,900,4200),bus:B,wet:.45}),
 organ:(S,f,t,d,v,B)=>tone(S,{f,t,d:d*1.05,v:v*.8,w:'organ',a:.05,hold:.85,det:4,lp:2600,bus:B,wet:.5}),
 reed:(S,f,t,d,v,B)=>tone(S,{f:f*.985,to:f,glide:.06,t,d,v,w:'reed',a:.05,hold:.7,lp:clip(f*6,1200,3800),bus:B,wet:.4}),
 key:(S,f,t,d,v,B)=>{tone(S,{f,t,d:Math.max(1.1,d*1.5),v,w:'key',a:.005,lp:clip(f*9,1500,6000),lpTo:f*2.2,bus:B,wet:.4});hiss(S,{t,d:.02,v:v*.2,fq:3000,bus:B})},
 glass:(S,f,t,d,v,B)=>tone(S,{f,t,d:Math.max(1.6,d*2),v,w:'glass',a:.006,bus:B,wet:.7}),
 pluck:(S,f,t,d,v,B)=>tone(S,{f,t,d:.55,v:v*1.1,w:'string',a:.003,lp:clip(f*10,1800,7000),lpTo:f*1.5,bus:B,wet:.3}),
 bass:(S,f,t,d,v,B)=>{tone(S,{f,t,d:clip(d,.35,1.5),v,w:'key',a:.008,lp:900,lpTo:260,bus:B});tone(S,{f:f*2,t,d:.3,v:v*.45,w:'reed',a:.004,lp:1400,lpTo:400,bus:B})},
 metal:(S,f,t,d,v,B)=>{ding(S,f*2,v*.7,.9,METAL,{t,bus:B,wet:.5});hiss(S,{t,d:.05,v:v*.6,fq:3600,bus:B})},
 rope:(S,f,t,d,v,B)=>{for(let i=0;i<4;i++)tone(S,{f:310+i*46+R()*20,to:260+i*50,t:t+i*.05+R()*.02,d:.07,v:v*.5,w:'sawtooth',lp:1500,q:6,ft:'bandpass',bus:B,wet:.3})},
 tickk:(S,f,t,d,v,B)=>hiss(S,{t,d:.025,v:v*(R()*.4+.8),fq:5200,q:3,bus:B}),
 machine_:(S,f,t,d,v,B)=>{hiss(S,{t,d:.12,v,fq:900,to:300,q:1.5,bus:B,wet:.2});tone(S,{f:240,to:180,t,d:.1,v:v*.5,w:'square',lp:1200,bus:B})},
 drum:(S,k,t,d,v,B)=>({k(){tone(S,{f:150,to:46,glide:.09,t,d:.24,v:v*1.3,bus:B});hiss(S,{t,d:.03,v:v*.7,fq:1700,bus:B})},
  s(){hiss(S,{t,d:.16,v:v*.95,fq:2100,q:.6,bus:B,wet:.2});tone(S,{f:210,to:150,t,d:.09,v:v*.6,w:'triangle',bus:B})},
  h(){hiss(S,{t,d:.045,v:v*.42,fq:8200,ty:'highpass',bus:B})},
  t(){tone(S,{f:290,to:200,t,d:.16,v:v*.8,w:'triangle',bus:B,wet:.25});hiss(S,{t,d:.03,v:v*.35,fq:2600,bus:B})}}[k]||(()=>{}))()};

/* ---------- 악보 읽기 ---------- */
class Play{constructor(S,name,t){const s=this.s=SONG[name];this.S=S;this.name=name;this.g=S.c.createGain();this.g.gain.value=1;this.g.connect(S.mus);this.ag=S.c.createGain();this.ag.connect(S.amb);
  this.st=60/s.b/4;this.bt=(s.t||4)*4;this.t0=t;this.i=0;this.heat=0;this.lh=s.L.map(()=>0);this.live=[];this.nx={};
  /* 가락은 언제 무엇이 울릴지 미리 펴 둔다. 한 바퀴의 끝은 마디 수에 맞춘다 */
  this.tot=s.n*this.bt;this.ev=s.L.map(l=>{if(!Array.isArray(l[1]))return null;const m={},sum=l[1].reduce((n,x)=>n+x[1],0);let p=0;const full=this.tot/4;let k=0;while(p<full-.01){const[d,b]=l[1][k%l[1].length];if(d!==null)m[Math.round(p*4)]=[d,Math.min(b,full-p)];p+=b;k++}return m});
  for(const a of s.a||[])this.bed(a,t)}
 /* 화면이 멈췄다 돌아오면 밀린 음을 쏟지 않고 지금부터 이어 간다 */
 run(to){const S=this.S,s=this.s;let t=this.t0+this.i*this.st;if(t<S.c.currentTime-.3){this.t0=S.c.currentTime+.05-this.i*this.st;t=S.c.currentTime+.05}
  while(t<to){this.step(this.i,t);this.i++;t=this.t0+this.i*this.st}for(const k in this.nx)while(this.nx[k]<to)this.nx[k]=SHOT[k](S,Math.max(this.nx[k],S.c.currentTime),this.ag)}
 step(i,t){const s=this.s,k=i%this.tot,bar=Math.floor(k/this.bt),p=k%this.bt,loop=Math.floor(i/this.tot),ch=s.c[bar%s.c.length],rise=k<this.bt/2&&!loop?.4+.6*k/(this.bt/2):1,hum=()=>(1+(R()-.5)*.12)*rise,late=()=>t+R()*.012;
  s.L.forEach((l,n)=>{const[ins,job,v,o={}]=l;const want=o.h?this.heat>=o.h?1:0:1;if(p==0)this.lh[n]=want;if(!this.lh[n])return;const oc=12*(o.o||0),f=INST[ins];
   if(Array.isArray(job)){const e=this.ev[n][k];if(e&&!(loop%2&&e[1]<1&&R()<.35))f(this.S,mid(s.k+oc+deg(s.m,e[0])),late(),e[1]*4*this.st*.96,v*hum(),this.g);return}
   if(job=='pad'){if(p==0){const inv=loop%2?[0,4,9]:[0,2,4];for(const d of inv)f(this.S,mid(s.k+oc+deg(s.m,ch+d)),t,this.bt*this.st,v*.62*rise,this.g)}return}
   const x=job.slice(2)[p%(job.length-2)];if(!x||x=='.')return;if(o.p&&R()>o.p)return;
   if(ins=='drum'){f(this.S,x,t,0,v*hum()*(p==0?1.12:1),this.g);return}
   if(job[0]=='b')f(this.S,mid(s.k-12+deg(s.m,ch)+(s.k-12<38?12:0)),t,this.st*4,v*hum(),this.g);
   else f(this.S,mid(s.k+oc+deg(s.m,ch+[0,2,4,7][+x])+(loop%3==2&&R()<.12?12:0)),late(),this.st*3,v*hum(),this.g)})}
 bed(a,t){const B=BED[a];if(B)for(const o of B){const c=this.S.c,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();s.buffer=this.S.noise;s.loop=true;f.type=o[0];f.frequency.value=o[1];f.Q.value=o[2];g.gain.value=o[3];l.frequency.value=o[4];lg.gain.value=o[3]*o[5];l.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(this.ag);s.start(t,R());l.start(t);this.live.push(s,l);this.S.n++;s.onended=()=>{this.S.n--;for(const n of[s,f,g,l,lg])try{n.disconnect()}catch(e){}}}
  if(SHOT[a])this.nx[a]=t+.4+R()}
 fade(to,d){const t=this.S.c.currentTime;for(const g of[this.g,this.ag]){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(.0001,g.gain.value),t);g.gain.linearRampToValueAtTime(to,t+d)}}
 stop(d){this.fade(0,d);const t=this.S.c.currentTime+d+.05;for(const s of this.live)try{s.stop(t)}catch(e){}this.live=[];setTimeout(()=>{try{this.g.disconnect();this.ag.disconnect()}catch(e){}},(d+3)*1000)}}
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
   if(this.ctx.state!='running'&&!document.hidden)this.ctx.resume().then(()=>this.pump()).catch(()=>{});if(this.want&&!this.now)this.start(this.want)}catch(e){this.ctx=null;this.S=null}},
 gains(){const S=this.S;if(!S)return;const t=S.c.currentTime;for(const[k,n]of[['m',S.mus],['f',S.fx],['a',S.amb]])n.gain.setTargetAtTime((this.lv[k]**1.5)*(k=='m'?1.9:k=='f'?2.6:1.5),t,.03)},
 vol(k,v){this.lv[k]=clip(+v||0,0,1);this.gains()},
 set(on){this.on=on;if(on){this.init();return}if(this.now){this.now.stop(.2);this.now=null}if(this.ctx)setTimeout(()=>{if(!this.on&&this.ctx)this.ctx.suspend().catch(()=>{})},350)},
 pick(n){return SONG[n]?n:SONG[ALIAS[n]]?ALIAS[n]:'home'},
 /* 장면 이름을 받아 음악을 바꾼다. 소리가 아직 켜지지 않았으면(첫 손짓 전) 기억해 두었다가 켜질 때 시작한다 */
 scene(n){n=this.pick(n);if(this.want==n)return;this.want=n;this.h=0;if(this.S&&this.on)this.start(n)},
 start(n){const t=this.S.c.currentTime,old=this.now;if(old)old.stop(n=='grief'?.5:1.4);this.now=new Play(this.S,n,t+(n=='grief'?1.6:.12));this.now.heat=this.h;for(const g of[this.now.g,this.now.ag]){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+1.4)}this.pump()},
 heat(v){this.h=clip(v,0,1);if(this.now)this.now.heat=this.h},
 pump(){if(!this.on||!this.now||!this.ctx||this.ctx.state!='running')return;this.now.run(this.ctx.currentTime+.7)},
 duck(v,d=.7){const g=this.S.duck.gain,t=this.S.c.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,.02);g.setTargetAtTime(1,t+d,.25)},
 fx(k,o={}){const S=this.S,f=FX[k];if(!S||!this.on||!f||S.c.state=='suspended')return;const t=S.c.currentTime,g=GAP[k]||.05;if(t-(this.last[k]??-9)<g)return;if(this.busy(t)>=24&&LIGHT[k])return;this.last[k]=t;this.used.push(t);const q=1/Math.sqrt(Math.max(1,this.spd||1));try{f(S,o,q);if(DUCK[k])this.duck(DUCK[k],k=='talk'||k=='win'||k=='lose'?2:.5)}catch(e){}},
 used:[],busy(t){this.used=this.used.filter(x=>t-x<.25);return this.used.length*3},
 story(x){if(!x||NOT.test(x))return;for(const[r,k]of WORDS)if(r.test(x)){this.fx(k);return}}};
if(typeof document!='undefined'&&document.addEventListener){document.addEventListener('visibilitychange',()=>{const c=X.ctx;if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else if(X.on)c.resume().then(()=>X.pump()).catch(()=>{})});
 /* 사파리는 돌아온 뒤 손짓이 한 번 있어야 다시 켜 준다 */
 for(const e of['pointerdown','keydown'])document.addEventListener(e,()=>{if(X.on&&X.ctx&&X.ctx.state!='running')X.init()},{passive:true,capture:true})}
return X})();
