Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.formatGetTime = function(e) {
  return new Date(e.replace(/-/g, "/")).getTime()
}, exports.formatDateTimeByTs = function(t) {
  var r = Math.floor(t / 1e3 / 60 / 60 / 24),
    n = Math.floor(t / 1e3 / 60 / 60 % 24),
    o = Math.floor(t / 1e3 / 60 % 60),
    a = Math.floor(t / 1e3 % 60);
  return {
    dd: r,
    hh: e(n),
    mm: e(o),
    ss: e(a)
  }
};
var e = exports.formatNumber = function(e) {
  return (e = e.toString())[1] ? e : "0" + e
};
exports.weekFormat = function(e) {
  var t = e.split(" ")[0].replace(/-/g, "/"),
    r = +new Date(t),
    n = +new Date,
    o = {};
  return o.time = e.split(" ")[1].toString().split(":")[0] + ":" + e.split(" ")[1].toString().split(":")[1], o.txt = r - n > 1728e5 ? new Date(t).getMonth() + 1 + "月" + new Date(t).getDate() + "日" : r - n > 864e5 ? "后天" : r - n > 0 ? "明天" : "今天", o
}, exports.getCurrentTimeStamp = function() {
  return (new Date).getTime()
}, exports.isDateBetween = function(e, t, r) {
  try {
    var n = function(e) {
        var t = function(e) {
          return e.replace(/[./]/g, "-").replace(/(\d{4})-(\d{1,2})-(\d{1,2})/, "$1-$2-$3")
        }(e);
        if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(t)) return null;
        var r = new Date(t);
        return isNaN(r.getTime()) ? null : r
      },
      o = n(e),
      a = n(t),
      i = n(r);
    return !!(o && a && i) && (o >= a && i >= o)
  } catch (e) {
    return console.error("日期比较异常:", e), !1
  }
};