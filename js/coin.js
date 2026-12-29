/* 전투 화면에 쓰는 문양과 코인. 문양은 전부 직접 그린 도형이다 */
const Hx=(()=>{
 const oct=(r,a=22.5,n=8)=>'M'+Array.from({length:n},(_,i)=>{const t=(a+i*360/n)*Math.PI/180;return(32+Math.cos(t)*r).toFixed(1)+' '+(32+Math.sin(t)*r).toFixed(1)}).join('L')+'Z';
 /* E.G.O와 파괴 불가 기술의 테두리에는 가시가 돋는다 */
 const spike='M'+Array.from({length:32},(_,i)=>{const t=(i*11.25+5.6)*Math.PI/180,r=i%2?27.5:32;return(32+Math.cos(t)*r).toFixed(1)+' '+(32+Math.sin(t)*r).toFixed(1)}).join('L')+'Z';
 const G={
  slash:['<path d="M12 47C31 45 47 31 51 11C56 36 38 54 12 47Z"/><path d="M12 36C24 34 34 26 38 13C40 29 28 40 12 36Z" opacity=".55"/>',
   '<path d="M50 11 43 13 20 38 25 43 49 19Z"/><path d="M15 36 28 49 25 52 20 47 14 53 11 50 17 44 12 39Z"/>',
   '<path d="M50 11 43 13 26 31 32 37 49 19ZM14 11 21 13 51 45 46 50 15 19Z"/><path d="M12 41 23 52 20 55 9 44ZM52 41 41 52 44 55 55 44Z"/>',
   '<path d="M10 40C26 12 46 12 55 22C41 20 27 28 22 45C19 47 13 46 10 40Z"/><path d="M27 48C32 38 42 33 53 34C44 38 38 43 35 52Z" opacity=".6"/>'],
  pierce:['<path d="M53 11 45 32 40 27 17 50 14 47 37 24 32 19Z"/>',
   '<path d="M55 32 39 23 41 29 9 29 9 35 41 35 39 41Z"/><path d="M42 17 32 11 33 15 15 15 15 19 33 19 32 23ZM42 47 32 41 33 45 15 45 15 49 33 49 32 53Z" opacity=".6"/>',
   '<path d="M32 7 37 27 34 26 34 56 30 56 30 26 27 27Z"/><path d="M17 16 21 31 19 30 19 48 15 48 15 30 13 31ZM47 16 51 31 49 30 49 48 45 48 45 30 43 31Z" opacity=".6"/>',
   '<path d="M52 12 30 27 36 33Z"/><circle cx="25" cy="39" r="12"/><circle cx="25" cy="39" r="6" fill="#120b0c"/>'],
  blunt:['<path d="M20 12 47 12 51 19 47 28 20 28 14 23 14 17Z"/><path d="M29 30 36 30 37 54 28 54Z"/>',
   '<path d="M16 25 21 17 27 20 32 15 38 19 44 17 50 25 49 38 43 46 21 46 15 38Z"/><path d="M22 48H42V54H22Z" opacity=".6"/><path d="M27 21V32M38 20V32M16 34H38" stroke="#120b0c" stroke-width="2.4" fill="none"/>',
   '<path d="M32 6 37 22 52 13 43 27 59 32 43 37 52 51 37 42 32 58 27 42 12 51 21 37 5 32 21 27 12 13 27 22Z"/><circle cx="32" cy="32" r="6" fill="#120b0c"/>',
   '<path d="M41 9 54 22 42 34 29 21Z"/><path d="M33 29 38 34 17 55 11 49Z"/><path d="M15 14 24 19M12 26 22 25" stroke="currentColor" stroke-width="4" fill="none" opacity=".6"/>'],
  guard:['<path d="M32 9 51 16V31C51 43 43 51 32 56C21 51 13 43 13 31V16Z"/><path d="M32 16V49C39 45 44 39 44 31V21Z" fill="#120b0c" opacity=".55"/>'],
  evade:['<path d="M13 45 27 32 13 19H24L38 32 24 45ZM33 45 46 32 33 19H42L56 32 42 45Z"/>'],
  counter:['<path d="M12 33C13 19 24 12 35 13C46 14 53 23 52 33C51 44 42 51 32 51L32 44C39 44 45 39 45 32C45 25 40 20 33 20C26 20 21 25 20 33H27L16 45 5 33Z"/>'],
  say:['<path d="M11 15H53V42H31L20 53V42H11Z"/><path d="M20 24H44M20 32H36" stroke="#120b0c" stroke-width="3.4" fill="none"/>'],
  tell:['<path d="M10 14C19 11 27 12 32 17C37 12 45 11 54 14V47C45 44 37 45 32 50C27 45 19 44 10 47Z"/><path d="M32 18V48" stroke="#120b0c" stroke-width="3" fill="none"/>'],
  none:['<path d="M22 24C22 11 43 11 43 24C43 33 34 33 34 40H29C28 31 36 30 36 24C36 19 28 19 28 24ZM29 44H35V51H29Z"/>']};
 const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.codePointAt(0))>>>0;return h};
 /* 죄악 일곱 문양 */
 const S={wrath:'M33 4C36 15 51 21 51 38C51 51 42 59 32 59C21 59 13 51 13 40C13 31 18 26 21 19C24 24 25 27 28 28C27 19 28 11 33 4ZM32 53C38 53 42 48 42 43C42 36 36 34 34 28C32 35 23 37 23 45C23 50 27 53 32 53Z',
  lust:'M32 57C20 47 7 37 7 24C7 9 26 7 32 20C38 7 57 9 57 24C57 37 44 47 32 57ZM32 45C39 39 47 32 47 25C47 17 38 18 35 28L32 36 29 28C26 18 17 17 17 25C17 32 25 39 32 45Z',
  sloth:'M32 5 56 18V45L32 59 8 45V18ZM32 14 18 22 32 30 46 22ZM15 29V41L28 49V36Z',
  glut:'M54 8C57 34 45 53 25 51C22 53 19 57 17 60L10 56C13 51 16 47 19 44C10 22 28 9 54 8ZM44 18C34 21 25 31 22 42C31 39 39 29 44 18Z',
  gloom:'M32 5C49 5 59 18 59 32C59 48 47 59 32 59C18 59 9 50 9 38C9 26 18 19 28 19C38 19 44 26 44 34C44 41 39 46 32 46L31 39C35 39 37 37 37 34C37 29 33 27 28 27C22 27 17 31 17 38C17 46 23 51 32 51C43 51 51 43 51 32C51 21 43 13 32 13C25 13 20 15 15 20L9 14C15 8 23 5 32 5Z',
  pride:'M32 3 39 22 37 45H27L25 22ZM15 17 23 32 25 49 12 45 9 30ZM49 17 41 32 39 49 52 45 55 30ZM19 52H45V59H19Z',
  envy:'M32 4 38 14 49 10 50 21 60 26 53 34 57 45 46 47 42 57 32 52 22 57 18 47 7 45 11 34 4 26 14 21 15 10 26 14ZM32 22A10 10 0 1 0 32 42A10 10 0 1 0 32 22Z'};
 const glyph=(t,n='')=>{const l=G[t]||G.none;return l[hsh(n)%l.length]};
 /* 상태 일곱 가지의 문양 */
 const T={burn:'M13 2C14 7 20 9 20 15.5C20 20 16.5 22.5 12 22.5S4 20 4 15.5C4 11.5 6.5 10 7.5 6.5C9 8 9.8 9.2 10 11C11.8 8.8 12.8 6 13 2ZM12 20C14 20 15.6 18.6 15.6 16.6C15.6 14.4 13.6 13.6 12.8 11.6C12 14 8.6 14.4 8.6 17C8.6 18.8 10 20 12 20Z',
  bleed:'M12 1.5C15.5 7 19.5 10.8 19.5 15.4A7.5 7.5 0 0 1 4.5 15.4C4.5 10.8 8.5 7 12 1.5ZM8 14.2C7.2 17.6 9.4 20 12.2 20.2C10.4 18.8 9.6 16.8 10 14.2Z',
  tremor:'M12 1.5 15 8 12.6 11.2 15.6 15.2 12 22.5 9.8 15.6 11.4 12.2 8.6 8.6ZM5.2 5.5 7 7.2C5.2 10 5.2 14 7 16.8L5.2 18.5C2.2 14.8 2.2 9.2 5.2 5.5ZM18.8 5.5C21.8 9.2 21.8 14.8 18.8 18.5L17 16.8C18.8 14 18.8 10 17 7.2Z',
  rupture:'M12 1 14 7.6 20 3.8 17 10 23 12.4 16.8 14.4 19.6 20.6 13.6 17 11.4 23 9.4 16.8 3.4 19.8 6.8 13.8 1 11.2 7.2 9.4 4.4 3.4 10 7ZM12.2 9.4 10 12.8 12.6 12.6 11.4 15.6 14.4 11.6 11.8 11.8Z',
  sink:'M10.4 1.5H13.6V9H17.6L12 15.4 6.4 9H10.4ZM2 15.4C4.4 13.6 6 15.6 7.4 16.4C9 17.4 10.4 17 12 16C14 17.2 15.4 17.2 17 16.2C18.6 15.2 20 14 22 15.4V18C20 16.8 18.8 18 17.4 18.8C15.4 19.8 13.8 19.6 12 18.6C10.2 19.6 8.4 19.8 6.6 18.8C5.2 18 4 16.8 2 18ZM5 20.6H19V22.6H5Z',
  poise:'M2 8.4H13.2C15.4 8.4 15.8 5.4 13.8 5.2C12.6 5.1 12 5.9 12.1 7H9.7C9.4 4.4 11.2 2.7 13.6 2.7C18.8 2.7 18.6 10.9 13.4 10.9H2ZM2 12.6H18.2C23 12.6 23 20.2 18 20C15.8 19.9 14.5 18.4 14.7 16.4H17C17 17.3 17.5 17.7 18.2 17.7C20 17.7 20 15 18.2 15H2ZM4 16.6H12.4V18.8H4Z',
  charge:'M14.4 1.5 4.5 13.4H10.6L8.6 22.5 19.5 9.8H13Z'};
 return{glyph,
  st:k=>`<svg class="ic_" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${T[k]}"/></svg>`,
  sin:k=>`<svg class="sin_" viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="${S[k]}"/></svg>`,
  /* 문양 하나. sp가 있으면 가시 테두리 */
  svg:(t,n,sp)=>`<svg class="hx_" viewBox="0 0 64 64" aria-hidden="true">${sp?`<path class="o" d="${spike}"/>`:''}<path class="a" d="${oct(sp?27:30)}"/><path class="b" d="${oct(sp?22.5:24.5)}"/><g class="g" transform="translate(${sp?10.5:8.6} ${sp?10.5:8.6}) scale(${sp?.67:.73})">${glyph(t,n)}</g></svg>`,
  gear:`<svg class="gear" viewBox="0 0 100 100" aria-hidden="true"><path class="t" d="${(()=>{let d='';for(let i=0;i<10;i++){const a=i*36,p=(r,x)=>{const t=(a+x)*Math.PI/180;return(50+Math.cos(t)*r).toFixed(1)+' '+(50+Math.sin(t)*r).toFixed(1)};d+=(i?'L':'M')+p(38,-12)+'L'+p(48,-7)+'L'+p(48,7)+'L'+p(38,12)}return d+'Z'})()}"/><circle cx="50" cy="50" r="30" class="i"/><circle cx="50" cy="50" r="21" class="c"/><path class="h" d="M50 36V50L60 56"/></svg>`}
})();
/* 상태 표시: 색 문양 + 위력(큰 수) + 남은 횟수(작은 수). 충전은 횟수만 센다 */
const STC={burn:'#ff9242',bleed:'#ff4f55',tremor:'#f0c23e',rupture:'#5fd98a',sink:'#5cb6ff',poise:'#bfe9e6',charge:'#7ce4ff'};
const stChip=(k,v)=>`<span class="stc" style="--s:${STC[k]}" aria-label="${STN_[k][0]} ${k=='charge'?'횟수 '+v.c:`위력 ${v.p}, 횟수 ${v.c}`}">${Hx.st(k)}<b>${k=='charge'?v.c:v.p}</b>${k=='charge'?'':`<small>${v.c}</small>`}</span>`;
/* 효과 설명 속의 상태 이름에 같은 문양을 붙인다 */
const stWord=t=>t.replace(/(화상|출혈|진동|파열|침잠|호흡|충전)(?= (위력|횟수|폭발))/g,w=>{const k=Object.keys(STN_).find(k=>STN_[k][0]==w);return`<span class="stw" style="--s:${STC[k]}">${Hx.st(k)}${w}</span>`});
/* 기술 하나의 문양: 죄악 색 테두리에 공격 유형 그림 */
const skHx=k=>k?Hx.svg(k.ego?k.t:k.t||k.k||'none',k.n,k.ego):Hx.svg('none');

/* ---- 코인 ---- 앞뒷면이 있는 원판을 실제로 던져 돌린다. h=앞면, t=뒷면, x=부서짐 */
const Coin={
 one:(c='')=>`<i class="cn ${c}"><u class="f"></u><u class="k"></u></i>`,
 row:(n,c='')=>`<div class="coins">${Array.from({length:n},()=>Coin.one(c)).join('')}</div>`,
 face(e,h){e.classList.remove('h','t','x','n');e.classList.add(h?'h':'t')},
 /* 위로 튀어 올라 돌다가 정해진 면으로 떨어진다. 면은 미리 정해 두므로 도중에 건너뛰어도 결과가 맞다 */
 toss(e,h,ms,up=44,lag=0){if(!e)return;const was=e.classList.contains('t')?180:0;Coin.face(e,h);if(calm||!e.animate)return;const end=720+(h?0:180),T=(y,r,s=1)=>`translateY(${y}px) rotateX(${r}deg) scale(${s})`,mid=was+(end-was)*.56;
  return e.animate([{transform:T(0,was),easing:'cubic-bezier(.15,.6,.4,1)'},{transform:T(-up,mid,1.18),offset:.52,easing:'cubic-bezier(.6,0,.85,.4)'},{transform:T(0,end),offset:.9},{transform:T(-3,end),offset:.95},{transform:T(0,end)}],{duration:ms,delay:lag,fill:'backwards'})},
 /* 숫자가 한 번 튄다 */
 bump(e,k=1){if(!calm&&e.animate)e.animate([{transform:'scale(1.35)',filter:'brightness(1.7)'},{transform:'none',filter:'none'}],{duration:170/k,easing:'ease-out'})},
 /* 금이 가며 조각난다 */
 crack(e,ms=460){if(!e||e.classList.contains('x'))return;const h=e.classList.contains('h');e.classList.remove('h','t');e.classList.add('x');if(calm||!e.animate)return;
  const P=['0 0,56% 0,40% 52%,0 38%','56% 0,100% 0,100% 44%,40% 52%','100% 44%,100% 100%,58% 100%,40% 52%','58% 100%,0 100%,0 38%,40% 52%'];
  P.forEach((p,i)=>{const s=document.createElement('s');s.className=h?'h':'t';s.style.clipPath=`polygon(${p.replace(/(^|,)0 /g,'$10% ')})`;e.append(s);const dx=[-22,20,24,-18][i],dy=[-20,-26,16,20][i];s.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.35}px,${dy*.35-8}px) rotate(${dx*3}deg)`,opacity:1,offset:.35},{transform:`translate(${dx}px,${dy+34}px) rotate(${dx*11}deg)`,opacity:0}],{duration:ms,easing:'ease-out',fill:'forwards'}).onfinish=()=>s.remove()})}
};
