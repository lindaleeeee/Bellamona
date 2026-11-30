// 프로그램 탭: 직장인, 임신준비, 출산준비, 출산후관리 3개월 프로그램 소개와 사전 신청
// 결제는 아직 없다. "사전 신청하기"를 누르면 users/{uid}/program_interest/{k} 에 신청 기록만 남긴다.
// 무료와 프로그램 구분(알림, AI 리포트 잠금)은 결제가 붙을 때 적용한다. 지금은 기존 기능을 그대로 둔다.

const PROGRAMS = [
  { k: 'work', name: '직장인 프로그램', who: '퇴근 후 지쳐도 꾸준히 하고 싶은 분', tint: '#e8f1fd', ink: '#3d74a8', accent: '#5b9ad8',
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    focus: ['저녁 과식', '야근 다음 날 운동', '수면 리듬'],
    pitch: '퇴근 시간, 야근, 회식처럼 직장인의 하루를 기준으로 패턴을 읽고, 바쁜 날에도 할 수 있는 행동 하나를 골라 드려요.',
    stages: [
      { when: '1주', t: '평일 저녁이 점심보다 무거운 편이에요. 화요일 점심을 든든하게 먹어 봐요' },
      { when: '1달', t: '6시간 못 잔 야근 다음 날엔 운동을 쉬어요. 그날은 10분 걷기로 바꿔 봐요' },
      { when: '3달', t: '회식 다음 날 점심을 가볍게 먹고 일찍 잔 주에 컨디션이 가장 좋았어요' }
    ] },
  { k: 'prep', name: '임신준비 프로그램', who: '몸을 미리 준비하고 싶은 예비 엄마', tint: '#fde8f1', ink: '#b8487a', accent: '#e46a9b',
    icon: '<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/>',
    focus: ['규칙적인 식사', '수면 7시간', '영양제 챙기기'],
    pitch: '거르지 않는 식사, 충분한 잠, 영양제처럼 꾸준함이 중요한 습관을 매일 같은 시간에 알림으로 챙겨 드려요.',
    stages: [
      { when: '1주', t: '7일 중 5일 영양제를 챙겼어요. 놓친 날은 모두 아침을 거른 날이었어요' },
      { when: '1달', t: '늦게 잔 다음 날 아침을 자주 걸러요. 잠드는 시간을 30분만 당겨 봐요' },
      { when: '3달', t: '주말에도 같은 시간에 일어난 주가 가장 컨디션이 좋았어요' }
    ],
    note: '건강 상태에 맞는 영양제와 운동은 담당 의사와 상의해 주세요.' },
  { k: 'preg', name: '출산준비 프로그램', who: '임신 기간을 편안하게 보내고 싶은 분', tint: '#fff1df', ink: '#b8681f', accent: '#e39a4f',
    icon: '<circle cx="12" cy="5" r="2.5"/><path d="M10 9.5h3.5a4.5 4.5 0 0 1 0 9H12v2.5M10 9.5V21"/>',
    focus: ['조금씩 자주 먹기', '물 챙기기', '편안한 잠'],
    pitch: '그날의 컨디션을 먼저 묻고, 끼니, 물, 잠, 가벼운 움직임을 무리 없이 챙길 수 있게 도와드려요.',
    stages: [
      { when: '1주', t: '속이 불편한 날에도 점심을 조금이라도 챙겼어요' },
      { when: '1달', t: '오후에 물을 챙긴 날은 저녁 컨디션이 더 좋았어요' },
      { when: '3달', t: '저녁 15분 산책한 주에 잠이 더 잘 왔어요' }
    ],
    note: '운동은 담당 의사와 상의한 범위에서만 해 주세요.' },
  { k: 'post', name: '출산후관리 프로그램', who: '출산 후 몸을 천천히 회복하고 싶은 분', tint: '#e6f6ea', ink: '#3f8a57', accent: '#5cb27a',
    icon: '<path d="M4 14a8 8 0 0 0 16 0"/><path d="M8 10a4 4 0 0 1 8 0"/><circle cx="12" cy="5" r="1.5"/>',
    focus: ['끼니 거르지 않기', '쪼개 자는 잠', '가벼운 산책'],
    pitch: '아기 일정에 맞춰 짧게라도 챙길 수 있는 행동을 제안해요. 체중보다 끼니와 회복을 먼저 챙겨요.',
    stages: [
      { when: '1주', t: '낮잠을 잔 날은 저녁 끼니를 거르지 않았어요' },
      { when: '1달', t: '오후 3시쯤 간식을 챙긴 날은 밤에 덜 허기졌어요' },
      { when: '3달', t: '아기와 15분 산책한 주에 잠이 더 잘 왔어요' }
    ],
    note: '운동은 담당 의사와 상의한 범위에서만 해 주세요.' }
];
const PG_COMPARE = [
  ['버튼으로 기록하기', true, true],
  ['오늘 점수, 못 한 이유 대시보드', true, true],
  ['시간 맞춰 오는 알림', false, true],
  ['AI 리포트 (잘한 점, 행동 패턴)', false, true],
  ['다음 행동 제안', false, true],
  ['완주 선물 (센터 이용권)', false, true]
];

let _pgOpen = null;          // 열어 본 프로그램 key
let _pgInterest = null;      // { work: true, ... } 서버에서 읽은 사전 신청 기록
let _pgLoading = false;

function _pgEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function _pgIcon(p, size) { return `<svg width="${size || 22}" height="${size || 22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p.icon}</svg>`; }

async function _pgLoadInterest() {
  if (_pgInterest || _pgLoading) return;
  _pgLoading = true;
  try {
    if (typeof FB !== 'undefined' && FB && typeof _authUser !== 'undefined' && _authUser && typeof _sub === 'function') {
      const snap = await _sub('program_interest').get();
      _pgInterest = {};
      snap.forEach(d => { _pgInterest[d.id] = true; });
    } else _pgInterest = {};
  } catch (e) { console.error('[program interest load]', e); _pgInterest = {}; }
  _pgLoading = false;
  renderProgram();
}

function openProgramTab(k) {
  _pgOpen = k || null;
  const nav = document.getElementById('nav-program');
  if (nav && typeof navTo === 'function') navTo(nav, 's-program'); else if (typeof go === 'function') go('s-program');
}

function renderProgram() {
  const box = document.getElementById('pg-root'); if (!box) return;
  if (!_pgInterest) _pgLoadInterest();
  const mine = _pgInterest || {};
  if (!_pgOpen) {
    box.innerHTML = `
      <div class="pg-intro">
        <b>나에게 맞는 3개월 프로그램</b>
        <span>프로그램을 시작하면 알림과 AI 리포트가 잘한 점과 다음 행동을 알려줘요. 90일 중 72일 기록하면 필라테스, 요가, 마사지 이용권을 선물해요.</span>
      </div>
      ${PROGRAMS.map(p => `
        <button type="button" class="pg-card" style="--pg-accent:${p.accent}" onclick="pgOpen('${p.k}')">
          <span class="pg-top"><span class="pg-ic" style="background:${p.tint};color:${p.ink}">${_pgIcon(p)}</span>
            <span class="pg-nm"><b>${_pgEsc(p.name)}</b><small>${_pgEsc(p.who)}</small></span>
            ${mine[p.k] ? '<span class="pg-badge">사전 신청함</span>' : ''}</span>
          <span class="pg-tags">${p.focus.map(f => `<span style="background:${p.tint};color:${p.ink}">${_pgEsc(f)}</span>`).join('')}</span>
          <span class="pg-price"><small>3개월</small><b>39,000원</b></span>
        </button>`).join('')}
      <div class="pg-gift">
        <b>🎁 완주 선물</b>
        <span>90일 중 72일(80%) 이상 기록하면 필라테스, 요가, 마사지 중 하나를 골라요. 점수와 상관없이 기록한 날만 세요.</span>
      </div>`;
    return;
  }
  const p = PROGRAMS.find(x => x.k === _pgOpen) || PROGRAMS[0];
  const applied = !!mine[p.k];
  box.innerHTML = `
    <div class="pg-head"><button type="button" class="pg-back" onclick="pgOpen(null)" aria-label="프로그램 목록으로"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
      <div><b>${_pgEsc(p.name)}</b><small>${_pgEsc(p.who)}</small></div></div>
    <div class="pg-pitch" style="background:${p.tint}"><small style="color:${p.ink}">3개월 동안 이렇게 도와드려요</small><b>${_pgEsc(p.pitch)}</b></div>
    <div class="card pg-box">
      <div class="pg-bt">무료와 무엇이 다른가요</div>
      <table class="pg-cmp"><thead><tr><th></th><th>무료</th><th class="pp">프로그램</th></tr></thead><tbody>
        ${PG_COMPARE.map(([k, f, pd]) => `<tr><td>${k}</td><td class="${f ? 'y' : 'n'}">${f ? 'O' : '-'}</td><td class="y pp">${pd ? 'O' : '-'}</td></tr>`).join('')}
      </tbody></table>
    </div>
    <div class="card pg-box">
      <div class="pg-bt">기록이 쌓일수록 리포트가 달라져요</div>
      ${p.stages.map(s => `<div class="pg-st"><span>${s.when}</span><p>"${_pgEsc(s.t)}"</p></div>`).join('')}
    </div>
    <div class="pg-gift"><b>🎁 완주 선물</b><span>90일 중 72일(80%) 이상 기록하면 필라테스, 요가, 마사지 이용권 중 하나를 골라요. 못 한 날도 이유를 남기면 기록한 날이에요.</span></div>
    ${p.note ? `<div class="pg-note">${_pgEsc(p.note)}</div>` : ''}
    ${applied
      ? `<div class="pg-done"><b>사전 신청했어요</b><span>프로그램이 열리면 가장 먼저 안내해 드려요.</span><button type="button" onclick="pgApply('${p.k}', false)">신청 취소</button></div>`
      : `<button type="button" class="btn btn-p pg-cta" onclick="pgApply('${p.k}', true)">3개월 39,000원 · 사전 신청하기</button><div class="pg-sub">지금은 결제 없이 신청만 받아요</div>`}`;
}

function pgOpen(k) { _pgOpen = k; renderProgram(); const sc = document.querySelector('#s-program .sc'); if (sc) sc.scrollTop = 0; }

async function pgApply(k, on) {
  _pgInterest = _pgInterest || {};
  if (on) _pgInterest[k] = true; else delete _pgInterest[k];
  renderProgram();
  try {
    if (typeof FB === 'undefined' || !FB || !_authUser) return;
    const ref = _sub('program_interest').doc(k);
    if (on) await ref.set({ program: k, created_at: Date.now() });
    else await ref.delete();
    if (on && typeof showCiToast === 'function') showCiToast(null, null, '프로그램이 열리면 가장 먼저 안내해 드려요', '사전 신청했어요');
    if (typeof gaTrack === 'function') gaTrack(on ? 'program_interest' : 'program_interest_cancel', { program: k });
  } catch (e) {
    console.error('[program interest save]', e);
    if (on) delete _pgInterest[k]; else _pgInterest[k] = true;
    renderProgram();
    alert('저장하지 못했어요. 잠시 후 다시 시도해 주세요.');
  }
}
