'use strict';

/* ═══════════════════════════════════════════════════════
   CAPTCHA — terminal math verification
═══════════════════════════════════════════════════════ */

let captchaAnswer = null;

function generateCaptcha() {
    const ops = ['+', '−', '×'];
    const op  = ops[Math.floor(Math.random() * ops.length)];
    let a, b, answer;
    if (op === '+') {
        a = Math.floor(Math.random() * 12) + 1;
        b = Math.floor(Math.random() * 12) + 1;
        answer = a + b;
    } else if (op === '−') {
        a = Math.floor(Math.random() * 12) + 5;
        b = Math.floor(Math.random() * a) + 1;
        answer = a - b;
    } else {
        a = Math.floor(Math.random() * 9) + 2;
        b = Math.floor(Math.random() * 5) + 2;
        answer = a * b;
    }
    captchaAnswer = answer;
    const el = document.getElementById('captcha-question');
    if (el) el.textContent = `${a} ${op} ${b} =`;
    const inp = document.getElementById('captcha-answer');
    if (inp) { inp.value = ''; inp.classList.remove('err'); }
}

function refreshCaptcha() { generateCaptcha(); }
