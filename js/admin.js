'use strict';

/* ═══════════════════════════════════════════════════════
   ADMIN PANEL
═══════════════════════════════════════════════════════ */

let adminOpen = false;

function handleAdminToggle() {
    if (adminOpen) {
        document.getElementById('admin-panel').classList.toggle('open');
        return;
    }
    const authBox = document.getElementById('admin-auth-box');
    authBox.style.display = authBox.style.display === 'none' ? 'block' : 'none';
}

function checkPw() {
    const pw = document.getElementById('admin-pw').value;
    if (pw === ADMIN_PASSWORD) {
        adminOpen = true;
        document.getElementById('admin-auth-box').style.display = 'none';
        document.getElementById('admin-panel').classList.add('open');
        document.getElementById('pw-err').style.display = 'none';
    } else {
        document.getElementById('pw-err').style.display = 'block';
        document.getElementById('admin-pw').value = '';
        setTimeout(() => { document.getElementById('pw-err').style.display = 'none'; }, 2000);
    }
}

function addBeat(e) {
    e.preventDefault();
    const title   = document.getElementById('a-title').value.toUpperCase().replace(/\s+/g,'_');
    const tags    = document.getElementById('a-tags').value.split(',').map(t=>t.trim()).filter(Boolean);
    const bpm     = parseInt(document.getElementById('a-bpm').value);
    const key     = document.getElementById('a-key').value;
    const dur     = document.getElementById('a-dur').value;
    const startBid= parseFloat(document.getElementById('a-bid').value);
    const buyNow  = parseFloat(document.getElementById('a-buynow').value) || null;
    const hours   = parseInt(document.getElementById('a-hours').value);
    const license = document.getElementById('a-license').value;
    const audioUrl= document.getElementById('a-url').value;

    /* Validate required fields */
    if (!title || isNaN(bpm) || !startBid || isNaN(startBid)) {
        return;
    }

    const beat = {
        id: 'bp' + Date.now(),
        title, tags, bpm, key, dur, startBid,
        buyNow, audioUrl, license,
        auctionEnd: Date.now() + hours * 3600000,
        sold: false
    };
    const beats = getBeats();
    beats.push(beat);
    saveBeats(beats);
    renderBeats();
    e.target.reset();
}

function removeBeat(id) {
    saveBeats(getBeats().filter(b => b.id !== id));
    renderBeats();
}
