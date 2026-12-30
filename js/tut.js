/* 튜토리얼: 화면의 한 곳만 밝히고 그 자리에서 설명한다. do 가 있는 단계는 직접 눌러야 넘어간다 */
const Tut = {
  l: null, i: 0, k: '', tm: 0,
  seen: k => !!(M.tt && (M.tt.off || M.tt[k])),
  start(k, l, o = {}) {
    if (!o.force && this.seen(k)) { if (o.end) o.end(); return; }
    this.close(); this.k = k; this.o = o; this.i = 0; this.tk = token; this.l = l.filter(s => !s.if || s.if()); if (!this.l.length) return;
    const d = this.d = document.createElement('div'); d.className = 'tut'; d.innerHTML = '<i class="dm"></i><i class="dm"></i><i class="dm"></i><i class="dm"></i><i class="hole"></i><div class="tb" role="dialog" aria-label="튜토리얼"><p class="tn"></p><h3></h3><p class="tx"></p><div class="row sp"><button class="sk_">건너뛰기</button><button class="main nx"></button></div></div>';
    document.body.append(d); d.querySelector('.sk_').onclick = () => this.skip(); d.querySelector('.nx').onclick = () => this.next(); this.tm = setInterval(() => this.tick(), 90); this.show();
  },
  el(s) { const e = typeof s.at == 'function' ? s.at() : $(s.at); return e && e.isConnected && e.getClientRects().length ? e : null; },
  show() {
    const s = this.l[this.i]; if (!s) return this.done(); const e = this.el(s); if (!e) { this.i++; return this.show(); }
    const r = e.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 20) e.scrollIntoView({ block: r.height > innerHeight * .6 ? 'start' : 'center' }); if (r.height > innerHeight * .6) scrollBy(0, -60);
    const q = x => this.d.querySelector(x); q('.tn').textContent = `튜토리얼 ${this.i + 1}/${this.l.length}`; q('h3').textContent = s.t; q('.tx').textContent = s.x; q('.nx').textContent = this.i == this.l.length - 1 ? '알겠습니다' : '다음'; q('.nx').hidden = !!s.do; q('.hole').classList.toggle('free', !!s.do); if (s.on) s.on();
    /* 낮은 화면에서 설명이 가리킨 곳을 덮지 않게, 설명이 들어갈 자리가 날 때까지 화면을 민다 */
    const c = q('.tb'), full = () => { const b = e.getBoundingClientRect(), h = c.offsetHeight + 26, w = c.offsetWidth + 26; return innerHeight - b.bottom < h && b.top < h && innerWidth - b.right < w && b.left < w; }, y0 = scrollY; if (full()) { scrollBy(0, e.getBoundingClientRect().top - 60); if (full()) scrollBy(0, e.getBoundingClientRect().bottom - innerHeight + 14); if (full()) scrollTo(0, y0); }
    this.tick(); if (!s.do) q('.nx').focus({ preventScroll: true });
  },
  tick() {
    if (!this.l) return; if (token != this.tk) return this.close(); const hide = !$('#modal').hidden || playing; this.d.hidden = hide; if (hide) return; const s = this.l[this.i]; if (s.do && s.do()) return this.next();
    const e = this.el(s); if (!e) return; const b = e.getBoundingClientRect(), g = 6, W = innerWidth, H = innerHeight, x = Math.max(2, b.left - g), y = Math.max(2, b.top - g), r = Math.min(W - 2, b.right + g), t = Math.min(H - 2, b.bottom + g), k = [x, y, r, t].map(Math.round).join(); if (k == this.lk && this.li == this.i) return; this.lk = k; this.li = this.i;
    const set = (n, l, u, w, h) => Object.assign(n.style, { left: l + 'px', top: u + 'px', width: Math.max(0, w) + 'px', height: Math.max(0, h) + 'px' }), m = this.d.children; set(m[0], 0, 0, W, y); set(m[1], 0, t, W, H - t); set(m[2], 0, y, x, t - y); set(m[3], r, y, W - r, t - y); set(m[4], x, y, r - x, t - y);
    const c = m[5], bw = c.offsetWidth, bh = c.offsetHeight, mid = clamp((x + r) / 2 - bw / 2, 8, W - bw - 8), my = clamp((y + t) / 2 - bh / 2, 8, H - bh - 8); let p = H - t > bh + 16 ? [mid, t + 10] : y > bh + 16 ? [mid, y - bh - 10] : W - r > bw + 16 ? [r + 10, my] : x > bw + 16 ? [x - bw - 10, my] : [[8, H - bh - 8], [W - bw - 8, H - bh - 8], [8, 8], [W - bw - 8, 8], [mid, H - bh - 8]].map(q => [Math.max(0, Math.min(q[0] + bw, r) - Math.max(q[0], x)) * Math.max(0, Math.min(q[1] + bh, t) - Math.max(q[1], y)), q]).sort((a, b) => a[0] - b[0])[0][1]; c.style.left = p[0] + 'px'; c.style.top = p[1] + 'px';
  },
  next() { this.i++; this.show(); },
  mark() { M.tt = M.tt || {}; M.tt[this.k] = 1; saveMeta(); },
  done() { const o = this.o; this.mark(); this.close(); if (o.end) o.end(); },
  /* 건너뛰면 이어지는 안내도 시작하지 않는다. 처음 한 번만 어디서 다시 읽는지 알려 준다 */
  skip() { this.sk = 1; this.done(); this.sk = 0; if (!M.tt.skn) { M.tt.skn = 1; saveMeta(); toast('건너뛴 안내는 설정의 ‘안내 모아 보기’에서 언제든 읽을 수 있습니다'); } },
  close() { clearInterval(this.tm); if (this.d) this.d.remove(); this.d = this.l = null; this.lk = ''; }
};
const TUT = {
  make: () => [
    { at: '.tabs', t: '네 칸을 차례로 정합니다', x: '이름, 소속, 기술, 확인 순서입니다. 성별은 여기서만 고를 수 있습니다. 처음이라면 이름과 성별만 정하고 바로 확인으로 가도 됩니다. 기본 구성으로도 충분히 싸울 수 있습니다.' },
    { at: () => $('.nav .bk'), t: '뒤로 가기', x: '어느 화면에서든 왼쪽 위의 이 단추로 돌아갑니다. 기기의 뒤로 가기나 Esc를 눌러도 됩니다. 진행은 저장됩니다.' }],
  /* 기술을 만드는 칸: 새 게임, 기술 고치기, 인격 만들기 가운데 처음 열린 곳에서 한 번 */
  forge: () => [
    { at: '.forge .row.sp', t: '점수 안에서 기술을 만듭니다', x: '오른쪽 숫자는 쓴 점수와 쓸 수 있는 점수입니다. 위력을 올리거나 효과를 붙일 때마다 점수가 듭니다. 점수를 넘기면 붉게 변하고, 다시 줄이기 전에는 저장할 수 없습니다.' },
    { at: () => { const b = $('[data-a=pre]'); return b && b.parentElement; }, t: '어렵다면 하나만 누르세요', x: '빠른 조립은 세 기술을 한꺼번에 점수에 맞춰 만들어 줍니다. 죄악은 지금 고른 그대로 남습니다. 먼저 하나를 누르고 마음에 들지 않는 곳만 고치면 됩니다.' },
    { at: '.forge .sw', t: '기술의 죄악을 정합니다', x: '강적마다 잘 듣는 죄악이 다르니 세 기술에 서로 다른 죄악을 넣어 두면 안전합니다. 기술을 쓰면 그 죄악이 하나씩 쌓이고, 쌓인 죄악으로 E.G.O를 씁니다.' },
    { at: () => $(innerHeight < 500 ? '.forge .step' : '.forge .two > div'), t: '위력은 세 숫자로 정해집니다', x: '기본 위력에, 코인이 앞면이 나올 때마다 코인 위력이 더해집니다. 옆의 막대그래프는 어떤 위력이 얼마나 자주 나오는지 보여 줍니다. 코인이 많으면 합에서 한 번 져도 버틸 수 있습니다. 정신력이 낮으면 앞면이 잘 나오지 않으니, 그럴 때는 기본 위력이 높은 기술이 안전합니다.' },
    { at: () => { const e = $('.forge [data-e]'); return e && e.parentElement; }, t: '효과를 두 개까지 붙입니다', x: '괄호 안의 숫자가 그 효과에 드는 점수입니다. 코인 수를 바꾸면 이 점수도 달라질 수 있습니다. 효과를 고르면 바로 아래에 전투에서 무슨 일이 일어나는지 나옵니다.' }],
  /* 기술 고치기에서만 */
  refg: () => [
    { at: '.forge .row.sp', t: '레벨이 오르면 점수가 늘어납니다', x: '늘어난 점수는 저절로 쓰이지 않습니다. 쓴 점수가 쓸 수 있는 점수보다 적으면 그만큼 기술을 더 강하게 만들 수 있습니다.' },
    { at: () => $(innerHeight < 500 ? '.forge .step' : '.forge .two > div'), t: '마음껏 바꿔 봐도 됩니다', x: '숫자나 효과를 바꾸면 기술 아래쪽에 고치기 전과 고친 뒤가 나란히 나옵니다. ‘고치기 전으로 되돌린다’를 누르면 원래대로 돌아갑니다. 이 화면을 나가기 전까지만 되돌릴 수 있습니다.' },
    { at: () => $('.nav .bk'), t: '저장 단추는 따로 없습니다', x: '다 고친 다음 이 단추로 나가면 지금 모습 그대로 저장됩니다. 점수를 넘긴 기술이 있으면 나갈 수 없습니다.' }],
  /* 인격 만들기 */
  pjed: () => [
    { at: () => $(innerHeight < 500 ? '.make .cards button b' : '.make .cards button'), t: '어디에 들어간 나인지 고릅니다', x: '소속마다 타고난 효과가 다릅니다. ‘그 사람의 자리’는 내가 이기거나 설득한 사람과 같은 직책입니다. 효과가 강한 대신 입을 때 정신력이 더 깎이고, 세 번째 기술은 고칠 수 없습니다. 흐리게 보이는 소속은 아래 적힌 일 가운데 하나를 하면 열립니다.' },
    { at: () => { const b = $('[data-a=wt]'); return b && b.parentElement; }, t: '지금의 나와 다르게 만들어 보세요', x: '공격 유형을 다르게 만들어 두면, 강적에게 잘 듣는 쪽으로 골라 입을 수 있습니다. 아래에서 수비 방식과 약한 죄악도 정합니다. 약한 죄악으로 공격받으면 피해가 1.5배가 됩니다.' },
    { at: '[data-a=ok]', t: '다 만들었다면 여기를 누르세요', x: '이 단추를 눌러야 인격이 남습니다. 남긴 인격은 저절로 입혀지지 않으니, ‘나’ 화면의 인격 칸에서 갈아입으세요. 나중에 다시 고칠 수도 있습니다.' }],
  scene: () => [
    { at: '#box', t: '이야기를 넘기는 법', x: '화면 아무 곳이나 누르면 다음 대사가 나옵니다. 글자가 나오는 도중에 누르면 한꺼번에 보입니다.' },
    { at: '.hud', t: '놓친 대사는 다시', x: '지난 대사를 다시 읽거나, 선택지가 나올 때까지 건너뛸 수 있습니다.' }],
  pick: () => [{ at: '#chs', t: '선택은 뒤까지 남습니다', x: '색 딱지가 붙은 선택지는 특별한 근거로 하는 말입니다. 앞일을 아는 척하면 잘 통하지만 의심이 오를 수 있습니다. 무엇을 골랐는지에 따라 뒤의 사건과 살아남는 사람이 달라집니다.' }],
  card: () => [
    { at: '#cb', if: () => $('#cb') && !$('#cb').hidden, t: '아는 것을 직접 꺼낼 수 있습니다', x: '선택지를 기다리지 않아도 됩니다. 대사가 나오는 중이든 고르는 중이든 이 단추로 단서를 꺼내 곁에 있는 사람에게 보여 줄 수 있습니다. 단추에 점이 붙어 있으면 지금 이 자리에 그 단서를 알아볼 사람이 있다는 뜻입니다.' },
    { at: '#cb', if: () => $('#cb') && !$('#cb').hidden, t: '누구에게 보여 줄지는 설명에 적혀 있습니다', x: '단서마다 어떤 사람이 알아볼지 한 줄로 적혀 있습니다. 읽고 짐작해서 고르면 됩니다. 기억은 엉뚱한 사람에게 말하면 의심을 사지만, 현장에서 찾은 증거는 괜찮습니다. 두 번 빗나가면 알아볼 사람에게 표시가 붙습니다.' }],
  look: () => [
    { at: '#lkv', t: '여기서는 직접 돌아다닙니다', x: '바닥을 누르면 걸어가고, 물건이나 사람을 누르면 다가갑니다. 화면을 옆으로 밀면 안 보이는 곳까지 볼 수 있습니다. 어디부터 볼지 정해진 순서는 없습니다.' },
    { at: '#tm', t: '시간은 넉넉하지 않습니다', x: '다가가서 보는 데에는 시간이 들지 않습니다. 뒤지거나, 말을 걸거나, 단서를 꺼낼 때마다 한 칸을 씁니다. 전부 할 시간은 없으니 무엇을 할지 골라야 합니다. 시간을 남기고 떠나면 싸울 준비를 해서 다음 강적이 약해지고, 시간을 넘기면 모두가 다치고 강적이 강해집니다.' },
    { at: '.lf', t: '찾은 것은 단서가 됩니다', x: '단서는 한 칸을 써서 여기 있는 사람에게 바로 보여 줘도 되고, 물건에 써 봐도 됩니다. 나중 대화까지 들고 가면 시간은 들지 않지만, 그때는 그 사람이 없을 수도 있습니다. 이름 옆에 점이 붙은 사람이나 물건은 지금 가진 단서와 관계가 있습니다. 언제든 그만두고 떠날 수 있습니다.' }],
  map: () => [{ at: '.fork', t: '다음에 할 일', x: '하나를 고르면 바로 시작됩니다. 강적은 직접 싸우는 전투이고, 약한 적은 방법만 고르면 바로 끝납니다.' }],
  sortie: () => [
    { at: '.crew', if: () => $('.crew'), t: '함께 갈 사람을 고릅니다', x: '얼굴을 누르면 넣고 뺍니다. 형광펜을 칠한 사람이 데려가는 사람입니다. 자리마다 들어갈 수 있는 수가 다릅니다.' },
    { at: '[data-a=ok]', t: '준비가 되면 들어갑니다', x: '단테와 14번은 언제나 함께 갑니다.' }],
  hub: () => [
    { at: '.jh', t: '아흔째 날까지 갑니다', x: '여기는 버스입니다. 날이 지나면 우리가 가지 않은 사건은 우리 없이 끝나고, 그 결과도 뒤에 남습니다.' },
    { at: '.city', if: () => $('.city'), t: '검게 칠한 곳에서 사건이 벌어집니다', x: '아래 숫자는 남은 날입니다. 붉은 테두리는 본사가 가라고 한 곳입니다. 누르면 자세한 내용이 나옵니다.' },
    { at: '[data-a=goto]', if: () => $('[data-a=goto]'), t: '갈 곳을 정했다면', x: '이 단추로 회의를 엽니다. 본사 지시와 다른 곳을 고르면 신용으로 설득해야 합니다.' },
    { at: '.tb2 [data-v=do]', t: '출발하기 전에 할 일', x: '할 일 칸입니다. 하루에 쓸 수 있는 시간이 정해져 있습니다. 의심은 내가 빙의자라는 것을 들킬 위험입니다. 의심, 침식, 단테의 고통이 100이 되면 여정이 끝나니 높아진 것부터 낮추세요.' },
    { at: '.tb2 [data-v=mate]', t: '말을 걸면 신뢰가 쌓입니다', x: '동료 칸입니다. 신뢰가 높을수록 전투에서 내 부탁을 잘 들어줍니다. 단테가 나를 믿을수록 명령을 바꾸자는 말도 잘 통합니다.' },
    { at: '.tb2 [data-v=me]', t: '나를 강하게', x: '적을 쓰러뜨리고 얻은 파편을 몸에 넣고, 기술을 고치는 곳입니다. 숫자가 붙으면 새로 볼 것이 있다는 뜻입니다.' }],
  /* 우리 없이 끝난 사건이 처음 생겨, 늦게 찾아갈 수 있을 때 */
  late: () => [
    { at: () => $('.arc.lt_') || $('[data-l2]') || $('.city'), t: '놓친 일도 늦게 찾아갈 수 있습니다', x: '우리 없이 끝난 사건에도 남은 사람들이 있습니다. 며칠 안에 찾아가면 싸움 없이 이야기 하나를 겪고, 떠난 사람을 데려오거나 다음 강적에게 쓸 준비를 얻을 수 있습니다. 죽은 사람과 황금가지는 돌아오지 않습니다.' },
    { at: '.city', if: () => $('.pin.lt_'), t: '지도에는 점선으로 표시됩니다', x: '늦은 이야기만 남은 곳은 테두리가 점선입니다. 가는 데 걸리는 날은 똑같이 지나가니, 아직 벌어지고 있는 사건의 남은 날과 견주어 보고 정하세요.' }],
  shard: hub => { const n = (G.on || []).length; return [
    { at: '[data-p=sh] section:last-of-type .sh', t: '파편을 얻었습니다', x: '파편은 다른 세계에서 다른 삶을 산 나의 조각입니다. 보관함에 두기만 해서는 아무 힘도 없습니다. 몸에 넣어야 효과와 기술을 함께 얻습니다.' },
    { at: '[data-p=sh] .gauge', t: '넣을수록 침식이 오릅니다', x: '35가 되면 파편의 목소리로 대답할 수 있고, 60이 되면 원작을 아는 선택지가 잠깁니다. 100이 되면 여정이 끝납니다. 버스에서 시간을 들여 낮출 수 있습니다.' },
    { at: '[data-a=put]', t: '직접 넣어 보세요', x: '이 단추를 누르면 무엇이 어떻게 바뀌는지 먼저 보여 줍니다. 읽어 보고 몸에 넣으면 됩니다. 아직 넣고 싶지 않다면 건너뛰어도 됩니다.', do: () => G.on.length > n },
    { at: () => [...document.querySelectorAll('[data-p=sh] section:first-of-type .sh')].pop(), if: () => 1, t: '이제 당신의 힘입니다', x: '효과는 전투에서 저절로 작용하고, 기술은 전투에서 고를 수 있게 나옵니다. 떼어 내면 파편은 부서지니 신중하게 떼어 내세요.' },
    { at: '.tb2 [data-v=sk]', t: '바뀐 기술 보기', x: '기술 칸에서 지금 쓰는 기술을 모두 볼 수 있습니다. 파편 때문에 쉬고 있는 내 기술이 무엇인지도 나옵니다.' },
    { at: () => $('.nav .bk'), t: hub ? '버스로 돌아가기' : '이야기로 돌아가기', x: '다 보았으면 이 단추로 돌아갑니다. 다음에 파편을 얻으면 버스의 ‘나’ 칸이나 전투가 끝난 화면에서 넣을 수 있습니다.' }]; },
  bt: () => { const mt = B ? ally_().length : 1; return [
    { at: () => { const u = me_(), e = el(u); return e && e.querySelector('.bd'); }, t: '이 사람이 당신입니다', x: mt ? '당신이 직접 움직이는 건 14번 한 명뿐입니다. 나머지 수감자는 단테의 명령을 따릅니다.' : '이번 싸움은 혼자 합니다. 당신은 14번을 움직입니다.' },
    { at: () => { const e = el(B.dt); return e && e.querySelector('.bd'); }, t: '단테를 지켜야 합니다', x: '수감자는 쓰러져도 단테가 되살립니다. 하지만 단테가 쓰러지면 이야기가 처음으로 돌아갑니다.' },
    { at: () => $('#sl .slot'), t: '적이 이번 턴에 할 공격', x: '아래 숫자는 공격의 위력, 옆의 노란 숫자는 속도입니다. 화살표가 그 공격이 노리는 사람을 가리킵니다. 붉게 빛나면 나를, 주황색으로 빛나면 단테를 노리는 공격입니다.' },
    { at: '.tl', if: () => $('.tile:not(:disabled)'), t: '1. 내 기술을 고르세요', x: '둘 중 하나를 누르세요. 서로의 공격이 부딪치는 것을 합이라고 합니다. 코인을 던져 위력을 겨루므로, 위력이 높고 코인이 많을수록 유리합니다. 동료가 추천도 해 주지만 틀릴 때도 있습니다.', do: () => B && me_() && !!B.act[me_().uid] },
    { at: '#info', if: () => canAct(me_()), t: '2. 누구를 공격할지 확인합니다', x: '알맞은 상대는 저절로 골라집니다. 바꾸고 싶으면 적 머리 위의 문양을 누르세요. 합에서 이기면 그 공격을 막고 내 기술로 때립니다.' },
    { at: () => { const m = $('#mates'); if (m && m.offsetHeight) return m; const u = ally_().find(alive), e = u && el(u); return e && e.querySelector('.bd'); }, if: () => mt, t: '수감자는 단테의 명령대로 움직입니다', x: '동료 머리 위의 문양이 이번 턴에 하려는 행동입니다. 마음에 들지 않으면 다른 행동을 부탁할 수 있습니다. 부탁하는 방법은 이 안내가 끝나면 이어서 해 봅니다.' },
    { at: '#gim', if: () => B.g, t: '이 강적만의 규칙', x: '이번 턴에 무엇을 하면 좋은지가 여기 적힙니다. 오른쪽에 ‘지킴’이 뜨면 규칙대로 한 것이고, 그 턴에는 받는 피해가 줄어듭니다. 누르면 규칙 전체를 읽을 수 있습니다.' },
    { at: '.bar .bk', t: '물러날 수도 있습니다', x: '전투를 저장하고 나가거나, 이 사건을 포기하고 후퇴할 수 있습니다.' },
    { at: '#exec', t: '3. 준비가 되면 누르세요', x: '이 단추를 누르면 모두가 한꺼번에 움직입니다. 도움말에서 이 안내를 다시 볼 수 있습니다.' }]; },
  /* 동료에게 부탁하기: 첫 싸움을 혼자 했어도, 동료와 처음 함께 싸우는 날 따로 나온다 */
  ask: read => { const u = B && ally_().find(x => !x.dead); if (!u && !read) return []; if (!read) Tut.asked = 0;
    const at = () => { const m = $(`#mates [data-v="${u.uid}"]`); return m && m.offsetHeight ? m : (e => e && e.querySelector('.bd'))(el(u)); }, n = u ? esc(u.n) : '함께 싸우는 사람'; return [
    { at, t: '수감자를 눌러 보세요', x: `수감자에게 다른 행동을 부탁하려면 그 사람을 누르면 됩니다. 지금 ${C.josa(n, '을', '를')} 눌러 보세요. 부탁할 수 있는 행동이 모두 나옵니다. 부탁하지 않고 창을 닫아도 됩니다.`, do: () => Tut.asked },
    { at, t: '부탁할 수 있는 횟수', x: '단테를 지켜 달라거나, 수비해 달라거나, 특정한 적을 공격해 달라고 말할 수 있습니다. 부탁은 한 턴에 두 번, 신용이 60 이상이면 세 번까지 됩니다. 거절당해도 한 번을 쓴 것으로 칩니다. 거절당하면 그 자리에서 이유와 바꿀 방법을 알려 줍니다.' },
    { at, t: '거절당하면 단테에게 말하세요', x: '단테의 명령과 어긋나는 부탁은 수감자가 듣지 않습니다. 그럴 때는 같은 창의 아래쪽 ‘단테의 명령과 어긋나는 일’에서 고르세요. 단테에게 명령을 바꾸자고 말할 수 있습니다. 단테가 나를 믿고 신용이 높을수록 잘 들어줍니다.' }]; },
  /* 출전 준비: 강적과 싸우러 갈 때 처음 한 번 */
  boss: () => [
    { at: '.tips', if: () => $('.tips'), t: '공략 단서를 먼저 읽어 보세요', x: '이 강적을 상대하는 방법입니다. 아직 모르는 단서에는 어디서 알 수 있는지 적혀 있습니다. 한 번 들은 단서는 이번에 져도 남습니다.' },
    { at: '.infs', if: () => $('.infs'), t: '데려갈 사람의 기술 보기', x: '이름을 누르면 그 사람의 기술을 볼 수 있습니다. 다른 인격을 얻었다면 그 창에서 갈아입힐 수도 있습니다.' },
    { at: '.lend', if: () => $('.lend'), t: '책을 한 권 지닐 수 있습니다', x: '도서관에서 얻은 책은 지니고 있으면 전투에서 도움이 됩니다. 상대에 맞는 책으로 바꿔 보세요.' },
    { at: '.sbar [data-a=id]', t: '내 준비도 여기서 합니다', x: '파편을 넣거나 다른 인격으로 바꿀 수 있습니다. 싸움이 시작되면 바꿀 수 없으니 들어가기 전에 확인하세요.' }],
  /* 버스의 나머지 칸: 그 칸을 처음 열 때 */
  h_do: () => [
    { at: '[data-a=rep]', t: '위험한 수치를 낮춥니다', x: '의심, 침식, 단테의 고통 가운데 하나라도 100이 되면 여정이 끝납니다. 누를 때마다 오늘 시간을 1칸 쓰고, 오른쪽 숫자만큼 낮아집니다.' },
    { at: '[data-a=dun]', t: '더 강해지고 싶을 때', x: '거울 던전에서는 싸워서 파편과 경험을 얻습니다. 싸우지 않고 경험만 얻고 싶다면 옆의 훈련을 고르세요.' },
    { at: '[data-a=zone]', if: () => $('[data-a=zone]'), t: '거울 너머에서 버티는 법을 익힙니다', x: '뒤로 갈수록 강한 적은 거울의 기운을 끌어 써서 더 강해집니다. 격리 구역과 도서관에서 익힌 만큼 그 기운을 버틸 수 있습니다.' },
    { at: '[data-a=slp]', if: () => $('[data-a=slp]'), t: '하루를 보내면 회복합니다', x: '체력을 회복하고 내일 쓸 시간을 새로 얻습니다. 대신 하루가 지나므로, 다른 곳에서 벌어지는 사건의 남은 날도 하루씩 줄어듭니다.' }],
  h_mate: () => [
    { at: '[data-a=idn]', t: '수감자에게 다른 인격을 입힙니다', x: '다른 세계에서 살아온 그 사람의 모습입니다. 입히면 기술이 달라집니다. 대신 갈아입을 때마다 단테의 고통이 오르고, 본래 모습으로 돌아올 때는 오르지 않습니다.' },
    { at: '[data-a=tale]', t: '수감자마다 이야기가 있습니다', x: '두 번 이야기를 나누고 신뢰를 쌓으면 그 사람의 이야기가 열립니다. 끝까지 함께하면 전투에서 내 의견을 훨씬 잘 들어줍니다.' },
    { at: '[data-p=mate] .crew', t: '얼굴을 누르면 말을 겁니다', x: '오늘 시간을 1칸 쓰고 신뢰가 오릅니다. 신뢰가 높으면 그 사람이 더 큰 피해를 주고, 회의에서 내 편을 들고, 전투에서 내 부탁을 잘 들어줍니다.' }],
  /* '나' 화면: 파편을 넣을 수 있을 때는 파편 안내가 먼저 나오고, 이 안내는 그다음에 열 때 나온다 */
  me: hub => [
    { at: '.doll', t: '지금의 나', x: '싸워서 경험을 채우면 레벨이 오릅니다. 레벨이 오르면 체력이 늘고, 기술을 고칠 점수도 늘어납니다. 모습은 지금 입고 있는 인격에 따라 바뀝니다.' },
    { at: '.make .tb2', t: '강해지는 길은 세 가지입니다', x: '파편은 몸에 넣어 효과와 기술을 얻는 것입니다. 인격은 다른 소속에서 살아온 나로 통째로 바뀌는 것입니다. 기술 칸에서는 지금 쓰는 기술을 모두 볼 수 있습니다. 칸마다 처음 열 때 자세히 알려 드립니다.' },
    { at: '[data-p=sh] .gauge', if: () => !Tut.seen('shard'), t: '침식은 파편을 넣은 대가입니다', x: '파편을 많이 넣을수록 이 수치가 오르고, 100이 되면 여정이 끝납니다. 자리가 남아 있어도 이 수치를 보면서 넣으세요. 버스의 할 일 칸에서 시간을 들여 낮출 수 있습니다.' }],
  me_pj: hub => [
    { at: '[data-a=pn]', if: () => hub, t: '다른 소속의 나를 만듭니다', x: '어떤 단체의 사람을 만나거나 그 단체와 싸우면, 거기에 들어간 나를 만들 수 있게 됩니다. 만들 수 있는 소속이 생기면 이 단추를 누를 수 있습니다.' },
    { at: '[data-p=pj] .pjs', t: '여기서 갈아입습니다', x: '인격을 바꾸면 기술과 공격 유형, 약점이 모두 바뀝니다. 강적의 약점에 맞춰 골라 보세요. 바꿀 때마다 정신력이 깎이지만, 본래의 나로 돌아올 때는 깎이지 않습니다.' },
    { at: '[data-a=st]', t: '이름 있는 자리에 앉은 나', x: '싸워 이기거나 말로 설득한 사람과 같은 직책에 앉은 내가 비치기도 합니다. 여기서 지금까지 비친 자리를 모두 볼 수 있고, 아직 비치지 않은 자리는 얻는 방법이 한 줄로 적혀 있습니다.' }],
  me_sk: hub => [
    { at: '[data-p=sk] .kt', t: '전투에서 나오는 기술입니다', x: '1번 기술이 가장 자주 나오고, 3번 기술은 드물게 나옵니다. ‘위력 4 + 코인 2개 × 3’이라면, 코인 두 개를 던져 앞면이 나올 때마다 위력이 3씩 오른다는 뜻입니다. 정신력이 높을수록 앞면이 잘 나옵니다.' },
    { at: '[data-p=sk] [data-a=re]', if: () => hub && !E.proj(G), t: '레벨이 오르면 여기부터 보세요', x: '내가 만든 기술은 레벨이 올라도 저절로 강해지지 않습니다. 이 단추를 눌러 늘어난 점수를 직접 써야 합니다. 파편의 기술은 저절로 강해집니다.' },
    { at: () => { const l = document.querySelectorAll('[data-p=sk] .sk'); return l[l.length - 2]; }, t: 'E.G.O와 수비', x: 'E.G.O는 전투에서 죄악 자원을 모아야 쓸 수 있는 강한 기술입니다. 이름 옆에 필요한 죄악과 개수가 적혀 있으니, 그 죄악을 쓰는 기술을 함께 갖추면 더 빨리 쓸 수 있습니다. 바로 아래의 수비는 언제든 쓸 수 있습니다.' }],
  h_rec: () => [
    { at: '[data-p=rec] .do3', t: '알아낸 것이 모이는 곳', x: '가방에는 찾은 단서가, 소식에는 우리가 가지 않은 곳에서 일어난 일이 있습니다. 강적 수첩, 파편 도감, 관찰 기록, 책장은 처음부터 다시 시작해도 남습니다.' }]
};
/* 전투 중 안내: 그 기능이 처음 쓸모 있어진 턴에 하나씩만 보여 준다. 위에 있을수록 먼저다
   [열쇠, 지금 보여 줄 때인가, 가리킬 곳, 제목, 설명] */
const TIPB = [
  ['b_dan', () => { const m = Object.values(E.pairs(B)); return B.slots.some(s => s.t === B.dt && !s.u.dead && !m.includes(s)); }, () => { const m = Object.values(E.pairs(B)), s = B.slots.find(s => s.t === B.dt && !s.u.dead && !m.includes(s)); return s && $('#s' + s.id); }, '단테를 노리는 공격입니다', '주황색으로 빛나는 공격은 단테를 노립니다. 기술을 고른 뒤 이 문양을 누르면 내가 대신 맞섭니다. 단테를 노리는 공격은 내 속도가 느려도 막을 수 있습니다. 수비를 골라도 단테 앞을 막아 줍니다.'],
  ['b_rev', () => ally_().some(u => u.dead && u.wait > 0), () => { const u = ally_().find(u => u.dead && u.wait > 0), m = u && $(`#mates [data-v="${u.uid}"]`); return m && m.offsetHeight ? m : (e => e && e.querySelector('.bd'))(el(B.dt)); }, '쓰러진 사람은 단테가 되살립니다', '한 번에 한 사람씩, 몇 턴에 걸쳐 되살립니다. 되살아나는 순간 단테의 체력이 깎입니다. 누구를 먼저 살릴지는 부탁할 수 있습니다. 쓰러진 사람이나 단테를 누르세요.'],
  ['b_say', () => B.pcNow, '[data-a=pick][data-v=say]', '지금은 설득이 통합니다', '싸움을 말로 끝낼 수도 있습니다. ‘지금 통한다’가 뜬 턴에 이 단추를 고르세요. 그 턴에는 공격하지 않고 말을 겁니다. 정해진 횟수만큼 성공하면 상대를 죽이지 않고 끝나고, 뒷이야기도 달라집니다.'],
  ['b_ego', () => E.canEgo(B, me_()), '[data-a=pick][data-v=ego]', 'E.G.O를 쓸 수 있습니다', '모아 둔 죄악 자원으로 쓰는 강한 기술입니다. 기술을 쓸 때마다 그 기술의 죄악이 하나씩 모입니다. 쓰면 자원과 정신력이 줄어드니, 꼭 이겨야 하는 합이나 큰 피해를 줄 수 있는 턴에 쓰세요.'],
  ['b_stg', () => B.en.some(u => alive(u) && u.stag), () => { const u = B.en.find(u => alive(u) && u.stag), e = u && el(u); return e && e.querySelector('.bd'); }, '적이 흐트러졌습니다', '흐트러진 적은 한동안 움직이지 못하고 피해를 두 배로 받습니다. 이럴 때 강한 기술을 몰아 쓰세요. 우리도 체력이 막대의 흰 선 아래로 내려가면 똑같이 흐트러집니다.'],
  ['b_tel', () => !!$('[data-a=tell]:not([disabled])'), '[data-a=tell]', '동료에게 규칙을 알려 줄 수 있습니다', '강적의 규칙은 지금 나만 알고 있습니다. 이 단추를 누르면 단테와 동료들도 알게 되어, 단테가 규칙에 맞춰 명령합니다. 이번 턴의 부탁을 1번 씁니다.'],
  ['b_def', () => me_().hp < me_().max * .5, '[data-a=pick][data-v=def]', '위험하면 수비하세요', '이번 턴에 공격하지 않고 몸을 지킵니다. 수비를 고르면 첫 번째 기술이 사라지고 새 기술이 들어오므로, 마음에 들지 않는 기술을 바꾸고 싶을 때도 씁니다.'],
  ['b_rep', () => !!B.rep, '[data-a=rep]', '방금 무슨 일이 있었는지 다시 보기', '한 턴이 빨리 지나가서 놓쳤다면 이 단추를 누르세요. 지난 턴에 누가 누구를 공격했는지, 합에서 누가 이겼는지, 피해가 얼마였는지 순서대로 나옵니다. 왜 졌는지 알면 이번 턴에 무엇을 바꿀지 정하기 쉽습니다.'],
  ['b_rso', () => !!resoTip(), () => $(`[data-a=pick][data-v=s${resoTip().i}]`), '같은 죄악을 쓰면 함께 강해집니다', () => { const { k, l } = resoTip(), s = SIN[k.sin][0]; return `${l.map(u => u.n).join(', ')}도 이번 턴에 ${s} 기술을 쓰려고 합니다. 한 턴에 둘 이상이 같은 죄악의 기술을 쓰는 것을 공명이라고 합니다. 이 기술을 고르면 ${s} 기술을 쓰는 사람 모두의 피해가 ${l.length * 10}% 늘어납니다. 행동 순서대로 셋이 이어서 쓰면 합 위력도 오릅니다.`; }, '한 턴에 둘 이상이 같은 죄악의 기술을 쓰는 것을 공명이라고 합니다. 함께 쓰는 사람이 많을수록 그 기술들의 피해가 늘어납니다. 행동 순서대로 셋이 이어서 쓰면 합 위력도 오릅니다. 동료의 머리 위 문양에서 테두리 색을 보면 어떤 죄악을 쓰려는지 알 수 있습니다.'],
  ['b_res', () => Object.values(B.res).some(n => n > 0), '#res', '모아 둔 죄악 자원', () => { const e = me_().ego; return `우리 가운데 누구든 기술을 쓰면 그 기술의 죄악이 하나씩 여기에 쌓입니다. 내 E.G.O인 ${C.josa(e.n, '을', '를')} 쓰려면 ${Object.entries(e.cost).map(([a, n]) => `${SIN[a][0]} ${n}개`).join(', ')}가 필요합니다. 밑줄이 그어진 것이 그 죄악입니다. 동료와 함께 쓰는 자원이라 동료가 E.G.O를 쓰면 줄어듭니다. 여기를 누르면 얼마나 모였는지 자세히 나옵니다.`; }, '우리 가운데 누구든 기술을 쓰면 그 기술의 죄악이 하나씩 쌓입니다. E.G.O를 쓰려면 정해진 죄악이 정해진 만큼 필요합니다. 내 E.G.O에 필요한 죄악에는 밑줄이 그어져 있습니다. 동료와 함께 쓰는 자원이라 동료가 E.G.O를 쓰면 줄어듭니다.']
];
/* 내 손에 든 기술 가운데 동료가 이번 턴에 쓸 죄악과 같은 것. 여럿이면 함께 쓰는 사람이 많은 쪽 */
const resoTip = () => { const m = me_(); if (m.lock) return null; return m.hand.slice(0, 2).map((h, i) => ({ i, k: m.sk[h], l: ally_().filter(u => canAct(u) && B.act[u.uid] && !E.idle(B.act[u.uid]) && E.skOf(u, B.act[u.uid].kind).sin == m.sk[h].sin) })).filter(x => x.l.length).sort((a, b) => b.l.length - a.l.length)[0] || null; };
/* 새 턴이 시작될 때 부른다. 한 턴에 하나만 */
function nextTip() {
  if (!B || B.over || playing || Tut.l || !$('#modal').hidden || !canAct(me_())) return;
  if (!Tut.seen('ask') && ally_().some(u => !u.dead)) return Tut.start('ask', TUT.ask());
  for (const [k, ok, at, t, x] of TIPB) if (!Tut.seen(k) && ok()) { const e = typeof at == 'function' ? at() : $(at); if (e && e.getClientRects().length) return Tut.start(k, [{ at, t, x: typeof x == 'function' ? x() : x }]); }
}

/* ---- 안내 모아 보기 ----
   [열쇠, 이름, 언제 나오는가, 지금 화면에서 다시 볼 수 있는가(보여야 하는 곳)] */
const GUIDE = [
  ['st', '시작', [
    ['make', '새 게임: 네 칸 고르기', '새 게임을 시작할 때', () => $('.tabs') && !$('.forge') && $('#nm')],
    ['forge', '기술을 만드는 칸', '기술이나 인격을 만드는 화면을 처음 열 때', '.forge'],
    ['refg', '기술 고치기', '버스에서 내 기술을 처음 고칠 때', () => RE && $('.forge')],
    ['pjed', '인격 만들기', '다른 소속의 나를 처음 만들 때', '#pn']]],
  ['sc', '이야기', [
    ['scene', '이야기를 넘기는 법', '첫 장면에서', '#box'],
    ['pick', '선택지', '처음으로 무언가를 고를 때', '#chs:not([hidden])'],
    ['card', '단서 꺼내기', '이야기 도중 보여 줄 단서가 처음 생겼을 때', '#cb:not([hidden])'],
    ['look', '현장 살피기', '직접 돌아다니는 화면에 처음 들어갔을 때', '#lkv'],
    ['map', '갈림길', '사건 안에서 다음에 할 일을 처음 고를 때', '.fork']]],
  ['bus', '버스', [
    ['hub', '지도와 날짜', '버스에 처음 돌아왔을 때', '.city'],
    ['late', '놓친 일을 늦게 찾아가기', '우리 없이 끝난 사건이 처음 생겼을 때', () => $('.arc.lt_') || $('.pin.lt_')],
    ['h_do', '할 일', '할 일 칸을 처음 열 때', '[data-a=dun]'],
    ['h_mate', '동료', '동료 칸을 처음 열 때', '[data-a=idn]'],
    ['h_rec', '기록', '기록 칸을 처음 열 때', '[data-p=rec] .do3']]],
  ['me', '나', [
    ['me', '‘나’ 화면 읽기', '‘나’ 화면을 처음 열 때', '[data-p=sh] .gauge'],
    ['shard', '파편 넣기', '파편을 처음 얻어서 넣을 수 있을 때', '[data-a=put]'],
    ['me_pj', '인격 갈아입기', '인격 칸을 처음 열 때', '[data-p=pj] .pjs'],
    ['me_sk', '내 기술 보기', '기술 칸을 처음 열 때', '[data-p=sk] .kt']]],
  ['bt', '전투', [
    ['sortie', '함께 갈 사람 고르기', '전투에 데려갈 사람을 처음 고를 때', () => !$('[data-p]') && $('.crew')],
    ['boss', '강적을 상대할 준비', '강적과 싸우기 직전에', '.tips'],
    ['bt', '첫 전투', '처음 싸울 때', '#exec'],
    ['ask', '수감자에게 부탁하기', '수감자와 처음 함께 싸울 때', () => $('#exec') && B && ally_().some(u => !u.dead) && $('#exec')],
    ...[['b_dan', '단테를 노리는 공격이 처음 올 때'], ['b_rev', '동료가 처음 쓰러졌을 때'], ['b_say', '설득이 통하는 턴이 처음 왔을 때'], ['b_ego', 'E.G.O를 처음 쓸 수 있을 때'], ['b_stg', '적이 처음 흐트러졌을 때'], ['b_tel', '강적의 규칙을 동료에게 처음 알려 줄 수 있을 때'], ['b_def', '내 체력이 처음 절반 아래로 내려갔을 때'], ['b_rep', '첫 턴이 끝난 뒤'], ['b_rso', '동료와 같은 죄악의 기술이 처음 손에 들어왔을 때'], ['b_res', '죄악 자원이 처음 쌓였을 때']].map(([k, w]) => [k, TIPB.find(t => t[0] == k)[3], w, 0])]]
];
const guideAt = a => { const e = typeof a == 'function' ? a() : a && $(a); return e && e.getClientRects().length ? e : null; };
/* 지금 이 화면에서 그 안내를 다시 띄울 수 있는가 */
const guideCan = ([k, , , at]) => {
  if (playing) return 0; const t = TIPB.find(x => x[0] == k);
  if (t) return !onTitle && B && !B.over && $('#exec') && canAct(me_()) && t[1]() && guideAt(t[2]) ? 1 : 0;
  return guideAt(at) ? 1 : 0;
};
const guideSteps = k => { const t = TIPB.find(x => x[0] == k); return t ? [{ t: t[3], x: t[5] || t[4] }] : TUT[k](1); };
const guideNow = () => { const s = !onTitle && G.q && G.q[0] && G.q[0].s; return $('#exec') || $('.tips') ? 'bt' : $('.forge') ? 'st' : s == 'hub' ? ($('.doll') ? 'me' : 'bus') : s ? 'sc' : 'st'; };
function guideBook(g, y) {
  g = g || guideNow(); const L = GUIDE.find(x => x[0] == g)[2], seen = k => M.tt && M.tt[k];
  modal(`<h2>안내 모아 보기</h2><p class="small">처음 나올 때 넘겨 버린 안내를 다시 읽는 곳입니다. 아직 나오지 않은 안내도 미리 읽을 수 있습니다.</p><div class="sw gdt">${GUIDE.map(([k, n]) => `<button data-m="g" data-v="${k}" class="${k == g ? 'on' : ''}" aria-pressed="${k == g}">${n}</button>`).join('')}</div>
 <div class="gdl">${L.map(r => `<details class="how"><summary><span><b>${r[1]}</b><small>${r[2]}${seen(r[0]) ? '' : ' · 아직 나오지 않음'}</small></span></summary>${guideSteps(r[0]).map(s => `<p><b>${s.t}</b><br>${s.x}</p>`).join('')}${guideCan(r) ? `<button data-m="r" data-v="${r[0]}">지금 화면에서 다시 보기</button>` : ''}</details>`).join('')}</div>
 <div class="foot"><button data-m="all">처음부터 다시 나오게 하기</button><button class="main" data-m="x">닫기</button></div>`, {
    g: k => guideBook(k), r: k => { close_(); guideShow(k); },
    all: () => ask('안내를 다시 나오게 할까요?', '이미 본 안내도 그 화면에 갈 때마다 처음처럼 한 번씩 다시 나옵니다. 이야기와 저장에는 영향이 없습니다.', '다시 나오게 한다', () => { M.tt = {}; saveMeta(); if (onTitle) return toast('새로 시작하거나 이어 하면 안내가 다시 나옵니다'); const s = G.q[0] && G.q[0].s; if (s == 'battle' && B) battleTut(); else toast('이제부터 화면을 열 때마다 안내가 다시 나옵니다'); }, '그대로 둔다')
  });
}
function guideShow(k) {
  const t = TIPB.find(x => x[0] == k), hub = G.q && G.q[0] && G.q[0].s == 'hub';
  if (t) return Tut.start(k, [{ at: t[2], t: t[3], x: typeof t[4] == 'function' ? t[4]() : t[4] }], { force: 1 });
  if (k == 'ask') return askTut(true);
  Tut.start(k, TUT[k](hub), { force: 1 });
}
