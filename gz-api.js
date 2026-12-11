/* =====================================================
   gz-api.js — rig.html ane dashboard.html ma vaparo
   <script src="gz-api.js"></script>
   URL ane login home.html mathi aape aap male chhe.

   Game puri thay tyare:
     GZ.submitScore('garage', distance)   // Scrap Rig Garage
     GZ.submitScore('prime', money)       // Prime City
   Home par paacha javu:
     GZ.home()
   ===================================================== */
(function () {
  function get(k) { try { return JSON.parse(localStorage.getItem('gz_' + k)); } catch (e) { return null; } }
  const url = get('api'), token = get('token');
  const params = new URLSearchParams(location.search);
  const game = location.pathname.indexOf('rig') >= 0 ? 'garage' : 'prime';

  async function call(action, data) {
    if (!url || !token) return null;
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ action, token }, data || {})) });
      const j = await r.json();
      return j.ok ? j.data : null;
    } catch (e) { return null; }
  }

  window.GZ = {
    user: get('user'),
    loggedIn: !!token,
    invitedBy: params.get('with'),         // kone bolavya (invite thi aavya hoy to)
    submitScore: (g, value) => call('submitScore', { game: g, value }),
    sync: () => call('sync', { game }),     // friends + online list pan aape chhe
    home: () => { location.href = 'home.html'; }
  };

  // Game ma hoie tyare "online — X ramto" dekhay e mate ping
  GZ.sync();
  setInterval(() => { if (!document.hidden) GZ.sync(); }, 20000);
})();
