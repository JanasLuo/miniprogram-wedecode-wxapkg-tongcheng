require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, o) {
        try {
          var c = t[a](o),
            i = c.value
        } catch (e) {
          return void r(e)
        }
        return c.done ? void e(i) : Promise.resolve(i).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var r, n = require("../../utils/index"),
  a = require("../../../../mergeTraincommon/new/script/api.js"),
  o = require("../../../../mergeTraincommon/new/script/reqService.js"),
  c = (r = o) && r.__esModule ? r : {
    default: r
  },
  i = require("../../utils/enums.js"),
  s = require("../../../../mergeTraincommon/new/model/passenger/index.js"),
  u = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/user.js"));
(0, n.createComponent)({
  properties: {
    showDiscountTopBorder: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    "voucherList, currentVoucherCode": function() {
      this.triggerEvent("voucherDataChange", {
        voucherList: this.data.voucherList,
        currentVoucherCode: this.data.currentVoucherCode
      })
    }
  },
  data: {
    voucherList: [],
    currentVoucherCode: i.VOUCHER_CODE.NO_USE,
    checkedVoucherCode: "",
    canUse: !1,
    usableCount: 0,
    maxUsablePrice: 0,
    checkedVoucherPrice: 0
  },
  methods: {
    init: function(r) {
      var n = this,
        a = r.trainInfo,
        o = r.seatInfo,
        c = r.channelInfo,
        i = r.passengers;
      return t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a && i && i.length) {
                e.next = 3;
                break
              }
              return n.reset(), e.abrupt("return");
            case 3:
              return n._trainInfo = a, n._seatInfo = o, n._channelInfo = c, n._passengers = i, n._ticketPrice = Number(o.price) || 0, e.prev = 8, e.next = 11, n._fetchVouchers();
            case 11:
              e.next = 16;
              break;
            case 13:
              e.prev = 13, e.t0 = e.catch(8), console.error("[voucher] init error", e.t0);
            case 16:
            case "end":
              return e.stop()
          }
        }), t, n, [
          [8, 13]
        ])
      })))()
    },
    _fetchVouchers: function() {
      var r = this;
      return t(e().mark((function o() {
        var s, u, h, d, p, C, l, _, f, v, E, O, m, g, T, k, V, P, y, N, I;
        return e().wrap((function(o) {
          for (;;) switch (o.prev = o.next) {
            case 0:
              return r._voucherFetchTask && r._voucherFetchTask._abort(), s = r.data.checkedVoucherCode, u = r._buildReqParams(), r._voucherFetchTask = c.default.cancelablePromise(function() {
                var n = t(e().mark((function t(n) {
                  var o;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, c.default.apiPost(a.apiList.couponList, u);
                      case 2:
                        o = e.sent, n(o);
                      case 4:
                      case "end":
                        return e.stop()
                    }
                  }), t, r)
                })));
                return function(e) {
                  return n.apply(this, arguments)
                }
              }()), o.next = 6, r._voucherFetchTask;
            case 6:
              if (h = o.sent, d = h && h.data || {}, p = d.success, C = d.goodsInfo, l = void 0 === C ? [] : C, p && l.length) {
                o.next = 11;
                break
              }
              return r.reset(), o.abrupt("return");
            case 11:
              _ = n.tUtil.getStorage(i.DISABLED_COUPONS_KEY) || [], f = !1, v = [], E = 0, O = 0, m = 0;
            case 17:
              if (!(m < l.length)) {
                o.next = 31;
                break
              }
              if ((g = l[m]).voucherType != i.VOUCHER_TYPE_SHELF) {
                o.next = 21;
                break
              }
              return o.abrupt("continue", 28);
            case 21:
              T = _.indexOf(g.voucherCode) > -1, g.IsCanUse = 0 === (g.errInfo || []).length && !T, g.price = parseFloat(g.price), g.showEndTime = String(g.endTime || "").split(" ")[0], g.IsCanUse || (g.FaildExplain = (0, n.getVal)(g, "errInfo.0.clientErrMsg") || (g.errInfo || []).map((function(e) {
                return e.errMsg
              })).join("，")), g.IsCanUse && (f = !0, O++, g.price > E && (E = g.price)), v.push(g);
            case 28:
              m++, o.next = 17;
              break;
            case 31:
              k = i.VOUCHER_CODE.NO_USE, V = i.VOUCHER_CODE.NO_USE, P = 0, y = null, s == i.VOUCHER_CODE.NOT_CHOOSE ? (k = i.VOUCHER_CODE.NOT_CHOOSE, V = i.VOUCHER_CODE.NOT_CHOOSE) : r._isLegalVoucherCode(s) && ((N = v.find((function(e) {
                return e.voucherCode == s
              }))) && N.IsCanUse && (I = parseFloat(N.price || 0), (Number(r._ticketPrice) || 0) > I && (k = s, V = s, P = I, y = N))), r._checkedData = y, r.setData({
                voucherList: v,
                canUse: f,
                usableCount: O,
                maxUsablePrice: E,
                checkedVoucherPrice: P,
                currentVoucherCode: V,
                checkedVoucherCode: k
              }), r._notifyChange(!1);
            case 39:
            case "end":
              return o.stop()
          }
        }), o, r)
      })))()
    },
    _buildReqParams: function() {
      var e = this._trainInfo || {},
        t = this._channelInfo || {},
        r = t.extendInfo || {},
        n = this._passengers || [],
        a = this._seatInfo || {},
        o = getApp(),
        c = r.attach12306 ? i.COUPON_CHANNEL_TYPE.TRAIN_12306 : i.COUPON_CHANNEL_TYPE.BIAN_JIE,
        h = [],
        d = 0;
      return n.forEach((function(e) {
        var t = e.pType;
        t == s.PassTypes.student && e.buyType == s.PassTypes.adult && (t = s.PassTypes.adult);
        var r = i.PASSENGER_PRICE_FIELD[t] || i.PASSENGER_PRICE_FIELD[1],
          n = a[r] || 0;
        d += n, h.push({
          passengerId: "",
          firstName: "",
          lastName: "",
          fullName: e.name,
          gender: e.sex,
          creditType: s.paerUtil.getCouponCertType(e.cardType),
          creditNo: e.cardNo,
          passengerType: t,
          birthday: e.birthday,
          userPay: n
        })
      })), {
        projectNo: "TRAIN",
        phone: "",
        trainOrderInfo: {
          wxappScene: (o.globalData || {}).scene,
          trainOrderType: 1,
          ancillaryProducts: [t.skuCode],
          tripType: 0,
          recType: i.VOUCHER_REC_TYPE,
          userPayTotal: d || this._ticketPrice || 2,
          contactInfo: {
            name: "",
            phone: "",
            accountType: c,
            accountName: (u.getTrainUser() || {}).username || ""
          },
          passengerInfo: h,
          growBusiness: [],
          segmentInfo: [{
            segmentIndex: 1,
            trainType: e.type,
            seatType: a.seatClassCode || "",
            trainNo: e.trainNo,
            trainCode: e.trainCode,
            departureCode: e.depStationCode,
            arrivalCode: e.arrStationCode,
            departureTime: e.depDate + " " + e.depTime + ":00",
            arrivalTime: e.arrDate + " " + e.arrTime + ":00",
            startStationCode: e.startStationCode,
            endStationCode: e.endStationCode,
            startTime: "",
            endTime: ""
          }],
          channelType: t.channelType || "-1"
        }
      }
    },
    initPopMask: function(e) {
      this._voucherPop = e
    },
    onToggleList: function() {
      var e = this,
        t = this._voucherPop;
      t && (t.isOpen ? t.hidePopMasker() : (this._syncTempSelection(), this.triggerEvent("voucherDataChange", {
        voucherList: this.data.voucherList,
        currentVoucherCode: this.data.checkedVoucherCode
      }), t.setConfig({
        title: "同程优惠",
        bgClose: !0,
        popBgColor: "#F1F4F9",
        showCloseBtn: !0,
        buttons: [{
          txt: "确定",
          fn: function() {
            e.onConfirm()
          }
        }],
        closeFn: function() {}
      }).showPopMasker()))
    },
    _syncTempSelection: function() {
      var e = this.data,
        t = e.checkedVoucherCode,
        r = e.voucherList;
      if (this.setData({
          currentVoucherCode: t
        }), this._isLegalVoucherCode(t)) {
        var n = r.find((function(e) {
          return e.voucherCode == t
        }));
        this._checkedData = n || null
      } else this._checkedData = null
    },
    onConfirm: function() {
      var e = this.data,
        t = e.currentVoucherCode,
        r = e.voucherList,
        n = 0;
      if (this._isLegalVoucherCode(t)) {
        var a = r.find((function(e) {
          return e.voucherCode == t
        }));
        this._checkedData = a || null, n = a && a.price || 0
      } else this._checkedData = null;
      this.setData({
        checkedVoucherCode: t,
        checkedVoucherPrice: n
      }), this._notifyChange(!0);
      var o = this._voucherPop;
      o && o.hidePopMasker()
    },
    checkItem: function(e) {
      var t = e.currentTarget.dataset.index;
      this.checkItemByIndex(t)
    },
    checkItemByIndex: function(e) {
      var t = this.data.voucherList[e];
      if (t) return t.IsCanUse ? void this.triggerEvent("voucherSelectRequest", {
        index: e
      }) : void(t.FaildExplain && n.tUtil.showToast(t.FaildExplain))
    },
    applyVoucherItemAfterValidation: function(e) {
      var t = this.data.voucherList[e];
      t && (this.data.currentVoucherCode != t.voucherCode && (this.setData({
        currentVoucherCode: t.voucherCode
      }), n.tUtil.pushEvent("B15ydtk-youhuiquan-click")))
    },
    onSelectNone: function() {
      this.data.currentVoucherCode != i.VOUCHER_CODE.NOT_CHOOSE && this.setData({
        currentVoucherCode: i.VOUCHER_CODE.NOT_CHOOSE
      })
    },
    setCreateOrder: function(e) {
      var t = this.data.checkedVoucherCode,
        r = this._isLegalVoucherCode(t);
      if (this._checkedData && r) {
        var a = !!(this._channelInfo || {}).attach12306 ? 2 : 1,
          o = (0, n.getVal)(this._checkedData, "trainRuleInfo.channelType") || [];
        if (e.withoutReduce && o.length) {
          var c = o.map((function(e) {
            return parseFloat(e)
          }));
          if (c.includes(i.COUPON_CHANNEL_TYPE.BIAN_JIE) || c.includes(i.COUPON_CHANNEL_TYPE.ZENG_ZHI)) return
        }
        var s = {
          category: this._checkedData.goodsType,
          code: this._checkedData.voucherCode,
          name: this._checkedData.typeName,
          amount: -this._checkedData.price,
          growBusiness: [],
          recType: i.VOUCHER_REC_TYPE,
          accountType: a,
          spu: "COUPON"
        };
        Array.isArray(e.coupons) || (e.coupons = []), e.coupons.push(s)
      }
    },
    reset: function() {
      this._checkedData = null, this._ticketPrice = 0;
      var e = this._voucherPop;
      e && e.hidePopMasker(), this.setData({
        voucherList: [],
        currentVoucherCode: i.VOUCHER_CODE.NO_USE,
        checkedVoucherCode: i.VOUCHER_CODE.NO_USE,
        canUse: !1,
        usableCount: 0,
        maxUsablePrice: 0,
        checkedVoucherPrice: 0
      })
    },
    _isLegalVoucherCode: function(e) {
      return e != i.VOUCHER_CODE.NO_USE && e != i.VOUCHER_CODE.NOT_CHOOSE && "" !== e && 0 != e
    },
    _notifyChange: function(e) {
      var t = this._checkedData,
        r = t && t.price || 0;
      this.triggerEvent("voucherChange", {
        cost: r,
        initiative: e
      })
    }
  }
});