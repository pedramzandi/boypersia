'use strict';

/* ═══════════════════════════════════════════════════════
   BID MODAL
═══════════════════════════════════════════════════════ */

let activeBeatId = null;

function openModal(beatId) {
    const beat = getBeats().find(b => b.id === beatId);
    if (!beat) return;
    activeBeatId = beatId;

    const cb = currentBid(beatId, beat.startBid);
    const bc = bidCount(beatId);

    document.getElementById('modal-name').textContent = beat.title;
    document.getElementById('modal-info').innerHTML =
        `Current valuation: <strong>$${cb.toLocaleString()}</strong> &nbsp;·&nbsp; ${bc} collector${bc!==1?'s':''}`;
    document.getElementById('bid-amt').value = '';
    document.getElementById('bid-amt').placeholder = '$' + (cb + 1);
    document.getElementById('bid-amt').classList.remove('err');
    document.getElementById('bid-handle').value = '';
    document.getElementById('bid-email').value = '';
    document.getElementById('bid-email').classList.remove('err');
    document.getElementById('captcha-answer').value = '';
    document.getElementById('modal-form-wrap').style.display = 'block';
    document.getElementById('modal-buynow-wrap').style.display = 'none';
    document.getElementById('modal-success').style.display = 'none';

    generateCaptcha();
    document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
    stopAllAudio();
    document.getElementById('modal-overlay').classList.remove('open');
    activeBeatId = null;
}

function handleOverlayClick(e) {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
}

function genRef() {
    return 'BP-' + Date.now().toString(36).toUpperCase().slice(-6);
}

function submitBid() {
    if (!activeBeatId) return;
    const beat  = getBeats().find(b => b.id === activeBeatId);
    const cb    = currentBid(activeBeatId, beat.startBid);
    const amt   = parseFloat(document.getElementById('bid-amt').value);
    const name  = document.getElementById('bid-handle').value.trim() || 'anonymous';
    const email = document.getElementById('bid-email').value.trim();

    /* Validate amount */
    const amtInp = document.getElementById('bid-amt');
    if (!amt || amt <= cb) {
        amtInp.classList.add('err');
        amtInp.value = '';
        amtInp.placeholder = 'Must exceed $' + cb;
        setTimeout(() => { amtInp.classList.remove('err'); amtInp.placeholder = '$' + (cb+1); }, 2200);
        return;
    }

    /* Validate email */
    const emailInp = document.getElementById('bid-email');
    const emailOk  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
        emailInp.classList.add('err');
        emailInp.placeholder = 'Valid email required';
        setTimeout(() => { emailInp.classList.remove('err'); emailInp.placeholder = 'your@email.com'; }, 2200);
        return;
    }

    /* Validate CAPTCHA */
    const captchaInp = document.getElementById('captcha-answer');
    const captchaVal = parseInt(captchaInp.value);
    if (isNaN(captchaVal) || captchaVal !== captchaAnswer) {
        captchaInp.classList.add('err');
        captchaInp.value = '';
        captchaInp.placeholder = 'Incorrect — try again';
        setTimeout(() => { captchaInp.classList.remove('err'); captchaInp.placeholder = '?'; generateCaptcha(); }, 2200);
        return;
    }

    const ref  = genRef();
    const bids = getBids();
    if (!bids[activeBeatId]) bids[activeBeatId] = [];
    bids[activeBeatId].push({ amount: amt, name, email, ref, ts: Date.now() });
    saveBids(bids);

    document.getElementById('modal-form-wrap').style.display = 'none';
    document.getElementById('modal-success').style.display = 'block';
    document.getElementById('modal-success-sub').innerHTML =
        `Valuation: $${amt.toLocaleString()}<br>` +
        `Collector: ${name}<br>` +
        `Ref: ${ref}<br><br>` +
        `You will be contacted at close if your bid leads.`;

    generateCaptcha();
    renderBeats();
    setTimeout(closeModal, 4000);
}

/* ═══════════════════════════════════════════════════════
   BUY NOW MODAL STATE
═══════════════════════════════════════════════════════ */

function openBuyNow(beatId) {
    const beat = getBeats().find(b => b.id === beatId);
    if (!beat || !beat.buyNow) return;
    activeBeatId = beatId;

    document.getElementById('modal-buynow-name').textContent  = beat.title;
    document.getElementById('modal-buynow-price').textContent = '$' + beat.buyNow.toLocaleString();
    const licenseDesc = beat.license === 'Exclusive'
        ? 'Exclusive License · 1 of 1 · Full ownership transfer'
        : beat.license + ' License · Unlimited commercial use';
    document.getElementById('modal-buynow-desc').textContent  = licenseDesc;
    document.getElementById('buynow-email').value = '';
    document.getElementById('buynow-email').classList.remove('err');

    document.getElementById('modal-form-wrap').style.display     = 'none';
    document.getElementById('modal-buynow-wrap').style.display   = 'block';
    document.getElementById('modal-success').style.display       = 'none';

    document.getElementById('modal-overlay').classList.add('open');
}

function confirmBuyNow() {
    if (!activeBeatId) return;
    const beat  = getBeats().find(b => b.id === activeBeatId);
    const email = document.getElementById('buynow-email').value.trim();

    const emailInp = document.getElementById('buynow-email');
    const emailOk  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
        emailInp.classList.add('err');
        emailInp.placeholder = 'Valid email required';
        setTimeout(() => {
            emailInp.classList.remove('err');
            emailInp.placeholder = 'your@email.com';
        }, 2200);
        return;
    }

    /* Mark beat as sold */
    const beats = getBeats();
    const idx   = beats.findIndex(b => b.id === activeBeatId);
    if (idx > -1) {
        beats[idx].sold  = true;
        beats[idx].buyer = email;
        beats[idx].soldAt = Date.now();
        saveBeats(beats);
    }

    const ref = genRef();
    document.getElementById('modal-buynow-wrap').style.display = 'none';
    document.getElementById('modal-success').style.display     = 'block';
    document.getElementById('modal-success-sub').innerHTML =
        `License acquired: ${beat.title}<br>` +
        `Amount: $${beat.buyNow.toLocaleString()}<br>` +
        `Ref: ${ref}<br><br>` +
        `You will be contacted within 24h to complete the transfer.`;

    renderBeats();
    setTimeout(closeModal, 5000);
}

function backToBid() {
    document.getElementById('modal-buynow-wrap').style.display = 'none';
    document.getElementById('modal-form-wrap').style.display   = 'block';
}
