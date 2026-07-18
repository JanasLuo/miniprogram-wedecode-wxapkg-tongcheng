var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../orderlist/util/util.js"),
  n = require("../../orderlist/util/mineIndentApi.js");
Page({
  data: {
    productId: 0,
    productName: "",
    isSingle: 0,
    refPlat: "",
    refby: "",
    pageSetting: {
      count: 3,
      time: 6e4,
      normalMonths: 12,
      normalBeginDate: 0,
      inForce: !1
    },
    pageSettingReady: !1,
    ordVer: n.mineOrdVer,
    ts12306: "",
    t12306url: "",
    hidBackBtn: !1,
    extendParam: "",
    historyUrl: "https://wx.17u.cn/ordercenterfront/#/history"
  },
  onLoad: function(e) {
    wx.redirectTo({
      url: "/page/home/ordernew/sky/pages/project-order/project-order?" + wx.tcUtil.JsonToQuery(e),
      success: function() {
        (0, a.appendTrack)("^old-project^重定向^".concat(JSON.stringify(e), "^"), "projects")
      }
    })
  },
  onPullDownRefresh: function(e) {
    var t = this.selectComponent(".listnode");
    null != t && t.onPullDownRefresh(e)
  },
  onReachBottom: function() {
    var e = this.selectComponent(".listnode");
    null != e && e.onReachBottom()
  },
  refreshCard: function(e, t) {
    if (t) {
      var a = t.selectComponent(".listnode");
      a && a.refreshCard && a.refreshCard(e)
    }
  },
  onShow: function() {
    (0, a.ckIsFresh)({
      pageFunc: this.onPullDownRefresh,
      singleFunc: this.refreshCard,
      that: this
    })
  },
  onPageScroll: function(e) {
    var t = this.selectComponent(".listnode");
    null != t && t.onPageScroll()
  },
  getpageSetting: function() {
    var r = this;
    return t(e().mark((function t() {
      var o, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, (0, a.requireInterface)(n.mineIndentApi.pageSetting, {
              miniAppVer: n.mineIndentVer
            }, "GET");
          case 3:
            if ((o = e.sent) && o.data && o.data.IsSucess && o.data.Body) {
              e.next = 6;
              break
            }
            throw new Error("接口异常");
          case 6:
            i = {}, o.data.Body.PageSettingMap[0] && (i = o.data.Body.PageSettingMap[0]), r.setData({
              "pageSetting.count": i.Count || o.data.Body.LimitCount || 3,
              "pageSetting.time": i.Time || o.data.Body.Timeout || 6e4,
              "pageSetting.normalMonths": i.NormalMonths || o.data.Body.NormalMonths || 12,
              "pageSetting.normalBeginDate": i.NormalBeginDate || o.data.Body.NormalBeginDate || 0,
              "pageSetting.cancelReasonProjects": o.data.Body.CancelReasonProjects || []
            }), o.data.Body.ExtendData && "1" == o.data.Body.ExtendData.ts12306 && o.data.Body.ExtendData.t12306url && (r.setData({
              ts12306: "1",
              t12306url: o.data.Body.ExtendData.t12306url
            }), (0, a.appendTrack)('"^曝光^火车票^12306订单^"', "projects")), 12 == r.data.pageSetting.normalMonths ? r.setData({
              "pageSetting.inForce": !1
            }) : r.setData({
              "pageSetting.inForce": !0
            }), o.data.Body.ExtendData && o.data.Body.ExtendData.HistoryOrderUrl && r.setData({
              historyUrl: o.data.Body.ExtendData.HistoryOrderUrl
            }), e.next = 12;
            break;
          case 10:
            e.prev = 10, e.t0 = e.catch(0);
          case 12:
            r.setData({
              pageSettingReady: !0
            });
          case 13:
          case "end":
            return e.stop()
        }
      }), t, null, [
        [0, 10]
      ])
    })))()
  },
  bind12306: function(e) {
    wx.navigateTo({
      url: "/page/train/webapp/h5webview/h5webview?needwrap=1&src=".concat(this.data.t12306url)
    }), (0, a.appendTrack)('"^点击^火车票^12306订单^"', "projects")
  }
});