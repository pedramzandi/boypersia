'use strict';

/* ═══════════════════════════════════════════════════════
   DATA HELPERS & STORAGE
═══════════════════════════════════════════════════════ */

function getBeats() {
    const raw = localStorage.getItem('bp_beats');
    if (!raw) { saveBeats(DEFAULT_BEATS); return DEFAULT_BEATS; }
    return JSON.parse(raw);
}

function saveBeats(b) { localStorage.setItem('bp_beats', JSON.stringify(b)); }

function getBids() { return JSON.parse(localStorage.getItem('bp_bids') || '{}'); }

function saveBids(b) { localStorage.setItem('bp_bids', JSON.stringify(b)); }

function currentBid(beatId, startBid) {
    const bids = getBids()[beatId];
    if (!bids || !bids.length) return startBid;
    return Math.max(...bids.map(b => b.amount));
}

function bidCount(beatId) { return (getBids()[beatId] || []).length; }
