(() => {
'use strict';
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const az = matchMedia('(prefers-reduced-motion:reduce)').matches;
const { TL, u: UR } = K;
const IZIN0 = () => ({ kvkk: false, konum: false, yz: false, dg: false, sms: false, eposta: false, push: false });
const IZIN_ORNEK = () => ({ ...IZIN0(), kvkk: true, konum: true, yz: true, dg: true });
const BAYI = ['Örnek Yapı Market, Kartal', 'Örnek Seramik Dünyası, Maltepe', 'Örnek Banyo Merkezi, Pendik', 'Hatırlamıyorum'];
const BAYILER = [['Örnek Yapı Market', 'Kartal', '1,2 km', '0216 555 11 11'], ['Örnek Seramik Dünyası', 'Maltepe', '3,4 km', '0216 555 12 12'], ['Örnek Banyo Merkezi', 'Pendik', '6,1 km', '0216 555 13 13']];
const SA0 = () => ({ adres: 'Atalar Mah. Gül Sk. No 12', kat: 'Kat 3, Daire 6', not: '', tarih: '2026-11-02', bayi: BAYI[0], seri: '', fatura: false });
const GUNLER = ['Pazartesi 14 Aralık', 'Salı 15 Aralık', 'Çarşamba 16 Aralık'], ARALIK = ['09:00 ile 13:00', '13:00 ile 17:00'];
const slotMetin = i => `${GUNLER[Math.floor(i / 2)]}, ${ARALIK[i % 2]}`;
const GARANTI_NOT = 'Garanti içi işi Kale öder, garanti dışı işi siz ödersiniz; tutar işlemden önce bildirilir. Garanti durumunu servis, ürünü yerinde inceledikten sonra belirler.';
const tarihTR = d => d ? d.split('-').reverse().join('.') : 'Girilmedi';
const fiyatAcik = () => { try { return localStorage.getItem('kale_fiyat') !== 'kapali'; } catch (_) { return true; } };
const S = { mt: { m2: 20, j: 3, kal: {}, ew: 60, eb: 60, kk: 8, renk: {} }, uye: null, tip: null, f: { tur: 'bireysel' }, izin: IZIN0(), sa: SA0(), rd: [], yorum: '', yigin: [], cur: ['acilis', ''], sv: null, svUrun: 'v2', ariza: 0, medya: { foto: false, video: false }, yzAcik: true, konum: '', secNokta: null, qr: 'v1', q: '', gecmis: [] };
const ekr = $('#ekran'), sek = $('#sekme');
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tipAd = id => (K.tipler.find(t => t.id === id) || {}).ad || '';
const foto = (k) => {
  const ic = k === 'belge' ? '<rect width="80" height="80" fill="#EEF0F2"/><rect x="20" y="10" width="40" height="60" fill="#fff" stroke="#5B6066" stroke-width="2"/><path d="M28 24h24M28 34h24M28 44h16" stroke="#9AA0A6" stroke-width="3"/>' : k === 'klozet' ? '<rect width="80" height="80" fill="#D3D6DA"/><rect width="22" height="80" fill="#C4C8CC"/><rect y="62" width="80" height="18" fill="#B9BDC2"/><path d="M22 34h38c10 0 14 8 10 16s-12 8-22 8H22z" fill="#F7F7F5" stroke="#5B6066" stroke-width="2"/><path d="M52 52c-3 6-3 9 0 9s3-3 0-9z" fill="#4A8FD0"/><path d="M44 58c-3 6-3 9 0 9s3-3 0-9z" fill="#4A8FD0"/>' : k === 'klozet2' ? '<rect width="80" height="80" fill="#C9CDD1"/><rect x="14" y="10" width="52" height="34" rx="4" fill="#E4E6E8" stroke="#5B6066" stroke-width="2"/><rect x="28" y="20" width="24" height="12" rx="3" fill="#fff" stroke="#5B6066"/><path d="M40 50v10" stroke="#4A8FD0" stroke-width="4" stroke-linecap="round"/><path d="M40 66c-3 5-3 8 0 8s3-3 0-8z" fill="#4A8FD0"/>' : k === 'video'
    ? '<rect width="80" height="80" fill="#6C727A"/><rect x="0" y="50" width="80" height="30" fill="#4B5057"/><path d="M34 28l18 12-18 12z" fill="#fff"/>'
    : k === 'yakin'
      ? '<rect width="80" height="80" fill="#C9CDD1"/><circle cx="40" cy="40" r="26" fill="#A9AEB4"/><path d="M40 20v22" stroke="#5B6066" stroke-width="9" stroke-linecap="round"/><path d="M40 52c-6 8-6 12 0 12s6-4 0-12z" fill="#4A8FD0"/><path d="M52 60c-4 6-4 9 0 9s4-3 0-9z" fill="#4A8FD0"/>'
      : '<rect width="80" height="80" fill="#D3D6DA"/><rect y="56" width="80" height="24" fill="#B9BDC2"/><rect x="22" y="14" width="22" height="40" rx="4" fill="#C9CDD1" stroke="#5B6066" stroke-width="2"/><path d="M44 22h14v8" stroke="#5B6066" stroke-width="5" fill="none"/><path d="M33 56c-5 8-5 12 0 12s5-4 0-12z" fill="#4A8FD0"/><path d="M47 62c-4 6-4 9 0 9s4-3 0-9z" fill="#4A8FD0"/>';
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${ic}</svg>`;
};
const toast = (m, sure = 2400) => { const b = $('#bildirim'); b.textContent = m; b.classList.add('goster'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('goster'), sure); };
const adHarf = () => ((S.f.ad || 'Ayşe Demir').trim()[0] || 'K').toUpperCase();

const sade = s => s.trim().toLocaleLowerCase('tr').replaceAll('ı', 'i').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('×', 'x');
const adim = (no, toplam, ad) => `<div class="asama"><div><b>${ad}</b><span>Adım ${no} / ${toplam}</span></div><div class="adim" aria-hidden="true">${Array.from({length: toplam}, (_, i) => `<i class="${i < no ? 'on' : ''}"></i>`).join('')}</div></div>`;
const demolar = () => `<div class="demo-sec"><b>Servis demosunu oynat</b><div class="iki">
  <button class="btn ikinci kucuk" data-act="demoK" aria-label="Servis demosunu oynat, gömme rezervuar">Gömme rezervuar</button>
  <button class="btn ikinci kucuk" data-act="demoB" aria-label="Servis demosunu oynat, batarya">Batarya</button></div></div>`;
const konumAra = () => {
  const q = sade(S.konum);
  if (!q) return K.yakin('Kartal');
  const kelimeler = q.split(/[^a-z]+/);
  const yer = K.servisler.find(x => [x.ilce, x.il].some(ad => kelimeler.includes(sade(ad))));
  if (!yer || !['İstanbul', 'Adana', 'Mersin', 'Hatay'].includes(yer.il)) return [];
  return K.yakin(yer.il.toLocaleLowerCase('tr'));
};
function noktalar() {
  const l = konumAra();
  if (!l.length) return `<p class="not" role="status">Bu konum için örnek mesafe yok. İstanbul, Adana, Mersin veya Hatay yazın ya da Konumum’u seçin.</p>`;
  return `<p class="ipucu">En yakın üç servis (örnek). Devam etmek için birini seçin.</p>
    ${l.map((s, i) => `<button class="nokta ${S.secNokta === s.id ? 'on' : ''}" aria-pressed="${S.secNokta === s.id}" data-act="nokta:${s.id}"><div><b>${s.ad}</b><span>${s.ilce}, ${s.il}<br>Ortalama çözüm süresi (örnek) ${s.sure}</span></div><em>${String(s.km).replace('.', ',')} km${!i ? '<small>En yakın</small>' : ''}${S.secNokta === s.id ? '<small>Seçildi</small>' : ''}</em></button>`).join('')}`;
}

/* ---------- ekranlar ---------- */
const sat = (a, b) => `<tr><td>${e(a)}</td><td>${e(b)}</td></tr>`;
const ust = (b, geri = true, sag = '') => `<div class="ust">${geri ? `<button class="ib" data-geri aria-label="Geri">${IK('geri')}</button>` : ''}<h2>${b}</h2>${sag}</div>`;
const urSatir = x => `<button class="ur" data-git="urun:${x.id}"><div class="g">${GORSEL.gorsel(x)}</div><div><b>${e(x.ad)}</b><span>${e(x.ebat)}${x.seri ? ', ' + e(x.seri) : ''}</span>${fiyatAcik() ? `<div class="fy">${TL(x.fiyat)}<small> / ${x.birim}, liste fiyatı, örnek</small></div>` : ''}</div></button>`;

function urunListe(sec) {
  const liste = K.urunler.filter(x => (sec === 'hepsi' || x.g === sec) && sade([x.ad, x.kod, x.ebat].join(' ')).includes(sade(S.q)));
  return liste.map(urSatir).join('') || `<p class="not" role="status">Ürün bulunamadı. Ürün kodunu veya ölçüyü deneyin.</p><button class="btn ikinci" data-act="temizle">Tüm ürünleri göster</button>`;
}
const ebatCm = x => { const m = String(x.ebat).match(/(\d+)\s*[×x]\s*(\d+)/); return m ? [+m[1], +m[2]] : [60, 60]; };
const sayi = v => Number(String(v).replace(',', '.'));
const tr1 = n => String(Math.round(n * 100) / 100).replace('.', ',');
function mtHesap(x) {
  const H = K.hesap, m = S.mt, f = 1 + H.fire, m2 = sayi(m.m2);
  const seramik = x.g === 'seramik';
  const [en, boy] = seramik ? ebatCm(x) : [sayi(m.ew), sayi(m.eb)];
  const kal = seramik ? (m.kal[x.id] ?? H.kalinlik[x.id] ?? 8) : sayi(m.kk), j = sayi(m.j);
  if (!(m2 > 0) || !(en > 0) || !(boy > 0) || !(kal > 0) || !(j > 0)) return null;
  const dk = ((en * 10 + boy * 10) / (en * 10 * boy * 10)) * kal * j * H.derz.yog;
  const pk = Math.max(1, Math.ceil(m2 * dk * f / H.derz.kg));
  let y = null;
  if (seramik) { const yy = UR(K.yapSeviye[x.yap].k), t = H.yap[yy.id], ort = (t.min + t.max) / 2; y = { u: yy, t, ort, adet: Math.max(1, Math.ceil(m2 * ort * f / t.kg)) }; }
  return { m2, en, boy, kal, j, dk, pk, y };
}
function mtSonuc(x, mod) {
  const h = mtHesap(x);
  if (!h) return '<p class="mt-son">Geçerli değerler yazın (metraj, ölçüler sıfırdan büyük olmalı).</p>';
  const H = K.hesap, mm = tr1(h.m2);
  const ana = x.g === 'seramik'
    ? `<b>${mm} m² için önerilen:</b> ${h.y.adet} ${h.y.t.birim} <b>${e(h.y.u.ad)}</b> (${h.y.t.amb}), ${h.pk} paket <b>${H.derz.ad}</b> derz dolgu (${H.derz.kg} kg)`
    : `<b>${mm} m², ${h.en}×${h.boy} cm karo için:</b> ${h.pk} paket <b>${H.derz.ad}</b> derz dolgu (${H.derz.kg} kg)`;
  const kisa = `<p class="mt-son">${ana}</p>`;
  if (mod === 'kisa') return kisa + `<small>Fire payı %${H.fire * 100} dahil, yukarı yuvarlandı. Derz miktarı örnek formüldür.</small>`;
  return kisa + `<ul class="mt-not">${x.g === 'seramik' ? `<li>Yapıştırıcı: kalekim.com ürün sayfasında ortalama ${tr1(h.y.t.min)} ile ${tr1(h.y.t.max)} kg/m² yazar; hesapta orta değer ${tr1(h.y.ort)} kg/m² kullanıldı.</li>` : ''}
    <li>Fire payı %${H.fire * 100} eklendi; torba ve paket sayısı yukarı yuvarlandı.</li>
    <li>Derz dolgu (örnek): ${tr1(h.dk)} kg/m². Karo ${h.en}×${h.boy} cm, kalınlık ${h.kal} mm${x.g === 'seramik' ? ' (örnek)' : ''}, derz ${h.j} mm. Kalekim'in hesaplayıcı formülü yayımlanmadığından standart örnek formül kullanıldı.</li></ul>
    <p class="not">Tüketim karo ebadı, mala dişi ve zemine göre değişir; kesin miktar Kalekim teknik föyünden.</p>`;
}
const mtGirdi = (ad, k, v, ek = '') => `<label class="alan"><span>${ad}</span><input type="number" inputmode="decimal" min="1" step="any" value="${v}" data-mt="${k}" ${ek}></label>`;
function mtKart(x, mod) {
  const m = S.mt, H = K.hesap;
  if (mod === 'kisa') return `<div class="oneri mtk"><h4>Metraj hesabı</h4><div class="satir-g">${mtGirdi('Metraj (m²)', 'm2', m.m2)}${x.g === 'kalekim' ? mtGirdi('Karo en (cm)', 'ew', m.ew) + mtGirdi('Karo boy (cm)', 'eb', m.eb) : ''}</div><div data-mtson="kisa">${mtSonuc(x, 'kisa')}</div>${x.g === 'kalekim' ? '' : `<button class="baglanti" data-git="urun:${x.id}|yap!">Ayrıntı ve derz rengi</button>`}</div>`;
  const seramik = x.g === 'seramik', [en, boy] = ebatCm(x);
  return `<div class="oneri mtk"><h4>Metraj hesabı</h4>${mtGirdi('Metraj (m²)', 'm2', m.m2)}
    ${seramik ? `<p class="ipucu" style="margin-bottom:8px">Karo ebadı ${en}×${boy} cm (ürün bilgisinden).</p>` : `<div class="satir-g">${mtGirdi('Karo en (cm)', 'ew', m.ew)}${mtGirdi('Karo boy (cm)', 'eb', m.eb)}</div>`}
    <div class="satir-g">${mtGirdi(seramik ? 'Karo kalınlığı (mm, örnek)' : 'Karo kalınlığı (mm)', 'kal', seramik ? (m.kal[x.id] ?? H.kalinlik[x.id] ?? 8) : m.kk)}<label class="alan"><span>Derz genişliği (mm)</span><select data-mt="j">${[1, 2, 3, 4, 5, 6].map(j => `<option ${+m.j === j ? 'selected' : ''}>${j}</option>`).join('')}</select></label></div>
    <div data-mtson="tam">${mtSonuc(x, 'tam')}</div></div>`;
}
function renkBlok(x) {
  const H = K.hesap, oner = H.renkEsle[x.id], sec = S.mt.renk[x.id] || oner || 'Beyaz';
  return `<h4>Derz rengi</h4><p>${oner ? `Ürününüze en yakın derz dolgu rengi: <b>${oner}</b> önerilir. Farklı bir renk isterseniz kendiniz değiştirebilirsiniz.` : 'Karonuza en yakın derz dolgu rengini seçin.'}</p>
    <p class="ipucu" style="margin:6px 0 10px">Seçiminiz: <b>${sec}</b></p>
    <div class="renkler" role="radiogroup" aria-label="Derz dolgu rengi">${H.renkler.map(r => `<button role="radio" aria-checked="${r[0] === sec}" class="${r[0] === sec ? 'on' : ''}" data-act="renkSec:${r[0]}"><i style="background:${r[1]}"></i>${r[0]}</button>`).join('')}</div>
    <p class="not" style="margin-top:10px">Renk adları Kalekim 2300 Fugaflex renk listesindendir (32 renk). Kutucuk tonları ekranda yaklaşık gösterilir (örnek); kesin renk için Kalekim renk kartelasına bakın.</p>`;
}
const grupGorsel = id => { const u = K.grup(id)[0]; return u.foto ? `<img src="../assets/urun/${u.foto}" alt="${u.ad.replace(/"/g, '')}" loading="lazy">` : GORSEL.gorsel(u); };
const E = {
  acilis() {
    return `<div class="acilis"><div class="hero">${`<img src="../assets/urun/seramik-2.jpg" alt="Calacatta Unique parlak porselen plaka, beyaz zemin ve ince damar">`}</div>${markaHtml()}<h1>Kale ürünleri ve servis</h1><p>Ürün bilgisi, montaj rehberi ve yetkili servis başvurusu bir arada.</p>
    <div class="alt">${demolar()}<button class="btn beyaz" data-git="tip:">Üye ol</button><button class="btn hat" data-act="giris">Giriş yap</button><button class="btn hat" data-act="goz">Üye olmadan göz at</button>
    <p class="aciklama">Ürünler Kale'nin sitesinden alınmıştır; fiyat ve kişi bilgileri örnektir.</p><a class="don" href="../index.html">Prototip girişine dön</a></div></div>`;
  },
  tip() {
    return `${ust('Hesap tipiniz')}<div class="sayfa">${adim(1, 4, 'Hesap tipi')}<p style="color:var(--g3)">Size uygun içerik ve kampanyalar için hesap tipinizi seçin.</p>
    ${K.tipler.map(t => `<button class="tip ${S.tip === t.id ? 'on' : ''}" data-act="tipSec:${t.id}"><div><b>${t.ad}</b><span>${t.acik}</span></div>${IK('sag', 18)}</button>`).join('')}</div>`;
  },
  form() {
    const t = S.tip, f = S.f;
    const al = (id, ad, ph, tip = 'text', ipucu = '') => `<label class="alan"><span>${ad}</span><input id="${id}" type="${tip}" value="${e(f[id] || '')}" placeholder="${ph}" data-f="${id}" ${['dg', 'oda'].includes(id) ? '' : 'required'}>${ipucu ? `<small>${ipucu}</small>` : ''}</label>`;
    let ek = '';
    if (t === 'mimar' || t === 'muteahhit') ek += `<div class="sec" role="group" aria-label="Bireysel mi kurumsal mı">${['bireysel', 'kurumsal'].map(x => `<button class="${f.tur === x ? 'on' : ''}" aria-pressed="${f.tur === x}" data-act="tur:${x}">${x === 'bireysel' ? 'Bireysel' : 'Kurumsal'}</button>`).join('')}</div>` + (f.tur === 'kurumsal' ? al('firma', 'Firma unvanı', 'Örnek Mimarlık Ltd. Şti.') + al('vergi', 'Vergi numarası', '10 haneli (örnek)') : al('oda', t === 'mimar' ? 'Oda sicil numarası' : 'Müteahhitlik belge no', 'İsteğe bağlı'));
    if (t === 'sef') ek += al('firma', 'Hangi firma bünyesinde çalışıyorsunuz?', 'Örnek: Örnek Yapı A.Ş.') + al('proje', 'Hangi proje / şantiye?', 'Örnek: Kartal projesi', 'text', 'Satış ekibimiz sizinle proje bazında iletişime geçer.');
    if (t === 'usta') ek += `<label class="alan"><span>Uzmanlık</span><select data-f="uz">${['Seramik ustası', 'Tesisat ustası', 'Kalfa, çok yönlü'].map(u => `<option ${f.uz === u ? 'selected' : ''}>${u}</option>`).join('')}</select></label>`;
    if (t === 'tali' || t === 'bayi') ek += al('firma', t === 'bayi' ? 'Bayi unvanı' : 'Bağlı olduğunuz bayi', 'Örnek: Örnek Yapı Market');
    return `${ust(tipAd(t))}<div class="sayfa">${adim(2, 4, 'Üyelik bilgileri')}
    ${al('ad', 'Ad soyad', 'Örnek: Ayşe Demir')}${al('dg', 'Doğum günü (isteğe bağlı)', '', 'date', 'İsteğe bağlı. Doğum günü iletisi yalnız izin verirseniz gönderilir.')}${al('sehir', 'Şehir', 'Örnek: İstanbul')}${ek}${al('tel', 'Cep telefonu', '05xx xxx xx xx', 'tel', 'Bu numaraya SMS ile doğrulama kodu gelir.')}
    <button class="btn" data-git="sms:">Doğrulama kodu gönder</button></div>`;
  },
  sms() {
    return `${ust('Telefonu doğrula')}<div class="sayfa">${adim(3, 4, 'SMS doğrulaması')}
    <p>${e(S.f.tel || '0532 555 12 34')} için 4 haneli örnek kod hazır.</p><div class="kod"><span>4</span><span>8</span><span>2</span><span>1</span></div>
    <p class="not">Prototipte SMS gönderilmez. Örnek kod otomatik dolduruldu.</p><div style="height:14px"></div><button class="btn" data-git="izin:">Doğrula</button><button class="btn ikinci" style="margin-top:10px" data-act="toast:Yeni kod gönderilecek (örnek)">Kodu tekrar gönder</button></div>`;
  },
  izin() {
    const ck = (k, b, a) => `<button class="onay ${S.izin[k] ? 'on' : ''}" data-act="izin:${k}" role="checkbox" aria-checked="${S.izin[k]}"><i>${S.izin[k] ? IK('tik', 16) : ''}</i><div><b>${b}</b><span>${a}</span></div></button>`;
    return `${ust('İzinleriniz')}<div class="sayfa">${adim(4, 4, 'Aydınlatma ve izinler')}
    <h3 class="izb">Zorunlu: aydınlatma metni</h3>
    <button class="baglanti" data-act="toast:Aydınlatma metni Kale'den gelecek (örnek bağlantı)">Aydınlatma metnini aç</button>
    ${ck('kvkk', 'Aydınlatma metnini okudum', 'Verilerimin üyelik ve servis amacıyla işlendiğini biliyorum. Bu bir açık rıza değildir.')}
    <h3 class="izb">Açık rıza, isteğe bağlı</h3><p class="ipucu" style="margin-bottom:8px">Her biri ayrıdır. Vermezseniz uygulama yine çalışır.</p>
    ${ck('konum', 'Konumum', 'Yakın servis ve bayiyi bulmak için konumumun kullanılmasına izin veriyorum.')}
    ${ck('yz', 'Fotoğraf ve video değerlendirmesi', 'Servis başvurusuna eklediğim fotoğraf ve videoların yapay zekâyla ön değerlendirilmesine izin veriyorum.')}
    ${ck('dg', 'Doğum günü', 'Doğum günümün kullanılmasına ve bana doğum günü iletisi gönderilmesine izin veriyorum.')}
    <h3 class="izb">Ticari ileti, isteğe bağlı</h3><p class="ipucu" style="margin-bottom:8px">Varsayılan kapalıdır. Seçimleriniz İYS'ye kaydedilir.</p>
    ${ck('sms', 'SMS', 'Kampanya ve yeni ürün iletileri SMS ile gelsin. İYS\'ye kaydedilir.')}
    ${ck('eposta', 'E-posta', 'Kampanya ve yeni ürün iletileri e-posta ile gelsin. İYS\'ye kaydedilir.')}
    ${ck('push', 'Uygulama bildirimi', 'Kampanya ve yeni ürün iletileri bildirim olarak gelsin. İYS\'ye kaydedilir.')}
    <p class="not" id="izin-not">Devam etmek için aydınlatma metnini okuduğunuzu işaretleyin. Ticari ileti izni vermezseniz kampanyalar yalnız uygulama içi bildirim kutusunda görünür. Servis bilgileri her durumda size ulaşır. Her izni Profil bölümünden değiştirebilirsiniz.</p><div style="height:14px"></div>
    <button class="btn" ${S.izin.kvkk ? '' : 'disabled'} data-act="uyeBitir" aria-describedby="izin-not">${PRO.includes(S.tip) ? 'Başvuruyu gönder' : 'Üyeliği tamamla'}</button></div>`;
  },
  basvuru() {
    const f = S.f, r = (k, v) => `<div class="satir"><span>${k}</span><b>${v}</b></div>`;
    return `<div class="sayfa" style="padding-top:36px"><div style="width:64px;height:64px;border-radius:50%;background:#DDF1E5;color:var(--ok);display:grid;place-items:center;margin-bottom:18px">${IK('tik', 32)}</div>
    <h2 style="font-size:32px;font-weight:700;line-height:1.15;margin:0 0 10px">Başvurunuz alındı</h2><p style="color:var(--g3)">Kale ekibi bilgilerinizi kontrol edip hesabınızı onaylayacak. Sonucu bildirim ve SMS ile size ileteceğiz.</p>
    <div style="margin:18px 0">${r('Hesap tipi', tipAd(S.tip))}${r('Ad soyad', e(f.ad || 'Ayşe Demir'))}${f.firma ? r('Firma', e(f.firma)) : ''}${f.proje ? r('Proje', e(f.proje)) : ''}${r('Durum', '<span class="rozet uy">Onay bekliyor</span>')}</div>
    ${S.tip === 'sef' || S.tip === 'muteahhit' ? '<p class="not">Firma ve proje bilginiz bölge satış ekibimize iletilecek; ekip sizinle proje için iletişime geçebilir.</p>' : ''}
    <div style="height:16px"></div><button class="btn" data-git="ana:">Uygulamaya göz at</button><button class="btn ikinci" style="margin-top:10px" data-act="onayla">Demo: onaylandı bildirimine geç</button></div>`;
  },
  ana() {
    const ad = S.uye ? (S.f.ad || 'Ayşe Demir').trim().split(' ')[0] : '';
    return `<div class="ust">${markaHtml()}<span style="flex:1"></span><button class="ib" data-git="bildirim:" aria-label="Bildirimler">${IK('zil')}<i class="sayi">3</i></button></div>
    <div class="sayfa"><p style="font-size:26px;font-weight:700;line-height:1.15;margin:6px 0 12px">${ad ? 'Merhaba ' + e(ad) : 'Hoş geldiniz'}</p>
    ${S.onay === 'bekliyor' ? `<button class="not uy" style="display:block;width:100%;text-align:left;margin-bottom:10px" data-git="basvuru:"><b>Başvurunuz inceleniyor.</b> Onaylanınca bildirim alacaksınız.</button>` : ''}<button class="ara" data-git="katalog:hepsi">${IK('ara', 20)}<span>Ürün, kod ya da ölçü ara</span></button>
    <div class="kisa"><button data-git="karekod:">${IK('qr')}Karekod okut</button><button data-act="servisBasla">${IK('servis')}Servis başvurusu</button></div>
    <h3>Ürün grupları</h3><div class="gruplar">${K.gruplar.map(g => `<button class="grup" data-git="katalog:${g.id}"><div class="g">${grupGorsel(g.id)}</div><div><b>${g.ad}</b><span>${g.alt}</span></div></button>`).join('')}</div>
    <div class="kamp"><h4>Gömme rezervuar sistemi</h4><p>Teknik çizimi ve montaj rehberi ürün sayfasında.</p><button class="btn" data-git="urun:v2">Ürüne bak</button><div class="ar" aria-hidden="true">${GORSEL.gorsel(UR('v2'))}</div></div>
    <h3>Montaj rehberi</h3><button class="ur" data-git="urun:v1|montaj"><div class="g">${GORSEL.gorsel(UR('v1'))}</div><div><b>Asma klozet ve gömme rezervuar</b><span>Şema, adımlar, doğru alet ve sık yapılan hatalar</span></div></button></div>`;
  },
  katalog(p) {
    const sec = p || 'hepsi';

    return `${ust('Katalog', true)}<div class="sayfa" style="padding-bottom:8px"><label class="ara" style="cursor:text">${IK('ara', 20)}<input type="search" data-q value="${e(S.q)}" placeholder="Ürün, kod ya da ölçü ara" style="border:0;background:none;font:inherit;flex:1;min-height:44px;outline:0" aria-label="Ara"></label></div>
    <div class="cip" role="group" aria-label="Ürün grubu">${[{ id: 'hepsi', ad: 'Tümü' }, ...K.gruplar].map(g => `<button class="${sec === g.id ? 'on' : ''}" aria-pressed="${sec === g.id}" data-git="katalog:${g.id}!">${g.ad}</button>`).join('')}</div>
    <div class="liste" id="urunler">${urunListe(sec)}</div>`;
  },
  urun(p) {
    const [id, tabIn] = (p || 'v1').split('|'), x = UR(id);
    const yapOn = x.g === 'seramik' || x.g === 'kalekim';
    const tablar = [['teknik', 'Teknik bilgi'], ['montaj', 'Montaj']].concat(x.cizim ? [['cizim', 'Teknik çizim']] : [], yapOn ? [['yap', x.id === 'k5' ? 'Derz hesabı' : 'Uygun yapıştırıcı']] : [], [['alet', 'Gereken alet'], ['belge', 'Belgeler']]);
    const tab = tabIn && tablar.some(t => t[0] === tabIn) ? tabIn : 'teknik';
    let onerim = '';
    if (x.g === 'seramik') { const sv = K.yapSeviye[x.yap], y = UR(sv.k);
      onerim = `<div class="oneri"><h4>Bu ürün için önerilen Kalekim yapıştırıcısı</h4><button class="ur" style="border:0;padding:0" data-git="urun:${y.id}"><div class="g">${GORSEL.gorsel(y)}</div><div><b>${y.ad}</b><span class="rozet k" style="align-self:flex-start;margin:4px 0">${sv.ad}</span><span>${K.yapGerekce[x.yap]}</span></div></button></div>` + mtKart(x, 'kisa'); }
    if (x.id === 'k5') onerim = mtKart(x, 'kisa');
    if (x.id === 'v3') onerim = `<div class="not uy" style="margin:12px 0"><b>Uygulama ölçüsü:</b> dolap üstü lavabo için üst kot zeminden 84 ile 85 cm olmalıdır. Çamaşır makinesi üstüne alınacaksa 83 ile 84 cm.</div>`;
    if (x.teknikOrnek && tab !== 'montaj') onerim = `<button class="oneri" style="width:100%;text-align:left" data-git="urun:${x.id}|montaj"><h4>Montaj rehberi</h4><span style="color:var(--g3)">Şema, adım adım montaj, doğru alet ve sık yapılan hatalar</span></button>`;
    let ic = '';
    if (tab === 'teknik') ic = `<p>${e(x.ozet)}</p><table class="tablo">${x.teknik.map(r => sat(r[0], r[1])).join('')}</table><p class="not" style="margin-top:12px">Ölçü ve değerler örnektir; Kale teknik föyünden doldurulacak.</p>`;
    if (tab === 'cizim') ic = cizimTab(x);
    if (tab === 'montaj') ic = x.teknikOrnek ? montajKlozet(x) : `<ul class="liste-d">${K.montajKisa[x.g].map(m => `<li>${m}</li>`).join('')}</ul><p class="not">Ayrıntılı montaj şeması bu ürün için Kale'den gelince eklenecek. Örnek için Idea 2.0 Smart Asma Klozet sayfasına bakın.</p><button class="btn ikinci" style="margin-top:10px" data-git="urun:v1|montaj">Asma klozet montaj örneğini aç</button>`;
    if (tab === 'yap' && x.id === 'k5') ic = mtKart(x, 'tam') + `<div class="oneri" id="renk-blok">${renkBlok(x)}</div>`;
    else if (tab === 'yap') ic = x.g === 'seramik' ? mtKart(x, 'tam') + `<div class="oneri" id="renk-blok">${renkBlok(x)}</div>` + Object.entries(K.yapSeviye).map(([k, s]) => { const y = UR(s.k); return `<button class="seviye ${x.yap === k ? 'on' : ''}" data-git="urun:${y.id}"><div class="g">${GORSEL.gorsel(y)}</div><div><b>${s.ad} ${x.yap === k ? '<span class="rozet k">Önerilen</span>' : ''}</b><span>${s.not}</span></div></button>`; }).join('') + `<p class="not" style="margin-top:12px">Gerekçe: ${K.yapGerekce[x.yap]}</p>`
      : `<p>Bu yapıştırıcı şu seramiklerde önerilir (örnek eşleştirme; Kalekim teknik föyüyle doğrulanır).</p>${K.grup('seramik').filter(s => s.yap === x.seviye).map(urSatir).join('') || '<p class="not">Bu seviye için örnek listede ürün yok; derz dolgusu bütün karolarla kullanılır.</p>'}`;
    if (tab === 'alet') ic = x.teknikOrnek ? aletKlozet() : `<ul class="liste-d">${K.alet[x.g].map(a => `<li>${a}</li>`).join('')}</ul>`;
    if (tab === 'belge') ic = ['Teknik föy', 'Montaj şeması', 'Ürün bakım ve kullanım kılavuzu'].map(b => `<button class="belge" data-act="toast:Örnek bağlantı; gerçek PDF Kale'den yüklenecek">${IK('dosya')}<div><b>${b}</b><span>Kale'den gelecek PDF</span></div></button>`).join('');
    return `<div class="foto">${GORSEL.gorsel(x, true)}<button class="ib geri" data-geri aria-label="Geri">${IK('geri')}</button>${x.foto ? '' : '<span class="tmsl">temsili görsel</span>'}</div>
    <div class="sayfa"><span class="rozet" style="margin-top:14px">${K.gruplar.find(g => g.id === x.g).ad}</span><h2 style="font-size:28px;font-weight:700;line-height:1.15;margin:8px 0 2px">${e(x.ad)}</h2><span style="color:var(--g3);font-size:13px">Ürün kodu ${x.kod}${x.foto ? '' : ' (örnek)'}</span>
    ${fiyatAcik() ? `<div class="fiyat"><b>${TL(x.fiyat)}</b><span>/ ${x.birim}, liste fiyatı, örnek</span></div><p class="fnot">Önerilen liste fiyatıdır; bayide değişebilir.</p>` : ''}${onerim}
    <div class="sekmeler" role="group" aria-label="Ürün bilgileri">${tablar.map(t => `<button aria-pressed="${tab === t[0]}" class="${tab === t[0] ? 'on' : ''}" data-git="urun:${x.id}|${t[0]}!">${t[1]}</button>`).join('')}</div>${ic}
    <div style="display:flex;gap:10px;margin-top:20px"><button class="btn ikinci" data-act="servisUrun:${x.id}">Servis iste</button><button class="btn" data-act="bayiGoster">Bayi bul</button></div>
    <h3 id="bayiler">Size en yakın bayiler</h3><p class="ipucu" style="margin-bottom:8px">Örnek bayiler; konum izniniz varsa mesafe konumunuza göre hesaplanır.</p>
    ${BAYILER.map(b => `<div class="bayi"><div><b>${b[0]}</b><span>${b[1]}, İstanbul</span></div><em>${b[2]}</em><button class="btn ikinci kucuk" data-act="toast:Arama prototipte yok: ${b[3]}">Ara</button></div>`).join('')}</div>`;
  },
  karekod() {
    const sec = S.qr, qs = [['v1', 'Asma klozet'], ['k2', 'Yapıştırıcı'], ['b2', 'Batarya'], ['s2', 'Seramik']];
    const qr = '<svg viewBox="0 0 21 21" shape-rendering="crispEdges"><rect width="21" height="21" fill="#fff"/>' + [[0, 0], [14, 0], [0, 14]].map(([a, b]) => `<path d="M${a} ${b}h7v7h-7z" fill="#15171A"/><path d="M${a + 1} ${b + 1}h5v5h-5z" fill="#fff"/><path d="M${a + 2} ${b + 2}h3v3h-3z" fill="#15171A"/>`).join('') + [...'1101001101010110010011010101101011010010'].map((c, i) => c === '1' ? `<rect x="${8 + (i % 6) * 2 - (i % 3)}" y="${1 + Math.floor(i / 6) * 3}" width="2" height="2" fill="#15171A"/>` : '').join('') + '</svg>';
    return `<div class="kamera"><div class="ust" style="color:#fff"><button class="ib" data-geri aria-label="Geri" style="background:#2A2D31;color:#fff">${IK('geri')}</button><h2>Karekod okut</h2></div>
    <div class="gor"><div class="cerceve" id="cerceve"><div class="kutu">${qr}</div><span class="tarama"></span></div></div>
    <div class="alt"><p style="color:#C5C9CE;font-size:14px" id="kdurum" role="status">Kutu ya da ürün üzerindeki karekodu çerçeveye alın. Örnek kod seçin:</p>
    <div class="cip">${qs.map(q => `<button class="${sec === q[0] ? 'on' : ''}" aria-pressed="${sec === q[0]}" data-act="qrSec:${q[0]}">${q[1]}</button>`).join('')}</div><button class="btn" data-act="oku">Karekodu okut</button></div></div>`;
  },
  servis() {
    const var_ = S.sv ? `<button class="kayit" data-git="takip:"><b>${S.sv.kod}, ${e(UR(S.sv.urun).ad)}</b><span>${S.sv.kapali ? 'Kapandı' : K_ADIM[S.sv.adim]}</span></button>` : '';
    return `${ust('Servis', true)}<div class="sayfa"><p style="color:var(--g3)">Arızanın fotoğrafını ekleyin, size en yakın yetkili servisi seçin ve iki uygun zaman aralığı bildirin.</p>
    <button class="btn" data-act="servisBasla">${IK('arti', 20)}Yeni servis başvurusu</button><button class="btn ikinci" style="margin-top:10px" data-git="wa:">${IK('sohbet', 20)}WhatsApp üzerinden bildirin</button>
    ${demolar()}<p class="ipucu">Demo yaklaşık bir dakikada başvurudan kayıt kapanışına kadar ilerler.</p><h3>Kayıtlarım</h3>${var_}<button class="kayit" data-act="toast:Örnek eski kayıt"><b>KLS-23306, Arris Lavabo Bataryası</b><span>Kapandı, 14 Kasım 2026</span></button>
    <p class="not">${GARANTI_NOT}</p></div>`;
  },
  sv1() {
    const m = S.medya, u = UR(S.svUrun), az_ = ARIZA[arizaKey(u)];
    if (S.ariza >= az_.length) S.ariza = 0;
    const secenek = [UR('v1'), UR('v2'), ...K.urunler.filter(x => x.g === 'batarya'), UR('v3')];
    return `${ust('Servis başvurusu')}<div class="sayfa">${adim(1, 5, 'Ürün ve arıza')}
    <label class="alan"><span>Hangi ürün?</span><select data-sv="urun">${secenek.map(x => `<option value="${x.id}" ${S.svUrun === x.id ? 'selected' : ''}>${e(x.ad)}</option>`).join('')}</select><small>Ürünün karekodunu okutarak da seçebilirsiniz.</small></label>
    <div class="alan" style="margin-bottom:6px"><span>Arıza türü</span></div><div class="cipk" role="group" aria-label="Arıza türü">${az_.map((a, i) => `<button class="${S.ariza === i ? 'on' : ''}" aria-pressed="${S.ariza === i}" data-act="ariza:${i}">${a[0]}</button>`).join('')}</div>
    <label class="alan"><span>Arızayı kısaca anlatın</span><textarea required data-sv="sorun" placeholder="Sorunu ne zaman fark ettiniz?">${e(S.svSorun ?? az_[S.ariza][1])}</textarea></label>
    <div class="alan" style="margin-bottom:8px"><span>Fotoğraf veya video</span></div><div class="ekler">${m.foto ? `<div class="m">${foto(u.g === 'batarya' ? 'yakin' : 'klozet')}</div><div class="m">${foto(u.g === 'batarya' ? '' : 'klozet2')}</div>` : ''}${m.video ? `<div class="m">${foto('video')}</div>` : ''}
    </div><div class="medya"><button class="ekle" data-act="medya:foto" aria-pressed="${m.foto}">${IK('kamera')}${m.foto ? 'Fotoğrafları kaldır' : 'Fotoğraf ekle'}</button><button class="ekle" data-act="medya:video" aria-pressed="${m.video}">${IK('video')}${m.video ? 'Videoyu kaldır' : 'Video ekle'}</button></div>
    <p class="not" style="margin-bottom:12px">Görüntü eklemek isteğe bağlıdır. Örnek görüntüler kullanılır, kamera açılmaz.</p>
    ${m.foto ? yzKart() : ''}
    <button class="btn" data-git="svSatin:">Satın alma bilgisine geç</button></div>`;
  },
  svSatin() {
    const a = S.sa;
    return `${ust('Satın alma bilgisi')}<div class="sayfa">${adim(2, 5, 'Satın alma')}
    <label class="alan"><span>Satın alma tarihi</span><input type="date" data-s="tarih" value="${e(a.tarih)}"><small>Garanti süresini belirlemek için. Tam tarihi bilmiyorsanız yaklaşık bir tarih seçin.</small></label>
    <label class="alan"><span>Satın alınan bayi</span><select data-s="bayi">${BAYI.map(b => `<option ${a.bayi === b ? 'selected' : ''}>${b}</option>`).join('')}</select></label>
    <div class="alan" style="margin-bottom:8px"><span>Fatura veya garanti belgesi, isteğe bağlı</span></div>${a.fatura ? `<div class="ekler"><div class="m">${foto('belge')}</div></div>` : ''}
    <div class="medya" style="margin-bottom:14px"><button class="ekle" data-act="fatura" aria-pressed="${a.fatura}">${IK('kamera')}${a.fatura ? 'Belge fotoğrafını kaldır' : 'Belge fotoğrafı ekle'}</button></div>
    <label class="alan"><span>Seri veya parti numarası, isteğe bağlı</span><input data-s="seri" value="${e(a.seri)}" placeholder="Örnek: P2411-0386"><small>Ürünün üzerindeki etikette yazar; servis doğru ürünü bulur.</small></label>
    <button class="btn" data-git="sv2:">Adres ve servis noktası</button></div>`;
  },
  sv2() {
    const a = S.sa;
    return `${ust('Adres ve servis')}<div class="sayfa">${adim(3, 5, 'Adres ve servis noktası')}
    <label for="konum" class="alan-bas">İl veya ilçe</label><div class="konum"><div class="alan"><input id="konum" data-konum value="${e(S.konum)}" placeholder="Kartal, İstanbul" aria-controls="noktalar"></div><button class="btn kucuk" data-act="konumum">${IK('konum', 18)}Konumum</button></div>
    <label class="alan"><span>Mahalle ve sokak</span><input required data-s="adres" value="${e(a.adres)}" placeholder="Örnek: Atalar Mah. Gül Sk. No 12"></label>
    <div class="iki-k"><label class="alan"><span>Kat ve daire</span><input required data-s="kat" value="${e(a.kat)}" placeholder="Kat 3, Daire 6"></label><label class="alan"><span>Adres notu</span><input data-s="not" value="${e(a.not)}" placeholder="İsteğe bağlı"></label></div>
    <div id="noktalar">${noktalar()}</div>
    <p class="not">${GARANTI_NOT}</p><div style="height:12px"></div>
    <button class="btn" id="sv2-ileri" ${S.secNokta ? '' : 'disabled'} data-git="svRand:">Randevu talebine geç</button></div>`;
  },
  svRand() {
    return `${ust('Randevu talebi')}<div class="sayfa">${adim(4, 5, 'Randevu talebi')}
    <p style="color:var(--g3);margin-bottom:12px">İki uygun zaman aralığı seçin. Servis noktası birini kabul eder ya da size yeni bir saat önerir; sonucu uygulamadan ve WhatsApp'tan bildirir.</p>
    ${Array.from({ length: 6 }, (_, i) => { const k = S.rd.indexOf(i); return `<button class="nokta ${k >= 0 ? 'on' : ''}" aria-pressed="${k >= 0}" data-act="rd:${i}"><div><b>${GUNLER[Math.floor(i / 2)]}</b><span>${ARALIK[i % 2]}</span></div><em>${k >= 0 ? `<small>${k + 1}. tercih</small>` : ''}</em></button>`; }).join('')}
    <p class="not" style="margin:4px 0 14px">Randevu kesinleşene kadar bir talep olarak görünür.</p>
    <button class="btn" id="rd-ileri" ${S.rd.length === 2 ? '' : 'disabled'} data-act="ozetle">Başvuru özetini gör</button></div>`;
  },
  ozet() {
    const u = UR(S.svUrun), a = ARIZA[arizaKey(u)][S.ariza], n = konumAra().find(x => x.id === S.secNokta) || konumAra()[0] || K.yakin("Kartal")[0], m = S.medya, s = S.sa, rd = rdListe();
    const r = (k, v) => `<div class="satir"><span>${k}</span><b>${v}</b></div>`;
    return `${ust('Başvuru özeti')}<div class="sayfa">${adim(5, 5, 'Son kontrol')}${r('Ürün', e(u.ad))}${r('Arıza', a[0])}${r('Açıklama', e(S.svSorun ?? a[1]))}${r('Ekler', (m.foto ? '2 fotoğraf' : 'Fotoğraf yok') + (m.video ? ', 1 video' : ''))}${r('Satın alma', tarihTR(s.tarih) + ', ' + e(s.bayi))}${r('Belge', s.fatura ? 'Fatura fotoğrafı eklendi' : 'Eklenmedi')}${r('Seri, parti no', e(s.seri) || 'Girilmedi')}${r('Adres', e(s.adres) + ', ' + e(s.kat) + (s.not ? '. ' + e(s.not) : ''))}${r('Servis noktası', n.ad + ', ' + String(n.km).replace('.', ',') + ' km')}${r('Randevu talebi', '1. ' + slotMetin(rd[0]) + '<br>2. ' + slotMetin(rd[1]))}${r('İletişim', e(S.f.tel || '0532 555 12 34'))}
    <p class="not" style="margin:14px 0">${GARANTI_NOT}</p><button class="btn" data-act="gonder">Servis başvurusunu gönder</button></div>`;
  },
  takip() {
    const v = S.sv || (S.sv = yeniSv());
    const adimlar = K_ADIM.map((a, i) => `<li class="${i < v.adim || (v.kapali && i <= v.adim) ? 'bitti' : i === v.adim ? 'suan' : ''}"><i>${i < v.adim || (v.kapali && i <= v.adim) ? IK('tik', 14) : ''}</i><div><b>${a}</b><span>${K_ACK[i]}</span></div></li>`).join('');
    const nk = K.servisler.find(s => s.id === v.nokta) || K.servisler[0];
    let alt;
    if (v.kapali) alt = `<p class="uyari" style="background:#DDF1E5"><span><b>Kaydınız kapandı</b>Puanınız (${v.puan}/5) için teşekkürler.${v.yorum ? ' Yorumunuz servise iletildi.' : ''}</span></p><a class="btn" href="../panel/index.html#kayit:${v.kod}" target="_blank" rel="noopener">Aynı kaydı panelde gör</a><button class="btn ikinci" style="margin-top:10px" data-git="servis:">Servis kayıtlarıma dön</button>${demolar()}`;
    else if (v.adim === 4) alt = `<h3>Sorununuz çözüldü mü?</h3><p class="not">Kapanış onayınız, Kale'nin servise ödeme yapmasına esas alınır. Kaydı kapatmazsanız 7 gün sonra kendiliğinden kapanır.</p>
      <div class="alan" style="margin:12px 0 6px"><span>Memnuniyetiniz (1 en düşük, 5 en yüksek)</span></div><div class="puan" role="group" aria-label="Memnuniyet puanı">${[1, 2, 3, 4, 5].map(n => `<button class="${S.mem === n ? 'on' : ''}" aria-pressed="${S.mem === n}" data-act="mem:${n}">${n}</button>`).join('')}</div>
      <label class="alan"><span>Yorumunuz, isteğe bağlı</span><textarea data-sv="yorum" placeholder="Servis nasıldı?">${e(S.yorum)}</textarea></label>
      <button class="btn" ${S.mem ? '' : 'disabled'} data-act="kapat">Sorunum çözüldü, kaydı kapat</button><p class="not" style="margin-top:10px">Sorun devam ediyorsa kaydı açık bırakın ve servise yazın.</p><button class="btn ikinci" data-git="wa:">WhatsApp'tan devam et</button>`;
    else alt = `<button class="btn" data-git="wa:">${IK('sohbet', 20)}WhatsApp'tan devam et</button><button class="btn ikinci" style="margin-top:10px" data-act="ilerle">Sonraki aşamayı göster (prototip)</button>`;
    return `${ust('Servis kaydı')}<div class="sayfa"><div class="takip"><div><small>Takip kodunuz</small><b>${v.kod}</b></div><span role="status">${v.kapali ? 'Kapandı' : K_ADIM[v.adim]}</span></div>
    <p><b>${e(UR(v.urun).ad)}</b>, ${v.ariza}<br><span style="color:var(--g3)">${nk.ad}, ${nk.tel}</span><br><span style="color:var(--g3)">${e(v.adres)}</span><br><span style="color:var(--g3)">Randevu: ${randevu(v)}</span></p><h3>Durum</h3><ul class="zaman">${adimlar}</ul>${alt}
    <p class="not" style="margin-top:14px">${GARANTI_NOT}</p></div>`;
  },
  wa() {
    return `<div class="sohbet"><header><button class="ib" data-geri aria-label="Geri">${IK('geri')}</button><span class="av av-logo"><img src="../assets/kale-ikon.svg" alt="Kale"></span><div><b>Kale servis asistanı</b><span>WhatsApp üzerinden, örnek konuşma</span></div></header><div class="mj" id="mj" role="log" aria-label="Örnek konuşma"></div><div class="yazi"><div>Örnek görüşme</div>${IK('kamera')}${IK('gonder')}</div></div>`;
  },
  bildirim() {
    const b = [...(S.onay === 'onayli' ? [['tik', 'Hesabınız onaylandı', 'Kale ekibi bilgilerinizi onayladı; mesleki hesabınızın bütün özellikleri açıldı.', 'Şimdi']] : []), ['zil', 'Gömme rezervuar sistemi', 'Taşıyıcının teknik çizimi ve montaj rehberi ürün sayfasında.', 'Bugün 10:20'], ['servis', 'Servis kaydınız güncellendi', 'KLS-24817: servis ekibi parçayla yola çıktı.', 'Dün 16:05'], ...(S.izin.dg ? [['zil', 'Doğum gününüz kutlu olsun', 'Bu ay seramik yapıştırıcılarında bayilerde kampanya var (örnek).', '14 Mayıs']] : []), ['dosya', 'Montaj şeması güncellendi', 'Gömme rezervuar tij ayarı rehberi yenilendi.', '2 Mayıs'], ['zil', 'Kampanya: derz dolgusunda fırsat', 'Seçili bayilerde, 31 Aralık\'a kadar (örnek).', '28 Nisan']];
    return `${ust('Bildirimler')}<div class="sayfa">${b.map(x => `<div class="bil">${IK(x[0])}<div><b>${x[1]}</b><span>${x[2]}</span><br><small>${x[3]}</small></div></div>`).join('')}<p class="not" style="margin-top:14px">SMS, e-posta ya da uygulama bildirimi izniniz yoksa kampanyalar yalnız bu kutuda görünür.</p></div>`;
  },
  profil() {
    if (!S.uye) return `${ust('Profil', true)}<div class="sayfa"><p>Şu an üye olmadan geziyorsunuz. Servis kayıtlarınızı profilinizde görmek ve kampanyaları takip etmek için üye olun.</p><button class="btn" data-git="tip:">Üye ol</button><button class="btn ikinci" style="margin-top:10px" data-git="acilis:">Açılışa dön</button></div>`;
    const f = S.f, sw = (k, ad) => `<div class="satir"><span style="width:auto;flex:1;color:var(--ant)">${ad}</span><button class="sw ${S.izin[k] ? 'on' : ''}" role="switch" aria-checked="${S.izin[k]}" aria-label="${ad}" data-act="izinDeg:${k}"></button></div>`;
    return `${ust('Profil', true)}<div class="sayfa"><div class="prof"><div class="av">${adHarf()}</div><div><b style="font-size:18px">${e(f.ad || 'Ayşe Demir')}</b><br><span class="rozet k">${tipAd(S.tip)}</span> ${S.onay === 'bekliyor' ? '<span class="rozet uy">Onay bekliyor</span>' : S.onay === 'onayli' ? '<span class="rozet ok">Onaylandı</span>' : ''}</div></div>
    <div class="satir"><span>Telefon</span><b>${e(f.tel || '0532 555 12 34')}</b></div><div class="satir"><span>Şehir</span><b>${e(f.sehir || 'İstanbul')}</b></div>
    ${f.firma ? `<div class="satir"><span>Firma</span><b>${e(f.firma)}</b></div>` : ''}${f.proje ? `<div class="satir"><span>Proje</span><b>${e(f.proje)}</b></div>` : ''}${f.dg ? `<div class="satir"><span>Doğum günü</span><b>${f.dg.split('-').reverse().join('.')}</b></div>` : ''}
    <h3>Aydınlatma metni</h3><div class="satir"><span style="width:auto;flex:1;color:var(--ant)">Aydınlatma metnini okudum</span><b>${S.izin.kvkk ? 'Evet' : 'Hayır'}</b></div>
    <h3>Açık rıza, isteğe bağlı</h3>${sw('konum', 'Konumum')}${sw('yz', 'Fotoğraf ve video değerlendirmesi (yapay zekâ)')}${sw('dg', 'Doğum günü iletisi')}
    <h3>Ticari ileti, İYS'ye kaydedilir</h3>${sw('sms', 'SMS')}${sw('eposta', 'E-posta')}${sw('push', 'Uygulama bildirimi')}
    <h3>Servis kayıtlarım</h3>${S.sv ? `<button class="kayit" data-git="takip:"><b>${S.sv.kod}</b><span>${S.sv.kapali ? 'Kapandı' : K_ADIM[S.sv.adim]}</span></button>` : ''}<button class="kayit" data-act="toast:Örnek eski kayıt"><b>KLS-23306</b><span>Kapandı, 14 Kasım 2026</span></button>
    <button class="btn ikinci" style="margin-top:10px" data-act="cikis">Çıkış yap</button><a class="don" href="../index.html">Prototip girişine dön</a></div>`;
  }
};
const PRO = ['mimar', 'muteahhit', 'sef', 'usta', 'tali'];
const K_ADIM = ['Alındı', 'Randevu onaylandı', 'Servis inceledi', 'Parçayla yola çıktı', 'Tamamlandı'];
const K_ACK = ['Randevu talebiniz servis noktasına iletildi.', 'Servis noktası randevunuzu onayladı.', 'Servis fotoğraf ve açıklamanıza baktı; yerinde teyit edecek.', 'Servis ekibi gerekli parçayla yola çıktı.', 'İş bitti; kaydı siz kapatırsınız.'];
const ARIZA = {
  rez: [['Rezervuar sürekli su kaçırıyor', 'Rezervuardan klozete sürekli su akıyor, geceleri akma sesi geliyor.'], ['Basma kumandası çalışmıyor', 'Kumanda paneline basıyorum ama sifon çekmiyor.'], ['Başka bir sorun', '']],
  klozet: [['Kapak kapanmıyor ya da gevşek', 'Klozet kapağı yerinde durmuyor, menteşe oynuyor.'], ['Klozet duvarda oynuyor', 'Klozet duvara sabit durmuyor, hafifçe sallanıyor.'], ['Başka bir sorun', '']],
  lavabo: [['Sifon bağlantısı su sızdırıyor', 'Lavabonun altındaki sifon bağlantısından su damlıyor.'], ['Lavabo gevşek', 'Lavabo duvarda hafifçe oynuyor.'], ['Başka bir sorun', '']],
  batarya: [['Gövde altından sızıntı', 'Batarya gövdesinin altından su damlıyor, kolu kapalı konumda bile.'], ['Kol sert ya da gevşek', 'Kolu çevirmek çok zor, ayarı tutmuyor.'], ['Su gelmiyor', '']]
};
const arizaKey = u => u.g === 'batarya' ? 'batarya' : u.id === 'v1' ? 'klozet' : u.id === 'v3' ? 'lavabo' : 'rez';
const PARCA = (key, i) => key === 'batarya' ? 'batarya kartuşu ve conta seti' : key === 'klozet' ? 'kapak menteşe aparatı' : key === 'lavabo' ? 'sifon ve conta seti' : i === 1 ? 'kumanda mekanizması ve bağlantı seti' : 'rezervuar iç takımı (flatör ve conta seti)';
const rdListe = () => S.rd.length === 2 ? S.rd : [0, 3];
const randevu = v => v.adim >= 1 ? `${v.rd[0]} (onaylandı)` : `${v.rd[0]} ya da ${v.rd[1]} (talep, servis onayı bekleniyor)`;
const yeniSv = () => { const u = UR(S.svUrun), key = arizaKey(u), b = u.g === 'batarya', s = S.sa; return { kod: b ? 'KLS-24818' : 'KLS-24817', urun: S.svUrun, ariza: ARIZA[key][S.ariza][0], parca: PARCA(key, S.ariza), nokta: S.secNokta || 'sv1', adim: 0, kapali: false, rd: rdListe().map(slotMetin), adres: `${s.adres}, ${s.kat}`, bayi: s.bayi, tarih: s.tarih, seri: s.seri }; };
const YZ = {
  rez0: ['rezervuardaki flatör ya da conta aşınmış olabilir.', 'Kendiniz deneyin: rezervuara giden su vanasını kapatın; akış duruyorsa sorun bu bölümdedir.'],
  rez1: ['kumanda çubuğu ya da bağlantı mekanizması kopmuş ya da gevşemiş olabilir.', 'Kendiniz deneyin: kumanda panelini çıkarmadan zorlamayın.'],
  klozet: ['kapak menteşe aparatı gevşemiş ya da kırılmış olabilir.', 'Kendiniz deneyin: kapağı zorlamayın, menteşe vidalarına elle bakın.'],
  lavabo: ['sifon bağlantı contası aşınmış olabilir.', 'Kendiniz deneyin: sifon somununu elle sıkın; damlama sürüyorsa servise bildirin.'],
  batarya: ['salmastra (O-ring) ya da kartuş contasında sızıntı olabilir.', 'Kendiniz deneyin: batarya altındaki stop valfi kapatın; damlama duruyorsa sızıntı bataryadadır.']
};
function yzKart() {
  const u = UR(S.svUrun), key = arizaKey(u), m = YZ[key === 'rez' ? 'rez' + (S.ariza === 1 ? 1 : 0) : key];
  return `<div class="yz"><header>${IK('yz', 20)}Ön değerlendirme <span class="rozet">isteğe bağlı</span></header>
  ${S.yzAcik ? `<p style="margin-bottom:6px"><b>Olası neden: ${m[0]}</b></p><p style="margin-bottom:4px">Servis yerinde teyit eder.</p><p style="color:var(--g3);font-size:14px">${m[1]}</p><div class="kk">${IK('uyari', 16)}Yapay zekâ önerisidir, bağlayıcı değildir.</div>` : '<p style="color:var(--g3)">Kapalı. Fotoğraf yalnız servise iletilir.</p>'}
  <button class="btn ikinci kucuk" style="margin-top:10px" data-act="yzDeg">${S.yzAcik ? 'Ön değerlendirmeyi kapat' : 'Ön değerlendirmeyi aç'}</button></div>`;
}
const CIZ = {
  d: { img: 'ankastre-dus', dosya: '2026-12-13-1948-ankastre-dus-teknik-cizim.jpg', alt: 'Ankastre duş seti teknik çizimi, çıkış ağzı kırmızı daireyle işaretli' },
  v: { img: 'tasiyici', dosya: '2026-12-13-1950-gomme-rezervuar-teknik-cizim.jpg', alt: 'Gömme rezervuar ve asma klozet taşıyıcısı teknik çizimi' }
};
function cizimTab(x) {
  const c = CIZ[x.cizim];
  const gor = `<button class="cizim" data-act="zoom:${x.cizim}" aria-label="Teknik çizimi büyüt"><img src="../assets/${c.dosya}" alt="${c.alt}"><span class="ip">Büyütmek için dokunun</span></button>`;
  if (x.cizim === 'v') return gor + `<div class="oneri"><h4>Taşıyıcı ölçüleri</h4><table class="tablo">${[['Genişlik', '492 mm'], ['Gövde', '795 mm'], ['Toplam yükseklik', 'MIN 1160 ile MAX 1235 mm'], ['Derinlik', '160 mm'], ['Gider', '220 ya da 265 mm'], ['Klozet tijleri arası', '230 mm']].map(r => sat(r[0], r[1])).join('')}</table></div>
    <div class="oneri"><h4>Montajda dikkat</h4><p style="margin:0">Tijler arası 230 mm; taşıyıcı yüksekliği 1160 ile 1235 mm arasında ayarlanır, bitmiş zeminden ölçülür.</p></div><p class="not">Ölçüler Kale'nin gönderdiği çizimden alınmıştır; teknik föyle doğrulanacak.</p>`;
  return gor + `<div class="oneri"><h4>Çevrili parça: çıkış ağzı</h4><p style="margin:0 0 6px">Duvardan <b>231 mm</b> uzunluk, <b>Ø24</b> boru, <b>Ø55</b> rozet, <b>G 1/2"</b> bağlantı.</p><span style="color:var(--g3);font-size:13.5px">Çıkış ağzı, ankastre gövdeden ayrı duvar çıkışına takılır; rozet kaplama yüzeyine oturur.</span></div>
    <div class="oneri"><h4>Gömme derinliği</h4><table class="tablo"><tr><td>Bitmiş yüzeyden gövdeye</td><td><b>MIN 40 ile MAX 60 mm</b></td></tr><tr><td>Duvar içi toplam</td><td><b>MIN 88 ile MAX 108 mm</b></td></tr></table></div><p class="not">Ölçüler gönderilen teknik çizimden alınmıştır; Kale teknik föyüyle doğrulanacak.</p>`;
}
function montajKlozet(x) {
  const adim = [['Duvar ve zemini işaretleyin', 'Taşıyıcı ekseni ve bitmiş zemin kotunu çizin. Kaplama kalınlığını hesaba katın.'], ['Taşıyıcıyı sabitleyin', 'Zemin ve duvar ayaklarını sıkın; su terazisiyle her iki yönde dik olduğunu kontrol edin.'], ['Su ve atık bağlantısını yapın', 'Dirseği taşıyıcıya takın, atık borusunu bağlayın, su girişini yandan verin.'], ['Tijleri yüksekliğe ayarlayın', 'Tij eksenini zeminden işaretlenen kotta sabitleyin; iki tij aynı hizada olmalı.'], ['Basınç ve sızdırmazlık denemesi', 'Kaplamadan önce su verip rezervuarı doldurun, bağlantılara bakın.'], ['Kaplama ve kumanda panelini takın', 'Karo ya da alçıpan kaplandıktan sonra panel çerçevesini monte edin.'], ['Klozeti asın', 'Tijlere takın, somunları lokma ile ölçülü sıkın, kapağı takın.']];
  return `<h3 style="margin-top:0">Montaj şeması</h3><div class="sema">${GORSEL.sema()}</div><p class="not" style="margin-top:8px">Ölçüler örnek değerdir; Kale teknik föyünden doldurulacak. Tijler arası 230 mm (taşıyıcı çizimine göre).</p>
  <h3>Adım adım montaj</h3><ol class="adimlar">${adim.map(a => `<li><div><b>${a[0]}</b><span>${a[1]}</span></div></li>`).join('')}</ol>
  <div class="uyari">${IK('uyari')}<div><b>Pense kullanmayın</b><span>Tij somunları gömme lokma takımıyla sıkılır. Pense dişi ve yüzeyi bozar, sıkma kuvvetini ayarlayamazsınız.</span></div></div>
  <h3>Sık yapılan hatalar</h3><ul class="liste-d"><li>Kaplama kalınlığı hesaplanmadan tijler sabitlenir; klozet 2 cm içeride kalır.</li><li>Basınç denemesi kaplamadan sonra yapılır; sızıntıda duvarı kırmak gerekir.</li><li>Kumanda paneli için yedek parçaya erişim payı bırakılmaz.</li><li>Tij somunları gereğinden fazla sıkılır, seramik çatlar.</li></ul>
  <h3>Uyumlu ürünler</h3><div class="liste" style="padding:0">${['v1', 'v2', 'k2', 'k5'].filter(i => i !== x.id).map(i => urSatir(UR(i))).join('')}</div>`;
}
function aletKlozet() {
  return `<ul class="liste-d"><li>Gömme lokma takımı (tij somunu için; ölçü teknik föyden doldurulacak, örnek 13 mm)</li><li>Su terazisi, 60 cm</li><li>Matkap ve 10 mm beton ucu</li><li>Silikon tabancası, saniter silikon</li><li>Metre, kurşun kalem, lazer hizalama (isteğe bağlı)</li></ul>
  <div class="uyari">${IK('uyari')}<div><b>Ankastre stop valf için de pense kullanmayın</b><span>Valf gövdesi lokmayla sıkılır; pense ile sıkılan valf zamanla sızdırır ve servis çağrısına döner.</span></div></div>`;
}

/* ---------- yönlendirme ---------- */
const KOK = ['ana', 'katalog', 'servis', 'profil'];
const TAB = [['ana', 'Ana sayfa', 'ev'], ['katalog', 'Katalog', 'liste'], ['karekod', 'Karekod', 'qr'], ['servis', 'Servis', 'servis'], ['profil', 'Profil', 'kisa']];
let qrT;
function ciz(koru = false) {
  clearTimeout(qrT);
  waT.forEach(clearTimeout);
  const onceki = ekr.scrollTop;
  $('#bildirim').classList.remove('goster');
  const odak = document.activeElement;
  const odakId = odak?.dataset.act || odak?.dataset.git;
  const [ad, p] = S.cur;
  ekr.innerHTML = E[ad](p);
  ekr.scrollTop = koru ? onceki : 0;
  const tabGoster = !['acilis', 'tip', 'form', 'sms', 'izin', 'karekod', 'wa', 'basvuru'].includes(ad);
  sek.hidden = !tabGoster; sek.style.display = tabGoster ? '' : 'none';
  const aktif = ad === 'urun' ? 'katalog' : ['sv1', 'svSatin', 'sv2', 'svRand', 'ozet', 'takip'].includes(ad) ? 'servis' : ad === 'bildirim' ? 'ana' : ad;
  sek.innerHTML = TAB.map(t => `<button class="${t[0] === 'karekod' ? 'qr' : ''} ${aktif === t[0] ? 'on' : ''}" data-git="${t[0]}:" data-kok ${aktif === t[0] ? 'aria-current="page"' : ''} aria-label="${t[1]}">${t[0] === 'karekod' ? `<span>${IK('qr', 26)}</span>` : IK(t[2] === 'kisa' ? 'kisi' : t[2])}${t[0] === 'karekod' ? '' : t[1]}</button>`).join('');
  if (ad === 'wa') waOynat();
  $$('.sekmeler, .cip:not(.kamera .cip)', ekr).forEach(b => { b.classList.add('kay'); const g = () => b.classList.toggle('son', b.scrollLeft + b.clientWidth >= b.scrollWidth - 4); b.addEventListener('scroll', g); setTimeout(g, 0); });
  const secili = $('.cip .on, .sekmeler .on', ekr);
  if (secili) secili.parentElement.scrollLeft = Math.max(0, secili.offsetLeft - 56);
  if (koru && odakId) {
    const hedef = $$('button', ekr).find(b => b.dataset.act === odakId || b.dataset.git === odakId);
    hedef?.focus({preventScroll:true});
  } else if (odak !== document.body && !odak.closest('.turlar')) ekr.focus({preventScroll:true});
  if (ad === 'sv1' && S.medya.foto) {
    if (!oynatma.hidden && !S.medya.video) goster('.ekler');
    else if (!koru || !oynatma.hidden || odakId === 'medya:foto' || odakId === 'yzDeg') goster('.yz');
  }
  if (ad === 'takip' && S.sv.adim === 4) goster(S.sv.kapali ? '.uyari' : '[data-act="kapat"]');
}
function goster(sec) {
  const el = $(sec, ekr);
  if (!el) return;
  const fark = el.getBoundingClientRect().bottom - ekr.getBoundingClientRect().bottom;
  if (fark > 0) ekr.scrollTop += fark + 14;
}
function git(ad, p = '', kok = false, yerine = false) {
  if (kok || KOK.includes(ad) && !yerine) S.yigin = [];
  else if (!yerine) S.yigin.push(S.cur);
  const koru = yerine && S.cur[0] === ad && ad !== 'katalog';
  S.cur = [ad, p]; ciz(koru);
  if (ad === 'urun' && yerine) {
    const tabs = $('.sekmeler');
    ekr.scrollTop = Math.max(0, tabs.offsetTop - 62);
  }
}
window.git = (ad, p) => { durdur(); git(ad, p, true); };
const geri = () => {
  const o = S.yigin.pop();
  S.cur = o || [S.cur[0] === 'sv1' || S.cur[0] === 'takip' ? 'servis' : 'ana', ''];
  ciz();
};

/* ---------- eylemler ---------- */
let waT = [];
function waOynat() {
  waT.forEach(clearTimeout); waT = [];
  const mj = $('#mj'); if (!mj) return;
  const v = S.sv, b = v && UR(v.urun).g === 'batarya';
  let s;
  if (v) {
    const fo = `<div class="foto2">${foto(b ? 'yakin' : 'klozet')}</div>`;
    s = [['a', `Merhaba, Kale servis asistanıyım. Başvurunuzu buradan sürdürebilirsiniz.<br>Takip kodunuz: <span class="kodk">${v.kod}</span>`], ['a', `Randevu talebiniz servise iletildi: <b>${v.rd[0]}</b> ya da <b>${v.rd[1]}</b>. Servis noktası birini onaylar ya da yeni saat önerir; sonucu buradan bildiririm.`],
      ['a', 'Servis, fotoğrafınıza göre gerekli parçayı önceden hazırlıyor.'],
      ['k', 'Bu garanti kapsamında mı, ücret çıkar mı?'], ['a', 'Garanti içi işi Kale öder, garanti dışı işi siz ödersiniz; tutar işlemden önce size bildirilir. Garanti durumunu servis, ürünü yerinde inceledikten sonra belirler.'],
      ['a', b ? 'Beklerken batarya altındaki stop valfini kapatabilirsiniz; damlama durursa servise söyleyin.' : 'Beklerken rezervuara giden su vanasını kapatabilirsiniz; akış durursa servise söyleyin.'],
      ['k', fo + 'Valfi kapattım, damlama durdu'], ['a', 'Teşekkürler, servis notu kayda ekledim. İşlem bitince buradan ve uygulamadan haber vereceğim.']];
  } else {
    const fo = `<div class="foto2">${foto('yakin')}</div>`, bel = `<div class="foto2">${foto('belge')}</div>`;
    s = [['k', fo + 'Lavabo bataryam damlatıyor'], ['a', 'Merhaba, Kale servis asistanıyım. Fotoğrafı aldım. Hangi ürün, kodu biliyor musunuz?'], ['k', 'Arris lavabo bataryası'],
      ['a', 'Olası neden: salmastra (O-ring) sızıntısı. Servis yerinde teyit eder. Hangi semtteydiniz?'], ['k', 'Kartal Atalar'],
      ['a', 'En yakın servis: Kartal Teknik Servis, 3,2 km. Adresinizi yazar mısınız? Mahalle, sokak, kat ve daire.'], ['k', 'Atalar Mah. Gül Sk. No 12, kat 3 daire 6'],
      ['a', 'Ürünü ne zaman ve hangi bayiden aldınız? Fatura ya da garanti belgesi fotoğrafını da gönderebilirsiniz. Ürün etiketindeki seri numarası da işe yarar.'], ['k', bel + '2 Kasım, Örnek Yapı Market. Seri no P2411-0386'],
      ['a', 'Randevu için iki aralık seçin: Pazartesi 09:00 ile 13:00, Salı 13:00 ile 17:00 ya da Çarşamba 09:00 ile 13:00.'], ['k', 'Pazartesi sabah ve Salı öğleden sonra'],
      ['a', 'Servis kaydınız açıldı ve randevu talebiniz iletildi.<br><span class="kodk">KLS-24818</span><br>Servis noktası birini onaylar ya da yeni saat önerir. Servis, fotoğrafınıza göre gerekli parçayı önceden hazırlıyor.'], ['k', 'Teşekkürler']];
  }
  const aralik = v ? 1000 : 1250;
  s.forEach((m, i) => { const t = setTimeout(() => { mj.insertAdjacentHTML('beforeend', `<div class="bl ${m[0]}">${m[1]}<small>${14 + Math.floor(i / 3)}:${String(10 + i * 2).padStart(2, '0')}</small></div>`); ekr.scrollTop = ekr.scrollHeight; }, az ? 0 : i * aralik + 200); waT.push(t); });
  waT.push(setTimeout(() => { mj.insertAdjacentHTML('beforeend', `<button class="btn kucuk" style="align-self:center;margin-top:8px" data-geri>${v ? "Uygulamaya dön ve durumu gör" : "Uygulamaya dön"}</button>`); ekr.scrollTop = ekr.scrollHeight; }, az ? 0 : s.length * aralik + 300));
}
/* sunum için otomatik servis demosu */
let demoId = 0;
const oynatma = $('#oynatma');
function durdur() {
  demoId++;
  oynatma.hidden = true;
}
oynatma.addEventListener('click', () => { durdur(); toast('Demo durdu. Kendiniz devam edebilirsiniz.'); });
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') {
    if (!$('#zoom').hidden) act.zoomKapat();
    else if (!oynatma.hidden) durdur();
    else if (S.yigin.length) geri();
  }
});
const bekle = ms => new Promise(r => setTimeout(r, az ? 0 : ms));
const DADIM = n => $$('#oynatma .dadim i').forEach((el, i) => { el.className = i + 1 < n ? 'bitti' : i + 1 === n ? 'on' : ''; });
async function demo(tur) {
  const id = ++demoId, ok = () => id === demoId;
  if (!$('#zoom').hidden) act.zoomKapat();
  oynatma.hidden = false;
  S.yzAcik = true;
  ornekUye(); S.svUrun = tur === 'klozet' ? 'v2' : 'b1'; S.ariza = 0; S.svSorun = undefined; S.medya = { foto: false, video: false }; S.sv = null; S.secNokta = null; S.konum = ''; S.mem = undefined; S.sa = SA0(); S.sa.seri = 'P2411-0386'; S.rd = []; S.yorum = '';
  const adimlar = [
    [() => { git('servis', '', true); toast('Servis demosu oynuyor; dokunursanız durur'); }, 2400, 1],
    [() => git('sv1'), 2800], [() => act.medya('foto'), 2800], [() => act.medya('video'), 2400],
    [() => git('svSatin'), 3000], [() => act.fatura(), 2400],
    [() => git('sv2'), 2600, 2], [() => act.konumum(), 2400], [() => act.nokta('sv1'), 2400],
    [() => git('svRand'), 2600], [() => act.rd(0), 1400], [() => act.rd(3), 2400],
    [() => act.ozetle(), 3200], [() => act.gonder(), 2800],
    [() => goster('[data-git="wa:"]'), 1200, 3], [() => git('wa'), 9500],
    [() => { geri(); goster('[data-act="ilerle"]'); }, 1600, 4], [() => act.ilerle(), 2000], [() => act.ilerle(), 1800], [() => act.ilerle(), 1800], [() => act.ilerle(), 2200],
    [() => act.mem(5), 1800], [() => { S.yorum = 'Servis randevuya zamanında geldi, sorun çözüldü.'; git('takip', '', false, true); }, 1400], [() => act.kapat(), 1200]
  ];
  DADIM(1);
  for (const [f, ms, d] of adimlar) { if (d) DADIM(d); f(); await bekle(ms); if (!ok()) return; }
  oynatma.hidden = true;
  toast('Demo bitti. Aynı kaydı panelde görebilirsiniz.');
}
const act = {
  demoK: () => demo('klozet'),
  demoB: () => demo('batarya'),
  temizle() { S.q = ''; git('katalog', 'hepsi', false, true); $('[data-q]').focus(); },
  giris() { S.onay = ''; S.f = {tur: 'bireysel'}; S.uye = { }; S.tip = 'tuketici'; Object.assign(S.f, { ad: 'Ayşe Demir', tel: '0532 555 12 34', sehir: 'İstanbul' }); S.izin = IZIN_ORNEK(); git('ana', '', true); toast('Örnek hesapla giriş yapıldı'); },
  goz() { S.onay = ''; S.uye = null; git('ana', '', true); },
  tipSec(v) {
    if (v === S.tip && S.f.ad !== undefined) return git('form');
    S.tip = v; S.f = { tur: 'bireysel', ad: v === 'sef' ? 'Burcu Aydın' : 'Ayşe Demir', dg: '1988-05-14', sehir: 'İstanbul', tel: '0532 555 12 34', ...(v === 'sef' ? { firma: 'Örnek Yapı A.Ş.', proje: 'Kartal projesi' } : {}), ...(v === 'tali' || v === 'bayi' ? { firma: 'Örnek Yapı Market' } : {}) }; git('form'); },
  tur(v) { S.f.tur = v; if (v === 'kurumsal') { S.f.firma = S.f.firma || 'Örnek Mimarlık Ltd. Şti.'; S.f.vergi = S.f.vergi || '1234567890'; } git('form', '', false, true); },
  izin(k) { S.izin[k] = !S.izin[k]; git('izin', '', false, true); },
  izinDeg(k) { S.izin[k] = !S.izin[k]; git('profil', '', false, true); toast(['sms', 'eposta', 'push'].includes(k) ? (S.izin[k] ? 'İzin verildi, İYS\'ye kaydedilecek (örnek)' : 'İzin kapatıldı, İYS\'ye kaydedilecek (örnek)') : (S.izin[k] ? 'İzin verildi' : 'İzin kapatıldı')); },
  uyeBitir() { S.uye = {}; if (PRO.includes(S.tip)) { S.onay = 'bekliyor'; git('basvuru', '', true); } else { S.onay = ''; git('ana', '', true); toast('Üyeliğiniz oluşturuldu'); } },
  onayla() { S.onay = 'onayli'; git('bildirim', '', true); toast('Demo: hesabınız onaylandı'); },
  toast(v) { toast(v); },
  cikis() { S.uye = null; git('acilis', '', true); },
  servisBasla() { S.sa = SA0(); S.rd = []; S.yorum = ''; S.mem = undefined; S.konum = ''; S.ariza = 0; S.medya = { foto: false, video: false }; S.svSorun = undefined; S.secNokta = null; git('sv1'); },
  servisUrun(id) { S.svUrun = ['batarya', 'vitrifiye'].includes(UR(id).g) ? id : 'v2'; act.servisBasla(); },
  zoom(k) { const z = $('#zoom'); $('#zk .gorsel-hata')?.remove(); $('#zk img').hidden = false; $('#zk img').src = '../assets/' + CIZ[k].dosya; z.hidden = false; $('#zk').scrollTop = $('#zk').scrollLeft = 0;
    ekr.inert = sek.inert = $('.yan').inert = true;
    $('#zoom button').focus(); },
  zoomKapat() { $('#zoom').hidden = true; ekr.inert = sek.inert = $('.yan').inert = false; $('.cizim')?.focus(); },
  ariza(i) { S.ariza = +i; S.svSorun = undefined; git('sv1', '', false, true); },
  ozetle() { git('ozet'); },
  renkSec(ad) { const id = S.cur[1].split('|')[0]; S.mt.renk[id] = ad; $('#renk-blok', ekr).innerHTML = renkBlok(UR(id)); $(`[data-act="renkSec:${ad}"]`, ekr)?.focus({ preventScroll: true }); },
  fatura() { S.sa.fatura = !S.sa.fatura; git('svSatin', '', false, true); },
  rd(i) { i = +i; const k = S.rd.indexOf(i); if (k >= 0) S.rd.splice(k, 1); else { S.rd.push(i); if (S.rd.length > 2) S.rd.shift(); } git('svRand', '', false, true); },
  bayiGoster() { const el = $('#bayiler', ekr); if (el) ekr.scrollTop += el.getBoundingClientRect().top - ekr.getBoundingClientRect().top - 64; },
  medya(k) { S.medya[k] = !S.medya[k]; git('sv1', '', false, true); },
  yzDeg() { S.yzAcik = !S.yzAcik; git('sv1', '', false, true); },
  konumum() { S.konum = 'Kartal, İstanbul'; S.secNokta = null; git('sv2', '', false, true); toast('Konum izni verildi (örnek)'); },
  nokta(id) { S.secNokta = id; git('sv2', '', false, true); },
  gonder() {
    S.sv = yeniSv();
    // Gönderilmiş bir başvuruya geri dönüp ikinci kez göndermeyi önle.
    while (['sv1', 'svSatin', 'sv2', 'svRand'].includes(S.yigin.at(-1)?.[0])) S.yigin.pop();
    if (!S.yigin.length) S.yigin.push(['servis', '']);
    S.mem = undefined;
    git('takip', '', false, true);
    toast('Başvurunuz alındı', oynatma.hidden ? 2400 : 1300);
  },
  ilerle() { if (S.sv.adim < 4) S.sv.adim++; git('takip', '', false, true); if (S.sv.adim === 1) toast('Servis noktası randevuyu onayladı (panelde Kabul et)', 1800); },
  mem(i) { S.mem = i; git('takip', '', false, true); },
  kapat() { S.sv.puan = S.mem; S.sv.yorum = S.yorum; S.sv.kapali = true; git('takip', '', false, true); toast('Kayıt kapatıldı'); },
  qrSec(id) { S.qr = id; git('karekod', '', false, true); },
  oku() { $('#kdurum').textContent = 'Karekod okunuyor…'; $('[data-act="oku"]').disabled = true; qrT = setTimeout(() => { git('urun', S.qr + (S.qr === 'v1' ? '|montaj' : '')); toast('Karekod okundu: ' + UR(S.qr).kod); }, az ? 0 : 1100); }
};
// Çizim ve ürün dosyaları cihazda bulunamadığında boş görsel bırakma.
$('.telefon').addEventListener('error', ev => {
  const img = ev.target;
  if (!img.matches('.foto img,.g img,.ar img,.cizim img,.zk img')) return;
  const uyari = document.createElement('span');
  uyari.className = 'gorsel-hata';
  uyari.textContent = 'Görsel yüklenemedi';
  if (img.closest('.zk')) { img.hidden = true; img.after(uyari); }
  else if (img.closest('.cizim')) img.closest('.cizim').replaceWith(uyari);
  else img.replaceWith(uyari);
}, true);
ekr.addEventListener('click', ev => handle(ev.target));
sek.addEventListener('click', ev => handle(ev.target));
$('#zoom').addEventListener('click', ev => handle(ev.target));
function hataSil(t) {
  t.removeAttribute('aria-invalid');
  t.removeAttribute('aria-describedby');
  $('.hata', t.parentElement)?.remove();
}
function dogrula() {
  let ilk;
  for (const t of $$('[data-f], [data-s], textarea[data-sv]', ekr)) {
    hataSil(t);
    const v = t.value.trim(), alan = t.dataset.f || t.dataset.s;
    let mesaj = '';
    if (t.required && !v) mesaj = t.dataset.sv ? 'Sorunu kısaca yazın.' : 'Bu alanı doldurun.';
    else if (alan === 'tel' && !/^(?:0090|\+?90|0)?5\d{9}$/.test(v.replace(/[\s()-]/g, ''))) mesaj = 'Geçerli bir cep telefonu yazın. Örnek 0532 555 12 34.';
    else if (alan === 'vergi' && !/^\d{10}$/.test(v)) mesaj = 'Vergi numarası 10 rakamdan oluşmalı.';
    else if (alan === 'tarih' && v && t.valueAsDate > new Date()) mesaj = 'Satın alma tarihi bugünden ileri olamaz.';
    else if (alan === 'dg' && (t.validity.badInput || (v && t.valueAsDate > new Date()))) mesaj = 'Geçerli bir doğum tarihi seçin. Gelecek bir tarih kullanamazsınız.';
    if (!mesaj) continue;
    const u = document.createElement('small');
    u.className = 'hata'; u.id = 'hata-' + (alan || 'sorun'); u.textContent = mesaj;
    t.setAttribute('aria-invalid', 'true'); t.setAttribute('aria-describedby', u.id);
    t.after(u);
    ilk ||= t;
  }
  ilk?.focus();
  return !ilk;
}
function handle(t) {
  durdur();
  const g = t.closest('[data-geri]'); if (g) return geri();
  const a = t.closest('[data-act]'); if (a) { const [k, ...r] = a.dataset.act.split(':'); return act[k](r.join(':')); }
  const d = t.closest('[data-git]'); if (d) {
    if (['sms:', 'sv2:', 'svSatin:', 'svRand:'].includes(d.dataset.git) && !dogrula()) return;
    let [ad, ...r] = d.dataset.git.split(':'); r = r.join(':');
    const yerine = r.endsWith('!'); if (yerine) r = r.slice(0, -1);
    if (ad === 'katalog' && !yerine && r) S.q = '';
    return git(ad, r, d.hasAttribute('data-kok'), yerine);
  }
}
ekr.addEventListener('input', ev => {
  const t = ev.target;
  if (t.hasAttribute('aria-invalid')) hataSil(t);
  if (t.dataset.mt) {
    const k = t.dataset.mt, id = S.cur[1].split('|')[0];
    if (k === 'kal' && UR(id).g === 'seramik') S.mt.kal[id] = t.value; else S.mt[k === 'kal' ? 'kk' : k] = t.value;
    $$(`[data-mt="${k}"]`, ekr).forEach(o => { if (o !== t) o.value = t.value; });
    $$('[data-mtson]', ekr).forEach(o => { o.innerHTML = mtSonuc(UR(id), o.dataset.mtson); });
    return;
  }
  if (t.dataset.f) S.f[t.dataset.f] = t.value;
  if (t.dataset.s) S.sa[t.dataset.s] = t.value;
  if (t.dataset.sv === 'yorum') S.yorum = t.value;
  if (t.dataset.sv === 'sorun') S.svSorun = t.value;
  if (t.dataset.konum !== undefined) {
    S.konum = t.value; S.secNokta = null;
    $('#noktalar').innerHTML = noktalar();
    $('#sv2-ileri').disabled = true;
  }
  if (t.dataset.q !== undefined) {
    S.q = t.value;
    $('#urunler').innerHTML = urunListe(S.cur[1] || 'hepsi');
  }
});
ekr.addEventListener('change', ev => {
  if (ev.target.dataset.s) S.sa[ev.target.dataset.s] = ev.target.value;
  if (ev.target.dataset.sv === 'urun') {
    S.svUrun = ev.target.value; S.ariza = 0; S.svSorun = undefined;
    git('sv1', '', false, true);
    $('[data-sv="urun"]').focus({preventScroll:true});
  }
});

/* hazır akışlar */
function ornekUye() { if (!S.uye) { S.uye = {}; S.tip = 'tuketici'; S.f = { tur: 'bireysel', ad: 'Ayşe Demir', dg: '1988-05-14', sehir: 'İstanbul', tel: '0532 555 12 34' }; S.izin = IZIN_ORNEK(); } }
const turlar = {
  uyelik: () => { S.uye = null; S.tip = null; S.izin = IZIN0(); S.onay = ''; git('acilis', '', true); },
  basvuru: () => { ornekUye(); S.tip = 'sef'; S.f = { tur: 'bireysel', ad: 'Burcu Aydın', dg: '1988-05-14', sehir: 'İstanbul', tel: '0532 555 12 34', firma: 'Örnek Yapı A.Ş.', proje: 'Kartal projesi' }; S.onay = 'bekliyor'; git('basvuru', '', true); },
  katalog: () => { ornekUye(); S.q = ''; git('katalog', 'hepsi', true); },
  teknik: () => { ornekUye(); git('urun', 'v1|montaj', true); },
  yap: () => { ornekUye(); git('urun', 's2|yap', true); },
  karekod: () => { ornekUye(); git('karekod', '', true); },
  servis: () => { ornekUye(); S.sa = SA0(); S.rd = []; S.yorum = ''; S.mem = undefined; S.svSorun = undefined; S.konum = ''; S.svUrun = 'v2'; S.ariza = 0; S.medya = { foto: false, video: false }; S.sv = null; S.secNokta = null; git('sv1', '', true); },
  yz: () => { ornekUye(); S.sa = SA0(); S.rd = []; S.svSorun = undefined; S.konum = ''; S.secNokta = null; S.svUrun = 'b1'; S.ariza = 0; S.medya = { foto: true, video: false }; S.yzAcik = true; S.sv = null; git('sv1', '', true); },
  demoK: act.demoK,
  demoB: act.demoB,
  wa: () => { ornekUye(); git('wa', '', true); },
  bildirim: () => { ornekUye(); git('bildirim', '', true); }
};
window.kaleTur = k => {
  durdur();
  if (!$('#zoom').hidden) act.zoomKapat();
  return turlar[k]();
};
$$('.turlar button').forEach(b => b.addEventListener('click', () => window.kaleTur(b.dataset.tur)));
const h = location.hash.slice(1);
window.kaleDemo = demo;
if (Object.hasOwn(turlar, h)) window.kaleTur(h); else ciz();
})();
