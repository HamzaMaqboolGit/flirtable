(function () {
  function cleanNavbar() {
    document.querySelectorAll('.desktop-nav [data-view="messages"] .badge').forEach((node) => node.remove());
    if (!window.flirraAuth?.user) document.querySelector('.coin-pill')?.setAttribute('hidden', '');
  }
  function closeGift() { document.querySelector('.customer-gift-backdrop')?.remove(); document.querySelector('.customer-gift-sheet')?.remove(); }
  window.openGiftPopup = async function (recipientId) {
    closeGift();
    const backdrop = document.createElement('div'); backdrop.className = 'customer-gift-backdrop';
    const sheet = document.createElement('section'); sheet.className = 'customer-gift-sheet';
    sheet.innerHTML = '<header><div><span>Send a gift</span><h2>Choose a gift</h2></div><button class="customer-gift-close">×</button></header><div class="customer-gift-body">Loading available gifts…</div><footer><span class="customer-gift-total">Select a gift</span><button class="wide-cta" disabled>Send Gift</button></footer>';
    document.body.append(backdrop, sheet);
    const close = () => { sheet.classList.add('closing'); setTimeout(closeGift, 350); };
    backdrop.onclick = close; sheet.querySelector('.customer-gift-close').onclick = close;
    try {
      const response = await window.flirraApi.request('/api/gifts'); const gifts = response.data || []; const body = sheet.querySelector('.customer-gift-body');
      body.innerHTML = gifts.length ? `<div class="customer-gift-grid">${gifts.map((gift) => `<button class="customer-gift-option" data-gift-id="${Number(gift.id)}" data-cost="${Number(gift.coin_cost)}">${gift.asset_url ? `<img src="${String(gift.asset_url).replace(/"/g, '&quot;')}" alt="">` : '<span class="gift-placeholder">✦</span>'}<strong>${String(gift.name || 'Gift')}</strong><small>${Number(gift.coin_cost)} coins</small></button>`).join('')}</div>` : '<div class="customer-gift-empty">No gifts are available right now.</div>';
      let selected = null;
      body.querySelectorAll('[data-gift-id]').forEach((button) => { button.onclick = () => { selected = button; body.querySelectorAll('[data-gift-id]').forEach((item) => item.classList.remove('selected')); button.classList.add('selected'); sheet.querySelector('.customer-gift-total').textContent = `${button.dataset.cost} coins`; sheet.querySelector('footer button').disabled = !recipientId; }; });
      sheet.querySelector('footer button').onclick = async () => { if (!selected || !recipientId) return; const button = sheet.querySelector('footer button'); button.disabled = true; button.textContent = 'Sending…'; try { await window.flirraApi.request('/api/wallet/gifts', { method: 'POST', body: JSON.stringify({ giftId: Number(selected.dataset.giftId), recipientId: Number(recipientId), quantity: 1, idempotencyKey: crypto.randomUUID() }) }); close(); window.toast?.('Gift sent after server confirmation'); } catch (error) { button.disabled = false; button.textContent = 'Send Gift'; window.toast?.(error.message || 'Gift could not be sent'); } };
    } catch { sheet.querySelector('.customer-gift-body').innerHTML = '<div class="customer-gift-empty">Gift catalog is temporarily unavailable.<br><button class="outline-btn" onclick="closeGift()">Close</button></div>'; }
  };
  window.closeGift = closeGift;
  const observer = new MutationObserver(() => { const chat = document.querySelector('.live-room-chat'); if (chat && !chat.querySelector('[data-customer-gift]')) { const button = document.createElement('button'); button.className = 'live-gift-button'; button.dataset.customerGift = ''; button.textContent = '🎁 Gift'; button.onclick = () => window.openGiftPopup(chat.dataset.recipientId || null); chat.querySelector('.live-room-form')?.before(button); } });
  observer.observe(document.body, { childList: true, subtree: true });
  cleanNavbar(); document.addEventListener('DOMContentLoaded', cleanNavbar, { once: true });
})();
