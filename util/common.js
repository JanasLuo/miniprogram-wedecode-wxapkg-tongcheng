require("../@babel/runtime/helpers/Arrayincludes");
var e = require("../@babel/runtime/helpers/typeof");

function t(e) {
  return "function" == typeof e
}

function a() {
  return getApp() || wx.tcUtil.getApp()
}

function n(e) {
  var t = "";
  for (var a in e) t += a + "=" + e[a] + "&";
  return t.slice(0, t.length - 1)
}
var i = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  o = require("eventtracer.js"),
  r = o.stay(),
  d = require("userInfo.js"),
  l = require("api.js"),
  c = require("util.js"),
  s = require("pageTracer.js"),
  u = "",
  f = "",
  g = {
    page: function(e, t, n, i, r, d, l, c, g, p) {
      var h = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
        m = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "",
        v = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : "",
        y = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        b = arguments[14],
        w = arguments[15],
        x = arguments[16],
        S = arguments[17],
        D = arguments[18],
        T = arguments[19],
        C = arguments[20],
        k = arguments[21],
        E = arguments[22],
        I = arguments[23],
        R = arguments[24],
        O = arguments[25],
        P = arguments[26],
        U = arguments.length > 27 && void 0 !== arguments[27] && arguments[27];
      if (f = p || f, (u = u || a()).globalData.wxrefid)
        if (e.indexOf("wxrefid=") < 0) {
          var q = e.indexOf("?") < 0 ? "?wxrefid=" : "&wxrefid=";
          e = e + q + u.globalData.wxrefid
        } else {
          (q = wx.tcUtil.getQueryString("wxrefid", e)) && "undefined" == q && (e = e.replace(q, u.globalData.wxrefid))
        }
      else(q = wx.tcUtil.getQueryString("wxrefid", e)) && "undefined" !== q && (u.globalData.wxrefid = q);
      c = c || u.globalData.innerRefid, u.globalData.innerRefid = c;
      var A = {
        pagename: e,
        orgpagename: n || "",
        productcode: t,
        resourceid: i || 0,
        serialid: r || "",
        prepayid: d || "",
        unionid: l || "",
        innerRefid: c || "",
        expandfield: g || "",
        adaid: f,
        rpagename: h,
        pagestate: m,
        pagedetail: v,
        immediately: y,
        hotelImmediately: U,
        getData: b,
        category: w,
        action: x || "show",
        label: S,
        leadlabel: D,
        value: T,
        rname: C,
        rcity: k,
        ch: E,
        of: I,
        inf: R,
        abtestkey: O,
        rcityid: P,
        isCareMode: getApp().globalData.isCareMode ? 2 : 1
      };
      if (n) {
        var N = /(page\/home\/index\/index)|(page\/home\/shadow\/index)/gi;
        if (N.test(n) && !n.includes("tab=")) {
          var M = getCurrentPages(),
            j = M.find((function(e, t) {
              return n.includes(e && e.route)
            }));
          j && (n.includes("?") ? A.orgpagename = n + "&tab=" + j.data.active : A.orgpagename = n + "?tab=" + j.data.active)
        }
      } else {
        var Q = getCurrentPages();
        if (Q.length >= 2) {
          var J = Q[Q.length - 2];
          if (J) {
            var V = J.route,
              F = JSON.parse(JSON.stringify(J.options || {})),
              L = /(page\/home\/index\/index)|(page\/home\/shadow\/index)/gi;
            L.test(V) && (F.tab = J.data.active), V = V + "?" + wx.tcUtil.JsonToQuery(F || {}), A.orgpagename = V
          }
        }
      }
      return y || U ? void o.page(A).submit() : void(wx.onAppRoute ? s.pushData(A) : o.page(A).submit())
    },
    ev: function(e, t, n, i, r, d, l) {
      var c = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : "",
        s = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : "",
        f = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : "",
        g = arguments[10],
        p = arguments[11],
        h = arguments[12],
        m = arguments.length > 13 && void 0 !== arguments[13] && arguments[13],
        v = arguments[14],
        y = arguments[15],
        b = arguments[16],
        w = arguments[17],
        x = arguments[18],
        S = arguments[19],
        D = arguments[20],
        T = arguments[21],
        C = arguments[22],
        k = arguments[23],
        E = arguments[24];
      u = u || a(), g = g || u.globalData.innerRefid, u.globalData.innerRefid = g, o.event({
        pagename: e,
        productcode: t,
        category: r || "category",
        action: d || "click",
        label: n,
        value: i || n,
        expandfield: l,
        rpagename: c,
        pagestate: s,
        pagedetail: f,
        innerRefid: g || "",
        eventid: p,
        orgpagename: h,
        immediately: m,
        getData: v,
        leadlabel: y,
        rid: b,
        rname: w,
        rcity: x,
        orderid: S,
        ch: D,
        of: T,
        inf: C,
        abtestkey: k,
        rcityid: E
      }).submit()
    },
    newEv: function(e) {
      var t = e.pagename,
        a = e.productCode,
        n = e.label,
        i = e.value,
        o = e.category,
        r = e.action,
        d = e.expandfield,
        l = e.rpagename,
        c = e.pagestate,
        s = e.pagedetail,
        u = e.innerRefid,
        f = e.eventid,
        p = e.orgpagename,
        h = e.immediately,
        m = e.getData,
        v = e.leadlabel,
        y = e.rid,
        b = e.rname,
        w = e.rcity,
        x = e.orderid,
        S = e.ch,
        D = e.of,
        T = e.inf,
        C = e.abtestkey,
        k = e.rcityid;
      g.ev(t, a, n, i, o, r, d, l, c, s, u, f, p, h, m, v, y, b, w, x, S, D, T, C, k)
    },
    newPage: function(e) {
      var t = e.pagename,
        a = e.productCode,
        n = e.orgpagename,
        i = e.resourceid,
        o = e.serialid,
        r = e.prepayid,
        d = e.unionid,
        l = e.innerRefid,
        c = e.expandfield,
        s = e.adaid,
        u = e.rpagename,
        f = e.pagestate,
        p = e.pagedetail,
        h = e.immediately,
        m = e.getData,
        v = e.category,
        y = e.action,
        b = e.label,
        w = e.leadlabel,
        x = e.value,
        S = e.rname,
        D = e.rcity,
        T = e.ch,
        C = e.of,
        k = e.inf,
        E = e.abtestkey,
        I = e.rcityid,
        R = e.hotelImmediately;
      g.page(t, a, n, i, o, r, d, l, c, s, u, f, p, h, m, v, y, b, w, x, S, D, T, C, k, E, I, R)
    },
    showStart: function() {
      setTimeout((function() {
        var e = a();
        e.globalData.onShow ? e.globalData.onShow = 0 : r.start()
      }), 100)
    },
    hideEnd: function(e, t, n, i, d, l, c, s, u, g) {
      var p = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : "",
        h = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : "",
        m = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : "";
      setTimeout((function() {
        if ((v = a()).globalData.onHide) v.globalData.onHide = 0;
        else {
          var g = r.cost(),
            v = a();
          s = s || v.globalData.innerRefid, v.globalData.innerRefid = s, o.page({
            pagename: e,
            orgpagename: n || "",
            productcode: t,
            resourceid: i || 0,
            serialid: d || "",
            prepayid: l || "",
            unionid: c || "",
            stayTime: g,
            innerRefid: s || "",
            expandfield: u || "",
            adaid: f,
            rpagename: p,
            pagestate: h,
            pagedetail: m
          }).submit()
        }
      }), 100)
    },
    elEV: function(e, t, a, n, i, r, d, l, c) {
      var s = l || wx.elong_api.getCookie("outerFrom") || "";
      o.elevent({
        pt: e,
        if: t,
        ch: a || "wxhome",
        cspot: n,
        et: i || "click",
        tri: r,
        etinf: d,
        of: s || "1000000",
        pturl: c || null
      }).submit()
    },
    eventNew: function(e) {
      (u = u || a()).globalData.innerRefid = e.innerRefid = e.innerRefid || u.globalData.innerRefid, o.event(e).submit()
    }
  },
  p = "";
module.exports = {
  setSessionId: o.setSessionId,
  page: g.page,
  ev: g.ev,
  newEv: g.newEv,
  newPage: g.newPage,
  postEV: o.postEV,
  postPage: o.postPage,
  elEv: g.elEV,
  showStart: g.showStart,
  hideEnd: g.hideEnd,
  eventNew: g.eventNew,
  alert: function(e, a, n, i, o, r, d, l) {
    wx.showModal({
      content: e || "",
      title: a || "温馨提示",
      showCancel: n || !1,
      cancelText: i || "我知道了",
      confirmText: o || "确定",
      confirmColor: l || "#3CC51F",
      success: function(e) {
        e.confirm ? t(r) && r(e) : t(d) && d()
      }
    })
  },
  showToast: function(e, t, a, n) {
    wx.showToast({
      title: e || "加载中...",
      icon: t || "loading",
      duration: a || 1500,
      mask: !0,
      success: n || null
    })
  },
  loading: function(e) {
    wx.showToast({
      title: e || "加载中...",
      icon: "loading",
      mask: !0,
      duration: 1e4
    })
  },
  hideLoading: function() {
    wx.hideToast()
  },
  clearStorage: function(e) {
    Array.isArray(e) && e.map((function(e) {
      wx.removeStorageSync(e)
    }))
  },
  formatOptions: n,
  changeTime: function(e) {
    function t(t, a) {
      var n = Math.floor(e / t % a);
      return 10 > n ? "0" + n : "" + n
    }
    if (e) {
      var a = (new Date(e), (t(36e5, 24) + t(6e4, 60) + t(1e3, 60)).split("")),
        n = "",
        i = "";
      if (e > 864e5 && 36e7 > e) {
        i = (n = "" + 24 * Math.floor(e / 864e5)).split("");
        var o = +a[0] + +i[0],
          r = +a[1] + +i[1];
        return r >= 10 && (o += Math.floor(r / 10), r = Math.floor(r % 10)), o + "" + r + ":" + a[2] + a[3] + ":" + a[4] + a[5]
      }
      return e >= 36e7 ? (n = Math.floor(e / 864e5) + "天") + "" + a[0] + a[1] + ":" + a[2] + a[3] + ":" + a[4] + a[5] : n + "" + a[0] + a[1] + ":" + a[2] + a[3] + ":" + a[4] + a[5]
    }
  },
  formSubmit: function(e, t, a) {
    var o = "";
    a && "object" == (void 0 === a ? "undefined" : i(a)) && "{}" != JSON.stringify(a) && (o = "?" + n(a)), g.page(t + o, 2e3, "", "", "", e)
  },
  bQRCode: function(e, a, n) {
    var i = "",
      o = decodeURIComponent(e);
    if (o.indexOf("id=") >= 0) i = l.GetAppQrCodePath + "?" + o;
    else {
      if (!(o.indexOf("cacheKey=") >= 0)) return t(n) && n(), !1;
      i = l.GetAppQrCodePathByChacheId + "?" + o
    }
    c.requestData({
      url: i,
      success: function(e) {
        t(a) && a(e.data);
        var n = e.data.PathJson || {},
          i = n.sharetUrl || n.shareUrl || "",
          o = n.outrefid || n.wxrefid || n.refid || "";
        if (!o && i) {
          var r = wx.tcUtil.QueryToJson(path.split("?")[1] || "");
          o = r.outrefid || r.wxrefid || r.refid || ""
        }
        wx.tcUtil.getApp().appGlobalEvent.emit("outrefid", o)
      },
      fail: function(e) {
        t(n) && n(e)
      }
    })
  },
  saveFormid: function(e, t, a, n, i) {},
  applywithholdcallback: function(e) {
    if (e && e.options && 1038 === e.options.scene && e.key && wx.getStorageSync(e.key) && wx.getStorageSync(e.key) == e.value) {
      wx.removeStorageSync(e.key);
      var a = e.options.referrerInfo,
        n = a.appId,
        i = a.extraData;
      if ("wxbd687630cd02ce1d" == n) return void 0 === i ? void(t(e.undefinedfun) && e.undefinedfun()) : i && "SUCCESS" == i.return_code ? void(t(e.successfun) && e.successfun()) : void(t(e.failfun) && e.failfun())
    }
  },
  savePrepayid: function(e, t, n) {
    d.getOpenid((function() {
      var i = encodeURIComponent,
        o = "openid=" + i(wx.getStorageSync("tongcheng.openid")) + "&unionid=" + i(wx.getStorageSync("tongcheng.unionid")) + "&memberid=" + i(wx.getStorageSync("tongcheng.memberid1")) + "&prepayid=" + i(e) + "&productcode=" + i(t) + "&orderid=" + i(n) + "&scene=" + a().globalData.scene;
      c.requestData({
        url: l.saveFormid,
        method: "POST",
        data: o,
        timeout: 8e3,
        header: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        success: function(e) {}
      })
    }))
  },
  switchHome: function(e) {
    e = e || {}, a().globalData.homeOptions = e, a().globalData.hometab = e.tab, wx.switchTab({
      url: "/page/home/index/index"
    })
  },
  switchOrderCenter: function(e) {
    var t = a().globalData.orderCenter;
    e = e || {
      tab: 1
    }, t.tab = e.tab || 1, t.orderLoad = !1, t.fromhome = !0, wx.reLaunch({
      url: "/page/home/ordernew/order"
    })
  },
  eventTrack: function(e, t, a, n) {
    return function(i, o, r) {
      p || (p = wx.tcUtil.getUser().openId || wx.getStorageSync("tongcheng.openid") || ""), o = "^" + o + "^openid:" + p + "^", g.newEv({
        pagename: e,
        productCode: t,
        label: i,
        value: o,
        category: a,
        action: n,
        immediately: r
      })
    }
  },
  eventTrackNoOpenId: function(e, t, a, n) {
    return function(i, o, r) {
      "^" != (o = o || "")[0] && (o = "^" + o), "^" != o[o.length - 1] && (o += "^"), g.newEv({
        pagename: e,
        productCode: t,
        label: i,
        value: o,
        category: a,
        action: n,
        immediately: r
      })
    }
  },
  delayEventTrace: function() {
    this.startTime = 0, this.pageName = "", this.productCode = "", this.label = "", this.value = "", this.category = "", this.action = "", this.StartRecord = function(e) {
      return this.startTime = Date.now(), e && this.setEInfo(e), this
    }, this.setEInfo = function(e) {
      for (var t in e) e.hasOwnProperty(t) && ["pageName", "productCode", "category", "action", "label", "value"].indexOf(t) > -1 && (this[t] = e[t]);
      return this
    }, this.setSiEinfo = function(e, t) {
      "function" == typeof t && this.setEInfo(function(e, t, a) {
        return t in e ? Object.defineProperty(e, t, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = a, e
      }({}, e, t(this[e], Date.now() - this.startTime)))
    }, this.endAndSetEvent = function(e) {
      try {
        var t = "function" == typeof e ? e(this.value, Date.now() - this.startTime) || "" : this.value;
        this.value = t, g.ev(this.pageName, this.productCode, this.label, this.value, this.category, this.action)
      } catch (e) {}
    }
  },
  compareVersion: function(e, t) {
    e = e.split("."), t = t.split(".");
    for (var a = Math.max(e.length, t.length); e.length < a;) e.push("0");
    for (; t.length < a;) t.push("0");
    for (var n = 0; a > n; n++) {
      var i = parseInt(e[n]),
        o = parseInt(t[n]);
      if (i > o) return 1;
      if (o > i) return -1
    }
    return 0
  },
  isTransfer: function() {
    return new Promise((function(e, t) {
      d.getUnionid((function(t) {
        var a = wx.getStorageSync("commonLocationCache") || {},
          n = wx.tcUtil.get(a, "data.detail.address_component.city", "").replace("市", "");
        c.requestData({
          url: "https://wx.17u.cn/xcxpubapi/link/isTransfer",
          method: "POST",
          data: {
            unionId: t,
            cityName: n
          },
          success: function(t) {
            var a = wx.tcUtil.get(t, "data.retObj.transfer", !1);
            e({
              isTransfer: a
            })
          },
          fail: function(t) {
            e({
              isTransfer: !1
            })
          }
        })
      }), (function() {
        e({
          isTransfer: !1
        })
      }))
    }))
  },
  reportDesktop: function(e) {
    d.getUnionid((function(t, a) {
      c.requestData({
        url: "https://wx.17u.cn/platformpubapi/userDesk/addDesk",
        method: "POST",
        header: {
          sectoken: e.globalData.TCsectoken || ""
        },
        data: {
          unionId: t,
          openId: a
        },
        success: function(e) {}
      })
    }))
  }
};