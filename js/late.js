/* 늦게 찾아가는 이야기(late1~3.js)를 사건과 장면으로 만든다. 사건 이름은 lt_원래사건, x:1 이라 다른 규칙(기한, 본사 지시, 이탈)에는 섞이지 않는다.
   언제 열리는지는 lateset.js 에 있다 */
{const fx=t=>{const m=t.match(/^(.*?)\s*(\{[^}]*\})?$/);return[m[1],m[2]||'']};
for(const b of LATE_.join('\n').split(/\n(?=@)/)){const L=b.trim().split('\n').map(x=>x.trim()).filter(Boolean);if(!L.length)continue;
 const[k,n,s,bg]=L[0].slice(1).split('|'),a=ARC[k],id='lt_'+k;if(!a||!bg||ARC[id])throw Error('늦은 이야기 '+L[0]);
 const ch=[],tx=[],ec=[];for(const l of L.slice(1)){if(l[0]=='?'){const p=l.slice(1).trim().split(' ~ ');if(p.length!=3)throw Error('늦은 선택 '+l);ec.push(`${ch.length} ~ ${p[1]} ~ ${p[2]}`);ch.push('?? '+p[0])}else if(ch.length)throw Error('늦은 줄 '+l);else tx.push(l)}
 if(ch.length!=2||!tx.length)throw Error('늦은 이야기의 선택지 '+k);
 /* 글에 나오는 사람이 그 뒤에 죽었으면 열리지 않는다. 이 사건이나 이 사건의 조건 때문에 이미 죽은 사람은 죽은 채로 나온다 */
 const all=L.join(' '),dead=new Set([...((a.missfx||'')+','+(a.c||'')).matchAll(/(?:^|[^!])dead[:_](\w+)/g)].map(m=>m[1])),nm=x=>({yuri:/유리(가|는|와|의|에게|를| )(?! 벽|공|창)/,muk:/조시마/}[x]||new RegExp(PPL[x].n.replace(/^(은봉이네).*/,'$1 사장').replace(/^신부 /,'')));
 const who=[...new Set([...Object.keys(PPL).filter(x=>PPL[x].n&&PPL[x].n.length>1&&nm(x).test(all)),...[...all.matchAll(/ally:(\w+)/g)].map(m=>m[1])])].filter(x=>!dead.has(x)&&!({zilu:1,toma:1,library:1,origin:1,saude:k=='calw',ravi:k=='maggot',aya:!/^(d02|threeoffice)$/.test(k),yuri:/^(lobcorp|paperkid)$/.test(k)}[x]));
 LATE[k]={n,s,who,to:`${tx.join(' ')}`};
 ARC[id]={late:k,x:1,iff:0,r:a.r,n,s,bg,open:0,due:88,days:1,risk:-12,lv:[1,24],who:a.who,by:a.by,intro:id,c:who.map(x=>'!dead_'+x).join('&'),pitch:`${s} 이미 우리 없이 끝난 일입니다. 그래도 지금 가면 아직 할 수 있는 일이 있어요.`,know:'',news:'',miss:'',missfx:'',cols:[]};
 STORY.push(`\n:${id}\n!${bg}\n${tx.join('\n')}\n${ch.join('\n')}\n>_end\n`);ECHO.push(`#${id}\n${ec.join('\n')}`)}}
