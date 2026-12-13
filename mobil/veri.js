/* Örnek veri: tüm fiyat, ölçü, kişi ve servis bilgileri örnektir. */
window.K = (() => {
const TL = n => n.toLocaleString('tr-TR') + ' ₺';
const gruplar = [
  { id: 'seramik', ad: 'Seramik', alt: 'Duvar, yer, büyük ebat' },
  { id: 'kalekim', ad: 'Kalekim', alt: 'Yapıştırıcı, derz dolgusu' },
  { id: 'batarya', ad: 'Batarya', alt: 'Lavabo, banyo, mutfak' },
  { id: 'vitrifiye', ad: 'Vitrifiye', alt: 'Lavabo, klozet, rezervuar' }
];
const urunler = [
  { id: 's1', g: 'seramik', ad: 'Calacatta Vela Beyaz Parlak Sırlı Granit', gt: 'damar', ton: '#ECEAE6', ebat: '60×60 cm', seri: 'Calacatta Vela', yer: 'Yer ve duvar; iç ve dış mekân', fiyat: 890, birim: 'm²', kod: '310100907158', yap: 'standart', foto: 'seramik-1.jpg', mekan: 'seramik-1.jpg',
    ozet: 'Beyaz zemin üzerinde ince gri damarlı, mermer görünümlü sırlı granit. Banyo, mutfak, iç ve dış mekânda kullanılır.',
    teknik: [['Ebat', '60×60 cm'], ['Kalınlık', '8 mm'], ['Yüzey', 'Parlak'], ['Seri', 'Calacatta Vela'], ['Kullanım', 'Yer ve duvar']] },
  { id: 's2', g: 'seramik', ad: 'Calacatta Unique Parlak Porselen Plaka', gt: 'damar', ton: '#ECEAE6', ebat: '120×280 cm', seri: 'Kalebodur, Calacatta Unique', yer: 'Duvar ve yer, büyük ebat', fiyat: 2350, birim: 'm²', kod: '310101113906', yap: 'ikili', foto: 'seramik-2.jpg', mekan: 'seramik-2.jpg',
    ozet: 'Kalebodur\'un beyaz zemin üzerinde damarlı mermer desenli, büyük ebatlı porselen plakası.',
    teknik: [['Ebatlar', '120×120 cm (8 mm); 120×280 ve 160×320 cm (6 mm)'], ['Yüzey', 'Parlak'], ['Marka', 'Kalebodur'], ['Seri', 'Calacatta Unique']] },
  { id: 's3', g: 'seramik', ad: 'KSF Woodline Meşe Mat Porselen Plaka', gt: 'mese', ton: '#B08A62', ebat: '100×300 cm', seri: 'Kalesinterflex, Woodline', yer: 'Yer ve duvar, ince plaka', fiyat: 1980, birim: 'm²', kod: '310101103753', yap: 'profesyonel', foto: 'seramik-3.jpg', mekan: 'seramik-3.jpg',
    ozet: 'Meşe tonlarında, ahşap görünümlü, rektifiyeli ve ince kalınlıklı Kalesinterflex porselen plaka.',
    teknik: [['Ebat', '100×300 cm'], ['Kalınlık', '5 mm'], ['Yüzey', 'Mat'], ['Kenar', 'Rektifiyeli'], ['Marka', 'Kalesinterflex']] },
  { id: 's4', g: 'seramik', ad: 'KSF Luxury Cement Gri Mat Porselen Plaka', gt: 'beton', ton: '#8E9195', ebat: '120×360 cm', seri: 'Kalesinterflex, Luxury Cement', yer: 'Yer ve duvar, çok büyük ebat', fiyat: 2480, birim: 'm²', kod: '310101103377', yap: 'ikili', foto: 'seramik-4.jpg', mekan: 'seramik-4.jpg',
    ozet: 'Çimento görünümlü, gri tonlu, rektifiyeli ve çok büyük ebatlı Kalesinterflex porselen plaka.',
    teknik: [['Ebatlar', '120×360 ve 100×300 cm (5 mm); 120×280 ve 160×320 cm (6 mm); 120×120 cm (8 mm)'], ['Yüzey', 'Mat'], ['Kenar', 'Rektifiyeli'], ['Marka', 'Kalesinterflex']] },
  { id: 's5', g: 'seramik', ad: 'Pulpis M. Gri Parlak Duvar Karosu', gt: 'koyu', ton: '#9A9DA2', ebat: '40×80 cm', seri: 'Pulpis Majestic', yer: 'Duvar', fiyat: 640, birim: 'm²', kod: '310100204802', yap: 'ekonomik', foto: 'seramik-5.jpg', mekan: 'seramik-5.jpg',
    ozet: 'Gri zeminde mermer damarları taşıyan, parlak yüzeyli dikdörtgen duvar karosu.',
    teknik: [['Ebat', '40×80 cm'], ['Kalınlık', '9 mm'], ['Yüzey', 'Parlak'], ['Kenar', 'Rektifiyesiz'], ['Kullanım', 'Duvar']] },

  { id: 'k1', g: 'kalekim', ad: '1051 Kalekim Seramik Yapıştırma Harcı', gt: 'torba', seviye: 'ekonomik', sinif: 'C1TE', ton: '#7FB2DA', ebat: '25 kg torba', seri: 'Seramik yapıştırma', fiyat: 215, birim: 'torba', kod: '1051', foto: 'kalekim-1.jpg',
    ozet: 'Kayma özelliği azaltılmış, uzun çalışma süreli, çimento esaslı standart seramik yapıştırma harcı.',
    teknik: [['Sınıf', 'C1TE (TS EN 12004)'], ['Ambalaj', '25 kg kraft torba, 5 kg torba'], ['Esas', 'Çimento']] },
  { id: 'k2', g: 'kalekim', ad: '1055 Granitech Esnek Yapıştırma Harcı', gt: 'torba', seviye: 'standart', sinif: 'C2TE', ton: '#1F5FA8', ebat: '25 kg torba', seri: 'Granitech', fiyat: 310, birim: 'torba', kod: '1055', foto: 'kalekim-3.jpg',
    ozet: 'Granit, büyük ebatlı seramik ve porselen kaplamaları yapıştırmak için yüksek performanslı, çimento esaslı harç.',
    teknik: [['Sınıf', 'C2TE (TS EN 12004)'], ['Ambalaj', '25 kg kraft torba'], ['Kullanım', 'Granit, porselen, büyük ebat seramik']] },
  { id: 'k3', g: 'kalekim', ad: '1054 Technoflex Esnek Yapıştırma Harcı', gt: 'torba', seviye: 'profesyonel', sinif: 'C2TE S1', ton: '#1F5FA8', ebat: '25 kg torba', seri: 'Technoflex', fiyat: 395, birim: 'torba', kod: '1054', foto: 'kalekim-2.jpg',
    ozet: 'S1 esneklik sınıfında; iç ve dış mekânda seramik, granit ve porselen için çimento esaslı yapıştırma harcı.',
    teknik: [['Sınıf', 'C2TE S1 (TS EN 12004)'], ['Ambalaj', '25 kg kraft torba'], ['Kullanım', 'İç ve dış mekân']] },
  { id: 'k4', g: 'kalekim', ad: '1059 Ultratech İki Bileşenli Yapıştırma Harcı', gt: 'torba2', seviye: 'ikili', sinif: 'C2FTE S2', ton: '#1F5FA8', ebat: '25 kg toz + 7,5 lt sıvı', seri: 'Ultratech', fiyat: 890, birim: 'set', kod: '1059', foto: 'kalekim-4.jpg',
    ozet: 'Hızlı priz alan, çok esnek (S2), iki bileşenli harç. Büyük ebatlı seramik, granit ve porselen için; özellikle dış mekânda.',
    teknik: [['Sınıf', 'C2FTE S2 (TS EN 12004)'], ['Ambalaj', 'Toz 25 kg kraft torba; sıvı 7,5 lt bidon'], ['Özellik', 'Ekstra hızlı priz, çok esnek']] },
  { id: 'k5', g: 'kalekim', ad: '2300 Fuga Flex Esnek Derz Dolgu (1–6 mm)', gt: 'kova', ton: '#2E9E4F', ebat: '5 kg torba', seri: 'Fuga Flex', fiyat: 168, birim: 'paket', kod: '2300', foto: 'kalekim-5.jpg',
    ozet: '1 ile 6 mm derz aralıkları için esnek, su emiciliği düşük, çimento esaslı derz dolgu malzemesi.',
    teknik: [['Derz aralığı', '1 ile 6 mm'], ['Ambalaj', '1 kg ve 5 kg torba; 20 kg kraft torba'], ['Özellik', 'Esnek, düşük su emme']] },

  { id: 'b1', g: 'batarya', ad: 'Arris Lavabo Bataryası', gt: 'lavabo-bat', ton: '#C9CDD1', ebat: 'Krom', seri: 'Arris', fiyat: 2450, birim: 'adet', kod: '410200504727', foto: 'batarya-1.jpg',
    ozet: 'Keskin köşeli hatlara sahip, tek delikli krom lavabo bataryası.',
    teknik: [['Yüzey', 'Krom'], ['Montaj', 'Tek delikli, lavabo üstü'], ['Seri', 'Arris'], ['Bağlantı', 'Yarım inç (örnek)']] },
  { id: 'b2', g: 'batarya', ad: 'Zero Banyo Bataryası', gt: 'banyo-bat', ton: '#C9CDD1', ebat: 'Krom', seri: 'Zero', fiyat: 2740, birim: 'adet', kod: '410200500509', foto: 'batarya-2.jpg',
    ozet: 'Yuvarlak hatlı, krom kaplı, duvar tipi banyo (küvet) bataryası. Duvardan çıkan iki bağlantıya takılır.',
    teknik: [['Yüzey', 'Krom'], ['Tip', 'Duvar tipi, küvet ve duş'], ['Seri', 'Zero'], ['Braşman aralığı', '15 cm, merkezden merkeze (sektör standardı)']] },
  { id: 'b4', g: 'batarya', ad: 'Fontea Ankastre Duş Seti', gt: 'banyo-bat', ton: '#C9CDD1', ebat: 'Krom', seri: 'Fontea', fiyat: 6480, birim: 'set', kod: '410200505964', cizim: 'd', foto: 'batarya-3.jpg',
    ozet: 'Tepe duşu, el duşu ve ankastre bataryadan oluşan krom ankastre duş seti. Teknik çizim sekmesinde örnek ölçüler var.',
    teknik: [['Yüzey', 'Krom'], ['İçerik', 'Tepe duşu, el duşu, ankastre batarya'], ['Seri', 'Fontea'], ['Ölçüler', 'Teknik çizim sekmesinde (örnek çizim)']] },

  { id: 'v1', g: 'vitrifiye', ad: 'Idea 2.0 Smart Asma Klozet, Taharet Delikli', gt: 'klozet', ton: '#F4F4F2', ebat: '52×36 cm', seri: 'Idea 2.0', fiyat: 5890, birim: 'adet', kod: '310200100281', teknikOrnek: true, cizim: 'v', foto: 'vitrifiye-1.jpg',
    ozet: 'Yuvarlak hatlı, beyaz, taharet delikli asma klozet; kapak ayrı satılır. Gömme rezervuar taşıyıcısıyla birlikte kurulur.',
    teknik: [['Ebat', '52×36 cm'], ['Yüzey', 'Parlak'], ['Tip', 'Asma, taharet delikli'], ['Kapak', 'Hariç, ayrı satılır'], ['Tijler arası', '230 mm (taşıyıcı çiziminden)'], ['Montaj yüksekliği', 'Üst kenar zeminden 40 ile 43 cm (örnek)']] },
  { id: 'v2', g: 'vitrifiye', ad: 'Gömme Rezervuar Taşıyıcı Sistemi', gt: 'rezervuar', ton: '#BCC0C4', ebat: '1160 ile 1235 mm taşıyıcı', seri: 'Asma klozet için', fiyat: 7450, birim: 'set', kod: 'Örnek kod', teknikOrnek: true, foto: '../2026-12-13-1950-gomme-rezervuar-teknik-cizim.jpg',
    ozet: 'Asma klozetin duvara taşıyıcısıyla kurulduğu Kale gömme rezervuar sistemi. Ölçüler Kale teknik çiziminden.',
    teknik: [['Taşıyıcı yüksekliği', '1160 ile 1235 mm, ayarlı'], ['Genişlik', '492 mm'], ['Rezervuar gövdesi', '795 mm'], ['Derinlik', '160 mm'], ['Gider çıkışı', '220 / 265 mm'], ['Klozet tijleri arası', '230 mm']] },
  { id: 'v3', g: 'vitrifiye', ad: 'Idea 2.0 Yuvarlak Lavabo 60×45 cm', gt: 'lavabo', ton: '#F4F4F2', ebat: '60×45 cm', seri: 'Idea 2.0', fiyat: 3120, birim: 'adet', kod: '310200200440', foto: 'vitrifiye-3.jpg',
    ozet: 'Yuvarlak hatlı, beyaz parlak, ayakla uyumlu klasik duvar lavabosu. 55×45 ve 50×45 cm ebatları da var.',
    teknik: [['Ebat', '60×45 cm (ayrıca 55×45 ve 50×45)'], ['Yüzey', 'Parlak'], ['Seri', 'Idea 2.0'], ['Önerilen üst kot', '84 ile 85 cm, zeminden (örnek)']] },
];
const yapSeviye = {
  ekonomik: { ad: 'Temel, C1TE', k: 'k1', not: 'Normal koşullarda duvar ve orta ebat karolar.' },
  standart: { ad: 'Güçlendirilmiş, C2TE', k: 'k2', not: 'Granit ve porselen karolar; yüksek yapışma dayanımı.' },
  profesyonel: { ad: 'Esnek, C2TE S1', k: 'k3', not: 'Uzun ve ince plakalar, dış mekân; esnemeye dayanır.' },
  ikili: { ad: 'Çok esnek, C2FTE S2', k: 'k4', not: 'Çok büyük ebatlı plakalar ve dış mekân; tam yüzey yapışma.' }
};
const yapGerekce = {
  standart: 'Sırlı granit yer karosu için yapışma dayanımı yüksek C2TE sınıfı önerilir.',
  ikili: 'Bu ebatta plakanın arkasında boşluk kalırsa plaka çatlayabilir. Çok esnek, iki bileşenli harç tam yüzey yapışma sağlar.',
  profesyonel: 'İnce ve uzun plaka esnemeye duyarlıdır. S1 esneklik sınıfındaki harç kenar kalkmasını önler.',
  ekonomik: 'Duvar karosu için C1TE sınıfı standart harç yeterlidir.'
};
const alet = {
  seramik: ['Çentikli mala (10 mm, büyük ebatta 12 mm)', 'Karo seviye çıtası ve lazer', 'Karo kesme makinesi', 'Lastik tokmak', 'Derz çıtası (2 mm)'],
  kalekim: ['Temiz kova ve karıştırıcı uç (düşük devir)', 'Çentikli mala', 'Derz lastiği', 'Sünger ve temiz su'],
  batarya: ['Ayarlanabilir anahtar', 'Teflon bant', 'Eksantrik anahtarı', 'Gömme lokma takımı (stop valf için)'],
  vitrifiye: ['Gömme lokma takımı', 'Su terazisi (60 cm)', 'Matkap, 10 mm beton ucu', 'Silikon tabancası', 'Metre ve kurşun kalem']
};
const montajKisa = {
  seramik: ['Zemin temiz, kuru ve düz olmalı; 2 metrede 3 mm üstü sapma düzeltilir.', 'Yapıştırıcı çentikli malayla sürülür, büyük ebatta karonun arkasına da ince tabaka çekilir.', 'Karolar 2 mm derz çıtasıyla yerleştirilir, lastik tokmakla oturtulur.', 'Derz dolgusu 24 saat sonra uygulanır.'],
  kalekim: ['Torbadaki su oranına uyun; tahminle su eklemeyin.', 'Karıştırıcıyla topaksız olana kadar karıştırın, 5 dakika dinlendirip yeniden karıştırın.', 'Karışım açık kalma süresi içinde kullanılır; kuruyan tabaka tekrar kullanılmaz.'],
  batarya: ['Ana su vanasını kapatın ve eski bataryayı çıkarın.', 'Eksantrikleri teflon bantla sarıp 15 cm aralıkla yerleştirin, su terazisiyle kontrol edin.', 'Bataryayı takın, kapak rozetlerini son olarak sıkın, sonra su verip sızıntıya bakın.'],
  vitrifiye: ['Montaj yüksekliğini zeminden işaretleyin.', 'Bağlantı aletlerinin doğru olduğunu kontrol edin.', 'Su bağlantısını yaptıktan sonra sızıntı kontrolü yapın.']
};
/* servis noktaları (örnek) */
const servisler = [
  { id: 'sv1', ad: 'Kartal Teknik Servis', il: 'İstanbul', ilce: 'Kartal', x: 21, y: 22, tel: '0216 555 01 01', say: 41, sure: '1,8 gün' },
  { id: 'sv2', ad: 'Maltepe Yapı Servis', il: 'İstanbul', ilce: 'Maltepe', x: 20, y: 22.6, tel: '0216 555 02 02', say: 36, sure: '2,1 gün' },
  { id: 'sv3', ad: 'Pendik Çözüm Servis', il: 'İstanbul', ilce: 'Pendik', x: 22, y: 23, tel: '0216 555 03 03', say: 29, sure: '2,4 gün' },
  { id: 'sv4', ad: 'Seyhan Montaj ve Servis', il: 'Adana', ilce: 'Seyhan', x: 56, y: 63, tel: '0322 555 04 04', say: 58, sure: '1,6 gün' },
  { id: 'sv5', ad: 'Çukurova Teknik', il: 'Adana', ilce: 'Çukurova', x: 55.4, y: 62.6, tel: '0322 555 05 05', say: 33, sure: '2,0 gün' },
  { id: 'sv6', ad: 'Yenişehir Servis Noktası', il: 'Mersin', ilce: 'Yenişehir', x: 50, y: 66, tel: '0324 555 06 06', say: 47, sure: '1,9 gün' },
  { id: 'sv7', ad: 'Antakya Yapı Servis', il: 'Hatay', ilce: 'Antakya', x: 63, y: 75, tel: '0326 555 07 07', say: 22, sure: '3,1 gün' },
  { id: 'sv8', ad: 'Çankaya Teknik Servis', il: 'Ankara', ilce: 'Çankaya', x: 40, y: 38, tel: '0312 555 08 08', say: 52, sure: '1,7 gün' },
  { id: 'sv9', ad: 'Bornova Servis', il: 'İzmir', ilce: 'Bornova', x: 8, y: 47, tel: '0232 555 09 09', say: 44, sure: '2,0 gün' },
  { id: 'sv10', ad: 'Muratpaşa Servis', il: 'Antalya', ilce: 'Muratpaşa', x: 26, y: 72, tel: '0242 555 10 10', say: 31, sure: '2,3 gün' }
];
const yakin = q => {
  q = (q || '').toLowerCase('tr');
  const seç = il => servisler.filter(s => s.il === il);
  const mes = [[3.2, 5.9, 8.4], [1.4, 4.8, 9.1], [2.2, 3.9, 6.7]];
  let l = seç('İstanbul'), m = mes[0];
  if (/adana|seyhan|çukurova/.test(q)) { l = seç('Adana').concat(seç('Mersin')); m = mes[1]; }
  else if (/mersin|yenişehir/.test(q)) { l = [servisler[5], servisler[3], servisler[4]]; m = mes[2]; }
  else if (/hatay|antakya/.test(q)) { l = [servisler[6], servisler[5], servisler[3]]; m = [2.7, 14.2, 21.5]; }
  return l.slice(0, 3).map((s, i) => ({ ...s, km: m[i] }));
};
const tipler = [
  { id: 'tuketici', ad: 'Ev sahibi, tüketici', acik: 'Evim için ürün bilgisi ve servis' },
  { id: 'usta', ad: 'Usta', acik: 'Seramik, tesisat, montaj ustası' },
  { id: 'mimar', ad: 'Mimar', acik: 'Mimar ya da iç mimar' },
  { id: 'muteahhit', ad: 'Müteahhit', acik: 'Yapı ve konut projeleri' },
  { id: 'sef', ad: 'Şantiye şefi', acik: 'Şantiyede ürün ve servis takibi' },
  { id: 'tali', ad: 'Tali bayi', acik: 'Bir bayiye bağlı satış noktası' },
  { id: 'bayi', ad: 'Bayi', acik: 'Kale ürünü satan işletme' }
];

/* Metraj hesabı. Kaynaklar:
   Yapıştırıcı tüketimi (kalekim.com ürün sayfaları, "Tüketim" satırı; PDF teknik föy bulunamadı):
     1051: https://www.kalekim.com/1051-kalekim (ortalama 3-5 kg/m2, 25 kg kraft torba)
     1055 Granitech: https://www.kalekim.com/1055-granitech (ortalama 3-5 kg/m2, 25 kg kraft torba)
     1054 Technoflex: https://www.kalekim.com/1054-technoflex (ortalama 3-5 kg/m2, 25 kg kraft torba)
     1059 Ultratech: https://www.kalekim.com/1059-ultratech (ortalama 4,5-6,5 kg/m2 kombine yöntem; 25 kg toz + 7,5 lt sıvı)
   Derz dolgu 2300 Fugaflex: https://www.kalekim.com/2300-fugaflex (1 kg, 5 kg polietilen torba, 20 kg kraft torba; 32 renk).
     Sayfada tüketim tablosu yok, yalnız "Tüketim Hesaplama" aracına (https://www.kalekim.com/tuketim-hesapla: karo en, boy, derz derinliği, derz genişliği, alan) bağlanıyor;
     aracın formülü yayımlanmamış. Bu yüzden derz tüketimi ÖRNEK formülle hesaplanır: kg/m2 = (en+boy)/(en*boy) * kalınlık * derz genişliği * 1,6 (mm; yoğunluk 1,6 örnek).
   Renk adları: Kalekim 2023-1 Fiyat Listesi, "Fugaflex Derz Dolgu (1-6 mm)" bölümü (stok kodları 2351-2398):
     https://static.kalekim.com/file/2/2/2023-1%20Kalekim%20Fiyat%20Listesi/c92fcce5-b3d9-418a-9784-2ec8dc9cf056
   Renk kutucuklarının hex tonları ÖRNEKTİR (kartela görseli ya da hex değeri sitede yok); adlar gerçektir. */
const hesap = {
  fire: 0.10,
  yap: {
    k1: { min: 3, max: 5, kg: 25, birim: 'torba', amb: '25 kg', url: 'https://www.kalekim.com/1051-kalekim' },
    k2: { min: 3, max: 5, kg: 25, birim: 'torba', amb: '25 kg', url: 'https://www.kalekim.com/1055-granitech' },
    k3: { min: 3, max: 5, kg: 25, birim: 'torba', amb: '25 kg', url: 'https://www.kalekim.com/1054-technoflex' },
    k4: { min: 4.5, max: 6.5, kg: 25, birim: 'set', amb: '25 kg toz + 7,5 lt sıvı', url: 'https://www.kalekim.com/1059-ultratech' }
  },
  derz: { kg: 5, yog: 1.6, ad: '2300 Fuga Flex', url: 'https://www.kalekim.com/2300-fugaflex' },
  kalinlik: { s1: 8, s2: 6, s3: 6, s4: 6, s5: 9 }, // örnek kalınlıklar (mm); s1 ürün adında 8 mm yazar
  renkEsle: { s1: 'Beyaz', s2: 'Beyaz', s3: 'Kapadokya Kızıl Kahve', s4: 'Uludağ Gri', s5: 'Gri' },
  renkler: [
    ['Beyaz', '#F4F3EF'],
    ['Vanilya', '#F1E6C8'],
    ['Yasemin', '#F3EBD3'],
    ['Kapadokya Krem', '#EADBB8'],
    ['Fildişi', '#EFE6D2'],
    ['Pudra', '#E3CFC6'],
    ['Gül Kurusu', '#CFA9A0'],
    ['Kapadokya Bej', '#D8C29D'],
    ['Didim Bej', '#CDB68E'],
    ['Bahama Bej', '#C8B38B'],
    ['Saten Gri', '#C7C9CB'],
    ['Gri', '#A3A6A9'],
    ['Uludağ Gri', '#8D9094'],
    ['Avanos Bej', '#CBB08A'],
    ['Ürgüp Bej', '#C1A47E'],
    ['Nevşehir Bej', '#B9A07C'],
    ['Sütlü Kahve', '#A98B6B'],
    ['Milet Kahve', '#8A6A4C'],
    ['Kahverengi', '#6F4E37'],
    ['Kapadokya Kızıl Kahve', '#8B5A3C'],
    ['Kotto', '#B8693F'],
    ['Atlas Mavi', '#4F7FB0'],
    ['Akdeniz Mavi', '#3E8FB5'],
    ['Havuz Mavi', '#4FB4D8'],
    ['Hardal Sarı', '#D1A12B'],
    ['Çağla Yeşili', '#A6C49A'],
    ['Antrasit', '#4A4D52'],
    ['Siyah', '#1E1F21'],
    ['Ceviz', '#5A3F2C'],
    ['Saten Sarı', '#E3CE7A'],
    ['Kakao', '#4B3126'],
    ['Bitter', '#2F2220']
  ]
};
return { TL, hesap, gruplar, urunler, yapSeviye, yapGerekce, alet, montajKisa, servisler, yakin, tipler,
  u: id => urunler.find(x => x.id === id), grup: id => urunler.filter(x => x.g === id) };
})();
