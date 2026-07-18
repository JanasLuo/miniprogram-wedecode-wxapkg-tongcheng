var e = require("../../../../@babel/runtime/helpers/typeof");

function t(e) {
  var t = e.title,
    o = void 0 === t ? "您已取消该航班置顶" : t,
    r = e.duration,
    n = void 0 === r ? 2e3 : r,
    a = e.icon,
    i = void 0 === a ? "none" : a,
    l = e.mask,
    c = void 0 !== l && l;
  wx.showToast({
    title: o,
    duration: n,
    icon: i,
    mask: c
  })
}

function o(e, t) {
  var o = null;
  try {
    o = 2 === arguments.length ? wx.tcfw.setStorageSync(e, t) : wx.tcfw.getStorageSync(e)
  } catch (e) {
    (0, l.diyReport)({
      tjp: e
    }), console.log(e, "storageSync error")
  }
  return o
}

function r(e, t) {
  try {
    2 === arguments.length ? wx.setStorage({
      key: e,
      data: t
    }) : wx.getStorage({
      key: e,
      success: function(e) {
        return e.data
      }
    })
  } catch (e) {
    console.log(e, "wxStorage error")
  }
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var r in o) Object.prototype.hasOwnProperty.call(o, r) && (e[r] = o[r])
    }
    return e
  };
exports.wxShowToast = t, exports.wxShareBook1 = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
    o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  try {
    var r = e.dc,
      n = e.dcn,
      a = e.ac,
      i = e.acn,
      l = e.dt,
      c = e.at,
      u = e.an,
      s = e.cn,
      d = e.baby,
      f = e.cabin,
      g = e.tt,
      p = e.dcpn,
      b = e.dcp,
      h = e.acp,
      y = e.acpn,
      m = e.lowp,
      v = void 0 === m ? 0 : m,
      x = 1,
      w = wx.tcDate(l).format("M月D日") + "，" + n + " ⇀ " + i + (v ? "，低至" + v + "元" : ""),
      k = "&isShareBook1=" + x,
      D = "book1/book1";
    if (2 == g) {
      var S = e.reqUserLines;
      S && S.length && (w = "我正在预订" + S[0].depCityCodeName + " ⇀ " + S[0].arrCityCodeName + "，" + wx.tcDate(l).format("M月D日") + "的航班，一起来看看吧"), D = "/page/iflight/flightList/pages/book1/book1?refId=2000094319&tt=" + g + "&an=" + u + "&cn=" + s + "&baby=" + d + "&cabin=" + f + k + "&multi=1&share=1&reqUserLines=" + encodeURIComponent(JSON.stringify(e.reqUserLines))
    } else 1 == g && (w = "我正在预订" + n + " ⇌ " + i + "，" + wx.tcDate(l).format("M月D日") + "，" + wx.tcDate(c).format("M月D日") + "的往返航班，一起来看看吧", k = "", D = "roundTrip/roundTrip"), D = "/page/iflight/flightList/pages/" + D + "?refId=2000094319&tt=" + g + "&dc=" + r + "&dcn=" + n + "&ac=" + a + "&acn=" + i + "&dt=" + l + "&at=" + c + "&an=" + u + "&cn=" + s + "&baby=" + d + "&cabin=" + f + "&dcpn=" + p + "&dcp=" + b + "&acp=" + h + "&acpn=" + y + k + "&share=1";
    return t && (D += (D.includes("?") ? "&" : "?") + "refId=" + t), o && o(), {
      title: w,
      imageUrl: "https://file.40017.cn/iflight/common/img/newminiapp/share-url-img.png",
      path: "/page/home/index/index?shareUrl=" + encodeURIComponent(D)
    }
  } catch (e) {
    console.log(e)
  }
}, exports.wxShareBook15 = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
    o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  try {
    var r = a({}, e || {}, {
        refId: t
      }),
      n = Object.keys(r).map((function(e) {
        return e + "=" + r[e]
      })).join("&"),
      i = "/page/iflight/productList/book15/index?" + n;
    return o && o(), {
      path: "/page/home/index/index?shareUrl=" + encodeURIComponent(i)
    }
  } catch (e) {
    console.log(e)
  }
}, exports.wxStorageSync = o, exports.wxStorage = r, exports.wxIFlightGlobalData = function(e, t) {
  var a = null;
  try {
    if ((0, l.getIfGD)().bookPublic || ((0, l.getIfGD)().bookPublic = f && o(d) || {}), 2 === arguments.length) {
      var i = ["preload"].indexOf(e) > -1;
      (0, l.getIfGD)().bookPublic["" + s + e] = "object" !== (void 0 === t ? "undefined" : n(t)) || i ? t : u.default.cloneDeep(t), f && r(d, (0, l.getIfGD)().bookPublic)
    } else a = (0, l.getIfGD)().bookPublic["" + s + e]
  } catch (e) {
    console.log(e, "wxGlobalData error")
  }
  return a
}, exports.clearIFlightGlobalData = function(e) {
  try {
    if (0 === arguments.length) return delete(0, l.getIfGD)().bookPublic, void(f && wx.removeStorage({
      key: d
    }));
    if (!u.default.isEmpty((0, l.getIfGD)().bookPublic)) {
      if ("string" == typeof e) return delete(0, l.getIfGD)().bookPublic["" + s + e], void(f && r(d, (0, l.getIfGD)().bookPublic));
      u.default.isEmpty(e) || (e.map((function(e) {
        delete(0, l.getIfGD)().bookPublic["" + s + e]
      })), f && r(d, (0, l.getIfGD)().bookPublic))
    }
  } catch (e) {
    console.log(e, "clearIFlightGlobalData error")
  }
}, exports.lowpToast = function(e) {
  var o = e.lowp,
    r = void 0 === o ? 0 : o,
    n = e.curprice,
    a = void 0 === n ? 0 : n,
    i = "";
  r && a && (r > a && (i = "价格实时变动，当前最低价¥" + r), a > r && (i = "太棒了！降价到¥" + r + "赶紧入手吧"), r != a && t({
    title: i
  }))
};
var i, l = require("trace"),
  c = require("./utils"),
  u = (i = c) && i.__esModule ? i : {
    default: i
  },
  s = "iGlobal_func_",
  d = s + "bookPublic",
  f = "devtools" === wx.getSystemInfoSync().brand && !1;