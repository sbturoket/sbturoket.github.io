/* ---------- Dil seçimi (TR / EN) ---------- */
(function () {
  const ogeler = document.querySelectorAll("[data-en]");
  ogeler.forEach(el => { el.dataset.tr = el.innerHTML; });
  function uygula(dil) {
    ogeler.forEach(el => { el.innerHTML = dil === "en" ? el.dataset.en : el.dataset.tr; });
    document.documentElement.lang = dil;
    document.querySelectorAll(".dil button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dil === dil)));
    try { localStorage.setItem("dil", dil); } catch (e) {}
  }
  document.querySelectorAll(".dil button").forEach(b => b.addEventListener("click", () => uygula(b.dataset.dil)));
  let kayitli = "tr";
  try { kayitli = localStorage.getItem("dil") || "tr"; } catch (e) {}
  if (kayitli === "en") uygula("en");
})();

/* ---------- Belge açılma sayaçları (GoatCounter olayları) ---------- */
(function () {
  const KOD = "sbturoket";
  const linkler = document.querySelectorAll("[data-indir]");
  if (!linkler.length) return;
  // Tıklanınca "acilis-<anahtar>" olayı sayılır
  linkler.forEach(a => a.addEventListener("click", () => {
    try {
      if (window.goatcounter && window.goatcounter.count)
        window.goatcounter.count({ path: "acilis-" + a.dataset.indir, title: a.closest(".kart")?.querySelector("h3")?.textContent || a.dataset.indir, event: true });
    } catch (e) {}
  }));
  // Sayıları göster
  const anahtarlar = [...new Set([...linkler].map(a => a.dataset.indir))];
  const sayiya = t => parseInt(String(t).replace(/\D/g, ""), 10) || 0;
  Promise.all(anahtarlar.map(k =>
    fetch(`https://${KOD}.goatcounter.com/counter/${encodeURIComponent("acilis-" + k)}.json`)
      .then(r => r.ok ? r.json() : { count: "0" })
      .catch(() => null)
      .then(j => {
        if (!j) return null;
        const n = sayiya(j.count);
        document.querySelectorAll(`[data-sayac="${k}"]`).forEach(el => { el.textContent = n.toLocaleString("tr-TR"); });
        return n;
      })
  )).then(liste => {
    if (liste.every(n => n === null)) return; // sayaç hizmetine ulaşılamadı: "—" kalır
    const toplam = liste.reduce((t, n) => t + (n || 0), 0);
    document.querySelectorAll("[data-sayac-toplam]").forEach(el => { el.textContent = toplam.toLocaleString("tr-TR"); });
  });
})();

const yil = document.getElementById("yil");
if (yil) yil.textContent = new Date().getFullYear();
