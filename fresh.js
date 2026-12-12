/* אתר הבדיקה בלבד: אם העמוד שבדפדפן ישן מהגרסה שבשרת, טוענים אותו מחדש פעם אחת. */
(function () {
  "use strict";
  var b = document.currentScript.getAttribute("data-b");
  fetch("ver.txt?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (v) {
    v = v.trim(); if (!v || v === b) return;
    try { if (sessionStorage.getItem("ae_fresh") === v) return; sessionStorage.setItem("ae_fresh", v); } catch (e) { return; }
    location.reload();
  }).catch(function () {});
})();
