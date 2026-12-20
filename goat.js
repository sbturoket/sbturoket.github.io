/* Görüntülenme sayacı (GoatCounter). Sayaç kapalıysa ya da hata olursa hiçbir şey gösterilmez. */
(function () {
  var KOD = "sbturoket"; // goatcounter.com'da açılan hesabın kodu
  var taban = "https://" + KOD + ".goatcounter.com/counter/";
  document.querySelectorAll("[data-gc]").forEach(function (el) {
    var yol = el.getAttribute("data-gc") === "SAYFA" ? location.pathname : "TOTAL";
    fetch(taban + encodeURIComponent(yol) + ".json")
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (j) { if (!j || !j.count) return; el.querySelector(".gc-sayi").textContent = j.count; el.hidden = false; })
      .catch(function () {});
  });
})();
