function t() {
  return getApp() || wx.tcUtil.getApp()
}

function e() {
  var t = wx.tcUtil.getLocInfo(),
    e = t.locationInfo || {},
    n = e.detail || {},
    i = n.ad_info || {};
  if (156 != i.nation_code) {
    var o = n.address_component || {};
    I.country = o.nation, I.province = o.ad_level_1, I.city = o.locality, I.county = o.ad_level_2 || ""
  } else I.country = i.nation, I.province = i.province, I.city = i.city, I.county = i.district || "";
  I.ucityid = t.cityId, I.lat = e.latitude, I.lon = e.longitude, I.loctype = e.locType
}

function n() {
  I.Connection || wx.getNetworkType({
    success: function(t) {
      I.Connection = t.networkType
    }
  })
}

function i() {
  return C = C || wx.getStorageSync("_tc_wx_session_id")
}

function o() {
  return E = E || wx.getStorageSync("_tc_page_uv")
}

function a() {
  return O
}

function s(t, e) {
  if (e) {
    ["", "login_fail_unionid", "login_cloud_fail", "login_cloud_no_openid", "login_cloud_AB", "login_fail", "openid_fail", "openid_none"].indexOf(e.settings.label) > 0 ? (I.openid = wx.tcUtil.getUser().openId || "", U.oid = I.openid, t && t()) : x.getOpenid((function(e) {
      I.openid = e, U.oid = I.openid, t && t()
    }), (function() {
      t && t()
    }))
  } else x.getOpenid((function(e) {
    I.openid = e, U.oid = e, t && t()
  }), (function() {
    t && t()
  }))
}

function r(t) {
  return this instanceof r ? void this.init(t) : new r(t)
}

function c(t) {
  return this instanceof c ? void this.init(t) : new c(t)
}

function d(e) {
  return this instanceof d ? (function() {
    if (!D.lat || !D.lng) {
      var e = wx.getStorageSync("hotel-location-info-2") || {};
      D.cty = e.id || D.cty, D.ucty = e.name || D.ucty, D.lat = e.lat || D.lat, D.lng = e.lng || D.lng
    }
    if (D.st = 1 * new Date, D.hoff = t().globalData.scene, D.wxrefid = t().globalData.wxrefid, D.ecrd || (D.ecrd = wx.tcUtil.getUser().elCardNo || ""), D.wallet || (D.opens = ["", "tcqb_xcx", "elqb_xcx"][t().globalData.wallet] || ""), D.cid && D.snum || (D.cid = D.pid = wx.tcUtil.getUser().openId, D.snum = wx.tcUtil.getUser().unionId), D.mvt || (D.mvt = wx.elong_api.getStorageSync("mvt") || ""), !D.dt) {
      var n = wx.tcUtil.getSystemInfoSync();
      if (!wx.tcValidate.isempty(n)) {
        D.ca = n;
        var i = n.system || "";
        i.indexOf("iOS") >= 0 ? n.model.indexOf("iPhone") >= 0 ? D.dt = 1 : D.dt = 2 : i.indexOf("Android") >= 0 ? n.model.indexOf("pad") >= 0 ? D.dt = 8 : D.dt = 3 : D.dt = 99
      }
    }
    D.net || wx.getNetworkType({
      success: function(t) {
        D.net = t.networkType || ""
      }
    })
  }(), void this.init(e)) : new d(e)
}

function l(t) {
  (function(t) {
    return "[object Object]" === {}.toString.call(t)
  })(t.settings.pagename) && (t.settings.pagename = t.settings.pagename.__route__)
}

function g(t) {
  if (N.brand) t && t(N);
  else try {
    N = wx.tcUtil.getSystemInfoSync() || {}, t && t(N)
  } catch (e) {
    wx.getSystemInfo({
      success: function(e) {
        N = e, t && t(e)
      }
    })
  }
}

function u() {
  return this instanceof u ? void this.init() : new u
}

function p() {
  U.brand || (U.brand = N.brand, U.model = N.model, U.pixelRatio = N.pixelRatio, U.screenWidth = N.screenWidth, U.screenHeight = N.screenHeight, U.windowWidth = N.windowWidth, U.windowHeight = N.windowHeight, U.language = N.language, U.version = N.version, U.system = N.system, U.platform = N.platform, U.fontSizeSetting = N.fontSizeSetting, U.SDKVersion = N.SDKVersion), U.oid || (U.oid = I.openid || ""), U.uid || (U.uid = wx.tcUtil.getUser().memberId), U.unionid || (U.unionid = wx.tcUtil.getUser().unionId), U.ecrd || (U.ecrd = wx.tcUtil.getUser().elCardNo || ""), e(), U.ctry = I.country, U.pv = I.province, U.ct = I.city, U.cty = I.county, U.lon = I.lon, U.lat = I.lat, U.loctype = I.loctype, U.ucityid = I.ucityid, U.outrefid = t().globalData.outrefid || ""
}

function f(t) {
  if (q.length > 0) {
    p();
    for (var e = q.length, n = q.splice(0, e), i = function() {
        var e, i = n.splice(0, 20),
          o = function(t, e) {
            var n = {};
            for (var i in t)(t[i] || !1 === t[i]) && (n[i] = t[i]);
            return e.forEach((function(t) {
              for (var e in t) t[e] || !1 === t[e] || delete t[e]
            })), {
              base: n,
              postArr: e
            }
          }(U, i);
        e = h({}, o.base, {
          _list: o.postArr
        }), b = "https://wx.17u.cn/wireless/monitor/wx/common/compressevent";
        var a = encodeURIComponent(JSON.stringify(e));
        if (i.length < 7 || t) m(a, e, "");
        else if (wx.createWorker && "devtools" != e.brand)
          if (A || (A = wx.tcWorker.createWorker()) && A.onMessage("_event", (function(t) {
              var e = t.hash || "",
                n = j[e];
              !n && e || (0 == t.data.indexOf("N4Ig") ? m(t.data, n, "LZ") : m(encodeURIComponent(JSON.stringify(n)), n, ""), delete j[e]), delete P[e]
            })), A) {
            var s = "common_" + (W += 1);
            A.postMessage({
              key: "_event",
              hash: s,
              api: "LZString",
              data: e,
              success: function(t) {
                j[s] = e, P[s] = Date.now(), setTimeout((function() {
                  if (j[s]) {
                    var t = j[s];
                    m(encodeURIComponent(JSON.stringify(t)), t, ""), delete j[s]
                  }
                }), 500, s)
              },
              fail: function(t) {
                m(a, e, "")
              }
            })
          } else m(a, e, "");
        else m(a, e, "")
      }; n.length;) i()
  }
}

function m(e, n, i) {
  e && v.requestData({
    priority: 3,
    url: b,
    method: "POST",
    timeout: 6e3,
    enableQuicTest: !0,
    header: {
      "Accept-Encoding": i || ""
    },
    data: e,
    success: function(o) {
      200 != o.statusCode ? w(e, n, i) : t().globalData.appShow || f(1)
    },
    fail: function(t) {
      w(e, n, i)
    }
  })
}

function w(e, n, i) {
  if (!t().globalData.isWeakNetwork || t().globalData.canUseCellularNet) {
    var o = n ? encodeURIComponent(JSON.stringify(n)) : e,
      a = n ? "" : i || "";
    b = "https://wx.17u.cn/wireless/monitor/wx/common/compressevent", v.requestData({
      priority: 3,
      url: b,
      method: "POST",
      timeout: 6e3,
      enableQuicTest: !0,
      header: {
        "Accept-Encoding": a
      },
      data: o,
      success: function() {},
      fail: function(t) {
        if (n) {
          var e = wx.getStorageSync("eventLogs") || [];
          e.push(n), wx.setStorage({
            key: "eventLogs",
            data: e
          })
        }
      }
    })
  }
}

function y(t, e) {
  p();
  var n = h({}, U, {
    _list: []
  });
  t && e ? n._list = [t] : V.length > 0 && (n._list = V.splice(0, V.length)), n._list.length && v.requestData({
    priority: 3,
    url: "https://wx.17u.cn/wireless/monitor/wx/common/compresspageview",
    method: "POST",
    timeout: 6e3,
    enableQuicTest: !0,
    data: encodeURIComponent(JSON.stringify(n))
  })
}
var h = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i])
    }
    return t
  },
  v = require("util.js"),
  x = (require("location.js"), require("userInfo.js")),
  b = "https://wx.17u.cn/wireless/monitor/wx/common/event",
  _ = require("config.js"),
  S = {
    pagename: "",
    orgpagename: "",
    resourceid: "",
    platcode: "",
    productcode: "",
    category: "",
    action: "",
    label: "",
    value: "",
    serialid: "",
    prepayid: "",
    unionid: "",
    memberid: "",
    innerRefid: "",
    expandfield: "",
    rpagename: "",
    pagestate: "",
    pagedetail: "",
    eventid: 0,
    stayTime: 0,
    immediately: !1,
    getData: ""
  },
  T = {
    et: "",
    pt: "",
    cspot: "",
    tri: "",
    etinf: "",
    if: "",
    of: "",
    ch: "",
    pturl: ""
  },
  D = {
    bns: 3,
    ct: 5,
    cid: "",
    orderfrom: 60001,
    snum: "",
    pid: "",
    ecrd: "",
    dt: "",
    chid: "wxqbh5",
    lat: "",
    lng: "",
    cty: "",
    ucty: "",
    ca: "",
    mvt: "test",
    st: "",
    hoff: "",
    net: "",
    wxrefid: ""
  },
  I = {
    openid: "",
    userid: "",
    platcode: "10015",
    country: "",
    province: "",
    city: "",
    county: "",
    sessionid: "",
    pagecount: "",
    sessioncount: "",
    appId: _.appId || "",
    appVersion: _.appVersion || "",
    unionid: ""
  },
  U = {
    appid: _.appId || "",
    appv: _.appVersion || "",
    plc: "10015",
    chid: "wxqbh5",
    sdkid: 4
  };
wx.onNetworkStatusChange && wx.onNetworkStatusChange((function(t) {
  I.Connection = t.networkType
})), n();
var C = 0,
  k = 0,
  O = "",
  E = 0,
  N = {};
Array.isArray;
u.prototype = {
  constructor: u,
  init: function() {
    this.startTime = 0, this.endTime = 0, this.costTime = 0
  },
  start: function() {
    this.startTime = +new Date
  },
  end: function() {
    this.endTime = +new Date
  },
  cost: function() {
    return this.end(), this.costTime = this.endTime - this.startTime, this.costTime
  }
};
var q = [],
  R = "";
c.prototype = {
  constructor: c,
  init: function(t) {
    this.settings = v.extend({}, S, t), t.getData || (this.settings.logid = k = ++k), l(this)
  },
  submit: function() {
    var e = this;
    wx.isTestAccount || function(t) {
      if (t.settings.debug) {
        if (!I.appId) throw new Error("appId不能为空！");
        if (!t.settings.pagename) throw new Error("pagename不能为空！");
        if (!I.platcode) throw new Error("platcode不能为空！");
        if (!t.settings.productcode) throw new Error("productcod不能为空！");
        if (!t.settings.category) throw new Error("category不能为空！");
        if (!t.settings.action) throw new Error("action不能为空！");
        if (!t.settings.label) throw new Error("label不能为空！");
        if (!t.settings.value) throw new Error("value不能为空！");
        return !0
      }
      return !!(t.settings.pagename && t.settings.productcode && t.settings.category && t.settings.action && t.settings.label && t.settings.value)
    }(e) && s((function() {
      g((function(n) {
        var s = {};
        s.logid = e.settings.logid, s.sid = i(), s.pc = a(), s.sc = o(), s.pn = e.settings.pagename, s.pdc = e.settings.productcode, s.ctg = e.settings.category, s.ac = e.settings.action, s.lb = e.settings.label, s.vl = e.settings.value, s.expandfield = e.settings.expandfield, s.wxappScene = t().globalData.scene, s.wallet = t().globalData.wallet, s.refid = function() {
          var e = getCurrentPages(),
            n = t().globalData.wxrefid || "319527329";
          if (e.length) {
            var i = e[e.length - 1];
            i && (n = (i.options || {}).wxrefid || n)
          }
          return n
        }(), s.rpagename = e.settings.rpagename, s.pagestate = e.settings.pagestate, s.pagedetail = e.settings.pagedetail, s.innerRefId = e.settings.innerRefid, s.eventid = e.settings.eventid, s.cliktime = Date.now(), s.entertime = e.settings.entertime, s.leavetime = e.settings.leavetime, s.orgpagename = e.settings.orgpagename;
        var r = e.settings;
        if (s.leadlabel = r.leadlabel || "", s.rid = r.rid || "", s.rname = r.rname || "", s.rcity = r.rcity || "", s.rcityid = r.rcityid || "", s.orderid = r.orderid || "", s.ch = r.ch || "", s.of = r.of || "", s.inf = r.inf || "", s.abtestkey = r.abtestkey || "", s.isCareMode = t().globalData.isCareMode ? 2 : 1, e.settings.getData) {
          p();
          var c = h({}, s, U);
          e.settings.getData(c)
        } else {
          if (e.settings.immediately) {
            p();
            var d = h({}, s, U);
            return v.requestData({
              url: "https://wx.17u.cn/trendapi/event",
              method: "POST",
              timeout: 6e3,
              enableQuicTest: !0,
              header: {
                "Content-Type": "text/plain"
              },
              data: encodeURIComponent(JSON.stringify(d))
            }), !1
          }
          if (q.push(s), q.length >= 20) {
            var l = wx.tcUtil.get(t(), "globalData.comConfigData.eventSw", !1),
              g = t().globalData.isWeakNetwork && !t().globalData.canUseCellularNet && l;
            return clearTimeout(R), void(g || f())
          }
          clearTimeout(R), R = setTimeout((function() {
            f()
          }), 5e3)
        }
      }))
    }), e)
  }
};
var A = "",
  j = {},
  P = {},
  W = 0,
  V = [],
  J = "";
r.prototype = {
  constructor: r,
  init: function(t) {
    this.settings = v.extend({}, S, t), this.settings.logid = k = ++k, O ? ++O : O = 1, l(this)
  },
  submit: function() {
    var r = this;
    wx.isTestAccount || function(t) {
      if (t.settings.debug) {
        if (!I.appId) throw new Error("appId不能为空！");
        if (!t.settings.pagename) throw new Error("pagename不能为空！");
        if (!I.platcode) throw new Error("platcode不能为空！");
        if (!t.settings.productcode) throw new Error("productcode不能为空！");
        if (!i()) throw new Error("sessionId不能为空！");
        if (!a()) throw new Error("pv不能为空！");
        if (!o()) throw new Error("uv不能为空！");
        return !0
      }
      return !!(t.settings.pagename && I.platcode && t.settings.productcode && i() && a() && o() && I.appId && I.appVersion)
    }(r) && (e(), n(), s((function() {
      g((function(e) {
        var n = {};
        n.pn = r.settings.pagename, n.logid = r.settings.logid, n.sid = i(), n.pc = a(), n.sc = o(), r.settings.stayTime && (n.stayTime = r.settings.stayTime), n.pdc = r.settings.productcode, n.orgpagename = r.settings.orgpagename, n.rsid = r.settings.resourceid, n.innerRefId = r.settings.innerRefid, n.expandfield = r.settings.expandfield, n.adaid = r.settings.adaid, n.serialid = r.settings.serialid, n.prepayid = r.settings.prepayid, n.wxappScene = t().globalData.scene, n.wallet = t().globalData.wallet, n.rpagename = r.settings.rpagename, n.pagestate = r.settings.pagestate, n.pagedetail = r.settings.pagedetail, n.locationtime = Date.now(), n.network = I.Connection;
        var s = r.settings;
        if (n.category = s.category || "", n.action = s.action || "show", n.label = s.label || "", n.leadlabel = s.leadlabel || "", n.value = s.value || "", n.rname = s.rname || "", n.rcity = s.rcity || "", n.rcityid = s.rcityid || "", n.ch = s.ch || "", n.of = s.of || "", n.inf = s.inf || "", n.abtestkey = s.abtestkey || "", n.isCareMode = s.isCareMode || (t().globalData.isCareMode ? 2 : 1), r.settings.getData) {
          var c = h({}, n, U);
          r.settings.getData(c)
        } else if (r.settings.hotelImmediately) y(n, !0);
        else {
          if (r.settings.immediately) {
            p();
            var d = h({}, n, U);
            return v.requestData({
              url: "https://wx.17u.cn/trendapi/pageview",
              method: "POST",
              timeout: 6e3,
              enableQuicTest: !0,
              header: {
                "Content-Type": "text/plain"
              },
              data: encodeURIComponent(JSON.stringify(d))
            }), !1
          }
          V.push(n), V.length >= 5 && (clearTimeout(J), y()), clearTimeout(J), J = setTimeout((function() {
            y()
          }), 5e3)
        }
      }))
    })))
  },
  pageStay: function() {}
}, d.prototype = {
  constructor: d,
  init: function(t) {
    this.settings = v.extend({}, T, t, D)
  },
  submit: function() {
    var t = this;
    setTimeout((function() {
      v.requestData({
        url: "https://ub.elong.com/tj/t.gif",
        method: "GET",
        timeout: 6e3,
        enableQuicTest: !0,
        priority: 3,
        data: t.settings
      })
    }), 0)
  }
}, module.exports = {
  page: r,
  event: c,
  stay: u,
  elevent: d,
  setSessionId: function(t) {
    1 != t && !C && (C = wx.getStorageSync("_tc_wx_session_id"));
    var e = +new Date;
    (1 == t || !C || e - C > 18e5) && (C = +new Date, k = 0, wx.setStorage({
      key: "_tc_wx_session_id",
      data: C
    }), function() {
      try {
        O = ""
      } catch (t) {}
    }(), function() {
      var t = E || wx.getStorageSync("_tc_page_uv");
      E = t ? ++t : 1, wx.setStorage({
        key: "_tc_page_uv",
        data: E
      })
    }())
  },
  postEV: f,
  postPage: y,
  getSessionId: i,
  sessionId: C
};