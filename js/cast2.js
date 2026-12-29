/* 원작 인물과 .5장 인물의 생김새. 외모의 근거는 원작 묘사, 그림은 전부 새로 그린다 */
{const L=A.look;Object.assign(L,{
 /* 본편 */
 gchief:{h:'crop',hc:'#c8c4bc',e:'droopy',ec:'#7a6a5a',sg:'#8a8a94',fit:'vest',c:'#5a5648',w:'none',m:'flat',glass:1,stache:1,z:.98,tie:'#6a3a34'},
 pawn:{h:'sleek',hc:'#8a8078',e:'droopy',ec:'#c8a04a',sg:'#d8b04a',fit:'vest',c:'#4a3a34',w:'none',m:'smirk',glass:1,beard:1,z:.94,bw:1.1},
 guido:{h:'sweep2',hc:'#8a8a94',e:'sharp',ec:'#c8ccd6',sg:'#e4e6ee',fit:'army',c:'#b8bcc8',w:'great',m:'flat',scar:1,jaw:1,z:1.2,bw:1.25},
 sieg:{h:'sweep',hc:'#e8c860',e:'cool',ec:'#5a8ac0',sg:'#a8743a',fit:'coat',c:'#4a3a2c',w:'fist',m:'flat',z:1.12,bw:1.1},
 samjo:{h:'messy',hc:'#1c1c22',e:'flat',ec:'#4ac070',sg:'#5ad0a0',fit:'coat',c:'#e8ece8',w:'none',m:'smirk',glass:1,z:1.02},
 lan:{h:'pony',hc:'#2a2024',e:'sharp',ec:'#e0a040',sg:'#5ad0a0',fit:'vest',c:'#3a4a44',w:'spear',m:'flat',sk:'#a06a48',z:1.02},
 marir:{h:'hood',hc:'#3a4440',e:'cool',ec:'#8ad0b0',sg:'#7ab8a0',fit:'cape',c:'#2c3836',w:'dagger',mask:'#d8e4de',z:.98},
 shrenne:{h:'short',hc:'#c89a6a',e:'angry',ec:'#c86a4a',sg:'#d2605a',fit:'vest',c:'#5a2a38',w:'saw',m:'grin',mark:'#f4f4f4',z:1.04},
 niko:{h:'soft',hc:'#a0a8a4',e:'timid',ec:'#5a8a7a',sg:'#8ac8b0',fit:'coat',c:'#e2e8e4',w:'pen',m:'wob',glass:1,z:.98},
 alfonso:{h:'slick',hc:'#e8e4da',e:'cool',ec:'#3a9a7a',sg:'#d8b45a',fit:'collar',c:'#1f3a34',w:'cane',m:'smile',beard:1,z:1.1},
 pilot:{h:'wave',hc:'#7a5236',e:'spark',ec:'#4a8ac0',sg:'#8ac8e8',fit:'brace',c:'#7ab8d8',w:'pistol',m:'open',z:.94,blush:1,cap:'#6aa8cc'},
 smee:{h:'crop',hc:'#6a4a34',e:'sleepy',ec:'#5a6a7a',sg:'#c8404a',fit:'open',c:'#8a3a34',w:'pipe',m:'smile',stache:1,z:1.02,bw:1.2},
 starbuck:{h:'pony',hc:'#d8c8a0',e:'cool',ec:'#4a7a9a',sg:'#7ab0c8',fit:'army',c:'#2f4454',w:'harpoon',m:'flat',z:1.08},
 rim:{h:'part',hc:'#2a2430',e:'cool',ec:'#8a6ac0',sg:'#b0a0d8',fit:'coat',c:'#5a4a7a',w:'none',m:'smile',orb:'#d8dcf0',z:1.04,tie:'#e8c8f0'},
 ricardo:{h:'sleek',hc:'#8a4ac8',e:'sharp',ec:'#e0a030',sg:'#9a5ae0',fit:'fur',c:'#3a2a50',w:'fist',m:'smirk',shade:1,z:1.2,bw:1.35,jaw:1,scar:1},
 linton:{h:'part',hc:'#eee2bc',e:'cool',ec:'#8a9ab0',sg:'#c8c2ba',fit:'coat',c:'#16161e',w:'cane',m:'flat',z:1.06,sk:'#f2e6e2'},
 hindley:{h:'messy',hc:'#b89a5a',e:'droopy',ec:'#6a4a3a',sg:'#b8863a',fit:'worn',c:'#5a4030',w:'cane',m:'grit',beard:1,z:1.06},
 josephine:{h:'bun',hc:'#dcd8d4',maid:1,e:'sharp',ec:'#5a5a64',sg:'#c8c2ba',fit:'vest',c:'#23222a',skirt:'#23222a',skl:88,apron:'#f0ece4',w:'mace',m:'flat',glass:1,z:.96},
 cesara:{h:'hime',hc:'#2a2028',e:'flat',ec:'#c8803a',sg:'#d8a04a',fit:'coat',c:'#4a3a34',w:'pistol',m:'flat',z:1},
 hanul:{h:'sweep2',hc:'#1e1e26',e:'sharp',ec:'#5a7ac0',sg:'#e8e8f0',fit:'coat',c:'#eef0f4',w:'sword',m:'flat',z:1.06},
 alessio:{h:'wave',hc:'#5a3a2a',e:'cool',ec:'#c04a3a',sg:'#c84a3a',fit:'coat',c:'#3a2a30',w:'rifle',m:'smirk',z:1.06},
 camille:{h:'long',hc:'#c8b0a0',e:'gentle',ec:'#7a5aa0',sg:'#c8a0e0',fit:'cape',c:'#f0eef2',w:'spear',top:'#e8e2f0',m:'smile',z:1.02},
 hugo:{h:'hood',hc:'#6a4a34',e:'droopy',ec:'#5a8ac8',sg:'#5a8ac8',fit:'open',c:'#3a5a9a',w:'bat',m:'flat',z:1},
 romero:{h:'crop',hc:'#d8dae0',e:'sharp',ec:'#8a8a94',sg:'#c8ccd6',fit:'coat',c:'#2a2e3a',w:'pistol',m:'smirk',scar:1,z:1.06},
 bari:{h:'bob',hc:'#4a6ae0',e:'cool',ec:'#8ac8f0',sg:'#5ae0e0',fit:'vest',c:'#23262e',w:'dagger',m:'flat',z:1},
 barber:{h:'wave',hc:'#a02838',e:'sharp',ec:'#ff4a5a',sg:'#e8405a',fit:'collar',c:'#b8182c',skirt:'#b8182c',skl:88,w:'saw',m:'smirk',z:1.12,sk:'#f0dcd8',drip:'#c01c28'},
 priest:{h:'slick',hc:'#e8e4e0',e:'flat',ec:'#e02838',sg:'#c8b06a',fit:'collar',c:'#16141c',w:'cane',m:'flat',tie:'#c8b06a',z:1.14,sk:'#f6f0ee',drip:'#c01c28'},
 leiheng:{h:'pony',hc:'#1c1a1e',streak:'#e8b83a',e:'sharp',ec:'#e8a030',sg:'#ff8a3a',fit:'cape',c:'#b04a5a',w:'podao',m:'smirk',beard:1,cig:1,z:1.34,bw:1.35,jaw:1,sk:'#9a6644'},
 zilu:{h:'long',hc:'#1c1a20',e:'flat',ec:'#c8a05a',sg:'#7a8a9a',fit:'haori',c:'#1c1e26',w:'great',gat:'#8a7448',mask:'#d8d0c0',m:'none',z:1.22,bw:1.05,sk:'#8a5e42'},
 jiaqiu:{h:'sleek',hc:'#1a1a1e',e:'cool',ec:'#4a4a54',sg:'#c8c4b8',fit:'haori',c:'#121318',w:'fist',m:'flat',z:1.26,bw:1.25,jaw:1},
 zigong:{h:'bun',hc:'#1c1a20',streak:'#d8303a',e:'gentle',ec:'#8a2a34',sg:'#d8505a',fit:'haori',c:'#3a2028',skirt:'#2a1820',skl:88,w:'fan',m:'smile',z:1.04},
 wei:{h:'soft',hc:'#1a1a20',e:'gentle',ec:'#8a3a34',sg:'#d8404a',fit:'cape',c:'#a8242e',w:'halberd',m:'flat',glass:1,z:1.04},
 baochai:{h:'wave',hc:'#7a5236',ribbon:'#f08a3a',e:'gentle',ec:'#c87a4a',sg:'#f0a0b0',fit:'haori',c:'#f0c8d0',skirt:'#e8a0b4',skl:88,w:'none',m:'smile',z:.96},
 yuanchun:{h:'bun',hc:'#1c181e',e:'sharp',ec:'#f07aa0',sg:'#e8c050',fit:'collar',c:'#a81c2c',skirt:'#8a1424',skl:89,w:'fan',m:'smile',crown:'#e8c050',z:1.1},
 xiren:{h:'braid',hc:'#3a2a24',e:'gentle',ec:'#6a9a5a',sg:'#8ac86a',fit:'vest',c:'#d8d2c0',skirt:'#7a9a6a',skl:84,w:'claw2',wreath:1,apron:'#f0ece0',m:'smile',z:.94},
 jiahuan:{h:'pony',hc:'#1c1a20',ribbon:'#d8303a',e:'sharp',ec:'#e02838',sg:'#9a5ad0',fit:'haori',c:'#2a2030',w:'sword',m:'flat',z:1.06,sk:'#f0eaec'},
 xuepan:{h:'braid',hc:'#3a3a3e',e:'blank',ec:'#f0a83a',sg:'#c87a3a',fit:'worn',c:'#4a3a30',w:'claw2',m:'wob',z:1,sk:'#a0a29e'},
 wangzhao:{h:'short',hc:'#1c1c22',e:'timid',ec:'#f0d03a',sg:'#e8c84a',fit:'haori',c:'#3a4a5a',w:'none',m:'flat',crown:'#e8c84a',z:.82},
 sijing:{h:'messy',hc:'#6a4a34',tip:'#4ac08a',e:'sleepy',ec:'#4ac08a',sg:'#4ac08a',fit:'open',c:'#2c3a36',w:'fist',m:'flat',mark:'#4ac08a',z:1.32,bw:1.4,jaw:1},
 rien:{h:'soft',hc:'#1e1c22',streak:'#d0d4dc',e:'gentle',ec:'#e8c040',sg:'#e8e4da',fit:'coat',c:'#e4e0d6',w:'dagger',m:'smile',crack:1,z:1.08},
 matthias:{h:'crop',hc:'#f0f0f0',e:'sharp',ec:'#e0a040',sg:'#e8b040',fit:'coat',c:'#f0f0f2',w:'fist',m:'grin',shade:1,z:1.36,bw:1.45,jaw:1,sk:'#7a5238'},
 callisto:{h:'none',hc:'#d8d8e0',e:'blank',ec:'#c8a0e8',sg:'#c8a0e8',fit:'drape',c:'#eeeaf0',skirt:'#e4e0ea',skl:89,w:'kara',gat:'#e4dcea',m:'flat',crack:1,z:1.18,sk:'#e8e8ee'},
 kira:{h:'bob',hc:'#f4f4f8',ribbon:'#9a5ad0',e:'sharp',ec:'#9a5ae0',sg:'#b07ae8',fit:'fur',c:'#f0f0f4',w:'dagger',m:'smirk',z:.76},
 ren:{h:'bob',hc:'#1c1a20',e:'timid',ec:'#7a8aa0',sg:'#a0b0c8',fit:'haori',c:'#d8dce4',skirt:'#3a4a6a',skl:86,w:'sword',m:'wob',z:.88,sk:'#f0e6e4'},
 sora:{h:'messy',hc:'#1e1c22',e:'timid',ec:'#5a7a9a',sg:'#e8e8f0',fit:'cape',c:'#f0f0f4',w:'dagger',m:'wob',glass:1,z:.8},
 ravi:{h:'soft',hc:'#a87a5a',e:'spark',ec:'#5a9a7a',sg:'#8ac0a0',fit:'worn',c:'#e0e4e2',w:'none',m:'smile',z:.86},
 albina:{h:'pony',hc:'#8a8c94',e:'flat',ec:'#c04a5a',sg:'#d86a7a',fit:'vest',c:'#e8e8ee',w:'dagger',m:'flat',crack:1,z:1.02,sk:'#eceaf0'},
 hohen:{h:'messy',hc:'#4a78c0',e:'droopy',ec:'#8a9098',sg:'#e8d84a',fit:'army',c:'#3a4a5a',w:'nail',m:'flat',glass:1,beard:0,stache:0,z:1.08},
 alyssa:{h:'twin',hc:'#d8402a',e:'spark',ec:'#e8a030',sg:'#ff7a2a',fit:'army',c:'#6a2a24',w:'rifle',m:'grin',z:.94},
 marton:{h:'crop',hc:'#2a3a6a',e:'gentle',ec:'#e8b040',sg:'#f0e070',fit:'army',c:'#3a4a3a',w:'mace',m:'smile',z:1.08,bw:1.1},
 vespa:{h:'sleek',hc:'#1c1a1e',streak:'#f0d02a',e:'sharp',ec:'#e0c030',sg:'#f0d02a',fit:'coat',c:'#5a6a78',w:'harpoon',m:'flat',glass:1,z:1.22,bw:1.08},
 jamila:{h:'braid',hc:'#2a2024',e:'cool',ec:'#c8904a',sg:'#8ab0c8',fit:'army',c:'#4a5a6a',w:'rifle',m:'flat',z:1.02,sk:'#a8744e'},
 jeanne:{h:'braid',hc:'#1a181c',streak:'#e8c050',e:'gentle',ec:'#f0d03a',sg:'#e8c050',fit:'drape',c:'#d8d4e0',skirt:'#c8c4d4',skl:89,w:'none',m:'smile',z:1.02,sk:'#f6f0ee'},
 couture:{h:'braid',hc:'#1a181c',streak:'#e8c050',e:'gentle',ec:'#f0d03a',sg:'#e8c050',fit:'drape',c:'#f0ece4',skirt:'#e4dccc',skl:89,w:'nail',m:'smile',z:1.12,sk:'#f6f0ee'},
 brandm:{h:'sleek',hc:'#1a1a20',e:'flat',ec:'#c8c8d0',sg:'#e8e4dc',fit:'coat',c:'#141418',w:'nail',m:'flat',top:'#141418',z:1.16,bw:1.15},
 maurice:{h:'slick',hc:'#e0e0e4',e:'droopy',ec:'#6a7a8a',sg:'#b0b0b8',fit:'coat',c:'#8a8c94',w:'cane',m:'flat',beard:1,tie:'#5a4a7a',z:1.08},
 heinrich:{h:'long',hc:'#3a3438',e:'wary',ec:'#c8a04a',sg:'#c89a4a',fit:'cape',c:'#16141a',w:'nail',m:'flat',scar:1,z:1.06},
 mother:{h:'bun',hc:'#c8c4c0',e:'gentle',ec:'#5a6a7a',sg:'#a8a8b0',fit:'coat',c:'#5a5e6a',skirt:'#4a4e5a',skl:88,w:'none',m:'flat',z:.98},
 /* .5장 */
 chicken:{h:'crop',hc:'#d8302a',e:'angry',ec:'#e88a2a',sg:'#f0a83a',fit:'vest',c:'#e8e0d0',apron:'#d85a3a',w:'ladle',m:'grit',band:'#f4ecdc',z:1.16,bw:1.35,sk:'#f0d8b0'},
 posal:{h:'none',hc:'#d8c8a8',e:'gentle',ec:'#8a6a3a',sg:'#e8c86a',fit:'worn',c:'#a88a5a',w:'none',m:'smile',mark:'#d8302a',z:1,bw:1.2},
 olga:{h:'short',hc:'#e8d070',e:'droopy',ec:'#5a9ac0',sg:'#7ac0e0',fit:'open',c:'#3a5a7a',w:'harpoon',m:'grin',blush:1,z:1.12,bw:1.1},
 mika:{h:'pony',hc:'#d8402a',e:'spark',ec:'#4aa07a',sg:'#f0905a',fit:'army',c:'#4a5a6a',w:'spear',m:'open',z:.96},
 rain:{h:'soft',hc:'#5a5a64',e:'cool',ec:'#5a7ac0',sg:'#f08a2a',fit:'coat',c:'#3a5a9a',w:'xbow',cap:'#f08a2a',m:'flat',z:1.02},
 crayon:{h:'soft',hc:'#f4f2ee',e:'spark',ec:'#5a9a4a',sg:'#7ac05a',fit:'brace',c:'#4a8a4a',w:'pen',m:'smile',z:.7},
 domino:{h:'crop',hc:'#c8402a',e:'angry',ec:'#8a5a3a',sg:'#c8804a',fit:'fur',c:'#5a4030',w:'axe',m:'flat',beard:1,z:1.1,bw:1.25,jaw:1},
 dodoru:{h:'none',hc:'#d8402a',e:'spark',ec:'#e8c04a',sg:'#e85a3a',fit:'brace',c:'#c8302a',w:'hammer',m:'grin',cap:'#c8302a',beard:1,z:.74,bw:1.5},
 aengdu:{h:'long',hc:'#1a1a1e',band:'#d8303a',e:'wary',ec:'#8a3a34',sg:'#d8404a',fit:'haori',c:'#3a3e4a',w:'sword',m:'flat',z:.78},
 kimsat:{h:'long',hc:'#1c1c22',gat:'#8a7448',gat2:1,e:'droopy',ec:'#4a8ae8',sg:'#5a9af0',fit:'coat',c:'#4a5058',w:'sword',m:'smirk',tie:'#c8303a',beard:0,z:1.18},
 jun:{h:'sleek',hc:'#1a1a22',e:'sharp',ec:'#8a8aa0',sg:'#c8b06a',fit:'coat',c:'#15151c',w:'kara',m:'flat',z:1.04,tie:'#2a2a34'},
 kaiman:{h:'lpony',hc:'#4a3a2a',e:'spark',ec:'#5ac04a',sg:'#d8403a',fit:'vest',c:'#a82c2c',w:'pistol',m:'smirk',z:1.02},
 herbert:{h:'wave',hc:'#1c1a1e',e:'cool',ec:'#e8c83a',sg:'#e8c050',fit:'coat',c:'#4a3a2a',w:'cane',m:'smile',top:'#2a2018',z:1.06},
 bumble:{h:'soft',hc:'#c89a5a',e:'timid',ec:'#7a6a3a',sg:'#d8b04a',fit:'army',c:'#6a5a3a',w:'none',m:'wob',cap:'#6a5a3a',z:.92},
 tcap:{h:'crop',hc:'#7a6a5a',e:'sharp',ec:'#c8803a',sg:'#d8a04a',fit:'coat',c:'#5a4030',w:'rifle',m:'grit',scar:1,z:1.08,bw:1.1},
 sasha:{h:'crop',hc:'#8a8c94',e:'sharp',ec:'#ff2a2a',sg:'#c84a4a',fit:'open',c:'#3a3c46',w:'claw2',m:'flat',crack:1,z:1.1},
 saude:{...L.sode,m:'smile',e:'sleepy',blush:0},
 qingtao:{h:'lpony',hc:'#7a5236',e:'gentle',ec:'#6a5a4a',sg:'#a89a7a',fit:'haori',c:'#1c1c22',w:'none',m:'smirk',z:.96},
 saihua:{h:'part',hc:'#2a2024',e:'angry',ec:'#8a5ad0',sg:'#b08ae8',fit:'collar',c:'#5a3a7a',w:'sword',m:'grin',mark:'#c8a84a',z:1.02,sk:'#f4e6e0'},
 guest:{h:'long',hc:'#9a9a9e',gat:'#8a7448',e:'sleepy',ec:'#6a7a5a',sg:'#5aa06a',fit:'scarf',c:'#4a4a44',w:'cane',m:'smirk',beard:1,z:1.1},
 im:{h:'helm',hc:'#a83028',e:'sharp',ec:'#e8c04a',sg:'#e8b83a',fit:'army',c:'#b03028',w:'great',m:'flat',tie:'#e8b83a',z:1.24,bw:1.2},
 huazheng:{h:'lpony',hc:'#2a2430',e:'cool',ec:'#8a5ac0',sg:'#b08ae0',fit:'haori',c:'#4a3a6a',w:'spear',m:'flat',z:1.02},
 cheongsan:{h:'crop',hc:'#1c1c22',e:'sharp',ec:'#e0c03a',sg:'#e8c84a',fit:'open',c:'#4a5a3a',w:'spear',m:'flat',scar:1,z:1.12,bw:1.15},
 allen:{h:'helm',hc:'#4a5a6a',e:'blank',ec:'#8ad0f0',sg:'#6ac0e8',fit:'army',c:'#e0e6ea',w:'none',mask:'#2a3a4a',m:'none',z:1.12,bw:1.15},
 benoit:{h:'long',hc:'#5a4a40',e:'sharp',ec:'#e85a2a',sg:'#e86a3a',fit:'fur',c:'#4a2a24',w:'claw2',mask:'#eee6d8',horn:'#e0d6c4',z:1.26,bw:1.15},
 rufo:{h:'hood',hc:'#6a6a74',e:'sharp',ec:'#f0b02a',sg:'#e8402a',fit:'fur',c:'#3a3a44',w:'brush',wolf:1,mask:'#8a8a96',m:'none',z:1.14},
 bhunt:{h:'crop',hc:'#3a2c24',e:'sharp',ec:'#c9a45a',sg:'#b8863a',fit:'cape',c:'#5a2a24',w:'sword',m:'flat',mask:'#2a2420',z:1.04,bw:1.08},
 cosimo:{h:'slick',hc:'#4a3026',e:'droopy',ec:'#8a7a6a',sg:'#a89078',fit:'collar',c:'#24242c',w:'rapier',m:'flat',tie:'#5a1c22',z:1.06},
 kidsol:{h:'crop',hc:'#5a4636',e:'wary',ec:'#c89a5a',sg:'#c8a060',fit:'army',c:'#6a1f22',w:'none',m:'flat',z:.9},
 witness:{h:'sweep2',hc:'#e8e6e0',e:'cool',ec:'#6a6a70',sg:'#a0a0a8',fit:'coat',c:'#5a5c62',w:'none',m:'flat',z:1.04},
 silvano:{h:'sweep2',hc:'#d8d4cc',e:'droopy',ec:'#8a9a8a',sg:'#c8a860',fit:'cape',c:'#3a4a3c',w:'rapier',m:'flat',beard:1,z:1.06},
 leandro:{h:'part',hc:'#5a3a24',e:'gentle',ec:'#d08a3a',sg:'#e0b050',fit:'collar',c:'#7a2a2c',w:'pistol',m:'grin',tie:'#e6d6a8',z:1.05},
 ottavia:{h:'sleek',hc:'#c8c0b8',e:'cool',ec:'#c04a3a',sg:'#d8a83a',fit:'fur',c:'#2c1c20',w:'pistol',m:'flat',tie:'#d8a83a',z:1.16},
 donato:{h:'shag',hc:'#4a3a34',e:'droopy',ec:'#a06ad0',sg:'#9a5ad8',fit:'open',c:'#3a3040',w:'fist',m:'tired',beard:1,scar:1,z:1.18,bw:1.3,jaw:1},
 ilona:{h:'bob',hc:'#2e2a3a',e:'cool',ec:'#a06ad0',sg:'#a878e0',fit:'vest',c:'#3a3248',w:'none',glass:1,m:'flat',z:1},
 marguerite:{h:'lpony',hc:'#8a6a4a',e:'sharp',ec:'#7a8a9a',sg:'#9ab0c0',fit:'coat',c:'#3c4450',w:'none',m:'flat',z:1},
 laszlo:{h:'slick',hc:'#e8e4ec',e:'gentle',ec:'#d02838',sg:'#c03a5a',fit:'collar',c:'#2a1a2c',w:'cane',m:'smile',tie:'#c03a5a',z:1.14,sk:'#f2e8ea'},
 berta:{h:'soft',hc:'#a8a48c',e:'timid',ec:'#c8d060',sg:'#b8c060',fit:'vest',c:'#6a7060',w:'none',m:'wob',z:.95,sk:'#e8e0c8'},
 flavio:{h:'crop',hc:'#9a948c',e:'sleepy',ec:'#6a8a7a',sg:'#8ab0a0',fit:'coat',c:'#d8dcd4',w:'syringe',glass:1,m:'tired',z:1.02},
 gwakmu:{h:'pony',hc:'#1c1a20',gat:'#2a2830',e:'flat',ec:'#7a8aa0',sg:'#6a88b0',fit:'haori',c:'#26303e',w:'sword',m:'none',z:1.12},
 mungyeom:{h:'pony',hc:'#2a2420',e:'timid',ec:'#8a7a5a',sg:'#a8b89a',fit:'haori',c:'#8a9484',w:'brush',m:'flat',z:.96},
 ted:{h:'slick',hc:'#4a4440',e:'droopy',ec:'#6a5a4a',sg:'#a89a8a',fit:'vest',c:'#d8d4ca',w:'none',m:'smile',glass:1,tie:'#5a6a4a',z:1.02,bw:1.2},
 /* 적 */
 hen:{art:'hen',sm:1,sg:'#e8a03a'},krab:{art:'krab',sm:1,sg:'#e0603a'},crab:{art:'crab',sg:'#e0503a'},hohen2:{art:'hohen2',sg:'#5a8ae0'},censor:{art:'censor',sg:'#e8e4dc'},weima:{art:'weima',sg:'#d8404a'},
 santata:{h:'shag',hc:'#f4f0ea',e:'angry',ec:'#f0d03a',sg:'#e8303a',fit:'fur',c:'#8a1820',w:'hammer',m:'grin',beard:1,cap:'#c8202a',z:1.5,bw:1.6,jaw:1,sk:'#c8503a'},
 gnome:{h:'none',hc:'#d8a04a',e:'flat',ec:'#5a7a4a',sg:'#c8403a',fit:'brace',c:'#4a7a4a',w:'hammer',m:'flat',cap:'#c8303a',beard:1,z:.72,bw:1.2},
 timekiller:{h:'sleek',hc:'#3a3228',e:'blank',ec:'#f0d84a',sg:'#d8b04a',fit:'coat',c:'#2c241c',w:'claw2',m:'grin',top:'#1c1610',z:1.26,sk:'#b8904a'},
 cassetti:{h:'part',hc:'#e0c878',e:'sharp',ec:'#e02838',sg:'#e8c050',fit:'collar',c:'#7a1c28',w:'bspear',mask:'#e8c860',m:'none',crack:1,z:1.14,sk:'#f2e6e4',drip:'#c01c28'},
 sancho:{h:'messy',hc:'#e8d070',e:'cool',ec:'#e02030',sg:'#e02838',fit:'cape',c:'#5a101c',w:'bspear',m:'flat',z:1.06,sk:'#f0dcd8'},
 kuro:{h:'short',hc:'#1c1c22',e:'angry',ec:'#8a8aa0',sg:'#6a6a80',fit:'coat',c:'#15151c',w:'kara',m:'grit',z:1.04},
 blade:{h:'pony',hc:'#1c1c22',gat:'#3a3c44',e:'flat',ec:'#5a7a9a',sg:'#5a6a80',fit:'haori',c:'#26282e',w:'sword',m:'flat',z:1.06},
 yurot:{h:'shag',hc:'#5a4a3a',e:'angry',ec:'#d8903a',sg:'#c8803a',fit:'worn',c:'#6a4a34',w:'axe',m:'grit',z:1.04},
 triaxe:{h:'crop',hc:'#4a3a2a',e:'angry',ec:'#a05a3a',sg:'#c8904a',fit:'open',c:'#5a4a34',w:'axe',m:'grin',z:1.04,bw:1.1},
 mao:{h:'hood',hc:'#1a1a22',gat:'#2a2c36',e:'sharp',ec:'#f0e05a',sg:'#5a6a7a',fit:'haori',c:'#14151b',w:'dagger',mask:'#14151b',z:1},
 sa:{h:'pony',hc:'#1a1a22',gat:'#2e2438',e:'sharp',ec:'#b05af0',sg:'#8a4ac8',fit:'haori',c:'#1c1624',w:'claw2',mask:'#1c1624',drip:'#8a4ac8',z:1.06},
 sweep:{h:'helm',hc:'#2a2c34',e:'blank',ec:'#ff2a2a',sg:'#d82a2a',fit:'army',c:'#2f323a',w:'hook',mask:'#1a1c22',m:'none',drip:'#a01c1c',z:1.02,bw:1.1},
 pinframe:{h:'slick',hc:'#4a4a52',e:'flat',ec:'#8a8a94',sg:'#a8a8b0',fit:'coat',c:'#8a8c92',w:'hammer',m:'flat',glass:1,tie:'#3a3a42',z:1.04},
 chuno:{h:'bun',hc:'#2a2420',band:'#e8e0cc',e:'angry',ec:'#a05a3a',sg:'#c8a87a',fit:'haori',c:'#8a7a5a',w:'sword',m:'grit',beard:1,scar:1,z:1.06,bw:1.1},
 fauve:{h:'helm',hc:'#8a4a2a',e:'angry',ec:'#ffd03a',sg:'#e8402a',fit:'worn',c:'#3a4aa0',w:'claw2',mask:'#a85a34',horn:'#7a4024',m:'none',z:1.08,bw:1.2},
 fauve2:{h:'sweep2',hc:'#d8c8a0',e:'sharp',ec:'#ffb02a',sg:'#3a8ae0',fit:'cape',c:'#3a6a5a',w:'brush',mask:'#e8d8b0',m:'none',z:1},
 dover:{h:'sleek',hc:'#6a6a70',e:'cool',ec:'#4a7a8a',sg:'#5a9ab0',fit:'coat',c:'#2f4a5a',w:'hook',m:'flat',cap:'#2f4a5a',scar:1,z:1.12,bw:1.1},
 thirty:{h:'crop',hc:'#c8a060',e:'sharp',ec:'#7a9a5a',sg:'#b0b86a',fit:'open',c:'#5a5a3a',w:'dagger',m:'smirk',mark:'#5a4a3a',z:.98},
 mole:{h:'none',hc:'#6a5a4a',e:'droopy',ec:'#5a5a4a',sg:'#d8a04a',fit:'brace',c:'#6a5a44',w:'hammer',m:'grin',cap:'#d8a03a',beard:1,z:.96,bw:1.4},
 yuchae:{h:'bun',hc:'#d8c04a',e:'gentle',ec:'#5a8a5a',sg:'#e8d84a',fit:'coat',c:'#e8e8e0',w:'syringe',m:'flat',z:1},
 bakha:{h:'messy',hc:'#8ad8b8',e:'spark',ec:'#3a9a7a',sg:'#8ae0c0',fit:'scarf',c:'#4a6a64',w:'pen',m:'smile',z:.84}
});
Object.assign(L,{bong:L.chicken});
const eye=(P,x,y,r,c='#d23020')=>{P(`M${x-r*1.5} ${y}Q${x} ${y-r*1.3} ${x+r*1.5} ${y}Q${x} ${y+r*1.2} ${x-r*1.5} ${y}Z`,'#fff6dc');P(`M${x} ${y}l.1 .1`,c,{w:r*1.05});P(`M${x} ${y}l.1 .1`,'#120810',{w:r*.5,flat:1,tone:0})};
const shell=(P,leg,q,c1,c2,king)=>{leg('M44 170Q14 178 4 214M60 182Q40 196 34 216M140 182Q160 196 166 216M156 170Q186 178 196 214',c2,10);
 P('M56 120Q14 108 10 70M144 120Q186 108 190 70',c2,{w:15});P(`M-10 66Q-18 ${22-q} 14 ${20-q}L8 48L30 ${26-q}Q38 62 10 76Q-4 78 -10 66Z`,c1);P(`M210 66Q218 ${22-q} 186 ${20-q}L192 48L170 ${26-q}Q162 62 190 76Q204 78 210 66Z`,c1);
 P('M100 86Q30 88 24 140Q28 188 100 192Q172 188 176 140Q170 88 100 86Z',c1,{fold:.14});P('M100 98Q52 102 44 136Q70 116 100 116Q130 116 156 136Q148 102 100 98Z',c2,{ns:1});
 P('M78 92V66M122 92V66','#5a2a1c',{w:6});eye(P,78,58,9,'#1a1a1a');eye(P,122,58,9,'#1a1a1a');P('M80 160Q100 174 120 160M88 170V180M100 174V184M112 170V180','#4a1810',{w:4,flat:1,tone:0});
 if(king){P('M60 96L54 44L78 66L100 30L122 66L146 44L140 96Q100 82 60 96Z','#e8c050');P('M100 52l.1 .1','#d8303a',{w:12});for(const[x,y]of[[50,150],[150,150],[66,126],[134,126]])P(`M${x} ${y}l.1 .1`,'#fbe0c0',{w:9})}};
Object.assign(BEAST,{
 krab(P,leg,up){shell(P,leg,up?6:0,'#d8683a','#a8442a',0)},crab(P,leg,up){shell(P,leg,up?8:0,'#c83a2e','#8a2420',1)},
 hen(P,leg,up){const q=up?4:0;leg('M84 176V214M118 176V214M84 214h-14M84 214h12M118 214h-14M118 214h12','#e8a03a',7);P(`M58 ${126-q}Q50 176 84 188Q130 196 156 160Q176 130 184 100Q150 116 128 112Q74 104 58 ${126-q}Z`,'#f4ecdc',{fold:.14});P(`M92 130Q120 126 146 140Q130 166 100 160Z`,'#dccfb4',{ns:1});
  P(`M44 ${64-q}Q40 ${34-q} 72 ${30-q}Q104 ${34-q} 100 ${68-q}Q98 ${100-q} 86 ${128-q}L58 ${126-q}Q46 ${96-q} 44 ${64-q}Z`,'#f0c8a4');P(`M58 ${36-q}Q54 ${10-q} 66 ${18-q}Q70 ${2-q} 80 ${16-q}Q94 ${6-q} 90 ${36-q}Z`,'#d8302a');P(`M50 ${66-q}h12M74 ${66-q}h12`,'#2a1410',{w:4,flat:1,tone:0});P(`M56 ${84-q}L38 ${90-q}L58 ${96-q}Z`,'#e8a03a');P(`M62 ${100-q}Q60 ${114-q} 68 ${112-q}Q74 ${108-q} 70 ${100-q}Z`,'#d8302a')},
 hohen2(P,leg,up){leg('M78 186L70 216M122 186L130 216','#2a3a5a',13);P('M62 78L138 78L158 196Q100 210 42 196Z','#5a78b8',{fold:.24});P('M82 80H118L126 200Q100 206 74 200Z','#e8e4dc',{ns:1});for(const[x,y,r]of[[92,110,10],[108,140,14],[90,170,9],[112,182,7]])P(`M${x} ${y}l.1 .1`,'#b8202a',{w:r});
  const q=up?6:0;for(const[a,b]of[[`M66 92Q24 ${84-q} 6 ${46-q}`,`M6 ${46-q}l-8 -12M6 ${46-q}l2 -14M6 ${46-q}l10 -10`],[`M134 92Q176 ${84-q} 194 ${46-q}`,`M194 ${46-q}l8 -12M194 ${46-q}l-2 -14M194 ${46-q}l-10 -10`],[`M60 126Q18 134 0 ${164-q}`,`M0 ${164-q}l-12 4M0 ${164-q}l-6 12M0 ${164-q}l8 12`],[`M140 126Q182 134 200 ${164-q}`,`M200 ${164-q}l12 4M200 ${164-q}l6 12M200 ${164-q}l-8 12`]]){P(a,'#c02a34',{w:12});P(b,'#e04a50',{w:5})}
  P('M100 64V84','#c8ccd6',{w:12});P('M36 24Q36 -22 100 -24Q164 -22 164 24Q164 66 100 68Q36 66 36 24Z','#c8d0dc',{fold:.08});P('M52 24Q100 -26 148 24Q100 70 52 24Z','#fff8ea',{ns:1});for(const[x,y,r]of[[100,22,24],[76,24,13],[124,22,13],[100,2,9],[100,46,9]]){P(`M${x} ${y}l.1 .1`,'#4a7ae0',{w:r});P(`M${x} ${y}l.1 .1`,'#0a0a14',{w:r*.5,flat:1,tone:0})}},
 censor(P,leg,up){leg('M84 180L78 216M118 180L126 216','#3a3a42',13);P('M64 88H136L146 190Q100 202 54 190Z','#8a8c92',{fold:.22});P('M88 90H112L106 150H94Z','#efeae0',{ns:1});P('M66 96Q34 116 30 158M134 96Q168 108 176 142','#8a8c92',{w:16});
  P('M40 20H150V84H40Z','#26262e');P('M150 34L190 20V84L150 68Z','#4a4a56');P('M186 28V76','#fff6d0',{w:6,flat:1,tone:4});for(const[x,y]of[[66,-2],[122,-2]]){P(`M${x} ${y}l.1 .1`,'#5a5a66',{w:46});P(`M${x} ${y}l.1 .1`,'#1a1a22',{w:14,flat:1,tone:0});for(let i=0;i<5;i++){const a=i*1.256+(up?.4:0);P(`M${x+Math.cos(a)*14} ${y+Math.sin(a)*14}l.1 .1`,'#1a1a22',{w:7,flat:1,tone:0,ns:1})}}
  P('M40 60Q10 84 24 124Q40 160 16 206','#5a4a3a',{w:9});for(let i=0;i<8;i++)P(`M${22+i%2*4} ${78+i*16}h4`,'#e8dcc0',{w:4,flat:1,ns:1});P('M58 40H128V66H58Z','#efe6d2',{ns:1});P('M66 50h54M66 58h36','#6a6258',{w:2.6,flat:1,tone:1,ns:1})},
 weima(P,leg,up){const q=up?6:0;leg(`M66 160L52 ${186}L58 216M88 166L84 216M150 160L166 186L158 216M172 154L188 180L184 216`,'#4a2a24',11);P('M56 130Q60 104 100 112Q150 104 182 122Q196 150 172 168Q110 180 66 168Q50 154 56 130Z','#6a3a30',{fold:.14});P('M182 126Q214 130 206 176','#1c1a1e',{w:9});
  P(`M52 ${70-q}H92L98 134Q76 142 54 134Z`,'#a8242e',{fold:.2});P(`M58 ${78-q}Q26 ${88-q} 18 ${60-q}M88 ${78-q}Q116 ${92-q} 124 ${68-q}`,'#a8242e',{w:14});P(`M18 ${58-q}l.1 .1M124 ${66-q}l.1 .1`,'#f0c8a4',{w:13});P(`M-10 ${130-q}L40 ${-20-q}`,'#6a4a34',{w:6});P(`M34 ${-8-q}Q66 ${-40-q} 48 ${-62-q}Q30 ${-44-q} 26 ${-22-q}Z`,'#d8dce4');
  P(`M48 ${44-q}Q46 ${10-q} 74 ${8-q}Q102 ${10-q} 100 ${44-q}Q98 ${72-q} 74 ${74-q}Q50 ${72-q} 48 ${44-q}Z`,'#f0c8a4');P(`M42 ${66-q}Q34 ${0-q} 74 ${-2-q}Q114 ${0-q} 106 ${70-q}Q98 ${50-q} 96 ${28-q}Q74 ${34-q} 54 ${28-q}Q52 ${50-q} 42 ${66-q}Z`,'#1a1a20',{fold:.1});P(`M58 ${44-q}h10M80 ${44-q}h10`,'#ff3a3a',{w:5,flat:1,tone:4});P(`M66 ${62-q}Q74 ${56-q} 82 ${62-q}`,'#4a0d16',{w:4});P('M62 100Q74 120 66 132','#d02a30',{w:6})}
});
}
/* 갈림 이야기 셋째 묶음의 외형(tool/if) */
for(const x of IFT)if(x.look)A.look[x.k]=x.look;
/* 거울 너머의 두 사람. 밀레나: 지휘팀 직원, 회색 외투와 목발 / 막스: 편지 가방을 든 오랜 친구 */
Object.assign(A.look,{milena:{h:'lpony',hc:'#6a4a38',e:'gentle',ec:'#5a8a9a',sg:'#e8b85a',fit:'coat',c:'#8a8e98',w:'cane',m:'smile',z:.96,sk:'#f4dccb'},
 max:{h:'messy',hc:'#8a7a5a',e:'droopy',ec:'#6a5a48',sg:'#c8a06a',fit:'scarf',c:'#4a4438',w:'none',m:'flat',glass:1,z:1.04,sk:'#ecd0b8'}});
/* 거울 너머 본사의 부장들(사람 모습). 그림이 들어오기 전에는 이름표를 단 두건으로 선다 */
for(const[k,sg,w]of[['malkuth','#d8a850','none'],['yesod','#9a6ac8','none'],['hod','#e8883a','none'],['netzach','#5aa85a','none'],['tiphereth','#e8c84a','none'],['gebura','#d0404a','great'],['chesed','#4a8ad8','none'],['binah','#c8a040','none'],['hokma','#a8b0b8','none']])A.look['bu_'+k]={h:'short',sg,fit:'coat',c:'#2a2a35',w,z:1};
