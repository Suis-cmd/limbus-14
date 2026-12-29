/* 다르게 흘러간 이야기의 강적들. 이미 있는 인물이므로 그림(look)과 음악은 원래 인물의 것을 쓴다 */
{const W=(id,as,n,rule,o)=>{FOE[id]={...MKF(id,n,{boss:1,...o}),look:as};GIM[id]=RT(rule,n)};
W('wf_jiaqiu','jiaqiu','가치우','charge',{hp:330,sin:'pride',t:'blunt',sig:'다섯 고리의 봉',pw:1});
W('wf_nothing','ab_nothing','아무 것도 없는','echo',{hp:280,sin:'gloom',t:'blunt',sig:'빌려 입은 목소리',pw:0});
W('wf_sancho','sancho','산초','feed',{hp:310,sin:'lust',t:'pierce',sig:'굶주린 피의 창',pw:0});
W('wf_claw','or_white3','발톱','mark',{hp:340,sin:'pride',t:'slash',sig:'명령받은 순서',pw:1});
W('wf_king','erlking','마왕 히스클리프','scale',{hp:320,sin:'wrath',t:'blunt',sig:'갈 곳 잃은 번개',pw:0});
W('wf_ahab','ahab','에이해브','lonely',{hp:290,sin:'envy',t:'pierce',sig:'선원을 부르는 북소리',pw:0});
W('wf_matt','matthias','마티아스','mercy',{hp:330,sin:'envy',t:'slash',sig:'마지막 원한',pw:1});
W('wf_ishm','ishmael','선장이 된 이스마엘','lonely',{hp:290,sin:'gloom',t:'blunt',sig:'선원 점검'});
W('wf_moses','moses','연기에 잠긴 모제스','type',{hp:260,sin:'gloom',t:'blunt',sig:'거꾸로 피어오르는 연기'});
W('wf_ysmir','t_yisang','거울 속의 이상','echo',{hp:280,sin:'sloth',t:'pierce',sig:'비어 있는 자리'});
W('wf_hind','hindley','다시 카드를 쥔 힌들리','seventh',{hp:290,sin:'glut',t:'blunt',sig:'한 판 더'});
W('wf_barb','barber','가장 오래 굶은 이발사','feed',{hp:240,sin:'lust',t:'slash',sig:'이백 년 만의 이발'});
W('wf_ryoshu','ryoshu','칼을 멈추지 못하는 료슈','counter',{hp:255,sin:'lust',t:'slash',sig:'인연을 베는 칼'});
W('wf_rodya','t_rodya','도끼를 놓지 않은 로쟈','mark',{hp:260,sin:'pride',t:'slash',sig:'그날의 도끼'});
W('wf_sonya','sonya','벽을 다시 그리는 소냐','sin',{hp:270,pw:2,sin:'gloom',t:'pierce',sig:'네 자리를 만들게'});
W('wf_sinc','t_sinc','망치를 쥔 싱클레어','type',{hp:290,pw:1,sin:'wrath',t:'pierce',sig:'더러운 것을 고치는 못'});
W('wf_drang','dongrang','상패를 지키는 동랑','quiet',{hp:250,sin:'sloth',t:'pierce',sig:'되돌아온 울타리'});
W('wf_heath','heath','왕관을 쓴 히스클리프','charge',{hp:290,pw:1,sin:'wrath',t:'blunt',sig:'일곱 번째 벼락'});
W('wf_sanson','sanson','막을 내리지 않는 산손','music',{hp:250,sin:'pride',t:'blunt',sig:'끝나지 않는 장면'});
W('wf_valen','valen','그날의 발렌치나','counter',{hp:280,sin:'pride',t:'pierce',sig:'젖은 총검'});
W('wf_meur','meur','노을을 지키는 뫼르소','watch',{hp:350,pw:1,sin:'gloom',t:'blunt',sig:'지지 않는 해'});
W('wf_quee','queequeg','이름을 부르는 하얀 사람','avert',{hp:210,sin:'gloom',t:'pierce',sig:'하얀 줄'})}
