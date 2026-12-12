/* אתר הבדיקה בלבד: נתוני דוגמה לעמוד מעקב ההזמנה. הקובץ הזה לא קיים באתר האמיתי. הקוד לכניסה: 123456 */
(function () {
  "use strict";
  var DAY = 86400000, now = Date.now();
  function done(n, first) { var o = {}, i; for (i = 0; i < n; i++) o[i] = now - (first - i * 5) * DAY; return o; }
  window.AE_TRACK_DEMO = function () {
    return [
      { no: "1003", name: "ישראל ישראלי", addr: "הרצל 1, אשדוד", title: "ויטרינה לסלון ודלת כניסה", done: done(4, 24), upd: "הייצור הסתיים והמוצרים עברו בקרת איכות. ממתינים לתיאום מועד התקנה.", updAt: now - 2 * DAY, eta: "בעוד כשבועיים", next: "נציג החברה יתקשר לתאם יום התקנה", ua: now },
      { no: "1001", name: "ישראל ישראלי", addr: "הרצל 1, אשדוד", title: "חלונות לקומה שנייה", done: done(7, 60), upd: "", updAt: 0, eta: "", next: "", ua: now - 30 * DAY }
    ];
  };
  document.addEventListener("DOMContentLoaded", function () {
    var g = document.getElementById("tr-gate"); if (!g) return;
    var p = document.createElement("p"); p.className = "tr-note"; p.textContent = "אתר בדיקה: נתוני דוגמה בלבד, לא נשלחת הודעה. מקלידים כל מספר נייד, והקוד הוא 123456.";
    g.appendChild(p);
  });
})();
