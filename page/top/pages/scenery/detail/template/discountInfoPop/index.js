var e = require("../../../../../track/eventTrack");
module.exports = {
  handlePriceIntroExpand: function(t) {
    var r = t.currentTarget.dataset,
      n = r.info,
      o = r.type;
    e.EventTrack.track(100319, {
      type: o,
      marketTypeDesc: n && n.promotionDescExtendVo && n.promotionDescExtendVo.marketTypeDesc || "",
      flag: !(!n || !n.reduceAmount)
    }), this.setData({
      priceIntroExpand: !this.data.priceIntroExpand
    })
  },
  closeDiscountInfoPop: function(t) {
    this.setData({
      priceIntroExpand: !1,
      benefitsPolicyitem: null,
      discountInfoVisible: !1
    });
    var r = t.currentTarget.dataset,
      n = r.info,
      o = r.type;
    e.EventTrack.track(100319, {
      type: o,
      marketTypeDesc: n && n.promotionDescExtendVo && n.promotionDescExtendVo.marketTypeDesc || "",
      flag: !(!n || !n.reduceAmount)
    })
  }
};