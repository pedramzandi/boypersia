'use strict';
(function initCookieNotice() {
    if (localStorage.getItem('bp_cookie_consent')) return;
    const notice = document.getElementById('cookie-notice');
    if (!notice) return;
    setTimeout(() => notice.classList.add('visible'), 1200);
})();

function acceptCookies() {
    localStorage.setItem('bp_cookie_consent', '1');
    const notice = document.getElementById('cookie-notice');
    if (notice) { notice.classList.remove('visible'); setTimeout(() => notice.remove(), 400); }
}
function declineCookies() {
    localStorage.setItem('bp_cookie_consent', '0');
    const notice = document.getElementById('cookie-notice');
    if (notice) { notice.classList.remove('visible'); setTimeout(() => notice.remove(), 400); }
}
