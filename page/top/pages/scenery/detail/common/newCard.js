var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function a(o, r) {
        try {
          var i = t[o](r),
            s = i.value
        } catch (e) {
          return void n(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var n, a = require("../../../../utils/api"),
  o = (n = a) && n.__esModule ? n : {
    default: n
  };
wx.tn.regeneratorRuntime;
module.exports = {
  getMiniDetailSearchCardNo: function() {
    var n = this;
    return t(e().mark((function t() {
      var a;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.default.getBaseConfig({
              resource: "miniDetailSearchCardNo"
            });
          case 2:
            (a = e.sent) && a.Body && n.setData({
              cardContent: a.Body
            }, (function() {
              a.Body.isValide && n.checkPackageInfos()
            }));
          case 4:
          case "end":
            return e.stop()
        }
      }), t, n)
    })))()
  },
  checkPackageInfos: function() {
    var e = this,
      t = {
        Source: 1,
        UserKey: this.data.unionId,
        OpenId: this.data.openId,
        PackageNoType: 1,
        PackageNo: this.data.cardContent.cardBatchNumber,
        NeedDetailInfo: 1,
        clientType: 1
      };
    o.default.checkMemberPackageInfos({
      params: t
    }, (function(t) {
      t && t.Body && "200" == t.StateCode && 0 == t.Body.IsHasCoupon && e.setData({
        showCardPop: !0
      })
    }))
  },
  souClosePop: function() {
    this.setData({
      showCardPop: !1
    })
  },
  souGetCardBtn: function() {
    var n = this;
    return t(e().mark((function t() {
      var a, r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a = {
              header: {
                "Content-Type": "application/json"
              },
              params: {
                OpenId: n.data.openId,
                UnionId: n.data.unionId,
                PlatId: 852,
                CardNo: n.data.cardContent.cardNo,
                clientType: 1
              }
            }, e.next = 3, o.default.newSendWeChatCard(a);
          case 3:
            r = e.sent, n.souClosePop(), r && r.Body && "200" == r.StateCode && r.Body.data.length ? wx.showToast({
              title: "领取成功",
              icon: "none",
              duration: 2e3
            }) : r && "10006" == r.StateCode ? wx.showToast({
              title: "已经领取过了～",
              icon: "none",
              duration: 2e3
            }) : wx.showToast({
              title: r.Body.msg || "领取失败",
              icon: "none",
              duration: 2e3
            });
          case 6:
          case "end":
            return e.stop()
        }
      }), t, n)
    })))()
  }
};