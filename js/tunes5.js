/* 도서관의 손님 58팀. 팀마다 곡 하나. R(팀, {빠르기·틀·화음}, 앞 가락, 뒤 가락, 쉬는 대목의 악기, 악기 무늬) */
{const K=Score.K,R=(k,o,m,n,q,a,x)=>{const V={lead:-1,brass:1,horn:1,strs:1,org:1,pipe:0,choir:4,harp:4,pizz:5,mbox:5,cel:5,glock:3,koto:4,shami:3,pipa:4,hpsi:3,mar:5,vibes:5,flute:3,shaku:3,ther:1,sq:-2,bell:2,steel:4,banjo:4,nylon:5};
 const v=(i,p)=>({v:V[i]??2,...p});K('r_'+k,{...o,m:[m[0],m[1],v(m[0],m[2])],n:[n[0],n[1],v(n[0],n[2])],k:[q],a,x});Score.BOSS['gs_'+k]='r_'+k};
/* ───── 낮은 등급 ───── */
/* 쥐: 발끝으로 숨어드는 좀도둑 */
R('rats',{b:168,r:'strut',sw:.3,bs:'upr',A:'Am Am E7 E7 Am Dm E7 Am',B:'F C E7 Am Dm Am B7 E7'},
['pizz','a5/2 r a5 c6 b5 a5 e5/4 | a5/2 c6 e6 c6 a5/4 r | g#5/2 r g#5 b5 a5 g#5 e5/4 | d5/2 e5 g#5 b5 e5/4 r | a5/2 r c6 e6 d6 c6 a5/4 | f5/2 a5 d6 a5 f5/4 d5 | e5/2 g#5 b5 d6 c6 b5 g#5/4 | a5/4 e5 a5 r'],
['clar','c6/6 a5/2 f5/8 | e5/4 g5 c6/8 | b5/6 d6/2 b5/4 g#5 | a5/8 e5 | f5/4 a5 d6 c6 | a5/8 e5/4 a5 | b5/4 a5 f#5 d#5 | e5/12 r/4'],'whis',['pizz','0.2.0.4.0.2.4...',57]);
/* 윤 사무소: 밀린 월세. 허름하지만 씩씩한 발걸음 */
R('yun',{b:126,r:'march',A:'Dm Gm C F Bb Gm A7 A7',B:'F C Dm Bb Gm F Em7b5 A7'},
['acc','d5/4 f5 a5 f5 | g5/6 a5/2 a#5/4 g5 | c6/4 a#5/2 g5 e5/4 g5 | a5/12 r/4 | a#5/4 d6 a#5/2 a5 f5/4 | g5/4 a#5 d5 g5 | a5/6 g5/2 e5/4 c#5 | a4/12 r/4'],
['horn','a5/8 c6/4 a5 | g5/8 e5 | f5/6 g5/2 a5/4 d5 | a#5/12 f5/4 | g5/4 a#5 d6 a#5 | c6/8 a5 | a#5/4 g5 e5 g5 | a5/12 r/4'],'mpno',['banjo','0.2.4.2.0.2.4.5.',57]);
/* 철의 형제: 몸에 박힌 초대장이 발을 끌고 간다 */
R('iron',{b:98,r:'half',A:'F#m F#m D C#7 Bm F#m G C#7',B:'A E D F#m Bm D G C#7'},
['cello','f#4/8 a4/4 g#4 | f#4/6 c#4/2 f#4/8 | d5/8 c#5/4 a4 | g#4/12 f4/4 | b4/8 d5/4 c#5 | a4/6 c#5/2 f#4/8 | g4/8 b4/4 d5 | c#5/12 r/4'],
['brass','c#5/8 e5 | b4/8 g#4/4 b4 | a4/8 d5/4 f#5 | c#5/16 | d5/4 f#5 b5 f#5 | a5/8 f#5 | g5/6 f#5/2 d5/8 | f5/12 r/4'],'ther',['bell','0.......4.......',54]);
/* 갈고리 사무소: 대표는 또 아프다고 했다 */
R('hookoff',{b:140,r:'strut',sw:.4,A:'Gm Gm Cm Gm Eb7 Eb7 D7 D7',B:'Cm F7 Bb Eb Cm Gm A7 D7'},
['sax','g5/2 a#5/6 g5/2 f5/6 | d5/2 f5/6 g5/8 | c6/2 a#5 g5/4 d#5/2 g5/6 | d5/12 r/4 | g5/2 a#5/6 c#6/2 a#5/6 | g5/2 d#5/6 g5/8 | f#5/2 a5/6 c6/2 a5/6 | f#5/4 d5/8 r/4'],
['mute','g5/6 d#5/2 c5/8 | a5/6 f5/2 c5/8 | d5/4 f5 a#5/8 | g5/12 d#5/4 | d#5/4 g5 c6/8 | a#5/6 g5/2 d5/8 | e5/4 g5 c#6/8 | c6/4 a5 f#5/8',{v:3}],'clar',['org','0...4.2.0...5.4.',55]);
/* 피에르의 고기파이: 콧노래를 부르는 요리사의 왈츠 */
R('pie',{b:178,t:3,r:'waltz',A:'Em B7 Em Am Em C F#7 B7',B:'G D C G Am Em F#7 B7'},
['acc','b5/4 g5 e5 | f#5/4 a5 b5 | g5/6 f#5/2 e5/4 | c6/8 a5/4 | b5/4 e6 b5 | g5/4 e5 c5 | c#5/4 e5 a#5 | b5/8 r/4'],
['hpsi','d6/4 b5 g5 | a5/4 f#5 d5 | e5/2 g5 c6 g5 e5/4 | d5/8 g5/4 | e5/2 a5 c6 a5 e5/4 | g5/4 b5 e6 | a#5/2 c#6 e6 c#6 a#5/4 | b5/4 a5 f#5'],'mbox',['pizz','0.4.2.5.4.2.',60]);
/* 가로등 사무소: 어두운 골목에 불을 하나씩 켠다 */
R('lamp',{b:118,r:'elec',A:'C#m A E B C#m F#m A B',B:'A B G#m C#m F#m E A G#7'},
['glock','g#5/4 c#6 e6 c#6 | a5/6 c#6/2 e6/8 | g#5/4 b5 e6/8 | d#6/12 b5/4 | c#6/4 g#5 e5 g#5 | a5/6 f#5/2 c#6/8 | c#6/4 e6 a5/8 | b5/12 r/4'],
['horn','e5/8 a5 | f#5/8 d#5/4 b4 | d#5/6 g#5/2 b5/8 | c#6/12 g#5/4 | a5/8 c#6 | b5/8 g#5/4 e5 | a5/6 b5/2 c#6/8 | c6/12 r/4'],'piano',['rhodes','0..2..4..5..4.2.',57]);
/* 츠바이 협회: 방패를 앞세운 사람들 */
R('zwei',{b:122,r:'march',A:'Gm Eb Bb F Gm Cm Eb D7',B:'Bb F Gm Dm Eb Bb Cm D7'},
['brass','d5/6 g5/2 a#5/8 | g5/6 a#5/2 d#6/8 | d6/8 a#5/4 f5 | c6/12 a5/4 | a#5/6 a5/2 g5/8 | c6/6 d6/2 d#6/8 | a#5/4 g5 d#5 g5 | f#5/12 r/4'],
['strs','f5/8 a#5 | a5/8 c6/4 f5 | g5/4 a#5 d6/8 | a5/12 f5/4 | g5/8 a#5/4 d#6 | d6/8 f5 | g5/4 d#5 c5 d#5 | d5/12 r/4'],'horn',['stac','0.0.4.0.0.2.4.0.',55]);
/* 버림받은 개: 바칠 돈이 없는 사람들의 이빨 */
R('stray',{b:152,r:'metal',A:'Em Em G F# Em C Am B7',B:'C G D Em C Am F#7 B7'},
['lead','e5/2 r g5 e5 a#5 a5 g5/4 | e5/2 r g5 b5 a5/8 | d5/2 r g5 b5 d6/4 b5 | a#5/4 f#5 c#5/8 | e5/2 r g5 e5 b5 a#5 a5/4 | g5/6 e5/2 c5/8 | c6/2 b5 a5 e5 a5/8 | f#5/4 d#5 b4/8'],
['brass','e5/4 g5 c6/8 | b5/6 d6/2 g5/8 | a5/4 f#5 d5/8 | g5/12 e5/4 | c6/4 g5 e5/8 | a5/6 c6/2 e6/8 | c#6/4 a#5 f#5/8 | d#5/12 r/4'],'gtr',['grand','0.4.2.4.0.4.5.4.',55]);
/* 어금니 사무소: 사라진 열차의 승객을 찾는 탱고 */
R('tusk',{b:122,r:'tango',A:'Bm Bm F#7 F#7 Em Bm C#7 F#7',B:'G D A Bm Em Bm G F#7'},
['vln','f#5/6 g5/2 f#5/4 d5 | b5/12 f#5/4 | e5/6 f#5/2 e5/4 c#5 | a#4/12 f#5/4 | g5/6 a5/2 b5/4 e5 | d5/6 c#5/2 b4/8 | f5/4 g#5 b5 g#5 | a#5/12 r/4'],
['gtr','b5/3 d6/3 b5/2 g5/8 | a5/3 f#5/3 d5/2 a5/8 | c#6/3 a5/3 e5/2 c#6/8 | d6/12 b5/4 | g5/3 b5/3 e6/2 b5/8 | d6/3 b5/3 f#5/2 d5/8 | g5/4 b5 d6 b5 | c#6/8 a#5',{v:4}],'acc',['nylon','0..2..4.0..2..4.',57]);
/* ───── 가운데 등급 ───── */
/* 사육제: 두려움에서 뽑아낸 비단실 */
R('carnival',{b:148,t:3,r:'sway3',A:'Fm Db Bbm C7 Fm Ab Gb C7',B:'Db Ab Eb Fm Bbm Fm Gb C7'},
['vln','c6/6 g#5/2 f5/4 | f5/4 g#5 c#6 | a#5/6 c#6/2 f6/4 | e6/8 c6/4 | c6/4 g#5 c5 | d#5/6 g#5/2 c6/4 | a#5/4 f#5 c#5 | e5/8 r/4'],
['harp','f5/2 g#5 c#6 g#5 f5 c#5 | d#5/2 g#5 c6 g#5 d#5 c5 | g5/2 a#5 d#6 a#5 g5 d#5 | f5/2 g#5 c6 f6 c6 g#5 | c#6/2 a#5 f5 a#5 c#6 f6 | c6/2 g#5 f5 g#5 c6/4 | f#5/2 a#5 c#6 a#5 f#5 c#5 | g5/4 a#5 e5'],'mbox',['cel','0.4.2.5.4.7.',60]);
/* 마침표 사무소: 유서를 쓰고 총을 든다 */
R('fullstop',{b:128,r:'elec',A:'C#m C#m A F#m C#m E D#m7b5 G#7',B:'E B F#m C#m A E D G#7'},
['piano','g#5/12 e5/4 | c#5/4 d#5 e5/8 | c#6/12 a5/4 | a5/4 g#5 f#5/8 | g#5/12 c#6/4 | b5/4 g#5 e5/8 | a5/8 f#5/4 d#5 | c5/12 r/4'],
['whis','e6/8 b5 | d#6/8 b5/4 f#5 | a5/8 c#6 | g#5/12 c#6/4 | c#6/8 e6 | b5/8 g#5 | a5/6 f#5/2 d5/8 | d#5/12 r/4',{v:4}],'cello',['clean','0..4..2.0..4..5.',57]);
/* 새벽 사무소: 셋이 함께 맞던 마지막 아침 */
R('dawn',{b:146,r:'gallop',A:'Dm Bb F C Dm Gm Bb A7',B:'F C Bb F Gm Dm Em7b5 A7'},
['strs','a5/6 g5/2 f5/4 d5 | f5/6 g5/2 a#5/8 | a5/4 c6 f6 c6 | g5/12 e5/4 | f5/6 e5/2 d5/4 a5 | a#5/6 a5/2 g5/8 | d6/4 a#5 f5 d5 | e5/12 r/4'],
['horn','c6/8 f5/4 a5 | g5/8 c6 | d6/6 c6/2 a#5/8 | a5/16 | a#5/4 d6 g5/8 | a5/6 f5/2 d5/8 | g5/4 a#5 d6 a#5 | c#6/12 r/4'],'flute',['steel','0.2.4.5.4.2.4.2.',57]);
/* 시선 사무소: 천 조각을 이어 만든 외투 */
R('gaze',{b:138,r:'break_',A:'F#m9 Bm7 E A F#m9 D G#m7b5 C#7',B:'D E C#m F#m Bm A G C#7'},
['clar','c#6/3 a5/3 f#5/2 g#5/8 | b5/3 f#5/3 d5/2 a5/8 | g#5/3 b5/3 e6/2 b5/8 | c#6/12 a5/4 | a5/3 c#6/3 f#6/2 c#6/8 | d6/3 a5/3 f#5/2 d5/8 | b5/4 d6 g#5/8 | f5/8 c#5'],
['vibes','f#5/4 a5 d6/8 | g#5/4 b5 e5/8 | e5/6 g#5/2 c#6/8 | a5/12 f#5/4 | d6/4 b5 f#5/8 | c#6/6 a5/2 e5/8 | g5/4 b5 d6/8 | c#6/4 b5 g#5/8'],'rhodes',['nylon','0.2.4..2.4.5..4.',57]);
/* 흑운회: 구름 문신과 세 자루의 칼 */
R('kurocloud',{b:142,r:'taiko',A:'Bm Bm G A Bm Em G F#7',B:'D A Em Bm G Em C F#7'},
['shami','b5/2 r b5 a5 f#5/4 e5 | d5/2 e5 f#5 r b5/8 | d6/2 b5 g5 r d5/8 | e5/2 a5 c#6 e6 c#6/8 | b5/2 r d6 b5 f#5/4 b5 | g5/2 b5 e6 b5 g5/8 | d6/2 b5 g5 b5 d6/4 g5 | c#6/4 a#5 f#5/8'],
['shaku','f#5/12 a5/4 | e5/12 c#5/4 | g5/6 a5/2 b5/8 | f#5/16 | b5/8 d6/4 b5 | g5/8 e5 | e5/4 g5 c6/8 | a#5/12 r/4'],'koto',['pipa','0.0.2.4.0.0.4.2.',52]);
/* 브레멘 음악대: 마지막 곡이 끝나기 전에 망치가 떨어진다 */
R('bremen',{b:182,r:'swing',sw:.55,bs:'upr',A:'Fm7 Bb7 Fm7 Bb7 Db7 C7 Fm7 C7',B:'Bbm7 Eb7 AbM7 DbM7 Gm7b5 C7 Fm7 C7'},
['mtpt','f5/2 g#5 c6 g#5 f5/4 r | d6/2 c6 a#5 g#5 f5/8 | c6/2 r c6 d#6 c6/4 g#5 | f5/2 g#5 a#5 d6 f6/8 | b5/2 g#5 f5 g#5 c#6/8 | e5/2 g5 a#5 c6 e6/8 | d#6/2 c6 g#5 f5 c5/8 | e5/4 g5 c5 r'],
['sax','c#6/6 a#5/2 f5/8 | c#6/4 a#5 g5/8 | c6/6 g#5/2 d#5/8 | f5/4 g#5 c6/8 | a#5/6 c#6/2 f5/8 | e5/4 g5 a#5/8 | g#5/6 c6/2 f6/8 | e6/8 c6'],'clar',['piano','0..2..4.5..4..2.',56]);
/* 쐐기 사무소: 복수를 위해 나란히 세운 창 */
R('wedge',{b:160,r:'gallop',A:'Cm Ab Eb Bb Cm Fm Db G7',B:'Ab Bb Gm Cm Fm Eb D7 G7'},
['horn','g5/4 c6 d#6/8 | c6/6 g#5/2 d#5/8 | g5/4 a#5 d#6/8 | d6/12 a#5/4 | c6/4 d6 d#6 g5 | g#5/6 c6/2 f6/8 | f6/4 c#6 g#5/8 | b5/12 r/4'],
['strs','d#6/8 c6/4 g#5 | d6/8 a#5/4 f5 | a#5/6 g5/2 d5/8 | d#5/12 g5/4 | c6/4 g#5 f5/8 | a#5/4 g5 d#5/8 | f#5/4 a5 c6 d6 | b5/12 r/4'],'brass',['stac','0.00.0.42.22.2.4',55]);
/* 우는 아이: 울음이 불이 될 때까지 */
R('crybaby',{b:92,r:'half',A:'G#m E B F# G#m C#m E D#7',B:'E F# D#m G#m C#m G#m A D#7'},
['mbox','d#6/4 b5 g#5/8 | b5/4 g#5 e5/8 | f#5/4 b5 d#6/8 | c#6/12 a#5/4 | d#6/4 b5 g#5 d#5 | e5/4 g#5 c#6/8 | b5/6 g#5/2 e5/8 | g5/12 r/4'],
['choir','g#5/8 b5 | a#5/8 c#6 | f#5/8 a#5 | b5/12 g#5/4 | e5/8 g#5/4 c#6 | d#6/8 b5 | c#6/6 a5/2 e5/8 | g5/12 r/4',{v:3}],'ther',['harp','0.2.4.5.7.5.4.2.',56]);
/* 토머리: 하나로 붙은 부부의 사랑 노래 */
R('tomery',{b:142,t:3,r:'waltz',A:'A F#m D E7 A C#7 Dm E7',B:'Dm A Bm F#m Dm A B7 E7'},
['acc','e5/4 a5 c#6 | a5/8 f#5/4 | f#5/4 a5 d6 | b5/8 g#5/4 | c#6/4 a5 e5 | f5/4 g#5 c#6 | d6/6 a5/2 f5/4 | e5/8 r/4'],
['choir','f5/4 a5 d6 | c#6/8 a5/4 | b5/6 d6/2 f#5/4 | a5/12 | d6/4 a5 f5 | e5/8 c#6/4 | d#6/4 b5 a5 | g#5/8 r/4',{v:3}],'ther',['mbox','0.2.4.5.4.2.',57]);
/* 녹슨 사슬파: 살을 찢는 사슬 소리 */
R('rusty',{b:172,r:'metal',A:'Bbm Bbm Gb Ab Bbm Ebm B F7',B:'Db Ab Ebm Bbm Gb Db C7 F7'},
['lead','a#5/2 r a#5 c#6 a#5 g#5 f5/4 | a#5/2 f5 g#5 a#5 c#6/8 | c#6/2 r a#5 f#5 c#5/8 | d#5/2 g#5 c6 d#6 c6/8 | a#5/2 r c#6 f6 d#6 c#6 a#5/4 | f#5/2 a#5 d#6 a#5 f#5/8 | b5/2 f#5 d#5 f#5 b5/8 | a5/4 c6 f5/8'],
['sax','f5/6 g#5/2 c#6/8 | c6/6 g#5/2 d#5/8 | f#5/4 a#5 d#6/8 | c#6/12 a#5/4 | a#5/6 f#5/2 c#5/8 | f5/4 g#5 c#6/8 | e5/4 g5 a#5/8 | a5/12 r/4'],'gtr',['reese','0...0.0.0...0.0.',43]);
/* 정사무소: 소매 속의 화투 한 장 */
R('jeong',{b:134,r:'tango',A:'Dm Dm A7 A7 Gm Dm E7 A7',B:'Bb F C Dm Gm Dm Bb A7'},
['shami','d5/2 f5 a5/4 r/2 a5 d6/4 | f6/2 e6 d6/4 a5/8 | c#6/2 a5 e5/4 r/2 e5 g5/4 | a5/2 a#5 a5/4 e5/8 | d6/2 a#5 g5/4 r/2 g5 a#5/4 | a5/2 f5 d5/4 f5/8 | g#5/2 b5 d6/4 b5 g#5 | a5/8 r'],
['mar','f5/2 a#5 d6 a#5 f5/8 | a5/2 c6 f6 c6 a5/8 | g5/2 c6 e6 c6 g5/8 | f5/4 a5 d6/8 | a#5/2 d6 g6 d6 a#5/8 | a5/2 d6 f6 d6 a5/8 | d6/4 a#5 f5 a#5 | c#6/8 a5'],'koto',['mute','0..0..2.0...4.2.',50]);
/* ───── 높은 등급 ───── */
/* 청소부: 새벽 세 시의 골목을 쓸고 지나간다 */
R('sweepers',{b:108,r:'ritual',A:'Em Em C B7 Em Gm F B7',B:'Am Em F Em Am C F B7'},
['bell','e5/8 g5 | b5/12 a#5/4 | c6/8 g5 | f#5/12 d#5/4 | e5/8 b5 | a#5/8 g5/4 d5 | f5/8 a5 | d#5/12 r/4'],
['strs','c5/4 e5 a5/8 | g5/6 f#5/2 e5/8 | f5/4 a5 c6/8 | b5/16 | a5/4 c6 e6/8 | g5/6 e5/2 c5/8 | f5/4 a5 c6 a5 | f#5/12 r/4'],'ther',['reese','0.......0...0...',40],[['sq','a',{AB:'0.0.0.0.0.0.0.0.'},{v:-7,c:64}]]);
/* 시 협회: 달 없는 밤의 암살자 */
R('shi',{b:168,r:'dnb',A:'Dm9 Bb C Am Dm9 Gm Bb A7',B:'Gm C Am Dm Bb Gm Em7b5 A7'},
['koto','d5/2 a5 e6 d6 a5/8 | f5/2 a#5 d6 a#5 f5/8 | g5/2 c6 e6 d6 c6/8 | e5/2 a5 c6 a5 e5/8 | f5/2 a5 d6 f6 e6/8 | d6/2 a#5 g5 d5 g5/8 | f5/2 a#5 d6 c6 a#5/8 | a5/4 e5 c#5/8'],
['shaku','a#5/12 g5/4 | g5/6 a5/2 c6/8 | a5/12 e5/4 | f5/6 e5/2 d5/8 | d6/12 a#5/4 | g5/6 a5/2 a#5/8 | g5/8 e5 | a5/12 r/4'],'flute',['harp','0..4..2...5..4..',57]);
/* 검지 수행자: 이유를 묻지 않는 발걸음 */
R('index',{b:136,r:'elec',A:'Am Am F G Am Em F E7',B:'C G Dm Am F C Bm7b5 E7'},
['cel','a5/4 a5 b5 c6 | a5/4 a5 e5/8 | f5/4 f5 a5 c6 | b5/4 g5 d5/8 | a5/4 a5 c6 e6 | b5/4 g5 e5/8 | f5/4 a5 c6 a5 | g#5/12 r/4'],
['choir','e5/8 g5 | d5/8 b5 | f5/8 a5/4 d6 | c6/16 | a5/8 c6 | g5/8 e5 | f5/8 d5/4 b5 | g#5/12 r/4',{v:3}],'strs',['sq','0.0.4.0.0.4.2.0.',57]);
/* 웃는 얼굴들: 연기 속에서 멈추지 않는 웃음 */
R('smiling',{b:154,r:'swing',sw:.5,bs:'upr',A:'D#m B7 D#m A#7 D#m G#m B7 A#7',B:'F# C# G#m D#m B F# F7 A#7'},
['clar','a#5/2 a5 a#5 f#5 d#5/8 | a5/2 g#5 a5 f#5 d#5/8 | a#5/2 a5 a#5 d#6 f#6/8 | d6/2 c#6 d6 a#5 f5/8 | f#5/2 f5 f#5 a#5 d#6/8 | b5/2 a#5 b5 g#5 d#5/8 | d#6/2 b5 a5 f#5 b5/8 | a#5/4 d5 f5 r'],
['acc','c#6/4 a#5 f#5/8 | f5/4 g#5 c#6/8 | b5/4 g#5 d#5/8 | a#5/12 f#5/4 | f#5/4 b5 d#6/8 | c#6/4 a#5 f#5/8 | a5/4 c6 d#6/8 | d6/8 a#5'],'whis',['vibes','0.2.4...5.4.2...',57]);
/* 8시의 서커스: 막이 오르면 나갈 수 없다 */
R('circus',{b:190,t:3,r:'drive3',A:'Cm G7 Cm G7 Ab Eb D7 G7',B:'Eb Bb7 Eb Cm Fm Cm D7 G7'},
['acc','g5/2 f#5 g5 c6 d#6/4 | d6/2 c#6 d6 b5 g5/4 | d#5/2 d5 d#5 g5 c6/4 | b5/2 f5 d5 f5 g5/4 | c6/2 b5 c6 g#5 d#5/4 | a#5/2 a5 a#5 g5 d#5/4 | a5/2 c6 d6 c6 a5/4 | b5/4 g5 r'],
['mar','d#6/2 a#5 g5 a#5 d#6/4 | d6/2 g#5 f5 g#5 a#5/4 | g5/2 a#5 d#6 g6 d#6/4 | c6/8 g5/4 | f5/2 g#5 c6 g#5 f5/4 | d#5/2 g5 c6 g5 d#5/4 | f#5/2 a5 d6 a5 f#5/4 | g5/4 b5 d6'],'mbox',['org','0.4.4.0.5.5.',55]);
/* 재헌의 인형: 멀리서 당기는 실 */
R('dolls',{b:120,t:3,r:'waltz',A:'Bm F#7 Bm Em Bm G C#7 F#7',B:'G D Em Bm G Em C F#7'},
['mbox','f#5/4 r b5 | a#5/4 r e5 | d5/4 f#5 b5 | g5/8 r/4 | d6/4 r f#5 | b5/4 r d5 | f5/4 g#5 c#6 | a#5/8 r/4'],
['pizz','b5/2 g5 d5 g5 b5/4 | a5/2 f#5 d5 f#5 a5/4 | g5/2 b5 e6 b5 g5/4 | f#5/8 b5/4 | d6/2 b5 g5 b5 d6/4 | b5/2 g5 e5 g5 b5/4 | e5/2 g5 c6 g5 e5/4 | f#5/4 a#5 c#6'],'vln',['cel','0...4...2.5.',60]);
/* W사 정리 요원: 열차는 제시간에 도착했습니다 */
R('warpcrew',{b:150,r:'elec',A:'F#m A E Bm F#m D Bm C#7',B:'D A E F#m D E G C#7'},
['sq','f#5/2 c#6 a5 c#6 f#5/2 c#6 a5/4 | e5/2 c#6 a5 c#6 e5/2 c#6 a5/4 | g#5/2 b5 e6 b5 g#5/2 b5 e5/4 | f#5/2 b5 d6 b5 f#5/8 | a5/2 c#6 f#6 c#6 a5/2 c#6 f#5/4 | a5/2 d6 f#6 d6 a5/8 | b5/2 f#5 d5 f#5 b5/2 d6 b5/4 | g#5/4 f5 c#5/8'],
['lead','f#5/6 a5/2 d6/8 | c#6/6 a5/2 e5/8 | b5/6 g#5/2 e5/8 | a5/12 c#6/4 | d6/6 a5/2 f#5/8 | e6/6 b5/2 g#5/8 | b5/4 g5 d5/8 | f5/8 g#5'],'pad',['bell','0...4...2...4...',61]);
/* 엄지: 무례를 셈하러 온 간부의 행차 */
R('thumbs',{b:112,r:'march',A:'Cm Fm G7 Cm Ab Fm D7 G7',B:'Eb Bb Ab Eb Fm Cm Db G7'},
['mtpt','c5/3 r/1 g5/8 d#5/4 | f5/3 r/1 c6/8 g#5/4 | b5/3 r/1 d6/4 b5/2 g5/6 | c6/12 r/4 | d#6/3 r/1 c6/8 g#5/4 | f5/3 r/1 g#5/8 c6/4 | a5/6 f#5/2 d5/8 | g5/12 r/4'],
['brass','g5/6 a#5/2 d#6/8 | d6/6 a#5/2 f5/8 | c6/6 g#5/2 d#5/8 | g5/16 | g#5/4 c6 f5/8 | g5/4 d#5 c5/8 | f5/4 g#5 c#6/8 | b5/12 r/4'],'horn',['cello','0...0.0.4...4.4.',48]);
/* 지팡이 사무소: 읽지 않고 서명한 계약서 */
R('cane',{b:146,r:'break_',A:'G#m E F# B G#m C#m A D#7',B:'E B F# G#m C#m G#m A#m7b5 D#7'},
['vln','d#5/4 g#5 b5 d#6 | e6/6 b5/2 g#5/8 | c#6/4 a#5 f#5 c#5 | d#5/12 f#5/4 | b5/4 a#5 g#5 d#5 | e5/6 g#5/2 c#6/8 | e6/4 c#6 a5 e5 | g5/12 r/4'],
['cel','g#5/2 b5 e6 b5 g#5/8 | f#5/2 b5 d#6 b5 f#5/8 | a#5/2 c#6 f#6 c#6 a#5/8 | b5/8 d#6 | c#6/2 g#5 e5 g#5 c#6/8 | b5/2 g#5 d#5 g#5 b5/8 | e5/4 a#5 c#6/8 | d#6/8 a#5'],'clar',['clean','0.4.2.5.0.4.2.7.',56]);
/* 세븐 협회: 두 명의 단테가 서로를 쳐다본다 */
R('seven',{b:140,r:'swing',sw:.5,bs:'upr',A:'Gm9 Cm7 F7 BbM7 EbM7 Am7b5 D7 Gm7',B:'Cm7 F7 Dm7 Gm7 Eb7 D7 Am7b5 D7'},
['vibes','a#5/2 d6 a5 a#5 g5/8 | d#5/2 g5 a#5 c6 d#6/8 | c6/2 a5 f5 d#5 a5/8 | d6/2 a#5 f5 d5 a5/8 | g5/2 a#5 d6 a#5 g5/8 | c6/2 a5 g5 d#5 c5/8 | f#5/2 a5 c6 d6 a5/8 | a#5/4 g5 d5 r'],
['clar','g5/6 d#5/2 c5/8 | a5/6 c6/2 d#6/8 | f5/4 a5 c6/8 | a#5/12 g5/4 | c#6/6 a#5/2 g5/8 | f#5/4 a5 d6/8 | d#6/4 c6 a5/8 | f#5/8 d5'],'sax',['mpno','0..2..4..5..4..2',55]);
/* 검계: 아직 삿갓이 멀쩡하던 시절의 검객들 */
R('swordgang',{b:126,r:'taiko',A:'Am G Am Em F C Dm E7',B:'C G Am Em Dm Am F E7'},
['shaku','a5/8 e5/4 g5 | d5/12 b4/4 | c5/4 e5 a5/8 | g5/6 b5/2 e5/8 | f5/4 a5 c6/8 | g5/12 e5/4 | f5/6 a5/2 d6/8 | b5/12 r/4'],
['zheng','c6/2 g5 e5 g5 c6/8 | b5/2 g5 d5 g5 b5/8 | a5/2 e5 c5 e5 a5/8 | g5/12 e5/4 | d5/2 f5 a5 d6 a5/8 | c6/2 a5 e5 a5 c6/8 | a5/4 c6 f5/8 | g#5/12 r/4',{v:4}],'flute',['koto','0..4..2.0..4..5.',52]);
/* 밤의 송곳: 아프지 않게 끝내 준다는 사람들 */
R('nightawl',{b:160,r:'dnb',A:'C#m G#m A E C#m F#m D G#7',B:'A E B C#m F#m C#m D#m7b5 G#7'},
['harp','c#6/2 g#5 e5 g#5 c#6/8 | b5/2 g#5 d#5 g#5 b5/8 | c#6/2 a5 e5 a5 c#6/8 | g#5/2 b5 e6 b5 g#5/8 | e6/2 c#6 g#5 c#6 e6/8 | c#6/2 a5 f#5 a5 c#6/8 | a5/2 f#5 d5 f#5 a5/8 | c6/4 g#5 d#5/8'],
['flute','e5/12 a5/4 | g#5/12 b5/4 | f#5/8 b5/4 d#6 | c#6/16 | a5/12 c#6/4 | g#5/12 e5/4 | f#5/8 a5/4 c#6 | c6/12 r/4'],'choir',['pad','0.......4.......',57],[['bell','a',{A:'....0.......2...'},{v:0,c:73}]]);
/* ───── 가장 높은 등급 ───── */
/* 리우 협회: 주먹에 붙은 불 */
R('liu',{b:152,r:'taiko',A:'Em D Em C Em Am C B7',B:'G D Am Em C G Am B7'},
['erhu','e5/3 g5/3 b5/2 e6/8 | d6/6 a5/2 f#5/8 | b5/3 e6/3 g6/2 e6/8 | c6/6 g5/2 e5/8 | g5/3 b5/3 e6/2 b5/8 | c6/6 a5/2 e5/8 | g5/4 e5 c6/8 | b5/12 r/4'],
['pipa','d6/2 b5 g5 b5 d6/8 | a5/2 d6 f#6 d6 a5/8 | c6/2 a5 e5 a5 c6/8 | b5/2 g5 e5 g5 b5/8 | e6/2 c6 g5 c6 e6/8 | d6/2 b5 g5 b5 d6/8 | e5/2 a5 c6 e6 a5/8 | d#6/4 b5 f#5/8'],'brass',['zheng','0.2.4.2.5.4.2.4.',57]);
/* 샤오: 남편의 책을 되찾으러 온 용의 불길 */
R('xiao',{b:164,r:'metal',A:'Dm C Bb A7 Dm F Gm A7',B:'Bb C Am Dm Gm Bb Em7b5 A7'},
['erhu','d6/8 a5/4 d6 | e6/6 c6/2 g5/8 | f6/6 d6/2 a#5/8 | a5/8 c#6/4 e6 | d6/4 f6 a5/8 | c6/6 a5/2 f5/8 | d6/6 a#5/2 g5/8 | e5/12 r/4'],
['strs','d6/4 a#5 f5 a#5 | e6/4 c6 g5 c6 | c6/6 e6/2 a5/8 | f6/12 d6/4 | g5/4 a#5 d6 g6 | f6/6 d6/2 a#5/8 | g5/4 a#5 d6/8 | c#6/12 r/4'],'vln',['grand','0.4.5.4.7.5.4.2.',57]);
/* R사 제 4무리: 쓰러지면 다음 병사가 선다 */
R('rcorp',{b:174,r:'dnb',A:'Fm Fm Db Eb Fm Bbm Db C7',B:'Ab Eb Bbm Fm Db Ab Gb C7'},
['lead','f5/2 f5 g#5 f5 c6/4 g#5 | f5/2 f5 g#5 c6 d#6/8 | c#6/2 c#6 g#5 f5 c#5/8 | d#5/2 g5 a#5 d#6 a#5/8 | f5/2 f5 g#5 f5 c6/4 f6 | c#6/2 a#5 f5 a#5 c#6/8 | g#5/2 c#6 f6 c#6 g#5/8 | g5/4 e5 c5/8'],
['brass','c6/6 g#5/2 d#5/8 | a#5/6 g5/2 d#5/8 | c#6/6 a#5/2 f5/8 | g#5/12 c6/4 | f5/4 g#5 c#6/8 | c6/4 d#6 g#5/8 | a#5/4 f#5 c#5/8 | e5/12 r/4'],'pad',['sq','0.00.0.00.0.00.4',52]);
/* 보라눈물: 여러 세계를 건너는 다섯 박 */
R('purple',{b:144,t:5,r:'five',A:'D#m B F# C# D#m G#m E A#7',B:'B C# A#m D#m G#m D#m E A#7'},
['ther','a#5/12 f#5/8 | d#6/6 b5/2 f#5/12 | c#6/12 a#5/8 | g#5/6 f5/2 c#5/12 | f#5/8 a#5/4 d#6/8 | b5/12 g#5/8 | e5/6 g#5/2 b5/12 | d5/12 r/8'],
['vln','f#5/4 b5 d#6 b5 f#5 | f5/4 g#5 c#6 g#5 f5 | c#6/8 a#5/4 f5/8 | f#5/12 a#5/8 | b5/4 g#5 d#5 g#5 b5 | a#5/4 f#5 d#5 f#5 a#5 | g#5/4 b5 e6 b5/8 | d6/12 a#5/8'],'harp',['cel','0.2.4.5.7.5.4.2.4.5.',57]);
/* 붉은 안개: 도시에서 가장 강했던 사람의 책 */
R('redmist',{b:138,r:'metal',A:'Cm Cm Ab Bb Cm Eb Fm G7',B:'Ab Eb Bb Cm Ab Fm D7 G7',v:.52},
['strs','c6/12 g5/4 | d#6/6 d6/2 c6/8 | c6/12 g#5/4 | f6/6 d6/2 a#5/8 | g6/12 d#6/4 | d#6/6 a#5/2 g5/8 | c6/6 g#5/2 f5/8 | b5/12 r/4'],
['mchor','c5/8 d#5 | a#4/8 g4 | d5/8 f5 | d#5/16 | g#4/8 c5 | c5/8 g#4 | a4/8 d5 | b4/12 r/4',{v:5}],'cello',['brass','0.....0.4.....4.',55]);
/* 푸른잔향: 낫으로 연주하는 추도곡 */
R('blueecho',{b:176,t:3,r:'drive3',A:'Bbm Gb Db Ab Bbm Ebm Gb F7',B:'Gb Ab Fm Bbm Ebm Db C7 F7'},
['piano','f6/4 c#6 a#5 | c#6/4 a#5 f#5 | g#5/4 c#6 f6 | d#6/8 c6/4 | a#5/4 c#6 f6 | f#6/4 d#6 a#5 | c#6/6 a#5/2 f#5/4 | a5/8 r/4'],
['vln','a#5/8 c#6/4 | c6/8 d#6/4 | g#5/8 c6/4 | c#6/12 | f#6/8 d#6/4 | f6/8 c#6/4 | e6/4 a#5 g5 | c6/8 a5/4'],'choir',['grand','0.4.5.7.5.4.',55]);
/* 하나 협회: 정점에 선 해결사들의 엄숙함 */
R('hana',{b:130,r:'march',A:'Dm A7 Dm C F C Bb A7',B:'Bb F Gm Dm Bb C E7 A7'},
['org','d6/4 a5 f5 a5 | c#6/4 a5 e5 g5 | f5/4 a5 d6 f6 | e6/8 c6 | c6/4 a5 f5 c5 | g5/4 c6 e6 c6 | d6/6 c6/2 a#5/8 | a5/12 r/4'],
['brass','a#5/8 d6/4 f6 | c6/8 a5 | a#5/4 g5 d5 g5 | f5/12 a5/4 | d6/8 a#5 | e6/8 c6/4 g5 | g#5/4 b5 e6/8 | c#6/12 r/4'],'horn',['hpsi','0.4.2.4.5.4.2.4.',57]);
/* 뒤틀린 얀: 거꾸로 적힌 지령 */
R('twistyan',{b:160,t:5,r:'five',A:'Bm C Bm F Bm G C F#7',B:'Em Bm C F G Em C F#7'},
['lead','b5/2 r b5 a#5 b5/4 f#5/8 | c6/2 r c6 b5 g5/4 e5/8 | b5/2 r d6 b5 f#5/4 d5/8 | f5/2 r a5 c6 a5/4 f5/8 | d6/2 r b5 f#5 b5/4 d6/8 | g5/2 r b5 d6 b5/4 g5/8 | e5/2 r g5 c6 g5/4 e5/8 | a#5/8 f#5/4 c#5/8'],
['choir','b5/12 g5/8 | f#5/12 d5/8 | g5/12 e5/8 | c6/12 a5/8 | d6/12 b5/8 | g5/12 b5/8 | e5/12 g5/8 | f#5/12 a#5/8',{v:3}],'cel',['mbox','0.4.0.5.0.4.0.7.0.5.',58]);
/* 검지 전령: 자물쇠가 하나씩 풀린다 */
R('indexhigh',{b:124,r:'half',A:'Em C Am B7 Em G F B7',B:'C D Bm Em Am Em F B7'},
['strs','e5/4 g5 b5 e6 | d6/6 c6/2 g5/8 | c6/4 b5 a5 e5 | f#5/12 d#5/4 | g5/4 b5 e6 g6 | d6/6 b5/2 g5/8 | f5/4 a5 c6 f6 | d#6/12 r/4'],
['brass','g5/8 c6 | f#5/8 a5/4 d6 | d6/6 b5/2 f#5/8 | g5/16 | c6/8 a5/4 e5 | b5/8 g5 | a5/6 c6/2 f5/8 | b5/12 r/4'],'choir',['cel','0.0.4.4.2.2.4...',64]);
/* 우제트: 이겼다고 착각하게 만드는 신기루 */
R('udjat',{b:136,t:3,r:'sway3',A:'E F E Dm E Am F E',B:'Am F Dm E Am C F E'},
['flute','b5/6 c6/2 b5/2 g#5 | a5/6 f5/2 c5/4 | e5/2 f5 g#5/4 b5 | a5/6 f5/2 d5/4 | g#5/2 a5 b5/4 e6 | e6/6 c6/2 a5/4 | c6/2 b5 a5/4 f5 | e5/8 r/4'],
['harp','e5/2 a5 c6 e6 c6 a5 | f5/2 a5 c6 f6 c6 a5 | d5/2 f5 a5 d6 a5 f5 | e5/2 g#5 b5 e6 b5 g#5 | a5/2 c6 e6 a6 e6 c6 | g5/2 c6 e6 g6 e6 c6 | a5/4 c6 f5 | g#5/8 b5/4'],'clar',['nylon','0.4.2.5.4.2.',52]);
/* 미래생명: 남은 수명을 계산해 드립니다 */
R('insure',{b:124,r:'strut',sw:.25,A:'Fm C7 Fm Bbm Fm Db G7 C7',B:'Ab Eb Bbm Fm Db Ab G7 C7'},
['hpsi','f5/2 g5 g#5 c6 g#5 g5 f5/4 | e5/2 g5 a#5 c6 a#5 g5 e5/4 | g#5/2 c6 f6 c6 g#5 f5 c5/4 | c#6/2 c6 a#5 f5 c#5/8 | f5/2 g#5 c6 f6 d#6 c6 g#5/4 | c#6/2 g#5 f5 g#5 c#6/8 | b5/2 d6 f6 d6 b5/4 g5 | c6/8 e5/4 r'],
['clar','c6/8 g#5/4 d#5 | g5/8 a#5/4 d#6 | c#6/6 a#5/2 f5/8 | g#5/12 f5/4 | f5/8 g#5/4 c#6 | c6/8 d#6 | d6/4 b5 g5 f5 | e5/12 r/4'],'vibes',['mar','0.2.4.2.0.2.4.5.',56]);
/* 이파리 공방: 한 모금마다 몸이 망가지는 담배 */
R('leaf',{b:116,r:'swing',sw:.55,bs:'upr',A:'Bm9 Em9 F#7 Bm7 GM7 Em7 C#7 F#7',B:'Em7 A7 DM7 GM7 C#m7b5 F#7 Bm7 F#7'},
['sax','f#5/6 d5/2 c#6/8 | b5/6 g5/2 f#5/8 | e5/4 a#5 c#6/8 | d6/6 b5/2 a5/8 | f#5/6 b5/2 d6/8 | b5/4 g5 e5/8 | f5/4 g#5 b5/8 | a#5/8 f#5'],
['clean','d6/3 b5/3 g5/2 e5/8 | c#6/3 g5/3 e5/2 a5/8 | c#6/3 a5/3 f#5/2 d5/8 | b5/8 f#5 | g5/3 b5/3 e6/2 c#6/8 | a#5/3 c#6/3 e6/2 a#5/8 | d6/6 b5/2 a5/8 | c#6/8 e5',{v:4}],'mute',['rhodes','0...2..4....5...',55]);
/* 베이야드: 말을 잃은 기병들의 마지막 돌격 */
R('bayard',{b:170,r:'gallop',A:'Em C G D Em Am C B7',B:'C D Bm Em Am G F#7 B7'},
['horn','b5/6 e5/2 g5/4 b5 | e6/6 c6/2 g5/8 | d6/6 b5/2 g5/8 | a5/12 f#5/4 | e6/6 b5/2 g5/4 e5 | a5/6 b5/2 c6/8 | c6/4 g5 e5/8 | f#5/12 r/4'],
['steel','c6/2 g5 e5 g5 c6/2 g5 e5/4 | d6/2 a5 f#5 a5 d6/2 a5 f#5/4 | b5/2 f#5 d5 f#5 b5/2 d6 b5/4 | g5/2 b5 e6 b5 g5/8 | a5/2 c6 e6 c6 a5/8 | b5/2 d6 g6 d6 b5/8 | a#5/2 c#6 f#6 c#6 a#5/8 | b5/8 d#5'],'whis',['stac','0.000.444.222.44',52]);
/* 1급 해결사 동환: 친구의 부탁 하나로 혼자 왔다 */
R('donghwan',{b:148,r:'metal',A:'F#m D A E F#m Bm D C#7',B:'D E A F#m Bm F#m G#7 C#7'},
['brass','c#5/4 f#5 a5 c#6 | d6/6 a5/2 f#5/8 | c#6/6 b5/2 a5/8 | b5/12 g#5/4 | a5/4 c#6 f#6/8 | d6/6 b5/2 f#5/8 | f#5/4 a5 d6/8 | c#6/12 r/4'],
['vln','a5/8 d6/4 f#6 | g#6/6 e6/2 b5/8 | c#6/8 e6 | a5/12 f#5/4 | b5/8 d6/4 f#6 | c#6/6 a5/2 f#5/8 | c6/4 d#6 g#5/8 | f5/12 r/4'],'piano',['gtr','0.0.4.0.5.0.4.0.',52]);
/* ───── 잔향악단과 마지막 손님 ───── */
/* 필립: 눈물이 굳어 밀랍이 되었다. 우는 아이의 화음이 낮게 돌아온다 */
R('philip',{b:100,r:'ritual',A:'Gm Eb Bb F Gm Cm Eb D7',B:'Eb F Dm Gm Cm Gm Ab D7'},
['org','d6/8 a#5/4 g5 | a#5/12 g5/4 | f5/8 a#5/4 d6 | c6/12 a5/4 | d6/8 a#5/4 d5 | d#5/8 g5/4 c6 | a#5/8 g5 | f#5/12 r/4'],
['choir','g5/8 a#5 | a5/8 c6 | f5/8 a5 | a#5/16 | d#5/8 g5 | d6/8 a#5 | c6/8 g#5 | f#5/12 r/4',{v:3}],'mbox',['strs','0...4...5...4...',50]);
/* 에일린: 머리 대신 톱니를 끼우는 교단의 성가 */
R('eileen',{b:132,t:5,r:'five',A:'Cm Fm G7 Cm Ab Db G7 G7',B:'Fm Cm Ab Eb Fm Db D7 G7'},
['pipe','c6/8 g5/4 d#5/8 | f5/8 g#5/4 c6/8 | b5/8 d6/4 g5/8 | c6/12 g5/8 | d#6/8 c6/4 g#5/8 | c#6/8 g#5/4 f5/8 | d5/8 f5/4 b5/8 | g5/12 r/8'],
['bell','g#5/4 c6 f5 c6 g#5 | g5/4 c6 d#5 c6 g5 | g#5/4 d#5 c6 d#5 g#5 | a#5/4 g5 d#6 g5 a#5 | c6/4 g#5 f5 g#5 c6 | c#6/4 f5 g#5 f5 c#6 | a5/4 f#5 d6 f#5 a5 | b5/12 g5/8'],'mchor',['mar','0.2.0.4.0.2.0.4.0.5.',52]);
/* 그레타: 맛을 봐야 진심을 안다 */
R('greta',{b:118,r:'tango',A:'Gm Gm D7 D7 Cm Gm A7 D7',B:'Eb Bb F Gm Cm Eb A7 D7'},
['cello','g4/6 a4/2 a#4/8 | d5/6 a#4/2 g4/8 | f#4/6 a4/2 c5/8 | d5/12 a4/4 | d#5/6 c5/2 g4/8 | a#4/6 d5/2 g4/8 | c#5/4 e5 a4/8 | f#4/12 r/4'],
['acc','g5/4 a#5 d#6/8 | f5/4 a#5 d6/8 | a5/4 c6 f6/8 | d6/12 a#5/4 | c6/4 g5 d#5/8 | a#5/4 g5 d#5/8 | g5/4 e5 c#6/8 | a5/8 f#5'],'pizz',['pizz','0..4..2.0..4.5..',52]);
/* 목이 셋인 브레멘: 셋의 노래가 한 몸에서 엇갈린다 */
R('bremen2',{b:166,t:3,r:'drive3',A:'Fm Eb Db C7 Fm Bbm Gb C7',B:'Db Eb Cm Fm Bbm Ab Gb C7'},
['brass','c6/2 g#5 f5/4 c6 | a#5/2 g5 d#5/4 a#5 | g#5/2 f5 c#5/4 g#5 | g5/8 e5/4 | f6/2 c6 g#5/4 f5 | c#6/2 a#5 f5/4 c#6 | f#5/2 a#5 c#6/4 f#6 | e6/8 r/4'],
['lead','f5/6 g#5/2 c#6/4 | g5/6 a#5/2 d#6/4 | g5/6 d#5/2 c6/4 | g#5/8 c6/4 | c#6/6 f5/2 a#5/4 | c6/6 g#5/2 d#5/4 | a#5/6 c#6/2 f#5/4 | e5/8 g5/4'],'clar',['sax','0..4..5..4..',52]);
/* 오스왈드: 관객을 무대로 끌어올리는 단장 */
R('oswald',{b:158,r:'march',A:'Am E7 Am D7 F C B7 E7',B:'C G7 C F Dm Am B7 E7'},
['brass','a5/2 g#5 a5 b5 c6/4 a5 | b5/2 a#5 b5 d6 e6/4 g#5 | c6/2 b5 c6 d6 e6/4 a5 | f#5/2 a5 c6 a5 d6/8 | c6/2 b5 c6 a5 f5/8 | g5/2 f#5 g5 c6 e6/8 | d#6/2 b5 a5 f#5 b5/8 | e6/4 b5 g#5 r'],
['acc','e6/4 c6 g5 c6 | d6/4 b5 g5 f5 | e5/4 g5 c6 e6 | f6/8 c6 | d6/4 a5 f5 a5 | c6/4 a5 e5 a5 | b5/4 f#5 d#5 a5 | g#5/8 b5'],'whis',['org','0.4.5.4.0.4.5.4.',52]);
/* 타냐: 포기하지 않는 사람이 좋다 */
R('tanya',{b:156,r:'strut',A:'D#m C# B A#7 D#m F# G#m A#7',B:'B F# C# D#m G#m B F7 A#7'},
['lead','d#5/4 f#5 a#5/2 g#5 f#5/4 | f5/4 g#5 c#6/8 | b5/2 a#5 f#5/4 d#5/8 | d5/4 f5 a#5/8 | a#5/4 d#6 f#6/2 d#6 a#5/4 | c#6/4 a#5 f#5/8 | b5/2 g#5 d#5/4 g#5/8 | a#5/12 r/4'],
['brass','d#5/4 f#5 b5/8 | c#6/6 a#5/2 f#5/8 | g#5/4 f5 c#6/8 | a#5/12 d#6/4 | b5/4 d#6 g#5/8 | f#5/6 b5/2 d#6/8 | c6/4 a5 f5/8 | d6/12 r/4'],'horn',['grand','0..0..4.0..0.4.5',51]);
/* 재헌: 죽은 딸에게 들려주는 자장가 */
R('jaeheon',{b:138,t:3,r:'waltz',A:'C#m G#7 C#m F#m A E D G#7',B:'A B E C#m F#m C#m D#7 G#7'},
['piano','e6/6 d#6/2 c#6/4 | c6/4 d#6 g#5 | c#6/4 g#5 e5 | f#5/8 a5/4 | e5/4 a5 c#6 | b5/8 g#5/4 | a5/4 f#5 d5 | c5/8 r/4'],
['vln','c#6/8 e6/4 | d#6/8 b5/4 | g#5/6 b5/2 e6/4 | c#6/12 | a5/8 f#5/4 | g#5/8 c#6/4 | g5/4 a#5 d#6 | c6/8 g#5/4'],'mbox',['harp','0.2.4.7.5.4.',52]);
/* 엘레나: 오래된 성에서 울리는 갈증 */
R('elena',{b:110,r:'half',A:'Bm G Em F#7 Bm D C F#7',B:'G A F#m Bm Em Bm C F#7'},
['vln','f#5/8 b5/4 d6 | d6/6 b5/2 g5/8 | g5/8 e5/4 b5 | a#5/12 c#6/4 | d6/8 f#6/4 b5 | a5/6 f#5/2 d5/8 | e6/6 c6/2 g5/8 | f#5/12 r/4'],
['pipe','b5/8 d6 | c#6/8 e6 | a5/8 c#6 | d6/12 b5/4 | g5/8 b5/4 e6 | d6/8 f#5 | g5/8 e5/4 c6 | c#6/12 r/4'],'choir',['hpsi','0.4.5.4.7.5.4.2.',52]);
/* 플루토: 그림자를 받고 써 주는 계약서 */
R('pluto',{b:150,r:'tango',A:'G#m D#7 G#m C#m E B A D#7',B:'C#m F# B E A#m7b5 D#7 G#m D#7'},
['hpsi','g#5/3 a#5/3 b5/2 g#5/4 d#5 | g5/3 a#5/3 c#6/2 a#5/4 g5 | b5/3 d#6/3 g#6/2 d#6/4 b5 | c#6/3 g#5/3 e5/2 c#5/8 | g#5/3 b5/3 e6/2 b5/4 g#5 | f#5/3 b5/3 d#6/2 b5/8 | a5/3 c#6/3 e6/2 c#6/4 a5 | d#6/4 a#5 g5 r'],
['clar','e5/6 g#5/2 c#6/8 | c#6/6 a#5/2 f#5/8 | d#5/4 f#5 b5/8 | g#5/12 b5/4 | c#6/6 a#5/2 e5/8 | g5/4 a#5 c#6/8 | b5/6 g#5/2 d#5/8 | a#5/8 g5'],'acc',['pizz','0.0.4.2.0.0.5.4.',51]);
/* 아르갈리아(지휘자): 푸른잔향의 곡이 악단 전체의 합주로 커진다 */
R('argalia',{b:184,t:3,r:'drive3',A:'Cm Ab Eb Bb Cm Fm Db G7',B:'Ab Bb Gm Cm Fm Eb D7 G7',v:.52},
['vln','g6/6 d#6/2 c6/4 | d#6/6 c6/2 g#5/4 | a#5/4 d#6 g6 | f6/8 d6/4 | d#6/4 g6 c6 | c6/6 f6/2 g#6/4 | f6/4 c#6 g#5 | b5/8 r/4'],
['piano','c6/2 d#6 g#6 d#6 c6 g#5 | d6/2 f6 a#6 f6 d6 a#5 | a#5/2 d6 g6 d6 a#5 g5 | c6/2 d#6 g6 d#6 c6 g5 | g#5/2 c6 f6 c6 g#5 f5 | g5/2 a#5 d#6 a#5 g5 d#5 | a5/2 d6 f#6 d6 a5 f#5 | b5/2 d6 g6 d6 b5 g5',{v:3}],'horn',['brass','0.....4.....',52]);
/* 조율자 제나: 도시의 규칙이 내려다본다 */
R('zena',{b:116,r:'half',A:'Em F Em D#7 Em C F B7',B:'Am Em F C Am F F#7 B7'},
['pipe','b5/12 e6/4 | c6/12 a5/4 | g5/12 b5/4 | a#5/12 g5/4 | e6/12 b5/4 | g5/8 c6 | f6/8 c6/4 a5 | d#6/12 r/4'],
['mchor','a4/8 c5 | b4/8 e5 | a4/8 f5 | g4/8 e5 | c5/8 e5 | a4/8 c5 | a#4/8 c#5 | b4/12 r/4',{v:5}],'choir',['bell','0...0...7...4...',52],[['sbass','b',{B:'r.......r.......'},{v:0,c:30}]]);
/* 뀽뀽이: 책을 뜯는 것이 즐거운 사냥꾼의 노래 */
R('hunter',{b:162,r:'strut',sw:.3,A:'D Bb D Bb Gm D E7 A7',B:'G Gm D Bm Bb F Em7b5 A7'},
['glock','d5/2 f#5 a5/4 f#5/2 a5 d6/4 | f5/2 a#5 d6/4 a#5/8 | a5/2 d6 f#6/4 d6/2 a5 f#5/4 | d6/2 a#5 f5/4 d5/8 | g5/2 a#5 d6/4 a#5/2 g5 d5/4 | f#5/2 a5 d6/4 a5/8 | g#5/2 b5 e6/4 b5/2 g#5 e5/4 | a5/4 c#6 e5 r'],
['flute','b5/6 d6/2 g5/8 | a#5/6 d6/2 g5/8 | a5/4 f#5 d5/8 | f#5/12 b5/4 | d6/6 a#5/2 f5/8 | c6/6 a5/2 f5/8 | a#5/4 g5 e5/8 | c#6/8 a5'],'mbox',['pizz','0.4.2.4.0.4.5.4.',57]);
}
/* 다르게 흘러간 이야기의 강적. 가치우: 혼자 문을 지키는 사람의 무겁고 곧은 걸음 / 발톱: 명령대로만 움직이는 하얀 집행자 */
{const K=Score.K;
K('b_jiaqiu',{b:112,r:'taiko',A:'Dm Dm C Dm Bb C Gm A7',B:'F C Dm Bb Gm Dm Em7b5 A7',m:['erhu','d5/8 a5 | f5/6 e5/2 d5/8 | g5/8 e5/4 c5 | d5/16 | f5/8 d5/4 a#4 | e5/6 g5/2 c6/8 | a#5/8 g5/4 d5 | c#5/12 r/4',{v:4}],
 n:['brass','a5/8 c6 | g5/12 e5/4 | f5/8 a5 | a#5/6 a5/2 f5/8 | d5/8 g5 | a5/12 f5/4 | g5/8 a#5 | a5/12 r/4',{v:2}],k:['pipa'],a:['koto','0.0.4.0.0.2.4.0.',60],h:'mchor'});
K('b_claw',{b:132,t:5,r:'five',A:'C#m C#m D C#m G#m A D G#7',B:'A E D C#m F#m C#m D G#7',m:['org','c#5/8 e5/4 g#5/8 | c#5/8 g#4/4 c#5/8 | d5/8 f#5/4 a5/8 | g#5/20 | b4/8 d#5/4 g#5/8 | a5/12 e5/8 | f#5/8 d5/4 a4/8 | c5/20',{v:2}],
 n:['strs','c#6/12 a5/8 | b5/12 g#5/8 | a5/8 f#5/4 d5/8 | e5/20 | c#6/8 a5/4 f#5/8 | g#5/12 e5/8 | f#5/12 a5/8 | g#5/20',{v:3}],k:['bell'],a:['piano','0.4.0.4.0.5.4.0.4.5.',58],amb:['clock']});
Score.BOSS.wf_jiaqiu='b_jiaqiu';Score.BOSS.wf_claw='b_claw'}
/* 거울 너머의 두 장. 아무 것도 없는: 남의 목소리로 문을 두드리는 괴물 / 게부라: 이번에는 늦지 않으려는 수호자
   책 속의 14호: 넷에서 끊기는 시계 / 밀레나: 일곱까지 세는 사람(7박) / 막스: 태우지 못한 편지의 왈츠 */
{const K=Score.K;
K('b_nothing',{b:124,r:'half',A:'Cm Cm Db Cm Fm Ab G7 G7',B:'Ab Gm Fm Eb Db Cm D7 G7',m:['ther','c5/8 d#5/4 c5 | g5/12 r/4 | c#5/8 f5/4 g#5 | g5/12 r/4 | f5/6 g#5/2 c6/8 | d#6/6 c6/2 g#5/8 | b5/8 g5/4 f5 | d5/12 r/4',{v:3}],
 n:['choir','c5/8 d#5 | a#4/8 d5 | g#4/8 f5 | g5/12 d#5/4 | f5/8 c#5 | d#5/8 c5 | f#5/8 a5 | g5/12 r/4',{v:4}],k:['cello'],a:['pizz','0.....0...0...0.',48],h:'mchor',x:[['dr','d',{AB:'n:x.x.x.x.x.x.x...'},{v:2,f:0}]]});
K('b_mgebura',{b:172,r:'metal',A:'Em Em C D Em G Am B7',B:'C D G Em Am C F#m7b5 B7',m:['brass','e5/6 g5/2 b5/8 | e6/8 d6/4 b5 | c6/6 b5/2 g5/8 | a5/12 f#5/4 | g5/6 b5/2 e6/8 | d6/8 b5/4 g5 | c6/4 b5 a5/8 | b5/12 r/4'],
 n:['strs','g5/8 e5 | f#5/8 a5 | b5/12 g5/4 | g5/8 b5 | c6/8 a5 | g5/8 e5 | a5/4 c6 f#5/8 | d#5/12 r/4',{v:2}],k:['horn'],a:['stac','0.0.4.0.0.4.5.4.',52],h:'mchor'});
K('b_fourteen',{b:120,r:'elec',A:'Am F Dm E7 Am C Dm E7',B:'F G Em Am Dm F Bm7b5 E7',m:['piano','a5/2 c6 e6 c6 a5/4 r | f5/2 a5 c6 a5 f5/4 r | d5/2 f5 a5 f5 d6/4 r | g#5/2 b5 e6 b5 g#5/4 r | a5/2 c6 e6 g6 e6/4 c6 | g5/2 c6 e6 c6 g5/8 | f5/2 a5 d6 a5 f5/8 | e5/4 g#5 b5 r'],
 n:['vln','c6/8 a5 | b5/8 d6 | b5/6 g5/2 e5/8 | c6/12 r/4 | a5/8 f5 | c6/8 a5 | d6/6 b5/2 f5/8 | e5/12 r/4'],k:['mbox'],a:['cel','0.4.5.4.0.......',57],h:'choir',amb:['clock']});
K('b_milena',{b:148,t:7,r:'seven',A:'G D Em C G Bm C D',B:'Em Bm C G Am G F#7 D7',m:['clar','d5/4 g5 b5 a5 g5/8 d5/4 | f#5/4 a5 d6 c6 a5/12 | g5/4 b5 e6 d6 b5/8 g5/4 | e5/4 g5 c6 b5 g5/12 | b5/4 d6 g6 f#6 d6/8 b5/4 | f#5/4 b5 d6 c#6 b5/12 | e5/4 g5 c6 e6 d6/8 c6/4 | a5/4 d6 f#5 a5 d5/12',{v:2}],
 n:['strs','b5/12 g5/16 | f#5/12 d6/16 | e6/12 c6/16 | d6/20 r/8 | c6/12 a5/16 | b5/12 g5/16 | a#5/12 c#6/16 | a5/20 r/8',{v:2}],k:['flute'],a:['mar','0.4.5.4.0.4.5.0.4.5.4.7.5.4.',55]});
K('b_max',{b:132,t:3,r:'waltz',A:'F#m D Bm C#7 F#m A Bm C#7',B:'D E C#m F#m Bm D G#m7b5 C#7',m:['vln','c#6/8 a5/4 | f#5/8 a5/4 | d6/8 b5/4 | g#5/12 | a5/4 c#6 f#6 | e6/8 c#6/4 | d6/4 b5 f#5 | f5/8 r/4'],
 n:['acc','f#5/8 a5/4 | g#5/8 b5/4 | e5/8 g#5/4 | a5/12 | f#5/4 b5 d6 | c#6/8 a5/4 | b5/4 g#5 d5 | c#5/12'],k:['piano'],a:['harp','0.4.7.5.4.2.',54]});
Object.assign(Score.BOSS,{mb_nothing:'b_nothing',mb_gebura:'b_mgebura',ru_self:'b_fourteen',ru_milena:'b_milena',ru_max:'b_max'})}
/* 갈래 이야기의 강적 8곡 */
{const K=Score.K;
/* 선장이 된 이스마엘: 노를 젓는 박자에 맞춘 뱃노래가 점점 명령처럼 굳는다 */
K('b_wfishm',{b:104,r:'taiko',A:'Am G F E Am Dm Bdim E',B:'F C G Am Dm Am E E',m:['strs','a4/8 e5 | d5/6 b4/2 g4/8 | c5/8 a4/4 f4 | g#4/12 b4/4 | c5/8 e5/4 a5 | f5/6 e5/2 d5/8 | d5/8 f5 | e5/12 r/4',{v:4}],n:['choir','a5/12 g5/4 | e5/16 | d5/8 b4 | c5/16 | f5/8 d5 | e5/8 c5 | b4/8 d5 | g#4/12 r/4',{v:3}],k:['bell'],a:['cello','0...4...0...5...',58],h:'mchor'});
/* 연기에 잠긴 모제스: 느린 재즈. 곰방대 연기처럼 끝음이 흐려진다 */
K('b_wfmoses',{b:96,r:'strut',sw:.3,A:'Cm Fm Cm G7 Ab Fm Dm7b5 G7',B:'Eb Bb Ab G7 Cm Fm G7 G7',m:['flute','g4/6 c5/2 d#5/8 | f5/6 d#5/2 c5/8 | g5/8 d#5/4 c5 | b4/12 d5/4 | c5/6 d#5/2 g#5/8 | f5/8 c5 | d5/6 f5/2 g#5/8 | g5/12 r/4',{v:4}],n:['brass','a#5/8 g5 | f5/12 d5/4 | d#5/8 c5 | b4/16 | c5/8 d#5/4 g5 | g#5/8 f5 | d5/8 f5 | b4/12 r/4',{v:2}],k:['piano'],a:['piano','0..4..5.0..4..5.',56]});
/* 거울 속의 이상: 앞뒤로 접히는 가락. 뒷마디가 앞마디를 거꾸로 되짚는다 */
K('b_wfys',{b:118,t:5,r:'five',A:'Bm G A F#m Em Bm C# F#7',B:'D A G Bm Em G C# F#7',m:['piano','b4/4 d5 f#5 b5/8 | b5/4 g5 d5 b4/8 | a4/4 c#5 e5 a5/8 | a5/4 f#5 c#5 a4/8 | g4/4 b4 e5 g5/8 | f#5/4 d5 b4 f#4/8 | g#4/4 c#5 f5 g#5/8 | a#5/20',{v:3}],n:['glock','f#5/12 d5/8 | e5/12 c#5/8 | d5/12 b4/8 | b4/20 | g5/12 e5/8 | d5/12 b4/8 | c#5/12 f5/8 | f#5/20',{v:3}],k:['bell'],a:['piano','0.4.5.4.0.0.5.4.5.0.',54]});
/* 다시 카드를 쥔 힌들리: 판이 커질수록 빨라지는 술집 음악 */
K('b_wfhind',{b:152,t:7,r:'seven',A:'Dm A7 Dm Gm Dm Bb E7 A7',B:'F C Gm Dm Bb Gm E7 A7',m:['brass','d5/4 f5 a5/6 | g5/4 e5 c#5/6 | d5/4 a4 d5/6 | a#5/4 g5 d5/6 | f5/4 a5 d6/6 | c6/4 a#5 f5/6 | e5/4 g#5 b5/6 | a5/10 r/4',{v:3}],n:['strs','a5/8 c6/6 | g5/8 e5/6 | a#5/8 g5/6 | f5/14 | d5/8 f5/6 | g5/8 a#5/6 | g#5/8 e5/6 | c#5/10 r/4',{v:3}],k:['piano'],a:['piano','0.4.5.0.4.5.4.',58]});
/* 가장 오래 굶은 이발사: 삐걱거리는 왈츠. 가위 소리처럼 끊긴다 */
K('b_wfbarb',{b:138,t:3,r:'waltz',A:'Gm D7 Gm Cm Eb Bb A7 D7',B:'Bb F Cm Gm Eb Cm A7 D7',m:['strs','g4/4 a#4 d5 | f#5/8 d5/4 | g5/4 d5 a#4 | c5/8 d#5/4 | g5/4 a#5 g5 | f5/8 d5/4 | c#5/4 e5 g5 | f#5/8 r/4',{v:4}],n:['mbox','d5/8 f5/4 | c5/8 a4/4 | d#5/8 c5/4 | a#4/12 | g5/8 d#5/4 | c5/8 g5/4 | e5/8 c#5/4 | d5/8 r/4',{v:4}],k:['org'],a:['pizz','0...4.5.4.5.',58]});
/* 칼을 멈추지 못하는 료슈: 자장가가 칼춤으로 바뀐다 */
K('b_wfryo',{b:126,r:'taiko',A:'Em C D Bm Em Am F#7 B7',B:'G D Am Em C Am F#7 B7',m:['erhu','e5/8 g5/4 b5 | a5/6 g5/2 e5/8 | f#5/8 a5/4 d5 | b4/12 d5/4 | e5/4 g5 b5/8 | c6/6 b5/2 a5/8 | a#5/8 e5 | d#5/12 r/4',{v:4}],n:['mbox','b5/8 d6 | a5/12 f#5/4 | c6/8 a5 | g5/16 | e5/8 g5/4 c6 | a5/8 e5 | c#5/8 e5 | d#5/12 r/4',{v:5}],k:['pipa'],a:['koto','0.4.5.4.0.4.5.0.',58]});
/* 도끼를 놓지 않은 로쟈: 눈길을 혼자 걷는 무거운 걸음 */
K('b_wfrod',{b:100,r:'taiko',A:'F#m D Bm C#7 F#m E D C#7',B:'A E Bm F#m D Bm C#7 C#7',m:['cello','f#4/8 a4/4 c#5 | d5/12 c#5/4 | b4/8 d5/4 f#5 | f5/16 | f#5/8 c#5/4 a4 | g#4/8 b4 | a4/8 f#4 | f4/12 r/4',{v:6}],n:['choir','c#5/16 | b4/8 g#4 | d5/16 | c#5/8 a4 | f#5/16 | d5/8 b4 | f5/8 g#5 | c#5/12 r/4',{v:4}],k:['bell'],a:['strs','0.......4...5...',56],h:'mchor'});
/* 이름을 부르는 하얀 사람: 안개 속의 노 젓는 소리와 끊어지는 가락 */
K('b_wfquee',{b:88,r:'strut',A:'Dm C Bb A Dm Gm Em7b5 A7',B:'F C Gm Dm Bb Gm A7 A7',m:['flute','d5/6 r/2 f5/4 r | e5/6 r/2 c5/4 r | d5/4 r a#4/6 r/2 | a4/12 r/4 | f5/6 r/2 a5/4 r | g5/8 d5/4 r | e5/6 r/2 g5/4 r | c#5/12 r/4',{v:5}],n:['choir','a5/12 f5/4 | g5/16 | a#5/8 g5 | f5/16 | d5/12 f5/4 | g5/8 d5 | e5/16 | c#5/12 r/4',{v:4}],k:['bell'],a:['cello','0.....4.0.....5.',56],h:'mchor'});
/* 벽을 다시 그리는 소냐: 처음부터 다시 시작하는 짧은 가락. 네 마디마다 같은 자리로 돌아온다 */
K('b_wfsonya',{b:112,r:'strut',A:'Em C G D Em C Am B7',B:'G D C Em Am C F#7 B7',m:['cel','e5/4 g5 b5 g5 | e5/4 g5 c6 g5 | d5/4 g5 b5 d6 | a5/8 f#5 | e5/4 g5 b5 e6 | d6/8 c6 | c6/4 b5 a5 e5 | d#5/12 r/4',{v:3}],n:['strs','b5/12 a5/4 | g5/16 | b5/8 d6 | a5/16 | g5/12 e5/4 | c6/8 g5 | a5/8 e5 | f#5/12 r/4',{v:3}],k:['glock'],a:['piano','0.4.5.4.0.4.5.4.',56],h:'choir'});
/* 망치를 쥔 싱클레어: 성탄절 종소리 위에 못을 박는 박자가 겹친다 */
K('b_wfsinc',{b:136,r:'taiko',A:'Gm Eb Cm D7 Gm Bb EbM7 D7',B:'Bb F Gm Eb Cm Gm A7 D7',m:['brass','g4/4 a#4 d5 g5 | d#5/8 a#4 | c5/4 d#5 g5 c5 | d5/12 f#4/4 | g5/4 d5 a#4 g4 | f5/8 d5 | g5/6 d#5/2 a#4/8 | f#4/12 r/4',{v:4}],n:['choir','d5/16 | g5/8 d#5 | g5/16 | f#5/8 a5 | a#5/16 | f5/8 a#5 | d5/8 g5 | a5/12 r/4',{v:4}],k:['bell'],a:['stac','0.0.5.0.4.0.5.0.',55],h:'mchor'});
/* 상패를 지키는 동랑: 농장에서 부르던 노래가 물속에서 늘어진다 */
K('b_wfdrang',{b:94,t:3,r:'waltz',A:'D Bm G A D F#m Em A7',B:'Bm F#m G D Em Bm E7 A7',m:['clar','f#5/8 a5/4 | b5/8 f#5/4 | g5/4 b5 d6 | c#6/8 a5/4 | f#5/4 e5 d5 | c#5/8 f#5/4 | g5/4 e5 b4 | c#5/8 r/4',{v:4}],n:['strs','a5/12 | d6/8 b5/4 | b5/12 | e5/8 a5/4 | d5/12 | a5/8 f#5/4 | b5/8 g5/4 | a5/8 r/4',{v:3}],k:['mbox'],a:['harp','0.4.5.4.5.4.',54],h:'choir'});
/* 왕관을 쓴 히스클리프: 벼락을 기다리는 북. 마왕의 곡보다 빠르고 거칠다 */
K('b_wfheath',{b:158,r:'elec',A:'Dm Bb C A7 Dm F Gm A7',B:'F C Dm Bb Gm Dm E7 A7',m:['strs','d5/2 f5 a5/4 d6 a5 | a#5/4 f5 d5/8 | c5/2 e5 g5/4 c6 g5 | a5/12 c#5/4 | d6/4 a5 f5 d5 | c6/8 a5 | a#5/4 g5 d5 g5 | e5/12 r/4',{v:4}],n:['brass','a5/8 f5 | d5/16 | g5/8 e5 | c#5/16 | f5/8 a5 | f5/8 c5 | d5/8 a#4 | c#5/12 r/4',{v:3}],k:['horn'],a:['stac','0.0.4.0.5.0.4.0.',55],h:'mchor'});
/* 막을 내리지 않는 산손: 끝날 듯하다가 처음으로 돌아가는 회전목마 */
K('b_wfsanson',{b:166,t:3,r:'waltz',A:'A E F#m D A Bm E7 E7',B:'D A E F#m D A B7 E7',m:['acc','c#6/4 e6 c#6 | b5/8 g#5/4 | a5/4 c#6 f#6 | d6/8 a5/4 | e6/4 c#6 a5 | b5/4 d6 f#6 | e6/8 d6/4 | b5/8 r/4',{v:3}],n:['mbox','e5/8 a5/4 | g#5/12 | f#5/8 c#6/4 | a5/12 | c#5/8 e5/4 | d5/8 f#5/4 | g#5/8 b5/4 | d5/8 r/4',{v:3}],k:['org'],a:['pizz','0...4.5.4.5.',57]});
/* 그날의 발렌치나: 빗소리에 맞춘 행진곡. 술에 취하기 전의 곧은 박자 */
K('b_wfvalen',{b:128,r:'taiko',A:'Cm Ab Eb Bb Cm Fm Ab G7',B:'Eb Bb Fm Cm Ab Eb D7 G7',m:['horn','c5/4 c5/2 d#5 g5/8 | c5/6 d#5/2 g#5/8 | g5/8 a#5/4 g5 | f5/12 d5/4 | d#5/4 g5 c6/8 | g#5/6 g5/2 f5/8 | d#5/8 c5 | b4/12 r/4',{v:4}],n:['erhu','g5/16 | d#5/8 g#5 | a#5/16 | d5/8 f5 | g5/8 d#5 | c6/8 g#5 | g#5/8 d#5 | g5/12 r/4',{v:3}],k:['strs'],a:['cello','0...4.0.5...4.0.',57],h:'mchor',amb:['rain']});
/* 노을을 지키는 뫼르소: 음이 바뀌지 않는 듯 아주 느리게 내려가는 가락 */
K('b_wfmeur',{b:82,r:'strut',A:'FM7 Em7 Dm7 C FM7 G Am E7',B:'Am G F C Dm Am Bm7b5 E7',m:['cello','a5/12 g5/4 | g5/12 e5/4 | f5/12 d5/4 | e5/16 | a5/8 c6 | b5/8 g5 | a5/12 e5/4 | g#5/12 r/4',{v:4}],n:['flute','c6/16 | b5/12 d6/4 | a5/16 | g5/12 c6/4 | e6/8 c6 | d6/16 | c6/8 a5 | b5/12 r/4',{v:3}],k:['piano'],a:['piano','0..4..5.4..5..4.',55],h:'choir'});
/* 목표에 쫓기는 보살 치킨 사장: 주문 종이 울릴 때마다 빨라지는 장사 음악 */
K('b_wfposal',{b:156,r:'strut',A:'F D7 Gm C7 F Dm G7 C7',B:'Bb C Am Dm Gm Bb G7 C7',m:['clar','f5/4 a5 c6 a5 | f#5/4 a5 d6/8 | g5/4 a#5 d6 a#5 | g5/8 e5 | a5/4 c6 f6 c6 | d6/8 a5 | b5/4 g5 f5 d5 | e5/12 r/4',{v:3}],n:['brass','d6/8 a#5 | c6/8 g5 | e5/4 a5 c6 a5 | f5/16 | a#5/8 d6 | f5/8 a#5 | b5/8 d6 | c6/12 r/4',{v:3}],k:['piano'],a:['pizz','0.4.5.4.0.4.5.4.',56]});
/* 썰매를 모는 도도루: 방울 소리와 내리막. 성탄절 노래처럼 시작해서 점점 급해진다 */
K('b_wfdodo',{b:170,r:'half',A:'G Em C D G Bm Am D7',B:'Em Bm C G Am Em A7 D7',m:['glock','b5/4 b5 b5/8 | g5/4 b5 e6/8 | e6/4 d6 c6 g5 | a5/12 d5/4 | b5/4 d6 g6 d6 | f#5/8 b5 | c6/4 a5 e5 a5 | f#5/12 r/4',{v:3}],n:['strs','g5/8 e5 | d5/8 f#5 | e5/4 g5 c6/8 | b5/16 | a5/8 c6 | b5/8 g5 | c#6/8 e5 | d5/12 r/4',{v:4}],k:['bell'],a:['stac','0.0.4.0.5.0.4.0.',56]});
/* 스승의 칼을 든 앵두: 느린 북과 해금. 한 마디씩 숨을 고르고 벤다 */
K('b_wfaeng',{b:92,r:'taiko',A:'Bm G Em F#7 Bm D C#m7b5 F#7',B:'D A Bm G Em Bm C#7 F#7',m:['erhu','f#5/8 b5 | d6/6 b5/2 g5/8 | e5/8 g5/4 b5 | a#5/12 f#5/4 | b5/8 d6/4 f#6 | e6/6 d6/2 a5/8 | g5/8 e5 | f#5/12 r/4',{v:3}],n:['flute','a5/8 f#5 | e5/12 c#6/4 | d6/8 b5 | b5/16 | g5/8 b5 | f#5/12 d5/4 | f5/8 g#5 | a#5/12 r/4',{v:4}],k:['bell'],a:['koto','0...4...5...4...',56]});
/* T사 대표 허버트: 톱니가 맞물리는 듯한 일곱 박자. 종소리가 자꾸 끊긴다 */
K('b_wfherb',{b:144,t:7,r:'seven',A:'Cm G7 Ab Eb Fm Cm D7 G7',B:'Eb Bb Fm Cm Ab Eb D7 G7',m:['cel','c5/4 d#5 g5/6 | f5/4 d5 b4/6 | c5/4 g#5 d#5/6 | g5/10 r/4 | g#5/4 f5 c5/6 | d#5/4 g5 c6/6 | a5/4 f#5 d5/6 | b4/10 r/4',{v:4}],n:['brass','a#5/8 g5/6 | f5/8 d5/6 | c6/8 g#5/6 | g5/14 | d#5/8 g#5/6 | a#5/8 g5/6 | f#5/8 c6/6 | b5/10 r/4',{v:2}],k:['mbox'],a:['piano','0.4.5.0.4.5.4.',56],amb:['clock']});
/* 투서를 꾸민 한호배: 붓이 멈추지 않는 가야금. 웃는 듯한 가락 밑에 낮은 북이 깔린다 */
K('b_wfhanho',{b:114,r:'taiko',A:'Em Am B7 Em C Am F#7 B7',B:'G D Am Em C G F#7 B7',m:['koto','e5/4 g5 b5 g5 | a5/4 c6 e5/8 | d#5/4 f#5 a5 f#5 | g5/12 e5/4 | c6/4 b5 g5 e5 | a5/8 e5 | a#5/4 c#6 e5 a#5 | b5/12 r/4',{v:3}],n:['erhu','b5/8 d6 | a5/16 | c6/8 a5 | g5/12 b5/4 | e5/8 g5 | d6/8 b5 | c#6/8 a#5 | d#5/12 r/4',{v:3}],k:['pipa'],a:['cello','0...4.0.5...4.0.',58]});
/* 가면을 쓴 에즈라: 밝은 가락이 멈추지 않는다. 뒤에서 낮은 합창이 우는 소리를 낸다 */
K('b_wfezra',{b:132,r:'strut',A:'C Am F G7 C E7 Am G7',B:'Am Em F C Dm Am D7 G7',m:['mbox','e5/4 g5 c6 g5 | e5/4 a5 c6/8 | f5/4 a5 c6 a5 | b5/12 g5/4 | e5/4 g5 c6 e6 | d6/8 b5 | c6/4 a5 e5 a5 | g5/12 r/4',{v:4}],n:['choir','c5/16 | b4/16 | a4/8 c5 | g4/16 | f4/8 a4 | e5/16 | f#5/8 d5 | b4/12 r/4',{v:6}],k:['acc'],a:['pizz','0.4.5.4.0.4.5.4.',55],h:'mchor'});
/* 하얀 책의 앤젤라: 책장을 넘기는 피아노. 같은 두 마디가 조금씩 다르게 되풀이된다 */
K('b_wfangel',{b:108,t:3,r:'waltz',A:'Dm Bb Gm A7 Dm F Em7b5 A7',B:'F C Bb Dm Gm Dm E7 A7',m:['piano','d5/4 f5 a5 | d5/4 f5 a#5 | d5/4 g5 a#5 | c#5/8 e5/4 | d5/4 f5 d6 | c6/8 a5/4 | a#5/4 g5 e5 | c#5/8 r/4',{v:4}],n:['choir','a5/12 | g5/12 | f5/8 a#5/4 | a5/12 | a#5/8 g5/4 | f5/12 | g#5/8 b5/4 | a5/8 r/4',{v:3}],k:['org'],a:['harp','0.4.5.7.5.4.',54],h:'choir'});
Object.assign(Score.BOSS,{wf_posal:'b_wfposal',wf_dodoru:'b_wfdodo',wf_aeng:'b_wfaeng',wf_herb:'b_wfherb',wf_hanho:'b_wfhanho',wf_ezra:'b_wfezra',wf_angel:'b_wfangel'});
Object.assign(Score.BOSS,{wf_ishm:'b_wfishm',wf_moses:'b_wfmoses',wf_ysmir:'b_wfys',wf_hind:'b_wfhind',wf_barb:'b_wfbarb',wf_ryoshu:'b_wfryo',wf_rodya:'b_wfrod',wf_quee:'b_wfquee',wf_sonya:'b_wfsonya',wf_sinc:'b_wfsinc',wf_drang:'b_wfdrang',wf_heath:'b_wfheath',wf_sanson:'b_wfsanson',wf_valen:'b_wfvalen',wf_meur:'b_wfmeur'})}
