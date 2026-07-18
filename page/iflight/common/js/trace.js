var e = require("../../../../@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.tTempletToString = exports.getDiyExtraValue = exports.getBookingExtraData = exports.getPageVM = exports.pageNameToUrlMap = exports.pageUrlList = exports.repBaseEvent = exports.repNetwork = exports.getPageRouteByIndex = exports.getTid = exports.getIfGD = exports.getIfABTest = exports.getIfswitch = exports.diyReport = exports.imodeAppear = exports.ipageAppear = exports.iCommonTrace = void 0;
var t, o = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  r = require("../../../../util/common"),
  i = (t = r) && t.__esModule ? t : {
    default: t
  },
  n = require("../../../flightcommon/wk/index"),
  a = require("../../../flightcommon/tq/tq");
getApp().iflightGlobalData.if_mw = [];
var g = wx.tcfw.getStorageSync("diyIsClosed"),
  p = (exports.iCommonTrace = function(e) {
    e.productCode = "2012", e.unionid = wx.tcfw.getStorageSync("tongcheng.unionid"), i.default.page(e.pagename, e.productCode, e.orgpagename, e.resourceid || "", e.serialid || "", e.prepayid || "", e.unionid, e.innerRefid || "", e.expandfield || "", e.adaid || "")
  }, exports.ipageAppear = function(e, t) {
    try {
      setTimeout((function() {
        e.createSelectorQuery().select("#page-appear").boundingClientRect((function(e) {
          (0, a.report)(function(e, t, o) {
            return t in e ? Object.defineProperty(e, t, {
              value: o,
              enumerable: !0,
              configurable: !0,
              writable: !0
            }) : e[t] = o, e
          }({}, t, 1 * !!e))
        })).exec()
      }), 500)
    } catch (e) {
      console.log(e, "埋点失败")
    }
  }, exports.imodeAppear = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
      o = arguments[2];
    try {
      var r = void 0;
      r && clearTimeout(r), t.length && (r = setTimeout((function() {
        var r = e.createSelectorQuery();
        t.forEach((function(e) {
          r.select("#" + e).boundingClientRect()
        })), r.exec((function(e) {
          var t = [];
          e.length && e.map((function(e) {
            e && -1 == p().if_mw.indexOf(e.id) && (o && (e.id = e.id.replace(/^[a-z0-9]+_/gi, o + "_")), p().if_mw.push(e.id), t.push(e.id))
          })), t.length && (0, a.report)({
            if_mw: t.join("|")
          })
        }))
      }), 500))
    } catch (e) {
      console.log(e, "埋点失败")
    }
  }, exports.diyReport = function(e) {
    try {
      var t = null;
      "object" == (void 0 === e ? "undefined" : o(e)) && (t = e), "function" == typeof e && (t = e()), (0, a.report)(t)
    } catch (e) {
      console.log(e, "埋点失败")
    }
  }, exports.getIfswitch = function(e) {
    return e ? wx.tcUtil.get(getApp().iflightGlobalData.ifSwitch, e, !1) : wx.tcUtil.get(getApp().iflightGlobalData, "ifSwitch", {})
  }, exports.getIfABTest = function(e) {
    return e ? wx.tcUtil.get(getApp().iflightGlobalData.ifABTest, e, "Z") : wx.tcUtil.get(getApp().iflightGlobalData, "ifABTest", {})
  }, exports.getIfGD = function() {
    return getApp().iflightGlobalData || {}
  }),
  l = (exports.getTid = function(e) {
    return e || "UNKNOW_" + Math.random().toString(36).substr(3, 10)
  }, exports.getPageRouteByIndex = function(e, t) {
    if (0 > e) return t || "";
    var o = getCurrentPages();
    return wx.tcUtil.get(o, "[" + e + "].route", t || "")
  }),
  u = (exports.repNetwork = function(e) {
    try {
      var t = getCurrentPages(),
        o = e.tt,
        r = e._this,
        i = e.pageCode,
        a = "xcx_" + (["ow", "rt", "multi"][o] || "other") + "_" + (void 0 === i ? "" : i);
      wx.getNetworkType({
        success: function(e) {
          n.WuKongJS.sendEvent2({
            projectId: "2",
            pageUrl: l(t.length - 1),
            rootPageCode: a,
            rootPageName: a,
            moduleId: "",
            subPageName: "",
            subPageCode: "networkType",
            actionName: "networkType",
            actionCode: e.networkType || "",
            extra: "prevpage:" + l(t.length - 2 > -1 ? t.length - 2 : 0)
          })
        }
      }), setTimeout((function() {
        r.createSelectorQuery().select("#page-appear").boundingClientRect((function(e) {
          n.WuKongJS.sendEvent2({
            projectId: "2",
            pageUrl: t[t.length - 1].route,
            rootPageCode: a,
            rootPageName: a,
            moduleId: "",
            subPageName: "",
            subPageCode: "whiteScreen",
            actionName: "whiteScreen",
            actionCode: (1 * !e).toString(),
            extra: "prevpage:" + (t.length - 2 > -1 ? t[t.length - 2].route : t[0].route)
          })
        })).exec()
      }), 500)
    } catch (e) {
      console.log(e, "埋点失败")
    }
  }, exports.repBaseEvent = function(e) {
    try {
      var t = getCurrentPages(),
        o = e.tt,
        r = e.pageCode,
        i = void 0 === r ? "" : r,
        a = e.subPageCode,
        g = void 0 === a ? "baseEvent" : a,
        p = e.actionCode,
        u = void 0 === p ? "" : p,
        c = e.extra,
        s = void 0 === c ? "" : c,
        d = "xcx_" + (["ow", "rt", "multi"][o] || "other") + "_" + i;
      n.WuKongJS.sendEvent2({
        projectId: "2",
        pageUrl: l(t.length - 1),
        rootPageCode: d,
        rootPageName: d,
        moduleId: "",
        subPageName: "",
        subPageCode: g,
        actionName: u,
        actionCode: u,
        extra: "prevpage:" + l(t.length - 2 > -1 ? t.length - 2 : 0) + (s ? "^" + s : "")
      })
    } catch (e) {
      console.log(e, "埋点失败")
    }
  }, exports.pageUrlList = {
    "page/iflight/flightList/pages/book1/book1": "book1",
    "page/iflight/flightList/pages/multiList/index": "nextour",
    "page/iflight/flightList/pages/roundTrip/roundTrip": "roundTrip",
    "page/iflight/views/book15/book15": "book15",
    "page/iflight/views/book2/book2": "book2",
    "page/iflight/views/book25/book25": "book25",
    "page/iflight/views/book3/book3": "book3",
    "page/iflight/views/payModule/pay/pay": "pay",
    "page/flightcommonPages/pages/passenger/edit/edit": "passengerOpt",
    "page/flightcommonPages/pages/passenger/list/list": "passengerList"
  }),
  c = exports.pageNameToUrlMap = function() {
    var e = {};
    for (var t in u) e[u[t]] = t;
    return e
  },
  s = exports.getPageVM = function(e) {
    for (var t = getCurrentPages(), o = void 0, r = 0; r < t.length; r++)
      if (t[r] && t[r].route === e) {
        o = t[r];
        break
      } return o
  };
exports.getBookingExtraData = function() {
  var e = function() {
      var e = c(),
        t = s(e.book2) || {},
        o = wx.tcUtil.get(t, "data.params", null);
      return o ? {
        unitKey: o.ukey,
        pricingSerialNo: o.pserial,
        traceid: o.tid
      } : null
    }(),
    t = function() {
      var e = c(),
        t = s(e.book25) || {},
        o = wx.tcUtil.get(t, "data", null);
      return o ? {
        unitKey: o.unitKey,
        pricingSerialNo: o.pricingSerialNo,
        traceid: o.traceId
      } : null
    }(),
    o = "",
    r = "",
    i = "";
  return e && (o = e.unitKey || "", r = e.pricingSerialNo || "", i = e.traceid || ""), t && (o = t.unitKey || "", r = t.pricingSerialNo || "", i = t.traceid || ""), ["", "unitKey:" + o, "pricingSerialNo:" + r, "traceid:" + i].join("^")
}, exports.getDiyExtraValue = function() {
  return "^outrefid:[" + wx.tcUtil.get(getApp(), "globalData.outrefid ", "") + "]^未授权标识:[" + (g ? 1 : 0) + "]"
}, exports.tTempletToString = function e(t, r) {
  var i = "string" == typeof t ? t : t.value,
    n = new Set;
  if (t.subTemplate && t.subTemplate.forEach((function(t) {
      n.add(t.key), i = i.replace("{" + t.key + "}", void 0 === r[t.key] ? "" : e(t, r[t.key]))
    })), Array.isArray(r)) {
    var a = r.map((function(r) {
      return "object" == (void 0 === r ? "undefined" : o(r)) ? e(t, r) : i.replace("{item}", r)
    }));
    i = a.join(t.join || "^")
  } else {
    var g = new Set;
    t.subTemplate && t.subTemplate.forEach((function(t) {
      g.add(t.key), i = i.replace("{" + t.key + "}", void 0 === r[t.key] ? "" : e(t, r[t.key]))
    })), Object.keys(r).forEach((function(e) {
      g.has(e) || (i = i.replace("{" + e + "}", r[e]))
    }))
  }
  return i
};