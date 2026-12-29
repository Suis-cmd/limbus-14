/* 갈래끼리 잇기: LINK_ 의 글을 장면 lk2_번호 로 만든다. 사건으로 가는 길에(C.depart) 조건이 맞는 것을 둘까지 보여 준다. linkset.js 참고 */
const LINK=[];
{const all=LINK_.join('\n').split(/\n(?=@)/).map(x=>x.trim()).filter(Boolean),nm=x=>x=='yuri'?/^유리\||유리가 |유리는 |유리를 |유리와 /:x=='muk'?/^조시마/:null;
all.forEach((b,i)=>{const L=b.split('\n').map(x=>x.trim()).filter(Boolean),[a,c,bg]=L[0].slice(1).split('|'),id='lk2_'+i;if(!ARC[a]||!bg)throw Error('잇는 이야기 '+L[0]);
 const tx=[],ch=[],an=[];for(const l of L.slice(1))if(l[0]=='?'){const p=l.slice(1).trim().split(' ~ ');if(p.length!=2)throw Error('잇는 선택 '+l);ch.push('?? '+p[0]);an.push(p[1])}else{if(ch.length)throw Error('잇는 줄 '+l);tx.push(l)}
 if(ch.length!=2||!tx.length)throw Error('잇는 이야기의 선택지 '+L[0]);
 const f=`lk${i}_`;STORY.push(`\n:${id}\n!${bg}\n${tx.join('\n')}\n${ch.map((x,j)=>/\}$/.test(x)?x.replace(/\}$/,`,${f}${j}}`):x+` {${f}${j}}`).join('\n')}\n${an.map((x,j)=>`[${f}${j}] ${x}`).join('\n')}\n>_end\n`);
 const ps=[...c.matchAll(/(?:^|&)([a-z]+)(?=&|$)/g)].map(m=>m[1]).filter(x=>PPL[x]);LINK.push({id,a,c:c+ps.map(x=>`&!dead_${x}&!gone_${x}`).join('')})})}
