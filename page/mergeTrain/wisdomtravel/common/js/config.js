var t = require("../../../../mergeTraincommon/script/tUtil.js"),
  e = require("./util.js").uuid,
  n = {
    env: t.isProduct ? "2" : "1",
    isDev: !t.isProduct,
    isProduct: t.isProduct,
    channel: "852",
    partnerId: "HX-2",
    stageEnv: 1,
    domainMap: {
      "https://train.17u.cn/": "https://train.17u.cn/",
      "https://wx.17u.cn/wisdomtraveltransfer/": "https://wx.17u.cn/wisdomtraveltransfertest/",
      "https://wx.17u.cn/flightedward/": "https://wx.t.17u.cn/flightedward/"
    },
    assetsHost: "https://file.40017.cn",
    h5Host: "https://wx.17u.cn",
    apiHost: "https://train.17u.cn",
    hxMinPath: "/page/mergeTrain/wisdomtravel",
    hxNewPath: "/page/mergeTrain/wisdomnew/pay",
    homeWebViewPath: "/page/home/webview/webview",
    hxMinSkyPath: "/page/mergeTrain/wisdomsky/views",
    buildTraceId: function() {
      this.__trackId = e()
    }
  },
  r = t.getStorage("tongcheng.openid"),
  i = t.getStorage("tongcheng.unionid"),
  o = t.getStorage("tongcheng.memberid");
Object.defineProperties(n, {
  traceId: {
    get: function() {
      return this.__trackId || e()
    }
  },
  openId: {
    get: function() {
      return r || t.getStorage("tongcheng.openid")
    }
  },
  unionId: {
    get: function() {
      return i || t.getStorage("tongcheng.unionid")
    }
  },
  memberId: {
    get: function() {
      return o || t.getStorage("tongcheng.memberid")
    }
  }
}), module.exports = n;