/* Designius Glass — site davranışları */
(function () {
  "use strict";
  var kok = document.documentElement;
  var U = window.URUNLER || [];
  var K = window.KATEGORILER || {};
  var I = window.ILETISIM || {};
  var ince = window.matchMedia("(pointer: fine)").matches;
  var azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GORSEL = "assets/img/urunler/";

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function urun(id) { for (var i = 0; i < U.length; i++) if (U[i].id === id) return U[i]; return null; }
  function wa(mesaj) { return "https://wa.me/" + I.whatsapp + "?text=" + encodeURIComponent(mesaj); }
  function kacis(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var IKON = {
    arti: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    tamam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
    kapat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    sol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
    sag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    mesaj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8.4 8.4 0 0 1-12.3 7.4L3.5 20l1.2-4A8.4 8.4 0 1 1 20 11.5Z"/><path d="M9 10.5h6M9 13.5h4"/></svg>'
  };

  /* ---------- Isı: yukarıda sıcak, aşağıda soğuk ---------- */
  var ust = $(".ust");
  var bekliyor = false;
  function kaydirma() {
    bekliyor = false;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    kok.style.setProperty("--isi", (1 - p).toFixed(3));
    if (ust) ust.classList.toggle("kaydi", window.scrollY > 30);
  }
  window.addEventListener("scroll", function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(kaydirma); } }, { passive: true });
  kaydirma();

  /* ---------- Mobil menü ---------- */
  var menuDugme = $(".menu-dugme");
  if (menuDugme) menuDugme.addEventListener("click", function () {
    var acik = ust.classList.toggle("menu-acik");
    menuDugme.setAttribute("aria-expanded", acik ? "true" : "false");
  });

  /* ---------- Camda gezen ışık ---------- */
  function isikBagla(el) {
    if (!ince || el.dataset.isik) return;
    el.dataset.isik = "1";
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    el.addEventListener("pointerleave", function () { el.style.removeProperty("--mx"); el.style.removeProperty("--my"); });
  }
  /* Telefonda: telefonu eğdikçe cam parlar */
  if (!ince && !azHareket) {
    window.addEventListener("deviceorientation", function (e) {
      if (e.gamma == null) return;
      var x = 50 + Math.max(-40, Math.min(40, e.gamma)) * 1.4;
      var y = 20 + Math.max(-40, Math.min(40, (e.beta || 45) - 45)) * 1.2;
      kok.style.setProperty("--gx", x.toFixed(1) + "%");
      kok.style.setProperty("--gy", y.toFixed(1) + "%");
    }, { passive: true });
  }

  /* ---------- Kart eğilmesi ---------- */
  function egimBagla(el) {
    if (!ince || azHareket || el.dataset.egim) return;
    el.dataset.egim = "1";
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = "perspective(900px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" + (x * 7).toFixed(2) + "deg) translateY(-4px)";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  }

  /* ---------- Kaydırınca belirme ---------- */
  var gozcu = "IntersectionObserver" in window ? new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) { if (g.isIntersecting) { g.target.classList.add("gorundu"); gozcu.unobserve(g.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: .08 }) : null;
  function belirt(el) { if (gozcu) gozcu.observe(el); else el.classList.add("gorundu"); }

  function hazirla(kapsam) {
    $$(".cam", kapsam).forEach(isikBagla);
    $$(".kart, .parca", kapsam).forEach(egimBagla);
    $$(".goster", kapsam).forEach(belirt);
  }

  /* ---------- Sipariş listesi ---------- */
  var liste = [];
  try { liste = JSON.parse(localStorage.getItem("dg-liste") || "[]"); } catch (e) { liste = []; }
  liste = liste.filter(function (s) { return urun(s.id); });
  function kaydet() { try { localStorage.setItem("dg-liste", JSON.stringify(liste)); } catch (e) {} }
  function toplam() { return liste.reduce(function (t, s) { return t + s.adet; }, 0); }

  var ortak = document.createElement("div");
  ortak.innerHTML =
    '<div class="perde" data-perde></div>' +
    '<aside class="liste-panel cam" aria-label="Sipariş listesi" aria-hidden="true">' +
      '<div class="panel-bas"><h2>Sipariş listen</h2><button class="kapat" data-kapat aria-label="Kapat">' + IKON.kapat + '</button></div>' +
      '<div class="panel-ic" data-liste></div>' +
      '<div class="panel-alt">' +
        '<label class="gizli" for="liste-not">Not</label>' +
        '<textarea id="liste-not" placeholder="Not ekle: renk, ölçü, hediye paketi…"></textarea>' +
        '<a class="btn btn-dolu" data-gonder href="#" target="_blank" rel="noopener">' + IKON.mesaj + 'WhatsApp ile gönder</a>' +
        '<small>Fiyat ve kargo bilgisini WhatsApp\'tan iletiyoruz.</small>' +
      '</div>' +
    '</aside>' +
    '<div class="pencere cam" role="dialog" aria-modal="true" aria-label="Ürün" aria-hidden="true">' +
      '<button class="kapat" data-kapat aria-label="Kapat">' + IKON.kapat + '</button>' +
      '<div class="pencere-ic" data-pencere></div>' +
    '</div>' +
    '<div class="bildirim cam" role="status" aria-live="polite"><i></i><span></span></div>';
  while (ortak.firstChild) document.body.appendChild(ortak.firstChild);

  var perde = $("[data-perde]"), panel = $(".liste-panel"), pencere = $(".pencere"), bildirim = $(".bildirim");
  var notAlani = $("#liste-not");
  hazirla(document);

  function rozetGuncelle(zipla) {
    $$(".rozet").forEach(function (r) {
      var n = toplam(); r.textContent = n; r.classList.toggle("var", n > 0);
      if (zipla) { r.classList.remove("zipla"); void r.offsetWidth; r.classList.add("zipla"); }
    });
    $$("[data-ekle]").forEach(function (b) {
      var var_ = liste.some(function (s) { return s.id === b.getAttribute("data-ekle"); });
      b.classList.toggle("eklendi", var_);
      if (b.classList.contains("ekle")) b.innerHTML = var_ ? IKON.tamam : IKON.arti;
    });
  }

  function listeCiz() {
    var kutu = $("[data-liste]");
    if (!liste.length) {
      kutu.innerHTML = '<div class="bos"><i></i><p>Listen şimdilik boş.<br>Beğendiğin parçaları + ile ekleyebilirsin.</p><a class="btn cam btn-kucuk" href="magaza.html">Mağazaya git</a></div>';
    } else {
      kutu.innerHTML = liste.map(function (s) {
        var u = urun(s.id);
        return '<div class="satir"><img src="' + GORSEL + u.gorsel + '" alt=""><div><b>' + kacis(u.ad) + '</b><small>' + K[u.kategori] + '</small></div>' +
          '<div class="adet"><button data-azalt="' + u.id + '" aria-label="Azalt">−</button><span>' + s.adet + '</span><button data-arttir="' + u.id + '" aria-label="Arttır">+</button></div></div>';
      }).join("");
    }
    gonderGuncelle();
  }
  function gonderGuncelle() {
    var b = $("[data-gonder]");
    var satirlar = liste.map(function (s) { var u = urun(s.id); return "• " + u.ad + " (" + s.adet + " adet)"; });
    var m = "Merhaba Designius Glass! Şu parçalar için fiyat ve kargo bilgisi almak istiyorum:\n" + satirlar.join("\n");
    if (notAlani.value.trim()) m += "\n\nNot: " + notAlani.value.trim();
    b.href = liste.length ? wa(m) : wa("Merhaba Designius Glass! Ürünleriniz hakkında bilgi almak istiyorum.");
  }
  notAlani.addEventListener("input", gonderGuncelle);

  function ekle(id) {
    var s = liste.filter(function (x) { return x.id === id; })[0];
    if (s) s.adet++; else liste.push({ id: id, adet: 1 });
    kaydet(); rozetGuncelle(true); listeCiz();
    bildir(urun(id).ad + " listene eklendi");
  }
  function degistir(id, d) {
    for (var i = 0; i < liste.length; i++) if (liste[i].id === id) {
      liste[i].adet += d; if (liste[i].adet <= 0) liste.splice(i, 1); break;
    }
    kaydet(); rozetGuncelle(false); listeCiz();
  }
  var bildirimZaman;
  function bildir(m) {
    $("span", bildirim).textContent = m;
    bildirim.classList.add("goster-b");
    clearTimeout(bildirimZaman);
    bildirimZaman = setTimeout(function () { bildirim.classList.remove("goster-b"); }, 2400);
  }

  function panelAc() { bildirim.classList.remove("goster-b"); listeCiz(); panel.classList.add("acik"); panel.setAttribute("aria-hidden", "false"); perde.classList.add("acik"); setTimeout(function () { $(".kapat", panel).focus(); }, 60); }
  function hepsiniKapat() {
    panel.classList.remove("acik"); panel.setAttribute("aria-hidden", "true");
    pencere.classList.remove("acik"); pencere.setAttribute("aria-hidden", "true");
    perde.classList.remove("acik");
    if (location.hash.indexOf("#urun=") === 0) history.replaceState(null, "", location.pathname + location.search);
  }

  /* ---------- Ürün penceresi ---------- */
  var gezinListe = [], gezinSira = 0;
  function pencereAc(id, listeIds) {
    var u = urun(id); if (!u) return;
    gezinListe = listeIds && listeIds.length ? listeIds : U.map(function (x) { return x.id; });
    gezinSira = Math.max(0, gezinListe.indexOf(id));
    var soru = "Merhaba! \"" + u.ad + "\" hakkında fiyat ve kargo bilgisi alabilir miyim?";
    $("[data-pencere]").innerHTML =
      '<div class="pencere-gorsel"><img src="' + GORSEL + u.gorsel + '" alt="' + kacis(u.ad) + '"></div>' +
      '<div class="pencere-yazi">' +
        '<span class="kart-kat">' + K[u.kategori] + '</span>' +
        '<h2>' + kacis(u.ad) + '</h2>' +
        '<p>' + kacis(u.aciklama) + '</p>' +
        '<ul>' + (u.detay || []).map(function (d) { return "<li>" + kacis(d) + "</li>"; }).join("") + '</ul>' +
        '<div class="fiyat-not">Her parça el yapımı ve tek. Fiyat ve kargo bilgisi için bize yazman yeterli.</div>' +
        '<div class="dugmeler">' +
          '<a class="btn btn-dolu" href="' + wa(soru) + '" target="_blank" rel="noopener">' + IKON.mesaj + 'WhatsApp\'tan sor</a>' +
          '<button class="btn cam" data-ekle="' + u.id + '">' + IKON.arti + 'Listeye ekle</button>' +
        '</div>' +
        (gezinListe.length > 1 ? '<div class="gezin"><button data-onceki aria-label="Önceki parça">' + IKON.sol + '</button><button data-sonraki aria-label="Sonraki parça">' + IKON.sag + '</button></div>' : '') +
      '</div>';
    hazirla(pencere);
    pencere.classList.add("acik"); pencere.setAttribute("aria-hidden", "false"); perde.classList.add("acik");
    history.replaceState(null, "", "#urun=" + u.id);
  }
  function gezin(d) {
    if (!gezinListe.length) return;
    gezinSira = (gezinSira + d + gezinListe.length) % gezinListe.length;
    pencereAc(gezinListe[gezinSira], gezinListe);
  }

  /* ---------- Tıklamalar ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-ekle],[data-liste-ac],[data-kapat],[data-perde],[data-azalt],[data-arttir],[data-urun],[data-onceki],[data-sonraki],[data-filtre]");
    if (!t) return;
    if (t.hasAttribute("data-ekle")) { e.preventDefault(); e.stopPropagation(); ekle(t.getAttribute("data-ekle")); }
    else if (t.hasAttribute("data-liste-ac")) { e.preventDefault(); panelAc(); }
    else if (t.hasAttribute("data-kapat") || t.hasAttribute("data-perde")) hepsiniKapat();
    else if (t.hasAttribute("data-azalt")) degistir(t.getAttribute("data-azalt"), -1);
    else if (t.hasAttribute("data-arttir")) degistir(t.getAttribute("data-arttir"), 1);
    else if (t.hasAttribute("data-onceki")) gezin(-1);
    else if (t.hasAttribute("data-sonraki")) gezin(1);
    else if (t.hasAttribute("data-urun")) {
      var kap = t.closest("[data-urunler],[data-portfolyo]");
      if (!kap) return;
      e.preventDefault();
      var ids = $$("[data-urun]", kap).map(function (x) { return x.getAttribute("data-urun"); });
      pencereAc(t.getAttribute("data-urun"), ids);
    }
    else if (t.hasAttribute("data-filtre")) filtrele(t);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hepsiniKapat();
    if (pencere.classList.contains("acik")) {
      if (e.key === "ArrowLeft") gezin(-1);
      if (e.key === "ArrowRight") gezin(1);
    }
  });

  /* ---------- Ürün kartları ---------- */
  function kartHTML(u, i, tiklanir) {
    var gorsel = '<img src="' + GORSEL + u.gorsel + '" alt="' + kacis(u.ad) + '" loading="lazy" width="800" height="800">';
    var ac = tiklanir ? 'button type="button" class="kart-gorsel" data-urun="' + u.id + '" aria-label="' + kacis(u.ad) + ' detayları"' : 'a class="kart-gorsel" href="magaza.html#urun=' + u.id + '"';
    var kapa = tiklanir ? "button" : "a";
    return '<article class="kart cam goster" style="--gecikme:' + (i % 4 * .07).toFixed(2) + 's">' +
      '<' + ac + '>' + gorsel + '</' + kapa + '>' +
      '<div class="kart-yazi"><span class="kart-kat">' + K[u.kategori] + '</span><h3>' + kacis(u.ad) + '</h3></div>' +
      '<div class="kart-alt"><small>Fiyat için yazın</small><button class="ekle" data-ekle="' + u.id + '" aria-label="' + kacis(u.ad) + ' listeye ekle">' + IKON.arti + '</button></div>' +
    '</article>';
  }
  var BICIM = ["uzun", "kare", "genis", "kare", "uzun", "genis"];
  function parcaHTML(u, i) {
    return '<button type="button" class="parca cam goster ' + BICIM[i % BICIM.length] + '" data-urun="' + u.id + '" style="--gecikme:' + (i % 3 * .08).toFixed(2) + 's">' +
      '<span class="kart-gorsel"><img src="' + GORSEL + u.gorsel + '" alt="' + kacis(u.ad) + '" loading="lazy" width="800" height="800"></span>' +
      '<span class="parca-yazi"><b>' + kacis(u.ad) + '</b><span>' + K[u.kategori] + '</span></span></button>';
  }

  function doldur(kap, kat) {
    var tur = kap.getAttribute("data-urunler");
    var limit = parseInt(kap.getAttribute("data-limit") || "0", 10);
    var secili = U.filter(function (u) { return (tur !== "one" || u.one) && (!kat || kat === "hepsi" || u.kategori === kat); });
    if (limit) secili = secili.slice(0, limit);
    var tiklanir = kap.hasAttribute("data-tiklanir");
    kap.innerHTML = secili.map(function (u, i) { return kartHTML(u, i, tiklanir); }).join("");
    hazirla(kap); rozetGuncelle(false);
  }
  function duvarDoldur(kap, kat) {
    var secili = U.filter(function (u) { return !kat || kat === "hepsi" || u.kategori === kat; });
    var sinir = parseInt(kap.getAttribute("data-limit") || "0", 10);
    if (sinir) secili = secili.filter(function (u, i) { return i % 3 === 0 || u.one; }).slice(0, sinir);
    kap.innerHTML = secili.map(parcaHTML).join("");
    hazirla(kap);
  }
  $$("[data-urunler]").forEach(function (k) { doldur(k); });
  $$("[data-portfolyo]").forEach(function (k) { duvarDoldur(k); });

  /* Filtre düğmeleri */
  $$("[data-filtreler]").forEach(function (bar) {
    var html = '<button class="filtre cam" data-filtre="hepsi" aria-pressed="true">Tümü</button>';
    Object.keys(K).forEach(function (k) { html += '<button class="filtre cam" data-filtre="' + k + '" aria-pressed="false">' + K[k] + '</button>'; });
    bar.innerHTML = html; hazirla(bar);
  });
  function filtrele(dugme) {
    var bar = dugme.closest("[data-filtreler]");
    $$("[data-filtre]", bar).forEach(function (b) { b.setAttribute("aria-pressed", b === dugme ? "true" : "false"); });
    var hedef = $(bar.getAttribute("data-filtreler"));
    var kat = dugme.getAttribute("data-filtre");
    if (hedef.hasAttribute("data-portfolyo")) duvarDoldur(hedef, kat); else doldur(hedef, kat);
  }

  /* Adres çubuğundaki ürünü aç (ör. magaza.html#urun=kolye-gun-dogumu) */
  if (location.hash.indexOf("#urun=") === 0) {
    var hid = decodeURIComponent(location.hash.slice(6));
    if (urun(hid)) setTimeout(function () { pencereAc(hid); }, 350);
  }

  /* ---------- İletişim formu → WhatsApp ---------- */
  var form = $("[data-form]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ad = form.ad.value.trim(), konu = form.konu.value, mesaj = form.mesaj.value.trim();
    var m = "Merhaba Designius Glass!" + (ad ? " Ben " + ad + "." : "") + "\nKonu: " + konu + "\n\n" + mesaj;
    window.open(wa(m), "_blank", "noopener");
  });

  rozetGuncelle(false);

  /* ---------- Açılış ---------- */
  var acilis = $(".acilis");
  if (acilis) {
    var gordu = false;
    try { gordu = sessionStorage.getItem("dg-acilis") === "1"; } catch (e) {}
    var bitir = function () { acilis.classList.add("bitti"); setTimeout(function () { acilis.remove(); }, 800); };
    if (gordu || azHareket) acilis.remove();
    else {
      try { sessionStorage.setItem("dg-acilis", "1"); } catch (e) {}
      acilis.addEventListener("click", bitir);
      setTimeout(bitir, 2900);
    }
  }
})();
