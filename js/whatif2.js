/* 다르게 흘러간 이야기의 강적들. 이미 있는 인물이므로 그림(look)과 음악은 원래 인물의 것을 쓴다 */
{const W=(id,as,n,rule,o)=>{FOE[id]={...MKF(id,n,{boss:1,...o}),look:as};GIM[id]=RT(rule,n)};
W('wf_jiaqiu','jiaqiu','가치우','charge',{hp:330,sin:'pride',t:'blunt',sig:'다섯 고리의 봉',pw:1});
W('wf_nothing','ab_nothing','아무 것도 없는','echo',{hp:280,sin:'gloom',t:'blunt',sig:'빌려 입은 목소리',pw:0});
W('wf_sancho','sancho','산초','feed',{hp:310,sin:'lust',t:'pierce',sig:'굶주린 피의 창',pw:0});
W('wf_claw','or_white3','발톱','mark',{hp:340,sin:'pride',t:'slash',sig:'명령받은 순서',pw:1});
W('wf_king','erlking','마왕 히스클리프','scale',{hp:320,sin:'wrath',t:'blunt',sig:'갈 곳 잃은 번개',pw:0});
W('wf_ahab','ahab','에이해브','lonely',{hp:290,sin:'envy',t:'pierce',sig:'선원을 부르는 북소리',pw:0});
W('wf_matt','matthias','마티아스','mercy',{hp:330,sin:'envy',t:'slash',sig:'마지막 원한',pw:1})}
