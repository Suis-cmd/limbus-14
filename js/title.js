/* ---- 소속과 직책 ---- 이름은 대본의 열쇠라 건드리지 않고, 보여 줄 때만 앞에 붙인다. 한국어판 대본의 이름표를 따른다.
   조건=직책;…;직책 꼴이면 앞에서부터 맞는 것을 쓴다(정체가 드러나는 사람). 이름표가 없는 사람은 비워 둔다 */
const TITLE={};
for(const l of `yuri|8급 해결사
aya|8급 해결사
hopkins|8급 해결사
sonya|유로지비
effie|LCCB
saude|LCCB 과장
pilot|LCCB 사전관측 3과
kaiman|LCCA 팀장
kromer|못과 망치
guido|못과 망치
moses|LCD
ezra|LCD
vespa|LCD
aengdu|al_aengdu=LCD;검계
kimsat|al_kimsat=LCD;검계 우두머리
dongbaek|기술해방연합
lan|기술해방연합
marir|기술해방연합
dongrang|K사 식량자원개량부
samjo|K사 식량자원개량부
shrenne|K사 연구소
alfonso|K사
niko|장미스패너 공방
ahab|피쿼드호 선장
queequeg|피쿼드호
pip|피쿼드호
starbuck|피쿼드호 일등 항해사
stubb|피쿼드호 이등 항해사
smee|쌍갈고리 해적단 부선장
hook|쌍갈고리 해적단 선장
ricardo|중지 작은 형님
werner|중지 작은 아우
cathy|워더링하이츠
josephine|워더링하이츠
nelly|워더링하이츠 치프 버틀러
linton|에드가 가문
hindley|언쇼 가문
dul|라만차랜드
barber|라만차랜드
priest|라만차랜드
sanson|met_father=하얀 달의 기사;
bari|하얀 달의 기사
xichun|!gone_jiahuan=가씨 가문;홍원의 가주
jiamu|gone_jiahuan&met_xichun=가씨 가문;홍원의 가주
jiaqiu|가씨 가문
jiahuan|N사 신구인회
gajeong|가씨 가문
wei|가씨 가문
zilu|흑수 - 묘
zigong|치우 세가
baochai|설씨 가문
xuepan|설씨 가문
yuanchun|Q사
xiren|대관원
juggler|대관원
daiyu|보차 세가
wangzhao|왕씨 가문
cheongsan|왕씨 가문
wangin|왕씨 가문
wangdae|왕씨 가문
wangkid|왕씨 가문
sijing|사씨 가문
saihua|사씨 가문
sadae|사씨 가문
sason|사씨 가문
huazheng|사씨 가문
gongwoo|공씨 가문
gonghye|공씨 가문
im|S사 절도사 - 살
hanho|S사
uijeong|S사
hermann|N사
gubo|N사 신구인회
judge|N사 사법부
valen|bona_head=엄지 언더보스;거미집 엄지 아비
lucio|거미집 엄지 제자
leiheng|엄지 카포
rien|거미집 검지 아비
sora|met_rien=거미집 검지 제자;LCE 연구팀
matthias|거미집 중지 아비
kira|거미집 중지 제자
callisto|거미집 약지 아비
albina|거미집 약지 제자
yoru|거미집
ren|거미집 소지 제자
araya|거미집
hohen|LCE 연구팀 수석
alyssa|LCE 연구팀
marton|LCE 연구팀
ravi|LCE 사무팀
jamila|LCA 우제트 선봉 1팀
benoit|약지 야수파 마에스트로
rufo|약지 야수파 도슨트
aida|마리아치
sieg|1급 해결사
hanul|북부 하나 협회
camille|서부 섕크 협회
paula|서부 츠바이 협회
hugo|북부 해결사
cesara|P사 아카이빙 부서
alessio|P사 아카이빙 부서
romero|송곳니 사냥 사무소
olga|어금니 보트 센터
mika|어금니 보트 센터
rain|어금니 보트 센터
sasha|멀티크랙 사무소
samsam|삼도끼 사무소
crayon|구름마을
domino|구름마을
jun|흑운회 부조장
allen|웨이페어러 개통 4팀 팀장
herbert|T사 대표
bumble|T사
mai|T사
dodoru|선물 공장
wagent|W사
pawn|J사
baker|14구 주민
alex|L사 직원
toma|기억 속 병사
jeanne|거인
maurice|거인
mother|거인
dubois|르카키
quillian|르루주
mimosa|르루주
pwie|르루주
linamob|르루주
gustav|르누아르 점원
flannel|르누아르 메종
felt|르누아르 메종
naked|르누아르
oneleg|르누아르 신발관
foreleg|르누아르 신발관
anette|수선실
palette|염색실
putty|염색실
souschef|푸드코트
boucher|지하 1층 플로어 매니저
fate|타래둥지
muk|전직 엄지 카포
maro|카지노 딜러
beck|칼프의 의체공
juli|N사 통조림 시식원
yunseul|K사 눈물 여과공
orso|피쿼드호 요리사
rowen|워더링하이츠 하녀
nina|라만차랜드 매표원
seol|홍루의 대역
cosimo|엄지 처형인
silvano|보냐텔리 가문 검술 스승
leandro|보냐텔리 가문 후계
ottavia|엄지 언더보스
donato|중지 전 작은 형님
ilona|중지 큰 누님
marguerite|라만차랜드 유가족 대표
laszlo|혈귀 장로
berta|xu_boss_seen=구더기 왕자;병원 세탁부
flavio|구 G사 군의관
gwakmu|좌의정 호위무사
mungyeom|좌의정댁 서리`.split('\n')){const[k,t]=l.split('|');if(!PPL[k])throw Error('직책 '+k);TITLE[k]=t.split(';').map(x=>x.includes('=')?x.split('='):['',x])}
for(const x of IFT)if(x.t)TITLE[x.k]=[['',x.t]];
C.ttl=(G,k)=>{const l=TITLE[k];if(!l)return'';const x=l.find(([c])=>C.test(G,c));return x?x[1]:''};
/* 대본 이름으로 찾는다. 별명으로 부른 이름(은둔자, 간수…)에는 정체가 새지 않게 붙이지 않는다 */
C.ttlN=(G,n)=>{n=n.replace(/ \d+$/,'');const k=whoKey(n);return k&&PPL[k]&&(PPL[k].n==n||n=='브누아'||PPL[k].oc&&PPL[k].n.startsWith(n+' '))?C.ttl(G,k):''};
C.full=(G,n)=>{const t=C.ttlN(G,n);return t?t+' '+n:n};
/* 이름표: 작은 글씨 직책과 이름. e 는 화면 쪽의 글자 처리 */
C.tag=(G,n,e)=>{const t=C.ttlN(G,n);return(t?`<small class="ttl">${e(t)}</small> `:'')+e(n)};
