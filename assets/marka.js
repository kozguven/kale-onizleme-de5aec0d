/* Kale Grubu logosu (Serdar Bey 13.12.2026, kale/marka/). Koyu zeminde beyaz yazılı sürüm görünür. */
window.markaHtml = (extra = '') => `<span class="marka ${extra}"><img class="m-acik" src="${window.MARKA_YOL || ''}kale-logo.svg" alt="Kale"><img class="m-koyu" src="${window.MARKA_YOL || ''}kale-logo-beyaz.svg" alt="Kale"></span>`;
(() => { const s = document.currentScript && document.currentScript.src; if (s) window.MARKA_YOL = s.replace(/marka\.js(\?.*)?$/, ''); })();
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-marka]').forEach(e => { e.outerHTML = window.markaHtml(e.dataset.marka); }));
