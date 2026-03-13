'use strict';
const DEFAULT_SHOWS = [
    { id:'sh001', date:'2026 — TBA', city:'Melbourne', venue:'TBA', note:'Debut headline', ticketUrl:'', status:'soon' },
    { id:'sh002', date:'2026 — TBA', city:'Sydney',    venue:'TBA', note:'',               ticketUrl:'', status:'tba'  },
    { id:'sh003', date:'2026 — TBA', city:'Brisbane',  venue:'TBA', note:'',               ticketUrl:'', status:'tba'  },
];

function renderShows() {
    const list = document.getElementById('shows-list');
    if (!list) return;
    list.innerHTML = '';
    DEFAULT_SHOWS.forEach(show => {
        const row = document.createElement('div');
        row.className = 'show-row';
        const ticketBtn = show.ticketUrl
            ? `<a class="show-ticket-btn" href="${show.ticketUrl}" target="_blank" rel="noopener">Tickets →</a>`
            : `<span class="show-ticket-tba">TBA</span>`;
        row.innerHTML = `
            <div class="show-date">${show.date}</div>
            <div class="show-city">${show.city}</div>
            <div class="show-venue">${show.venue}${show.note ? ' <span class="show-note">— '+show.note+'</span>' : ''}</div>
            <div class="show-actions">
                ${ticketBtn}
                <button class="show-rsvp-btn" onclick="openRSVP('${show.id}','${show.city}','${show.date}')">RSVP</button>
            </div>`;
        list.appendChild(row);
    });
}

let activeShowId = null;
function openRSVP(showId, city, date) {
    activeShowId = showId;
    const overlay = document.getElementById('rsvp-overlay');
    if (!overlay) return;
    document.getElementById('rsvp-show-label').textContent = city + ' · ' + date;
    document.getElementById('rsvp-email-inp').value = '';
    document.getElementById('rsvp-success').style.display = 'none';
    document.getElementById('rsvp-form-wrap').style.display = 'block';
    const hiddenShow = document.getElementById('rsvp-show-hidden');
    if (hiddenShow) hiddenShow.value = showId + ' — ' + city + ' ' + date;
    overlay.classList.add('open');
}
function closeRSVP() {
    const overlay = document.getElementById('rsvp-overlay');
    if (overlay) overlay.classList.remove('open');
    activeShowId = null;
}
function submitRSVP(e) {
    e.preventDefault();
    const email = document.getElementById('rsvp-email-inp').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    const data = new FormData(e.target);
    fetch('/', { method: 'POST', body: data }).catch(() => {});
    document.getElementById('rsvp-form-wrap').style.display = 'none';
    document.getElementById('rsvp-success').style.display  = 'block';
    setTimeout(closeRSVP, 3000);
}
