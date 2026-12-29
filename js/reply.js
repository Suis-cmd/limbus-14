/* REPLY 의 글을 장면에 끼운다. 고른 선택지에 표시 y_장면_줄번호 를 남기고, 그 표시가 있을 때만 이어지는 줄을 보여 준다 */
{const bare=x=>x.replace(/[“”"]/g,'');let id='',at='',seen=new Set();
 for(const raw of REPLY.join('\n').split('\n')){const s=raw.trim();if(!s)continue;
  if(s[0]=='#'){const m=s.match(/^#(\w+)(?: @(.+))?$/);id=m[1];at=m[2]||'';if(!C.scenes.o[id])throw Error('이어지는 말: 없는 장면 '+id);continue}
  const m=s.match(/^(\d)(?:\^)? ~ (.+)$/);if(!m)throw Error('이어지는 말: 줄 '+s);const n=+m[1],L=C.scenes.o[id];let done=0;
  for(let i=0;i<L.length&&!done;i++){if(L[i].k!='ch')continue;let j=i;while(L[j]&&L[j].k=='ch')j++;const cs=L.slice(i,j);if(at&&!cs.some(c=>bare(c.x).includes(bare(at)))){i=j-1;continue}
   const c=cs[n];if(!c||c.to)throw Error('이어지는 말: 선택지 '+id+' '+n);const gi=L.slice(0,i).filter((l,q,a)=>l.k=='ch'&&(!q||a[q-1].k!='ch')).length,key=`y_${id}_${gi}${n}`;if(seen.has(key))throw Error('이어지는 말: 겹침 '+key);seen.add(key);
   /* 이 선택들의 표시로만 나오는 줄이 바로 뒤에 붙어 있으면 그 뒤에 잇는다. 다른 장면으로 넘어가는 줄은 넘지 않는다 */
   const fl=new Set(cs.flatMap(c=>(c.fx||'').split(',')).map(x=>x.trim()).filter(x=>x&&!/[+\-:]/.test(x)));let e=j;while(L[e]&&L[e].k!='go'&&L[e].k!='ch'&&(L[e].yr||L[e].w&&L[e].w.split('&').some(p=>fl.has(p.replace(/^!/,'')))))e++;
   /* 첫 반응 한 줄 바로 다음, 뒷일보다 앞에 놓는다 */
   const mine=new Set((c.fx||'').split(',').map(x=>x.trim()).filter(x=>x&&!/[+\-:]/.test(x)));let p=j;for(let q=j;q<e;q++)if(L[q].w&&L[q].w.split('&').some(x=>mine.has(x))){p=q+1;while(L[p]&&L[p].on)p++;if(L[q].k!='fx')break}
   if(p==j&&s[1]!='^')p=e;c.fx=[c.fx,key].filter(Boolean).join(',');
   const l=m[2].split(' / ').map(x=>{const v=C_line(x.replace(/^(\[[^\]]+\])(?=\S)/,'$1 '));v.w=v.w?key+'&'+v.w:key;v.yr=1;return v});L.splice(p,0,...l);done=1}
  if(!done)throw Error('이어지는 말: 자리 없음 '+id+' '+at+' '+n)}
 C.replyN=seen.size}
