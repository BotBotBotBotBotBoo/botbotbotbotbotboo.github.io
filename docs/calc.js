(function () {
  "use strict";
  function num(id) {
    var el = document.getElementById(id);
    if (!el) return 0;
    var v = parseFloat(el.value);
    return isNaN(v) || v < 0 ? 0 : v;
  }
  function fmtUsd(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }
  function recalc() {
    var eksClusters = num("in-eks");
    var rdsY1Vcpu = num("in-rds-y1");
    var rdsY3Vcpu = num("in-rds-y3");
    var redisNodes = num("in-redis");
    var eksAnnual = eksClusters * 4380;
    var rdsAnnual = rdsY1Vcpu * 876 + rdsY3Vcpu * 1752;
    var redisAnnual = redisNodes * 1650;
    var totalAnnual = eksAnnual + rdsAnnual + redisAnnual;
    var totalMonthly = totalAnnual / 12;
    var outMo = document.getElementById("out-monthly");
    var outYr = document.getElementById("out-annual");
    var outPay69 = document.getElementById("out-payback-69");
    var outPay199 = document.getElementById("out-payback-199");
    if (outMo) outMo.textContent = fmtUsd(totalMonthly) + "/mo";
    if (outYr) outYr.textContent = fmtUsd(totalAnnual) + "/yr";
    if (outPay69) {
      outPay69.textContent = totalAnnual > 0 ? Math.max(0.1, (69 / (totalAnnual / 365))).toFixed(1) + " days" : "N/A";
    }
    if (outPay199) {
      outPay199.textContent = totalAnnual > 0 ? Math.max(0.1, (199 / (totalAnnual / 365))).toFixed(1) + " days" : "N/A";
    }
  }
  ["in-eks", "in-rds-y1", "in-rds-y3", "in-redis"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", recalc);
  });
  recalc();

  var pills = document.querySelectorAll(".pill[data-cat]");
  var cards = document.querySelectorAll(".guide-card[data-cat]");
  pills.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-cat");
      pills.forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      cards.forEach(function (c) {
        if (cat === "ALL" || c.getAttribute("data-cat") === cat) {
          c.classList.remove("hidden");
        } else {
          c.classList.add("hidden");
        }
      });
    });
  });
})();
