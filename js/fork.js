/* 갈림 이야기 25편에 이어지는 장면. 앞에서 무엇을 골랐는지에 따라 서로 다른 장면이 열리고, 거기서 고른 것이 마지막 싸움과 뒷이야기에 남는다.
   FORK(사건, 이 장면 다음에, [[조건, 칸 이름, 장면], ...]) 은 칸 하나를 끼운다. 조건에 맞는 장면만 나온다.
   GRAFT 는 [장면, 이 글이 든 줄 다음에, 끼울 줄들] 이다. FORKED 에는 끼운 자리를 적어 예전 저장의 칸 번호를 옮길 때 쓴다 */
const FORKED={};
const FORK=(a,sc,l)=>{const c=ARC[a].cols,i=sc?c.findIndex(k=>k.some(n=>[n.sc,n.pre,n.post].includes(sc))):-1;if(sc&&i<0)throw Error('갈래 자리 '+a+' '+sc);
 c.splice(i+1,0,l.map(([w,n,s])=>({t:'ev',n,sc:s,if:w})));(FORKED[a]=FORKED[a]||[]).push(i+1)};
/* 예전 저장에서 지나온 칸 번호를 새 번호로 옮긴다. 끼운 순서대로 뒤로 민다 */
const FORK_COL=(a,c)=>{for(const i of FORKED[a]||[])if(c>=i)c++;return c};
