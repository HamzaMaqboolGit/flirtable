(function () {
  function removeStaticUnreadBadge() {
    if (location.pathname !== '/messages') return;
    document.querySelectorAll('.desktop-nav [data-view="messages"] .badge').forEach((node) => node.remove());
  }

  window.openMessageMenu = function () {
    if (typeof window.toast === 'function') window.toast('Conversation actions are available when signed in');
  };

  removeStaticUnreadBadge();
  document.addEventListener('DOMContentLoaded', removeStaticUnreadBadge, { once: true });
})();
