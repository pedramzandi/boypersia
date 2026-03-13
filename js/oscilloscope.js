'use strict';
(function initOscilloscope() {
    const canvas = document.getElementById('osc-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let offset = 0;
    let animFrame;

    function resize() {
        canvas.width  = canvas.offsetWidth  || 320;
        canvas.height = canvas.offsetHeight || 160;
    }

    function draw() {
        const w = canvas.width, h = canvas.height;
        /* CRT dark background */
        ctx.fillStyle = '#020f08';
        ctx.fillRect(0, 0, w, h);

        /* Phosphor grid */
        ctx.strokeStyle = 'rgba(0,180,80,0.07)';
        ctx.lineWidth = 0.5;
        for (let y = 0; y <= h; y += h / 8) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        for (let x = 0; x <= w; x += w / 10) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        /* Primary phosphor waveform */
        ctx.beginPath();
        ctx.strokeStyle = '#00cc55';
        ctx.lineWidth   = 1.8;
        ctx.shadowBlur  = 10;
        ctx.shadowColor = '#00ff66';
        for (let x = 0; x <= w; x++) {
            const t = (x + offset) * 0.022;
            const y = h * 0.5
                + Math.sin(t)              * (h * 0.22)
                + Math.sin(t * 2.7 + 0.8) * (h * 0.07)
                + Math.sin(t * 0.4 + 1.5) * (h * 0.09);
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();

        /* Trailing glow (softer second pass) */
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0,200,80,0.18)';
        ctx.lineWidth   = 4;
        ctx.shadowBlur  = 18;
        for (let x = 0; x <= w; x++) {
            const t = (x + offset) * 0.022;
            const y = h * 0.5
                + Math.sin(t)              * (h * 0.22)
                + Math.sin(t * 2.7 + 0.8) * (h * 0.07)
                + Math.sin(t * 0.4 + 1.5) * (h * 0.09);
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        /* Phosphor dot (trace head) */
        const dotT = (w + offset) * 0.022;
        const dotY = h * 0.5
            + Math.sin(dotT)              * (h * 0.22)
            + Math.sin(dotT * 2.7 + 0.8) * (h * 0.07)
            + Math.sin(dotT * 0.4 + 1.5) * (h * 0.09);
        ctx.beginPath();
        ctx.arc(w, dotY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#aaffcc';
        ctx.shadowBlur  = 16;
        ctx.shadowColor = '#00ff88';
        ctx.fill();
        ctx.shadowBlur = 0;

        /* CRT scanlines */
        for (let sl = 0; sl < h; sl += 3) {
            ctx.fillStyle = 'rgba(0,0,0,0.14)';
            ctx.fillRect(0, sl, w, 1);
        }

        offset += 0.8;
        animFrame = requestAnimationFrame(draw);
    }

    function start() { resize(); draw(); }
    function stop()  { cancelAnimationFrame(animFrame); }

    window.addEventListener('resize', () => { resize(); });
    document.addEventListener('visibilitychange', () => {
        document.hidden ? stop() : start();
    });
    start();
})();
