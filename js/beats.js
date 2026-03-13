'use strict';

/* ═══════════════════════════════════════════════════════
   TIMER UTILITIES
═══════════════════════════════════════════════════════ */

function fmtTime(ms) {
    if (ms <= 0) return 'ENDED';
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    if (h > 48) return Math.floor(h/24) + 'd ' + (h%24) + 'h';
    return pad(h) + ':' + pad(m) + ':' + pad(s);
}

function pad(n) { return String(n).padStart(2,'0'); }

function tickTimers() {
    getBeats().forEach(b => {
        const timerEl = document.getElementById('timer-' + b.id);
        const barEl   = document.getElementById('bar-' + b.id);
        if (!timerEl) return;
        const rem     = b.auctionEnd - Date.now();
        const isUrgent = rem > 0 && rem < 6 * 3600 * 1000;
        timerEl.textContent = rem <= 0 ? 'CLOSED' : fmtTime(rem);
        timerEl.classList.toggle('urgent', isUrgent);
        if (barEl) {
            barEl.style.width = progressPct(rem) + '%';
            barEl.classList.toggle('urgent', isUrgent);
        }
    });
}

/* ═══════════════════════════════════════════════════════
   RENDER BEATS
═══════════════════════════════════════════════════════ */

function progressPct(rem) {
    /* Normalize against 72h reference window; cap 0–100 */
    return Math.max(0, Math.min(100, (rem / (72 * 3600 * 1000)) * 100));
}

function renderBeats() {
    /* Sort by current valuation descending — price anchoring */
    const beats = getBeats().slice().sort((a, b) =>
        currentBid(b.id, b.startBid) - currentBid(a.id, a.startBid)
    );
    const list  = document.getElementById('beats-list');
    list.innerHTML = '';

    beats.forEach((beat, i) => {
        const cb   = currentBid(beat.id, beat.startBid);
        const bc   = bidCount(beat.id);
        const rem  = beat.auctionEnd - Date.now();
        const over = rem <= 0 || beat.sold;
        const pct  = progressPct(rem);
        const isExclusive = beat.license === 'Exclusive';
        const isUrgent    = rem > 0 && rem < 6 * 3600 * 1000;

        const vaultBadge = isExclusive
            ? `<div class="b-vault-badge">1 OF 1</div>` : '';

        const playBtn = beat.audioUrl
            ? `<button class="b-play-btn" id="play-${beat.id}" onclick="playBeat('${beat.id}','${beat.audioUrl.replace(/'/g,'\\\'')}')" title="Preview">▶</button>`
            : '';

        const actionGroup = over
            ? `<div class="bid-acquired">ACQUIRED</div>`
            : `<button class="bid-btn" onclick="openModal('${beat.id}')">Claim →</button>
               ${beat.buyNow ? `<button class="buynow-btn" onclick="openBuyNow('${beat.id}')">$${beat.buyNow.toLocaleString()} Now</button>` : ''}`;

        const row = document.createElement('div');
        row.className = 'beat-row';
        row.innerHTML = `
            <div class="b-num">${String(i+1).padStart(3,'0')}</div>
            <div class="b-name">
                <div class="b-title">${beat.title}</div>
                <div class="b-tags">
                    ${beat.tags.map(t=>`<span class="b-tag">${t}</span>`).join('')}
                    <span class="b-tag license">${beat.license}</span>
                </div>
                ${vaultBadge}
            </div>
            <div class="b-bpm">${beat.bpm}</div>
            <div class="b-key">${beat.key}</div>
            <div class="b-dur">${beat.dur}</div>
            <div class="b-bid">
                <div class="b-bid-amount">$${cb.toLocaleString()}</div>
                <div class="b-bid-count">${bc} collector${bc!==1?'s':''}</div>
            </div>
            <div class="b-progress" id="progress-wrap-${beat.id}">
                <div class="b-progress-bar">
                    <div class="b-progress-fill${isUrgent?' urgent':''}"
                         id="bar-${beat.id}"
                         style="width:${pct}%"></div>
                </div>
                <div class="b-progress-time${isUrgent?' urgent':''}"
                     id="timer-${beat.id}">${over ? 'CLOSED' : fmtTime(rem)}</div>
            </div>
            <div class="b-actions">
                ${playBtn}
                ${actionGroup}
            </div>`;
        list.appendChild(row);
    });

    renderRemoveList();
}

function renderRemoveList() {
    const cont = document.getElementById('admin-remove-list');
    if (!cont) return;
    cont.innerHTML = '';
    getBeats().forEach(b => {
        const row = document.createElement('div');
        row.className = 'remove-item';
        row.innerHTML = `
            <span class="remove-item-name">${b.title}</span>
            <button class="remove-btn" onclick="removeBeat('${b.id}')">Remove</button>`;
        cont.appendChild(row);
    });
}
