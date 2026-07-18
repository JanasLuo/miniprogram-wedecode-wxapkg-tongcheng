function e() {
  return n = n || require("./userInfo.js") || ""
}

function t(t, n) {
  var o = !0;
  for (var u in t.query) t.query[u] != n[u] && (o = !1);
  o && function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      r = t.accessId,
      n = t.orgPath,
      o = t.orgUrl;
    return new Promise((function(t, u) {
      return i[r] ? void t(2 == i[r]) : void e().getUnionid((function() {
        var e = wx.tcUtil.getUser() || {},
          u = e.openId,
          c = e.unionId,
          a = e.sectoken;
        wx.tcfw.request({
          url: "https://wx.17u.cn/platformpubapi/risk/checkUserRisk",
          method: "post",
          header: {
            sectoken: a
          },
          data: {
            openId: u,
            unionId: c,
            path: n,
            url: o
          },
          success: function(e) {
            var n = wx.tcUtil.get(e, "data.content", {});
            0 === n.pass && (i[r] = 1), t(n)
          },
          fail: function(e) {
            t(e || {})
          }
        })
      }))
    }))
  }(t).then((function(e) {
    var n = e.redirectUrl || "";
    1 === e.pass && n && t.path == "/" + wx.tcNowPath && (/^https:\/\/*/.test(n) && (n = "/page/home/webview/webview?src=" + encodeURIComponent(n)), wx.redirectTo({
      url: n
    }), (r = r || require("./common.js").ev || "")(t.path, 2e3, "配置风控拦截", t.name + "^" + (t.url || t.path), "微信同程入口-首页-小程序", "公共"))
  }))
}
var r = "",
  n = "",
  o = wx.onBeforeAppRoute || wx.onAppRoute || "";
o && o((function(e) {
  try {
    wx.tcUtil.getApp().appGlobalEvent.once("riskEvent", (function() {
      var r = (wx.comPreConfig || {}).riskLinkList || [],
        n = e.path,
        o = r.filter((function(e) {
          return e.path == "/" + n
        }));
      o.length && o.forEach((function(r, n) {
        if (r.orgPath = "/" + e.path + "?" + wx.tcUtil.JsonToQuery(e.query), r.url) {
          var o = decodeURIComponent(e.query.src || e.query.url || e.query.id || "");
          if (/^https%3A./.test(o) && (o = decodeURIComponent(o)), o.indexOf("open.weixin.qq.com/connect/oauth2/authorize") > 0) {
            var i = decodeURIComponent(wx.tcUtil.QueryToJson(o.split("?")[1] || "").redirect_uri || "");
            i && (o = decodeURIComponent(wx.tcUtil.QueryToJson(i.split("?")[1] || "").url || ""))
          }
          var u = o.split("?")[0],
            c = o.split("?")[1] || "";
          if (r.url == u) {
            var a = wx.tcUtil.QueryToJson(c);
            r.query = r.urlParams, r.orgUrl = o, t(r, a)
          }
        } else r.query = r.pathParams, t(r, e.query)
      }))
    }), !0)
  } catch (e) {}
}));
var i = {};