var e = require("../../../@babel/runtime/helpers/objectSpread2"),
  t = "../../../util/",
  n = require(t + "common.js");
require(t + "util.js");
module.exports = function(t) {
  return new Promise((function(o, r) {
    try {
      var a = wx.tcUtil.get(t, "type", ""),
        c = wx.tcUtil.get(t, "detail", {});
      if ("error" == a)
        if (-1 != c.url.indexOf("http://m.v.com")) {
          var i = decodeURIComponent(c.url || "").split("m.v.com?")[1],
            d = JSON.parse(i)[0].contentText;
          if (d.data && d.data.monitor) {
            var s = {
              newWay: d.data.newWay
            };
            "isRdUserId" == d.data.monitor ? (s.isRdUserId = 1, s.randomUserId = d.data.unionId) : s.isSocket = d.data.channelId, o({
              options: s,
              newData: d
            })
          } else o(!1)
        } else if (-1 != c.url.indexOf("http://m.w.com")) {
        var m = decodeURIComponent(c.url || "").split("m.w.com?")[1],
          u = JSON.parse(m)[0].contentText;
        u && function t(o) {
          try {
            var r = o || {},
              a = r.method,
              c = r.data;
            if (wx[a]) {
              if ("showModal" == a && c.needConfig && c.needConfig.method) {
                wx.showModal(e(e({}, c), {}, {
                  success: function(e) {
                    if (e.confirm) {
                      t({
                        method: c.needConfig.method,
                        data: c.needConfig.data
                      });
                      try {
                        n.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "跳转客服消息弹屏", "".concat(c.needABText, "^确定"), "私域组件—小程序", "点击")
                      } catch (e) {}
                    } else try {
                      n.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "跳转客服消息弹屏", "".concat(c.needABText, "^取消"), "私域组件—小程序", "点击")
                    } catch (e) {}
                  },
                  fail: function() {}
                }));
                try {
                  n.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "跳转客服消息弹屏", "".concat(c.needABText), "私域组件—小程序", "曝光")
                } catch (o) {}
                return
              }
              wx[a](e(e({}, c), {}, {
                success: function() {},
                fail: function() {}
              }))
            }
          } catch (o) {}
        }(u), o({
          oneway: !0
        })
      } else o(!1)
    } catch (e) {
      o(!1)
    }
  }))
};