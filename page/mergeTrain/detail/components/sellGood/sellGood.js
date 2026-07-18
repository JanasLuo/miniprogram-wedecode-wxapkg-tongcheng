var e = require("../../../../mergeTraincommon/new/script/base");
Component({
  properties: {
    sellGood: {
      type: Object,
      value: {},
      observer: function(e) {
        if (e && e.extendInfo) {
          var t = e.extendInfo.configTextList || {},
            o = t.ecommercePackage || [];
          if (o[0]) {
            var a = o[0];
            a._pictures = [a.picture1, a.picture2, a.picture3]
          }
          o[1] && (t._ecoPackage = [o[1]], o[2] && t._ecoPackage.push(o[2])), this.setData({
            detailInfo: {
              cateCode: e.categoryType,
              productImg: t.proDetailImg || "",
              productDetail: t.productDetail || "",
              packageBenefits: t.packageBenefits || [],
              productPicture: t.productPicture,
              productDesPic: t.productDesPic,
              saleDetail: t.saleDetail,
              tipText: t.tipText,
              subTitle: t.subTitle,
              ecommercePackage: t.ecommercePackage || [],
              openDetail: !1,
              ecoPackage: t._ecoPackage || []
            }
          })
        }
      }
    }
  },
  data: {
    detailInfo: {},
    cateCode: e.tEnum.shelfEnum
  },
  methods: {
    setConfig: function(e) {
      this.sellGoodPop || (this.sellGoodPop = this.selectComponent("#sellGoodPop")), this.sellGoodPop.setConfig(e).show()
    },
    closePop: function() {
      this.setData({
        "detailInfo.openDetail": !1
      }), this.sellGoodPop.hidePopMasker()
    },
    goSellGoodDetail: function() {
      var e = this.data,
        t = e.detailInfo,
        o = e.cateCode;
      return e.sellGood.sellGoodUpdatedStyle && t.cateCode == o.sellGoodCard ? void this.setData({
        "detailInfo.openDetail": !0
      }) : void this.triggerEvent("showV3Explain", this.data)
    }
  }
});