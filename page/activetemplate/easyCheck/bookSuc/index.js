var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../@babel/runtime/helpers/createForOfIteratorHelper");
require("../../../../@babel/runtime/helpers/Arrayincludes");
var i = require("../requestUtil"),
  n = e(require("../../../../util/common")),
  a = require("../utils"),
  o = require("../../../../page/components/subscription/subscriptionCom.js"),
  s = "/page/activetemplate/easyCheck/bookSuc/index",
  c = "m1PJ7jwFp1P8lOzkxzp1OjsgrP_gMMlxFDYkjT1ADws",
  r = getApp();
Page({
  data: {},
  pageRefid: "",
  bNeedPop: !0,
  yianjianSubStatus: 0,
  onLoad: function(e) {
    this.pageRefid = e.wxrefid || e.refid || r.globalData.wxrefid || "", n.default.page(s, 2e3), this.getHistorySubscribe(), this.pageTrackEvent("曝光", "预约提交成功页", "^平台:XCX^"), wx.hideShareMenu()
  },
  onShow: function() {},
  onHide: function() {},
  onUnload: function() {},
  backPage: function() {
    var e = getCurrentPages();
    e && e.length > 1 ? wx.navigateBack({
      delta: 1
    }) : wx.reLaunch({
      url: "/page/home/index/index"
    })
  },
  sendSubscribeResult: function(e) {
    (0, i.fetchApi)("/platformaccessapi/airCheck/subscribe", {
      templateId: c,
      status: e ? "1" : "0"
    }).then((function(e) {
      console.log("fetchUserInfo res", e)
    })).catch((function(e) {
      console.log("fetchUserInfo err,", e)
    }))
  },
  pageToast: function(e) {
    n.default.showToast(e, "none", 2e3)
  },
  getHistorySubscribe: function() {
    var e = this;
    wx.getSetting && wx.getSetting({
      withSubscriptions: !0,
      success: function(t) {
        var i = t && t.subscriptionsSetting;
        if (i) {
          var n = i.itemSettings || {};
          if (console.log("itemSettings", n), i.mainSwitch) {
            var o;
            n[c] && (null !== (o = n[c]) && void 0 !== o && o.includes("accept") ? e.yianjianSubStatus = 1 : e.yianjianSubStatus = 2);
            var s = [];
            a.tmplIds.forEach((function(e) {
              n[e] || s.push(e)
            })), s.length > 0 ? e.bNeedPop = !0 : e.bNeedPop = !1
          }
        }
      },
      fail: function(e) {}
    })
  },
  bindSubscribeClick: function() {
    var e = this;
    if (this.pageTrackEvent("点击", "预约提交成功页", "^点击模块:按钮^平台:XCX^"), 2 == o.canSubscribe())
      if (console.log("yianjianSubStatus", this.yianjianSubStatus), 0 != this.yianjianSubStatus) {
        var i = !1;
        o.Subscription(a.tmplIds, "yianjian", "一次性", "按钮").then((function(n) {
          var o, s = [],
            c = [],
            r = t(a.tmplIds);
          try {
            for (r.s(); !(o = r.n()).done;) {
              var u = o.value;
              "accept" === n[u] ? s.push(u) : c.push(u)
            }
          } catch (e) {
            r.e(e)
          } finally {
            r.f()
          }
          console.log("用户允许了订阅的模板id列表", s), s.length > 0 ? e.bNeedPop ? e.pageToast("订阅成功") : i = !0 : e.pageToast("订阅失败，点击右上角“...”-设置-订阅消息-开启接受通知")
        })).catch((function(t) {
          console.log("bindSubscribeClick err", t), t && 20004 === t.errCode ? e.pageToast("订阅失败，点击右上角“...”-设置-订阅消息-开启接受通知") : e.pageToast("订阅失败")
        })).finally((function() {
          setTimeout((function() {
            e.backPage()
          }), i ? 100 : 1500)
        }))
      } else o.Subscription([c], "yianjian", "长期", "按钮").then((function(t) {
        var i;
        console.log("----长期订阅结果", t);
        var n = !1;
        null !== (i = t[c]) && void 0 !== i && i.includes("accept") && (n = !0), e.sendSubscribeResult(n), n ? e.pageToast("订阅成功") : e.pageToast("订阅失败，点击右上角“...”-设置-订阅消息-开启接受通知")
      })).catch((function(t) {
        console.log("bindSubscribeClick err", t), e.sendSubscribeResult(!1), t && 20004 === t.errCode ? e.pageToast("订阅失败，点击右上角“...”-设置-订阅消息-开启接受通知") : e.pageToast("订阅失败")
      })).finally((function() {
        setTimeout((function() {
          e.backPage()
        }), 1500)
      }));
    else this.backPage()
  },
  pageTrackEvent: function(e, t, i) {
    var a = "".concat(i, "refid:").concat(this.pageRefid, "^");
    n.default.ev(s, 2e3, t, a, "易安检公共", e)
  }
});