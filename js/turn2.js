/* turn.js 의 CUT 과 WHEN 을 모든 줄이 끼워진 뒤에 적용한다. link.js 의 덧줄도 여기서 함께 정리한다 */
{const o=C.scenes.o,find=(s,a)=>{const L=o[s],i=L?L.findIndex(l=>[l.who,l.x].filter(Boolean).join('| ').includes(a)):-1;if(i<0)throw Error('자를 자리 '+s+' '+a);return i},and=(w,c)=>(w?w+'&':'')+c;
 for(const[s,a,n]of CUT){const L=o[s],i=find(s,a),bg=L.slice(0,i).filter(l=>l.k=='bg'&&!l.w).pop();if(o[n])throw Error('장면 겹침 '+n);o[n]=[...(bg?[{...bg}]:[]),...L.splice(i)];L.push({k:'go',to:n});C.scenes.ids.push(n);if(C.fall[s]){C.fall[n]=C.fall[s];delete C.fall[s]}}
 for(const[s,a,c]of WHEN){const l=o[s][find(s,a)];l.w=and(l.w,c)}
 /* 캐서린이 살아서 히스클리프만 잊은 길에서는, 세상이 캐서린을 잊은 줄들이 나오지 않는다. 처음부터 기다린 적이 없는 아라야에게는 기다린 이야기가 나오지 않는다 */
 const no=(re,c,skip)=>{for(const id in o)if(!skip.test(id))for(const l of o[id]){if(l.w&&re.test(l.w)&&!l.w.includes(c))l.w=and(l.w,c);if(l.k=='if'&&re.test(l.c)&&!l.c.includes(c))l.c=and(l.c,c)}};
 no(/(^|&)gone_cathy(&|$)/,'!cathy_forgot',/^x7_/);no(/(^|&)m11_(late|count)(&|$)/,'!araya_back',/^(x7_|m11_|s_yoru)/);
 for(const k in ARC)if(/(^|&)gone_cathy(&|$)/.test(ARC[k].c||''))ARC[k].c+='&!cathy_forgot';
 for(const m of MOOD)if(/(^|&)gone_cathy(&|$)/.test(m.c||''))m.c+='&!cathy_forgot'}
