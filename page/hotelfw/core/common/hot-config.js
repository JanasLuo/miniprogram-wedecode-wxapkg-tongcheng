function a() {
  var a;
  (a = wx.tn.AsyncModWrap).invokeMethodAsync.apply(a, arguments)
}

function t() {
  return wx.tn.getShadowInstance() || {}
}
module.exports = {
  loadHotConfig: function() {
    var n, o, i, e;
    (n = t(), o = n.service, i = n.$api, e = o.get("/api/sub/flow/hotconfig/global", {
      data: {
        hash: i.getEStorage("hc.md5") || ""
      },
      isLoadConfig: !0,
      timeout: 5e3
    }), wx._hotconfig = e, e).then((function(n) {
      if (n && n.data) {
        var o = n.data,
          i = t().$api;
        a("initGlobalMediaData", o),
          function(n) {
            if (Array.isArray(n)) {
              var o = t(),
                i = [];
              n.forEach((function(a) {
                var t = a || {},
                  n = t.cacheKey,
                  e = t.type,
                  c = t.methodName,
                  f = t.data;
                if (a && n)
                  if ("skyCode" === e && c && null != f) i.push(a);
                  else if ("json" === e && null != f) {
                  var r = "HOT_CONFIG_" + n;
                  o.$api.setCache(r, f), o.$emit(r, f)
                }
              })), i.length && a("runSkyHotConfig", i)
            }
          }(o.preLoadConfigs), a("handleSwitchRegionCache"), o.md5 && i.setEStorage("hc.md5", o.md5)
      }
    })).catch((function() {})).finally((function() {
      wx._hotconfig = null
    }))
  }
};