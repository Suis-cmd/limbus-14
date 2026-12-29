/* 우리 없이 끝난 사건은 그날부터 열이틀(늦어도 여든여덟째 날까지) 늦게 찾아갈 수 있다. G.lt[사건] = 끝난 날.
   가지 않아도 잃는 것은 없고, 때가 지나면 조용히 닫힌다 */
C.LTDAY=12;
C.lateArcs=(G,r)=>G.fin||!G.lt?[]:Object.keys(G.lt).map(k=>'lt_'+k).filter(k=>ARC[k]&&(!r||ARC[k].r==r)&&C.state(G,k)=='open').sort((a,b)=>C.due(G,a)-C.due(G,b));
{const du=C.due,st=C.state,sh=C.shut,fl=C.flee,fi=C.finish,T=' 늦었지만 찾아가 보면 아직 할 수 있는 일이 있을지도 모른다.';
 C.due=(G,id)=>{const l=ARC[id].late;return l?Math.min(88,((G.lt||{})[l]??-99)+C.LTDAY):du(G,id)};
 C.state=(G,id)=>{const a=ARC[id];if(!a.late)return st(G,id);if(G.done[id])return G.done[id];return(G.lt||{})[a.late]!=null&&G.done[a.late]=='miss'&&G.day<=C.due(G,id)&&C.test(G,a.c)?'open':'wait'};
 const mark=(G,k)=>{if(!ARC['lt_'+k]||G.fin)return 0;(G.lt=G.lt||{})[k]=G.day;return C.state(G,'lt_'+k)=='open'};
 C.shut=(G,k)=>{const r=sh(G,k);if(mark(G,k)){const n=G.news[G.news.length-1];if(n)n.x+=T}return r};
 C.flee=(G,B)=>{const id=!G.run&&!G.tl?G.arc:'',r=fl(G,B);if(id&&G.done[id]=='miss'&&mark(G,id)){const n=[...G.news].reverse().find(n=>n.x.startsWith('우리가 물러난 뒤'));if(n&&!n.x.endsWith(T))n.x+=T}return r};
 C.finish=(G,id)=>{if(!ARC[id].late)return fi(G,id);G.done[id]='done';C.pass(G,ARC[id].days);G.arc='';G.col=-1;C.unsplit(G);C.rest(G,.5,4)}}
