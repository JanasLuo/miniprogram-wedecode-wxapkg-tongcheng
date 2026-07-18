var e = require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  n = require("./ajax"),
  r = require("./store"),
  o = require("../../../../util/common");

function t(e, n) {
  var r = new RegExp("[?&]" + n + "=([^&]*)(&?)", "i"),
    o = e.match(r);
  return o ? o[1] : o
}

function a(e, n, r) {
  var o = new RegExp(n + "=[^&]*", "gi");
  return e.replace(o, n + "=" + r)
}
module.exports = {
  ajax: n.ajax,
  QSAjax: n.QSAjax,
  ajaxTask: n.ajaxTask,
  go: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      o = wx.navigateTo;
    n ? (o = wx.navigateToMiniProgram)({
      path: e,
      appId: n
    }) : (0 == e.indexOf("https://") && (e = r ? "/page/home/webview/webview?needwrap=1&src=".concat(encodeURIComponent(e)) : "/page/home/webview/webview?src=".concat(encodeURIComponent(e))), 0 == e.indexOf("/page/home/index/index") && (o = wx.reLaunch), e && o({
      url: e
    }))
  },
  addParamToH5UrlInWebview: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    if (e && n && "{}" != JSON.stringify(n) && 0 == e.indexOf("/page/home/webview/webview")) {
      var r = t(e, "src"),
        o = decodeURIComponent(r),
        a = -1 == o.indexOf("?") ? "?" : "&";
      return o = o + a + wx.tcUtil.JsonToQuery(n), e.replace(r, encodeURIComponent(o))
    }
  },
  replaceOrAddRefid: function(e, n) {
    if (!e || !n) return e;
    var r = e,
      o = !1;
    if (0 == e.indexOf("/page/home/webview/webview")) {
      o = !0;
      var i = t(e, "src");
      r = decodeURIComponent(i)
    }
    if (r.indexOf("refid") < 0) {
      var f = -1 == r.indexOf("?") ? "?" : "&";
      r = r + f + "refid=" + n
    } else r = a(r, "refid", n);
    return o ? a(e, "src", encodeURIComponent(r)) : r
  },
  queryString: t,
  vm: r.vm,
  vmV2: r.vmV2,
  vmV3: r.vmV3,
  vmV5: r.vmV5,
  formatTime: function(e) {
    var n = Math.floor(e / 1e3),
      r = n % 60,
      o = Math.floor(n / 60) % 60,
      t = Math.floor(Math.floor(n / 60) / 60) % 24,
      a = Math.floor(Math.floor(Math.floor(n / 60) / 60) / 24),
      i = r + "",
      f = o + "",
      u = t + "",
      c = a + "";
    return r < 10 && (i = "0" + i), o < 10 && (f = "0" + f), t < 10 && (u = "0" + u), a < 10 && (c = "0" + c), {
      secondS: i,
      minuteS: f,
      hourS: u,
      dayS: c
    }
  },
  showToast: function(e) {
    (0, o.showToast)(e, "none")
  },
  parseString: function(n) {
    var r, o = n.split(/(#)/).filter((function(e) {
        return "" !== e
      })),
      t = [],
      a = !1,
      i = e(o);
    try {
      for (i.s(); !(r = i.n()).done;) {
        var f = r.value;
        "#" === f ? a = !a : a ? t.push({
          value: f,
          type: 0
        }) : t.push({
          value: f,
          type: 1
        })
      }
    } catch (e) {
      i.e(e)
    } finally {
      i.f()
    }
    return t
  },
  getRefidFromLink: function(e) {
    var n = e;
    if (!e) return null;
    if (0 == e.indexOf("/page/")) {
      if (0 != e.indexOf("/page/home/webview/webview")) return t(n, "refid") || t(n, "wxrefid") || null;
      var r = t(n, "src");
      if (!(n = decodeURIComponent(r))) return null
    }
    return t(n, "refid")
  },
  replaceParamVal: function(e, n, r) {
    if (!e) return e;
    var o = new RegExp("(&|\\?)(" + n + "=[^&#]*)", "i"),
      t = e.match(o),
      a = "";
    if (t) a = e.replace(t[0], t[1] + n + "=" + encodeURIComponent(r));
    else {
      var i = e.indexOf("?");
      a = i >= 0 ? e.replace("?", "?" + n + "=" + encodeURIComponent(r) + (i != e.length - 1 ? "&" : "")) : e + "?" + n + "=" + encodeURIComponent(r)
    }
    return a
  },
  getQueryUrlString: function(e, n) {
    if (!e) return null;
    var r = n;
    r = r.replace(/[\[\]]/g, "\\$&");
    var o = new RegExp("[?&]" + r + "(=([^&#]*)|&|#|$)").exec(e);
    return o ? o[2] ? decodeURIComponent(o[2].replace(/\+/g, " ")) : "" : null
  }
};