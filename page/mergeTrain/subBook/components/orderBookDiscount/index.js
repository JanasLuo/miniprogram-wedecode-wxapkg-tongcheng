var e = Object.assign || function(e) {
    for (var i = 1; i < arguments.length; i++) {
      var t = arguments[i];
      for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o])
    }
    return e
  },
  i = require("../../utils/index"),
  t = require("../../utils/enums"),
  o = {
    show: !1,
    name: "",
    price: 0
  };
(0, i.createComponent)({
  properties: {
    priceDetail: {
      type: Object,
      value: {}
    },
    ticketPrice: {
      type: Number,
      value: 0
    }
  },
  data: {
    showVoucherTopBorder: !1,
    setMenuReduce: e({}, o),
    voucherDiscount: 0,
    mileageDiscount: 0,
    vipMileage: null,
    mileageDeductRowVisible: !1,
    vipMileSubsidyRowVisible: !1,
    hiddenReduceTemp: i.tUtil.getGlobalTrainData("DisplayCouponAndMiles")
  },
  methods: {
    lakeSubs: function() {
      var i = this;
      return function(e, i, t) {
        return i in e ? Object.defineProperty(e, i, {
          value: t,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[i] = t, e
      }({}, t.ORDER_BOOK_DISCOUNT_LAKE.GET_STACK, (function() {
        var t = i.data,
          a = t.setMenuReduce || e({}, o);
        return {
          voucherDiscount: Number(t.voucherDiscount) || 0,
          mileageDiscount: Number(t.mileageDiscount) || 0,
          setMenuReduce: {
            show: !!a.show,
            name: null != a.name ? String(a.name) : "",
            price: Number(a.price) || 0
          }
        }
      }))
    },
    _getTicketPriceNum: function() {
      return Number(this.properties.ticketPrice) || 0
    },
    _isDiscountOverTicket: function(e) {
      var i = this._getTicketPriceNum();
      return !(0 >= i) && e >= i
    },
    _stackPartsForMileageLine: function() {
      var e = this.data,
        i = e.setMenuReduce || {},
        t = Number(i.price) || 0,
        o = Number(e.voucherDiscount) || 0,
        a = e.vipMileage,
        r = 0;
      return a && a.checked && (r = Number(a.amount) || 0), {
        setMenuPrice: t,
        voucherDiscount: o,
        vipPart: r
      }
    },
    _stackPartsForVoucherLine: function() {
      var e = this.data,
        i = e.setMenuReduce || {},
        t = Number(i.price) || 0,
        o = Number(e.mileageDiscount) || 0,
        a = e.vipMileage,
        r = 0;
      return a && a.checked && (r = Number(a.amount) || 0), {
        setMenuPrice: t,
        mileageDiscount: o,
        vipPart: r
      }
    },
    _validateMileageDeductionToggle: function(e) {
      if (!e) return !0;
      var i = this.selectComponent("#mileageDeduct");
      if (!i) return !0;
      var t = parseFloat(i.data.amount || 0),
        o = this._stackPartsForMileageLine(),
        a = o.setMenuPrice + o.voucherDiscount + t + o.vipPart;
      return !this._isDiscountOverTicket(a)
    },
    _validateVipToggle: function(e) {
      if (!e) return !0;
      var i = this.data.setMenuReduce || {},
        t = Number(i.price) || 0,
        o = Number(this.data.voucherDiscount) || 0,
        a = Number(this.data.mileageDiscount) || 0,
        r = this.data.vipMileage || {},
        n = t + o + a + (Number(r.amount) || 0);
      return !this._isDiscountOverTicket(n)
    },
    onDeductionToggleRequest: function(e) {
      var o = (e && e.detail || {}).becomingChecked;
      if (this._validateMileageDeductionToggle(o)) {
        var a = this.selectComponent("#mileageDeduct");
        a && "function" == typeof a.applyDeductionToggleAfterValidation && a.applyDeductionToggleAfterValidation(o)
      } else i.tUtil.showToast(t.ORDER_BOOK_DISCOUNT_TOAST.EXCEED_TICKET)
    },
    onVipToggleRequest: function(e) {
      var o = (e && e.detail || {}).becomingChecked;
      if (this._validateVipToggle(o)) {
        var a = this.selectComponent("#vipMileSubsidy");
        a && "function" == typeof a.applyVipToggleAfterValidation && a.applyVipToggleAfterValidation(o)
      } else i.tUtil.showToast(t.ORDER_BOOK_DISCOUNT_TOAST.EXCEED_TICKET)
    },
    onVoucherSelectRequest: function(e) {
      var o = (e && e.detail || {}).index;
      if (null != o) {
        var a = this.selectComponent("#voucher");
        if (a) {
          var r = (a.data.voucherList || [])[o];
          if (r) {
            var n = parseFloat(r.price || 0),
              u = this._stackPartsForVoucherLine(),
              s = u.setMenuPrice + u.mileageDiscount + u.vipPart;
            return this._isDiscountOverTicket(n + s) ? void i.tUtil.showToast(t.ORDER_BOOK_DISCOUNT_TOAST.EXCEED_TICKET) : void("function" == typeof a.applyVoucherItemAfterValidation && a.applyVoucherItemAfterValidation(o))
          }
        }
      }
    },
    resetDiscountPanel: function() {
      var i = {
        voucherList: [],
        currentVoucherCode: t.VOUCHER_CODE.NO_USE
      };
      this.setData({
        showVoucherTopBorder: !1,
        setMenuReduce: e({}, o),
        voucherDiscount: 0,
        mileageDiscount: 0,
        vipMileage: null,
        mileageDeductRowVisible: !1,
        vipMileSubsidyRowVisible: !1
      }), this._syncToOrderBookPop({
        voucherDiscount: 0,
        mileageDiscount: 0,
        vipMileage: null,
        voucherPopData: i,
        setMenuReduce: e({}, o)
      })
    },
    _syncToOrderBookPop: function(e) {
      "function" == typeof this.$lake && this.$lake(t.ORDER_BOOK_POP_LAKE.DISCOUNT_SYNC, e)
    },
    onSetMenuReduceVisibility: function(e) {
      var i = e && e.detail || {},
        t = i.visible,
        o = i.price,
        a = void 0 === o ? 0 : o,
        r = i.name,
        n = !!t,
        u = {
          show: n,
          name: void 0 === r ? "" : r,
          price: Number(a) || 0
        },
        s = n || this.data.mileageDeductRowVisible || this.data.vipMileSubsidyRowVisible;
      this.setData({
        setMenuReduce: u,
        showVoucherTopBorder: s
      }), this._syncToOrderBookPop({
        setMenuReduce: u
      })
    },
    onVipMileageChange: function(e) {
      var i = (e && e.detail || {}).vipMileage || null,
        t = !!i,
        o = this.data.setMenuReduce,
        a = !(!o || !o.show) || this.data.mileageDeductRowVisible || t;
      this.setData({
        vipMileage: i,
        vipMileSubsidyRowVisible: t,
        showVoucherTopBorder: a
      }), this._syncToOrderBookPop({
        vipMileage: i
      })
    },
    onShowVipMileRule: function() {
      "function" == typeof this.$lake && this.$lake(t.ORDER_BOOK_POP_LAKE.SHOW_VIP_MILE_RULE)
    },
    onMileagePriceChange: function(e) {
      var i = (e && e.detail || {}).amount,
        t = void 0 === i ? 0 : i;
      this.setData({
        mileageDiscount: t
      }), this._syncToOrderBookPop({
        mileageDiscount: t
      })
    },
    onMileageDeductVisibility: function(e) {
      var i = !!(e && e.detail && e.detail.visible),
        t = this.data.setMenuReduce,
        o = !(!t || !t.show) || i || this.data.vipMileSubsidyRowVisible;
      this.setData({
        mileageDeductRowVisible: i,
        showVoucherTopBorder: o
      })
    },
    onVoucherChangeInner: function(e) {
      var i = (e && e.detail || {}).cost,
        t = void 0 === i ? 0 : i;
      this.setData({
        voucherDiscount: t
      }), this._syncToOrderBookPop({
        voucherDiscount: t
      })
    },
    onVoucherDataChangeInner: function(e) {
      var i = e && e.detail || {},
        o = i.voucherList,
        a = void 0 === o ? [] : o,
        r = i.currentVoucherCode,
        n = {
          voucherList: a,
          currentVoucherCode: void 0 === r ? t.VOUCHER_CODE.NO_USE : r
        };
      this._syncToOrderBookPop({
        voucherPopData: n
      })
    }
  }
});