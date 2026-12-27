/* 직책의 서열. 같은 소속 안에서는 윗사람이 늘 더 세고, 같은 직책이면 누가 입어도 같은 급이다.
   급은 14번의 자리와 같은 잣대(1 말단, 2 중견, 3 간부, 4 우두머리, 5 거두)를 쓰고, .5는 그 사이다 */
const IDT={};
{const w={yi:'yisang',fa:'faust',dq:'donqui',ry:'ryoshu',me:'meur',hl:'honglu',he:'heath',is:'ishmael',ro:'rodya',si:'sinclair',ou:'outis',gr:'gregor'};
for(const l of `
1:yi1 ry1 me1 gr1 hl2 he1 is1 ro3 si1 fa4 is4 he2 ry2 is2 ro1 fa2 me2 gr3 gr2 he4 hl4 hl5
1.5:ry5 hl1 he11 ro5 yi9 me14 ou4 fa1 hl3 me5 ro4 dq7 me3 si11 dq3 is3 si3 ry4 hl13 me4 si2
2:he3 fa6 yi4 hl12 ro7 ry3 is6 fa3 gr6 ou3 dq1 dq6 ou5 yi6 fa8 dq4 si6 ou1 dq2 ro2 yi2 is7 si4 ou6 he7 yi5 fa7 ry9 gr10 fa15 si9 dq15 si15 he10 si12 gr5 hl11 hl10
2.5:yi8 dq5 ry7 dq12 ry10 ro11 si13 ou11 gr11 yi15 ry15 hl9 is16 ro16 yi16 fa10 is14 gr14 ry8 ou8 dq8 ro6 is15 gr16 yi10 ry13 he6 ou7 hl7 gr7
3:me9 ro8 yi11 is9 si5 fa12 si8 dq10 me10 hl8 he8 ro9 si10 me6 ry11 yi12 ou9 he12 is10 gr4 dq14 is12 gr15 ou15 hl14 fa9 yi3 ou13 yi7 ou2 gr8 dq13 fa13 ou12 ry6 ry12 is11 gr12 me7 hl15 he5 is5 ro13 me13 dq11 ro12 gr13
3.5:yi13 fa11 me15 he13 fa5 si7 is8 dq9 me12 ro10 ou10 gr9 si17
4:ro14 he14 me8 me11 he9 hl16 si16 he16 fa14 he15 is13 si14 ry14
5:yi14 hl6 ro15 ou14`.trim().split('\n')){const[t,s]=l.split(':');for(const k of s.split(' ')){const i=k.search(/\d/),id=w[k.slice(0,i)]+'_'+k.slice(i);if(IDT[id])throw Error('급 겹침 '+id);IDT[id]=+t}}}
/* 급에 맞는 세기가 되도록 기술의 기본 위력과 체력에 얹는 몫. test/rankfix.js 가 잰 값 */
const IDADJ={donqui_1:5,donqui_2:-2,donqui_3:4,donqui_4:1,donqui_5:-1,donqui_6:5,donqui_7:4,donqui_8:9,donqui_9:10,donqui_10:12,donqui_11:7,donqui_13:2,donqui_14:2,donqui_15:-2,faust_1:-5,faust_2:-8,faust_3:1,faust_4:-6,faust_5:12,faust_6:2,faust_7:-2,faust_8:-4,faust_9:2,faust_10:10,faust_11:5,faust_12:8,faust_13:2,faust_14:13,faust_15:4,gregor_1:3,gregor_2:3,gregor_3:2,gregor_4:9,gregor_5:5,gregor_6:7,gregor_7:9,gregor_8:5,gregor_9:13,gregor_10:3,gregor_11:8,gregor_12:12,gregor_13:11,gregor_14:5,gregor_15:13,gregor_16:12,heath_2:6,heath_3:10,heath_4:3,heath_5:14,heath_6:12,heath_7:12,heath_8:12,heath_9:16,heath_10:8,heath_11:11,heath_12:11,heath_13:15,heath_14:18,heath_15:17,heath_16:18,honglu_1:7,honglu_3:4,honglu_4:1,honglu_5:7,honglu_6:20,honglu_7:11,honglu_8:12,honglu_9:4,honglu_10:9,honglu_11:5,honglu_12:1,honglu_13:5,honglu_14:12,honglu_15:9,honglu_16:13,ishmael_1:2,ishmael_2:3,ishmael_3:-5,ishmael_4:3,ishmael_5:8,ishmael_6:6,ishmael_7:6,ishmael_8:16,ishmael_9:12,ishmael_10:12,ishmael_11:8,ishmael_12:9,ishmael_13:15,ishmael_14:11,ishmael_15:9,ishmael_16:8,meur_1:3,meur_2:2,meur_3:9,meur_4:3,meur_5:6,meur_6:14,meur_7:11,meur_8:14,meur_9:11,meur_10:9,meur_11:15,meur_12:17,meur_13:11,meur_14:5,meur_15:13,outis_1:8,outis_2:9,outis_3:11,outis_4:8,outis_5:7,outis_6:4,outis_7:9,outis_8:8,outis_9:9,outis_10:15,outis_11:9,outis_12:15,outis_13:11,outis_14:27,outis_15:14,rodya_1:3,rodya_2:10,rodya_3:5,rodya_4:3,rodya_6:11,rodya_7:11,rodya_8:14,rodya_9:14,rodya_10:18,rodya_11:8,rodya_12:14,rodya_13:8,rodya_14:17,rodya_15:21,rodya_16:11,ryoshu_1:8,ryoshu_2:4,ryoshu_3:10,ryoshu_4:8,ryoshu_5:7,ryoshu_6:14,ryoshu_7:12,ryoshu_8:11,ryoshu_9:3,ryoshu_10:9,ryoshu_11:10,ryoshu_12:11,ryoshu_13:7,ryoshu_14:15,ryoshu_15:13,sinclair_1:-5,sinclair_2:3,sinclair_3:-1,sinclair_4:7,sinclair_5:6,sinclair_6:4,sinclair_7:13,sinclair_8:8,sinclair_9:7,sinclair_10:8,sinclair_11:2,sinclair_12:5,sinclair_13:8,sinclair_14:6,sinclair_15:8,sinclair_16:12,sinclair_17:11,yisang_1:2,yisang_2:6,yisang_3:11,yisang_4:6,yisang_5:10,yisang_6:8,yisang_7:15,yisang_8:7,yisang_9:5,yisang_10:6,yisang_11:10,yisang_12:5,yisang_13:11,yisang_14:18,yisang_15:5,yisang_16:10,rodya_5:-2};
{const O=[2,1,0];
/* 소속만으로는 자리가 아니다. 14번이 처음 앉는 곳도 직책까지 부른다 */
C.facN=(f,r=(MIRROR[f]||{r:['']}).r[0])=>{const w=FACTION[f].n.split(' ');while(w.length>1&&r.includes(w[w.length-1]))w.pop();return(w.join(' ')+' '+r).trim()};
C.idT=k=>IDT[k]||1;C.idRank=k=>SRN[Math.floor(C.idT(k))];
/* 높은 자리일수록 단테가 더 아파한다 */
C.idPain=k=>[0,2,2,3,4,6][Math.floor(C.idT(k))];
C.idTune=(k,x,n=IDADJ[k]||0)=>{if(!n)return x;const sk=x.sk.map(E.clone),d=Math.sign(n);for(let i=0;i<Math.abs(n);i++){const q=sk[O[i%3]];if(q.b+d>=1)q.b+=d}return{...x,sk,hp:x.hp+n*2}}}
if(typeof module!='undefined')module.exports={IDT,IDADJ};
