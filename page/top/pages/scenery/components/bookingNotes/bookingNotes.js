function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e, t, i) {
  return t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e
}
var i = e(require("../../../../utils/navigation")),
  o = require("../../../../utils/proxy"),
  n = e(require("../../../../utils/track")),
  a = require("../../../../track/eventTrack"),
  r = require("../../../../utils/util"),
  s = require("../../../../../../util/common"),
  l = require("../../../../utils/page"),
  c = require("../../../../utils/config"),
  d = c.clientType,
  u = c.pcHost;
(0, o.$Component)({
  properties: {
    showBookingNotes: {
      type: Boolean,
      value: !1
    },
    alleTaskObj: {
      type: Object,
      value: null
    },
    bookingNotes: {
      type: Object,
      value: null
    },
    pagetype: {
      type: String,
      value: "detail"
    },
    spm: {
      type: String,
      value: ""
    },
    refid: {
      type: String,
      value: ""
    },
    from: {
      type: String,
      value: ""
    },
    sceneryId: {
      type: String,
      value: ""
    },
    backCardData: {
      type: Object,
      value: null
    },
    couponDetailDes: {
      type: Array,
      value: []
    },
    traceToken: {
      type: String,
      value: ""
    },
    isMountList: {
      type: Boolean,
      value: !1
    },
    scrollId: {
      type: String,
      value: ""
    }
  },
  data: {
    isHideresourceId: !1,
    showSupplierTelphone: !1,
    showRedsInfo: !1,
    refundType: "",
    changeType: "",
    refundRuleDetailList: [],
    changeRuleDetailList: [],
    refundSupplementList: [],
    changSupplementList: [],
    holidayRefundContent: "",
    showOtherDescIndex: -1,
    showOtherDescIndexCopy: -1,
    includeDescIndex: -1,
    includeDescIndexCopy: -1,
    excludeListIndex: -1,
    excludeListIndexCopy: -1,
    bookLimitIndex: -1,
    bookLimitIndexCopy: -1,
    scrollViewHeight: 0,
    scrollIntoViewId: "",
    fromAgent: !1
  },
  lifetimes: {
    attached: function() {
      var e = this,
        t = wx.getSystemInfoSync();
      this.setData({
        isiOS: t.system.indexOf("iOS") >= 0
      });
      var i = this.data.bookingNotes;
      if (i) {
        var o = i.refundRuleInfo,
          n = ["228379", "229876", "401082", "231404"].indexOf(i.resourceId) > -1,
          a = o.refundType,
          s = o.changeType,
          l = o.refundRuleDetailList,
          c = void 0 === l ? [] : l,
          d = o.changeRuleDetailList,
          u = void 0 === d ? [] : d,
          h = o.refundSupplementList,
          g = void 0 === h ? [] : h,
          p = o.changSupplementList,
          v = void 0 === p ? [] : p,
          f = o.holidayRefundContent;
        this.setData({
          isHideresourceId: n,
          bookingNotes: i,
          refundType: a,
          changeType: s,
          refundRuleDetailList: c,
          changeRuleDetailList: u,
          refundSupplementList: g,
          changSupplementList: v,
          holidayRefundContent: f,
          fromAgent: (0, r.isAgent)()
        }, (function() {
          e.handleMoreBtnFn(i), wx.createSelectorQuery().in(e).select("#scroll-box").boundingClientRect((function(t) {
            var i = t.height;
            e.setData({
              scrollViewHeight: i
            }, (function() {
              e.consumerBufferScrollIds()
            }))
          })).exec()
        }))
      }
    }
  },
  observers: {
    scrollId: function(e) {
      e && 0 === this.data.scrollViewHeight ? this.bufferScrollId = e : this.setData({
        scrollIntoViewId: e
      })
    }
  },
  methods: {
    consumerBufferScrollIds: function() {
      this.bufferScrollId && this.setData({
        scrollIntoViewId: this.bufferScrollId
      })
    },
    dateText: function(e) {
      if (!e) return "";
      var t = new Date(e.replace(/-/g, "/"));
      return t.getMonth() + 1 + "月" + t.getDate() + "日"
    },
    setModuleMoreBtnFn: function(e, i, o) {
      var n = this;
      wx.createSelectorQuery().in(this).selectAll(e).fields({
        size: !0
      }).exec((function(e) {
        if (e && e[0] && e[0].length)
          for (var a = e[0], r = 0, s = 0; s < a.length; s++) {
            if ((r += a[s].height) > i) {
              var l;
              n.setData((t(l = {}, o, s), t(l, o + "Copy", s), l));
              break
            }
          }
      }))
    },
    handleMoreBtnFn: function(e) {
      e.otherDesc && this.setModuleMoreBtnFn("#otherProjectDesc .bm-text", 90, "showOtherDescIndex"), e.orderLimitVo && e.orderLimitVo.tagDesc && this.setModuleMoreBtnFn("#bookLimitCont .bm-text", 70, "bookLimitIndex"), this.setModuleMoreBtnFn(".includeDesc .bm-text", 90, "includeDescIndex"), this.setModuleMoreBtnFn(".excludeList .bm-text", 90, "excludeListIndex")
    },
    showOtherDescMoreBoxFn: function() {
      var e = this.data,
        t = e.showOtherDescIndex,
        i = e.showOtherDescIndexCopy,
        o = e.bookingNotes,
        n = e.sceneryId,
        a = t == i ? 100 : i;
      this.setData({
        showOtherDescIndex: a
      }), this.trackData(l.getCurrentPageUrlWithArgs(), o.eventlabel ? o.eventlabel : 2003, "其他说明展开收起" + (o.eventlabel ? "点击" : ""), "^其他说明展开收起^" + (a > i ? "收起" : "展开") + "^票型名称：" + o.productName + "^票型id：" + o.policyId + "^景点id：" + n + "^", "", "景点详情页")
    },
    includeDescIndexMoreBoxFn: function() {
      var e = this.data,
        t = e.includeDescIndex,
        i = e.includeDescIndexCopy,
        o = e.bookingNotes,
        n = e.sceneryId,
        a = t == i ? 100 : i;
      this.setData({
        includeDescIndex: a
      }), this.trackData(l.getCurrentPageUrlWithArgs(), o.eventlabel ? o.eventlabel : 2003, "包含说明展开收起" + (o.eventlabel ? "点击" : ""), "^包含说明展开收起^" + (a > i ? "收起" : "展开") + "^票型名称：" + o.productName + "^票型id：" + o.policyId + "^景点id：" + n + "^", "", "景点详情页")
    },
    excludeListIndexMoreBoxFn: function() {
      var e = this.data,
        t = e.excludeListIndex,
        i = e.excludeListIndexCopy,
        o = e.bookingNotes,
        n = e.sceneryId,
        a = t == i ? 100 : i;
      this.setData({
        excludeListIndex: a
      }), this.trackData(l.getCurrentPageUrlWithArgs(), o.eventlabel ? o.eventlabel : 2003, "包含说明展开收起" + (o.eventlabel ? "点击" : ""), "^包含说明展开收起^" + (a > i ? "收起" : "展开") + "^票型名称：" + o.productName + "^票型id：" + o.policyId + "^景点id：" + n + "^", "", "景点详情页")
    },
    showBookLimitMoreBoxFn: function() {
      var e = this.data,
        t = e.bookLimitIndex,
        i = e.bookLimitIndexCopy,
        o = t == i ? 100 : i;
      this.setData({
        bookLimitIndex: o
      })
    },
    goSafetyTipsPage: function() {
      var e = this.data,
        t = e.bookingNotes,
        o = e.sceneryId;
      this.trackData(l.getCurrentPageUrlWithArgs(), t.eventlabel ? t.eventlabel : 2003, "预订须知安全须知" + (t.eventlabel ? "点击" : ""), "^预订须知安全须知^票型名称：" + t.productName + "^票型id：" + t.policyId + "^景点id：" + o + "^", "", "景点详情页");
      var n = u + "scenery/zhuanti/safetyTips";
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(n)
      })
    },
    goSupplierInfoPage: function() {
      var e = this.data,
        t = e.bookingNotes,
        o = e.sceneryId;
      this.trackData(l.getCurrentPageUrlWithArgs(), t.eventlabel ? t.eventlabel : 2003, "预订须知商家信息" + (t.eventlabel ? "点击" : ""), "^预订须知商家信息^票型名称：" + t.productName + "^票型id：" + t.policyId + "^景点id：" + o + "^", "", "景点详情页");
      var n = u + "scenery/zhuanti/supplierInfo?ResourceId=" + t.resourceId + "&PolicyId=" + t.policyId + "&clientType=" + d;
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(n)
      })
    },
    goOrderServicePage: function() {
      var e = this.data,
        t = e.bookingNotes,
        o = e.sceneryId,
        n = u + "scenery/zhuanti/orderService?ResourceId=" + t.resourceId + "&PolicyId=" + t.policyId + "&clientType=" + d;
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(n)
      }), this.trackData(l.getCurrentPageUrlWithArgs(), t.eventlabel ? t.eventlabel : 2003, "预订须知服务保障" + (t.eventlabel ? "点击" : ""), "^预订须知服务保障^票型名称：" + t.productName + "^票型id：" + t.policyId + "^景点id：" + o + "^", "", "景点详情页")
    },
    clickBtn: function(e) {
      var t = this.data,
        i = t.bookingNotes,
        o = t.sceneryId;
      if (t.spm, t.refid, t.from, t.isMountList, i.qg ? i.eventlabel ? this.trackData(l.getCurrentPageUrlWithArgs(), i.eventlabel, "预订须知立即预订点击", "^预订须知预订^" + i.bookBtnTxt + "^票型名称：" + i.productName + "^票型id：" + i.policyId + "^景点id：" + o + "^景点名称：" + i.resourceName + "^", "", "景点详情页") : this.trackData(l.getCurrentPageUrlWithArgs(), 2003, "预订须知抢购", "^预订须知预订^" + i.bookBtnTxt + "^票型名称：" + i.productName + "^票型id：" + i.policyId + "^景点id：" + o + "^景点名称：" + i.resourceName + "^", "", "景点详情页") : i.eventlabel ? this.trackData(l.getCurrentPageUrlWithArgs(), i.eventlabel, "预订须知立即预订点击", "^预订须知预订^" + i.bookBtnTxt + "^票型名称：" + i.productName + "^票型id：" + i.policyId + "^景点id：" + o + "^景点名称：" + i.resourceName + "^", "", "景点详情页") : this.trackData(l.getCurrentPageUrlWithArgs(), 2003, "预订须知立即预订", "^预订须知立即预订^" + i.bookBtnTxt + "^票型名称：" + i.productName + "^票型id：" + i.policyId + "^景点id：" + o + "^景点名称：" + i.resourceName + "^", "", "景点详情页"), i.qg && 0 != i.QGstate) return 2 !== i.QGstate || i.nextQgTime ? void s.showToast("暂未开始", "none") : void s.showToast("已售罄", "none");
      if (i.isYS && 0 != i.QGstate) s.showToast("还未到开售时间哦", "none");
      else {
        this.closeBookinfo();
        var n = this;
        this.goPage = function() {
          n.triggerEvent("handleBook", {
            renderId: i.renderId
          })
        }
      }
    },
    afterleave: function() {
      "function" == typeof this.goPage && (this.goPage(), this.goPage = null), this.triggerEvent("afterleave")
    },
    closeBookinfo: function(e) {
      var t = this.data.bookingNotes;
      t && this.trackData(l.getCurrentPageUrlWithArgs(), this.data.bookingNotes.eventlabel ? this.data.bookingNotes.eventlabel : 2003, "预订须知关闭" + (t.eventlabel ? "点击" : ""), "^预订须知关闭^票型名称：" + this.data.bookingNotes.productName + "^票型id：" + this.data.bookingNotes.policyId + "^景点id：" + this.data.sceneryId + "^景点名称：" + t.resourceName + "^", "", "景点详情页"), a.EventTrack.track(100181), this.triggerEvent("closeBookinfo", {
        islp: !1,
        noEmpty: e
      })
    },
    openRedsInfo: function(e) {
      var t = e.currentTarget.dataset.batchno,
        i = this.data,
        o = i.couponDetailDes,
        n = i.bookingNotes,
        a = i.sceneryId;
      this.triggerEvent("openRedsInfo", {
        showRedsInfo: !0,
        showOrder: !0,
        couponDetailDes: o,
        redsBatchno: t,
        bookingNotesReds: n,
        noshowback: !1
      }), this.trackData("", "2003", "^预订须知查看立返红包使用规则^", "^预订须知查看立返红包使用规则^票型名称：" + n.productName + "^票型id：" + n.policyId + "^景点id：" + a + "^}", "", "景点详情页")
    },
    makecall: function(e) {
      var t = this.data,
        i = t.bookingNotes,
        o = t.sceneryId;
      this.trackData(l.getCurrentPageUrlWithArgs(), i.eventlabel ? i.eventlabel : 2003, "预订须知联系商家拨打电话" + (i.eventlabel ? "点击" : ""), "^预订须知联系商家拨打电话^票型名称：" + i.productName + "^票型id：" + i.policyId + "^景点id：" + o + "^", "", "景点详情页");
      var n = e.currentTarget.dataset.num;
      wx.makePhoneCall({
        phoneNumber: n
      })
    },
    showSupplierTelphoneFn: function() {
      var e = this.data,
        t = e.showSupplierTelphone,
        i = e.bookingNotes,
        o = e.sceneryId;
      this.trackData(l.getCurrentPageUrlWithArgs(), i.eventlabel ? i.eventlabel : 2003, "预订须知联系商家" + (i.eventlabel ? "点击" : ""), "^预订须知联系商家^票型名称：" + i.productName + "^票型id：" + i.policyId + "^景点id：" + o + "^", "", "景点详情页"), this.setData({
        showSupplierTelphone: !t
      })
    },
    showBenefits: function() {
      var e = this.data,
        t = e.bookingNotes,
        i = e.sceneryId,
        o = (e.isMountList, t.benefitsAvailableInfos),
        n = t.reduceAmount,
        a = t.eventlabel,
        r = t.productName,
        s = t.policyId,
        c = t.isProfit,
        d = t.price,
        u = t.salePrice,
        h = t.focusPrice,
        g = t.cashbackAvailableInfos,
        p = o.some((function(e) {
          return 2100566 == e.labelId
        })),
        v = {
          benefitsAvailableInfos: o,
          reduceAmount: n,
          payTxt: "在线支付",
          isProfit: c,
          price: d,
          salePrice: u,
          focusPrice: h,
          cashbackAvailableInfos: g,
          hasHj: p,
          policyId: s,
          productId: t.productId
        };
      this.triggerEvent("showBenefits", v), this.trackData(l.getCurrentPageUrlWithArgs(), a || 2003, "预订须知已减优惠", "^预订须知已减优惠^票型名称：" + r + "^票型id：" + s + "^景点id：" + i + "^", "", "景点详情页")
    },
    trackData: function(e, t, i, o) {
      var a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "景点详情页",
        s = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "",
        l = [r, i];
      i = l[0], r = l[1], n.default.ev({
        pagename: e,
        productCode: t,
        label: i,
        value: o,
        category: a,
        action: r,
        ch: s
      })
    }
  }
});