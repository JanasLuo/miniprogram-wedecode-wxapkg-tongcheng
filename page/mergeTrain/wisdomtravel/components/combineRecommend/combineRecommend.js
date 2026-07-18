function e(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
Component({
  properties: {
    visible: Boolean,
    closeOnClickOverlay: Boolean,
    combinePopShelf: {
      type: Object,
      value: {},
      observer: function(t) {
        var o, n = t || {},
          i = n.productName,
          a = n.salePrice,
          r = n.configTextList || {},
          c = r.popLButton,
          l = r.popRButton,
          u = r.recommendPoint,
          p = r.salePointSummary,
          s = r.popTitle,
          m = r.selectPointSummary,
          f = r.unit;
        this.setData({
          combinePopShelfData: (o = {
            popLButton: c,
            productName: i,
            recommendPoint: u,
            salePointSummary: p
          }, e(o, "productName", i), e(o, "salePrice", a), e(o, "unit", f), e(o, "popRButton", l), e(o, "popTitle", s), e(o, "selectPointSummary", m), o)
        })
      }
    },
    goBuyShelf: {
      type: Object,
      value: {},
      observer: function(e) {
        var t = e || {},
          o = t.productName,
          n = t.salePrice,
          i = t.configTextList || {},
          a = i.popLButton,
          r = i.unit;
        this.setData({
          goBuyShelfData: {
            popLButton: a,
            productName: o,
            salePrice: n,
            unit: r
          }
        })
      }
    }
  },
  data: {
    combinePopShelfData: {},
    goBuyShelfData: {}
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