/* 강함 단계: 원작에서 강한 쪽이 이 게임에서도 강하게 나온다. 값은 [체력 배수, 위력 가감, 피해 배수].
   HEFT(js/heft.js)는 진행도에 맞춘 무게이고, 여기 값은 그 적이 원래 얼마나 센가를 나타낸다. 이야기 난이도에는 MSC 만큼만 싣는다 */
const MIGHT={
 ab:[[.8,-1,.85],[.95,0,1],[1.08,1,1.2],[1.18,1,1.45],[1.3,1,1.7]],/* ZAYIN TETH HE WAW ALEPH */
 gs:[[.95,0,.95],[.95,-1,.8],[.95,-1,.8],[1.05,0,1],[1.2,1,1.3],[1.25,0,1.4]],/* 뜬소문 도시 전설 도시 질병 도시 악몽 도시의 별 불순물 */
 or:[[.95,0,.9],[1.05,0,1.1],[1.1,1,1.25],[1.25,1,1.5]],/* 여명 정오 어스름 자정 */
 foe:{
  /* 다섯 손가락의 아비. 도시에서 손꼽히게 강하다 */
  matthias:[1.12,1,1.35],callisto:[1,0,1.1],valen:[1.3,1,1.4],rien:[1.3,1,1.4],yoru:[1.15,1,1.35],
  /* 특색 해결사, 첫 번째 혈귀, 뇌횡, 마왕 */
  silence:[1.1,0,1.05],quixote:[1.35,1,1.4],leiheng:[1.12,1,1.25],erlking:[1.05,0,1.05],ricardo:[1,1,1.3],sancho:[1,0,1.1],
  /* 아비보다 한참 아래인 사람들 */
  souschef:[.95,-1,.95],taxman:[1,0,1]}
};
const MSC=[.35,1,1.1];
/* 부서 만남의 강적 */
C.might=n=>{const k=C.key(n),f=FOE[k]||{};if(k.startsWith('or_'))return MIGHT.or[+k.slice(-1)];if(f.gs){const r=Object.values(RECEP).find(x=>x.foes[0]==k);return r&&MIGHT.gs[r.r]}
 if(k.startsWith('ab_')&&ABNO[k.slice(3)])return MIGHT.ab[ABNO[k.slice(3)].g];const i=SEPH.findIndex(s=>s.id==k);if(i>=0)return[1+.015*i,i>5?1:0,1+.05*i+(k.includes('gebura')||k.includes('binah')?.1:0)];return MIGHT.foe[k]};
{const h0=C.hard;C.hard=(G,n)=>{const h=h0(G,n),m=C.might(n);if(!m)return h;const s=MSC[G.diff]??1;return[h[0]*(1+(m[0]-1)*s),h[1]+Math.round(m[1]*s),h[2]*(1+(m[2]-1)*s),h[3]]}}
/* 강한 상대일수록 얻는 것도 많다 */
for(const a of Object.values(ABNO))if(FOE[a.id])FOE[a.id].xp=[.35,.42,.5,.62,.8][a.g];
for(const r of Object.values(RECEP))FOE[r.foes[0]].xp=[.4,.45,.5,.58,.68,.8][r.r];
