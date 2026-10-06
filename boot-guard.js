(() => {
  const reveal = (message) => {
    const shell = document.querySelector('#app-shell');
    const screen = document.querySelector('#auth-screen');
    if (!shell || !screen || !shell.hidden) return;
    screen.hidden = false;
    screen.innerHTML = `<div class="auth-form-wrap"><div class="auth-card"><h2>Learnly could not start</h2><p>${String(message).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</p><button class="button button-primary auth-submit" onclick="location.reload()">Reload app</button></div></div>`;
  };
  window.addEventListener('error', event => reveal(event.message || 'A frontend module failed to load.'));
  window.addEventListener('unhandledrejection', event => reveal(event.reason?.message || 'The app could not connect to its server.'));
  window.__learnlyBootTimer = setTimeout(() => reveal('The app did not finish initializing. Check the server, then reload.'), 15000);
})();
