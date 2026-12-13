/* Temsili görseller (SVG) ve simgeler. Gerçek ürün fotoğrafları Kale'den gelince yerini alır. */
window.IK = (() => {
  const p = {
    ev: 'M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10',
    liste: 'M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z',
    qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-4M14 18v2',
    servis: 'M14.7 6.3a4 4 0 0 0-5 5L4 17l3 3 5.7-5.7a4 4 0 0 0 5-5l-2.4 2.4-2.3-.7-.7-2.3z',
    kisi: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
    zil: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
    ara: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
    kamera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
    konum: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    sag: 'M9 5l7 7-7 7',
    geri: 'M15 5l-7 7 7 7',
    tik: 'M5 12l5 5 9-10',
    arti: 'M12 5v14M5 12h14',
    kapat: 'M6 6l12 12M18 6L6 18',
    dosya: 'M7 3h7l5 5v13H7zM14 3v5h5',
    video: 'M4 6h11v12H4zM15 10l5-3v10l-5-3',
    sohbet: 'M4 5h16v11H9l-5 4z',
    yz: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
    tel: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z',
    uyari: 'M12 4l9 16H3zM12 10v4M12 17v.5',
    firma: 'M4 20V6l8-3v17M12 9l8 3v8M7 9h2M7 13h2M7 17h2',
    pasta: 'M4 7h6l2 2h8v10H4z',
    gonder: 'M4 12l16-8-6 16-3-7z',
    ayar: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2M18 12h2M12 4v2M12 18v2'
  };
  return (n, s = 22) => `<svg class="ik" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p[n] || ''}"/></svg>`;
})();

window.GORSEL = (() => {
  let c = 0;
  const kr = '#C9CDD1', kl = '#5B6066';
  const sv = (w, h, ic, par = 'meet') => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid ${par}" role="img" aria-label="Temsili ürün görseli" xmlns="http://www.w3.org/2000/svg">${ic}</svg>`;
  const noise = (id, f, a) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" seed="${c}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${a} 0"/></filter>`;
  function karo(u) {
    const id = 'n' + (++c), t = u.ton, W = 120, H = 120;
    let ic = `<rect width="${W}" height="${H}" fill="${t}"/>`;
    if (u.gt === 'beton' || u.gt === 'koyu') ic += `<defs>${noise(id, '.02 .06', u.gt === 'koyu' ? 1.4 : 1.1)}</defs><rect width="${W}" height="${H}" filter="url(#${id})" opacity=".55"/><rect width="${W}" height="${H}" filter="url(#${id})" opacity=".25" transform="scale(1.3) translate(-10 -6)"/>`;
    if (u.gt === 'damar') ic += `<path d="M-5 30C25 38 40 10 70 36S105 52 130 40" stroke="#9AA0A6" stroke-width="1.6" fill="none"/><path d="M10 -5C30 30 55 55 50 90S80 120 90 130" stroke="#B9BEC3" stroke-width="2.4" fill="none"/><path d="M60 60C85 70 100 95 125 90" stroke="#A8ADB2" stroke-width=".9" fill="none"/><path d="M0 90C20 80 35 95 55 80" stroke="#C7CBCF" stroke-width="1.2" fill="none"/>`;
    if (u.gt === 'mese') { const cols = ['#B08A62', '#A87F57', '#B9946B', '#A27852', '#B38D66', '#AA8259']; ic = cols.map((k, i) => `<rect x="${i * 20}" width="20" height="120" fill="${k}"/>`).join('') + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 20 + 5} 0C${i * 20 + 8} 40 ${i * 20 + 2} 80 ${i * 20 + 7} 120M${i * 20 + 13} 0C${i * 20 + 10} 50 ${i * 20 + 16} 90 ${i * 20 + 12} 120" stroke="#8C6843" stroke-width=".7" fill="none" opacity=".7"/>`).join(''); }
    if (u.gt === 'mavi') ic += `<polygon points="0,0 52,0 0,52" fill="#fff" opacity=".16"/><polygon points="70,0 82,0 0,82 0,70" fill="#fff" opacity=".1"/>`;
    const ky = u.gt === 'mese' ? '' : (u.gt === 'mavi' ? '<path d="M0 40H120M0 80H120M60 0V120" stroke="#E8EAEC" stroke-width="1.6"/>' : '<path d="M60 0V120M0 60H120" stroke="#E8EAEC" stroke-width="1.4"/>');
    return sv(W, H, ic + ky, 'slice');
  }
  function torba(u) {
    const bant = u.ton, iki = u.gt === 'torba2';
    const govde = (x, w, y) => `<path d="M${x + 6} ${y} Q${x + w / 2} ${y - 9} ${x + w - 6} ${y} L${x + w} ${y + 92} Q${x + w / 2} ${y + 100} ${x} ${y + 92} Z" fill="#F3F4F5" stroke="${kl}" stroke-width="1.5"/><path d="M${x + 6} ${y} Q${x + w / 2} ${y - 9} ${x + w - 6} ${y} L${x + w - 4} ${y + 14} Q${x + w / 2} ${y + 6} ${x + 4} ${y + 14} Z" fill="#E1E3E6" stroke="${kl}" stroke-width="1"/><rect x="${x + 2}" y="${y + 36}" width="${w - 4}" height="26" fill="${bant}"/><text x="${x + w / 2}" y="${y + 54}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="${w > 60 ? 19 : 14}" fill="#fff">Kalekim</text><text x="${x + w / 2}" y="${y + 80}" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="11" fill="#1A1825">${u.sinif}</text>`;
    return sv(120, 140, `<rect width="120" height="140" fill="#E9EBED"/><rect y="124" width="120" height="16" fill="#D8DBDE"/>` + (iki ? govde(8, 56, 22) + govde(68, 46, 36) : govde(20, 80, 22)));
  }
  function kova(u) { return sv(120, 140, `<rect width="120" height="140" fill="#E9EBED"/><rect y="124" width="120" height="16" fill="#D8DBDE"/><path d="M26 44h68l-6 78H32z" fill="#F3F4F5" stroke="${kl}" stroke-width="1.5"/><rect x="22" y="36" width="76" height="12" rx="3" fill="#E1E3E6" stroke="${kl}" stroke-width="1.5"/><rect x="29" y="68" width="62" height="28" fill="${u.ton}"/><text x="60" y="87" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="16" fill="#fff">Kalekim</text><text x="60" y="110" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="11" fill="#1A1825">Derz dolgusu</text>`); }
  const bg = '<rect width="120" height="140" fill="#E9EBED"/>';
  const kromlu = (d, extra = '') => `<g fill="${kr}" stroke="${kl}" stroke-width="1.5" stroke-linejoin="round">${d}</g>${extra}`;
  const gorselTablo = {
    'lavabo-bat': () => sv(120, 140, bg + '<rect y="116" width="120" height="24" fill="#D8DBDE"/>' + kromlu('<rect x="40" y="98" width="40" height="18" rx="3"/><path d="M50 98V60h20v38z"/><path d="M60 62C60 40 78 34 92 42V52C80 46 72 52 70 62z"/>') + `<path d="M52 56L36 44" stroke="${kl}" stroke-width="5" stroke-linecap="round"/>`),
    'banyo-bat': () => sv(120, 140, bg + '<rect y="16" width="120" height="108" fill="#DADDE0"/><path d="M0 60H120M0 100H120M40 16V124M80 16V124" stroke="#E8EAEC" stroke-width="1.2"/>' + kromlu('<rect x="22" y="56" width="76" height="18" rx="8"/><rect x="28" y="40" width="14" height="18" rx="3"/><rect x="78" y="40" width="14" height="18" rx="3"/><path d="M52 74v18h16V74z"/><rect x="46" y="92" width="28" height="8" rx="3"/>') + `<path d="M28 36h14M78 36h14" stroke="${kl}" stroke-width="5" stroke-linecap="round"/><path d="M20 112h80" stroke="#C23F1D" stroke-width="1.4"/><path d="M20 108v8M100 108v8" stroke="#C23F1D" stroke-width="1.4"/><text x="60" y="130" text-anchor="middle" font-size="10" font-family="Barlow" fill="#1A1825">15 cm</text>`),
    'mutfak-bat': () => sv(120, 140, bg + '<rect y="116" width="120" height="24" fill="#D8DBDE"/>' + `<g fill="#4A4E54" stroke="#1A1825" stroke-width="1.5" stroke-linejoin="round"><rect x="38" y="100" width="34" height="16" rx="3"/><path d="M48 100V52C48 22 94 18 98 52V62H88V54C84 34 58 36 58 56V100z"/><rect x="82" y="60" width="22" height="9" rx="3"/></g><path d="M64 96L84 82" stroke="#1A1825" stroke-width="5" stroke-linecap="round"/>`),
    klozet: () => sv(120, 140, bg + '<rect x="0" y="0" width="30" height="140" fill="#DADDE0"/><rect y="124" width="120" height="16" fill="#D8DBDE"/>' + `<g fill="#F7F7F5" stroke="${kl}" stroke-width="1.6" stroke-linejoin="round"><path d="M30 66H92C104 66 108 78 102 90C96 102 84 104 70 102H46C38 100 34 90 30 80z"/><path d="M34 56h54c6 0 8 6 4 10H34z" fill="#EDEEEF"/></g><path d="M30 80v-14" stroke="${kl}" stroke-width="1.6"/><path d="M52 124V104M88 124v-34" stroke="#C23F1D" stroke-width="1.2" stroke-dasharray="3 3"/>`),
    rezervuar: () => sv(120, 140, bg + '<rect y="124" width="120" height="16" fill="#D8DBDE"/>' + `<g fill="none" stroke="${kl}" stroke-width="3" stroke-linejoin="round"><path d="M26 124V14M94 124V14M26 14H94"/></g><rect x="38" y="24" width="44" height="46" rx="4" fill="#CBD0D4" stroke="${kl}" stroke-width="1.6"/><rect x="48" y="36" width="24" height="12" rx="3" fill="#F1F2F3" stroke="${kl}" stroke-width="1.2"/><rect x="40" y="82" width="40" height="22" rx="3" fill="#E4E6E8" stroke="${kl}" stroke-width="1.2"/><path d="M34 104h52" stroke="#C23F1D" stroke-width="1.4"/>`),
    lavabo: () => sv(120, 140, bg + '<rect y="120" width="120" height="20" fill="#D8DBDE"/>' + `<rect x="14" y="76" width="92" height="44" fill="#DFE1E4" stroke="${kl}" stroke-width="1.5"/><path d="M60 76v44" stroke="${kl}" stroke-width="1.2"/><path d="M14 76h92v-6H14z" fill="#C7CBCF" stroke="${kl}" stroke-width="1.2"/><path d="M20 70c0-18 14-24 40-24s40 6 40 24z" fill="#F7F7F5" stroke="${kl}" stroke-width="1.6"/><path d="M60 46V30M60 30h12" stroke="${kl}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M110 76v-34M106 42h8" stroke="#C23F1D" stroke-width="1.2"/>`)
  };
  function gorsel(u, hero) {
    const f = hero && u.mekan ? u.mekan : u.foto, kap = (hero && u.mekan) || u.g === 'seramik';
    if (f) return `<img src="../assets/urun/${f}" alt="${(u.ad || 'Ürün').replace(/"/g, '')}" loading="lazy" style="width:100%;height:100%;object-fit:${kap ? 'cover' : 'contain'};background:#fff;display:block">`;
    if (['beton', 'koyu', 'damar', 'mese', 'mavi'].includes(u.gt)) return karo(u);
    if (u.gt === 'torba' || u.gt === 'torba2') return torba(u);
    if (u.gt === 'kova') return kova(u);
    return gorselTablo[u.gt]();
  }
  /* Asma klozet + gömme rezervuar montaj şeması (örnek değerler) */
  function sema() {
    const t = (x, y, s, a = 'middle', f = '#1A1825') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Barlow" font-size="11.5" fill="${f}">${s}</text>`;
    const ok = (x, y1, y2) => `<g stroke="#C23F1D" stroke-width="1.3" fill="none"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><path d="M${x - 3} ${y1 - 6}L${x} ${y1}L${x + 3} ${y1 - 6}M${x - 3} ${y2 + 6}L${x} ${y2}L${x + 3} ${y2 + 6}"/></g>`;
    return `<svg viewBox="0 0 360 380" role="img" aria-label="Asma klozet ve gömme rezervuar montaj şeması, örnek değerlerle" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="tara" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#B9BDC2" stroke-width="1.4"/></pattern></defs>
<rect width="360" height="380" fill="#fff"/>
<rect x="150" y="30" width="26" height="310" fill="url(#tara)" stroke="#6A7078"/>${t(163, 22, 'Duvar', 'middle', '#6A7078')}
<line x1="20" y1="340" x2="350" y2="340" stroke="#1A1825" stroke-width="2"/>${t(330, 358, 'Bitmiş zemin', 'end', '#6A7078')}
<g stroke="#5B6066" stroke-width="3" fill="none"><path d="M176 330V71M262 330V71M176 71H262"/></g>
<rect x="188" y="82" width="62" height="74" rx="4" fill="#CBD0D4" stroke="#5B6066" stroke-width="1.5"/>${t(219, 123, 'Rezervuar', 'middle')}
<rect x="266" y="78" width="26" height="22" rx="4" fill="#fff" stroke="#1A1825" stroke-width="1.4"/>${t(266, 114, 'Kumanda', 'start')}
<path d="M176 242h92c30 0 46 14 46 34v6c0 12-12 18-26 18h-112z" fill="#F7F7F5" stroke="#5B6066" stroke-width="1.6"/>${t(262, 272, 'Asma klozet', 'middle')}
<g stroke="#1A1825" stroke-width="2.4"><line x1="176" y1="287" x2="300" y2="287"/></g><circle cx="176" cy="287" r="4" fill="#fff" stroke="#1A1825" stroke-width="1.6"/>${t(226, 300, 'tij', 'middle', '#6A7078')}
<line x1="124" y1="242" x2="176" y2="242" stroke="#C23F1D" stroke-dasharray="3 3"/><line x1="324" y1="287" x2="344" y2="287" stroke="#C23F1D" stroke-dasharray="3 3"/><line x1="292" y1="89" x2="344" y2="89" stroke="#C23F1D" stroke-dasharray="3 3"/>
${ok(130, 340, 242)}${t(122, 290, '40 ile 43 cm', 'end')}${t(122, 304, 'klozet üst kenarı', 'end', '#6A7078')}
${ok(344, 340, 287)}${t(338, 322, '22 cm', 'end')}${t(338, 334, 'tij ekseni', 'end', '#6A7078')}
${ok(344, 340, 89)}${t(338, 190, '100 ile 110 cm', 'end')}${t(338, 204, 'panel merkezi', 'end', '#6A7078')}
${t(244, 62, 'Taşıyıcı 116 ile 123,5 cm', 'middle', '#6A7078')}
</svg>`;
  }
  return { gorsel, sema };
})();
