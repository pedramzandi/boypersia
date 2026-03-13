'use strict';

/* ═══════════════════════════════════════════════════════
   AUDIO PREVIEW
═══════════════════════════════════════════════════════ */

let activeAudio      = null;
let activePlayBeatId = null;

function playBeat(beatId, url) {
    if (!url) return;

    /* Same beat — toggle play/pause */
    if (activePlayBeatId === beatId && activeAudio) {
        if (activeAudio.paused) {
            activeAudio.play().catch(() => {});
            const btn = document.getElementById('play-' + beatId);
            if (btn) btn.textContent = '■';
        } else {
            activeAudio.pause();
            const btn = document.getElementById('play-' + beatId);
            if (btn) btn.textContent = '▶';
        }
        return;
    }

    /* Stop whatever is currently playing */
    if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        const oldBtn = document.getElementById('play-' + activePlayBeatId);
        if (oldBtn) oldBtn.textContent = '▶';
        activeAudio      = null;
        activePlayBeatId = null;
    }

    const btn = document.getElementById('play-' + beatId);
    activeAudio      = new Audio(url);
    activePlayBeatId = beatId;

    activeAudio.addEventListener('ended', () => {
        if (btn) btn.textContent = '▶';
        activeAudio      = null;
        activePlayBeatId = null;
    });

    activeAudio.addEventListener('error', () => {
        if (btn) { btn.textContent = '▶'; btn.title = 'Preview unavailable'; }
        activeAudio      = null;
        activePlayBeatId = null;
    });

    activeAudio.play()
        .then(() => { if (btn) btn.textContent = '■'; })
        .catch(() => {
            activeAudio      = null;
            activePlayBeatId = null;
        });
}

function stopAllAudio() {
    if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        const btn = document.getElementById('play-' + activePlayBeatId);
        if (btn) btn.textContent = '▶';
        activeAudio      = null;
        activePlayBeatId = null;
    }
}
