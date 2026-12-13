(() => {
'use strict';
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const { TL, u: UR } = K;
const ana = $('#ana'), perde = $('#perde');
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const toast = m => { const b = $('#bildirim'); b.textContent = m; b.classList.add('goster'); clearTimeout(toast.t); toast.t = setTimeout(() => b.classList.remove('goster'), 2400); };
const foto = k => k === 'k' ? `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#D3D6DA"/><rect width="22" height="80" fill="#C4C8CC"/><rect y="62" width="80" height="18" fill="#B9BDC2"/><path d="M22 34h38c10 0 14 8 10 16s-12 8-22 8H22z" fill="#F7F7F5" stroke="#5B6066" stroke-width="2"/><path d="M52 52c-3 6-3 9 0 9s3-3 0-9z" fill="#4A8FD0"/></svg>` : k === 'k2' ? `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#C9CDD1"/><rect x="14" y="10" width="52" height="34" rx="4" fill="#E4E6E8" stroke="#5B6066" stroke-width="2"/><rect x="28" y="20" width="24" height="12" rx="3" fill="#fff" stroke="#5B6066"/><path d="M40 50v10" stroke="#4A8FD0" stroke-width="4" stroke-linecap="round"/></svg>` : `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="${k === 'v' ? '#6C727A' : '#D3D6DA'}"/>${k === 'v' ? '<path d="M34 28l18 12-18 12z" fill="#fff"/>' : '<rect y="56" width="80" height="24" fill="#B9BDC2"/><rect x="22" y="14" width="22" height="40" rx="4" fill="#C9CDD1" stroke="#5B6066" stroke-width="2"/><path d="M44 22h14v8" stroke="#5B6066" stroke-width="5" fill="none"/><path d="M33 56c-5 8-5 12 0 12s5-4 0-12z" fill="#4A8FD0"/><path d="M47 62c-4 6-4 9 0 9s4-3 0-9z" fill="#4A8FD0"/>'}</svg>`;

/* ---- örnek veri ---- */
const urunler = K.urunler.map(x => ({ ...x, durum: 'yayinda' }));
urunler.push({ id: 'ud1', g: 'seramik', ad: 'Vera Bej 60×60 Parlak', gt: 'mese', ton: '#C9B79A', ebat: '60×60 cm', kod: 'KLE-S-0090', fiyat: 780, birim: 'm²', durum: 'ud', teknik: [], yap: 'standart' },
  { id: 'ud2', g: 'batarya', ad: 'Eski Seri Lavabo Bataryası', gt: 'lavabo-bat', ton: '#C9CDD1', ebat: 'Krom', kod: 'KLE-B-0290', fiyat: 1420, birim: 'adet', durum: 'ud', teknik: [], yap: 'standart' });
const fiyatAcik = () => { try { return localStorage.getItem('kale_fiyat') !== 'kapali'; } catch (_) { return true; } };
const sNok = id => K.servisler.find(s => s.id === id);
const R1 = 'Pazartesi 14 Aralık, 09:00 ile 13:00', R2 = 'Salı 15 Aralık, 13:00 ile 17:00', R3 = 'Çarşamba 16 Aralık, 13:00 ile 17:00';
const kayit = [
  { k: 'KLS-24817', u: 'v2', kisi: 'Ayşe Demir', sehir: 'İstanbul', nokta: 'sv1', adim: 4, garanti: 'Garanti içi', kapandi: true, puan: 5, yorum: 'Servis randevuya zamanında geldi, sorun çözüldü.', t: '13.12 09:40', ariza: 'Rezervuar sürekli su kaçırıyor', parca: 'Rezervuar iç takımı (flatör ve conta seti)', rd: [R1, R2], rdD: 'onayli', adres: 'Atalar Mah. Gül Sk. No 12, Kat 3, Daire 6', satin: '02.11.2026, Örnek Yapı Market, Kartal', seri: 'P2411-0386', fatura: true, kanal: 'Uygulama, sohbet WhatsApp\'tan sürdü', sorun: 'Rezervuardan klozete sürekli su akıyor, geceleri akma sesi geliyor.', yz: 'Flatör ya da conta aşınması olası; servis yerinde teyit etti.', foto: 'k' },
  { k: 'KLS-24818', u: 'b1', kisi: 'Ayşe Demir', sehir: 'İstanbul', nokta: 'sv1', adim: 0, garanti: '', kapandi: false, t: '13.12 11:15', ariza: 'Gövde altından sızıntı', parca: 'Batarya kartuşu ve conta seti', rd: [R1, R2], rdD: 'bekliyor', adres: 'Atalar Mah. Gül Sk. No 12, Kat 3, Daire 6', satin: '02.11.2026, Örnek Yapı Market, Kartal', seri: 'P2411-0386', fatura: true, kanal: 'WhatsApp asistanı', sorun: 'Batarya gövdesinin altından su damlıyor, kolu kapalı konumda bile.', yz: 'Salmastra (O-ring) sızıntısı olası; servis yerinde teyit eder.', foto: 'b' },
  { k: 'KLS-24803', u: 'v2', kisi: 'Murat Kaya', sehir: 'Adana', nokta: 'sv4', adim: 4, garanti: 'Garanti içi', kapandi: true, puan: 4, yorum: '', t: '12.12 15:12', sorun: 'Rezervuar sürekli su akıtıyor.', yz: 'Flatör contası aşınmış olabilir.', parca: 'Flatör ve conta seti', rd: [R1], rdD: 'onayli' },
  { k: 'KLS-24795', u: 'b2', kisi: 'Selin Acar', sehir: 'Mersin', nokta: 'sv6', adim: 4, garanti: 'Garanti dışı', kapandi: false, gun: 3, t: '12.12 11:02', sorun: 'Duş çıkışında basınç düşük.', yz: 'Filtre tıkanıklığı olası.', parca: 'Duş filtre seti', rd: [R2], rdD: 'onayli' },
  { k: 'KLS-24790', u: 'v1', kisi: 'Kemal Yıldız', sehir: 'Hatay', nokta: 'sv7', adim: 2, garanti: '', kapandi: false, t: '12.12 09:30', sorun: 'Klozet kapağı kapanmıyor.', yz: 'Menteşe aparatı kırık olabilir.', parca: 'Kapak menteşe aparatı', rd: [R1], rdD: 'onayli' },
  { k: 'KLS-24771', u: 'b1', kisi: 'Funda Er', sehir: 'İstanbul', nokta: 'sv2', adim: 4, garanti: 'Garanti dışı', kapandi: true, puan: 3, yorum: 'Çözüldü ama randevu bir gün kaydı.', t: '11.12 17:48', sorun: 'Lavabo bataryasının kolu gevşek.', yz: 'Sabitleme somunu gevşemiş olabilir.', parca: 'Sabitleme somunu ve conta', rd: [R2], rdD: 'onayli' },
  { k: 'KLS-24760', u: 'v2', kisi: 'Orhan Şen', sehir: 'Adana', nokta: 'sv5', adim: 0, garanti: '', kapandi: false, t: '11.12 10:05', sorun: 'Kumanda paneli geri gelmiyor.', yz: 'Panel yayı olası.', parca: 'Kumanda paneli yayı', rd: [R1, R2], rdD: 'yeni', rdY: R3 }
];
const ADIM = ['Alındı', 'Randevu onaylandı', 'Servis inceledi', 'Parçayla yola çıktı', 'Tamamlandı'];
const ODEME = 'Garanti içi işi Kale öder, garanti dışı işi tüketici öder (tutar işlemden önce bildirilir). Tüketicinin kapanış onayı, Kale\'nin servise ödeme yapmasına esas alınır; tüketici 7 gün içinde kapatmazsa kayıt kendiliğinden kapanır.';
const BAYIP = ['Örnek Yapı Market, Kartal', 'Örnek Seramik Dünyası, Maltepe', 'Örnek İnşaat Market, Seyhan'];
const SATIS = ['Burak Yılmaz', 'Deniz Aksu', 'Emre Türk'];
const uyeler = [
  ['Burcu Aydın', 'Şantiye şefi', 'İstanbul', 'Örnek Yapı A.Ş.', 'Kartal projesi', 'Burak Yılmaz'], ['Ayşe Demir', 'Ev sahibi', 'İstanbul', '', '', ''], ['Mehmet Öz', 'Müteahhit', 'Adana', 'Öz İnşaat Ltd.', 'Seyhan Park Konutları', ''], ['Zeynep Tan', 'Mimar', 'Ankara', 'Tan Mimarlık', '', ''],
  ['Hasan Çelik', 'Usta', 'Mersin', '', '', ''], ['Sevgi Arslan', 'Ev sahibi', 'İzmir', '', '', ''], ['Ali Rıza Polat', 'Şantiye şefi', 'Hatay', 'Antakya Yapı', 'Defne Sitesi 2. Etap', ''],
  ['Örnek İnşaat Market', 'Bayi', 'Adana', 'Örnek İnşaat Market', '', ''], ['Salih Ay', 'Tali bayi', 'Adana', 'Örnek Hırdavat (Örnek İnşaat Market bağlı)', '', ''], ['Elif Bulut', 'Mimar', 'İstanbul', 'Bulut Tasarım', '', ''],
  ['Yusuf Genç', 'Usta', 'Adana', '', '', ''], ['Berna Işık', 'Müteahhit', 'İstanbul', 'Işık Yapı A.Ş.', 'Maltepe Terasları', 'Deniz Aksu'], ['Tolga Eren', 'Şantiye şefi', 'Antalya', 'Mavi Konut', 'Muratpaşa Rezidans', '']
].map(a => ({ ad: a[0], tip: a[1], sehir: a[2], firma: a[3], proje: a[4], satis: a[5] }));
const BAYI_IL = { İstanbul: 0, Adana: 2 };
const yonSec = (x, k, i) => `<div class="yon"><select data-yon="${k}:${i}" aria-label="Yönlendir"><option value="">Yönlendir</option><option value="ekip" ${x.yon === 'ekip' ? 'selected' : ''}>Bölge satış ekibi</option><option value="bayi" ${x.yon === 'bayi' ? 'selected' : ''}>Bölgedeki bayi</option></select>${x.yon === 'bayi' ? `<select data-yonb="${k}:${i}" aria-label="Örnek bayi">${BAYIP.map((b, j) => `<option value="${j}" ${(x.by ?? BAYI_IL[x.sehir] ?? 0) === j ? 'selected' : ''}>${b}</option>`).join('')}</select><small>Bayiye bildirim gider (örnek).</small>` : x.yon === 'ekip' ? '<small>Bölge satış ekibine iletildi (örnek).</small>' : ''}</div>`;
const basv = [
  { ad: 'Burcu Aydın', tip: 'Şantiye şefi', sehir: 'İstanbul', firma: 'Örnek Yapı A.Ş.', proje: 'Kartal projesi', belge: 'Vergi no 1234567890 (firma)', t: '13.12 11:20', d: '', not: 1 },
  { ad: 'Zeynep Tan', tip: 'Mimar', firma: 'Tan Mimarlık', proje: '', belge: 'Oda sicil no 48217', t: '13.12 09:05', d: '' },
  { ad: 'Mehmet Öz', tip: 'Müteahhit', sehir: 'Adana', firma: 'Öz İnşaat Ltd.', proje: 'Seyhan Park Konutları', belge: 'Vergi no 9876543210', t: '12.12 17:40', d: '', not: 1 },
  { ad: 'Hasan Çelik', tip: 'Usta', firma: '-', proje: '', belge: 'Ustalık belgesi (fotoğraf)', t: '12.12 14:12', d: '' },
  { ad: 'Salih Ay', tip: 'Tali bayi', firma: 'Örnek Hırdavat', proje: '', belge: 'Vergi no 5554443332, bağlı bayi: Örnek İnşaat Market', t: '12.12 10:31', d: '' }
];
const kamp = [['Gömme rezervuar tanıtımı', 'Tüm üyeler, uygulama içi bildirim kutusu', '12 Aralık', '9.840 görüntüleme'], ['Kalekim bahar kampanyası', 'Usta ve bayi, uygulama bildirimi izni verenlere', '2 Aralık', '3.120 açılma', 1], ['Doğum günü tebriği (otomatik)', 'Doğum günü olan ve doğum günü iznini veren üyeler', 'Her gün', '41 gönderim', 1]];
const S = { uTab: 'uyeler', sayfa: 'ozet', sec: 'KLS-24817', uf: '', ug: '', ut: '', us: '' };
const MENU = [['ozet', 'Özet', 'ev'], ['urunler', 'Ürünler', 'liste'], ['teknik', 'Teknik içerik', 'dosya'], ['servis', 'Servis kayıtları', 'servis'], ['noktalar', 'Servis noktaları', 'konum'], ['uyeler', 'Üyeler', 'kisi'], ['kampanya', 'Kampanyalar', 'zil'], ['ayar', 'Ayarlar', 'ayar']];
const BAS = { ozet: 'Özet', urunler: 'Ürünler', teknik: 'Teknik içerik', servis: 'Servis kayıtları', noktalar: 'Servis noktaları', uyeler: 'Üyeler', kampanya: 'Kampanyalar', ayar: 'Ayarlar' };
const bas = (b, sag = '') => `<div class="bas"><h1>${b}</h1>${sag}<div class="kul"><span class="av">KY</span>Kale Yönetici</div></div>`;
const gad = id => (K.gruplar.find(g => g.id === id) || {}).ad;

const sade = s => String(s).trim().toLocaleLowerCase('tr').replaceAll('ı', 'i').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('×', 'x');
const eslesir = (q, ...alanlar) => !q || sade(alanlar.join(' ')).includes(sade(q));
const temizle = '<button class="btn ik2 k" data-act="temizle">Filtreleri temizle</button>';
const kodBtn = k => `<button class="kod" aria-label="${k} kaydını incele">${k}</button>`;
const arama = (id, ad) => `<label class="arama">${IK('ara', 19)}<input type="search" ${id === 'uq' ? 'data-uq' : ''} data-ara="${id}" placeholder="${ad}" aria-label="${ad}" value="${e(S[id] || '')}"></label>`;
const durumlar = [['', 'Tüm durumlar'], ['acik', 'Açık kayıtlar'], ['0', ADIM[0]], ['1', ADIM[1]], ['2', ADIM[2]], ['3', ADIM[3]], ['4', 'Tüketici kapanışı bekleniyor'], ['kapali', 'Kapandı']];
const ARZ = [['Sızıntı, damlama', 112, 86], ['Kumanda ve mekanizma', 21, 74], ['Gevşeme, sabitleme', 38, 31], ['Kapak ve aksesuar', 9, 27]];
const ILL = [['İstanbul', 48, 2.1], ['Adana', 31, 1.8], ['Mersin', 17, 2.0], ['Hatay', 11, 3.1], ['Ankara', 9, 1.7], ['İzmir', 8, 2.0], ['Antalya', 6, 2.3]];
const YAS = [['0 ile 2 gün', 38], ['3 ile 5 gün', 21], ['6 ile 7 gün', 9], ['7 günde kendiliğinden kapanan', 14]];
function ozetGrafik() {
  const mx = Math.max(...ARZ.map(a => a[1] + a[2])), mi = Math.max(...ILL.map(a => a[1])), my = Math.max(...YAS.map(a => a[1]));
  return `<div class="uc"><div class="kart"><h2>Arıza türüne göre ürün kırılımı</h2><div class="lej"><span><i class="a"></i>Batarya</span><span><i class="b"></i>Vitrifiye</span></div>
    ${ARZ.map(a => `<div class="cb2"><span>${a[0]}</span><div class="yig" role="img" aria-label="${a[0]}: batarya ${a[1]}, vitrifiye ${a[2]}"><i class="a" style="width:${a[1] / mx * 100}%"></i><i class="b" style="width:${a[2] / mx * 100}%"></i></div><em>${a[1] + a[2]}</em></div>`).join('')}<p class="not" style="margin-top:10px">Örnek sayılardır, son 30 gün.</p></div>
    <div class="kart"><h2>İl bazında açık kayıt ve ortalama kapanış</h2><table class="mt"><thead><tr><th>İl</th><th>Açık kayıt</th><th>Ort. kapanış</th></tr></thead><tbody>${ILL.map(a => `<tr><td>${a[0]}</td><td><div class="cb2 t"><div class="yig"><i class="a" style="width:${a[1] / mi * 100}%"></i></div><em>${a[1]}</em></div></td><td class="numara">${String(a[2]).replace('.', ',')} gün</td></tr>`).join('')}</tbody></table><p class="not" style="margin-top:10px">Örnek sayılardır.</p></div>
    <div class="kart"><h2>Tüketici kapatmadı: yaşlandırma</h2>${YAS.map(a => `<div class="cb2"><span>${a[0]}</span><div class="yig"><i class="${a[0].startsWith('7 gün') ? 'b' : 'a'}" style="width:${a[1] / my * 100}%"></i></div><em>${a[1]}</em></div>`).join('')}<p class="not" style="margin-top:10px">Tamamlandıktan 7 gün sonra kayıt kendiliğinden kapanır. Örnek sayılardır.</p></div></div>`;
}
const P = {
  ozet() {
    const tipler = [['Ev sahibi, tüketici', 9210], ['Usta', 4380], ['Mimar', 1260], ['Müteahhit', 760], ['Şantiye şefi', 910], ['Tali bayi', 1180], ['Bayi', 720]], top = tipler.reduce((a, b) => a + b[1], 0), mx = 9210;
    const acik = kayit.filter(x => !x.kapandi);
    return bas('Özet', '<button class="btn" data-sayfa="servis">Servis kayıtlarını aç</button>') + `<div class="kpi"><div class="kart"><b>${top.toLocaleString('tr-TR')}</b><span>Toplam üye</span></div><div class="kart"><b>${acik.length * 21}</b><span>Açık servis kaydı</span></div><div class="kart"><b>2,3 gün</b><span>Ortalama çözüm süresi (örnek)</span></div><div class="kart"><b>412</b><span>Bu ay tüketicinin kapattığı kayıt</span></div></div>
    <div class="iki"><div class="kart"><h2>Hesap tipine göre üyeler</h2>${tipler.map(t => `<div class="cubuk"><span>${t[0]}</span><i style="width:${Math.max(4, t[1] / mx * 100)}%"></i><em>${t[1].toLocaleString('tr-TR')}</em></div>`).join('')}<p class="not" style="margin-top:12px">Örnek sayılardır.</p></div>
    <div class="kart son"><h2>Son servis kayıtları</h2><div class="kaydir"><table><thead><tr><th>Kod</th><th>Ürün</th><th>Şehir</th><th>Durum</th></tr></thead><tbody>${kayit.slice(0, 5).map(x => `<tr data-sec="${x.k}"><td>${kodBtn(x.k)}</td><td>${e(UR(x.u).ad)}</td><td>${x.sehir}</td><td>${durumR(x)}</td></tr>`).join('')}</tbody></table></div></div></div>${ozetGrafik()}`;
  },
  urunler() {
    const l = urunler.filter(x => (!S.ug || x.g === S.ug) && (!S.ud || x.durum === S.ud) && eslesir(S.uq, x.ad, x.kod, x.ebat));
    return bas('Ürünler', `<button class="btn ik2" data-act="excel">Excel ile toplu yükle</button><button class="btn" data-act="duzenle:yeni">Yeni ürün</button>`) + `<div class="arac">${arama('uq', 'Ürün adı veya kodu')}<select data-ug aria-label="Grup"><option value="">Tüm gruplar</option>${K.gruplar.map(g => `<option value="${g.id}" ${S.ug === g.id ? 'selected' : ''}>${g.ad}</option>`).join('')}</select><select data-ud aria-label="Durum"><option value="">Tüm durumlar</option><option value="yayinda" ${S.ud === 'yayinda' ? 'selected' : ''}>Yayında</option><option value="ud" ${S.ud === 'ud' ? 'selected' : ''}>Üretim dışı</option></select><span class="bosluk"></span><span style="color:var(--g3)" role="status">${l.length} ürün listeleniyor</span>${S.uq || S.ug || S.ud ? temizle : ""}</div>
    <div class="tablo"><table><thead><tr><th aria-label="Görsel"></th><th>Ürün</th><th>Grup</th><th>Kod</th><th>Liste fiyatı</th><th>Durum</th><th>İşlem</th></tr></thead><tbody>${l.map(x => `<tr><td><div class="mini">${GORSEL.gorsel(x)}</div></td><td><b>${e(x.ad)}</b><br><span style="color:var(--g3);font-size:13px">${e(x.ebat)}</span></td><td>${gad(x.g)}</td><td class="numara">${x.kod}</td><td class="numara">${TL(x.fiyat)} / ${x.birim}</td><td>${x.durum === 'ud' ? '<span class="rozet uy">Üretim dışı (UD)</span>' : '<span class="rozet ok">Yayında</span>'}</td><td class="islemler"><button class="btn ik2 k" data-act="duzenle:${x.id}">Düzenle</button> <button class="btn ik2 k" data-act="ud:${x.id}">${x.durum === 'ud' ? 'Yayına al' : 'Üretim dışı yap'}</button></td></tr>`).join('')}</tbody></table></div>`;
  },
  teknik() {
    const bel = [['Idea 2.0 Smart Asma Klozet', 'Montaj şeması, teknik çizim', 'v1', 'Yayında'], ['Gömme Rezervuar Taşıyıcı Sistemi', 'Teknik çizim, tij ayar rehberi', 'v2', 'Yayında'], ['Zero Banyo Bataryası', 'Braşman ölçüsü föyü', 'b2', 'Taslak'], ['Fontea Ankastre Duş Seti', 'Teknik çizim, gömme derinliği', 'b4', 'Yayında'], ['Idea 2.0 Yuvarlak Lavabo', 'Üst kot uygulama notu', 'v3', 'Yayında']];
    return bas('Teknik içerik', `<button class="btn" data-act="toast:Belge yükleme prototipte örnek">Belge yükle</button>`) + `<p class="not" style="margin-bottom:14px">Montaj şeması, teknik föy ve uygulama ölçüleri ürüne bağlanır; güncelleyince uygulamada anında görünür.</p><div class="tablo"><table><thead><tr><th>Ürün</th><th>İçerik</th><th>Durum</th><th>Son güncelleme</th><th></th></tr></thead><tbody>${bel.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td><td><span class="rozet ${b[3] === 'Yayında' ? 'ok' : 'uy'}">${b[3]}</span></td><td>11 Aralık 2026 (örnek)</td><td style="text-align:right"><button class="btn ik2 k" data-act="duzenle:${b[2]}">Düzenle</button></td></tr>`).join('')}</tbody></table></div>`;
  },
  servis() {
    const liste = kayit.filter(k => {
      const durum = k.kapandi ? 'kapali' : String(k.adim);
      const nokta = sNok(k.nokta);
      return (!S.durum || S.durum === durum || (S.durum === 'acik' && !k.kapandi))
        && eslesir(S.sq, k.k, k.kisi, UR(k.u).ad, k.sehir, nokta.ilce, nokta.ad, k.sorun, k.ariza);
    });
    const x = liste.find(k => k.k === S.sec) || liste[0];
    S.sec = x?.k;
    const baslik = bas('Servis kayıtları', '<a class="btn ik2" href="../mobil/index.html#servis">Mobil başvuruyu aç</a>') + `
      <div class="arac">${arama('sq', 'Takip kodu, kişi, ürün veya servis')}
        <select data-durum aria-label="Kayıt durumu">${durumlar.map(([id, metin]) => `<option value="${id}" ${S.durum === id ? 'selected' : ''}>${metin}</option>`).join('')}</select>
        ${S.sq || S.durum ? temizle : ''}<span class="bosluk"></span><span role="status">${liste.length} kayıt</span>
      </div>`;
    if (!x) return baslik + bos();
    const nk = sNok(x.nokta);
    const odeme = x.kapandi ? '<span class="rozet ok">Tüketici kapattı, ödemeye esas</span>' : '<span class="rozet">Tüketici henüz kapatmadı, ödeme bekler</span>';
    return baslik + `<div class="sv-yerlesim"><div class="tablo"><table><thead><tr><th>Takip kodu</th><th>Ürün ve kişi</th><th>Servis noktası</th><th>Durum ve garanti</th></tr></thead>
    <tbody>${liste.map(k => `<tr data-sec="${k.k}" class="${k.k === x.k ? 'sec' : ''}" aria-current="${k.k === x.k}">
      <td>${kodBtn(k.k)}<small>${k.t}</small></td><td><b>${e(UR(k.u).ad)}</b><small>${e(k.kisi)}</small></td>
      <td>${sNok(k.nokta).ilce}<small>${k.sehir}</small></td>
      <td>${durumR(k)}<small>${k.garanti || 'Garanti belirlenmedi'}</small></td></tr>`).join('')}</tbody></table></div>
    <article class="kart detay" tabindex="-1" aria-labelledby="kayit-kodu">
    <header><h2 id="kayit-kodu">${x.k}</h2>${durumR(x)}<button class="kapat" data-act="listeyeDon" aria-label="Kayıt listesine dön">${IK('kapat')}</button></header>
    <p><b>${e(UR(x.u).ad)}</b><br>${e(x.kisi)}, ${x.sehir}</p>
    <p class="sorun">${e(x.sorun)}</p>
    <div class="medya"><div class="m">${foto(x.foto === 'k' ? 'k' : '')}</div><div class="m">${foto(x.foto === 'k' ? 'k2' : '')}</div><div class="m">${foto('v')}</div></div><small>2 fotoğraf ve 1 video (temsili)</small>
    <h3>Başvuru bilgileri</h3>
    ${x.ariza ? `<div class="satir"><span>Arıza türü</span><span>${x.ariza}</span></div><div class="satir"><span>Başvuru kanalı</span><span>${x.kanal}</span></div>` : ''}
    <div class="satir"><span>Konum</span><span>${x.sehir}, ${nk.ilce} (tüketici konum izni verdi)</span></div>
    <div class="satir"><span>Adres</span><span>${e(x.adres || nk.ilce + ', ' + x.sehir + ' (örnek adres)')}</span></div>
    <h3>Satın alma bilgisi</h3>
    <div class="satir"><span>Tarih, bayi</span><span>${e(x.satin || '15.09.2026, Örnek Yapı Market')}</span></div>
    <div class="satir"><span>Seri, parti no</span><span>${e(x.seri || 'Girilmedi')}</span></div>
    <div class="satir"><span>Fatura, garanti belgesi</span><span>${x.fatura ? 'Fotoğraf eklendi (temsili)' : 'Eklenmedi'}</span></div>
    <div class="satir"><span>Olası parça (YZ önerisi)</span><span>${e(x.parca)}<br><small style="color:var(--g3)">Yalnız serviste görünür; tüketiciye gösterilmez.</small></span></div>
    <h3>Randevu talebi</h3>${rdKutu(x)}
    <h3>Servis işlemleri</h3><div class="satir"><span>Atanan servis noktası</span><select aria-label="Atanan servis noktası" data-sv="nokta">${K.servisler.map(s => `<option value="${s.id}" ${s.id === x.nokta ? 'selected' : ''}>${s.ad}</option>`).join('')}</select></div>
    <div class="satir"><span>Durum</span><select aria-label="Durum" data-sv="adim">${ADIM.map((a, i) => `<option value="${i}" ${i === x.adim ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
    <div class="satir"><span>Garanti durumu</span><div><select aria-label="Garanti durumu" data-sv="garanti"><option value="">Servis belirleyecek</option>${['Garanti içi', 'Garanti dışı', 'Ücretli'].map(g => `<option ${x.garanti === g ? 'selected' : ''}>${g}</option>`).join('')}</select><small style="display:block;color:var(--g3);margin-top:4px">Servis ürünü yerinde inceledikten sonra seçer.</small></div></div>
    <h3>Değerlendirme ve kapanış</h3><div class="satir"><span>YZ ön değerlendirmesi</span><span>${e(x.yz)}<br><small style="color:var(--g3)">Yapay zekâ önerisidir, servis teyit eder.</small></span></div>
    <div class="satir"><span>Tüketici kapanışı</span><span>${x.kapandi ? 'Kapattı, memnuniyet ' + x.puan + '/5' + (x.yorum ? '<br><small style="color:var(--g3)">Yorum: ' + e(x.yorum) + '</small>' : '') : x.adim === 4 ? `Açık, ${x.gun || 1}. gün; 7 gün içinde kapatılmazsa kendiliğinden kapanır` : 'Açık'}</span></div>
    <div class="satir" style="border:0"><span>Servis ödemesi</span>${odeme}</div><p class="not" style="margin-top:8px">${ODEME}</p><button class="btn ik2 geri" data-act="listeyeDon">Listeye dön</button></article></div>`;
  },
  noktalar() {
    return bas('Servis noktaları', `<button class="btn" data-act="toast:Yeni servis noktası formu prototipte yok">Servis noktası ekle</button>`) + `<div class="iki noktalar"><div class="harita" role="img" aria-label="Servis noktaları haritası, sade şehir noktaları">${K.servisler.map((s, i, a) => `<div class="n" style="left:${s.x * 1.1 + 4}%;top:${s.y + 8}%"><i></i>${a.findIndex(z => z.il === s.il) === i ? `<b class="et" style="${({ İstanbul: 'left:-8px;top:-30px', Adana: 'left:8px;top:-32px', Mersin: 'right:16px;top:-2px' })[s.il] || 'left:16px;top:-3px'}">${s.il}</b>` : ''}</div>`).join('')}</div>
    <div class="tablo"><table><thead><tr><th>Servis noktası</th><th>İlçe, il</th><th>Aylık kayıt (örnek)</th><th>Ort. çözüm (örnek)</th></tr></thead><tbody>${K.servisler.map(s => `<tr><td><b>${s.ad}</b><br><span style="color:var(--g3);font-size:13px">${s.tel}</span></td><td>${s.ilce}, ${s.il}</td><td>${s.say}</td><td>${s.sure}</td></tr>`).join('')}</tbody></table></div></div><p class="not" style="margin-top:12px">Servis noktası adları ve telefonlar örnektir. Harita şehir noktalarını gösterir.</p>`;
  },
  uyeler() {
    const bek = basv.filter(x => !x.d).length;
    const tabs = `<div class="arac" role="group" aria-label="Üye listeleri"><button class="btn ${S.uTab === 'uyeler' ? '' : 'ik2'} k" aria-pressed="${S.uTab === 'uyeler'}" data-utab="uyeler">Üyeler</button><button class="btn ${S.uTab === 'basvuru' ? '' : 'ik2'} k" aria-pressed="${S.uTab === 'basvuru'}" data-utab="basvuru">Başvurular (${bek})</button></div>`;
    if (S.uTab === 'basvuru') return bas('Üyeler') + tabs + `<p class="not" style="margin-bottom:12px">Mimar, müteahhit, şantiye şefi, usta ve tali bayi kayıtları Kale onayından sonra açılır. Şantiye ve firma kayıtları bölge satış ekibine ya da bölgedeki bayiye yönlendirilir.</p><div class="tablo"><table><thead><tr><th>Hesap tipi</th><th>Ad</th><th>Firma, proje</th><th>Belge</th><th>Tarih</th><th>İşlem</th></tr></thead><tbody>${basv.map((x, i) => `<tr><td>${x.tip}</td><td><b>${e(x.ad)}</b></td><td>${e(x.firma)}${x.proje ? '<br><span style="color:var(--g3);font-size:13px">' + e(x.proje) + '</span>' : ''}${x.not ? yonSec(x, 'b', i) : ''}</td><td>${e(x.belge)}</td><td>${x.t}</td><td class="islemler">${x.d ? `<span class="rozet ${x.d === 'Onaylandı' ? 'ok' : x.d === 'Reddedildi' ? 'uy' : 'k'}">${x.d}</span>` : `<button class="btn k" data-act="bonay:${i}">Onayla</button> <button class="btn ik2 k" data-act="bred:${i}">Reddet</button> <select data-bata="${i}" aria-label="Satış temsilcisine ata"><option value="">Satış temsilcisine ata</option>${SATIS.map(s => `<option>${s}</option>`).join('')}</select>`}</td></tr>`).join('')}</tbody></table></div>`;
    const l = uyeler.filter(x => (!S.ut || x.tip === S.ut) && (!S.us || x.sehir === S.us) && eslesir(S.mq, x.ad, x.proje, x.firma, x.satis));
    const tip = [...new Set(uyeler.map(x => x.tip))], seh = [...new Set(uyeler.map(x => x.sehir))];
    return bas('Üyeler', `<button class="btn ik2" data-act="toast:Dışa aktarma hazırlandı (örnek, ${l.length} kayıt)">Dışa aktar</button>`) + tabs + `<div class="arac">${arama('mq', 'Ad, firma veya proje')}<select data-ut aria-label="Hesap tipi"><option value="">Tüm hesap tipleri</option>${tip.map(t => `<option ${S.ut === t ? 'selected' : ''}>${t}</option>`).join('')}</select><select data-us aria-label="Şehir"><option value="">Tüm şehirler</option>${seh.map(t => `<option ${S.us === t ? 'selected' : ''}>${t}</option>`).join('')}</select><span class="bosluk"></span><span style="color:var(--g3)">${l.length} üye listeleniyor</span>${S.ut || S.us || S.mq ? temizle : ""}</div>
    <div class="tablo"><table><thead><tr><th>Ad</th><th>Hesap tipi</th><th>Şehir</th><th>Firma</th><th>Şantiye, proje</th><th>Satış ekibi, yönlendirme</th></tr></thead><tbody>${l.map(x => { const i = uyeler.indexOf(x), uygun = x.tip === 'Şantiye şefi' || x.tip === 'Müteahhit'; return `<tr><td><b>${e(x.ad)}</b></td><td>${x.tip}</td><td>${x.sehir}</td><td>${e(x.firma) || '-'}</td><td>${e(x.proje) || '-'}</td><td>${uygun ? (x.satis ? `<span class="rozet ok">${x.satis}</span>` : `<select data-ata="${i}" aria-label="Satış ekibine ata"><option value="">Satış ekibine ata</option>${SATIS.map(s => `<option>${s}</option>`).join('')}</select>`) + yonSec(x, 'u', i) : '<span style="color:var(--g3)">-</span>'}</td></tr>`; }).join('')}</tbody></table></div>`;
  },
  kampanya() {
    const izin = [['SMS izni veren', 5120], ['E-posta izni veren', 3870], ['Uygulama bildirimi izni veren', 7340], ['Doğum günü izni veren', 6210], ['Konum izni veren', 11980], ['Fotoğraf ve video değerlendirme izni veren', 9420]], top = 18430;
    return bas('Kampanyalar') + `<div class="iki esit"><div class="kart"><h2>Yeni kampanya</h2>
    <label class="alan"><span>Başlık</span><input required id="kb" value="Gömme rezervuar montaj rehberi"></label><label class="alan"><span>Mesaj</span><textarea required id="km">Gömme rezervuar taşıyıcı sistemi için teknik çizim ve montaj rehberi uygulamada.</textarea></label>
    <label class="alan"><span>Görsel</span><input type="file" accept="image/*"><small>Örnek: 1080×540 piksel.</small></label>
    <div class="sutun2"><label class="alan"><span>Hedef hesap tipi</span><select><option>Tüm hesap tipleri</option>${K.tipler.map(t => `<option>${t.ad}</option>`).join('')}</select></label><label class="alan"><span>Hedef şehir</span><select><option>Tüm şehirler</option><option>İstanbul</option><option>Adana</option><option>Mersin</option><option>Hatay</option></select></label></div>
    <label class="alan"><span>Kanal</span><select><option>Uygulama içi bildirim kutusu (herkese)</option><option>Uygulama bildirimi (izin verenlere)</option><option>SMS (izin verenlere)</option><option>E-posta (izin verenlere)</option></select></label>
    <div class="not" style="margin-bottom:14px">SMS, e-posta ve uygulama bildirimi yalnız ilgili ticari ileti izni olan üyelere gider; izinler İYS'ye kaydedilir. Herkese uygulama içi bildirim kutusunda gösterilir.</div>
    <button class="btn" data-act="toast:Kampanya planlandı (örnek)">Kampanyayı gönder (örnek)</button></div>
    <div><div class="kart" style="margin-bottom:14px"><h2>Önizleme</h2><div class="onizle"><small>Kale, şimdi</small><b>Gömme rezervuar montaj rehberi</b>Gömme rezervuar taşıyıcı sistemi için teknik çizim ve montaj rehberi uygulamada.</div></div>
    <div class="kart" style="margin-bottom:14px"><h2>İzin durumu (İYS, örnek)</h2>${izin.map(t => `<div class="cubuk"><span>${t[0]}</span><i style="width:${Math.max(4, t[1] / top * 100)}%"></i><em>${t[1].toLocaleString('tr-TR')}</em></div>`).join('')}<p class="not" style="margin-top:6px">${top.toLocaleString('tr-TR')} üye içinde. Ticari ileti izinleri varsayılan kapalıdır; üye üyelikte ya da Profilde açar.</p></div>
    <div class="kart"><h2>Geçmiş kampanyalar</h2><table><tbody>${kamp.map(k => `<tr><td><b>${k[0]}</b><br><span style="color:var(--g3);font-size:13px">${k[1]}</span>${k[4] ? '<br><span class="rozet uy" style="margin-top:4px">Yalnız izin verenlere</span>' : ''}</td><td style="text-align:right">${k[2]}<br><span style="color:var(--g3);font-size:13px">${k[3]}</span></td></tr>`).join('')}</tbody></table></div></div></div>`;
  },
  ayar() {
    const fa = fiyatAcik();
    return bas('Ayarlar') + `<div class="iki esit"><div class="kart"><h2>Servis</h2>
    <div class="not" style="margin-bottom:14px"><b>Ödeme ve kapanış.</b> ${ODEME}</div>
    <label class="alan"><span>Garanti dipnotu (uygulamada görünür)</span><textarea required>Garanti içi işi Kale öder, garanti dışı işi tüketici öder; tutar işlemden önce bildirilir. Garanti durumunu servis, ürünü yerinde inceledikten sonra belirler.</textarea></label><label class="alan"><span>Kaydı kendiliğinden kapatma süresi</span><select><option>Tamamlandıktan 7 gün sonra (varsayılan)</option><option>Tamamlandıktan 3 gün sonra</option><option>Tamamlandıktan 14 gün sonra</option></select><small>Servis ödemesi tüketicinin kapanışına bağlı olduğundan karar Kale'nindir.</small></label>
    <button class="btn" data-act="toast:Ayarlar kaydedildi (örnek)">Kaydet</button></div>
    <div><div class="kart" style="margin-bottom:14px"><h2>Fiyat gösterimi</h2><div class="anh"><div><b>Liste fiyatı uygulamada görünsün</b><small>Açıkken fiyatın yanında "Önerilen liste fiyatıdır; bayide değişebilir" notu çıkar. Mobil uygulama bu seçimi anında izler (aynı tarayıcıda).</small></div><button class="sw ${fa ? 'on' : ''}" role="switch" aria-checked="${fa}" aria-label="Fiyat gösterimi" data-act="fiyat"></button></div><p class="not" style="margin-top:10px">Şu an: ${fa ? 'Açık' : 'Kapalı'}.</p></div>
    <div class="kart"><h2>Kullanıcılar</h2><table><tbody>${[['Kale Yönetici', 'Tam yetki'], ['Pazarlama', 'Kampanya ve ürün'], ['Teknik bölüm', 'Teknik içerik'], ['Satış ekibi', 'Üye listesi, şantiye']].map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div></div></div>`;
  }

};
const RDALT = [R1, R2, R3];
function rdKutu(x) {
  const talep = (x.rd || []).map((r, i) => `<div class="satir"><span>${i + 1}. tercih</span><span>${r}</span></div>`).join('');
  if (x.rdD === 'onayli') return `${talep}<div class="satir"><span>Sonuç</span><span class="rozet ok">Randevu onaylandı: ${x.rd[0]}</span></div>`;
  if (x.rdD === 'yeni') return `${talep}<div class="satir"><span>Sonuç</span><span class="rozet uy">Yeni saat önerildi: ${x.rdY}. Tüketici onayı bekleniyor.</span></div>`;
  if (x.rdD === 'red') return `${talep}<div class="satir"><span>Sonuç</span><span class="rozet uy">Reddedildi, tüketiciden yeni aralık isteniyor.</span></div>`;
  return `${talep}<div class="rdbtn"><button class="btn k" data-act="rdKabul">Kabul et</button><label class="rdyeni"><span class="sr">Yeni randevu öner</span><select data-rdyeni aria-label="Yeni randevu öner"><option value="">Yeni randevu öner</option>${RDALT.map(r => `<option>${r}</option>`).join('')}</select></label><button class="btn ik2 k" data-act="rdRed">Reddet</button></div><small>Kabul edince durum "Randevu onaylandı" olur ve tüketiciye bildirim gider.</small>`;
}
function durumR(x) { return x.kapandi ? '<span class="rozet ok">Kapandı</span>' : x.adim === 4 ? '<span class="rozet uy">Tüketici kapanışı bekleniyor</span>' : `<span class="rozet k">${ADIM[x.adim]}</span>`; }

function bos() {
  return '<div class="kart sonuc-yok" role="status"><h2>Sonuç bulunamadı</h2>Aramayı kısaltın veya filtreleri temizleyin.</div>';
}
function ciz() {
  const eski = document.activeElement;
  const kaydir = $('.tablo')?.scrollLeft || 0;
  const yukseklik = $('.detay')?.scrollTop || 0;
  const onceki = $('#kayit-kodu')?.textContent;
  $('#menu').innerHTML = MENU.map(m => `<button class="${S.sayfa === m[0] ? 'on' : ''}" ${S.sayfa === m[0] ? 'aria-current="page"' : ''} data-sayfa="${m[0]}">${IK(m[2], 20)}${m[1]}</button>`).join('');
  ana.innerHTML = P[S.sayfa]();
  const tablo = $('.tablo');
  if (tablo && !$('tbody tr', tablo)) tablo.outerHTML = bos();
  else if (tablo) tablo.scrollLeft = kaydir;
  if ($('.detay') && onceki === S.sec) $('.detay').scrollTop = yukseklik;
  if (eski && !eski.isConnected) {
    const key = Object.keys(eski.dataset)[0];
    const ayni = key && $$('input,select,button').find(t => t.dataset[key] === eski.dataset[key]);
    if (ayni) ayni.focus({preventScroll:true});
  }
  const menu = $('#menu'), aktif = $('.on', menu);
  if (aktif && menu.scrollWidth > menu.clientWidth) {
    menu.scrollLeft = aktif.offsetLeft - menu.offsetLeft - (menu.clientWidth - aktif.offsetWidth) / 2;
  }
}
let donus;
function ac() {
  donus = document.activeElement;
  const kutu = $('[role="dialog"]');
  kutu.setAttribute('aria-modal','true');
  $('.kabuk').inert = true;
  document.body.classList.add('acik');
  const baslik = $('h2', kutu);
  baslik.insertAdjacentHTML('beforeend', `<button aria-label="Kapat" class="kapat" data-act="kapat">${IK('kapat')}</button>`);
  $('button', baslik).focus();
}
function kapat() {
  if (perde.hidden) return;
  perde.hidden = true;
  $$('.cekmece,.modal').forEach(x => x.remove());
  $('.kabuk').inert = false;
  document.body.classList.remove('acik');
  donus?.focus({preventScroll:true});
}
function duzenle(id) {
  const x = id === 'yeni' ? { ad: '', g: 'seramik', kod: '', fiyat: '', teknik: [['Ebat', ''], ['Yüzey', '']], yap: 'standart' } : urunler.find(y => y.id === id);
  perde.hidden = false;
  document.body.insertAdjacentHTML('beforeend', `<aside class="cekmece" role="dialog" aria-label="${id === 'yeni' ? 'Yeni ürün' : 'Ürünü düzenle'}"><h2>${id === 'yeni' ? 'Yeni ürün' : 'Ürünü düzenle'}</h2>
  <div style="display:flex;gap:14px;align-items:center;margin-bottom:14px"><div class="mini" style="width:96px;height:96px">${id === 'yeni' ? '' : GORSEL.gorsel(x)}</div><div><button class="btn ik2 k" data-act="toast:Fotoğraf yükleme prototipte örnek">Fotoğraf yükle</button><p style="color:var(--g3);font-size:13px;margin:6px 0 0">Birebir ürün fotoğrafı, açık zeminde.</p></div></div>
  <label class="alan"><span>Ürün adı</span><input required value="${e(x.ad)}"></label><div class="sutun2"><label class="alan"><span>Grup</span><select>${K.gruplar.map(g => `<option ${g.id === x.g ? 'selected' : ''}>${g.ad}</option>`).join('')}</select></label><label class="alan"><span>Ürün kodu</span><input required value="${x.kod}"></label></div>
  <label class="alan"><span>Liste fiyatı (₺)</span><input value="${x.fiyat}" inputmode="decimal"><small>Fiyatı kimin göreceği Kale kararıdır; şimdilik tüm üyelere görünür.</small></label>
  <h3 class="alt-baslik">Teknik alanlar</h3>${(x.teknik || []).map(t => `<div class="sutun2" style="margin-bottom:8px"><input value="${e(t[0])}" aria-label="Alan"><input value="${e(t[1])}" aria-label="Değer"></div>`).join('')}<button class="btn ik2 k" style="margin-bottom:14px" data-act="toast:Alan eklendi (örnek)">Alan ekle</button>
  ${['seramik', 'kalekim'].includes(x.g) ? `<label class="alan"><span>Uygun yapıştırıcı eşlemesi</span><select>${Object.entries(K.yapSeviye).map(([k, s]) => `<option ${x.yap === k ? 'selected' : ''}>${s.ad}: ${UR(s.k).ad}</option>`).join('')}</select><small>Ürün sayfasında "önerilen Kalekim yapıştırıcısı" olarak görünür.</small></label>` : ''}
  <label class="alan"><span>Montaj belgesi</span><div style="display:flex;gap:10px;align-items:center"><span class="rozet">montaj-semasi-ornek.pdf</span><button class="btn ik2 k" data-act="toast:Belge yükleme prototipte örnek">Değiştir</button></div></label>
  <div class="alt-islem"><button class="btn" data-act="kaydet">Kaydet ve yayınla</button><button class="btn ik2" data-act="kapat">Vazgeç</button></div></aside>`);
  ac();
}
function excel() {
  perde.hidden = false;
  document.body.insertAdjacentHTML('beforeend', `<div class="modal" role="dialog" aria-label="Excel ile toplu yükle"><h2>Excel ile toplu yükle</h2><p style="color:var(--g3);margin:0">Ürün, fiyat ve üretim durumunu tek dosyadan güncelleyin.</p>
  <div class="birak">Excel dosyasını buraya bırakın ya da <b>dosya seçin</b> (temsili)<br><small>Örnek dosya: urun-guncelleme.xlsx</small></div>
  <div class="tablo"><table><thead><tr><th>Kod</th><th>Ürün</th><th>Liste fiyatı</th><th>Durum</th><th>Sonuç</th></tr></thead><tbody><tr><td>310100907158</td><td>Calacatta Vela Beyaz Parlak Sırlı Granit</td><td>920 ₺</td><td>Yayında</td><td><span class="rozet ok">Fiyat güncellenecek</span></td></tr><tr><td>Örnek kod</td><td>Eski seri lavabo bataryası (örnek)</td><td>1.420 ₺</td><td>UD</td><td><span class="rozet uy">Üretim dışı kalacak</span></td></tr><tr><td>Örnek kod</td><td>Yeni rezervuar kumanda paneli (örnek)</td><td>1.150 ₺</td><td>Yayında</td><td><span class="rozet k">Yeni ürün</span></td></tr></tbody></table></div>
  <div class="alt-islem"><button class="btn" data-act="excelYukle">Yükle ve yayınla</button><button class="btn ik2" data-act="toast:Örnek şablon indirilecek">Şablonu indir</button><button class="btn ik2" data-act="kapat">Vazgeç</button></div></div>`);
  ac();
}
function hataSil(t) {
  t.removeAttribute('aria-invalid');
  t.removeAttribute('aria-describedby');
  $('.hata', t.parentElement)?.remove();
}
function dogrula() {
  let ilk;
  const alanlar = $$('[required], [inputmode="decimal"]', $('[role="dialog"]') || ana);
  for (const t of alanlar) {
    hataSil(t);
    const v = t.value.trim();
    let mesaj = '';
    if (t.required && !v) mesaj = 'Bu alanı doldurun.';
    else if (t.inputMode === 'decimal' && v && !/^\d+([,.]\d{1,2})?$/.test(v)) mesaj = 'Geçerli bir tutar yazın. En fazla iki ondalık basamak kullanın.';
    if (!mesaj) continue;
    const u = document.createElement('small');
    u.className = 'hata'; u.id = 'hata-' + alanlar.indexOf(t); u.textContent = mesaj;
    t.after(u); t.setAttribute('aria-invalid', 'true'); t.setAttribute('aria-describedby', u.id);
    ilk ||= t;
  }
  ilk?.focus();
  return !ilk;
}
const act = {
  listeyeDon() {
    const liste = $('.sv-yerlesim .tablo');
    if (!liste) return;
    $('.detay').hidden = true;
    liste.parentElement.classList.add('tam');
    $('.sec .kod', liste)?.focus({preventScroll:true});
    $('.sec', liste)?.scrollIntoView({block:'center'});
  },
  temizle() {
    const alanlar = {urunler:['ug','ud','uq'], servis:['sq','durum'], uyeler:['ut','us','mq']};
    for (const k of alanlar[S.sayfa]) S[k] = '';
    ciz(); $('[data-ara]')?.focus();
  },
  excel, duzenle, kapat, toast: toast,
  fiyat() { try { localStorage.setItem('kale_fiyat', fiyatAcik() ? 'kapali' : 'acik'); } catch (_) {} ciz(); toast('Fiyat gösterimi ' + (fiyatAcik() ? 'açıldı' : 'kapatıldı') + ' (örnek)'); },
  rdKabul() { const x = kayit.find(k => k.k === S.sec); x.rdD = 'onayli'; x.adim = Math.max(x.adim, 1); ciz(); toast('Randevu kabul edildi; tüketiciye bildirim gitti (örnek)'); },
  rdRed() { const x = kayit.find(k => k.k === S.sec); x.rdD = 'red'; ciz(); toast('Talep reddedildi; tüketiciden yeni aralık istenecek (örnek)'); },
  bonay(i) { basv[i].d = 'Onaylandı'; ciz(); toast(basv[i].ad + ' onaylandı; uygulamada bildirim gitti (örnek)'); },
  bred(i) { basv[i].d = 'Reddedildi'; ciz(); toast(basv[i].ad + ' başvurusu reddedildi (örnek)'); },
  ud(id) { const x = urunler.find(y => y.id === id); x.durum = x.durum === 'ud' ? 'yayinda' : 'ud'; ciz(); toast(x.durum === 'ud' ? x.ad + ' üretim dışı; uygulamadan kaldırıldı' : x.ad + ' yayına alındı'); },
  kaydet() { if (!dogrula()) return; kapat(); toast('Ürün kaydedildi, uygulamada güncellendi (örnek)'); },
  excelYukle() { kapat(); toast('3 satır işlendi: 1 fiyat, 1 UD, 1 yeni ürün (örnek)'); }
};
document.addEventListener('error', ev => {
  const img = ev.target;
  if (img.matches?.('.mini img')) {
    const ikon = document.createElement('small');
    ikon.textContent = 'Görsel yok';
    img.replaceWith(ikon);
  }
}, true);
document.addEventListener('click', ev => {
  const t = ev.target;
  const ut = t.closest('[data-utab]'); if (ut) { S.uTab = ut.dataset.utab; ciz(); return; }
  const m = t.closest('[data-sayfa]'); if (m) { S.sayfa = m.dataset.sayfa; kapat(); ciz(); window.scrollTo(0, 0); ana.focus({preventScroll:true}); return; }
  const a = t.closest('[data-act]'); if (a) { const [k, ...r] = a.dataset.act.split(':'); if (k === 'toast' && ['kampanya','ayar'].includes(S.sayfa) && !dogrula()) return;
    act[k](r.join(':')); return; }
  const s = t.closest('[data-sec]'); if (s) {
    if (S.sayfa === 'ozet') { S.sq = S.durum = ''; S.sayfa = 'servis'; }
    S.sec = s.dataset.sec;
    ciz();
    $('.detay').focus({preventScroll:true});
    if (matchMedia('(max-width:945px)').matches) $('.detay').scrollIntoView({block:'start'});
    else if ($('.detay').getBoundingClientRect().top < 0) $('.detay').scrollIntoView({block:'start'});
    return;
  }
  if (t === perde) kapat();
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') {
    if (!perde.hidden) kapat();
    else if (ev.target.closest('.detay')) act.listeyeDon();
  } });
document.addEventListener('change', ev => {
  const t = ev.target, x = kayit.find(k => k.k === S.sec);
  if (t.dataset.rdyeni !== undefined && t.value) { x.rdD = 'yeni'; x.rdY = t.value; ciz(); toast('Yeni saat önerildi; tüketici onayına gitti (örnek)'); return; }
  if (t.dataset.yon) { const [k, i] = t.dataset.yon.split(':'), o = (k === 'b' ? basv : uyeler)[+i]; o.yon = t.value; ciz(); toast(t.value === 'bayi' ? 'Bayiye bildirim gitti: ' + BAYIP[o.by ?? BAYI_IL[o.sehir] ?? 0] + ' (örnek)' : t.value === 'ekip' ? 'Bölge satış ekibine iletildi (örnek)' : 'Yönlendirme kaldırıldı'); return; }
  if (t.dataset.yonb) { const [k, i] = t.dataset.yonb.split(':'), o = (k === 'b' ? basv : uyeler)[+i]; o.by = +t.value; ciz(); toast('Bayiye bildirim gitti: ' + BAYIP[o.by] + ' (örnek)'); return; }
  if (t.hasAttribute('data-durum')) { S.durum = t.value; ciz(); }
  if (t.dataset.sv) { x[t.dataset.sv] = t.dataset.sv === 'adim' ? +t.value : t.value; ciz(); toast('Kayıt güncellendi (örnek)'); }
  if (t.dataset.ug !== undefined) { S.ug = t.value; ciz(); } if (t.dataset.ud !== undefined) { S.ud = t.value; ciz(); }
  if (t.dataset.ut !== undefined) { S.ut = t.value; ciz(); } if (t.dataset.us !== undefined) { S.us = t.value; ciz(); }
  if (t.dataset.bata !== undefined && t.value) { basv[+t.dataset.bata].d = 'Atandı: ' + t.value; ciz(); toast('Satış temsilcisine atandı: ' + t.value); }
  if (t.dataset.ata !== undefined && t.value) { uyeler[+t.dataset.ata].satis = t.value; ciz(); toast('Satış ekibine atandı: ' + t.value); }
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.hasAttribute('aria-invalid')) hataSil(t);
  if (t.dataset.ara) {
    S[t.dataset.ara] = t.value;
    // Klavyeyi ve imleci korumak için arama kutusunu yerinde bırak.
    const sonuc = document.createElement('div');
    sonuc.innerHTML = P[S.sayfa]();
    const arac = t.closest('.arac');
    const yeniArac = $('[data-ara]', sonuc).closest('.arac');
    const tablo = $('.tablo', sonuc);
    if (tablo && !$('tbody tr', tablo)) tablo.outerHTML = bos();
    const kutu = t.closest('.arama');
    for (const alan of [...arac.children]) if (alan !== kutu) alan.remove();
    $('.arama', yeniArac).remove();
    arac.append(...yeniArac.children);
    arac.nextElementSibling.replaceWith(yeniArac.nextElementSibling);
    if (S.sayfa === 'uyeler') $('.bas', ana).replaceWith($('.bas', sonuc));
  }
  if (t.id === 'km' || t.id === 'kb') {
    $('.onizle b').textContent = $('#kb').value;
    $('.onizle').lastChild.textContent = $('#km').value;
  }
});
window.panelGit = (s, extra) => { S.sayfa = s; if (extra === 'basvuru') S.uTab = 'basvuru'; kapat(); ciz(); if (extra === 'duzenle') duzenle('s2'); if (extra === 'excel') excel(); };
const h = location.hash.slice(1); if (Object.hasOwn(P, h)) S.sayfa = h; else if (h.startsWith('kayit:')) { const kd = h.slice(6); if (kayit.some(k => k.k === kd)) { S.sayfa = 'servis'; S.sec = kd; } }
ciz();
if (h.startsWith('kayit:') && $('.detay')) $('.detay').scrollIntoView({ block: 'start' });
})();
