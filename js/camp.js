/* 자리가 불러오는 일: 어느 편으로 보이는가, 몸에 밴 말투, 자리 때문에 갈리는 장면 */
const CAMP={thumb:'엄지',middle:'중지',index:'검지',ring:'약지',web:'거미집',ncorp:'N사',nine:'새 구인회',kcorp:'K사',tech:'기술해방연합',blood:'혈귀',hong:'홍원',fix:'해결사',wing:'날개',lobo:'로보토미',limbus:'림버스 컴퍼니',sea:'대호수',blade:'검계',kuro:'흑운회',sisy:'시지프 백화점',manor:'워더링하이츠',yuro:'유로지비',head:'머리',mirror:'거울 너머',street:'뒷골목'};
/* 자리마다 [편, 말투] */
const SWAY={};
for(const l of `thumb|capo:order,underboss:order,fthumb:order,soup:warm
middle|bigbro:debt,ricardo:debt,fmiddle:debt,fingerkid:debt
index|findex:script,prescript:script
ring|docent:art,rufo:art,fring:art
web|fpinky:mother
ncorp|guido:zeal,kromer:zeal
nine|gubo:scholar,hermann:scholar
kcorp|dongrang:scholar
tech|dongbaek:zeal
blood|dulcinea:hunger,cassetti:hunger,bloodfiend:hunger,sancho:hunger
hong|gaju:lord,im:lord,tigerhead:sword
fix|redhood:knight,shiblade:sword,hana:duty,fistdir:knight,redmist:knight,silence:silent,bluereverb:art,purpletear:warm,tusk:knight,detective:warm,rosechev:knight,fanghunter:knight,yellowharpoon:knight,famous:knight
wing|cleaner:duty,rfourth:order
lobo|libran:duty,apostle:zeal,twilight:mother,manager:duty,guide:warm
limbus|hohen:scholar,scout:duty,udjat:order,captx:warm,redclock:silent
sea|ahab:sea,harpoon:sea,indigoelder:sea
blade|kimsat:sword,salsu:sword
kuro|kurovice:sword
sisy|brandm:lord,couture:art,warden:duty
manor|erlking:lord,steward:warm
yuro|theorist:scholar,timekiller:hunger
head|arbiter:lord
mirror|conductor:duty,origin:silent,unboarded:silent
street|fryer:warm`.split('\n')){const[c,m]=l.split('|');for(const q of m.split(',')){const[s,v]=q.split(':');SWAY['s_'+s]=[c,v]}}
for(const[k,c,v]of RISE_)SWAY[k]=[c,v];
/* 적이 어느 편인가 */
const FCAMP={};
for(const l of `middle|donato,punk,midbro,ricardo,matthias
thumb|hunter,crossbow,bhunt,silvano,leandro,ottavia,cosimo,thumb,leiheng,valen
index|rien
ring|docent,painter,callisto,fauve,fauve2,rufo
web|yoru
ncorp|kromer,guido,inq,mnail,pinframe
nine|gubo,hermann,dough
kcorp|dongrang,kguard
tech|dongbaek
blood|laszlo,dulcinea,quixote,barber,priest,bloodbag,sancho,cassetti
hong|gwakmu,jiamu,heishou,mao,sa,weima
sea|ahab,mermaid,pallid
blade|kimsat,blade
kuro|kuro
sisy|brandm,rouge,noir,buffet,warden,couture,souschef
manor|erlking,butler,hunt,hindley
yuro|yuroT,timekiller
mirror|conductor,mblade,mclean
limbus|hohen
street|hen,chicken,rat`.split('\n')){const[c,m]=l.split('|');for(const f of m.split(','))FCAMP[f]=c}
/* 만나면 시비가 붙는 사이 */
const FEUD=[['thumb','middle'],['kcorp','tech'],['blood','fix'],['limbus','nine'],['kuro','blade'],['ring','index'],['ncorp','lobo'],['yuro','fix']];
/* 말투: t 입이 먼저 내뱉는 말, x 그 말이 남기는 것, a 물들기 시작할 때, b 깊이 물들었을 때, z 자리가 하루를 살고 간 뒤 */
const VOICE={
order:{t:['“앉아. 먼저 말할 순서는 내가 정한다.”','“두 번 말하게 하지 마.”','“예의부터 차리고 다시 물어.”'],x:'cred+2,sus+2',a:'식탁에서 내가 먼저 숟가락을 들 때까지 아무도 먹지 않았다. 내가 그러라고 눈짓을 했다고 한다.',b:'싱클레어가 문을 두드리지 않고 들어왔다. 손가락을 자르라는 말이 혀끝까지 올라왔다. 삼키는 데 한참 걸렸다.',z:'어제 버스에는 서열이 있었다고 한다. 내가 정했고, 아무도 웃지 않았다.'},
debt:{t:['“받을 건 받아야지. 이름부터 대.”','“그거, 적어 둔다.”','“가족 건드린 값은 비싸.”'],x:'cred+1,sus+3',a:'주머니에서 낯선 수첩이 나왔다. 내 글씨였다. 히스클리프가 빵을 하나 더 먹은 날짜가 적혀 있었다.',b:'누가 내 발을 밟았는지 자꾸 센다. 세고 나면 갚을 방법이 먼저 떠오른다.',z:'어제의 나는 사람들을 찾아다니며 받을 것을 받았다. 무엇을 받아 냈는지는 아무도 말해 주지 않는다.'},
script:{t:['“그렇게 적혀 있습니다.”','“이유는 저도 모릅니다. 지령이니까요.”'],x:'sus+4,pain-1',a:'아침에 눈을 뜨자마자 종이를 찾았다. 오늘 할 일이 적혀 있어야 할 것 같아서.',b:'갈림길에서 삼십 분을 서 있었다. 누가 어느 쪽인지 말해 주기를 기다렸다.',z:'어제의 나는 하루 종일 영수증 뒷면을 읽고, 적힌 대로 움직였다고 한다. 우유 두 개. 우유가 두 개 있었다.'},
art:{t:['“그 표정, 그대로 있어. 지금이 제일 좋아.”','“색이 모자라네.”','“다시. 이번엔 진심으로.”'],x:'sus+3,trust.ryoshu+1',a:'료슈의 담배 연기를 보며 구도를 생각하고 있었다. 료슈가 나를 보고 처음으로 자리를 옮겼다.',b:'다친 사람 앞에서 피의 색깔부터 살폈다. 손은 붕대가 아니라 붓을 찾고 있었다.',z:'버스 벽에 그림이 있었다. 모두의 얼굴이었다. 잘 그린 그림이었지만, 아무도 자기 얼굴을 오래 보지 못했다.'},
mother:{t:['“배는 안 고프니.”','“늦었구나. 괜찮다. 다들 늦어.”'],x:'heal+2,sus+3',a:'자는 사람들 이불을 덮어 주고 있었다. 열두 번째 자리에서 손이 멈췄다. 하나가 더 있어야 할 것 같았다.',b:'뫼르소를 다른 이름으로 불렀다. 뫼르소는 틀렸다고 하지 않고 대답했다. 차라리 고쳐 주는 편이 나았다.',z:'어제는 아무도 버스에서 내리지 못했다고 한다. 내가 문 앞에 앉아서, 밖은 위험하다고 했다.'},
zeal:{t:['“의심하는 순간부터 녹이 습니다.”','“아픈 건 옳기 때문입니다.”'],x:'sus+4,trust.sinclair-1',a:'그레고르의 벌레 팔을 보는 순간 더럽다는 생각이 들어 고개를 돌렸다. 그레고르가 말없이 소매를 내렸다.',b:'기도문 같은 것이 입에서 나온다. 배운 적이 없는데 틀리지 않는다.',z:'어제의 나는 좌석마다 서서 모두의 죄를 읽어 주었다고 한다. 대체로 맞는 말이어서 아무도 화를 내지 못했다고 한다.'},
scholar:{t:['“질문이 틀렸습니다. 다시 하시죠.”','“표본이 하나로는 부족해.”'],x:'sus+2,trust.faust+1',a:'이스마엘이 화를 내는 동안 나는 화난 원인과 결과를 나누어 적고 있었다. 적은 것을 보여 주자 더 화를 냈다.',b:'누가 울면 몇 분째인지 센다. 그게 위로라고 생각했다.',z:'책상에 보고서가 있었다. 제목은 ‘열두 명의 약점’. 내 글씨였고, 별첨이 있었다.'},
hunger:{t:['“목이 마르네. …아니, 계속해.”','“향이 좋군. 다친 데 있어?”'],x:'sus+3,ero-1',a:'물을 석 잔 마셨는데 목이 마르다. 돈키호테가 자기 물통을 내밀며, 물이 아니라고 말했다.',b:'누군가 종이에 손을 베었다. 버스 안에서 고개를 든 사람은 둘이었다. 돈키호테와 나.',z:'정신을 차리니 이가 아팠다. 돈키호테가 내 앞에 앉아 있었다. 밤새 그러고 있었다고 했다. 아무도 다치지 않았다.'},
lord:{t:['“고개를 들어도 좋다.”','“그건 이미 정한 일이다.”'],x:'cred+3,sus+4',a:'버스에 오르려고 카론이 문을 열어 주기를 기다렸다. 카론은 안 열어 줬다.',b:'이름 대신 쓸모로 사람을 기억한다. 열두 명의 이름을 외는 데 시간이 걸렸다.',z:'어제의 나는 모두에게 벼슬을 내렸다가 도로 거두었다고 한다. 로쟈는 하루 동안 세 번 강등되었다.'},
sword:{t:['“…베면 되나.”','“말이 길면 칼이 느려진다.”'],x:'sus+1,cred-1',a:'벽을 등지지 않으면 앉을 수가 없다. 버스에서 벽을 등질 수 있는 자리는 둘뿐인데, 하나는 료슈가 앉아 있다.',b:'악수를 하려고 내민 손의 손목부터 보았다. 어디를 치면 떨어지는지가 먼저 보인다.',z:'좌석 등받이 열두 개에 똑같은 깊이의 칼자국이 있었다. 사람이 앉아 있을 때 낸 것이라고 했다.'},
knight:{t:['“뒤에 있어. 내가 먼저 간다.”','“의뢰인이 다치면 실패야.”'],x:'trust.donqui+1,pain+2',a:'문이 열리면 몸이 먼저 나간다. 이상이 뒤에서 옷자락을 잡았다. 두 번째라고 했다.',b:'다친 걸 숨기는 솜씨가 늘었다. 그레고르가 알아채고 아무 말도 하지 않았다. 자기도 해 봤다는 얼굴이었다.',z:'어제의 나는 혼자 나가서 의뢰를 넷 받고 셋을 끝냈다. 네 번째는 아직 거기서 기다리고 있을지도 모른다.'},
duty:{t:['“절차대로 하겠습니다.”','“기록했습니다. 다음 분.”'],x:'sus-1,cred-1',a:'모두의 승차 시각을 적고 있었다. 히스클리프가 삼 분 늦었다고 말하자 정말로 화를 냈다.',b:'누가 죽을 뻔한 이야기를 듣고 서식 번호를 물었다.',z:'어제는 아무 일도 없었다. 기록에 그렇게 적혀 있다. 내가 적은 기록이다.'},
sea:{t:['“내 배에서는 내 말이 물길이야.”','“물 냄새가 바뀌었어. 꾸물대지 마.”'],x:'trust.ishmael-1,cred+2',a:'버스 바닥이 흔들리지 않아서 멀미가 났다. 이스마엘이 멀찍이서 내 걸음걸이를 보고 있었다.',b:'이스마엘에게 노를 잡으라고 했다. 이스마엘은 웃지 않고, 어느 배의 말투냐고 물었다.',z:'카론이 핸들을 안고 있었다. 어제 내가 핸들을 뺏으려 했다고 한다. 창백한 것이 보인다고 하면서.'},
warm:{t:['“밥은 먹고 하지.”','“천천히 말해 봐요. 안 도망가요.”'],x:'cred+2,ero+1',a:'남의 사정을 듣는 시간이 길어졌다. 들어 주고 나면 내 이야기가 하나씩 흐려진다.',b:'로쟈가 내 고향을 물었다. 대답하고 나서야 그게 내 고향이 아니라는 것을 알았다.',z:'어제의 나는 정말 좋은 사람이었다고 다들 말했다. 평소의 내가 아니었다는 말로 들렸다.'},
silent:{t:['“…….”','“됐어. 말 안 해도 돼.”'],x:'sus-2,cred-2',a:'한나절 동안 한 마디도 하지 않았다는 걸 저녁에 알았다. 아무도 이상해하지 않은 것이 이상했다.',b:'창에 비친 얼굴이 먼저 고개를 돌린다. 나는 따라 돌린다.',z:'어제 하루가 비어 있다. 모두가 내 눈치를 본다. 무엇을 했는지 묻자 단테의 초침이 두 번 헛돌았다.'}};
/* 이름을 불러 주는 말. 자리에서 나를 떼어 내는 것은 늘 다른 사람의 목소리다 */
const CALL={yisang:'$N. 그대의 이름이 그러하오. 내가 기억하고 있으니, 잠시 잊어도 좋소.',faust:'$N. 14번. 파우스트는 두 번 부르지 않습니다. …$N.',donqui:'$N 나리! 본인도 안다오, 그 옷이 벗겨지지 않는 기분을. 그러니 큰 소리로 부르겠소! $N!',ryoshu:'이.름. $N. 외웠다. 벗어.',meur:'네 이름을 말하겠다. $N. 확인을 요구하면 다시 말하겠다. $N.',honglu:'$N 씨. 봐요, 돌아보잖아요. 그럼 아직 $N 씨예요.',heath:'야, $N! …어, 봤냐? 쳐다봤어. 됐네, 뭐.',ishmael:'$N 님. 점검표에 그 이름으로 적혀 있어요. 다른 이름으로는 태워 드릴 수 없어요.',rodya:'$N~ 밥 먹자. 그 자리 사람 말고, 우리 $N 말이야.',sinclair:'저, 저도 불릴 때마다 돌아왔어요. 그러니까… $N 씨. $N 씨!',outis:'$N. 관등성명을 대라. …좋아. 그 이름이면 통과다.',gregor:'$N. 그 옷 말고 네 걸로 갈아입어. 담배 한 대 피울 동안 기다려 줄게.'};
/* 강적을 만났을 때의 본모습 */
const AWK_OF={};for(const l of `duel|silvano,cosimo,gwakmu,leiheng,kimsat,im,silence,gs_shi,gs_liu,gs_xiao,gs_kurocloud
guard|guido,dongrang,crab,brandm,gs_thumbs,gs_hana,harvest
hunger|laszlo,quixote,dulcinea,sancho,cassetti,barber,buffet,docent,souschef
mirror|origin,t_yisang,rufo,callisto,conductor,gs_blueecho,gs_argalia
fury|donato,kromer,midbro,ricardo,matthias,erlking,hindley,gs_redmist,t_rodya
chain|yoru,ahab,taxman,priest,saihua,couture,gs_warpcrew
count|timekiller,clock,calendar,warden,boxboss,gs_rcorp,santata
order|ottavia,valen,rien,jiamu,gs_indexhigh,gs_index,gs_zena,t_outis
cloak|leandro,wolf,dover,guest,gubo,censor,gs_purple,chicken
mind|berta,hermann,dongbaek,hohen,apple,t_sinc,t_exam`.split('\n')){const[a,m]=l.split('|');for(const f of m.split(','))AWK_OF[f]=a}
/* ---- 자리 때문에 갈리는 사건 ---- [사건, 편, 장면]. 그 편의 자리에 앉은 채 사건에 들어서면 첫 장면 다음에 이어진다 */
const SPLIT=[];
{let id='',a=[];const end=()=>{if(id)STORY.push('\n:'+id+'\n'+a.join('\n')+'\n')};
for(const l of `
#d02 lobo
!lab
안쪽 문의 인식기가 내 얼굴을 훑더니 초록 불을 켰다. 죽은 회사가 아직 나를 직원으로 알고 있었다.
스피커가 지직거렸다. “출근을 환영합니다. 오늘의 사망 예정 인원은… 예정 인원은…”
그레고르| 야, 방금 저거 너한테 한 말이야?
?? 비상 통로를 전부 연다 {sp_pass,sus+3}
?? “퇴근 처리해 주세요. 여기 있는 사람 전부.” {cred+3,trust.gregor+1}
?? 직원 명단을 끝까지 듣는다 {ero+3,exp+25}
복도의 불이 한 칸씩 켜졌다. 그때마다 화면의 직원 이름이 하나씩 꺼졌다.
#yuro middle
!snow
골목에서 주먹을 풀던 중지 조직원들이 나를 보고 줄을 맞췄다. 눈 위에 무릎 자국이 다섯 개 났다.
중지 조직원| 형님! 여기 장부, 정리해 놨습니다. 스물일곱 집. 오늘 밤에 다 돕니다.
로쟈가 내 얼굴을 보았다. 웃고 있었는데, 눈은 웃지 않았다.
?? “장부는 내가 갖고 있지. 너희는 가서 자.” {sp_pass,cred+4,sus+4,trust.rodya+1}
?? “고생했다. 하던 대로 수금하러 가.” {sp_soft,trust.rodya-2,cred-4}
?? 옷깃을 내리고 14번의 배지를 보여 준다 {sp_hard,trust.rodya+2}
로쟈| 옛날엔 내가 저놈들한테 돈을 뜯기려고 줄을 섰거든. 거꾸로 저놈들이 줄 선 걸 보니까 기분 이상하네.
#yuro yuro
!snow
인쇄소 뒷문에서 누군가 암호를 물었다. 내 입이 대답을 알고 있었다.
“빵은.” “문장보다 먼저.” 문이 열렸다. 안의 사람들이 내 자리를 비워 두고 있었다.
소냐가 그 빈자리와 나를 번갈아 보았다.
?? 자리에 앉아 회의를 이끈다 {sp_soft,cred+4,sus+4}
?? 의자를 소냐 쪽으로 밀어 준다 {trust.rodya+2,exp+20}
?? 앉지 않고, 창고 열쇠만 받는다 {sp_pass,sus+2}
#casino thumb
!casino
딜러들이 카드를 멈추고 동시에 일어섰다. 이 카지노를 지켜 주고 돈을 받는 조직이 엄지였다.
지배인| 연락을 주셨으면 특실을 비워 두었을 텐데요. 오늘은… 수금이십니까, 처벌이십니까?
?? “둘 다 아니다. 뒷문이나 열어라.” {sp_pass,sus+3}
?? “처벌이다. 누가 스티커에 손을 댔지?” {sp_soft,cred+2,sus+5}
?? “손님이야. 칩은 내 돈으로 살게.” {cred+3,trust.rodya+1}
지배인의 이마에서 땀이 떨어졌다. 지배인은 땀이 떨어진 자리를 구두로 가렸다.
#oak street
!harvest
광장의 화덕에서 기름 냄새가 났다. 마을 사람들이 내 앞치마를 보고 손뼉을 쳤다.
화관지기| 요리사가 왔네! 축제에 요리사가 왔어!
화덕 옆에 천으로 덮어 둔 것은 장작이 아니었다. 천 밑으로 신발을 신은 발이 나와 있었다.
?? 화덕의 불을 끈다 {sp_hard,cred+5}
?? “준비가 덜 됐어. 내일 하지.” 하루를 번다 {sp_soft,sus+3}
?? 불을 지피는 척하며 묶인 사람의 끈을 푼다 {sp_pass,cred+3,pain+3}
#calw ncorp
!calw
심문관들이 길을 비켰다. 한 사람이 내 망치 자국 앞에 이마를 댔다.
N사 이단 심문관| 쥐는 분의 손이 여기 있습니다. 아래로 가시겠습니까. 어린양이 기다립니다.
어린양은 내 뒤에 서 있었다. 싱클레어의 숨소리가 얕아졌다.
?? “내가 직접 데려간다. 물러서라.” {sp_pass,sus+4,trust.sinclair-1}
?? 망치를 바닥에 내려놓는다. 싱클레어가 볼 수 있게 {sp_hard,trust.sinclair+3}
?? “지하의 못을 전부 거두어라. 내일 다시 박는다.” {sp_soft,sus+5}
싱클레어| …진짜인 줄 알았어요. 방금은, 진짜로요.
#blackbox wing
!lab
출입 기록에 내 사번이 이미 있었다. 퇴근 시각이 비어 있었다. 삼 년째.
영업 3팀 사원| 팀장님… 저, 이제 가도 됩니까. 도장만 찍어 주시면 됩니다.
줄이 복도 끝까지 이어져 있었다. 전부 같은 서류를 들고 있었다.
?? 한 장씩 도장을 찍어 준다 {sp_pass,cred+4,pain+3}
?? 도장을 통째로 건넨다. “서로 찍어 줘요.” {sp_soft,cred+2,sus+3}
?? “나는 팀장이 아닙니다.” {exp+25,sus-3}
#kcorp kcorp
!lab
경비들이 경례했다. 배양실의 문이 내 눈동자를 읽고 열렸다.
K사 경비| 최우수 연구원님, 눈물 공정이 목표치에 구 퍼센트 모자랍니다. 더 울리라는 지시만 내려 주시면…
이상이 유리 너머를 보고 있었다. 배양실에 갇힌 이도 이상을 보고 있었다.
?? “목표치를 내려.” {sp_soft,cred+3,trust.yisang+1}
?? “공정 기록을 전부 가져와.” {sp_pass,exp+25,sus+4}
?? “더 울려.” 의심을 피하려고 말한다 {sus-8,trust.yisang-2,cred-3}
이상| 목소리는 그대였으나, 말투는 동랑 그대로였소.
#kcorp tech
!lab
장미스패너의 해결사 하나가 총구를 내리고 속삭였다. “대장? 폭죽은 삼 층에 심어 뒀습니다.”
폭죽이라고 불렀지만, 폭탄이라는 걸 우리 둘 다 알고 있었다.
?? “거둬. 오늘은 안 터뜨린다.” {sp_soft,trust.yisang+1,cred+2}
?? “삼 층의 길을 열어.” {sp_pass,sus+5}
?? “나는 대장이 아니야. 대장한테 직접 물어봐.” {trust.yisang+2,sp_hard}
#lake sea
!sea
부두의 늙은 선원들이 모자를 벗었다. 누군가는 벗었다가 침을 뱉고 도로 썼다.
늙은 선원| 고래를 쫓는 선장의 눈을 하고 있군. 그런 선장이 몰고 나간 배는 돌아온 적이 없어. 그래도 노는 내가 잡겠소.
이스마엘은 뱃머리에 서서 이쪽을 보지 않았다.
?? 선원들을 태운다. 항로는 내가 정한다 {sp_pass,trust.ishmael-2,exp+20}
?? 항로를 이스마엘에게 묻는다 {trust.ishmael+3}
?? “돌아올 사람만 타.” {sp_soft,cred+3}
#heights manor
!manor
현관의 초상화들이 일제히 나를 향해 고개를 숙였다. 종이 열세 번 울렸다.
언쇼 가 버틀러| 주인님의 외투를 받겠습니다. …어느 주인님의 외투인지는, 묻지 않기로 하지요.
히스클리프가 이를 악물었다.
히스클리프| 야. 그 얼굴로 여기 들어오지 마.
?? 외투를 집사에게 맡기고 맨몸으로 들어간다 {trust.heath+3,pain+2}
?? 집사들에게 사냥을 멈추라고 명한다 {sp_pass,trust.heath-1}
?? “마왕의 방으로 안내해라.” {sp_soft,sus+4,trust.heath-1}
#mancha blood
!park
매표소의 혈귀가 표를 받지 않았다. 대신 내 앞에서 잔을 뒤집어 놓았다. 가족에게만 하는 인사였다.
매표소의 혈귀| 많이 말랐네. 다들 그래. 안에 가면 자리가 있어. 가족은 언제나 자리가 있어.
돈키호테가 내 소매를 꽉 쥐었다. 손톱이 천을 뚫었다.
?? 가족으로 들어간다 {sp_pass,ero+3,sus+3}
?? “손님으로 왔소.” 표를 산다 {trust.donqui+2,cred+2}
?? 뒤집힌 잔을 바로 세우고 물을 따라 준다 {sp_soft,trust.donqui+1}
#mancha fix
!park
협회의 해결사들이 내 이름표를 보고 길을 텄다. 누군가 배치도를 건넸다. 가장 위험한 구역에 내 이름이 적혀 있었다.
협회 해결사| 너희 협회 사람이 오면 다 거기로 보내라더군. 불만이면 그 옷을 벗든가.
?? 배치도대로 앞에 선다 {sp_hard,cred+6}
?? 배치를 다시 짠다. “죽을 게 뻔한 자리에는 아무도 세우지 마.” {sp_soft,cred+2,sus+4}
?? 혼자 빠져나와 뒷문을 찾는다 {sp_pass,cred-3}
#hong hong
!garden
대관원의 문지기들이 나를 보고 문을 끝까지 열었다. 반만 여는 것이 손님의 예법이고, 끝까지 여는 것은 주인의 예법이다.
가시춘| …가주 자리에 앉은 사람이 하나 더 늘었네. 앉아 보니 어때? 등받이가 없어서 편히 기댈 수가 없지?
?? 말없이 가시춘의 뒤에 선다 {sp_soft,trust.honglu+1}
?? 어른들의 명부를 가져오라 이른다 {sp_pass,sus+4}
?? “등받이가 없으니까, 언제든 일어나도 되잖아.” {trust.honglu+2,cred+2}
홍루가 소매로 입을 가리고 웃었다. 가시춘은 웃지 않았지만, 문은 닫지 않았다.
#hong thumb
!garden
정원 어귀에 엄지의 문장이 찍힌 상자가 쌓여 있었다. 담배를 문 솔다토가 나를 보고 담배를 삼켰다.
엄지 솔다토| 컥, 카, 카포께서 두 분이시면… 저는 어느 분께 보고를 드려야…
?? “나한테 해. 저쪽엔 내가 말한다.” {sp_pass,exp+20,sus+3}
?? “둘 다한테 해. 거짓말하면 바로 들통나게.” {sp_hard,cred+3}
?? “보고는 됐고, 총알을 한 발 줄여 놔.” {sp_soft,sus+4}
#ring ring
!ring
도슨트들이 붓을 내려놓고 내 앞에 빈 액자를 세웠다. 작품을 내지 않은 사람은 자기가 작품이 되어 그 액자에 들어가야 했다.
점묘파 스튜던트| 선생님, 이번 주제는 ‘진심’입니다. 재료는 데려오셨네요. 열두 명이나.
료슈| 재.료? 한 놈씩 와.
?? “이 사람들은 재료가 아니라 관객이다.” {sp_pass,trust.ryoshu+1}
?? 빈 액자를 부순다. “이게 출품작이야.” {sp_soft,trust.ryoshu+2,sus+4}
?? 내 손바닥을 찍어 낸다 {pain+3,exp+35}
#spider web
!spider
본사에 늘어진 실이 나를 피해 갔다. 실 끝마다 작은 방울이 달려 있었고, 내가 지나가면 하나도 울리지 않았다.
료슈가 걸음을 멈췄다. 칼집에 손이 가 있었다.
료슈| 그 얼굴로 앞장서지 마. 벤다.
?? 뒤로 물러나 료슈를 앞세운다 {trust.ryoshu+3}
?? 실을 걷어 길을 낸다 {sp_pass,trust.ryoshu-1}
?? 실을 한 번 당겨 옥상에 있는 상대에게 신호를 보낸다 {sp_soft,ero+3,sus+3}
실의 저쪽 끝에서 누군가 한 번 당겨 왔다. 약하게. 아이가 소매를 당기는 세기였다.
#spider thumb
!spider
복도의 솔다토들이 벽에 붙어 섰다. 총구가 전부 바닥을 향했다.
엄지 솔다토| 보고드립니다. 이 층은 정리했고, 위층은… 위에서 직접 하신답니다.
?? “몇 명을 죽였는지 말해.” 끝까지 듣는다 {cred+4,exp+20}
?? “철수해. 책임은 내가 진다.” {sp_pass,sus+5}
?? “위에 전해. 내가 간다고.” {sp_hard,cred+2}
#spider middle
!spider
중지의 조직원 셋이 벽에 줄을 긋고 있었다. 본사가 빚진 것의 수였다. 나를 보자 분필을 내밀었다.
중지 조직원| 형님이 마지막 줄을 그으시죠.
키라가 만화책 너머로 나를 보고 있었다.
?? 줄을 그어 준다 {sp_soft,cred-4}
?? 벽을 소매로 닦는다. “이건 내가 갚은 걸로 해.” {sp_pass,cred+4,pain+3}
?? “남의 벽에 낙서하지 마.” {sp_hard,cred+2}
#spider index
!spider
검지의 대행자가 접힌 종이를 두 손으로 건넸다. 지령이었다. 받는 사람 자리에 내 이름이 있었다.
‘계단을 세 칸씩 오르시오. 네 번째 문은 열지 마시오.’
?? 적힌 대로 한다 {sp_pass,sus+3,ero+2}
?? 네 번째 문을 연다 {sp_hard,exp+35}
?? 종이를 접어 돌려준다. “받는 사람이 없는 주소예요.” {cred+3,sp_soft}
#sisyphe sisy
!mall
회전문이 나를 위해 멈췄다. 점원들이 양쪽으로 갈라져 허리를 숙였다. 층마다 음악이 바뀌었다.
르루주 고위 스태프| 오늘의 재고는 넷입니다. 뫼르소 품목은 창고로 보낼까요, 진열할까요?
뫼르소| 나는 판매 대상이 아니다. 확인했나.
?? “비매품이다. 가격표를 떼.” {sp_soft,trust.meur+2}
?? “창고 열쇠를 가져와.” {sp_pass,sus+4}
?? “그 사람 값은 내가 정한다. 아무도 못 살 만큼 비싸게.” {cred+2,trust.meur+1,sus+2}
#library lobo
!library
책장이 저절로 움직여 길을 냈다. 책등에 먼지가 없었다. 누군가 어제까지 닦은 것처럼.
롤랑| 와, 책들이 인사를 하네. 나한텐 이 년 동안 한 번도 안 하던데. 서운하게.
?? 책장에게 가장 짧은 길을 묻는다 {sp_pass,sus+3}
?? “인사가 아니라 출석 확인이에요.” 이름을 대답한다 {exp+30,ero+2}
?? 비뚤어진 책을 한 권 바로 꽂는다 {sp_soft,cred+2}
#library fix
!library
롤랑의 눈이 내 허리의 무기에서 멈췄다. 잃어버린 친구의 물건을 엉뚱한 곳에서 본 사람 같았다.
롤랑| 너도 해결사구나. 해결사는 끝이 다 비슷해. 술집 구석에서 늙거나, 여기 와서 책이 되거나.
?? “롤랑은 둘 중 어느 쪽이었어요?” {trust.gregor+1,sp_soft}
?? “아직 의뢰 중입니다.” {sp_hard,cred+3}
?? 술병을 꺼내 한 잔 따른다 {sp_pass,cred+2}
롤랑| …그건 그거고, 이건 이거지. 근데 한 잔은 받을게.
#hermann nine
!oven
가마 앞의 의자 하나가 비어 있었다. 등받이에 내 이름표가 걸려 있었다. 글자는 다른 사람의 글씨였다.
헤르만의 목소리가 관을 타고 내려왔다.
헤르만| 늦었구나. 차가 식었어. 그래도 앉으렴. 네가 앉으면 그레고르도 앉을 테니까.
그레고르의 담배가 손끝까지 타들어 갔다.
?? 의자를 가마에 넣는다 {sp_hard,trust.gregor+3}
?? 앉는다. 가마의 도면이 탁자에 있다 {sp_pass,ero+3,trust.gregor-1}
?? “차는 됐고, 가지를 어디에 심었는지나 말해요.” {sp_soft,sus+3}
#station mirror
!station
개찰구가 내 앞에서만 소리 없이 열렸다. 승강장의 비친 사람들이 전부 같은 쪽으로 자리를 옮겨 앉았다. 내 자리를 비워 두려고.
비친 승객| 이번엔 탔네. 저번엔 못 탔잖아. 네가 못 탄 날에는 우리가 대신 탔어.
?? 비워 둔 자리에 앉는다 {sp_pass,ero+4}
?? 자리를 단테에게 양보한다 {trust.dante+2,sp_soft}
?? “내릴 사람 먼저 내리세요.” {cred+4,sp_hard}
#fin limbus
!hq
본사의 명판에서 이름 하나가 지워지고 있었다. 지워진 자리에 내 얼굴이 비쳤다.
베르길리우스| 회사 사람의 얼굴을 하고 회사의 마지막 날을 보는군. 소감은 묻지 않겠다.
?? “퇴사는 내일 할게요.” {trust.dante+1,cred+3}
?? 본사의 비상 권한을 전부 연다 {sp_pass,sp_soft,sus+6}
?? 명판에 열두 명의 이름을 새긴다 {cred+5,exp+40}
#umida sea
!sea
보트 센터의 배들이 내가 다가가자 밧줄을 팽팽하게 당겼다. 끌려가기 싫은 짐승 같았다.
미카| 배가 겁을 먹었어. 너 바다에서 뭐 했던 사람이야?
?? 밧줄을 풀어 준다. “안 데려가.” {cred+3,sp_soft}
?? 제일 겁먹은 배를 고른다 {sp_pass,exp+20}
?? “아무것도 안 했어. 아직은.” {trust.ishmael+1}
#tower blade
!street
검계 살수들이 칼을 거꾸로 쥐고 땅에 꽂았다. 스승의 자리에 대한 예였다. 하나만 꽂지 않았다.
검계 살수| 스승님이 떠나신 지 얼마 되지도 않았소. 그 자리에 앉을 자격이 있는지 칼로 묻겠소.
?? 칼집째로 받아 준다 {sp_hard,trust.yisang+2}
?? “스승 자리를 뺏은 게 아니야. 돌아올 때까지 맡아 둔 거지.” {sp_soft,trust.yisang+1}
?? 말없이 지나간다. 아무도 막지 않는다 {sp_pass,cred-2}
#tower kuro
!street
흑운회의 조원들이 우산을 기울여 비를 막아 주었다. 비는 오지 않고 있었다. 버릇이라고 했다.
흑운회 조직원| 부조장. 오늘은 제가 먼저 치게 해 주십시오. 저놈들이 제 형을 죽였습니다.
?? “네 형은 네가 다치는 걸 싫어했어.” {sp_soft,cred+3}
?? “길만 터. 칼은 내가 쓴다.” {sp_pass,exp+15}
?? “가라.” {sp_hard,cred-3,exp+30}
#timetax yuro
!snow
시계탑 아래에 사람들이 줄을 서 있었다. 맡긴 시간을 돌려받으려는 줄이었다. 나를 보고 줄이 흐트러졌다.
줄 선 사람| 저 사람이야. 저 사람이 우리 시간을…
?? 가진 시간을 나눠 준다 {cred+5,pain+4,sp_soft}
?? “내가 아니라 저 위에 있는 놈입니다.” 줄을 데리고 간다 {sp_pass,sus+3}
?? 도망친다 {sp_hard,exp+20}
#warpx wing
!station
승무원들이 경례했다. 정리 요원의 완장이 내 팔에 있었다. 그 완장이 뜻하는 일을 아는 사람은 이 열차에 나뿐이었다.
승무원| 팀장님, 도착까지 십 초입니다. …십 초입니다. 아직도, 십 초입니다.
?? 완장을 떼고 승객들 사이에 앉는다 {cred+3,sp_soft}
?? 정리용 통로를 연다 {sp_pass,sus+4}
?? “운행 기록을 봅시다. 진짜 기록.” {exp+30,sus+3}
#checkup limbus
!hq
진료 순서가 바뀌어 있었다. 내 이름이 맨 앞에, 붉은 글씨로 있었다. 직원은 우선 검진이라고 했다.
호엔하임| 자네는 겉과 속의 병명이 다르군. 어느 쪽을 적을까?
?? “겉에 보이는 병만 적으세요. 속은 제가 알아요.” {sp_pass,sus-4}
?? “둘 다 적으세요.” {exp+30,sus+5}
?? 차트를 덮는다. “다른 사람부터 봐 주세요.” {sp_soft,cred+3}
#night middle
!street
리카르도의 부하들이 술잔을 하나 더 놓았다. 나한테 형님이라고 불렀다가, 자기들끼리 눈치를 보았다.
중지 조직원| 형님이 둘이면… 갚을 사람도 둘입니까?
?? “리카르도 몫까지 전부 내 빚으로 적어 둬.” {sp_soft,pain+4}
?? “잔 치워. 오늘은 일하는 날이다.” {sp_pass,sus+3}
?? 술잔을 히스클리프에게 준다 {trust.heath+1,cred+1}
#photo ncorp
!lab
기록부의 직원들이 내 이마에서 못 자국을 찾았다. 자국이 없자 오히려 자기들이 못 알아본 것처럼 부끄러워했다.
차가운 직원| 감독관님. 불온한 기억은 이미 잘라 냈습니다. 잘라 낸 것도 보시겠습니까?
?? 잘라 낸 것을 전부 본다 {exp+35,ero+3}
?? “다시 붙여. 붙이는 게 네 일이야.” {sp_soft,cred+3}
?? “검열은 끝났다. 문을 열어.” {sp_pass,sus+4}
#spring hong
!garden
회의장의 의자가 하나 모자랐다. 어른들이 나를 보고 앞다투어 일어났다. 빈 의자가 여섯 개가 되었다.
가원춘| 앉으렴. 어느 의자에 앉느냐가 네 대답이란다.
?? 가시춘의 옆에 앉는다 {sp_soft,trust.honglu+2}
?? 문가의 하인 의자에 앉는다 {cred+4,sus+2}
?? 앉지 않고 결재 서류를 전부 가져간다 {sp_pass,sus+5}
#skein ring
!ring
흰 천이 덮인 작품들이 내가 지나갈 때마다 조금씩 돌아앉았다. 만든 사람을 알아보는 것 같았다.
앨런| 저쪽이 인사를 하네요. 받아 주지 않는 게 좋아요. 인사를 받으면 저 옆에 같이 서게 되니까.
?? 천을 하나 벗기고 인사를 받는다 {sp_soft,ero+4}
?? 받지 않고 이름표만 읽는다 {exp+30}
?? “너희는 이제 아무의 작품도 아니야.” {sp_hard,trust.ryoshu+1,cred+2}
#chicken street
!street
은봉이네 호프집 사장이 내 손의 기름 화상 자국을 보고 말을 멈췄다. 사장의 손에도 같은 자리에 같은 자국이 있었다.
은봉이네 호프집 사장| …몇 도에 튀겨?
?? “백칠십 도에서 두 번이요.” {sp_soft,cred+2}
?? “그건 영업 비밀입니다.” {sp_hard,trust.rodya+1}
?? 주방을 빌려 직원들부터 먹인다 {sp_pass,heal+6}
`.split('\n')){if(!l.trim())continue;if(l[0]=='#'){end();const[x,c]=l.slice(1).split(' ');id='cp_'+x+'_'+c;SPLIT.push([x,c,id]);a=[]}else a.push(l)}end()}
/* 길에서 */
STORY.push(`
:rc_thumb
!street
뒷골목을 지나는데 정장 차림의 셋이 벽으로 비켜서서 모자를 벗었다. 나는 답례의 순서를 알고 있었다. 턱을 먼저, 눈은 나중에.
엄지 솔다토| 이 구역 이번 달 상납입니다.
상자 안에는 돈보다 결혼반지가 많았다.
?? 반지를 주인들에게 돌려보내라고 이른다 {cred+6,sus+5}
?? 상자를 받는다 {exp+30,cred-6}
?? 받지 않고 지나간다 {sus-2}
:rc_middle
!street
누군가 내 앞에 무릎을 꿇었다. 삼 년 전에 빌린 우산을 돌려주지 못했다고 했다.
떨고 있는 사람| 이자가 얼마입니까. 손가락이면 됩니까?
?? “비 오는 날 갚아.” 우산을 도로 준다 {cred+5}
?? “이자는 이미 받았어. 삼 년 떨었잖아.” {cred+3,exp+15}
?? 장부에서 이름을 찾는다. 정말로 있다 {sus+3,exp+30}
:rc_index
!street
아이가 뛰어와 접힌 종이를 쥐여 주고 갔다. ‘다음 모퉁이에서 처음 만나는 사람에게 모자를 벗어 주시오.’
나에게는 모자가 없었다. 모퉁이에는 모자가 떨어져 있었다.
?? 지령대로 한다 {ero+2,exp+30}
?? 모자를 주워 주인을 찾는다 {cred+4}
?? 종이를 찢는다 {sus-3,pain+2}
:rc_ring
!street
벽에 분필로 그린 문이 있었다. 약지의 초대장은 가끔 그런 식으로 온다고, 내 손이 알고 있었다.
?? 문고리를 그려 넣는다 {ero+3,exp+35}
?? 문 옆에 창을 하나 그려 준다 {trust.ryoshu+1,cred+2}
?? 물을 부어 지운다 {sus-2}
:rc_blood
!street
가로등 아래에 앉은 사람이 내 그림자를 보고 물러앉았다. 자기 물통을 가슴에 안고 있었다.
목마른 사람| 뺏지 마. 이거 사흘 치야. 나 아무도 안 물었어. 아무도.
?? 우리 몫의 물통을 옆에 놓고 간다 {cred+5,trust.donqui+1}
?? “협회에 말하지 않을게.” {sus+3,trust.donqui+2}
?? 돈키호테에게 맡긴다 {trust.donqui+1,exp+15}
:rc_fix
!street
허름한 옷차림의 부부가 버스를 세웠다. 내 옷을 보고 달려온 것이었다. 의뢰비라며 내민 것은 통조림 두 개였다.
부부| 애가 이틀째 안 돌아와요. 협회는 급이 안 된다고…
?? 의뢰를 받는다. 통조림은 하나만 {cred+6,pain+3,exp+20}
?? 아이가 갈 만한 곳을 일러 준다 {cred+2,sus+4}
?? 급이 되는 해결사의 주소를 적어 준다 {cred+1}
:rc_lobo
!street
늙은 사람이 내 가운의 명찰을 한참 들여다보았다. 로보토미라는 글자를 손가락으로 짚었다.
늙은 사람| 우리 애가 거기 다녔어요. 월급날마다 과일을 사 왔는데. 거기 있었으면, 혹시 이름을…
?? 이름을 묻고, 들어 본 적 있다고 한다 {cred+4,sus+2}
?? “죄송합니다. 저는 그 사람을 몰라요.” {sus-3,cred+1}
?? 이름을 듣고 그날 밤 명단에서 찾아본다 {ero+3,cred+6}
:rc_hong
!street
가마꾼들이 버스 앞에 가마를 내려놓고 엎드렸다. 내가 타야 일어날 수 있다고 했다.
?? 버스 뒤에 가마를 묶고 가마꾼들을 태운다 {cred+4,trust.honglu+1}
?? 한 정거장만 타 준다 {sus+2,exp+25}
?? “일어나는 데 허락은 필요 없어요.” {cred+3}
:rc_sea
!street
물도 없는 골목에서 갈매기가 따라왔다. 술집의 주인이 내 앞에 소금을 뿌렸다.
술집 주인| 나가. 당신 같은 눈이 앉았던 자리는 다 빈자리가 됐어.
?? 소금을 털고, 빈자리의 이름들을 묻는다 {cred+5,trust.ishmael+1}
?? 조용히 나간다 {sus-2}
?? 한 잔 값을 놓고 앉는다 {exp+25,cred-2}
:rc_lord
!street
광장의 사람들이 이유도 모르고 길을 비켰다. 비켜선 뒤에야 서로 왜 비켰느냐고 물었다.
단테| 〈방금, 조금 무서웠어. 사람들이 아니라… 네가 그걸 당연하게 여겨서.〉
?? 멈춰 서서 사람들에게 먼저 지나가라고 한다 {trust.dante+1,cred+3}
?? 그대로 지나간다 {exp+25,sus+2}
?? “저도 조금 무서웠어요.” {trust.dante+2,ero-2}
`);
ROAD.push(['rc_thumb','camp_thumb'],['rc_middle','camp_middle'],['rc_index','camp_index'],['rc_ring','camp_ring'],['rc_blood','camp_blood'],['rc_fix','camp_fix'],['rc_lobo','camp_lobo'],['rc_hong','camp_hong'],['rc_sea','camp_sea'],['rc_lord','voice_lord']);
/* 앙숙 */
STORY.push(`
:rf_middle
!street
“야, 정장.” 골목 양쪽 끝이 동시에 막혔다. 다섯은 주먹에 천을 감았고, 하나는 수첩을 들고 있었다.
중지 조직원| 지난달에 우리 막내가 니네 앞에서 말 한 번 먼저 했다고 혀를 잘렸거든. 그거, 적혀 있어.
?? 받아 준다. 피하지 않고 {heal-15,exp+45}
?? “막내 이름이 뭐냐.” 듣고, 내 입으로 사과한다 {cred+5,sus+4}
?? 엄지의 예법대로 말할 순서를 정해 준다. 더 화를 낸다 {heal-8,cred+2,exp+20}
:rf_thumb
!street
솔다토 둘이 총을 든 채 정중하게 인사했다. 엄지는 정중할 때가 가장 위험했다.
엄지 솔다토| 중지의 형제분이시군요. 저희 구역에서 고개를 드신 값은 탄환 한 발입니다. 어디로 드릴까요?
?? “네 발등에다 쏴.” 먼저 달려든다 {heal-12,exp+45}
?? 고개를 숙인다. 발등을 보면서 한 걸음 물러난다 {sus-3,cred-3}
?? 히스클리프가 먼저 나선다 {trust.heath+1,heal-6}
:rf_fix
!street
은빛 말뚝을 든 해결사가 골목 끝에서 우리를 세고 있었다. 셈이 나에게서 멈췄다.
사냥 중인 해결사| 혈귀는 하나인데 보는 눈이 열둘이네. 잡아도 수당을 제대로 받으려나.
돈키호테가 나와 해결사 사이에 섰다. 창을 들지 않고 있었다.
?? 입을 벌려 송곳니가 없는 사람의 이를 보여 준다 {sus+3,cred+2}
?? 돈키호테에게 맡긴다 {trust.donqui+2,ero+2}
?? “한 번만 붙고 끝냅시다.” 정면으로 받아 준다 {heal-14,exp+45}
:rf_blood
!street
가로등이 하나씩 꺼졌다. 마지막 하나 아래에서 누가 입을 닦고 있었다.
굶은 혈귀| 해결사 냄새. 우리 누나가 너 같은 해결사한테 죽었어. 집에 돌아온 건 누나의 이름표뿐이었어.
?? 이름표를 받아 누나의 이름을 읽어 준다 {cred+5,ero+2}
?? 무기를 든다 {heal-14,exp+45}
?? “나는 네 누나를 죽인 사람이 아니야. 옷이 같을 뿐이야.” {trust.donqui+1,sus+3}
:rf_blade
!street
비도 안 오는데 삿갓을 쓴 사람이 길 한가운데 앉아 있었다. 칼은 이미 무릎 위에 있었다.
검계 살수| 흑운회 문신이구려. 지나가려면 둘을 내놓고 가시오.
이상이 조용히 물었다. “둘이라 함은, 팔이오, 사람이오?”
?? 혼자 앞으로 나가 한 합을 나눈다 {heal-14,exp+45,trust.yisang+1}
?? 우산을 접고 칼집을 내려놓는다 {cred+3,sus+2}
?? 돌아서 간다. 반나절을 잃는다 {pain+3}
:rf_kuro
!street
담벼락 위에서 담뱃불 여섯 개가 동시에 켜졌다.
흑운회 조직원| 검계 놈이 우리 구역을 제 발로 걸어 지나가네. 겁도 없이.
?? 담벼락 아래에서 버티며 저쪽이 먼저 뛰어내리기를 기다린다 {exp+40,heal-10}
?? “장부에 달아 둬.” 술값 이야기로 넘긴다 {cred-4,sus+2}
?? 료슈가 태연하게 담뱃불을 빌리러 간다 {trust.ryoshu+1,cred+2}
:rf_nine
!street
가죽 가방을 든 사람이 버스 번호판을 적고 있었다. 가방에서 앓는 소리가 났다.
가방을 든 사람| 회사의 높은 분이 걸어 다니시네요. 교수님께서 좋아하시겠어요. 산 채로요.
?? 가방을 빼앗아 연다 {heal-10,exp+30,cred+4}
?? “교수님께 전해요. 답장은 직접 하겠다고.” {sus+4,trust.gregor+1}
?? 번호판을 떼어 버린다 {cred+1,sus-2}
:rf_ncorp
!street
벽에 못이 박혀 있었다. 못마다 사원증이 걸려 있었다. 전부 로보토미의 사원증이었다. 망치 소리가 가까워졌다.
N사 이단 심문관| 망한 회사의 옷을 입고 다니는구나. 네 이마에는 아직 못이 없군. 박아 주마.
?? 사원증을 전부 떼어 품에 넣는다 {heal-14,cred+6}
?? 싱클레어의 손목을 잡고 뛴다 {trust.sinclair+2,exp+15}
?? 망치를 받아 내고 못을 돌려준다 {heal-16,exp+50}
`);
ROAD.push(['rf_middle','camp_thumb'],['rf_thumb','camp_middle'],['rf_fix','camp_blood'],['rf_blood','camp_fix'],['rf_blade','camp_kuro'],['rf_kuro','camp_blade'],['rf_nine','camp_limbus'],['rf_ncorp','camp_lobo']);
/* 물들어 가는 장면 */
for(const k in VOICE){const v=VOICE[k];STORY.push(`
:sv1_${k}
!bus
${v.a}
창에 비친 내가 웃고 있었다. 나는 웃고 있지 않았다.
:sv2_${k}
!bus
${v.b}
파우스트| 관찰 결과를 말씀드리죠. 오늘 당신은 평소의 $N보다 거울 속의 그 사람에 더 가까웠습니다. 어제는 그렇지 않았습니다.
단테의 초침이 내 이름을 부르듯 천천히 울렸다.
:sv3_${k}
!bus
정신을 차려 보니 하루가 지나 있었다. 창밖의 풍경도 바뀌어 있었다.
${v.z}
단테| 〈돌아왔네. …돌아온 거 맞지?〉
?? “네. 저예요.” {day+1,sus+6,ero+3}
?? 거울을 보고 나서 대답한다 {day+1,sus+4,ero+5}
?? 어제 일을 한 사람씩 찾아가 사과한다 {day+1,cred+4,pain+4}
`)}
/* 갈림 이야기 셋째 묶음(plus10.js) */
for(const x of IFT){if(x.camp)FCAMP[x.k]=x.camp;if(x.awk)AWK_OF[x.k]=x.awk}
