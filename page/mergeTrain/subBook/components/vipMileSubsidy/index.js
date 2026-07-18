var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/typeof");
var r, i = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  n = require("../../utils/index"),
  o = require("../../../../mergeTraincommon/new/script/api.js"),
  a = require("../../../../mergeTraincommon/new/script/reqService.js"),
  u = (r = a) && r.__esModule ? r : {
    default: r
  },
  s = require("../../utils/enums.js"),
  c = require("../../../../mergeTraincommon/new/script/enum"),
  l = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js")),
  p = getApp();
(0, n.createComponent)({
  data: {
    visible: !1,
    vipMileage: {},
    ruleTagText: s.VipMileSubsidyPop.TAG_LIMITED_OFFER
  },
  methods: {
    reset: function() {
      this._vipMilePromoCode = "", this._vipMilePromoSource = "", this.setData({
        visible: !1,
        vipMileage: {}
      }), this._emitVipChange(null)
    },
    init: function(e) {
      var t = e || {};
      this._trainInfo = t.trainInfo && "object" === i(t.trainInfo) ? t.trainInfo : {}, this._seatInfo = t.seatInfo && "object" === i(t.seatInfo) ? t.seatInfo : {}, this._channelInfo = t.channelInfo && "object" === i(t.channelInfo) ? t.channelInfo : {};
      var r = t.vipMilePromoCode || "",
        n = t.vipMilePromoSource || "";
      this._vipMilePromoCode = r, this._vipMilePromoSource = n, this.refresh()
    },
    refresh: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function i(n, o) {
              try {
                var a = t[n](o),
                  u = a.value
              } catch (e) {
                return void r(e)
              }
              return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
                i("next", e)
              }), (function(e) {
                i("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var i, n, a, l, m, f, g, h, v, d, b, _, y, M, C, S, P, k;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = (t._vipMilePromoCode || "").trim(), n = t._trainInfo || {}, a = t._seatInfo || {}, l = n && n.depStationCode, m = n && n.arrStationCode, f = Number(a && a.price) || 0, i && l && m && f > 0) {
                e.next = 9;
                break
              }
              return t.reset(), e.abrupt("return");
            case 9:
              return g = [{
                code: i,
                type: c.SubsidyPromotionType.VipMileageSubsidy
              }], h = null, e.prev = 11, e.next = 14, u.default.apiPost(o.apiList.queryPromotionList, {
                targetPromotionInfos: g,
                tools: [c.PromotionQueryTool.Tag],
                train: {
                  arrStationCode: m,
                  depStationCode: l
                },
                scene: c.PromotionQueryScene.TrainBooking
              });
            case 14:
              h = e.sent, e.next = 20;
              break;
            case 17:
              return e.prev = 17, e.t0 = e.catch(11), e.abrupt("return");
            case 20:
              if (h && h.promotions && h.promotions.length) {
                e.next = 23;
                break
              }
              return t.reset(), e.abrupt("return");
            case 23:
              if (v = h.promotions.find((function(e) {
                  return e.subsidyPromotionType == c.SubsidyPromotionType.VipMileageSubsidy
                }))) {
                e.next = 27;
                break
              }
              return t.reset(), e.abrupt("return");
            case 27:
              if (d = v.mileageBqInfo || {}, b = t._getChannelAmount(), _ = b && Number(b.prevProductPrice || 0) <= 0, y = p.globalData.train || {}, M = y.marketingConfig, C = null != v.remark ? String(v.remark) : "", S = {
                  amount: Number(d.valuePrice || 0),
                  mileage: d.exchangedMileageAmount,
                  name: d.labelName,
                  code: v.code,
                  source: t._vipMilePromoSource || "",
                  rule: C.replace(/\n/g, "<br>"),
                  checked: !1
                }, M && (P = _ ? s.VipMileMarketingConfigKey.NO_SALE_DEFAULT_CHECKED : s.VipMileMarketingConfigKey.SALE_DEFAULT_CHECKED, S.checked = !!M[P]), t._applyDefaultCap(S, f, b), k = t._computeVisible(S, f)) {
                e.next = 39;
                break
              }
              return t.reset(), e.abrupt("return");
            case 39:
              t.setData({
                visible: k,
                vipMileage: S
              }), t._emitVipChange(S);
            case 41:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [11, 17]
        ])
      })))()
    },
    setCreateOrder: function(e) {
      var t = this.data.vipMileage,
        r = (this._vipMilePromoCode || "").trim(),
        i = (this._vipMilePromoSource || "").trim(),
        n = t && t.code ? t.code : r;
      if (t && t.checked && n) {
        Array.isArray(e.giftMileageInfos) || (e.giftMileageInfos = []);
        var o = t.source && String(t.source).trim() ? t.source : i;
        e.giftMileageInfos.push({
          mileageSource: o || "",
          amount: -Number(t.amount) || 0,
          code: n,
          name: t.name || ""
        })
      }
    },
    onShowRule: function(e) {
      e && e.stopPropagation && e.stopPropagation(), this.data.vipMileage.rule && this.triggerEvent("showVipMileRule", {})
    },
    onToggle: function() {
      var e = this.data.vipMileage;
      if (e && e.code) {
        var t = !e.checked;
        this.triggerEvent("vipToggleRequest", {
          becomingChecked: t
        })
      }
    },
    applyVipToggleAfterValidation: function(e) {
      var t = this.data.vipMileage;
      if (t && t.code) {
        var r = Object.assign({}, t, {
          checked: e
        });
        this.setData({
          vipMileage: r
        }), this._emitVipChange(r), l.pushEvent("B15ydtk-huodonglicheng-click")
      }
    },
    _getChannelAmount: function() {
      var e = this._channelInfo || {};
      if (!e || !Object.keys(e).length) return {};
      var t = Number(e.salePrice) || 0,
        r = 0;
      if ("function" == typeof this.$lake) {
        var i = (this.$lake(s.ORDER_BOOK_DISCOUNT_LAKE.GET_STACK) || {}).setMenuReduce || {};
        r = Number(i.price) || 0
      }
      return {
        prevProductPrice: t,
        reductionAmount: r
      }
    },
    _applyDefaultCap: function(e, t, r) {
      var i = 0;
      r && r.reductionAmount && (i = Number(r.reductionAmount));
      var n = 0,
        o = 0;
      if ("function" == typeof this.$lake) {
        var a = this.$lake(s.ORDER_BOOK_DISCOUNT_LAKE.GET_STACK) || {};
        n = Number(a.voucherDiscount) || 0, o = Number(a.mileageDiscount) || 0
      }
      i = i + n + o, e.amount >= t - i && e.checked && (e.checked = !1)
    },
    _computeVisible: function(e, t) {
      var r = Number(e.amount) || 0;
      return r > 0 && t > r
    },
    _emitVipChange: function(e) {
      this.triggerEvent("vipMileageChange", {
        vipMileage: e
      })
    }
  }
});