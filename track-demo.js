/* אתר הבדיקה בלבד: נתוני דוגמה לעמוד מעקב ההזמנה. הקובץ הזה לא קיים באתר האמיתי. הקוד לכניסה: 123456 */
(function () {
  "use strict";
  var DAY = 86400000, now = Date.now();
  function done(n, first) { var o = {}, i; for (i = 0; i < n; i++) o[i] = now - Math.max(0, first - i * 5) * DAY; return o; }
  function adv() { try { return Math.max(0, Math.min(3, parseInt(localStorage.getItem("ae_demo_adv"), 10) || 0)); } catch (e) { return 0; } }
  window.AE_TRACK_DEMO = function () {
    return [
      { no: "1003", name: "ישראל ישראלי", addr: "הרצל 1, אשדוד", title: "ויטרינה לסלון ודלת כניסה", done: done(4 + adv(), 24), upd: "הייצור הסתיים והמוצרים עברו בקרת איכות. ממתינים לתיאום מועד התקנה.", updAt: now - 2 * DAY, eta: "בעוד כשבועיים", next: "נציג החברה יתקשר לתאם יום התקנה", ua: now },
      { no: "1001", name: "ישראל ישראלי", addr: "הרצל 1, אשדוד", title: "חלונות לקומה שנייה", done: done(7, 60), upd: "", updAt: 0, eta: "", next: "", ua: now - 30 * DAY }
    ];
  };
  document.addEventListener("DOMContentLoaded", function () {
    var g = document.getElementById("tr-gate"); if (!g) return;
    var p = document.createElement("p"); p.className = "tr-note"; p.textContent = "אתר בדיקה: נתוני דוגמה בלבד, לא נשלחת הודעה. מקלידים כל מספר נייד, והקוד הוא 123456.";
    g.appendChild(p);
    /* במקום המנהל באפליקציה: כפתור שמקדם את הזמנה 1003 בשלב, כדי לראות את ההודעה הקופצת */
    var o = document.getElementById("tr-out"), b = document.createElement("button"), m = document.createElement("p");
    b.type = "button"; b.className = "btn ghost"; b.id = "demo-adv"; b.style.width = "100%"; b.style.marginTop = "18px"; b.textContent = "אתר בדיקה: לדמות שהמנהל סימן שלב נוסף";
    m.className = "tr-note"; m.textContent = "אפשר ללחוץ ולעבור מיד לעמוד אחר באתר. ההודעה תקפוץ שם. אם נשארים כאן, היא תקפוץ בתוך כמה שניות.";
    b.addEventListener("click", function () { var n = adv() + 1; try { localStorage.setItem("ae_demo_adv", String(n > 3 ? 0 : n)); } catch (e) {}
      m.textContent = n > 3 ? "ההזמנה חזרה לשלב ההתחלתי. לחצו שוב כדי לקדם אותה." : "סומן שלב נוסף. אפשר לעבור עכשיו לעמוד אחר באתר."; });
    o.appendChild(b); o.appendChild(m);
  });
})();
