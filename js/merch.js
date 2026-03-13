'use strict';
const MERCH_PRODUCT = {
    name:        'VISIONARY VAULT JACKET',
    sku:         'BP-MRC-001',
    run:         'Limited Run · No. 001–050',
    price:       180,
    currency:    'AUD',
    sizes:       ['XS', 'S', 'M', 'L', 'XL'],
    desc:        'Oversized deadstock canvas. Hand-numbered tag. Minimal garment dyeing. Each unit is an edition. 50 exist.',
    imageUrl:    '',
    inquiryUrl:  'mailto:merch@boypersia.com',
    stripeBtnId: '',   /* Paste Stripe Buy Button ID here when ready */
};

let selectedSize = null;

function renderMerch() {
    const wrap = document.getElementById('merch-product');
    if (!wrap) return;
    const sizeHTML = MERCH_PRODUCT.sizes.map(s =>
        `<button class="merch-size-btn" data-size="${s}" onclick="selectSize('${s}')">${s}</button>`
    ).join('');
    const imgHTML = MERCH_PRODUCT.imageUrl
        ? `<img class="merch-img" src="${MERCH_PRODUCT.imageUrl}" alt="${MERCH_PRODUCT.name}">`
        : `<div class="merch-img-placeholder"><span>GARMENT<br>FORTHCOMING</span></div>`;

    wrap.innerHTML = `
        <div class="merch-img-col">${imgHTML}</div>
        <div class="merch-info-col">
            <div class="merch-sku">${MERCH_PRODUCT.sku}</div>
            <div class="merch-name">${MERCH_PRODUCT.name}</div>
            <div class="merch-run">${MERCH_PRODUCT.run}</div>
            <div class="merch-desc">${MERCH_PRODUCT.desc}</div>
            <div class="merch-price">$${MERCH_PRODUCT.price} ${MERCH_PRODUCT.currency}</div>
            <div class="merch-sizes">${sizeHTML}</div>
            <div class="merch-size-err" id="merch-size-err"></div>
            <button class="merch-cta-btn" onclick="handleMerchCTA()">
                Pre-Order This Piece →
            </button>
            <div class="merch-footnote">Inquiries: <a href="${MERCH_PRODUCT.inquiryUrl}">merch@boypersia.com</a></div>
        </div>`;
}

function selectSize(size) {
    selectedSize = size;
    document.querySelectorAll('.merch-size-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === size);
    });
    const err = document.getElementById('merch-size-err');
    if (err) err.textContent = '';
}

function handleMerchCTA() {
    if (!selectedSize) {
        const err = document.getElementById('merch-size-err');
        if (err) err.textContent = 'Select a size first';
        return;
    }
    if (MERCH_PRODUCT.stripeBtnId) {
        /* Stripe Buy Button — activate when ready */
        return;
    }
    const subject = encodeURIComponent(`Pre-Order: ${MERCH_PRODUCT.sku} — Size ${selectedSize}`);
    const body    = encodeURIComponent(`Hi,\n\nI'd like to pre-order the ${MERCH_PRODUCT.name}.\n\nSize: ${selectedSize}\nSKU: ${MERCH_PRODUCT.sku}\n\nPlease let me know next steps.\n`);
    window.location.href = `mailto:merch@boypersia.com?subject=${subject}&body=${body}`;
}
