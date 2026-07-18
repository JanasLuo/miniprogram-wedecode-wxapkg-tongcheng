var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (e[r] = i[r])
    }
    return e
  },
  i = require("../../../../../utils/proxy"),
  r = require("../../../../../track/eventTrack"),
  a = require("../../../../../utils/navigation"),
  o = (e = a) && e.__esModule ? e : {
    default: e
  };
(0, i.$Component)({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    data: {
      type: Object,
      value: {},
      observer: function(e) {
        this.initData(e)
      }
    },
    packageCode: {
      type: String,
      value: ""
    }
  },
  goSceneryHotel: !1,
  data: {
    priceIntroExpand: !1,
    priceIntroInfo: {},
    clickOrder: !1,
    originPrice: "",
    finalPrice: "",
    discount: "",
    discountList: [],
    packageList: []
  },
  methods: {
    initData: function(e) {
      var t = e.policyInfo,
        i = (t.benefitsAvailableInfos || []).map((function(e) {
          return {
            name: e.labelName || "",
            desc: e.desc || "",
            price: e.amount || ""
          }
        }));
      this.setData({
        originPrice: t.lowestAmount || "",
        finalPrice: t.focusAmount || "",
        discount: t.reduceAmount || "",
        discountList: i,
        packageList: t.packageItems || []
      })
    },
    closePop: function(e) {
      var i = (e.detail || {}).closeType;
      r.EventTrack.track(101281, t({}, this.properties.data, {
        clickType: "icon" === i ? "左上角关闭" : "点击蒙层关闭"
      })), this.setData({
        priceIntroExpand: !1
      }), this.triggerEvent("close", {
        show: !1
      })
    },
    handlePriceIntroExpand: function(e) {
      this.setData({
        priceIntroExpand: !this.data.priceIntroExpand
      })
    },
    handleToOrder: function() {
      this.goSceneryHotel = !0, r.EventTrack.track(101281, t({}, this.properties.data, {
        clickType: "立即预订"
      })), this.triggerEvent("close", {
        show: !1
      })
    },
    handleAfterLeave: function() {
      var e = this.goSceneryHotel;
      this.goSceneryHotel = !1, e && this.properties.data && this.properties.data.policyInfo && this.properties.data.policyInfo.mealUrl && o.default.go({
        url: this.properties.data.policyInfo.mealUrl
      })
    }
  }
});