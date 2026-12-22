// E04 follow-up, sized to the preview container and isolated from the host page.
(() => {
  const root = document.querySelector("#inbox").attachShadow({ mode: "open" });
  root.innerHTML = `<style>
    :host {
      display: block;
      container-type: inline-size;
      overflow: auto;
      color-scheme: light;
      letter-spacing: normal;
      text-align: left;
      --ink: #172339;
      --muted: #57667c;
      --line: #e2e7ef;
      --blue: #2355d9;
    }

    * { box-sizing: border-box; }
    :host {
      margin: 0;
      background: #f6f8fc;
      color: var(--ink);
      font: 16px/1.5 system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
      word-break: keep-all;
      overflow-wrap: anywhere;
    }

    .wrap { width: min(100% - 48px, 1000px); margin-inline: auto; }
    header { background: white; border-bottom: 1px solid var(--line); }
    header .wrap, .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    header .wrap { min-height: 72px; padding-block: 12px; }
    .brand, .team, .person, .badge, button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .brand { font-size: 21px; font-weight: 750; letter-spacing: -.045em; }
    .team { font-size: 14px; font-weight: 600; color: var(--muted); }
    .toolbar { margin: 26px 0 18px; }
    h3 { margin: 0; font-size: 32px; letter-spacing: -.045em; }

    .filters {
      display: flex;
      padding: 4px;
      gap: 4px;
      border: 1px solid var(--line);
      border-radius: 14px;
      background: white;
    }
    button {
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: var(--muted);
      padding: 0 16px;
      min-height: 44px;
      font: inherit;
      font-size: 15px;
      font-weight: 650;
      cursor: pointer;
    }
    button:hover { background: #f1f4f9; }
    button[aria-pressed="true"] { background: var(--blue); color: white; }
    button:focus-visible { outline: 3px solid #142d68; outline-offset: 3px; }
    .count {
      min-width: 22px;
      font-size: 13px;
      line-height: 22px;
      background: #edf0f6;
      border-radius: 12px;
    }
    [aria-pressed="true"] .count { background: #1844ba; }

    table {
      width: 100%;
      border-spacing: 0;
      border-radius: 16px;
      border: 1px solid var(--line);
      background: white;
      box-shadow: 0 4px 14px rgb(35 50 84 / 4%);
      overflow: hidden;
      text-align: left;
      margin-bottom: 40px;
    }
    th, td { padding: 16px 12px; }
    th {
      padding-block: 15px;
      font-size: 13px;
      font-weight: 600;
      background: #fafbfe;
      color: var(--muted);
    }
    td { border-top: 1px solid var(--line); font-size: 14px; }
    tr > :first-child { padding-left: 28px; width: 15%; }
    tr > :nth-child(3) { width: 17%; }
    tr > :last-child { padding-right: 28px; text-align: right; width: 19%; }
    .badge {
      gap: 6px;
      padding: 4px 11px;
      border-radius: 20px;
      font-weight: 650;
      font-size: 13px;
      white-space: nowrap;
      background: #eef1f5;
      color: #536176;
    }
    .badge::before {
      content: "";
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: currentColor;
    }
    [data-status="open"] .badge { background: #e8efff; color: #1e4dcb; }
    .subject strong { font-size: 17px; letter-spacing: -.025em; }
    .subject p { margin: 5px 0 0; color: var(--muted); }
    .person { white-space: nowrap; font-weight: 550; }
    .avatar {
      width: 32px;
      line-height: 32px;
      text-align: center;
      border-radius: 50%;
      font-size: 13px;
      font-weight: 650;
      color: #6146a6;
      background: #eee8ff;
    }
    .mint { color: #146855; background: #dcf5ed; }
    .peach { color: #90411e; background: #ffeadc; }
    time { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--muted); }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @container (max-width: 760px) {
      .wrap { width: calc(100% - 32px); }
      header .wrap { min-height: 62px; }
      .toolbar { margin: 30px 0 16px; gap: 10px; }
      h3 { font-size: 26px; }
      button { padding: 0 10px; gap: 6px; font-size: 14px; }
      table, t:host { display: block; }
      thead { position: absolute; clip-path: inset(50%); width: 1px; overflow: hidden; }
      tbody tr:not([hidden]) {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        padding: 20px;
        gap: 14px 8px;
      }
      tbody tr + tr { border-top: 1px solid var(--line); }
      tbody tr > td:nth-child(n) { width: auto; padding: 0; border: 0; }
      .subject { grid-column: 1 / -1; }
      td:last-child { grid-area: 1 / 2; font-size: 13px; }
      .avatar { width: 26px; line-height: 26px; font-size: 12px; }
    }
  </style>
  <header>
    <div class="wrap">
      <div class="brand">
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
          <path fill="#2355d9" d="M2 11a9 9 0 0 1 9-9h32a9 9 0 0 1 9 9v8a9 9 0 0 1-9 9h-9l-8 5v-6.5A9 9 0 0 1 2 19Z"/>
          <path d="M10 12h34M10 18h9" stroke="white" stroke-width="2.6" stroke-linecap="round"/>
        </svg>
        Helpdesk
      </div>
      <span class="team">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3.5"/>
          <path d="M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5a5 5 0 0 1 4 5"/>
        </svg>
        고객지원팀
      </span>
    </div>
  </header>
  <div class="wrap">
    <div class="toolbar">
      <h3>문의함</h3>
      <div class="filters" role="group" aria-label="문의 상태 필터">
        <button type="button" data-filter="all" aria-pressed="true">전체 <span class="count"></span></button>
        <button type="button" data-filter="open" aria-pressed="false">열림 <span class="count"></span></button>
      </div>
    </div>
    <div class="sr-only" role="status"></div>
    <table aria-label="고객 문의 목록">
      <thead>
        <tr>
          <th scope="col">상태</th>
          <th scope="col">문의 내용</th>
          <th scope="col">요청자</th>
          <th scope="col">접수 일시</th>
        </tr>
      </thead>
      <tbody>
        <tr data-status="open">
          <td><span class="badge">열림</span></td>
          <td class="subject">
            <strong>배송지 변경 요청</strong>
            <p>방금 주문한 상품의 배송지를 바꿀 수 있을까요?</p>
          </td>
          <td><span class="person"><span class="avatar" aria-hidden="true">김</span>김서연</span></td>
          <td><time datetime="2026-12-22T14:32:00+09:00">12월 22일 14:32</time></td>
        </tr>
        <tr data-status="resolved">
          <td><span class="badge">해결됨</span></td>
          <td class="subject">
            <strong>결제 영수증 발급 방법</strong>
            <p>카드 결제 영수증은 어디에서 내려받을 수 있나요?</p>
          </td>
          <td><span class="person"><span class="avatar mint" aria-hidden="true">이</span>이도윤</span></td>
          <td><time datetime="2026-12-22T11:08:00+09:00">12월 22일 11:08</time></td>
        </tr>
        <tr data-status="open">
          <td><span class="badge">열림</span></td>
          <td class="subject">
            <strong>반품 수거 일정 확인</strong>
            <p>어제 반품을 신청했는데 언제 수거하러 오시나요?</p>
          </td>
          <td><span class="person"><span class="avatar peach" aria-hidden="true">박</span>박지우</span></td>
          <td><time datetime="2026-12-21T17:45:00+09:00">12월 21일 17:45</time></td>
        </tr>
      </tbody>
    </table>
  </div>`;

  const buttons = root.querySelectorAll('[data-filter]');
  const tickets = [...root.querySelectorAll('tbody tr')];
  const summary = root.querySelector('[role="status"]');

  function matches(ticket, filter) {
    return filter === 'all' || ticket.dataset.status === filter;
  }

  function showTickets(filter) {
    for (const ticket of tickets) {
      ticket.hidden = !matches(ticket, filter);
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    const total = tickets.filter(ticket => !ticket.hidden).length;
    summary.textContent = (filter === 'open' ? '열린 문의 ' : '전체 문의 ') + total + '건';
  }

  for (const button of buttons) {
    const filter = button.dataset.filter;
    button.querySelector('.count').textContent = tickets.filter(ticket => matches(ticket, filter)).length;
    button.addEventListener('click', () => showTickets(filter));
  }
  showTickets('all');

})();
