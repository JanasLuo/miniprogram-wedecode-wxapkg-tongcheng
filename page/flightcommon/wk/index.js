function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e, t) {
  g.default.request({
    url: e,
    data: t,
    tqpid: "515215ad348a1eef639ff5af11aa9000",
    header: S,
    method: "post",
    $strategy: {
      none: !0
    }
  })
}

function a(e, a) {
  var i = [],
    n = [],
    o = void 0;
  e ? (0, f.isObjByType)(e, "Array") && e.length && (o = e[0], n = n.concat(e)) : o = {
    sid: "FAKE_SESSION_ID",
    ac: "FAKE_EVENT_ID",
    tid: "FAKE_TARCE_ID",
    mid: "FAKE_COMPONENT_ID",
    chn: "xcx"
  }, o.sid && i.push("sessionId=" + o.sid), o.ac && i.push("eventId=" + o.ac), o.tid && i.push("traceId=" + o.tid), o.mid && i.push("componentId=" + o.mid), o.chn && i.push("chn=" + o.chn), i = i.length ? "?" + i.join("&") : "", a && (0, f.isObjByType)(e, "Array") && a.length && (n = n.concat(a)), t(U + i, n)
}

function i(e) {
  var a = void 0,
    i = [];
  e.forEach((function(e) {
    !a && (a = e.base), i.push(e.td)
  })), t(K, p({}, a, {
    list: i
  }))
}

function n(e, t) {
  var a = (0, f.getSessionId)();
  e.sid_r = a, e.sysid = a, T = T || [];
  try {
    var i = e.projectId;
    if (e.ac != j && !i) return console.log("projectId missing!"), !1;
    if (!e || !(0, f.isObjByType)(e) || (0, f.isObjEmpty)(e)) return console.log("data type invalid or data missing!"), !1;
    w.rid || "1" === i && (w.rid = "477490115"), "1" === i ? e.traceId = (0, f.getTraceId)() : "2" === i && (e.traceId = wx.tcUtil.get(getApp(), "globalData.flightCommon.iFlightTraceIdKey", "")), (e = function(e) {
      var t = {};
      for (var a in e) E[a] ? t[E[a]] = e[a] : t[a] = e[a];
      return (0, f.isObjEmpty)(t) ? e : t
    }(e)).ts = Date.now(), e.__type__ = 1, t && (t.__type__ = 2), w.md = w.md || wx.tcUtil.getUser().memberId || "", w.oid && w.sid && w.uid ? o(e, t) : c((function() {
      w.oid && o(e, t)
    }))
  } catch (e) {}
}

function o(e, t) {
  e.ac !== j ? (e = (0, f.merge)(w, e)).dk_r = y : (e.sid = w.sid || "", e.oid = w.oid || "", e.pid = "0", e.uid = w.uid || ""), 1 === e.ttid && t ? (I.push(function(e, t) {
    return {
      base: {
        ve: e.ve,
        oid: e.oid,
        sid: e.sid,
        uid: e.uid,
        chn: e.chn,
        rid: e.rid,
        br: e.br,
        mo: e.mo,
        pr: e.pr,
        srw: e.srw,
        srh: e.srh,
        ww: e.ww,
        wh: e.wh,
        lan: e.lan,
        ver: e.ver,
        os: e.os,
        pf: e.pf,
        fss: e.fss,
        sdkv: e.sdkv,
        md: e.md,
        lon: e.lon,
        locType: e.locType || "",
        lat: e.lat,
        nt: e.nt,
        sid_r: e.sid_r,
        wxappScene: t.wxappScene,
        wallet: t.wallet,
        appid: t.appid,
        appv: t.appv,
        plc: t.plc,
        chid: t.chid,
        sdkid: t.sdkid,
        ecrd: t.ecrd,
        ctry: t.ctry,
        pv: t.pv,
        ct: t.ct,
        cty: t.cty,
        ucityid: t.ucityid
      },
      td: {
        _mid: e._mid,
        pet: e.pet,
        pu: e.pu,
        pn: e.pn,
        rc: e.rc,
        t: e.t,
        mid: e.mid,
        ext: e.ext,
        ts: e.ts,
        tid: e.tid,
        dk_r: e.dk_r,
        extra: e.extra,
        logid: t.logid,
        pc: t.pc,
        _sc: t.sc,
        innerRefId: t.innerRefId,
        eventid: t.eventid
      }
    }
  }(e, t)), x && clearTimeout(x), I.length >= 10 ? (i(I), I = []) : x = setTimeout((function() {
    I.length && (i(I), I = [])
  }), 500)) : (k.push(e), t && T.push(t), b && clearTimeout(b), k.length + T.length >= 10 ? (a(k, T), k = [], T = []) : b = setTimeout((function() {
    k.length && (a(k, T), k = [], T = [])
  }), 500))
}

function d() {
  var e = wx.tcUtil.getUser().unionId || "";
  return e && (w.uid = e), e
}

function r() {
  wx.getStorage({
    key: D,
    success: function(e) {
      var t = e.data || "";
      if (t) {
        var a = t.data || "";
        a && a.longitude && (w.lon = a.longitude, w.lat = a.latitude, w.locType = a.locType || "")
      }
    }
  })
}

function c(e) {
  w.oid && w.sid && w.uid || u.default.getOpenid((function() {
    var t = wx.tcUtil.getUser().openId || "",
      a = wx.tcUtil.getUser().unionId || "";
    t && (w.oid = t, w.sid = t + "-" + O), a && (w.uid = a), e && e()
  }))
}

function s(e) {
  var t = e.rootPageName || "",
    a = void 0,
    i = e.projectId;
  switch (i) {
    case "0":
      a = 2e3;
      break;
    case "1":
      a = 2002;
      break;
    case "2":
      a = 2012;
      break;
    default:
      a = i
  }
  return {
    pageName: t,
    productCode: a,
    label: "" + e.actionName,
    value: e.extra || "",
    category: w.chn + "_" + i,
    action: e.rootPageName + "_" + e.subPageName,
    expandfield: e.ext || "",
    rpagename: e.rootPageName || "",
    pagestate: e.pagestate || "",
    pagedetail: e.pagedetail || "",
    innerRefid: e.innerRefid || "",
    orgpagename: e.orgpagename || "",
    resourceid: e.resourceid || "",
    serialid: e.serialid || "",
    prepayid: e.prepayid || "",
    unionid: e.unionid || "",
    adaid: e.adaid || ""
  }
}
var p = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  u = e(require("../../../util/userInfo.js")),
  l = (e(require("../../../util/util.js")), e(require("../../../util/common.js"))),
  g = e(require("../tq/tq")),
  f = require("../util/utils"),
  m = !1,
  y = void 0,
  _ = !1,
  v = {},
  h = {},
  w = {
    ve: "1.1.3.20240425"
  },
  b = void 0,
  x = void 0,
  I = ((0, f.getGlobalDataByKey)("flightCommon"), []),
  k = [],
  T = [],
  j = "PAGE_STAY_TIME",
  D = "commonLocationCache",
  O = Date.now(),
  E = {
    projectId: "pid",
    pageUrl: "pu",
    openId: "oid",
    unionId: "uid",
    refId: "rid",
    sessionId: "sid",
    orgpagename: "r",
    traceType: "t",
    moduleId: "mid",
    traceId: "tid",
    rootPageName: "pn",
    rootPageCode: "rc",
    subPageName: "sn",
    subPageCode: "sc",
    actionName: "act",
    actionCode: "ac",
    extra: "extra",
    ext: "ext"
  },
  S = {
    "Content-Type": "application/json"
  },
  U = "https://flights.17u.cn/buddha/transmit-proxy/smallApp",
  K = "https://wx.17u.cn/haotiansdk/api/record",
  N = {
    sendPage: function(e) {
      return e && (0, f.isObjByType)(e) && !(0, f.isObjEmpty)(e) ? (e.traceType = "page", n(e)) : (console.log("data type invalid or data missing!"), !1)
    },
    sendEvent: function(e) {
      return e && (0, f.isObjByType)(e) && !(0, f.isObjEmpty)(e) ? (e.traceType = "event", n(e)) : (console.log("data type invalid or data missing!"), !1)
    },
    setRefId: function(e) {
      w.rid = e
    },
    sendPage2: function(e) {
      var t = s(e);
      if (!t) return !1;
      var i = t.pageName,
        n = t.productCode,
        o = t.orgpagename,
        d = t.resourceid,
        r = t.serialid,
        c = t.prepayid,
        p = t.unionid,
        u = t.innerRefid,
        g = t.expandfield,
        f = t.adaid,
        m = t.rpagename,
        y = t.pagestate,
        _ = t.pagedetail;
      l.default.newPage({
        pagename: i,
        productCode: n,
        orgpagename: o,
        resourceid: d,
        serialid: r,
        prepayid: c,
        unionid: p,
        innerRefid: u,
        expandfield: g,
        adaid: f,
        rpagename: m,
        pagestate: y,
        pagedetail: _,
        immediately: !0,
        getData: function(e) {
          e.__data_type__ = 1, a(null, [e])
        }
      })
    },
    sendEvent2: function(e) {
      if (!e || !(0, f.isObjByType)(e) || (0, f.isObjEmpty)(e)) return console.log("data type invalid or data missing!"), !1;
      if (e.traceType = "event", e.only) return this.sendEvent(e);
      var t = s(e);
      if (!t) return !1;
      var a = t.pageName,
        i = t.productCode,
        o = t.label,
        d = t.value,
        r = t.action,
        c = t.category,
        u = t.innerRefid,
        g = {
          pagename: a,
          productCode: i,
          label: o,
          value: d,
          category: c,
          action: r,
          expandfield: t.expandfield,
          rpagename: t.rpagename,
          pagestate: t.pagestate,
          pagedetail: t.pagedetail,
          innerRefid: u,
          immediately: !0
        };
      e.single ? (l.default.newEv(g), this.sendEvent(e)) : l.default.newEv(p({}, g, {
        getData: function(t) {
          return t.__data_type__ = 2, n(e, t)
        }
      }))
    },
    getSessionId: function(e) {
      return w.oid && w.sid || e && (w.oid = e, w.sid = e + "-" + O), w.sid
    }
  };
module.exports = {
  WuKongJS: N,
  onLoad: function() {
    w.pet = Date.now(),
      function() {
        wx.getNetworkType({
          success: function(e) {
            var t = e.networkType || "";
            w.nt = t
          }
        }), c();
        var e = getApp().globalData,
          t = w;
        t.chn = "xcx", t.rid = e.wxrefid || "", (0, f.getSystemInfo)((function(e) {
          Object.assign(t, {
            br: e.brand || "",
            mo: e.model || "",
            pr: e.pixelRatio || "",
            srw: e.screenWidth || "",
            srh: e.screenHeight || "",
            ww: e.windowWidth || "",
            wh: e.windowHeight || "",
            lan: e.language || "",
            ver: e.version || "",
            os: e.system || "",
            pf: e.platform || "",
            fss: e.fontSizeSetting || "",
            sdkv: e.SDKVersion || ""
          })
        }))
      }(), r(), d(), _ = !0, y = wx.tcUtil.guid()
  },
  onUnload: function() {
    !0;
    var e = (0, f.getGlobalDataByKey)("_wk_movecount_") || 0,
      t = (0, f.getGlobalDataByKey)("_wk_tapcount_") || 0,
      a = (0, f.getRouteStack)().current || "",
      i = h[a] && h[a].begin || "";
    if (a) {
      var o = v[a];
      if (o && i) {
        var d = Date.now();
        o.stay = d - i, h[a].end = d, o.stay = d - i, o.st_r = i, o.ht_r = d, o.pageUrl = a, -1 !== a.indexOf("page/home/index/index") ? o.projectId = "0" : -1 !== a.indexOf("page/flight/") ? o.projectId = "1" : -1 !== a.indexOf("page/iflight/") && (o.projectId = "2"), o.mc_r = e, o.tc_r = t, o.dk_r = y, o.ac = j, n(o)
      }
    }
    setTimeout((function() {
      !1
    }), 100)
  },
  onShow: function() {
    _ ? _ = !1 : y = wx.tcUtil.guid(), w.md = w.md || wx.tcUtil.getUser().memberId || "", r(), d(), (0, f.setGlobalDataByKey)("_wk_movecount_", 0), (0, f.setGlobalDataByKey)("_wk_tapcount_", 0);
    var e = (0, f.getRouteStack)().current;
    setTimeout((function() {
      if (e) {
        v[e] = (0, f.copy)(w);
        var t = Date.now();
        h[e] = {
          begin: t
        }
      }
    }), 100)
  },
  onHide: function() {
    var e = y,
      t = (0, f.getGlobalDataByKey)("_wk_movecount_") || 0,
      a = (0, f.getGlobalDataByKey)("_wk_tapcount_") || 0;
    setTimeout((function() {
      var i = void 0;
      if ((0, f.getGlobalDataByKey)("onHide") ? ((0, f.setGlobalDataByKey)("onHide", 0), i = (0, f.getRouteStack)().current) : i = (0, f.getRouteStack)().prev, i) {
        var o = v[i],
          d = h[i] && h[i].begin || "";
        if (o && d) {
          var r = Date.now();
          h[i].end = r, o.stay = r - d, o.st_r = d, o.ht_r = r, o.pageUrl = i, -1 !== i.indexOf("page/home/index/index") ? o.projectId = "0" : -1 !== i.indexOf("page/flight/") ? o.projectId = "1" : -1 !== i.indexOf("page/iflight/") && (o.projectId = "2"), o.mc_r = t, o.tc_r = a, o.dk_r = e, o.ac = j, n(o)
        }
      }
    }), 100)
  },
  wkTouchEnd: function(e) {
    if (m) {
      var t = getApp(),
        a = t.globalData._wk_movecount_ || 0;
      a = ++a, t.globalData._wk_movecount_ = a, m = !1
    }
  },
  wkTouchMove: function(e) {
    m = !0
  },
  wkTap: function(e) {
    var t = getApp(),
      a = t.globalData._wk_tapcount_ || 0;
    a = ++a, t.globalData._wk_tapcount_ = a
  }
};