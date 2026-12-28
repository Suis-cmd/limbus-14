/* 강적의 음악. 인물의 배경과 싸우는 방식에 맞춰 새로 지었다. 읽는 법은 js/score.js 머리글에 있다 */
Object.assign(Score.SONG,{
/* 불타는 성가: 파이프오르간과 합창이 앞서고 망치 같은 북이 따라온다 */
b_faith:{b:146,F:'IAABCA',lp:1,S:{I:'Cm Cm Db Cm',A:'Cm Ab Fm G7 Cm Ab Db G7',B:'Ab Bb Eb Cm Fm Db G7sus4 G7',C:'Cm Db Cm Db Fm Cm Ab G7'},L:[
 ['pipe','m',{A:'c5/6 d#5/2 g5/8 | g#5/6 g5/2 d#5/8 | f5/6 g#5/2 c6/4 g#5 | g5/8 b4 | c5/6 d#5/2 g5/8 | c6/6 a#5/2 g#5/8 | f5/4 c#5 g#5 f5 | d5/8 b4',C:'g5/4 d#5 c5 g5 | f5/12 c#5/4 | g5/4 d#5 c5 g5 | g#5/12 f5/4 | c6/4 g#5 f5 c6 | g5/12 d#5/4 | c5/4 d#5 g#5 c6 | b5/8 g5'},{v:-2}],
 ['pipe','p',{I:'x',B:'x'},{v:2,c:58}],['choir','m',{B:'c5/8 d#5 | d5/12 f5/4 | g5/8 d#5 | c5/16 | g#4/8 c5 | f5/12 c#5/4 | d5/8 c5 | b4/16'},{v:1}],
 ['mute','c',{IA:'x.xxx.x.x.xxx.x.',C:'xx.xx.xx.xx.x.x.'},{v:4,c:43,p:-.35}],['gtr','c',{B:'x-------x---x---'},{v:1,c:45,p:.35}],['dbass','b',{'*':'r.rr..r.r.rr..r.'},{v:0}],
 ['stac','a',{A:'0.2.4.2.5.4.2.4.',C:'4.4.2.2.5.5.4.4.'},{v:3,c:64}],
 ['dr','d',{I:'q:x.......x.......;a:....x.......x...',A:'k:x..x..x.x..x..x.;s:....x.......x..o;a:....o.......o...;h:x.x.x.x.x.x.x.x.',B:'k:x.....x.x.....x.;s:....x.......x...;r:x...x...x...x...',C:'k:x.xx..x.x.xx..x.;s:....x.......x..x;o:x...x...x...x...'},{v:0}],
 ['bell','a',{'*':'0...............'},{v:2,c:60}],['strs','p',{ABC:'x'},{v:2,h:.35}],['mchor','p',{AC:'x'},{v:3,c:54,h:.6}]]},
/* 겨울 꽃: 피아노와 현이 급하게 쏟아지다 문득 멎는 싸움 */
b_flower:{b:138,F:'IABACB',lp:1,S:{I:'F#m9 F#m9 DM7 E',A:'F#m9 DM7 A E/G# F#m9 Bm9 C#7sus4 C#7',B:'D E C#m F#m Bm7 E A C#7',C:'DM7 E F#m F#m DM7 E C#7sus4 C#7'},L:[
 ['grand','a',{IA:'0.2.4.5.4.2.4.2.',B:'0.2.4.2.5.4.7.4.',C:'0...4...5...4...'},{v:3,c:62}],
 ['grand','m',{A:'c#5/3 f#5/3 g#5/2 a5/8 | f#5/3 e5/3 c#5/2 a4/8 | b4/3 c#5/3 e5/2 a5/8 | g#5/12 e5/4 | c#5/3 f#5/3 g#5/2 a5/4 c#6 | b5/6 a5/2 f#5/8 | g#5/4 f#5 c#5/8 | f5/12 r/4'},{v:0}],
 ['strs','m',{B:'f#5/6 a5/2 d6/8 | b5/6 g#5/2 e5/8 | g#5/4 e5 c#5 g#5 | a5/12 f#5/4 | d5/6 f#5/2 b5/8 | g#5/6 b5/2 e6/8 | c#6/8 a5 | g#5/8 f5'},{v:1}],
 ['vln','m',{C:'a5/8 f#5 | g#5/12 b5/4 | c#6/8 a5 | f#5/16 | d5/8 a5 | b5/12 g#5/4 | f#5/8 g#5 | f5/16'},{v:1,w:.5}],
 ['dbass','b',{AB:'r..r..r.r..r..5.',C:'r---------------'},{v:0}],['stac','c',{AB:'x..x..x...x.x...'},{v:1,c:61}],
 ['dr','d',{I:'h:x...x...x...x...',A:'k:x..x..x...x.....;s:....x.......x...;h:x.x.x.x.x.x.x.x.',B:'k:x..x..x.x..x..x.;s:....x.......x...;r:x.x.x.x.x.x.x.x.',C:'q:x...............;j:x.x.x.x.x.x.x.x.'},{v:-1}],
 ['gtr','c',{AB:'x-----------x---'},{v:0,c:45,h:.45}],['choir','p',{BC:'x'},{v:1,h:.6}]]},
/* 작살과 파도: 뱃사람의 발 구름을 무겁게 */
b_sea:{b:126,t:3,F:'IAABCAB',lp:1,S:{I:'Dm Dm Bb A7',A:'Dm C Bb A7 Dm F Gm A7',B:'Bb F C Dm Gm Dm Eb A7',C:'Gm Gm Dm Dm Bb Bb A7 A7'},L:[
 ['horn','m',{A:'d5/6 f5/2 a5/4 | g5/6 e5/2 c5/4 | f5/4 d5 a#4 | c#5/8 a4/4 | d5/6 f5/2 a5/4 | c6/6 a5/2 f5/4 | a#5/4 g5 d5 | e5/8 r/4'},{v:0}],
 ['brass','m',{B:'d5/4 f5 a#5 | a5/8 f5/4 | g5/4 e5 c5 | d5/12 | a#4/4 d5 g5 | f5/8 d5/4 | d#5/4 g5 a#5 | a5/8 e5/4'},{v:0}],
 ['mchor','m',{C:'g4/8 a#4/4 | d5/12 | f4/8 a4/4 | d5/12 | d4/8 f4/4 | a#4/12 | c#4/8 e4/4 | a4/12'},{v:3}],
 ['acc','c',{'*':'x...x...x.x.'},{v:1,c:61}],['stac','a',{IA:'0.2.4.2.4.2.',B:'0.2.4.5.4.2.',C:'0.0.2.0.4.0.'},{v:3,c:62}],
 ['dbass','b',{'*':'r..r..r.r.5.'},{v:0}],['mute','c',{IAC:'x.xx.xx.x.x.'},{v:4,c:42,p:-.35}],['gtr','c',{B:'x-------x---'},{v:0,c:45,p:.35}],
 ['dr','d',{I:'q:x.......x...;m:....x.......',A:'k:x.....x.x...;s:....x.......;m:........x...;h:x.x.x.x.x.x.',B:'k:x..x..x.x.x.;s:....x.....x.;r:x.x.x.x.x.x.',C:'q:x...x...x.x.;t:....x.x...x.;m:x...........'},{v:0}],
 ['strs','p',{ABC:'x'},{v:2,h:.35}],['bell','a',{'*':'0...........'},{v:0,c:57,h:.6}]]},
/* 폭풍 속의 저택: 하프시코드가 미친 듯이 돌고 현이 울부짖는다 */
b_storm:{b:160,t:3,F:'IAABBCA',lp:1,S:{I:'Gm Gm Eb D7',A:'Gm D7/F# Gm Cm Gm/D Am7b5 D7 Gm',B:'Eb Bb Cm Gm Eb F Bb D7',C:'Cm Cm Gm Gm Ab Ab D7 D7'},a:['wind'],L:[
 ['hpsi','a',{IA:'0.2.4.5.4.2.',B:'0.4.2.5.4.7.',C:'0.2.0.4.0.5.'},{v:3,c:62}],
 ['vln','m',{A:'d5/6 a#4/2 g4/4 | a4/6 c5/2 f#5/4 | g5/8 d5/4 | d#5/6 d5/2 c5/4 | a#4/6 c5/2 d5/4 | d#5/4 c5 a4 | f#4/6 a4/2 c5/4 | a#4/8 r/4',C:'g5/4 d#5 c5 | g5/12 | a#5/4 g5 d5 | a#5/12 | c6/4 g#5 d#5 | c6/8 g#5/4 | a5/4 f#5 d5 | c5/8 a4/4'},{v:1}],
 ['strs','m',{B:'g5/8 a#5/4 | f5/12 | d#5/8 g5/4 | d5/12 | d#5/4 g5 a#5 | c6/8 a5/4 | a#5/8 f5/4 | a5/8 f#5/4'},{v:2}],
 ['dbass','b',{'*':'r.r.5.r.r.a.'},{v:0}],['mute','c',{IA:'x.xx.xx.xx.x',C:'xxx.xx.xx.x.'},{v:4,c:44,p:-.35}],['gtr','c',{B:'x-----x-----'},{v:1,c:46,p:.35}],
 ['dr','d',{I:'k:x.....x.....;h:x.x.x.x.x.x.',A:'k:x..x..x.....;s:....x...x...;h:x.x.x.x.x.x.',B:'k:x.....x.x...;s:....x.....x.;r:x.x.x.x.x.x.',C:'k:x.xx..x.xx..;s:....x...x...;o:x...x...x...'},{v:0}],
 ['timp','b',{AC:'r...........'},{v:-1,h:.3}],['choir','p',{BC:'x'},{v:2,h:.45}]]},
/* 핏빛 무도회: 한없이 우아한 왈츠가 점점 빨라 보이는 싸움 */
b_blood:{b:168,t:3,F:'IAABCAB',lp:1,S:{I:'Am Am E7 E7',A:'Am Am Dm Dm E7 E7 Am E7',B:'F C Dm Am Bb F Bm7b5 E7',C:'A E7 E7 A A D Bm E7'},a:['crowd'],L:[
 ['acc','c',{'*':'....x...x...'},{v:3,c:62}],['upr','b',{ABC:'r.......5...',I:'r...........'},{v:3}],
 ['vln','m',{A:'e5/6 d#5/2 e5/4 | a5/8 e5/4 | f5/6 e5/2 d5/4 | a5/12 | g#5/6 f5/2 e5/4 | d5/4 b4 g#4 | a4/4 c5 e5 | g#5/8 r/4'},{v:1}],
 ['acc','m',{B:'a5/6 g5/2 f5/4 | e5/8 g5/4 | f5/6 e5/2 d5/4 | c5/8 e5/4 | d5/4 f5 a#5 | a5/8 f5/4 | d5/4 f5 a5 | g#5/8 b4/4'},{v:0}],
 ['strs','m',{C:'c#5/4 e5 a5 | g#5/12 | b5/4 g#5 e5 | c#5/12 | e5/4 a5 c#6 | d6/8 f#5/4 | b5/4 f#5 d5 | e5/12'},{v:1}],
 ['pizz','a',{A:'0.2.4.2.4.2.',B:'0.4.2.4.5.4.'},{v:3,c:64}],['mbox','a',{C:'5.4.2.4.5.7.'},{v:0,c:70}],
 ['dr','d',{I:'j:....x...x...',AB:'k:x...........;sb:....x...x...;j:....o...o...;w:..........o.',C:'k:x...........;j:....x...x...;r:x...x...x...'},{v:-1}],
 ['mute','c',{AB:'x..x..x.x.x.'},{v:4,c:45,h:.35}],['dr','d',{ABC:'k:x.....x.....;s:....x...x...'},{v:-1,h:.35,f:0}],['choir','p',{BC:'x'},{v:2,h:.55}]]},
/* 달빛 아래의 칼: 고쟁, 얼후, 큰북. 장단이 세 박과 네 박 사이에서 흔들린다 */
b_moon:{b:144,F:'IAABCA',lp:1,S:{I:'D5 D5 D5 D5',A:'Dm Dm C C Bb C Am Dm',B:'Bb C Dm Dm Gm Am Bb A7',C:'Gm Gm Dm Dm Eb Eb A7 A7'},L:[
 ['zheng','a',{IA:'0..2..4.5..4..2.',B:'0.2.4.5.7.5.4.2.',C:'0.0.4.0.0.5.0.4.'},{v:3,c:62}],
 ['erhu','m',{A:'~a5/6 g5/2 f5/4 d5 | ~f5/6 g5/2 a5/8 | ~g5/6 e5/2 c5/4 e5 | ~g5/12 r/4 | ~a#5/6 a5/2 f5/4 d5 | ~e5/6 g5/2 c6/8 | a5/4 e5/2 c5 a4/4 c5 | ~d5/12 r/4',C:'~a#5/8 g5/4 d5 | ~g5/16 | ~a5/8 f5/4 d5 | ~f5/16 | ~g5/8 a#5/4 g5 | ~d#5/16 | ~e5/4 g5 a5 c#6 | ~a5/12 r/4'},{v:1}],
 ['strs','m',{B:'d5/4 f5 a#5 d6 | c6/12 g5/4 | a5/8 f5/4 d5 | a5/16 | a#5/4 g5 d5 a#5 | a5/12 e5/4 | d5/8 f5 | e5/8 c#5'},{v:1}],
 ['pipa','c',{A:'x.xx..x.xx..x.x.',C:'xxx.xxx.xx.xx.x.'},{v:1,c:66,p:.35}],['dbass','b',{'*':'r..r..r.r..r..o.'},{v:0}],
 ['dr','d',{I:'q:x..x..x.x..x.xx.;b:....x.......x...',A:'q:x..x..x...x.....;k:x..x..x.x.....x.;s:....x.......x...;b:x.x.x.x.x.x.x.x.',B:'q:x.......x.x.....;k:x..x..x.x..x..x.;s:....x.......x...;r:x...x...x...x...',C:'q:x.xx..x.x.xx..x.;w:....x.......x...;c:x...............'},{v:0}],
 ['mute','c',{AC:'x..x..x.x..x..x.'},{v:3,c:42,h:.35,p:-.35}],['brass','p',{BC:'x'},{v:3,c:56,h:.5}],['shaku','m',{B:'d6/16 | r | ~a5/16 | r | ~d6/16 | r | ~a#5/8 a5 | r/16'},{v:-3,h:.6}]]},
/* 큰 주먹: 관악기가 거들먹거리는 무거운 스윙 */
b_fist:{b:122,sw:.55,F:'IAABCA',lp:1,S:{I:'Em Em Em Em',A:'Em Em Em C,B7 Em Em Am B7',B:'Am Em C B7 Am Em F#m7b5 B7',C:'G D C B7 G D C B7'},L:[
 ['mute','c',{IA:'x..xx.x.x..xx.x.'},{v:4,c:43,p:-.35}],['gtr','c',{BC:'x-----x---x-x---'},{v:1,c:45,p:.35}],['sbass','b',{'*':'r..rr.o.r..r5.o.'},{v:2}],
 ['brass','m',{A:'e5/2 r e5 g5 r/2 a5 g5 e5 | b4/4 d5/2 e5 r/8 | e5/2 r e5 g5 r/2 a5 a#5 b5 | g5/4 e5 d#5 b4 | e5/2 r e5 g5 r/2 a5 g5 e5 | b5/4 a5/2 g5 e5/8 | c6/2 b5 a5 e5 c5/4 a5 | b5/2 a5 f#5 d#5 b4/8'},{v:0}],
 ['sax','m',{B:'a5/3 r/1 g5/2 e5 c5/4 a4 | b4/2 d5 e5 g5 b5/8 | c6/3 r/1 b5/2 g5 e5/4 c5 | d#5/2 f#5 a5 b5 a5/8 | a5/3 r/1 c6/2 b5 a5/4 e5 | g5/2 a5 b5 g5 e5/8 | a5/4 f#5/2 e5 c5/4 a4 | b4/8 d#5'},{v:1}],
 ['choir','m',{C:'b4/8 d5 | f#5/12 d5/4 | e5/8 g5 | f#5/16 | g5/8 b5 | a5/12 f#5/4 | g5/8 e5 | d#5/16'},{v:2}],
 ['brass','c',{BC:'....x.......x.x.'},{v:1,c:58,p:-.2}],['org','p',{C:'x'},{v:0,c:62}],
 ['dr','d',{I:'k:x..x....x..x....;p:....x.......x...',A:'k:x..x..x...xx....;s:....x.......x...;p:....x.......x...;h:x.xxx.xxx.xxx.xx',B:'k:x..x....x.x..x..;s:....x..o....x..o;r:x.x.x.x.x.x.x.x.',C:'k:x..x..x.x..x....;s:....x.......x..x;o:x...x...x...x...'},{v:0}],
 ['timp','b',{AC:'r.......5.......'},{v:0,h:.35}],['lead','a',{AC:'0.2.4.5.4.2.4.2.'},{v:-2,c:68,h:.55}]]},
/* 실타래와 이빨: 샤미센이 빠른 북 위를 기어 다닌다 */
b_thread:{b:172,F:'IAABAC',lp:1,S:{I:'E5 E5 F E5',A:'Em Em F F Em Em Dm B7',B:'C D Em Em C D F B7',C:'Am Em F Em Am Em F B7'},L:[
 ['shami','m',{IA:'e5/3 e5/3 f5/2 e5/4 b4 | a4/2 b4 e5 b4 e5/4 r | f5/3 f5/3 e5/2 c5/4 a4 | c5/2 e5 f5 c5 a4/4 r | e5/3 e5/3 g5/2 f5/4 e5 | b4/2 e5 g5 b5 g5/4 e5 | f5/4 d5 a4 d5 | d#5/2 f#5 b5 a5 f#5/4 d#5'},{v:1}],
 ['reese','b',{'*':'r-----r-..r-r-..'},{v:-1}],['koto','a',{B:'0.2.4.5.4.2.5.4.',C:'4.2.0.2.4.5.7.5.'},{v:3,c:66}],
 ['shaku','m',{C:'~e5/8 c5 | ~b4/16 | ~c5/8 f5 | ~e5/16 | ~a5/8 e5 | ~g5/12 e5/4 | ~f5/8 a5 | ~f#5/16'},{v:1,w:.5}],
 ['strs','m',{B:'g5/8 e5 | f#5/12 a5/4 | b5/8 g5 | e5/16 | c6/8 g5 | a5/12 f#5/4 | a5/8 f5 | d#5/16'},{v:1}],
 ['stac','c',{A:'x..x..x...x..x..',B:'x.x.x.xx.x.x.xx.'},{v:1,c:60}],
 ['dr','d',{I:'i:x..x..x.x..x..x.;w:....x.......x...',A:'k:x.........x.....;se:....x.......x...;g:.......o.o.....o;h:x.x.x.x.x.x.x.x.;w:..x...x...x...x.',B:'k:x..x......x.....;se:....x.......x..o;r:x...x...x...x...',C:'q:x.........x.....;se:....x.......x...;i:x..x..x.x..x..x.'},{v:0}],
 ['mute','c',{AC:'x.x.xx.xx.x.xx.x'},{v:4,c:44,h:.35,p:-.35}],['mchor','p',{BC:'x'},{v:3,c:55,h:.55}]]},
/* 진열장 뒤의 가위: 매끈한 전자음과 비틀린 아코디언 */
b_stitch:{b:130,F:'IAABCA',lp:1,S:{I:'Fm Fm Db C7',A:'Fm Fm Db Eb Fm Bbm C7 C7',B:'Db Eb Ab Fm Bbm Fm Gm7b5 C7',C:'Bbm Fm C7 Fm Bbm Fm Db C7'},L:[
 ['dbass','b',{'*':'r.o.r.o.r.o.r5o.'},{v:1}],['acc','m',{A:'c5/2 f5 g#5 f5 g5/4 e5 | f5/6 c5/2 g#4/8 | c#5/2 f5 g#5 f5 c6/4 g#5 | a#5/6 g5/2 d#5/8 | c5/2 f5 g#5 f5 g5/4 g#5 | a#5/6 c#6/2 f5/8 | e5/4 g5 a#5 g5 | c6/8 r'},{v:0}],
 ['lead','m',{B:'g#5/6 f5/2 c#5/8 | g5/6 a#5/2 d#6/8 | c6/4 g#5 d#5 c6 | g#5/12 f5/4 | a#5/6 c#6/2 f5/8 | c6/6 g#5/2 f5/8 | a#5/4 g5 c#5 f5 | e5/16'},{v:-2}],
 ['strs','m',{C:'c#5/4 f5 a#5 c#6 | c6/12 g#5/4 | a#5/4 g5 e5 c5 | f5/16 | c#6/8 a#5/4 f5 | g#5/12 c5/4 | f5/8 g#5 | g5/16'},{v:1}],
 ['hpsi','a',{A:'0.2.4.2.5.2.4.2.',C:'5.4.2.4.5.4.2.0.'},{v:2,c:63}],['pad','p',{'*':'x'},{v:2}],
 ['dr','d',{I:'k:x...x...x...x...;l:..x...x...x...x.',A:'k:x...x...x...x...;p:....x.......x...;o:..x...x...x...x.;e:x.xxx.xxx.xxx.xx;l:.....x.......x..',B:'k:x...x...x...x..x;s:....x.......x...;o:..x...x...x...x.;j:x.x.x.x.x.x.x.x.',C:'k:x...x...x...x...;p:....x.......x...;r:x.x.x.x.x.x.x.x.'},{v:0}],
 ['mute','c',{AC:'x.xx.xx.x.xx.xx.'},{v:4,c:45,h:.35}],['choir','p',{BC:'x'},{v:2,h:.55}]]},
/* 멎은 시계: 초침, 쇠문, 규칙적으로 조여 오는 박 */
b_clock:{b:120,F:'IABACA',lp:1,S:{I:'Bm Bm Bm Bm',A:'Bm Bm G G Em Em F#7 F#7',B:'G A Bm F#m G A F# F#7',C:'Em Bm C G Em Bm C#m7b5 F#7'},a:['clock'],L:[
 ['cel','a',{'*':'0...2...4...2...'},{v:2,c:71}],['mar','a',{A:'0.2.4.2.0.2.5.2.',BC:'0.4.2.4.5.4.2.4.'},{v:3,c:62}],
 ['sq','m',{A:'r/16 | f#5/4 d5 b4/8 | r/16 | g5/4 f#5 d5/8 | r/16 | b5/4 g5 e5/8 | a#5/4 f#5 c#5 a#4 | e5/16'},{v:-4}],
 ['brass','m',{B:'d5/8 g5 | e5/12 c#5/4 | f#5/8 d5 | c#5/16 | d5/8 b5 | a5/12 e5/4 | c#5/4 f#5 a#5 c#6 | a#5/16',A:''},{v:0}],
 ['strs','m',{C:'g5/8 b5 | f#5/12 d5/4 | e5/8 c5 | d5/16 | b5/8 g5 | f#5/12 b5/4 | b5/8 g5 | e5/8 a#4'},{v:1}],
 ['reese','b',{'*':'r-..r-..r-..r-r-'},{v:-1}],['mute','c',{AB:'x...x...x...x.x.',C:'x.x.x.x.x.x.xxx.'},{v:4,c:42}],
 ['dr','d',{I:'w:x...x...x...x...;l:..x...x...x...x.',A:'k:x...x...x...x...;m:....x.......x...;w:x.......x.......;h:..x...x...x...x.',B:'k:x...x.x.x...x.x.;s:....x.......x...;a:x...............;h:x.x.x.x.x.x.x.x.',C:'k:x.x.x...x.x.x...;s:....x.......x..x;m:..x...x...x...x.'},{v:0}],
 ['stac','a',{ABC:'0.2.0.4.0.5.0.4.'},{v:3,c:66,h:.35}],['mchor','p',{ABC:'x'},{v:3,c:55,h:.6}]]},
/* 검은 장갑: 비 오는 밤의 피아노가 갑자기 달려든다 */
b_noir:{b:184,sw:.5,F:'IAABCA',lp:1,S:{I:'Cm9 Cm9 AbM7 G7b9',A:'Cm9 Cm9 Fm9 Fm9 Dm7b5 G7b9 Cm9 G7b9',B:'AbM7 Bb7 EbM7 Cm7 Fm7 Dm7b5 G7sus4 G7b9',C:'Fm9 Bb9 EbM7 AbM7 Dm7b5 G7b9 Cm9 G7b9'},L:[
 ['grand','c',{IA:'x..x....x.....x.',B:'x-----x---x-....',C:'x..x..x...x..x..'},{v:2,c:58}],['upr','b',{'*':'r...3...5...a...'},{v:3}],
 ['grand','m',{A:'g5/2 d#5 c5 d#5 g5/8 | d5/2 d#5 g5 a#5 c6/8 | g#5/2 g5 f5 c5 d#5/8 | f5/2 g5 g#5 c6 d#6/8 | d6/2 c6 g#5 f5 d5/8 | b4/2 d5 f5 g#5 g5/8 | d#5/4 d5/2 c5 g4/8 | f5/4 d5/2 b4 g4/8'},{v:1}],
 ['mtpt','m',{B:'c6/6 g5/2 d#5/8 | d5/6 f5/2 g#5/8 | g5/12 d5/4 | d#5/16 | c5/6 d#5/2 g#5/8 | f5/6 d5/2 c5/8 | c6/8 d5 | g#5/8 f5'},{v:0}],
 ['strs','m',{C:'g5/8 g#5 | f5/12 d5/4 | g5/8 a#5 | c6/16 | f5/8 g#5 | b5/12 g#5/4 | g5/8 d#5 | d5/16'},{v:1}],
 ['dr','d',{I:'r:x...x.x.x...x.x.',A:'r:x...x.x.x...x.x.;h:....x.......x...;k:x.....x...x.....;s:......o..o..x..o',B:'r:x.x.x.x.x.x.x.x.;s:....x.......x...;k:x..x..x...x.....',C:'r:x...x.x.x...x.x.;s:....x..o....x.oo;k:x.....x.x.....x.;c:x...............'},{v:0}],
 ['gtr','c',{ABC:'x-------x-------'},{v:0,c:45,h:.4}],['stac','a',{AC:'0.2.4.5.4.2.4.2.'},{v:3,c:65,h:.4}],['choir','p',{BC:'x'},{v:1,h:.65}]]},
/* 가마와 장부: 오르간의 돌림노래가 기계처럼 맞물린다 */
b_kiln:{b:134,F:'IAABCB',lp:1,S:{I:'Dm Gm A7 Dm',A:'Dm Gm C F Bb Em7b5 A7 Dm',B:'Bb C Am Dm Gm C F A7',C:'Dm Db Dm Db Gm Eb A7 A7'},L:[
 ['pipe','m',{IA:'d5/2 e5 f5 d5 a5/4 f5 | a#5/2 a5 g5 f5 d5/8 | g5/2 f5 e5 c5 g5/4 e5 | a5/2 g5 f5 e5 c5/8 | f5/2 g5 a#5 f5 d5/4 a#4 | g5/2 f5 e5 d5 a#4/8 | c#5/2 e5 g5 a5 g5/4 e5 | f5/4 e5 d5/8'},{v:-2,p:-.25}],
 ['hpsi','a',{'*':'5.4.2.4.0.2.4.2.'},{v:3,c:64,p:.25}],['cello','a',{A:'0...2...4...2...'},{v:4,c:52}],
 ['brass','m',{B:'d5/8 f5 | e5/12 g5/4 | a5/8 e5 | f5/16 | g5/8 a#5 | g5/12 e5/4 | a5/8 c6 | c#6/8 a5'},{v:0}],
 ['ther','m',{C:'a5/16 | g#5 | f5 | c#5 | a#5 | g5 | e5/8 g5 | c#5/16'},{v:0,w:.6}],
 ['dbass','b',{'*':'r.r.r.r.r.r.r.a.'},{v:0}],['mute','c',{ABC:'x.xx.xx.x.xx.xx.'},{v:4,c:42,p:-.3}],
 ['dr','d',{I:'k:x...x...x...x...;w:..x...x...x...x.',A:'k:x..x..x.x..x..x.;s:....x.......x...;w:..x...x...x...x.;h:x.x.x.x.x.x.x.x.',B:'k:x.....x.x.....x.;s:....x.......x...;r:x.x.x.x.x.x.x.x.',C:'q:x.....x.....x...;s:....x.......x...;a:x...............'},{v:0}],
 ['choir','p',{BC:'x'},{v:2,h:.4}],['bell','a',{AB:'0.......4.......'},{v:0,c:62,h:.6}]]},
/* 열네 번째: 이 게임의 가락이 나를 향해 달려온다 */
b_self:{b:148,F:'IAABACB',lp:1,S:{I:'Am Am F E7',A:'Am G,F Dm,C F,E Am G,F Dm,E7 Am',B:'F G Em Am F G E7sus4 E7',C:'Dm Am E7 Am Dm Am Bb E7'},L:[
 ['strs','m',{A:'a4/6 d5/2 c5/4 e5 | d5/6 b4/2 c5/8 | a4/6 d5/2 e5/4 g5 | f5/4 e5 b4/8 | a5/6 d6/2 c6/4 e5 | d5/6 b4/2 c5/8 | f5/4 e5/2 d5 b4/4 g#4 | a4/12 r/4'},{v:1}],
 ['lead','m',{B:'a5/6 c6/2 f5/8 | b5/6 a5/2 g5/8 | g5/3 b5/3 e5/2 b4/8 | c5/3 e5/3 a5/2 c6/8 | a5/6 c6/2 f5/8 | b5/6 g5/2 d5/8 | a5/8 e5 | g#5/16'},{v:-2}],
 ['piano','m',{C:'d5/2 f5 a5 f5 d6/8 | c6/2 a5 e5 c5 a5/8 | b5/2 g#5 e5 d5 b4/8 | c5/2 e5 a5 e5 c6/8 | d6/2 a5 f5 d5 f5/8 | e5/2 c5 a4 c5 e5/8 | f5/4 d5 a#4 f5 | e5/8 g#5'},{v:3}],
 ['piano','a',{IA:'0.2.4.5.4.2.4.2.',B:'0.2.4.2.5.4.7.4.'},{v:3,c:60}],['dbass','b',{'*':'r.rr..r.r.rr..r.'},{v:0}],
 ['mute','c',{IA:'x.xx..x.x.xx..x.',C:'x..x..x.x..x..x.'},{v:4,c:45,p:-.35}],['gtr','c',{B:'x-----x---x-x---'},{v:1,c:45,p:.35}],
 ['dr','d',{I:'k:x...x...x...x...;l:x.x.x.x.x.x.x.x.',A:'k:x..x..x.x..x..x.;s:....x.......x...;h:x.x.x.x.x.x.x.x.',B:'k:x.....x.x.x...x.;s:....x.......x...;r:x.x.x.x.x.x.x.x.',C:'k:x.xx....x.xx....;s:....x.......x..o;h:x.x.x.x.x.x.x.x.'},{v:0}],
 ['choir','p',{AB:'x'},{v:2,h:.35}],['bell','a',{ABC:'0...............'},{v:1,c:60,h:.6}]]},
/* 마을 잔치: 피리와 밴조가 지나치게 신나고, 북이 조금씩 어긋난다 */
b_feast:{b:150,F:'IAABA',lp:1,S:{I:'Gm Gm F Gm',A:'Gm F Gm D7 Gm Bb Cm D7',B:'Eb Bb F Gm Eb Bb Am7b5 D7'},L:[
 ['banjo','a',{'*':'0.4.2.4.5.4.2.4.'},{v:3,c:64}],['clar','m',{A:'d5/2 g5 a5 a#5 a5/4 g5 | f5/2 a5 c6 a5 f5/8 | d5/2 g5 a5 a#5 d6/4 a#5 | a5/2 f#5 d5 f#5 a5/8 | d5/2 g5 a5 a#5 a5/4 g5 | f5/2 a#5 d6 a#5 f5/8 | d#5/4 g5 c6 d#5 | d5/4 c5 a4/8'},{v:1}],
 ['vln','m',{B:'g5/3 a#5/3 d#5/2 g5/8 | f5/3 d5/3 a#4/2 f5/8 | a5/3 c6/3 f5/2 a5/8 | a#5/6 a5/2 g5/8 | g5/3 a#5/3 d#6/2 a#5/8 | d6/6 a#5/2 f5/8 | c6/4 a5 d#5 c5 | d5/8 f#5'},{v:1}],
 ['acc','c',{'*':'..x...x...x...x.'},{v:2,c:60}],['sbass','b',{'*':'r...5...r...5.a.'},{v:2}],
 ['dr','d',{I:'k:x...x...x...x...;j:..x...x...x...x.',A:'k:x...x...x...x...;s:..x...x...x...x.;j:x.x.x.x.x.x.x.x.;b:......x.......xx',B:'k:x..x..x.x..x..x.;s:....x.......x...;j:x.x.x.x.x.x.x.x.;b:..x...x...x...x.'},{v:0}],
 ['mute','c',{AB:'x.x.xx.xx.x.xx.x'},{v:4,c:43,h:.35}],['brass','p',{AB:'x'},{v:2,c:57,h:.55}]]},
/* 환상체: 사람이 아닌 것. 장난감 소리와 낮은 울음이 한자리에 있다 */
b_abno:{b:112,F:'IAABCA',lp:1,S:{I:'C#m C#m D C#m',A:'C#m D C#m D F#m D G#7 G#7',B:'A E D C#m A B G#7sus4 G#7',C:'C#m Gm C#m Gm F#m Cm G#7 G#7'},a:['threads'],L:[
 ['mbox','m',{IA:'g#5/4 e5 c#5/2 e5 g#5/4 | a5/4 f#5 d5/8 | g#5/4 e5 c#5/2 e5 g#5/4 | a5/4 d5 f#5/8 | c#6/4 a5 f#5/2 a5 c#6/4 | d6/4 a5 f#5/8 | c6/4 g#5 d#5 f#5 | c5/12 r/4'},{v:1,w:.5}],
 ['ther','m',{B:'e5/8 c#5 | b4/12 e5/4 | f#5/8 a5 | g#5/16 | a5/8 e5 | f#5/12 d#5/4 | c#5/8 g#5 | f#5/8 c5'},{v:1,w:.6}],
 ['mchor','m',{C:'c#4/16 | d4 | c#4 | d4 | f#4 | d#4 | g#4/8 f#4 | c4/16'},{v:4}],
 ['reese','b',{'*':'r---..r-r---..r-'},{v:0}],['stac','a',{A:'0.0.2.0.0.4.0.2.',BC:'0.2.4.2.5.4.2.0.'},{v:3,c:63}],['pad','p',{'*':'x'},{v:2}],
 ['dr','d',{I:'q:x...............;w:........x.......',A:'k:x..x......x.....;s:....x.......x...;i:x..x..x..x..x.x.;m:......x.........',B:'k:x.....x.x.....x.;s:....x.......x...;h:x.x.x.x.x.x.x.x.',C:'q:x..x..x..x..x.x.;m:....x.......x...;a:x...............'},{v:0}],
 ['gtr','c',{ABC:'x-------....x---'},{v:1,c:44,h:.35}],['choir','p',{ABC:'x'},{v:2,h:.55}]]}
});
/* 누구에게 어느 곡인가. 여기 없는 강적은 boss, 환상체는 b_abno 가 난다 */
Object.entries({
 b_faith:'kromer guido priest theofil irene matthias valen silvano gs_index gs_indexhigh',
 b_flower:'dongbaek dongrang gubo t_yisang i07_foe seolwol harumi gs_eileen adela t_sinc gs_elena i24_foe i20_foe',
 b_sea:'ahab crab dover haben gs_tusk i12_foe callisto',
 b_storm:'erlking hindley hopkins isolde vasily gs_bayard gs_greta leandro ottavia',
 b_blood:'dulcinea quixote sancho barber donato laszlo berta i22_foe gs_carnival gs_circus',
 b_moon:'jiamu saihua guest kimsat im gwakmu simgong cosimo gs_swordgang gs_kurocloud gs_jeong gs_donghwan gs_purple',
 b_fist:'leiheng midbro rufo boxboss taxman ricardo gs_thumbs gs_iron gs_rats gs_yun gs_dawn gs_rusty i14_foe i02_foe',
 b_thread:'rien yoru docent i21_foe gs_shi gs_smiling gs_nightawl',
 b_stitch:'couture brandm buffet gs_dolls gs_tanya',
 b_clock:'warden conductor cassetti timekiller clock censor gs_warpcrew i19_foe i23_foe arturo t_outis i15_foe i18_foe',
 b_noir:'silence t_exam gs_redmist gs_blueecho gs_argalia gs_hana gs_zena gs_philip gs_crybaby',
 b_kiln:'hermann hohen i17_foe gs_rcorp gs_sweepers gs_oswald',
 b_self:'origin thirteen t_rodya wolf',
 b_feast:'santata harvest souschef chicken calendar apple gs_bremen gs_bremen2 gs_pie gs_hunter'
}).forEach(([s,l])=>{for(const k of l.split(' '))Score.BOSS[k]=s});
/* 곡끼리 들리는 크기를 맞춘다(기본 .5) */
Object.assign(Score.GAIN,{home:.62,library:.58,garden:.58,bus:.54,spider:.56,sea:.55,park:.55,grief:.56,snow:.54,end_bad:.54,fight:.54,fight2:.6,fight4:.62,boss:.53,fight3:.52,b_moon:.5,b_faith:.53,b_kiln:.54,b_self:.54,b_storm:.52,b_thread:.62,b_flower:.6,b_clock:.6,b_noir:.57,b_blood:.57,b_stitch:.56,b_abno:.58,b_feast:.55,b_fist:.56,b_sea:.55});
