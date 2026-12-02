/* Designius Glass — ürün listesi
   Yeni ürün eklemek için bir satır kopyalayıp değiştir.
   kategori: kolye | kupe | bilezik | boncuk | anahtarlik | sus
   one: true  → ana sayfada "öne çıkanlar"da görünür
   gorsel: assets/img/urunler/ içindeki dosya (gerçek fotoğraf gelince .jpg/.webp yazman yeterli) */

window.KATEGORILER = {
  kolye: "Kolye",
  kupe: "Küpe",
  bilezik: "Bilezik",
  boncuk: "Boncuk",
  anahtarlik: "Anahtarlık",
  sus: "Süs"
};

window.URUNLER = [
  { id: "kolye-gun-dogumu", ad: "Gün Doğumu Kolye", kategori: "kolye", one: true,
    aciklama: "Kehribardan mercana dönen damla, sabahın ilk ışığı gibi sıcak. İçinde küçük bir mercan boncuk saklı.",
    detay: ["El yapımı Murano cam", "Damla boyu ~3,5 cm", "Paslanmaz çelik zincir"], gorsel: "kolye-gun-dogumu.svg" },
  { id: "kolye-buz-damlasi", ad: "Buz Damlası Kolye", kategori: "kolye", one: true,
    aciklama: "Soğumuş camın en saf hâli. Işığı içine alıp turkuaz bir kalple geri veriyor.",
    detay: ["El yapımı Murano cam", "Damla boyu ~3,5 cm", "Paslanmaz çelik zincir"], gorsel: "kolye-buz-damlasi.svg" },
  { id: "kolye-gece-mavisi", ad: "Gece Mavisi Kolye", kategori: "kolye",
    aciklama: "Derin kobalt bir damla; akşam kıyafetlerine sessiz bir parıltı.",
    detay: ["El yapımı Murano cam", "Damla boyu ~3,5 cm", "Paslanmaz çelik zincir"], gorsel: "kolye-gece-mavisi.svg" },

  { id: "kupe-mercan-damla", ad: "Mercan Damla Küpe", kategori: "kupe", one: true,
    aciklama: "Yaz akşamlarının rengi. Hafif, sallandıkça ışık yakalayan iki küçük damla.",
    detay: ["El yapımı cam", "Boy ~4 cm", "Antialerjik kanca"], gorsel: "kupe-mercan-damla.svg" },
  { id: "kupe-deniz", ad: "Deniz Küpe", kategori: "kupe",
    aciklama: "Dalyan kıyılarının turkuazı kulağında. Her gün takılacak kadar sade.",
    detay: ["El yapımı cam", "Boy ~4 cm", "Antialerjik kanca"], gorsel: "kupe-deniz.svg" },
  { id: "kupe-fusya", ad: "Fuşya Küpe", kategori: "kupe",
    aciklama: "Cesur bir pembe, bal rengi bir boncukla dengeleniyor.",
    detay: ["El yapımı cam", "Boy ~4 cm", "Antialerjik kanca"], gorsel: "kupe-fusya.svg" },

  { id: "bilezik-yaz", ad: "Yaz Bilezik", kategori: "bilezik", one: true,
    aciklama: "Mercan ve turkuaz boncuklar sırayla dizildi; bileğinde küçük bir tatil.",
    detay: ["El yapımı cam boncuklar", "Esnek ip, standart bilek", "Ölçüye göre yapılabilir"], gorsel: "bilezik-yaz.svg" },
  { id: "bilezik-bal", ad: "Bal Bilezik", kategori: "bilezik",
    aciklama: "Bal sarısı ile buz mavisi; sıcakla soğuğun buluştuğu yer.",
    detay: ["El yapımı cam boncuklar", "Esnek ip, standart bilek", "Ölçüye göre yapılabilir"], gorsel: "bilezik-bal.svg" },
  { id: "bilezik-zumrut", ad: "Zümrüt Bilezik", kategori: "bilezik",
    aciklama: "Yeşilin canlısı, araya serpiştirilmiş kehribar ışıltılar.",
    detay: ["El yapımı cam boncuklar", "Esnek ip, standart bilek", "Ölçüye göre yapılabilir"], gorsel: "bilezik-zumrut.svg" },

  { id: "boncuk-murano-noktali", ad: "Noktalı Murano Boncuk", kategori: "boncuk",
    aciklama: "Kobalt gövde üzerinde bal rengi noktalar. Kendi takını tasarlayanlar için.",
    detay: ["Tek boncuk, ~1,8 cm", "Delik çapı ~2 mm", "Set hâlinde de yapılır"], gorsel: "boncuk-murano-noktali.svg" },
  { id: "boncuk-alev-sarmal", ad: "Alev Boncuk", kategori: "boncuk", one: true,
    aciklama: "Kehribar gövdede fuşya kıvılcımlar; şişte doğduğu alevin hatırası.",
    detay: ["Tek boncuk, ~1,8 cm", "Delik çapı ~2 mm", "Set hâlinde de yapılır"], gorsel: "boncuk-alev-sarmal.svg" },
  { id: "boncuk-deniz-kopugu", ad: "Deniz Köpüğü Boncuk", kategori: "boncuk",
    aciklama: "Turkuazın içinde buz mavisi kabarcıklar.",
    detay: ["Tek boncuk, ~1,8 cm", "Delik çapı ~2 mm", "Set hâlinde de yapılır"], gorsel: "boncuk-deniz-kopugu.svg" },

  { id: "anahtarlik-kalp", ad: "Cam Kalp Anahtarlık", kategori: "anahtarlik", one: true,
    aciklama: "Cebinde taşıyabileceğin küçük, parlak bir kalp. Hediye için birebir.",
    detay: ["El yapımı cam", "Kalp ~4 cm", "Çelik halka"], gorsel: "anahtarlik-kalp.svg" },
  { id: "anahtarlik-nazar", ad: "Nazar Anahtarlık", kategori: "anahtarlik",
    aciklama: "Kobalt mavisi, buz mavisi gözüyle; eski bir geleneğin el yapımı hâli.",
    detay: ["El yapımı cam", "Boncuk ~3,5 cm", "Çelik halka"], gorsel: "anahtarlik-nazar.svg" },
  { id: "anahtarlik-gunes", ad: "Güneş Anahtarlık", kategori: "anahtarlik",
    aciklama: "Bal sarısı bir küre, ortasında mercan bir güneş.",
    detay: ["El yapımı cam", "Boncuk ~3,5 cm", "Çelik halka"], gorsel: "anahtarlik-gunes.svg" },

  { id: "sus-gunes-yakalayici", ad: "Güneş Yakalayıcı", kategori: "sus", one: true,
    aciklama: "Pencerene as; gün boyunca odaya kehribar ve mavi ışıklar dağıtsın.",
    detay: ["El yapımı cam küre", "Çap ~7 cm", "Asma ipiyle birlikte"], gorsel: "sus-gunes-yakalayici.svg" },
  { id: "sus-deniz-kuresi", ad: "Deniz Küresi", kategori: "sus",
    aciklama: "Turkuaz bir küre, içinden geçen kobalt akıntılar.",
    detay: ["El yapımı cam küre", "Çap ~7 cm", "Asma ipiyle birlikte"], gorsel: "sus-deniz-kuresi.svg" },
  { id: "sus-gul-kurusu", ad: "Gül Kurusu Küre", kategori: "sus",
    aciklama: "Fuşya ve bal tonlarında, romantik bir köşe için.",
    detay: ["El yapımı cam küre", "Çap ~7 cm", "Asma ipiyle birlikte"], gorsel: "sus-gul-kurusu.svg" }
];

window.ILETISIM = {
  whatsapp: "905442973486",
  telefon: "+90 544 297 34 86",
  instagram: "designiusglass"
};
