var e, t = require("../../util/request"),
  o = require("../../util/iComponent"),
  i = (e = o) && e.__esModule ? e : {
    default: e
  };
(0, i.default)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    pageId: {
      type: String,
      value: ""
    },
    trainTripInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    imgMaxHeight: {
      value: 0,
      text: "0px"
    },
    couponConfig: null,
    accCouponConfig: null,
    welfareConfig: null,
    couponList: [],
    accCouponList: [],
    vipConfig: null,
    vipInfo: null,
    showMore: !1
  },
  lifetimes: {
    attached: function() {
      this.init()
    },
    detached: function() {}
  },
  methods: {
    init: function() {
      var e = this,
        o = wx.tcUtil.getUser(),
        i = {
          channel: 852,
          wxAppScene: wx.tcUtil.get(getApp(), "globalData.scene", ""),
          userInfo: {
            unionId: o.unionId,
            memberId: o.memberId,
            openId: o.openId,
            userToken: o.sectoken,
            userType: 1
          },
          pageId: this.data.pageId,
          trainTripInfo: this.data.trainTripInfo
        };
      (0, t.request)({
        url: "https://wx.17u.cn/mihawkapi/trainBenefits/getBenefits",
        method: "POST",
        data: i,
        success: function(t) {
          var o = t.data;
          if (o && o.success) {
            var i = o.data.welfareZoneConfig;
            i && i.items && i.items.sort((function(e, t) {
              return e.order - t.order
            })), o.data.couponList.map((function(e) {
              e.endTime = wx.tcDate(e.endTime).format("YYYY年M月D日")
            })), e.setData({
              couponConfig: o.data.couponZoneConfig,
              accCouponConfig: o.data.accCouponZoneConfig,
              welfareConfig: i,
              couponList: o.data.couponList,
              accCouponList: o.data.accCouponList,
              vipConfig: o.data.vipZoneConfig,
              vipInfo: o.data.vipInfo
            }), e.triggerEvent("will-show")
          } else e.triggerEvent("will-not-show")
        },
        fail: function(t) {
          e.triggerEvent("will-not-show")
        }
      })
    },
    close: function() {
      this.setData({
        showMore: !1,
        show: !1
      })
    },
    imageLoad: function(e) {
      var t = 750 / (e.currentTarget.dataset.ratio || e.detail.width / e.detail.height);
      t > this.data.imgMaxHeight.value && this.setData({
        imgMaxHeight: {
          value: t,
          text: t + "rpx"
        }
      })
    },
    showMoreCoupon: function() {
      this.setData({
        showMore: !this.data.showMore
      })
    },
    goVip: function() {
      var e = "/page/home/webview/webview?src=" + encodeURIComponent(this.data.vipConfig.vipPageUrl);
      wx.navigateTo({
        url: e
      })
    }
  }
});