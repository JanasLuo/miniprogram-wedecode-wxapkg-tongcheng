var e = function() {
    return wx.tn.tsCommon.__assign.apply("", arguments)
  },
  t = require("../../../../util/common"),
  i = require("../../js/utils/getcitytype").getCityType,
  o = "";
module.exports = function(n) {
  void 0 === n && (n = {});
  var r = n.action,
    s = n.value,
    u = n.isOutLand;
  if (r && !wx.tn.AsyncModWrap.invokeMethod("ubtBeforeCheck", n)) {
    var g = this,
      a = g.$api,
      d = g.$utils,
      c = g.options,
      h = void 0 === c ? {} : c,
      m = d.get(this, "$route.path", d.get(wx.tn.lastPage, "route", "")),
      l = h.isOutLand,
      p = this.getRegionType(),
      v = o || d.get(n, "rcityid") || d.get(h, "city") || "",
      y = 2132;
    (!d.isUndefined(u) && +u > 0 || +l > 0 || p > 0 || i(v) > 0) && (y = 179), s && d.isObjectLike(s) && (n.value = d.jsonStringify(s));
    var f = e({
      productCode: y,
      inf: +a.getCookie("innerFrom") || 12e4,
      of: +a.getCookie("outerFrom") || 1e6,
      ch: a.getCookie("ch") || "wxhome",
      pagename: m,
      hotelImmediately: !0
    }, n);
    this.$emit("on-ubt-send", f);
    var w = "show" === r ? t.newPage : t.newEv;
    if ("show" === r) return void(!1 === d.get(this, "_sendXlogTiming") ? this.$$once("_sendXlogTiming", (function() {
      return w(f)
    })) : w(f));
    w(f), o = d.get(n, "rcityid") || ""
  }
};