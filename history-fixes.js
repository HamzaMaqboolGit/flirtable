(function () {
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const req = (path, options) => window.flirraApi.request(path, options || {});
  const render = () => {
    const main = document.querySelector('#main-content');
    if (!main || !['/history', '/call-history'].includes(location.pathname)) return;
    main.innerHTML = '<section class="shell history-shell"><div class="eyebrow">CALL HISTORY</div><div class="history-heading"><div><h1>History</h1><p>Your private video call history and quick reconnects.</p></div><label class="history-search">⌕<input id="history-search" placeholder="Search call history…"></label></div><div class="history-toolbar"><button class="filter selected" data-history-filter="all">All calls</button><button class="filter" data-history-filter="incoming">Incoming</button><button class="filter" data-history-filter="outgoing">Outgoing</button><button class="filter" data-history-filter="missed">Missed</button><button class="filter" data-history-filter="completed">Completed</button></div><div id="history-content" class="history-content"><div class="history-skeleton"></div><div class="history-skeleton"></div><div class="history-skeleton"></div></div></section>';
    let records = [];
    const content = main.querySelector('#history-content');
    const show = (html) => { content.innerHTML = html; bindRows(); };
    const bindRows = () => {
      content.querySelectorAll('[data-history-id]').forEach((row) => { row.onclick = () => detail(records.find((x) => String(x.id) === row.dataset.historyId)); });
      content.querySelectorAll('[data-history-call]').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); window.openPreCall?.(Number(b.dataset.historyCall)); }; });
      content.querySelectorAll('[data-history-message]').forEach((b) => { b.onclick = async (e) => { e.stopPropagation(); try { const r = await req('/api/conversations', { method: 'POST', body: JSON.stringify({ userId: Number(b.dataset.historyMessage) }) }); window.__openConversation = r.data.id; window.setRoute?.('/messages'); } catch (x) { window.toast?.(x.message || 'Messaging is unavailable'); } }; });
    };
    const detail = (record) => {
      if (!record) return;
      document.querySelector('.history-sheet-backdrop')?.remove();
      const backdrop = document.createElement('div'); backdrop.className = 'history-sheet-backdrop';
      const sheet = document.createElement('aside'); sheet.className = 'history-sheet';
      const duration = record.duration_seconds ? `${Math.floor(record.duration_seconds / 60)}m ${record.duration_seconds % 60}s` : '—';
      const outgoing = Number(record.caller_id) === Number(record.viewer_id);
      sheet.innerHTML = `<header><div><span>Call details</span><h2>${esc(record.other_name || 'Member')}</h2></div><button class="history-sheet-close" aria-label="Close">×</button></header><div class="history-sheet-body"><div class="history-detail-avatar">${esc((record.other_name || 'M')[0])}</div><p class="history-status">${esc(record.status || 'Unknown')} · ${outgoing ? 'Outgoing' : 'Incoming'}</p><dl><div><dt>Started</dt><dd>${esc(record.created_at || '—')}</dd></div><div><dt>Ended</dt><dd>${esc(record.session_ended_at || record.ended_at || '—')}</dd></div><div><dt>Duration</dt><dd>${duration}</dd></div><div><dt>Coins</dt><dd>—</dd></div></dl></div><footer><button class="outline-btn" data-detail-message>Message</button><button class="wide-cta" data-detail-call>Call again</button></footer>`;
      const close = () => { sheet.classList.add('closing'); setTimeout(() => { backdrop.remove(); sheet.remove(); }, 350); };
      backdrop.onclick = close; sheet.querySelector('.history-sheet-close').onclick = close; sheet.onclick = (e) => e.stopPropagation();
      sheet.querySelector('[data-detail-call]').onclick = () => { close(); window.openPreCall?.(Number(outgoing ? record.recipient_id : record.caller_id)); };
      sheet.querySelector('[data-detail-message]').onclick = () => { close(); window.startConversation?.(Number(outgoing ? record.recipient_id : record.caller_id)); };
      document.body.append(backdrop, sheet);
    };
    const paint = () => {
      const q = main.querySelector('#history-search').value.toLowerCase();
      const filter = main.querySelector('[data-history-filter].selected')?.dataset.historyFilter || 'all';
      const rows = records.filter((x) => (!q || String(x.other_name || '').toLowerCase().includes(q)) && (filter === 'all' || (filter === 'incoming' && Number(x.recipient_id) === Number(x.viewer_id)) || (filter === 'outgoing' && Number(x.caller_id) === Number(x.viewer_id)) || (filter === 'missed' && x.status === 'missed') || (filter === 'completed' && x.status === 'ended')));
      if (!rows.length) return show('<div class="history-empty"><span>◷</span><h2>No calls recorded</h2><p>Your completed and missed calls will appear here.</p><button class="wide-cta" id="discover-history">Discover people</button></div>');
      show(rows.map((x) => { const other = Number(x.caller_id) === Number(x.viewer_id) ? x.recipient_id : x.caller_id; const direction = Number(x.caller_id) === Number(x.viewer_id) ? 'Outgoing' : 'Incoming'; const duration = x.duration_seconds ? `${Math.floor(x.duration_seconds / 60)}m ${x.duration_seconds % 60}s` : '—'; return `<article class="history-row" data-history-id="${esc(x.id)}"><button class="history-person"><span class="mini-avatar">${esc((x.other_name || 'M')[0])}</span><span><strong>${esc(x.other_name || 'Member')}</strong><small>${esc(x.created_at || '—')}</small></span></button><div class="history-detail"><strong>${esc(x.status || 'Unknown')}</strong><small>${duration} · ${direction}</small></div><div class="history-actions"><button data-history-message="${Number(other)}">Message</button><button class="recall-btn" data-history-call="${Number(other)}">☎<span>Call</span></button></div></article>`; }).join(''));
      content.querySelector('#discover-history')?.addEventListener('click', () => window.setRoute?.('/discover'));
    };
    main.querySelectorAll('[data-history-filter]').forEach((b) => { b.onclick = () => { main.querySelectorAll('[data-history-filter]').forEach((x) => x.classList.remove('selected')); b.classList.add('selected'); paint(); }; });
    main.querySelector('#history-search').oninput = paint;
    req('/api/calls/history').then((r) => { records = r.data || []; paint(); }).catch(() => show('<div class="history-unavailable"><span>!</span><h2>History is temporarily unavailable</h2><p>Please try again in a moment.</p><button class="wide-cta" id="history-retry">Retry</button></div>'));
  };
  window.historyPage = render;
  if (location.pathname === '/history' || location.pathname === '/call-history') render();
  document.addEventListener('DOMContentLoaded', render, { once: true });
})();
