var i = require("../../utils/index"),
  t = require("../../../../mergeTraincommon/new/script/base"),
  e = require("../../utils/enums.js");
(0, i.createComponent)({
  data: {
    show: !1,
    name: "",
    price: 0
  },
  lifetimes: {
    created: function() {
      this._channelInfo = {}, this._passengers = []
    }
  },
  methods: {
    init: function() {
      var i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = i.channelInfo,
        e = void 0 === t ? {} : t,
        n = i.passengers,
        s = void 0 === n ? [] : n;
      this._channelInfo = e || {}, this._passengers = Array.isArray(s) ? s : [], this._syncDisplay()
    },
    _emitVisibility: function() {
      this.triggerEvent("visibilityChange", {
        visible: !0 === this.data.show,
        price: this.data.price,
        name: this.data.name
      })
    },
    _syncDisplay: function() {
      var n = this,
        s = this._channelInfo || {},
        a = this._passengers || [],
        r = {
          show: !1,
          name: "",
          price: 0
        };
      if (a.length) {
        try {
          var o = (0, i.getVal)(s, "extendInfo.ancillarySubsidy") || {},
            c = o.discountType == t.tEnum.AncillarySubsidyDiscountType.Subsidy && o.discountAmount > 0,
            u = o.giftType == t.tEnum.AncillarySubsidyGiftType.Mileage && o.giftAmount > 0;
          if (c || u) {
            var h = (c ? o.discountAmount : o.giftAmount) * (s.orderForm == t.tEnum.ShelfOrderForms.perPerson ? a.length : 1);
            return void this.setData({
              show: !0,
              name: e.SetMenuReduceDisplayCopy.InstantReduceName,
              price: h
            }, (function() {
              n._emitVisibility()
            }))
          }
        } catch (i) {
          return void this.setData(r, (function() {
            n._emitVisibility()
          }))
        }
        this.setData(r, (function() {
          n._emitVisibility()
        }))
      } else this.setData(r, (function() {
        n._emitVisibility()
      }))
    }
  }
});