require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    visible: Boolean,
    closeOnClickOverlay: Boolean,
    specialPopShelf: {
      type: Object,
      value: {},
      observer: function(e) {
        var t = e || {},
          n = t.productName,
          o = t.salePrice,
          i = t.configTextList,
          r = ((e || {}).configTextList || {}).unit || (e || {}).unit,
          a = i || {},
          c = a.packHeadImgUrl,
          l = a.bannerImgUrl,
          s = a.popLButton,
          p = a.popRButton,
          m = a.proBriefDes,
          u = a.recommendIconUrl;
        this.setData({
          specialPopShelfData: {
            packHeadImgUrl: c,
            popLButton: s,
            popRButton: p,
            productName: n,
            salePrice: o,
            unit: r,
            proBriefDes: m,
            bannerImgUrl: l,
            recommendIconUrl: u
          }
        })
      }
    }
  },
  data: {
    specialPopShelfData: {}
  },
  methods: {
    handleClose: function() {
      this.setData({
        visible: !1
      })
    },
    handleConfirm: function() {
      this.triggerEvent("confirm")
    },
    handleCancel: function() {
      this.triggerEvent("cancel")
    }
  }
});