/* 싸우는 동안 수감자가 하는 말. 그 턴에 정말로 일어난 일에만 말하고, 할 말이 없으면 조용히 있는다.
   줄: 인물|때|말 / 말 / 말     {X} 는 그 일을 겪은 동료의 이름이고 {X이} {X은} {X을} 은 조사까지 붙는다
   때 r_atk r_def r_kill r_stag: 내 기술을 추천할 때(치기, 막기, 곧 쓰러질 적, 흐트러진 적)
      win 합에서 이김  lose 합에서 짐  big 크게 때림  kill 적이 쓰러짐  estag 적이 흐트러짐  stagme 내가 흐트러짐  low 내 체력이 적음
      fall 동료가 쓰러짐  dan 단테가 맞음  mewin 14번이 합에서 이김  melow 14번이 위험함  medown 14번이 쓰러짐  good/bad 강적의 규칙을 지킴/못 지킴  evade 피함
   적이 아는 사람일 때도 있으므로 적을 죽인다는 말은 쓰지 않는다. 뫼르소는 단테에게만 존대한다 */
const SAYS={};
for(const l of `
yisang|r_atk|내 보기에는 이리 두는 것이 어떻겠소. / 저이의 왼쪽이 비었소. 그대가 닿을 수 있을 것이오. / 망설일 까닭이 없는 자리요. 가시오. / 지금이라면 그대의 손이 더 빠르겠구료.
yisang|r_def|이번에는 한 걸음 물러서는 것이 좋겠소. / 저 공격은 받아 내는 편이 낫겠소. / 서두르지 마시오. 버티는 것도 한 수요.
yisang|r_kill|저이는 이제 서 있는 것도 힘겨워 보이오. / 한 번이면 끝날 것이오. 그대가 매듭지으시오.
yisang|r_stag|저이가 비틀거리고 있소. 지금이 때요. / 자세가 무너졌구료. 지금은 막지 못할 것이오.
yisang|win|그대의 칼은 이미 본 적이 있소. / 한 박자 먼저 움직였을 뿐이오. / 꿈보다 느린 칼이구료.
yisang|lose|…생각이 많아 손이 늦었소. / 이번 수는 내가 잘못 두었구료. / 허, 읽지 못한 길이었소.
yisang|big|방금 것은 나도 조금 놀랐소. / 깊이 들어갔구료. / 이런 날도 있는 법이오.
yisang|kill|고이 쉬시오. / 이로써 하나가 끝났구료.
yisang|estag|저이의 무릎이 꺾였소. / 틈이 보이는구료. 다들 보았소?
yisang|stagme|다리가… 말을 듣지 않는구료. / 잠시만. 잠시만 숨을 고르겠소.
yisang|low|바닥이 차게 느껴지는구료. 좋지 않은 징조요. / 아직은 설 수 있소. 아직은.
yisang|fall|{X}! …늦었구료. / {X이} 쓰러졌소. 그 자리는 내가 메우겠소.
yisang|dan|단테! 괜찮으시오? / 단테에게 닿게 두다니, 내 불찰이오.
yisang|mewin|14번, 좋은 수였소. / 그 순간에 그리로 갈 줄은 몰랐소. / 그대는 가끔 나보다 앞을 보는구료.
yisang|melow|14번, 그대의 숨소리가 거칠소. / 14번은 잠시 뒤로 오시오. 내가 앞에 서겠소.
yisang|medown|14번! 정신을 놓지 마시오! / 14번이 쓰러졌소. …단테, 시계를.
yisang|good|저이의 움직임이 읽히기 시작했소. / 이대로 하면 되겠소.
yisang|bad|이 수는 저이가 바라던 것이구료. / 같은 실수를 되풀이하면 안 되겠소.
yisang|evade|스쳤을 뿐이오. / 그림자만 베었구료.
faust|r_atk|14번. 파우스트의 계산으로는 이쪽입니다. / 지금 공격하는 편이 이득입니다. 파우스트가 틀린 적이 있습니까. / 이 선택의 결과가 가장 좋습니다. / 14번의 기술이면 충분합니다. 그쪽을 노리십시오.
faust|r_def|이번에는 막으십시오. 공격해도 얻는 것이 적습니다. / 지금은 버티는 쪽이 정답입니다. / 피해를 줄이는 것이 먼저입니다. 14번, 물러서십시오.
faust|r_kill|남은 체력이 얼마 되지 않습니다. 마무리하십시오. / 한 번이면 끝납니다. 파우스트는 두 번 말하지 않습니다.
faust|r_stag|상대가 움직이지 못합니다. 지금이 가장 피해가 큽니다. / 흐트러졌을 때 힘을 모두 쓰십시오. 다음 기회는 멀리 있습니다.
faust|win|예상한 결과입니다. / 파우스트가 이기는 것은 특별한 일이 아닙니다. / 상대는 세 번째 움직임이 늘 같습니다.
faust|lose|…계산에 넣지 않은 변수가 있었습니다. / 파우스트도 가끔은 틀립니다. 아주 가끔입니다. / 기록해 두겠습니다. 같은 일은 없을 것입니다.
faust|big|계산보다 조금 더 들어갔습니다. 좋은 쪽으로 틀렸군요. / 이 정도면 충분히 효과가 있습니다. / 약한 곳을 정확히 찔렀습니다.
faust|kill|한 명 줄었습니다. 다음으로 넘어가겠습니다. / 정리되었습니다.
faust|estag|상대의 자세가 무너졌습니다. 모두 준비하십시오. / 지금부터 잠시 상대는 움직이지 못합니다.
faust|stagme|파우스트가… 잠시 멈추겠습니다. / 균형을 잃었습니다. 회복까지 시간이 필요합니다.
faust|low|파우스트의 상태가 좋지 않습니다. 참고하십시오. / 다음 공격은 받아 내기 어렵습니다.
faust|fall|{X이} 쓰러졌습니다. 다시 계산하겠습니다. / {X}. …단테가 되돌릴 수 있습니다.
faust|dan|단테가 맞았습니다. 최우선으로 막아야 합니다. / 단테가 쓰러지면 전부 끝입니다. 잊지 마십시오.
faust|mewin|14번, 방금 판단은 타당했습니다. / 파우스트도 같은 선택을 했을 것입니다. / 14번의 움직임이 어제보다 낫습니다.
faust|melow|14번의 상처가 깊습니다. 수비를 권합니다. / 14번, 지금 무리하면 돌아오지 못할 수 있습니다.
faust|medown|14번이 쓰러졌습니다. 단테, 시계를 준비하십시오. / 14번은 되돌아옵니다. 그동안 우리가 버텨야 합니다.
faust|good|규칙이 통했습니다. 계속 이렇게 하십시오. / 상대가 싫어하는 움직임이 이것이군요.
faust|bad|상대의 뜻대로 되었습니다. 다음에는 바꿔야 합니다. / 지켜야 할 순서가 있습니다. 확인하십시오.
faust|evade|맞지 않습니다. / 거리가 한 뼘 모자랐습니다.
donqui|r_atk|동지여! 저자에게 빈틈이 보이오! 이리 움직이시오! / 정의의 일격을 보여 줄 때가 왔소! / 가시오, 14번! 본인이 뒤를 지키겠소! / 해결사라면 이럴 때 앞으로 나서는 법이오!
donqui|r_def|잠깐! 이번에는 방패를 드는 것이 영웅의 길이오! / 물러서는 것도 용기라 하였소! 막으시오! / 저 공격은 심상치 않소. 몸을 지키시오!
donqui|r_kill|저자가 비틀거리오! 마지막 한 방은 그대에게 양보하겠소! / 이제 한 걸음이오! 끝을 내 주시오!
donqui|r_stag|저자가 넘어졌소! 지금이오, 지금! / 일어서기 전에 달려드시오!
donqui|win|보았소? 이것이 해결사의 창이오! / 하하! 본인의 돌격을 누가 막겠소! / 정정당당한 승부였소!
donqui|lose|으윽! 방심하였소! / 이, 이번 것은 연습이었소! / 만만치 않은 상대로구려! 가슴이 뛰는구려!
donqui|big|우오오! 방금 것 보았소? 모두 보았소? / 이것이 바로 필살의 일격이오! / 책에서 본 그 장면 그대로요!
donqui|kill|좋은 승부였소. 예를 갖추겠소. / 하나를 물리쳤소! 다음은 누구요!
donqui|estag|저자의 자세가 무너졌소! 돌격이오! / 기이하도다! 저 거센 자가 무릎을 꿇었소!
donqui|stagme|세, 세상이 빙글빙글 도오… / 영웅도 가끔은… 앉아서 쉬는 법이오…
donqui|low|이 정도 상처는… 이야기의 양념일 뿐이오! / 본인은 아직 서 있소! 아직이오!
donqui|fall|{X}! 눈을 뜨시오! / {X}의 몫까지 본인이 싸우겠소!
donqui|dan|관리자 나리! 본인이 막았어야 했거늘! / 감히 관리자 나리를! 용서하지 않겠소!
donqui|mewin|훌륭하오, 14번! 과연 본인의 동지요! / 오오! 방금 그 자세의 이름이 무엇이오? / 14번에게 박수를! …싸움이 끝나고 치겠소!
donqui|melow|14번! 피가 많이 나오! 본인의 뒤로 오시오! / 14번, 쓰러지면 아니 되오! 이야기가 아직 남았소!
donqui|medown|14번! 이럴 수는 없소! / 동지가 쓰러졌소! 본인이 자리를 지키겠소!
donqui|good|통했소! 우리의 작전이 통했소! / 모두의 마음이 하나가 되었소!
donqui|bad|이런! 저자의 계략에 걸려들었소! / 으으, 이대로는 안 되겠소! 방법을 바꿉시다!
donqui|evade|하하! 바람을 베었구려! / 본인의 발은 로시난테가 지켜 주오!
ryoshu|r_atk|저길 베라. 피가 예쁘게 튄다. / 가.베. (가서 베어라.) 구경은 내가 하지. / 저 선을 따라 그으면 된다. / 뜸.들.마. (뜸 들이지 마.) 식는다.
ryoshu|r_def|지.막. (지금은 막아.) 네가 찢어지면 볼품없다. / 아.때.아. (아직 때가 아니야.) 기다려. / 몸을 접어. 저건 아프다.
ryoshu|r_kill|다 됐다. 마지막 획은 네가 그어. / 낙.찍. (낙관 찍어라.) 그림은 다 그렸다.
ryoshu|r_stag|멈춰 있을 때가 제일 베기 좋다. / 마.해. (마음껏 해라.) 재료가 가만히 있다.
ryoshu|win|가.벼.워. / 선.비. (선이 비뚤다.) / 그런 칼로는 종이도 못 벤다.
ryoshu|lose|…쳇. / 제.법. 한 번은 봐준다. / 재.어. (재떨이 어디 갔지.)
ryoshu|big|작.완. (작품 완성.) / 좋.색. (좋은 색이다.) / 이건 걸어 둘 만해.
ryoshu|kill|불.있. (불 있나.) 끝났으면 한 대 피우지. / 여.미. (여백의 미.) 조용해졌군.
ryoshu|estag|주저앉았다. 이제 좀 볼만하군. / 자.무. (자세가 무너졌다.) 지금 베.
ryoshu|stagme|…담.배. / 말.걸.마. (말 걸지 마.) 잠깐이면 된다.
ryoshu|low|내 피는 색이 별로인데. / 붉.많. (붉은 게 많군.) 전부 내 거다.
ryoshu|fall|{X}. 거.자.마. (거기서 자지 마라.) / {X이} 넘어갔다. 짜.나. (짜증 나는군.)
ryoshu|dan|시계에 흠집 내지 마. / 불.꺼.곤. (불이 꺼지면 곤란하다.) 누가 막아.
ryoshu|mewin|14번. 봐.만. (봐줄 만했다.) / 손목이 살아 있군. 14번. / 하.더. (하나 더.) 14번, 아까 그거.
ryoshu|melow|14번, 뒤.가. (뒤로 가.) 바닥 더러워진다. / 14번. 죽을 거면 구도를 생각하고 죽어.
ryoshu|medown|안.끝. (안 끝났다.) 일어나, 14번. / …14번 치워 둬. 밟히겠다.
ryoshu|good|박.맞. (박자가 맞는군.) / 이제야 그림이 된다.
ryoshu|bad|망.쳤.다. 다시 그려. / 누가 박자를 틀렸지.
ryoshu|evade|느.려. / 하품이 나온다.
meur|r_atk|이 배치에서 손실이 가장 적다. / 공격을 권한다. 지금 상대의 방어가 가장 약하다. / 14번의 기술이 적합하다. 다른 의견은 없다. / 거리는 네 걸음. 닿는다.
meur|r_def|이번 턴은 수비가 적절하다. / 막아라. 받는 피해가 주는 피해보다 크다. / 공격해도 얻는 것이 적다. 방어를 권한다.
meur|r_kill|한 번 더 공격하면 끝난다. / 상대는 더 버티지 못한다. 마무리를 권한다.
meur|r_stag|상대가 움직이지 않는다. 가장 센 기술을 써라. / 지금은 반격이 오지 않는다. 공격해라.
meur|win|이겼다. / 상대의 힘이 부족했다. / 예정대로다.
meur|lose|밀렸다. 자세를 고치겠다. / 졌다. 변명은 없다. / 힘을 덜 썼다. 다음에는 더 쓰겠다.
meur|big|제대로 들어갔다. / 뼈에 닿은 소리였다. / 이 정도면 충분하다.
meur|kill|하나가 쓰러졌다. / 다음 상대를 확인한다.
meur|estag|상대의 자세가 무너졌다. 보고는 이상이다. / 지금이다. 이유는 보면 안다.
meur|stagme|움직일 수 없다. 묻지 않아도 말해 둔다. / 무릎이 먼저 닿았다.
meur|low|출혈이 심하다. 아무도 묻지 않아서 말하지 않았다. / 앞으로 한 번은 더 버틸 수 있다.
meur|fall|{X이} 쓰러졌다. 자리를 옮기겠다. / {X}. 대답이 없다.
meur|dan|관리자님, 부상 정도를 말씀해 주십시오. / 관리자님, 제 뒤로 오십시오.
meur|mewin|14번이 이겼다. 사실을 말했을 뿐이다. / 좋은 공격이었다. 묻지 않았지만 말해 둔다. / 14번의 판단이 맞았다.
meur|melow|14번, 피가 바닥까지 흘렀다. / 14번은 수비해라. 다음 것은 버티지 못한다.
meur|medown|14번이 쓰러졌다. 숨은 붙어 있다. / 14번의 자리는 내가 막겠다.
meur|good|규칙대로 했더니 상대가 느려졌다. / 이대로 유지한다.
meur|bad|규칙을 어겼다. 값을 치를 것이다. / 순서가 틀렸다.
meur|evade|빗나갔다. / 고개를 숙였을 뿐이다.
honglu|r_atk|저라면 이렇게 할 것 같아요. 재밌을 것 같거든요. / 어, 저기 비었네요. 한번 가 보실래요? / 이건 14번 씨가 하는 게 보기 좋을 것 같아요. / 한 번 해 보고 안 되면 웃으면 되죠.
honglu|r_def|이번엔 막는 게 좋겠어요. 저건 좀 아파 보여요. / 잠깐 쉬어 가요. 싸움이 도망가진 않으니까요. / 어깨에 힘 빼고 막아 보세요. 집에서 배운 거예요.
honglu|r_kill|다 끝나 가네요. 마지막은 양보할게요. / 저분 많이 지치셨어요. 이제 쉬게 해 드려요.
honglu|r_stag|와, 완전히 멈추셨네요. 지금이에요. / 움직이지 않는 상대라니, 이런 기회가 또 있을까요?
honglu|win|아, 제가 이겼네요? / 어릴 때는 져 주기만 했는데. 이기는 것도 재밌네요. / 조금 힘을 줘 봤어요.
honglu|lose|아하하, 졌네요. 신기해라. / 와, 방금 거 어떻게 하신 거예요? / 음, 이건 좀 분하네요. 분하다는 게 이런 거군요.
honglu|big|어, 이렇게 세게 하려던 건 아닌데요. / 소리가 참 크게 났죠? / 오늘은 손에 잘 붙네요.
honglu|kill|고생하셨어요. 푹 쉬세요. / 한 분 가셨네요.
honglu|estag|저분, 다리가 풀리셨어요. / 어머, 앉으셨네요. 피곤하셨나 봐요.
honglu|stagme|어라, 하늘이 옆에 있네요. / 잠깐만 누워 있을게요. 잠깐만요.
honglu|low|옷이 다 젖었어요. 이거 제 피예요? / 음, 이건 할머니께 말씀드리면 안 되겠어요.
honglu|fall|{X} 씨? 여기서 주무시면 감기 걸려요. / {X} 씨가 안 일어나세요. 웃을 일이 아니네요.
honglu|dan|관리자님 시계에서 이상한 소리가 났어요. / 관리자님은 안 돼요. 그건 정말로 안 돼요.
honglu|mewin|14번 씨, 방금 멋있었어요. / 와, 그렇게도 되는구나. 저도 가르쳐 주세요. / 14번 씨는 보고 있으면 안 심심해요.
honglu|melow|14번 씨, 얼굴이 하얘요. / 14번 씨는 제 뒤에서 구경하세요. 재밌게 해 드릴게요.
honglu|medown|14번 씨, 장난이죠? 일어나 보세요. / …14번 씨 자리가 비니까 허전하네요.
honglu|good|이렇게 하는 놀이였군요. 이제 알겠어요. / 저분이 곤란해하시네요. 잘하고 있나 봐요.
honglu|bad|어, 이러면 안 되는 거였나 봐요. / 규칙을 어기면 벌을 받네요. 집이랑 똑같아요.
honglu|evade|앗, 깜짝이야. / 가까웠네요. 바람이 시원했어요.
heath|r_atk|야, 저 새끼 저기 비었잖아. 안 보여? / 뭘 봐. 가서 후려쳐. / 네가 저쪽을 맡아. 난 이쪽 팬다. / 생각은 나중에 하고 일단 때려.
heath|r_def|야, 이번 건 막아. 나 말고 네가. / 덤비지 마. 저거 진짜 아파. 맞아 봐서 알아. / 잠깐 참아. 나도 참고 있잖아.
heath|r_kill|다 죽어 가네. 네가 끝내. / 한 대면 돼. 빨리 끝내고 밥 먹자.
heath|r_stag|저 새끼 뻗었다! 지금 패! / 일어나기 전에 밟아. 뭘 기다려.
heath|win|그게 다냐? / 힘으로 덤비려면 밥을 더 먹고 와. / 비켜. 걸리적거려.
heath|lose|아, 씨. 미끄러졌어. / 웃지 마. 지금 웃은 놈 누구야. / 좋아. 이제 진짜로 한다.
heath|big|손맛 좋네. / 봤냐? 봤냐고. / 배트 휘는 소리 들었지?
heath|kill|일어나지 마라. 그게 편해. / 하나 끝. 다음 놈 나와.
heath|estag|무릎 꿇었다! 다 같이 가! / 저거 봐, 다리 풀렸네.
heath|stagme|…건드리지 마. 일어날 거야. / 아, 머리 울려. 종 치는 줄 알았네.
heath|low|이거? 별거 아니야. 쳐다보지 마. / 아직 팔은 움직여. 그럼 된 거지.
heath|fall|{X}! 야! 일어나! / {X} 건드린 놈 누구야. 너냐?
heath|dan|야, 시계 대가리! 피하라고! / 시계 건드린 새끼 앞으로 나와.
heath|mewin|오, 14번. 좀 치는데? / 야, 방금 거 나쁘지 않았다. 칭찬이야. / 14번 저거, 은근히 독하다니까.
heath|melow|야 14번, 너 꼴이 말이 아니다. 뒤로 가. / 14번. 뒈지지 마라. 귀찮아진다.
heath|medown|14번! …젠장, 시계! 빨리 돌려! / 14번 저 녀석, 물러서라고 했는데.
heath|good|어, 이거 먹히네? 계속해. / 저 새끼 표정 봤어? 짜증 났다.
heath|bad|아, 이렇게 하는 거 아니라며! 누구야! / 됐어, 다음에 제대로 하면 돼. …할 거지?
heath|evade|어딜 휘둘러. / 이쪽이다, 멍청아.
ishmael|r_atk|지금은 이쪽이에요. 늦기 전에 움직이세요. / 틈이 보여요. 오래 열려 있진 않을 거예요. / 거기를 노리세요. 제가 옆을 볼게요. / 바람이 좋을 때 나가야 해요. 지금이요.
ishmael|r_def|이번 파도는 넘기고 가요. 막으세요. / 욕심내지 마세요. 지금은 버틸 때예요. / 저 공격은 정면으로 받으면 안 돼요. 몸을 낮추세요.
ishmael|r_kill|거의 다 왔어요. 마무리해 주세요. / 한 번만 더요. 놓치지 마세요.
ishmael|r_stag|상대가 멈췄어요. 지금 전부 쏟아부으세요. / 작살 던질 때는 이런 순간이에요.
ishmael|win|그 정도 힘에는 안 밀려요. / 고래에 비하면 가벼운 편이네요. / 발밑부터 단단히 하고 오세요.
ishmael|lose|읏… 중심이 흔들렸어요. / 괜찮아요. 아직 안 뒤집혔어요. / 방심했네요. 저답지 않게.
ishmael|big|제대로 꽂혔어요. / 지금 거, 깊었어요. / 이 정도면 흔들릴 거예요.
ishmael|kill|하나 끝났어요. 다음 확인할게요. / 이제 안 일어날 거예요. 앞을 보세요.
ishmael|estag|자세가 무너졌어요. 다들 붙으세요! / 지금 흔들렸어요. 봤죠?
ishmael|stagme|잠깐… 갑판이 도는 것 같아요. / 손에 힘이 안 들어가요. 조금만 막아 주세요.
ishmael|low|물이 새고 있네요. 제 쪽에서요. / 버틸 수 있어요. 버틸 만큼만 버틸게요.
ishmael|fall|{X} 씨! 붙잡아요! / {X} 씨가 빠졌어요. 자리 좁히세요!
ishmael|dan|관리자님! 왜 거기 서 계세요! / 관리자님부터 지켜야 해요. 누구 갈 수 있어요?
ishmael|mewin|14번 씨, 잘했어요. 방금 거 깔끔했어요. / 믿길 잘했네요. 이번에는요. / 14번 씨, 이제 좀 뱃사람 같네요.
ishmael|melow|14번 씨, 더 가면 위험해요. 돌아와요. / 14번 씨, 상처부터 누르세요. 제가 볼게요.
ishmael|medown|14번 씨! …관리자님, 시계요! / 14번 씨가 쓰러졌어요. 여기서 무너지면 안 돼요.
ishmael|good|방향 맞아요. 이대로 가요. / 저쪽이 흔들려요. 계속하세요.
ishmael|bad|아니에요, 이쪽이 아니었어요. 키를 돌려야 해요. / 이러면 저 사람만 편해져요.
ishmael|evade|안 맞아요. / 배 위에서 익힌 발이에요.
rodya|r_atk|나라면 이번 판은 여기 걸어. / 저기 봐, 완전 열렸잖아. 가 봐! / 이 언니 감은 잘 맞아. 그쪽이야. / 크게 걸어도 돼. 이번엔 진짜야.
rodya|r_def|에이, 이번 판은 접자. 막아. / 추운데 맞으면 더 아프다? 막고 보자. / 지금 덤비면 손해야. 한 턴만 참아.
rodya|r_kill|다 이긴 판이야. 네가 쓸어 가. / 한 번만 더 치면 끝! 밥 먹으러 가자.
rodya|r_stag|넘어졌다! 지금 다 걸어! / 저렇게 뻗어 있을 때 안 치면 언제 쳐?
rodya|win|좋아, 이번 판은 내 거. / 헤헤, 운도 실력이야. / 도끼가 더 무거웠네!
rodya|lose|아야야, 패가 안 좋았어. / 잠깐, 이번 판은 무효! / 어우, 손 저려.
rodya|big|대박! 방금 봤어? / 오늘 손이 좋네! / 이런 건 간식이라도 걸고 해야 하는데.
rodya|kill|한 판 끝! / 휴, 하나 줄었다. 남은 사람?
rodya|estag|어, 저 사람 휘청했어! / 지금이야, 지금! 다들 와!
rodya|stagme|어지러워… 아침을 덜 먹었나 봐. / 잠깐만, 나 한 판만 쉴게.
rodya|low|나 지금 좀 추워. 피 때문인가? / 하하… 이번 판은 진짜 위험한데.
rodya|fall|{X}! 야, 거기 누우면 안 돼! / {X이} 넘어졌어! 누가 좀 봐 줘!
rodya|dan|단테! 괜찮아? 불 안 꺼졌지? / 우리 단테한테 손대지 마!
rodya|mewin|우리 막내 잘한다! / 14번한테 걸길 잘했다니까. / 이야, 14번! 저녁은 내가 살게. 단테 돈으로.
rodya|melow|14번, 너 피 너무 많이 나. 이리 와. / 14번! 무리하지 마, 국 식어.
rodya|medown|14번! …단테, 빨리 돌려줘. 빨리. / 막내야! 눈 떠, 눈!
rodya|good|오, 이게 정답이었네! / 판이 우리 쪽으로 온다!
rodya|bad|아이고, 저쪽만 좋은 일 시켰네. / 이 패는 아니었나 봐. 다음엔 바꾸자.
rodya|evade|메롱, 안 맞았지! / 휴, 머리카락만 잘렸어.
sinclair|r_atk|저기… 혹시 이렇게 하면 어떨까요? / 지, 지금 공격하면 될 것 같아요! / 제가 봤는데, 저쪽이 비어 있어요. / 14번 씨라면 닿을 거예요. 아마도… 아니, 분명히요.
sinclair|r_def|이, 이번에는 막는 게 좋지 않을까요? / 저 공격은 위험해요. 조심하세요! / 잠깐만요! 지금 나가면 다쳐요!
sinclair|r_kill|이제 거의 끝난 것 같아요. 부탁드려요. / 조금만 더 하면 돼요. 정말로요.
sinclair|r_stag|멈췄어요! 지금이에요! / 상대가 못 움직여요. 저도 갈게요!
sinclair|win|이, 이겼어요! 제가요! / 저도 할 수 있어요. / 물러서지 않았어요…!
sinclair|lose|으윽! 죄, 죄송해요! / 손이 미끄러졌어요… / 다시, 다시 할게요!
sinclair|big|어… 이거 제가 한 거예요? / 생각보다 세게 들어갔어요. / 방, 방금 느낌이 왔어요!
sinclair|kill|끝… 난 거죠? / 쓰러졌어요. …이제 안 일어나시겠죠.
sinclair|estag|비틀거려요! 보세요! / 지금 자세가 무너졌어요!
sinclair|stagme|앞이… 잘 안 보여요… / 무릎이 안 펴져요. 죄송해요…
sinclair|low|괜, 괜찮아요. 아직 괜찮아요. / 무서운데… 도망가고 싶지는 않아요.
sinclair|fall|{X} 씨! 안 돼요! / {X} 씨가, {X} 씨가 쓰러졌어요!
sinclair|dan|관리자님! 피하세요! / 어떡해, 관리자님이 맞았어요!
sinclair|mewin|14번 씨, 대단해요! / 저도 저렇게 하고 싶어요. / 와… 저는 눈으로도 못 따라갔어요.
sinclair|melow|14번 씨, 피가… 뒤로 오세요! / 제가 막을게요. 14번 씨는 쉬세요!
sinclair|medown|14번 씨! 대답해 주세요! / 관리자님, 14번 씨를 살려 주세요!
sinclair|good|맞았어요! 이렇게 하는 거였어요! / 조금씩 알 것 같아요.
sinclair|bad|아, 아까 말한 대로 못 했어요… / 이러면 상대가 더 세지는 것 같아요!
sinclair|evade|헉, 피했다! / 보, 보였어요. 이번에는.
outis|r_atk|14번, 저 자리를 놓치지 마라. 교범에도 나온다. / 측면이 비었다. 즉시 공격해라. / 귀관이 나갈 차례다. 내가 보증한다. / 저런 허점은 신병도 안 놓친다. 가라.
outis|r_def|이번에는 방어해라. 전선을 지키는 것이 먼저다. / 섣불리 나가지 마라. 저쪽이 노리는 것이 그거다. / 자세를 낮추고 막아라. 다음 턴에 되갚는다.
outis|r_kill|적은 한계다. 네가 끝내라. / 마무리를 미루지 마라. 그러다 역전당한 부대를 여럿 봤다.
outis|r_stag|적이 무너졌다. 전력을 쏟아라. / 지금 주는 피해가 가장 크다. 아끼지 마라.
outis|win|기본이 안 되어 있군. / 이 정도는 계획에 있던 일이다. / 다음부터는 발부터 움직여라. 늦겠지만.
outis|lose|…전술상 후퇴다. / 적을 얕보지 마라. 나에게 하는 말이다. / 한 번 밀렸을 뿐이다. 전선은 그대로다.
outis|big|정확히 급소에 들어갔다. / 봤나? 이게 교본이다. / 이 한 방을 위해 기다렸다.
outis|kill|하나 처리했다. 대열을 유지해라. / 방심하지 마라. 쓰러진 척하는 놈도 있다.
outis|estag|적의 진형이 무너졌다! 총공격! / 지금이다. 숨 쉴 틈을 주지 마라.
outis|stagme|잠시… 지휘를 맡아라. / 보고할 것 없다. 곧 일어난다.
outis|low|부상 보고. 전투는 계속할 수 있다. / 이 정도 상처는 전쟁에서 매주 입었다.
outis|fall|{X이} 쓰러졌다! 구멍을 메워라! / {X}, 응답해라. …젠장.
outis|dan|관리자님! 후방으로 피하십시오! / 누가 관리자님 앞을 비웠나!
outis|mewin|14번, 합격이다. / 훈련한 보람이 있군, 14번. / 보았나, 다들. 14번처럼 해라.
outis|melow|14번, 후방으로 빠져라. 명령이다. / 14번의 상태가 나쁘다. 엄호해라.
outis|medown|14번 전투 불능! 관리자님, 시계를 부탁드립니다! / 14번이 쓰러졌다. 두 배로 움직여라.
outis|good|작전대로다. 계속해라. / 적이 당황했다. 밀어붙여라.
outis|bad|작전과 다르다! 누가 멋대로 움직였나! / 손실을 확인하고 다음 턴에 바로잡는다.
outis|evade|예측했다. / 조준이 형편없군.
gregor|r_atk|저런 놈은 전쟁 때도 봤어. 이렇게 하는 게 나을걸. / 자네, 저쪽이 비었는데? / 이 아저씨 눈에는 저기가 좋아 보여. / 지금 가면 덜 다칠 거야. 덜, 말이야.
gregor|r_def|이번엔 참호에 들어가는 셈 치고 막자고. / 무리할 것 없어. 살아야 다음이 있지. / 저건 맞아 주면 안 되는 거야. 막아.
gregor|r_kill|저쪽도 다 됐구만. 자네가 끝내 줘. / 오래 끌면 서로 괴로워. 마무리하자고.
gregor|r_stag|넘어졌다. 이럴 때 안 치면 나중에 후회해. / 저 정도면 한동안 못 일어나. 지금이야.
gregor|win|이 팔도 쓸 데가 있다니까. / 늙은이라고 봐주는 거야? / 어이쿠, 이겼구만.
gregor|lose|하하, 나이는 못 속이겠네. / 아야. 이쪽 팔은 아직 아프다고. / 좀 살살 하면 안 되나.
gregor|big|…내 팔이지만 가끔 무섭네. / 이거, 생각보다 깊이 들어갔는데. / 담배 한 대 값은 했지?
gregor|kill|미안하게 됐어. / 하나 끝났네. 담배 피울 시간은 없겠지?
gregor|estag|저 친구 다리 풀렸어. 가자고. / 어, 흔들린다. 다들 봤지?
gregor|stagme|잠깐만, 허리가… / 이 아저씨는 잠깐 앉아 있을게.
gregor|low|담배 맛이 안 나는구만. 안 좋은 신호야. / 괜찮아, 괜찮아. 이보다 심할 때도 걸어왔어.
gregor|fall|{X}! 어이, 정신 차려! / {X이} 쓰러졌어. …이런 건 익숙해지질 않네.
gregor|dan|관리자 양반, 괜찮아? 뒤로 좀 가 있어. / 관리자 양반이 맞았잖아. 뭐 하는 거야, 우리.
gregor|mewin|이야, 14번. 이제 이 아저씨보다 낫네. / 자네, 어디서 그런 걸 배웠어? / 14번이 있으니까 좀 편하네.
gregor|melow|14번, 그 피 자네 거야? 물러나. / 14번, 살아서 버스 타자고. 응?
gregor|medown|14번! 이봐, 자면 안 돼! / 관리자 양반, 14번부터 부탁해. 빨리.
gregor|good|오, 통하는구만. 계속 가자고. / 저쪽이 싫어하는 짓을 했나 봐.
gregor|bad|이거, 하지 말라던 거 아니었어? / 하하… 다음에는 순서를 지키자고.
gregor|evade|벌레 눈치가 빠르거든. / 휴, 담배 떨어뜨릴 뻔했네.
`.trim().split('\n')){const m=l.match(/^(\w+)\|(\w+)\|(.+)$/);if(!m)throw Error('말 '+l);const k=m[1]+'.'+m[2];if(SAYS[k])throw Error('말 겹침 '+k);SAYS[k]=m[3].split(' / ')}
/* 특정한 두 사람 사이에서만 나오는 말: 말하는 사람>겪은 사람|때 */
for(const l of `
heath>ishmael|fall|야, 이스마엘! 잔소리할 사람이 누우면 어떡해!
ishmael>heath|fall|히스클리프 씨! 그러게 막으라고 했잖아요!
gregor>sinclair|fall|싱클레어 군! …젊은 사람이 먼저 누우면 못써.
sinclair>gregor|fall|그레고르 씨! 제가 막을 수 있었는데…!
outis>donqui|fall|돈키호테! 그러니까 혼자 뛰어나가지 말라고 했다!
donqui>sinclair|fall|싱클레어 군! 본인이 일으켜 주겠소! 손을 잡으시오!
rodya>gregor|fall|그레고르! 담배 끊으라니까 진짜!
yisang>rodya|fall|로쟈 양이 쓰러졌소. 웃음소리가 끊기니 이리도 조용하구료.
ryoshu>donqui|fall|돈키호테가 조용하군. …기분 나쁘게.
honglu>heath|fall|히스클리프 씨가 조용하니까 이상해요. 욕이라도 해 보세요.
faust>yisang|fall|이상 씨. 이야기가 아직 남았습니다. 일어나십시오.
meur>sinclair|fall|싱클레어가 쓰러졌다. 떨면서도 앞에 서 있었다.
`.trim().split('\n')){const m=l.match(/^(\w+)>(\w+)\|(\w+)\|(.+)$/);if(!m)throw Error('말 '+l);SAYS[`${m[1]}.${m[3]}.${m[2]}`]=[m[4]]}
const Say=(()=>{
/* 때마다 중요한 정도. 7 이상은 바로 앞에 말한 사람이라도 말한다 */
const PRI={fall:9,medown:9,dan:8,kill:7,estag:7,stagme:7,low:6,melow:6,big:5,bad:4,mewin:4,good:3,lose:3,win:3,evade:3},R=n=>Math.random()<n;
let st=null;
const fresh=B=>st&&st.B===B?st:st={B,who:'',said:new Set,at:{},once:new Set,rec:null},mem=()=>typeof M=='undefined'?[]:M.said||(M.said=[]);
/* 이 싸움에서 한 말은 다시 하지 않는다. 남은 말 가운데 지난 싸움들에서 가장 오래전에 한 말(또는 아직 안 한 말)을 고른다 */
const line=(s,id,k,x)=>{const l=[];for(const q of x?[`${id}.${k}.${x.id}`,`${id}.${k}`]:[`${id}.${k}`])(SAYS[q]||[]).forEach((t,i)=>{const c=q+'.'+i;if(!s.said.has(c))l.push([c,t,q.split('.').length>2?-2:mem().lastIndexOf(c)])});if(!l.length)return null;const m=Math.min(...l.map(a=>a[2])),c=pick(l.filter(a=>a[2]==m));return{c:c[0],t:c[1]}};
const keep=(s,c)=>{s.said.add(c);const m=mem(),i=m.indexOf(c);if(i>=0)m.splice(i,1);m.push(c);if(m.length>420)m.splice(0,m.length-420)};
/* 동료를 부르는 말도 사람마다 다르다: 이상과 돈키호테는 군·양, 파우스트는 씨를 붙인다(홍루·이스마엘·싱클레어는 글에 이미 붙어 있다) */
const YANG=new Set(['faust','donqui','ryoshu','ishmael','rodya','outis']);
const call=(u,x)=>x.n+(u.id=='faust'?' 씨':u.id=='yisang'||u.id=='donqui'?YANG.has(x.id)?' 양':' 군':'');
const fill=(t,x,u)=>x?t.replace(/\{X(이|은|을)?\}/g,(_,j)=>{const n=call(u,x);return j?C.josa(n,j,{이:'가',은:'는',을:'를'}[j]):n}):t;
/* 이번 턴의 사건을 미리 훑어, 말할 만한 일과 말할 사람을 고른다. 한 턴에 많아야 두 번, 평범한 턴에는 말하지 않을 때가 많다 */
function plan(B,ev,us,s0){const s=fresh(B),by=id=>us.find(u=>u.uid==id),sin=u=>u&&!u.side&&SAYS[u.id+'.win'],turn=B.turn,L=[];let prev=s0,atk=null;
 const can=(z,u)=>{const q=z&&z[u.uid];return q&&!q.dead&&!q.stag&&q.hp>0},others=(z,u)=>us.filter(o=>sin(o)&&o!==u&&can(z,o)),add=(i,k,who,x,key)=>{who=[].concat(who).filter(Boolean);if(who.length)L.push({i,k,who,x,key,p:PRI[k]})};
 const flush=()=>{if(atk&&sin(atk.a)&&atk.d>=atk.m)add(atk.i,'big',atk.a);atk=null};
 ev.forEach((e,i)=>{const z=e.s||prev;if(e.k!='coin'&&e.k!='evade')flush();
  if(e.k=='clash'){const a=by(e.a),b=by(e.b),w=e.w?a:b,l=e.w?b:a;if(w&&l){if(sin(w)&&l.side)add(i+1,'win',w);if(sin(l)&&w.side)add(i+1,'lose',l);if(w.id=='me')add(i+1,'mewin',others(z,w))}}
  else if(e.k=='atk'){const a=by(e.a),t=by(e.t);atk=a&&t&&t.side?{a,i,d:0,m:Math.max(18,t.max*.05)}:null}
  else if(e.k=='evade'){const t=by(e.t);if(sin(t)&&can(z,t))add(i,'evade',t)}
  else if(e.k=='gim'){if(e.bad!==undefined||e.x)add(i,e.bad?'bad':'good',others(z))}
  else if(e.k=='stag'){const u=by(e.u);if(u)if(u.side)add(i,'estag',others(z));else if(sin(u))add(i,'stagme',u,null,'st'+u.uid)}
  else if(e.k=='death'){const u=by(e.u);if(u&&!u.dan)if(u.side)add(i,'kill',others(z));else if(u.id=='me')add(i,'medown',others(z));else add(i,'fall',others(z,u),u,'f'+u.uid)}
  if(e.s){if(atk&&prev)for(const u in e.s){const v=by(u);if(v&&v.side&&prev[u])atk.d+=Math.max(0,prev[u].hp-e.s[u].hp),atk.i=i}
   for(const u of us){const q=e.s[u.uid],o=prev&&prev[u.uid];if(!q||!o||u.side||q.hp>=o.hp||q.dead||q.hp<=0)continue;const f=q.hp/u.max;if(u.dan){if((o.hp-q.hp)/u.max>=.04)add(i,'dan',others(e.s))}else if(f<.3&&o.hp/u.max>=.3)u.id=='me'?add(i,'melow',others(e.s),null,'melow'):sin(u)&&!q.stag&&add(i,'low',u,null,'lo'+u.uid)}prev=e.s}});flush();
 /* 같은 때의 말은 몇 턴 쉬었다가 한다 */
 const gap=k=>PRI[k]>=7?1:k=='win'||k=='lose'||k=='good'||k=='bad'?3:2,ok=c=>!(c.key&&s.once.has(c.key))&&!(s.at[c.k]&&turn-s.at[c.k]<gap(c.k)&&PRI[c.k]<9);
 const out=[],pool=L.filter(ok).map(c=>({...c,r:c.p+Math.random()*1.8})).sort((a,b)=>b.r-a.r);let last=s.who;
 for(const c of pool){if(out.length>=2)break;if(out.length&&(c.p<6||out.some(o=>o.k==c.k||Math.abs(o.i-c.i)<3)))continue;if(c.p<=4&&!R(.5)||c.p==5&&!R(.75))continue;
  let w=c.who.filter(u=>u.id!=last&&!out.some(o=>o.u===u));if(!w.length){if(c.p<7||c.who.every(u=>out.some(o=>o.u===u)))continue;w=c.who.filter(u=>!out.some(o=>o.u===u))}
  /* 둘 사이의 말이 있는 사람이 먼저 나선다 */
  const near=c.x?w.filter(u=>SAYS[`${u.id}.${c.k}.${c.x.id}`]&&!s.said.has(`${u.id}.${c.k}.${c.x.id}.0`)):[];const u=pick(near.length?near:w),t=line(s,u.id,c.k,c.x);if(!t)continue;
  keep(s,t.c);s.at[c.k]=turn;if(c.key)s.once.add(c.key);out.push({i:c.i,k:c.k,u,x:fill(t.t,c.x,u)})}
 out.sort((a,b)=>a.i-b.i);if(out.length)s.who=out[out.length-1].u.id;return out}
/* 추천할 때의 말: 추천한 내용과 맞는 말을 고르고, 그 턴이 끝날 때까지 바꾸지 않는다. 할 말을 다 했으면 빈 글을 돌려주어 추천 내용만 보이게 한다 */
function rec(B,u){const s=fresh(B),h=B.adv,key=[B.turn,u.uid,h.kind,h.tgt].join();if(s.rec&&s.rec.key==key)return s.rec.t;const t=h.kind=='def'?null:E.tgtUnit(B,h),k=h.kind=='def'?'r_def':t&&t.stag?'r_stag':t&&t.hp/t.max<.12?'r_kill':'r_atk',l=line(s,u.id,k)||k!='r_def'&&line(s,u.id,'r_atk');if(l)keep(s,l.c);s.rec={key,t:l?l.t:''};return s.rec.t}
return{plan,rec,line,PRI,reset:()=>{st=null}}})();
if(typeof module!='undefined')module.exports={SAYS,Say};
