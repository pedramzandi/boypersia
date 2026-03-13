'use strict';

/* ═══════════════════════════════════════════════════════
   MARQUEE BUILD
═══════════════════════════════════════════════════════ */
(function buildMarquee() {
    const items = ['ARTIST','///','PRODUCER','///','MELBOURNE','///','VELVET STATIC','///','ERA III','///','VISIONARY','///','TRANSMISSION INBOUND','///','BOYPERSIA','///','SURGE RITUAL','///'];
    const track = document.getElementById('marquee-track');
    if (!track) return;
    const double = [...items, ...items];
    double.forEach(w => {
        const s = document.createElement('span');
        s.className = w === '///' ? 'm-item m-sep' : 'm-item';
        s.textContent = w;
        track.appendChild(s);
    });
})();

/* ═══════════════════════════════════════════════════════
   LINNDRUM — PAD HIT + STEP LEDS
═══════════════════════════════════════════════════════ */
function ldPadHit(btn) {
    btn.classList.add('hit');
    setTimeout(() => btn.classList.remove('hit'), 120);
    const steps = document.getElementById('ld-steps');
    if (!steps) return;
    const leds = steps.querySelectorAll('.ld-step-led');
    /* Find first inactive LED, activate it */
    const inactive = Array.from(leds).filter(l => !l.classList.contains('queued'));
    const next = inactive[Math.floor(Math.random() * inactive.length)];
    if (!next) return;
    next.classList.add('queued', 'active');
    setTimeout(() => { next.classList.remove('active'); next.classList.remove('queued'); }, 250);
}

(function initLDSteps() {
    const steps = document.getElementById('ld-steps');
    if (!steps) return;
    for (let i = 0; i < 16; i++) {
        const led = document.createElement('div');
        led.className = 'ld-step-led';
        steps.appendChild(led);
    }
    /* Animate a slow running sequence on hero load */
    let pos = 0;
    const leds = steps.querySelectorAll('.ld-step-led');
    setInterval(() => {
        leds.forEach((l, i) => l.classList.toggle('active', i === pos));
        pos = (pos + 1) % 16;
    }, 220);
})();

/* ═══════════════════════════════════════════════════════
   SIGNAL / EMAIL CAPTURE
═══════════════════════════════════════════════════════ */
function handleSignalSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    fetch('/', { method: 'POST', body: data }).catch(() => {});
    const btn = form.querySelector('.signal-btn');
    const inp = form.querySelector('.signal-input');
    if (btn) { btn.textContent = 'Logged ✓'; btn.disabled = true; btn.style.opacity = '0.55'; }
    if (inp) { inp.value = ''; inp.placeholder = 'transmission received'; inp.disabled = true; }
}

/* ═══════════════════════════════════════════════════════
   SCROLL — NAV + PROGRESS BAR
═══════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 70);
    const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    const bar = document.getElementById('scroll-progress');
    if (bar) bar.style.width = Math.min(100, scrolled * 100) + '%';
}, { passive: true });

/* ═══════════════════════════════════════════════════════
   KEYBOARD ACCESSIBILITY
═══════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeModal();
        closeRSVP();
    }
});

/* ═══════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════ */
renderBeats();
tickTimers();
setInterval(tickTimers, 1000);
renderShows();
renderMerch();
