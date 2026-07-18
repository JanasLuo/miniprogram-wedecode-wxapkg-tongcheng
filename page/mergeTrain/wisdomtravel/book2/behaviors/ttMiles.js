var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var o in i) Object.prototype.hasOwnProperty.call(i, o) && (t[o] = i[o])
    }
    return t
  },
  e = require("../../common/js/bookOrder"),
  i = require("../../common/js/util");
require("../../common/js/api/common"), require("../../../../mergeTraincommon/script/tUtil");
module.exports = Behavior({
  data: {
    priceNormalizeConf: {},
    isPriceNormalization: !1,
    guideDiscoutPlan: {},
    defaultCheckTrainVoucher: null,
    defaultCheckMiles: null
  },
  methods: {
    getTTMilesTrackParams: function() {
      var e = this.data,
        i = e.allAddValue,
        o = e.refId,
        a = e.planCode,
        n = e.planInfo,
        s = e.transferType,
        r = e.useTTMiles,
        u = e.trainCoupon,
        c = e.coupon,
        l = {
          channelType: (i || []).some((function(t) {
            return t.extendInfo && !t.extendInfo.attach12306
          })) ? "电子客票" : "12306电子票",
          trafficType: (n || {}).trafficType,
          tdName: (n || {}).tdName,
          refId: o,
          planCode: a,
          fromCity: (n || {}).fromCity,
          toCity: (n || {}).toCity
        };
      if ("TTT" == s || "TT" == s) {
        var d = this.selectComponent("#submitOrder");
        d && (l = t({
          UsableAmount: (r || {}).discount || 0,
          Price: {
            Total: d.data.totalPrice,
            coupondiscount: (u || c || {}).price || 0,
            milediscount: (r || {}).discount || 0
          }
        }, l))
      }
      this.setData({
        ttMilesTrackParams: l
      })
    },
    onHandleAddTTMiles: function(o) {
      var a = this,
        n = o.detail;
      if (n) {
        var s = this.data.priceData || [],
          r = this.data.trainCoupon || this.data.coupon,
          u = t({}, n),
          c = this.data.bookType,
          l = this.data.routeIndex,
          d = this.data.loginProSelectedData,
          h = this.data.splitToMerge,
          p = this.data.isTTAndAllSameTrain,
          f = (0, e.computeDiscountsRouteIndex)({
            priceData: s,
            coupon: r,
            mileDiscount: u,
            bookType: c,
            routeIndex: l,
            loginPromition: d,
            splitToMerge: h,
            isTTAndAllSameTrain: p
          });
        f ? this._discountsList = f : (f = this._discountsList).ttMilesUseIndex = -1;
        var T = f.ttMilesUseIndex,
          m = f.couponUseIndex,
          g = f.loginPromitionIndex;
        if (-1 === T && u && u.discount) {
          var C = this.selectComponent("#hxMiles");
          return C && C.onCancel(), void(0, i.toast)("当前已选优惠总金额超过票价，无法选择优惠")
        }
        m > 0 && (this.data.trainCoupon ? this.setData({
          "trainCoupon.segmentIndex": m
        }) : this.data.coupon && this.setData({
          "coupon.segmentIndex": m
        })), g > 0 && this.setData({
          "loginProSelectedData.routeIndex": g
        }), this.setData({
          useTTMiles: t({}, u, {
            routeIndex: T
          })
        }, (function() {
          a.setPriceDetail()
        }))
      }
    },
    onHandleRemoveTTMiles: function() {
      var t = this;
      this.setData({
        useTTMiles: null
      }, (function() {
        t.setPriceDetail()
      }))
    },
    getIdentificationCode: function(t, e, i, o) {
      var a = this.data.allAddValue || [];
      if (!a.length) return "prebook" == i && o ? o : t && !e ? "0y12306fkyd" : t && e ? "separatelycombined" : null;
      var n = a.filter((function(t) {
        return t && t.extendInfo && t.extendInfo.huiXingMutexCode
      }));
      return n.length ? n[n.length - 1].extendInfo.huiXingMutexCode : t && !e ? "0y12306fkyd" : t && e ? "separatelycombined" : null
    },
    getPriceNormalizeConf: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
        o = arguments[3],
        a = this.data.isTTAndAllSameTrain,
        n = 2 === i.length && i.every((function(t) {
          return "T" === t.routeType
        }));
      if (!n || a) return {
        pageSwitch: !1,
        channelSwitch: !1,
        contentSwitch: !1
      };
      var s = getApp().globalData.hx_commonConfig_cache_ttNormalizePriceSwitch;
      if (!s) return {};
      var r = this.data.allAddValue || [],
        u = s.channel_switch || {},
        c = s.page_switch || {};
      "book2_5" === t && "1" === o && (e = "12306split");
      var l = "12306youxiang" === e && r.length && r.every((function(t) {
          return "9049006004" !== t.skuCode
        })) ? "12306youxiangWithShelf" : e,
        d = {
          pageSwitch: !!c[t],
          channelSwitch: !!u[l],
          contentSwitch: "-1" != s.content_switch,
          type: s.content_switch
        };
      this.setData({
        priceNormalizeConf: d
      })
    },
    getPriceNormalization: function() {
      var t = this.data,
        e = t.b2jiageAB,
        i = t.priceNormalizeConf,
        o = void 0 === i ? {} : i,
        a = t.transferType,
        n = void 0 === a ? "" : a,
        s = t.planInfo,
        r = void 0 === s ? {} : s,
        u = r.trafficInfos,
        c = void 0 === u ? [] : u,
        l = 2 === c.length && c.every((function(t) {
          return "T" === t.routeType
        })),
        d = ("A" === e || "C" === e) && "TT" === n && l && o.contentSwitch && o.pageSwitch && o.channelSwitch;
      r.isT_TG && (d = !1), this.setData({
        isPriceNormalization: d
      })
    },
    computeGuideDiscounts: function(t) {
      if (this.data.isPriceNormalization && "book2_5" === t && !this.data.supportBook2UserRights) {
        var i = this.selectComponent("#trainCoupon"),
          o = this.selectComponent("#hxMiles"),
          a = this.data.bookType,
          n = this.data.routeIndex,
          s = this.data.priceData,
          r = "book2_5" === t ? this.data.coupon : this.data.trainCoupon,
          u = this.data.useTTMiles,
          c = i && i.data.voucherList || [],
          l = o && o.data.multiMilesData || [],
          d = this.data.splitToMergeAB,
          h = o ? l.map((function(t) {
            return {
              miles: t,
              discount: o.getDiscount(t, o.data.proportion)
            }
          })).filter((function(t) {
            return !!t.discount
          })) : [],
          p = (0, e.computeGuideUserRights)(s, r, u, c, h, a, n, d);
        this._guideToDiscouting = !1, this.setData({
          guideDiscoutPlan: p,
          defaultCheckTrainVoucher: null,
          defaultCheckMiles: null
        })
      }
    },
    guideToDiscout: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (this.data.isPriceNormalization) {
        var e = this.data.guideDiscoutPlan || {};
        if (e.balanceOfDiscounts) {
          var i = t.detail || {},
            o = i.page,
            a = "book2_5" === o ? this.data.coupon : this.data.trainCoupon,
            n = e.trainCoupon || {},
            s = e.milesData || {},
            r = e.planRes;
          if (n && n.price || s && s.discount) {
            if (r && r.couponUseIndex > 0 && n.price && (!a || n.price > a.price)) {
              var u = n;
              return this._guideToDiscouting = !0, void this.setData({
                isShowTrainCoupon: !0,
                isShowVoucher: !0,
                defaultCheckTrainVoucher: u,
                defaultCheckMiles: null
              })
            }
            if (r && r.ttMilesUseIndex > 0) {
              var c = this.selectComponent("#hxMiles");
              if (!c) return;
              this._guideToDiscouting = !0, this.setData({
                defaultCheckTrainVoucher: null,
                defaultCheckMiles: s
              }), c.showMultiMilesPop()
            }
          }
        }
      }
    },
    guideToDiscoutAfterCoupon: function() {
      this.data.isPriceNormalization && this._guideToDiscouting && (this.setData({
        useTTMiles: null
      }), this._guideToDiscouting = !1)
    }
  }
});