Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getFormatDate = function(e) {
  "string" == typeof e && (e = e.replace(/-/g, "/")), (e = new Date(e)).getTime() || (e = new Date), e.setHours(0, 0, 0, 0);
  var t = new Date;
  t.setHours(0, 0, 0, 0);
  var o = "".concat(e.getFullYear(), "-").concat(e.getMonth() + 1, "-").concat(e.getDate()).replace(/\b(\w)\b/g, "0$1"),
    r = "".concat(e.getMonth() + 1, "月").concat(e.getDate(), "日").replace(/\b(\w)\b/g, "0$1"),
    n = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][e.getDay()],
    a = {
      "-1": "前天",
      0: "今天",
      1: "明天",
      2: "后天"
    } [(e - t) / 1e3 / 60 / 60 / 24] || n || "",
    c = e.getTime();
  return {
    date: [e.getFullYear(), e.getMonth() + 1, e.getDate()],
    value: o,
    str: r,
    recent: a,
    week: n,
    time: c
  }
}, exports.isLock = void 0, exports.json = function(e) {
  try {
    e = JSON.parse(JSON.stringify(e))
  } catch (e) {
    console.log(e)
  }
  return e
};
var e = !1;
exports.isLock = function() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e3;
  if (e) return !0;
  e = !0, setTimeout((function(t) {
    e = !1
  }), t)
};