require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.swapDepAndArr = function(e) {
  if (!e || !e.dep || !e.arr) return e;
  var t = [e.arr, e.dep];
  return e.dep = t[0], e.arr = t[1], e
};
var e = {
    L_OW_IN: "/page/flight/sky/pages/book1/book1",
    L_OW_OUT: "/page/iflight/flightList/pages/book1/book1",
    L_RT_IN: "/page/flight/sky/pages/frbook1/frbook1",
    L_RT_OUT: "/page/iflight/flightList/pages/roundTrip/roundTrip"
  },
  t = (exports.getParamsLink = function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      r = "?" + Object.keys(t).map((function(e) {
        return e + "=" + t[e]
      })).join("&"),
      o = "" + e[a] + r;
    return o
  }, exports.tranNameType = function(e) {
    return null == e || null == e || e.length < 2 ? [0, 0] : e.split(",").map(Number)
  });
exports.tranHasAirPort = function(e, a) {
  var r = t(a);
  return null == (e = String(e)) || null == e || e.length < 2 ? [
    [2, 3].includes(r[0]) ? 1 : 0, [2, 3].includes(r[1]) ? 1 : 0
  ] : e.split(",").map(Number)
}, exports.getTruncate = function(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
  return (e = e || "").length > t ? e.slice(0, t) + "..." : e
}, exports.getFormatDate = function(e, t) {
  switch ((null == t || "" === t || void 0 === t) && (t = wx.tcDate(new Date).format("YYYY-MM-DD")), e) {
    case "WKDATE":
      return wx.tcDate(new Date).format("YYYY-MM-DD hh:mm:ss");
    case "DATE":
      return wx.tcDate(t).format("M月D日");
    case "NEAR_WEEK":
      var a = wx.tcDate(t),
        r = wx.tcDate();
      return a.isSame(r, "day") ? "今天" : a.isSame(r.add(1, "day"), "day") ? "明天" : "周" + ["日", "一", "二", "三", "四", "五", "六"][wx.tcDate(t).format("d")];
    case "WEEK":
      return "周" + ["日", "一", "二", "三", "四", "五", "六"][wx.tcDate(t).format("d")];
    case "BZ":
      return wx.tcDate(t).format("YYYY-MM-DD");
    case "BZ1":
      var o = wx.tcDate(t).format("YYYY-MM-DD");
      return wx.tcDate(o).add(1, "day").format("YYYY-MM-DD");
    case "BZ3":
      var n = wx.tcDate(t).format("YYYY-MM-DD");
      return wx.tcDate(n).add(3, "day").format("YYYY-MM-DD");
    case "START":
      return wx.tcDate(new Date).format("YYYY-MM-DD");
    case "END":
      return wx.tcDate(new Date).add(1, "year").format("YYYY-MM-DD")
  }
}, exports.getDiffDate = function(e, t) {
  if (!e || !t) return 0;
  var a, r = wx.tcDate(e),
    o = wx.tcDate(t);
  return (a = Math.abs(o.diff(r, "day"))) > 0 ? a + 1 + "天" : ""
}, exports.getDiffBool = function(e, t) {
  var a = e ? wx.tcDate(e) : wx.tcDate(wx.tcDate(new Date).format("YYYY-MM-DD"));
  return !wx.tcDate(t).isBefore(a)
}, exports.getCabinStr = function(e, t) {
  var a = {
    L_OW_IN: {
      economy: "0",
      business: "1"
    },
    L_OW_OUT: {
      economy: "Y|S",
      business: "C|F"
    },
    L_RT_IN: {
      economy: "0",
      business: "1"
    },
    L_RT_OUT: {
      economy: "Y|S",
      business: "C|F"
    }
  };
  return a && a[e] && a[e][t] || "0"
}, exports.wkOptions = {
  OW_IN: {
    projectName: "国内机票",
    projectId: 1,
    rootPageName: "book1",
    rootPageCode: "1",
    subPageName: "城市切换组件",
    subPageCode: "1_67"
  },
  OW_OUT: {
    projectName: "国际机票",
    projectId: 2,
    rootPageName: "单程Book1",
    rootPageCode: "OW1",
    subPageName: "单程Book1",
    subPageCode: "1_48"
  },
  RT_IN: {
    projectName: "国内机票",
    projectId: 1,
    rootPageName: "新往返book1",
    rootPageCode: "nG1",
    subPageName: "城市切换组件",
    subPageCode: "1_26"
  },
  RT_OUT: {
    projectName: "国际机票",
    projectId: 2,
    rootPageName: "组合往返Book1",
    rootPageCode: "GR1",
    subPageName: "OD切换组件",
    subPageCode: "1_50"
  }
};