var e = require("../../../../../../page/components/subscription/subscriptionCom.js"),
  t = e.canSubscribe(),
  i = require("../../../../utils/config").wchat17u,
  o = (require("../../../../../../util/common"), require("../../../../utils/page")),
  r = require("../../../../utils/navigation.js").default;
module.exports = {
  isShowHelpPricePopFn: function(e) {
    var t = this,
      i = this.data,
      r = i.refid,
      n = i.unionid,
      a = i.sceneryInfo;
    this.setData({
      isShowHelpPricePop: !this.data.isShowHelpPricePop,
      nowHelpPolicyItem: e && e.detail || null
    }, (function() {
      if (!t.data.isShowHelpPricePop) {
        var e = {
          platform: "wx",
          user_key: n,
          button: "关闭",
          cityname: a.city,
          refid: r
        };
        t.trackData(o.getCurrentPageUrlWithArgs(), 2003, "景区详情页", JSON.stringify(e), "景区IP活动_好友助力", "好友助力价浮层点击")
      }
    }))
  },
  helpPopGoOrderPageFn: function() {
    var e = this.data,
      t = e.nowHelpPolicyItem,
      i = e.selectDate,
      n = e.refid,
      a = e.from,
      c = e.unionid,
      s = e.sceneryInfo,
      p = e.traceToken,
      l = e.alleTaskObj,
      d = (e.supplierTypeId, t.resourceId),
      u = t.policyId;
    this.isShowHelpPricePopFn();
    var f = {
      platform: "wx",
      user_key: c,
      button: "直接预订",
      cityname: s.city,
      refid: n
    };
    if (this.trackData(o.getCurrentPageUrlWithArgs(), 2003, "景区详情页", JSON.stringify(f), "景区IP活动_好友助力", "好友助力价浮层点击"), 23239 === t.productMode) {
      var y = {
        detail: {
          productName: t.productName,
          sceneryId: t.resourceId,
          policyId: t.policyId,
          selectDate: i,
          productMode: t.productMode,
          traceToken: p,
          unionid: c,
          from: a,
          refid: n,
          specialLimitType: t.specialLimitType,
          alleTaskObj: l
        }
      };
      this.openSceneInfoPop(y)
    } else r.go({
      url: "/page/top/pages/scenery/order/order?sid=" + d + "&policyid=" + u + "&productid=" + t.productId + "&wxrefid=" + n + "&fromtype=" + (r.getOptions().fromtype || "") + "&selectdate=" + i + "&from=" + a + "&orgpagename=/page/top/pages/scenery/detail/detail&traceToken=" + this.data.traceToken + "&isSingleVote=1"
    });
    this.data.alleTaskObj && 3 == this.data.alleTaskObj.taskRadius && this.triggerEvent("finishTaskFront")
  },
  helpPopGoHelpPageFn: function() {
    var e = this.data,
      t = e.nowHelpPolicyItem,
      o = (e.selectDate, e.refid, e.sceneryInfo),
      n = (e.unionid, t.resourceId),
      a = t.policyId,
      c = t.helpTypeId;
    this.isShowHelpPricePopFn();
    var s = i + "/mpactivity/citytopic?sceneryId=" + n + "&policyId=" + a + "&marketingType=" + c + "&cityId=" + o.CityId;
    r.go({
      url: "/page/home/webview-ac/webview-ac?src=" + encodeURIComponent(s) + "&needwrap=1&isSocket=mpguoqing"
    })
  },
  sendSubscribe: function() {
    var i = this,
      r = this.data,
      n = r.nowHelpPolicyItem,
      a = r.refid,
      c = r.sceneryInfo,
      s = {
        platform: "wx",
        user_key: r.unionid,
        button: 1 == n.userStatus ? "继续助力解锁" : "解锁好友助力价",
        cityname: c.city,
        refid: a
      };
    this.trackData(o.getCurrentPageUrlWithArgs(), 2003, "景区详情页", JSON.stringify(s), "景区IP活动_好友助力", "好友助力价浮层点击");
    1 != t && e.Subscription(["-2SwydJaLZD1YL1iW6Whyf5RrhkPUtvKS7ESf4xp0m8", "8g1IXXVJAmj9IZRm991xRa60SwcBy7NUU3SFLVDoAWw"], "tcwl0001", "一次性", "按钮").then((function(e) {
      i.helpPopGoHelpPageFn()
    })).catch((function(e) {
      i.helpPopGoHelpPageFn()
    }))
  },
  openSettingPop: function() {
    wx.showModal({
      title: "是否要打开设置页面",
      content: "需要您同意订阅消息，请到小程序的设置中打开授权",
      cancelText: "取消",
      confirmText: "确定",
      success: function(e) {
        e.confirm && wx.openSetting({
          complete: function(e) {}
        })
      },
      fail: function(e) {}
    })
  }
};