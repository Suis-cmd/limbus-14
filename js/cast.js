/* 새 인물과 적의 생김새. 사람은 부위 조합, 환상체와 뒤틀림은 따로 그린다 */
Object.assign(A.look,{
 /* 원작 인물 */
 yuri:{h:'hime',hc:'#e08aa4',e:'gentle',ec:'#a9b0bc',patch:1,plaster:1,sg:'#e39aa8',fit:'open',c:'#c98a98',w:'sword',m:'smile',z:.98,mir2:1},
 aya:{h:'crop',hc:'#eeeef2',e:'wary',ec:'#f08a2c',sg:'#4f8fc4',fit:'scarf',c:'#33404e',w:'rifle',m:'flat',z:1,sk:'#8a5a3e'},
 hopkins:{h:'sweep2',hc:'#6b4a30',e:'flat',ec:'#8a7a4a',sg:'#8b8a50',fit:'vest',c:'#4b4d38',w:'xbow',m:'smirk',glass:1,z:1.05,jaw:1},
 charon:{h:'twin',hc:'#d9dde6',e:'blank',ec:'#6f7f92',sg:'#c9b98a',fit:'cape',c:'#55665c',skirt:'#55665c',skl:84,w:'none',z:.82,priest:'#55665c',m:'dot',sk:'#c4c2c6'},
 sonya:{h:'crop',hc:'#f0eef0',e:'cool',ec:'#8a5ac8',sg:'#8a5ac8',fit:'coat',c:'#8c8c96',w:'cane',m:'smile',z:1.14},
 effie:{h:'braid',hc:'#a9adb6',e:'cool',ec:'#3aa79a',sg:'#d9e36a',fit:'brace',c:'#2f8f88',w:'pen',m:'flat',z:.98},
 sode:{h:'lpony',hc:'#7a4e34',ribbon:'#d2303a',e:'spark',ec:'#c8783a',sg:'#d2303a',fit:'brace',c:'#2f8f88',w:'pistol',m:'open',z:.96,blush:1},
 kromer:{h:'bob',hc:'#e4e4ea',e:'angry',ec:'#c8ccd6',sg:'#e8c060',fit:'open',c:'#e2dccf',w:'nail',m:'grin',z:1.08,blush:1},
 demian:{h:'soft',hc:'#5f4230',e:'cool',ec:'#4a86c8',mark:'#e8c060',sg:'#3d66b8',fit:'scarf',c:'#2b3448',w:'none',m:'smile',z:.88},
 moses:{h:'bun',hc:'#26242c',streak:'#eeeae6',e:'droopy',ec:'#7c8a94',sg:'#8a7a6a',fit:'worn',c:'#4a4440',w:'pipe',m:'flat',z:.86},
 ezra:{h:'lpony',hc:'#f0cf6a',e:'sharp',ec:'#d8303a',sg:'#d8303a',fit:'coat',c:'#3a3036',w:'great',m:'grit',z:1.08},
 dongbaek:{h:'wave',hc:'#3a2028',e:'wary',ec:'#d2404a',sg:'#e0404c',fit:'haori',c:'#7a2430',w:'brush',m:'smirk',z:1.02},
 dongrang:{h:'sweep2',hc:'#4a5a4e',e:'cool',ec:'#5ad0a0',sg:'#5ad0a0',fit:'coat',c:'#e2e8e4',w:'cane',m:'smile',glass:1,z:1.05},
 queequeg:{h:'shag',hc:'#2a2226',e:'flat',ec:'#c8a05a',sg:'#3f7f92',fit:'open',c:'#3a4a52',w:'harpoon',m:'flat',mark:'#2f6a7a',z:1.12,bw:1.2,sk:'#a5724e'},
 pip:{h:'messy',hc:'#c98a4a',e:'timid',ec:'#5a8ac0',sg:'#c8a45a',fit:'brace',c:'#5a6a72',w:'none',m:'wob',z:.8,blush:1},
 ahab:{h:'sweep2',hc:'#e4e2e0',e:'angry',ec:'#e8d8c0',sg:'#c8a24a',fit:'army',c:'#23303c',w:'harpoon',m:'grit',scar:1,top:'#1a2430',z:1.12,bw:1.1},
 ricardo:{h:'sleek',hc:'#2c2430',e:'sharp',ec:'#e0a030',sg:'#7a4ac0',fit:'fur',c:'#3a2a50',w:'fist',m:'smirk',z:1.2,bw:1.35,jaw:1},
 cathy:{h:'wave',hc:'#e8dcc8',e:'gentle',ec:'#8a5ad0',sg:'#8a5ad0',fit:'drape',c:'#e8e2ee',skirt:'#d8cfe4',skl:86,w:'none',m:'smile',z:.98},
 nelly:{h:'lpony',hc:'#5a3e30',maid:1,e:'cool',ec:'#8a9a6a',sg:'#c8c2ba',fit:'vest',c:'#23222a',skirt:'#23222a',skl:86,apron:'#f0ece4',w:'dagger',m:'smile',z:1.04},
 erlking:{h:'messy',hc:'#3a2a50',e:'angry',ec:'#c06aff',sg:'#7a3ac0',fit:'army',c:'#1e1828',w:'horn',m:'grit',horn:'#6a5a78',scar:1,z:1.22,bw:1.2,sk:'#c9b0b8'},
 sanson:{h:'part',hc:'#e8d49a',e:'sharp',ec:'#c02838',sg:'#c02838',fit:'collar',c:'#f0e8e0',w:'fan',m:'grin',top:'#5a1420',z:1.08,sk:'#efe0dc'},
 dul:{h:'wave',hc:'#5a1420',e:'sharp',ec:'#e8404a',sg:'#e8b85a',fit:'collar',c:'#a01c2c',skirt:'#a01c2c',skl:88,w:'fan',m:'smirk',crown:'#e8b85a',z:1.08,sk:'#efe0dc'},
 father:{h:'long',hc:'#e8e2dc',e:'sleepy',ec:'#e02838',sg:'#c02030',fit:'cape',c:'#3a1218',w:'bspear',m:'smile',z:1.18,sk:'#ecdcd8'},
 daiyu:{h:'hime',hc:'#2a2a38',e:'sleepy',ec:'#6ac0b0',sg:'#7ad0c0',fit:'haori',c:'#d4e6e0',skirt:'#bcd6ce',skl:88,w:'none',m:'flat',z:.94},
 xichun:{h:'bun',hc:'#22242e',e:'sharp',ec:'#3ad0b8',sg:'#3fae9a',fit:'haori',c:'#26383c',skirt:'#1c2a30',skl:86,w:'fan',m:'flat',z:.92},
 jiamu:{h:'bun',hc:'#dcdcd8',e:'angry',ec:'#3ad0a8',sg:'#d9b45b',fit:'haori',c:'#1f5a50',skirt:'#184840',skl:89,w:'cane',m:'grit',crown:'#d9b45b',z:1.12,bw:1.25,sk:'#d8cbb8'},
 valen:{h:'sweep',hc:'#c23a2a',e:'sharp',ec:'#ffb03a',sg:'#e8b04a',fit:'fur',c:'#5a1a1c',w:'rifle',m:'smirk',cig:1,z:1.2,bw:1.12},
 lucio:{h:'crop',hc:'#2e2a30',e:'timid',ec:'#c8783a',sg:'#b8402a',fit:'army',c:'#4a2226',w:'rifle',m:'flat',z:.94},
 yoru:{h:'hime',hc:'#15141c',e:'cool',ec:'#e8e2ff',sg:'#c8c0f0',fit:'haori',c:'#1a1a2a',skirt:'#14141f',skl:88,w:'sword',m:'smile',z:1.08,sk:'#f2e6ea'},
 araya:{h:'bob',hc:'#1f1f2a',streak:'#4a8ae0',e:'spark',ec:'#d6303a',sg:'#c4141c',fit:'vest',c:'#2a3450',skirt:'#2a3450',skl:76,w:'none',m:'smile',z:.78},
 pwie:{h:'soft',hc:'#f0e0dc',e:'spark',ec:'#e03a3a',sg:'#ff8a6a',fit:'worn',c:'#d86a5a',w:'none',m:'open',z:.72,blush:1,sk:'#f6dcd2',drip:0},
 bluelady:{h:'long',hc:'#cfd8e8',e:'gentle',ec:'#4a7ac8',sg:'#9ac0f0',fit:'drape',c:'#3a5a9a',skirt:'#3a5a9a',skl:89,w:'none',m:'flat',z:1.04},
 roland:{h:'sleek',hc:'#26262e',e:'droopy',ec:'#5a5a64',sg:'#8a8a94',fit:'coat',c:'#1c1c24',w:'none',m:'smirk',z:1.06},
 angela:{h:'long',hc:'#a9d4e8',e:'cool',ec:'#e8c45a',sg:'#9ad0e8',fit:'drape',c:'#24222c',skirt:'#24222c',skl:86,w:'none',m:'flat',z:1.02,sk:'#f4e6e4'},
 hermann:{h:'wave',hc:'#7a5a3e',e:'gentle',ec:'#8a9040',sg:'#c8a84a',fit:'cape',c:'#24304a',skirt:'#1c2438',skl:87,w:'none',m:'smile',z:1.08},
 gubo:{h:'short',hc:'#1f1e26',e:'sharp',ec:'#e02a30',glass:1,sg:'#8a2a30',fit:'coat',c:'#2a2630',w:'kara',m:'smile',z:1.02},
 carmen:{h:'lpony',hc:'#7a6a60',e:'gentle',ec:'#d83038',sg:'#ffd07a',fit:'coat',c:'#f0ece6',w:'none',m:'smile',z:1,sk:'#fbe7dc'},
 asea:{h:'long',hc:'#1c1a22',e:'gentle',ec:'#4a6a9a',sg:'#9ab8e0',fit:'drape',c:'#e4e6ee',w:'none',m:'smile',z:.98},
 dias:{h:'sleek',hc:'#e2d6b0',e:'flat',ec:'#5a4a8a',sg:'#8a7ac0',fit:'coat',c:'#18161e',w:'cane',m:'smile',top:'#18161e',z:1.1},
 aida:{h:'sweep',hc:'#2a1c24',e:'sharp',ec:'#e85a8a',sg:'#e85a8a',fit:'open',c:'#5a2040',w:'pistol',m:'grin',straw:1,z:1.04},
 shrenne:{h:'pony',hc:'#d86a8a',e:'angry',ec:'#e8404a',sg:'#d2405a',fit:'vest',c:'#5a2a38',w:'saw',m:'grin',z:1.06},
 rim:{h:'part',hc:'#2a2430',e:'cool',ec:'#8a6ac0',sg:'#b0a0d8',fit:'coat',c:'#d8d2e2',w:'none',m:'smile',z:1.04},
 /* 이 게임의 인물 */
 ire:{h:'messy',hc:'#6a4a3a',e:'spark',ec:'#5aa06a',sg:'#e8a040',fit:'worn',c:'#7a5a40',w:'none',m:'grin',z:.76,plaster:1,cap:'#7a4a3a'},
 muk:{h:'crop',hc:'#8a8a8e',e:'droopy',ec:'#6a5a4a',sg:'#d8a050',fit:'vest',c:'#5a3a30',apron:'#d8cfc0',w:'ladle',m:'flat',beard:1,scar:1,z:1.14,bw:1.3,jaw:1,sk:'#dcae8c'},
 maro:{h:'sleek',hc:'#3a2a40',e:'droopy',ec:'#8a6ac8',sg:'#c8404a',fit:'vest',c:'#5a1c2c',w:'none',m:'wob',z:1,tie:'#e8c060'},
 beck:{h:'bun',hc:'#c8b8a8',e:'gentle',ec:'#7a6a5a',sg:'#d08a3a',fit:'brace',c:'#4a4038',apron:'#6a4a34',w:'hammer',m:'smile',glass:1,beard:1,z:.98,bw:1.2,jaw:1},
 juli:{h:'bob',hc:'#8a5a6a',e:'sleepy',ec:'#c89a5a',sg:'#f0c878',fit:'scarf',c:'#5a4a5a',w:'none',m:'smile',z:.94},
 yunseul:{h:'lpony',hc:'#2f4a5a',e:'gentle',ec:'#5ac0c8',sg:'#8fe0d8',fit:'coat',c:'#e0e8e8',w:'syringe',m:'flat',mole:1,z:.96},
 orso:{h:'none',hc:'#5a4636',e:'droopy',ec:'#5a7a8a',sg:'#c8a868',fit:'brace',c:'#4a5a62',apron:'#d8d2c4',w:'ladle',m:'flat',beard:1,z:1.12,bw:1.4,jaw:1,sk:'#dcb496',maid:0},
 rowen:{h:'braid',hc:'#a8683a',maid:1,e:'timid',ec:'#6a9a7a',sg:'#d8d0c0',fit:'vest',c:'#3a3440',skirt:'#3a3440',skl:86,apron:'#f0ece4',w:'pen',m:'wob',z:.92},
 nina:{h:'twin',hc:'#f0ddc0',e:'sharp',ec:'#e02a3a',sg:'#d83a4a',fit:'collar',c:'#6a1826',skirt:'#6a1826',skl:78,w:'parasol',m:'grit',z:.76,sk:'#f2e6e2'},
 seol:{h:'part',hc:'#1f2530',e:'gentle',ec:'#33303c',sg:'#a8b8b8',fit:'jade',c:'#34404a',w:'none',m:'smile',z:1,sk:'#f6e2d6'},
 doh:{h:'shag',hc:'#2a2628',e:'timid',ec:'#5a5048',sg:'#6a9ac0',fit:'open',c:'#4a5a6a',w:'nail',m:'wob',z:1.02,crack:0},
 dewey:{h:'soft',hc:'#c8a070',wreath:1,e:'gentle',ec:'#7ab05a',sg:'#a8c86a',fit:'vest',c:'#7a8a4a',w:'none',m:'smile',z:.8,blush:1},
 /* 적 */
 punk:{h:'crop',hc:'#b8402a',e:'angry',ec:'#e8a030',sg:'#d8a03a',fit:'open',c:'#3a2a3a',w:'bat',m:'grit',scar:1,z:1.04,bw:1.15},
 midbro:{h:'sleek',hc:'#1f1a24',e:'angry',ec:'#e8b040',sg:'#e0b040',fit:'fur',c:'#4a1a2a',w:'fist',m:'smirk',scar:1,z:1.24,bw:1.45,jaw:1},
 mariachi:{h:'shag',hc:'#1c1a20',e:'sharp',ec:'#e85a8a',sg:'#e8c060',fit:'open',c:'#5a2040',w:'pistol',straw:1,stache:1,m:'smirk',z:1.04},
 icefolk:{h:'shag',hc:'#cfe4f0',e:'flat',ec:'#7ac0f0',sg:'#a8d4ec',fit:'worn',c:'#5a7a92',w:'axe',m:'flat',z:1,sk:'#b8d4e4'},
 taxman:{h:'helm',hc:'#8ab4d0',e:'sharp',ec:'#e8f8ff',sg:'#dff4ff',fit:'army',c:'#3a5a7a',w:'halberd',m:'flat',crown:'#dff4ff',z:1.3,bw:1.35,sk:'#a8cce0'},
 villager:{h:'soft',hc:'#a07850',e:'gentle',ec:'#7a6a4a',sg:'#d8b05a',fit:'vest',c:'#6a7a4a',w:'none',wreath:1,smile:1,m:'smile',z:.98},
 inq:{h:'hood',hc:'#d8d0c0',e:'sharp',ec:'#c83a2a',sg:'#c89a3a',fit:'cape',c:'#8a7a64',w:'nail',mask:'#efe6d4',z:1.04},
 clerk:{h:'crop',hc:'#4a4a50',e:'flat',ec:'#8a8a94',sg:'#8a3a3a',fit:'vest',c:'#4a4e5a',w:'pen',box:1,z:1},
 kguard:{h:'helm',hc:'#4a6a5e',e:'flat',ec:'#5ad0a0',sg:'#5ad0a0',fit:'army',c:'#dfe6e2',w:'syringe',mask:'#3a4a46',shield:1,z:1.06,bw:1.1},
 rose:{h:'pony',hc:'#6a2a3a',e:'angry',ec:'#e8606a',sg:'#e06a7a',fit:'vest',c:'#4a3a44',w:'saw',mask:'#3a2a30',z:1.04},
 mermaid:{h:'long',hc:'#4a8a8a',e:'blank',ec:'#c8ffe8',sg:'#5ab0a8',fit:'drape',c:'#3a6a72',skirt:'#2f6a74',skl:90,w:'claw2',m:'grit',z:1.02,sk:'#a8ccc4',drip:'#8fe0d8'},
 pirate:{h:'shag',hc:'#3a2a24',e:'angry',ec:'#e0a040',sg:'#c0402a',fit:'open',c:'#4a3a30',w:'hook',patch:1,m:'grin',beard:1,z:1.06,bw:1.12,sk:'#d8a888'},
 pallid:{h:'none',hc:'#f0f0f0',e:'blank',ec:'#ffffff',sg:'#e8eaee',fit:'worn',c:'#c8ccd2',w:'harpoon',m:'flat',z:1.04,sk:'#f2f4f6',drip:'#ffffff'},
 butler:{h:'sleek',hc:'#3a3640',e:'cool',ec:'#8a8a9a',sg:'#c8c2ba',fit:'coat',c:'#1e1d26',w:'cane',m:'flat',z:1.06},
 hunt:{h:'hood',hc:'#4a4a6a',e:'angry',ec:'#b0f0e0',sg:'#7ad0c0',fit:'cape',c:'#2f3450',w:'sword',mask:'#8ac0b8',horn:'#7a8a94',z:1.08,mir:1},
 bloodbag:{h:'long',hc:'#3a1a20',e:'blank',ec:'#ff4a4a',sg:'#c02030',fit:'drape',c:'#7a1c28',w:'claw2',m:'open',z:1,sk:'#d8c0bc',drip:'#c01c28'},
 quixote:{h:'long',hc:'#f0e6d8',e:'angry',ec:'#ff2a3a',sg:'#e8b04a',fit:'cape',c:'#5a101c',w:'bspear',m:'smile',crown:'#c02030',z:1.3,bw:1.15,sk:'#f0dcd8'},
 heishou:{h:'pony',hc:'#1a1a22',e:'sharp',ec:'#3fd0b8',sg:'#3fae9a',fit:'haori',c:'#16181f',w:'sword',mask:'#16181f',z:1.04},
 painter:{h:'bob',hc:'#5a6ac0',e:'spark',ec:'#f0c040',sg:'#e85a5a',fit:'coat',c:'#e8e2d6',w:'brush',beret:'#3a4a9a',m:'grin',z:1,drip:0},
 docent:{h:'part',hc:'#e8e0d0',e:'cool',ec:'#e85a4a',ec2:'#4a8ae8',sg:'#e8c03a',fit:'collar',c:'#1f1c2a',w:'brush',m:'smile',top:'#c8322c',z:1.24},
 thumb:{h:'sleek',hc:'#4a2a22',e:'sharp',ec:'#e8a03a',sg:'#d8a84a',fit:'army',c:'#6a1f22',w:'rifle',m:'flat',cig:1,z:1.06,bw:1.08},
 rouge:{h:'wave',hc:'#d8404a',e:'spark',ec:'#ffb03a',sg:'#ff6a5a',fit:'fur',c:'#a81c2c',w:'dagger',m:'grin',blush:1,z:1},
 noir:{h:'sleek',hc:'#1a1a20',e:'flat',ec:'#a8a8b0',sg:'#e8e4dc',fit:'coat',c:'#1a1a22',w:'mace',m:'flat',top:'#1a1a22',z:1.1,bw:1.1},
 silence:{h:'shag',hc:'#16161c',e:'flat',ec:'#8a8a94',sg:'#5a5a66',fit:'coat',c:'#121218',w:'great',m:'flat',mask:'#101016',z:1.14,sk:'#e8e2da',crack:1},
 fatherN:{h:'crop',hc:'#c8c4bc',e:'flat',ec:'#5a6a7a',sg:'#8a8a94',fit:'coat',c:'#3a3e4a',w:'none',m:'flat',z:1.04}
});
Object.assign(A.look,{dulcinea:A.look.dul,dough:{art:'dough',sm:1,sg:'#d8b08a'},book:{art:'book',sm:1,sg:'#8a7ac0'},larva:{art:'larva',sm:1,sg:'#b3641c'},apple:{art:'apple',sg:'#b3641c'},calendar:{art:'calendar',sg:'#b3641c'},clock:{art:'clock',sg:'#b3641c'},harvest:{art:'harvest',sg:'#d8a040'},boxboss:{art:'boxboss',sg:'#c8322c'},buffet:{art:'buffet',sg:'#d2303a'},warden:{art:'warden',sg:'#e8e4dc'}});
/* 수감자의 이야기에 나오는 결투 상대 */
{const L=A.look;Object.assign(L,{t_yisang:{...L.yisang,mir:1,crack:1,e:'cool',ec:'#bfe6f4',sg:'#8fb8cc',fit:'coat',c:'#3c4c58',bag:0,m:'flat',z:1.04},
 t_rodya:{...L.rodya,e:'flat',ec:'#8f2a24',sg:'#7a1c20',fit:'worn',c:'#4a3a38',m:'flat',blush:0,z:1.14,sk:'#e6d2cc'},
 t_sinc:{...L.sinclair,e:'blank',ec:'#e8c060',sg:'#e8c060',fit:'open',c:'#e2dccf',w:'nail',m:'grin',sweat:0,z:.94},
 t_outis:{h:'helm',hc:'#5c5f42',e:'flat',ec:'#d9c08a',sg:'#7d8a5a',fit:'army',c:'#4c5138',w:'rifle',jaw:1,scar:1,m:'flat',z:1.08,sk:'#c8a084'},
 indigo:{h:'sweep2',hc:'#e6e6ea',e:'sharp',ec:'#5a6ad8',sg:'#3a45a8',fit:'haori',c:'#232a5c',w:'spear',m:'smirk',stache:1,scar:1,z:1.04,sk:'#dcb8a0'},
 lapis:L.lapis||{h:'bob',hc:'#4a6ad0',e:'droopy',ec:'#8ab0f0',sg:'#5a7ae0',fit:'scarf',c:'#2c3450',w:'none',m:'flat',z:.94},
 t_exam:{h:'slick',hc:'#24222c',e:'cool',ec:'#e8d8a0',sg:'#b9a46a',fit:'collar',c:'#1e2a3a',w:'cane',mask:'#e8e2d4',z:1.12}})}
const beastBase=Px.beast;
Px.beast=(k,pose)=>BEAST[k]?Px.make(150,150,L=>{const up=pose=='idle1'?1:0,lu=pose=='hit'?-10:pose=='wind'?6:pose=='hurt'?5:0,tr=[18+lu,14+up,pose=='hit'?-6:pose=='hurt'?5:0,.62];BEAST[k]((p,c,x={})=>L(p,c,{tr,...x}),(d,c,w=9)=>L(d,c,{tr:[18,14,0,.62],w}),up)}):beastBase(k,pose);
const eyeB=(P,x,y,r,c='#d23020')=>{P(`M${x-r*1.5} ${y}Q${x} ${y-r*1.3} ${x+r*1.5} ${y}Q${x} ${y+r*1.2} ${x-r*1.5} ${y}Z`,'#fff6dc');P(`M${x} ${y}l.1 .1`,c,{w:r*1.05});P(`M${x} ${y}l.1 .1`,'#120810',{w:r*.5,flat:1,tone:0})};
const BEAST={
 harvest(P,leg){leg('M70 176Q30 190 6 214M84 190Q70 204 60 216M124 186Q160 192 186 214M108 194Q112 206 118 216','#5a4028',11);
  P('M74 196Q64 130 78 84L122 84Q138 130 128 196Z','#7a5a38',{fold:.4});P('M84 96Q44 86 14 44M116 96Q156 86 188 48M96 84Q88 40 60 6M106 84Q116 40 146 2','#6a4c30',{w:11});
  for(const[x,y,r,c]of[[18,40,24,'#d8a83a'],[60,8,24,'#c88a2c'],[102,20,28,'#e0b848'],[148,6,24,'#d09a34'],[186,44,22,'#c88a2c'],[44,62,18,'#e0b848'],[160,66,18,'#d8a83a']])P(`M${x-r} ${y}Q${x-r} ${y-r} ${x} ${y-r}Q${x+r} ${y-r} ${x+r} ${y}Q${x+r} ${y+r*.8} ${x} ${y+r*.8}Q${x-r} ${y+r*.8} ${x-r} ${y}Z`,c,{fold:.2});
  const face=(x,y,m)=>{P(`M${x-11} ${y}Q${x-11} ${y-14} ${x} ${y-14}Q${x+11} ${y-14} ${x+11} ${y}Q${x+9} ${y+13} ${x} ${y+14}Q${x-9} ${y+13} ${x-11} ${y}Z`,'#f0d8bc');P(`M${x-5} ${y-2}v3M${x+5} ${y-2}v3`,'#2a1410',{w:2.6,flat:1,tone:0});P(m?`M${x-6} ${y+5}Q${x} ${y+12} ${x+6} ${y+5}`:`M${x-6} ${y+9}Q${x} ${y+3} ${x+6} ${y+9}`,'#8e2a30',{w:2.4,flat:1})};
  face(20,42,1);face(60,10,0);face(102,22,1);face(148,8,0);face(186,46,1);face(100,132,1);P('M90 150Q100 176 110 150','#4a0d16');for(const[x,y]of[[38,66],[84,38],[126,34],[166,70],[100,102]]){P(`M${x} ${y}l.1 .1`,'#e8a0b0',{w:8});P(`M${x} ${y}l.1 .1`,'#fff6dc',{w:3,flat:1,tone:4})}},
 boxboss(P,leg){leg('M66 176L50 216M134 176L150 216M88 182L84 216M112 182L116 216','#3a3440',11);P('M20 120Q-14 140 4 178M180 116Q214 130 198 172','#4a4452',{w:14});P('M4 178l.1 .1M198 172l.1 .1','#e0c8b0',{w:18});
  P('M22 60L150 48L184 74L180 182L56 192L22 168Z','#26232e',{fold:.1});P('M22 60L150 48L184 74L58 86Z','#3f3a4a');P('M58 86V190','#14121a',{w:3,flat:1,tone:0});
  P('M70 104L170 96L168 168L72 176Z','#efe6d2');for(let i=0;i<5;i++)P(`M80 ${114+i*12}L${150-i*7} ${109+i*12}`,'#8a8078',{w:2.4,flat:1,tone:1,ns:1});P('M120 122H164V160H118Z','#c8322c',{ns:1});P('M126 130H156M126 140H156M126 150H148','#fbe2d0',{w:3,flat:1,ns:1});
  P('M92 46V6','#6a4a34',{w:13});P('M70 6H114L110 -14H74Z','#8a5a3a');P('M66 46H120V56H64Z','#c8322c');eyeB(P,40,112,10);eyeB(P,40,144,8);P('M26 166Q40 178 52 168','#d8404a',{w:4})},
 buffet(P,leg){leg('M58 184Q30 194 14 216M86 190Q78 204 76 216M118 190Q124 204 126 216M144 184Q172 194 188 216','#7a141e',13);
  P('M100 -6Q34 -8 22 70Q-2 130 26 176Q60 204 100 200Q142 204 176 176Q202 130 178 70Q166 -8 100 -6Z','#b8202c',{fold:.14});P('M100 -6Q34 -8 22 70Q-2 130 26 176Q42 188 60 194Q30 130 50 62Q66 16 100 -6Z','#7c121e',{ns:1,fold:.2});
  P('M44 88Q100 62 158 88Q170 150 146 174Q100 192 54 174Q32 150 44 88Z','#3a060e');P('M50 92L62 112L74 90L86 110L98 86L110 110L122 88L134 110L150 92M58 168L70 150L84 172L98 152L112 172L126 152L142 168','#fff3d8',{w:6,flat:1,tone:4,ns:1});
  P('M66 134H136L132 146H70Z','#e8e4dc');P('M84 134Q100 108 118 134Z','#d8a03a');P('M100 118V110','#e8c868',{w:5});eyeB(P,66,42,11,'#ffb03a');eyeB(P,104,30,13,'#ffb03a');eyeB(P,142,46,10,'#ffb03a');
  P('M30 110Q-14 96 -8 58M172 108Q214 92 206 54','#a81c2a',{w:15});P('M-14 60V34M-8 60V30M-2 60V34M-8 60V74','#d8d4ce',{w:3.4});P('M206 66V28Q216 40 210 56','#d8d4ce',{w:4})},
 warden(P,leg){leg('M82 150L74 216M118 150L128 216','#1a1a22',15);P('M62 70L138 66L148 170L122 164L112 190L90 190L78 166L52 172Z','#1c1b24',{fold:.3});P('M84 68L116 67L104 128L98 128Z','#efeae0');P('M100 72L106 84L101 122L95 84Z','#c8322c');
  P('M62 78Q24 100 24 146','#1c1b24',{w:19});P('M138 76Q176 92 184 60','#1c1b24',{w:19});P('M24 150l.1 .1M184 56l.1 .1','#e8e4dc',{w:15});
  P('M176 58L192 -26L206 -22L190 62Z','#e0c070');for(let i=0;i<7;i++)P(`M${180+i*1.6} ${46-i*11}l${i%2?6:10} 1.500`,'#4a3214',{w:2.4,flat:1,tone:0,ns:1});
  P('M24 154V206Q18 210 24 214Q32 208 38 214V154Z','#f6f2ea',{fold:.05});for(let i=0;i<5;i++)P(`M27 ${164+i*9}h8`,'#6a6a72',{w:2,flat:1,ns:1});
  P('M76 24Q74 62 100 66Q126 62 124 24Q122 0 100 0Q78 0 76 24Z','#ece6da');P('M100 0V66M76 32H124','#a8a090',{w:1.6,flat:1,tone:1,ns:1});P('M84 28h10M106 28h10','#1a1a22',{w:4,flat:1,tone:0});P('M88 48H112','#c8322c',{w:3,flat:1,ns:1});P('M66 4H134L122 -4V-34H78V-4Z','#1c1b24');P('M79 -10H121','#c8322c',{w:6})},
 book(P,leg,up){P('M100 176l.1 .1','#1a1420',{w:12});const w=up?-14:10;P(`M100 118Q60 ${84+w} 22 ${96+w}L30 ${152+w}Q66 ${138+w} 100 168Z`,'#4a2a6a');P(`M100 118Q140 ${84+w} 178 ${96+w}L170 ${152+w}Q134 ${138+w} 100 168Z`,'#5a3a80');P(`M100 122Q66 ${88+w} 30 ${98+w}L36 ${144+w}Q68 ${132+w} 100 160Z`,'#efe4c8',{fold:.1});P(`M100 122Q134 ${88+w} 170 ${98+w}L164 ${144+w}Q132 ${132+w} 100 160Z`,'#f8efd8',{fold:.1});
  for(let i=0;i<4;i++)P(`M44 ${110+w+i*9}Q70 ${102+w+i*9} 90 ${122+w*.4+i*9}M156 ${110+w+i*9}Q130 ${102+w+i*9} 110 ${122+w*.4+i*9}`,'#8a7a68',{w:1.8,flat:1,tone:1,ns:1});eyeB(P,100,136,11,'#8a5ae0');P('M100 168Q92 186 102 200','#c8322c',{w:4})},
 dough(P,leg,up){leg('M78 190Q66 204 62 216M124 190Q134 204 140 216','#d8b08a',15);P('M100 74Q62 74 60 120Q46 170 66 196Q100 208 136 196Q156 168 142 120Q138 74 100 74Z','#e8c8a0',{fold:.12});P('M64 118Q26 128 22 168M138 118Q176 126 178 164','#e0bc92',{w:15});P('M100 44Q72 46 74 74Q76 98 100 100Q126 98 126 72Q126 46 100 44Z','#f0d4b0');
  P('M84 70Q92 66 98 72M108 70Q116 66 120 72','#8a5a3a',{w:3,flat:1,tone:1});P('M92 88Q102 82 112 90','#8a5a3a',{w:3,flat:1,tone:1});P('M76 58Q70 90 82 112M122 56Q134 84 124 110','#d0a478',{w:6,ns:1});P('M92 134H118V152H92Z','#c89a6a',{ns:1});P('M97 140v7M104 139v8M110 139v8','#5a3420',{w:2.4,flat:1,tone:0});P('M66 196Q58 210 70 212M136 196Q146 208 132 214','#e8c8a0',{w:9})}
};
const ofBase=A.of;A.of=(id,G)=>id=='me'||id=='origin'?ofBase(id,G):A.look[id]||A.look.hunter;
/* 화면에서 몸집이 큰 것 */
A.big=id=>{const l=A.look[id];return!!(l&&l.art&&!l.sm)};
