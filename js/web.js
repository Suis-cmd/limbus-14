/* 공개 주소에서만 하는 일: 새 판 알림, 홈 화면에 추가, 앱 안 브라우저 안내. 파일로 열거나 다른 곳에 올린 판에서는 아무 일도 하지 않는다 */
const Web={b:(document.querySelector('meta[name=build]')||{}).content||'',ev:null,
 alone:()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true,
 ios:()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,
 app(){const u=navigator.userAgent;return/KAKAOTALK/i.test(u)?'카카오톡':/Instagram/i.test(u)?'인스타그램':/FBAN|FBAV/.test(u)?'페이스북':/NAVER\(/i.test(u)?'네이버 앱':/ Line\//i.test(u)?'라인':/; wv\)/.test(u)||/iPhone|iPad/.test(u)&&!/Safari\//.test(u)&&!this.alone()?'지금 앱':''},
 url:()=>location.origin+location.pathname,
 /* 표지의 안내: 앱 안에서 열면 저장이 따로 남거나 지워질 수 있다 */
 note(){const a=this.b&&this.app();return a?`<div class="webn"><p><b>${a} 안에서 열려 있습니다.</b> 여기서 한 저장은 사파리나 크롬으로 이어지지 않고, 앱이 지울 수도 있습니다.</p><button data-a="wo">브라우저로 열기</button></div>`:''},
 out(){const u=this.url();if(/KAKAOTALK/i.test(navigator.userAgent))return location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(u);
  if(/Android/.test(navigator.userAgent))return location.href='intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;action=android.intent.action.VIEW;end';
  this.copy(u,'주소를 복사했습니다. 사파리를 열어 주소창에 붙여 넣으세요')},
 copy(t,m){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(m)).catch(()=>modal(`<h2>주소</h2><p>아래 주소를 길게 눌러 복사한 뒤 사파리나 크롬에서 여세요.</p><p style="user-select:all;-webkit-user-select:all;word-break:break-all">${t}</p><div class="foot"><button class="main" data-m="x">닫기</button></div>`))},
 /* 설정 창의 한 줄 */
 row(){return this.b&&!this.alone()&&!this.app()&&(this.ev||this.ios()||/Android/.test(navigator.userAgent))?'<button data-m="hs">홈 화면에 추가</button>':''},
 add(){if(this.ev){const e=this.ev;this.ev=null;e.prompt();e.userChoice.catch(()=>{});return}
  const i=this.ios();modal(`<h2>홈 화면에 추가</h2>${i?'<p>1. 사파리 아래쪽(아이패드는 위쪽)의 공유 단추를 누릅니다.</p><p>2. 목록에서 <b>홈 화면에 추가</b>를 고릅니다.</p>':'<p>1. 브라우저 메뉴(점 세 개)를 누릅니다.</p><p>2. <b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 고릅니다.</p>'}${i?`<p class="small">아이폰과 아이패드에서는 홈 화면의 게임이 저장을 따로 씁니다. 하던 여정이 있으면 먼저 저장 코드를 복사해 두고, 홈 화면에서 연 뒤 설정에서 불러오세요.</p>`:''}<div class="foot">${i&&G.q&&G.q.length?'<button data-m="c">저장 코드 복사</button>':''}<button class="main" data-m="x">닫기</button></div>`,{c:()=>{const l=Store.local()||Store.pack();this.copy(btoa(unescape(encodeURIComponent(JSON.stringify(l)))),'저장 코드를 복사했습니다')}})},
 /* 새 판 확인. 하던 일을 끊지 않고 아래에 띠만 띄운다 */
 async look(){if(!this.b||this.bar||document.hidden||Date.now()-(this.t||0)<60000)return;this.t=Date.now();try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=(await r.json()).build;if(v&&v!=this.b)this.show(v)}catch(e){}},
 show(v){const d=this.bar=document.createElement('div');d.className='upd';d.setAttribute('role','status');d.innerHTML='<span>새 판이 나왔습니다. 저장은 그대로 남습니다.</span><button class="main">새로 고침</button><button aria-label="닫기">나중에</button>';const[a,b]=d.querySelectorAll('button');a.onclick=()=>location.replace(this.url()+'?u='+v);b.onclick=()=>{d.remove();this.t=Date.now()+18e5;this.bar=null};document.body.append(d)}};
if(Web.b){addEventListener('beforeinstallprompt',e=>{e.preventDefault();Web.ev=e});addEventListener('appinstalled',()=>{Web.ev=null});
 if(/[?&]u=/.test(location.search))history.replaceState(history.state,'',location.pathname+location.hash);
 setTimeout(()=>Web.look(),4000);setInterval(()=>Web.look(),3e5);document.addEventListener('visibilitychange',()=>Web.look())}
