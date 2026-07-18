var t = require("../../utils/enums");
Component({
  properties: {
    sEntity: {
      type: Object,
      value: null,
      observer: function(t) {
        this.init(t)
      }
    },
    total: {
      type: Number,
      value: 0,
      observer: function() {
        this.resetSelect()
      }
    }
  },
  data: {
    selectCount: 0,
    products: [],
    configTextList: {}
  },
  methods: {
    init: function(t) {
      this.resetSelect();
      var e = t && t.products || [],
        s = e[0],
        a = s && s.extendInfo && s.extendInfo.configTextList || {};
      this.setData({
        products: e,
        configTextList: a
      })
    },
    onReset: function(t) {
      var e = (t.detail || {}).excludeIdx;
      this.selectAllComponents("#seatItem").forEach((function(t, s) {
        s !== e && t && t.setNum && t.setNum(0)
      }))
    },
    itemChange: function(t) {
      var e = this.data.sEntity,
        s = t.detail || {},
        a = e && e.products || [],
        n = 0,
        r = [],
        i = this.selectAllComponents("#seatItem");
      a[s.index] && (a[s.index]._sCount = s.num), a.forEach((function(t, e) {
        var s = i[e],
          a = s && s.data && s.data.num || 0;
        a > 0 && (n += a, r.push({
          text: t.productName,
          count: a,
          price: t.salePrice,
          categoryType: t.categoryType,
          spuCode: t.spuCode,
          skuCode: t.skuCode,
          marketPrice: t.marketPrice
        }))
      })), this.setData({
        selectCount: n
      }), this.triggerEvent("change", {
        isKp: !1,
        isChecked: n > 0,
        triggerEvtName: "selectSeatChange",
        tag: {
          items: r
        },
        evtArgs: {
          items: r,
          name: e && e.categoryName || "选铺服务"
        }
      })
    },
    resetSelect: function() {
      (this.selectAllComponents("#seatItem") || []).forEach((function(t) {
        return t && t.cancelSelect && t.cancelSelect()
      }));
      var t = this.data.sEntity;
      t && t.products && t.products.forEach((function(t) {
        t._sCount = 0
      })), this.setData({
        selectCount: 0
      })
    },
    setCreateOrder: function(e) {
      var s = this.data,
        a = s.selectCount,
        n = s.sEntity;
      if (!(0 >= a)) {
        Array.isArray(e.ancillaries) || (e.ancillaries = []);
        var r = 1;
        n.products.forEach((function(s) {
          if (s._sCount && s._sCount > 0) {
            var a = {
                acceptOtherSeat: t.ACCEPT_OTHER_SEAT.YES
              },
              n = Array.from({
                length: s._sCount
              }, (function() {
                return {
                  passengerIndex: r++,
                  quantity: 1
                }
              })),
              i = s.extendInfo || {},
              c = i.attach12306,
              o = i.categoryName;
            e.ancillaries.push({
              categoryType: s.categoryType,
              attach12306: c,
              categoryName: o,
              compressData: s.data,
              recommendId: s.recommendId || "",
              quantity: s._sCount,
              salePrice: s.salePrice,
              passengerQuantities: n,
              useExtJson: JSON.stringify(a)
            })
          }
        }))
      }
    }
  }
});