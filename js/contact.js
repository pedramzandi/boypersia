'use strict';
const CONTACT_SUBJECTS = {
    booking: 'Booking Inquiry — boypersia',
    press:   'Press / PR Inquiry — boypersia',
    collab:  'Collaboration Inquiry — boypersia',
    licensing: 'Licensing Inquiry — boypersia',
    other:   'General Inquiry — boypersia',
};

function updateContactSubject() {
    const role = document.getElementById('contact-role');
    const subj = document.getElementById('contact-subject');
    if (role && subj) subj.value = CONTACT_SUBJECTS[role.value] || CONTACT_SUBJECTS.other;
}

function handleContactSubmit(e) {
    e.preventDefault();
    const form  = e.target;
    const name  = (document.getElementById('contact-name')  || {}).value || '';
    const email = (document.getElementById('contact-email') || {}).value || '';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const emailInp = document.getElementById('contact-email');
    if (!emailOk) {
        if (emailInp) { emailInp.classList.add('err'); setTimeout(() => emailInp.classList.remove('err'), 2200); }
        return;
    }
    const data = new FormData(form);
    fetch('/', { method: 'POST', body: data }).catch(() => {});
    const submitBtn = form.querySelector('.contact-submit-btn');
    const formBody  = document.getElementById('contact-form-body');
    const success   = document.getElementById('contact-success');
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sent ✓'; }
    if (formBody)  { formBody.style.display  = 'none'; }
    if (success)   { success.style.display   = 'block'; }
}
