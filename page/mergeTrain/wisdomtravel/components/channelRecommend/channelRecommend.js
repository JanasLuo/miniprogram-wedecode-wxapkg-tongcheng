function e(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e
}
Component({
  properties: {
    visible: Boolean,
    closeOnClickOverlay: Boolean,
    splitPopShelf: {
      type: Object,
      value: {},
      observer: function(t) {
        var n, o = t || {},
          i = o.productName,
          a = o.salePrice,
          r = o.configTextList || {},
          l = r.packHeadImgUrl,
          c = r.popLButton,
          p = r.popRButton,
          m = r.popTitle,
          s = r.recommendPoint,
          u = r.salePointSummary,
          d = r.iconfontName,
          f = r.unit,
          h = r.recommendIconUrl;
        this.setData({
          splitPopShelfData: (n = {
            packHeadImgUrl: l,
            popLButton: c,
            popRButton: p,
            popTitle: m,
            productName: i,
            recommendPoint: s,
            salePointSummary: u
          }, e(n, "productName", i), e(n, "salePrice", a), e(n, "unit", f), e(n, "iconfontName", d), e(n, "recommendIconUrl", h), n)
        })
      }
    },
    recommendiconurl: String
  },
  data: {
    splitPopShelfData: {}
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