var e, t = require("../../../../../../../../utils/proxy"),
  r = require("../../../../../../../../utils/navigation"),
  o = (e = r) && e.__esModule ? e : {
    default: e
  },
  n = require("../../../../../../../../track/eventTrack"),
  c = getApp();
(0, t.$Component)({
  properties: {
    resourceItem: {
      type: Object,
      value: {}
    },
    resourceIndex: {
      type: Number,
      value: 0
    },
    productItem: {
      type: Object,
      value: {}
    },
    sceneryHotelInfo: {
      type: Object,
      value: {}
    },
    sceneryHotelIndex: {
      type: Number,
      value: 0
    },
    sceneryHotelLength: {
      type: Number,
      value: 0
    },
    detailPriceStyle: {
      type: Object,
      value: {}
    }
  },
  data: {
    isSupportWebp: c.wlGlobalData && c.wlGlobalData.isSupportWebp || !1,
    imageHeight: "",
    expand: !1
  },
  methods: {
    goSceneryHotel: function() {
      var e = this.properties,
        t = e.resourceItem,
        r = e.productItem,
        c = e.resourceIndex,
        a = e.sceneryHotelIndex,
        i = e.sceneryHotelInfo;
      n.EventTrack.track(100144, {
        resourceItem: t,
        productItem: r,
        policyIndex: a,
        resourceIndex: c,
        policyInfo: i,
        btnName: "订"
      });
      var s = (this.data.sceneryHotelInfo || {}).mealUrl;
      s && o.default.go({
        url: s
      })
    },
    toggleExpand: function() {
      this.setData({
        expand: !this.data.expand
      })
    },
    openDiscountInfoPop: function() {
      var e = this.properties,
        t = e.resourceItem,
        r = e.productItem,
        o = e.resourceIndex,
        c = {
          resourceItem: t,
          productItem: r,
          policyIndex: e.sceneryHotelIndex,
          resourceIndex: o,
          policyInfo: e.sceneryHotelInfo
        };
      this.triggerEvent("showDiscountInfoPop", {
        show: !0,
        data: c
      }), n.EventTrack.track(101280, c)
    }
  },
  lifetimes: {
    ready: function() {
      var e = this;
      wx.createSelectorQuery().in(this).select(".scenery-hotel__image").boundingClientRect((function(t) {
        t && e.setData({
          imageHeight: t.height + "px"
        })
      })).exec()
    }
  }
});