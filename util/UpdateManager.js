var e = require("../@babel/runtime/helpers/typeof");
var t = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  n = require("./config").appVersion,
  o = require("./common"),
  r = require("./util"),
  a = require("./userInfo");
module.exports = {
  UpdateManager: function(e) {
    var i = wx.getUpdateManager && wx.getUpdateManager();
    i && i.onUpdateReady((function(t) {
      a.getUnionid((function(t, o, a, u) {
        r.requestData({
          url: "https://wx.17u.cn/platformpubapi/wxAppVersion/getLatest",
          method: "post",
          data: {
            localWxScene: e,
            localAppVersion: n,
            unionId: t,
            openId: o
          },
          header: {
            sectoken: u || ""
          },
          success: function(e) {
            wx.tcUtil.get(e, "data.content.update", !1) && i.applyUpdate()
          }
        })
      }))
    })), i && i.onUpdateFailed((function(e) {
      "object" == (void 0 === e ? "undefined" : t(e)) && (e = JSON.stringify(e)), o.ev("page/home/index/index", 2e3, "小程序更新下载失败", e, "小程序公共监控上报", "微信前端js报错")
    }))
  }
};