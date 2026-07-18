var e = require("./common"),
  t = wx.requestPayment,
  a = {
    requestPayment: function(a) {
      var n = a.success || function(e) {},
        r = a.fail || function(e) {};
      try {
        getApp().globalData._requestPaymenting = !0
      } catch (e) {}
      a.success = function(t) {
        n(t);
        try {
          var r = getCurrentPages(),
            c = r[r.length - 1].route,
            i = wx.getEnterOptionsSync && wx.getEnterOptionsSync() || {};
          (0, e.ev)(c, 2e3, "支付", "^加密字符串:" + a.nonceStr + "^进入refid:" + getApp().globalData.wxrefid + "^prepay_id:" + a.package.replace(/prepay_id=/, "") + "^chatType=" + (i.chatType || "") + "^apiCategory=" + (i.apiCategory || ""), "微信同程入口-首页-小程序", "公共"), getApp().globalData._requestPaymenting = !1
        } catch (e) {}
      }, a.fail = function(e) {
        r(e);
        try {
          getApp().globalData._requestPaymenting = !1
        } catch (e) {}
      }, t(a)
    }
  };
module.exports = {
  wxHook: function() {
    wx = Object.assign({}, wx, a)
  }
};