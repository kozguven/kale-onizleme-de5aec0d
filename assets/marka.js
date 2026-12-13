/* Marka tek yerden değişir: MARKA_RESIM doldurulursa yazı yerine logo görünür. */
window.MARKA_YAZI = 'KALE';
window.MARKA_RESIM = '';
window.markaHtml = (extra = '') => `<span class="marka ${extra}">${window.MARKA_RESIM ? `<img src="${window.MARKA_RESIM}" alt="Kale">` : window.MARKA_YAZI}</span>`;
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-marka]').forEach(e => { e.outerHTML = window.markaHtml(e.dataset.marka); }));
