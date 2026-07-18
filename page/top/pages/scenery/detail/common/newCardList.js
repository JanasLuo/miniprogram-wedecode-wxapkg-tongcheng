var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var a = e(require("../../../../utils/api")),
  n = require("../../../../track/eventTrack"),
  i = e(require("../../../../utils/config"));
require("../../../../utils/page");
module.exports = {
  getDetailPageRedpackageInfo: function() {
    var t = this,
      e = {
        clientType: 1,
        resourceId: this.data.sceneryId,
        source: 1,
        userKey: this.data.unionId,
        platId: 501
      };
    a.default.getDetailPageRedpackageInfo({
      params: e
    }, (function(e) {
      if (e) {
        var a = t.data.cardInfoList,
          n = void 0 === a ? null : a;
        (n = e.Body && e.Body && e.Body.redList && e.Body.redList.length ? e.Body.redList : []).forEach((function(t) {
          t.discount && 1 == t.couponType && (t.discount = t.discount.toString().slice(0, -1) + "." + t.discount.toString().slice(-1))
        }));
        var i = new Array(n.length).fill(!1);
        t.setData({
          cardExpandStateList: i,
          cardInfoList: n,
          couponBtnText: e.Body && e.Body.outerDesc ? e.Body.outerDesc : "立即领"
        })
      }
    }))
  },
  getDetailRightInfoHotelCross: function() {
    var e = this;
    return function(t) {
      return function() {
        var e = t.apply(this, arguments);
        return new Promise((function(t, a) {
          return function n(i, o) {
            try {
              var r = e[i](o),
                s = r.value
            } catch (t) {
              return void a(t)
            }
            return r.done ? void t(s) : Promise.resolve(s).then((function(t) {
              n("next", t)
            }), (function(t) {
              n("throw", t)
            }))
          }("next")
        }))
      }
    }(t().mark((function n() {
      var o, r, s, d, c, u, l;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (o = e.data, r = o.sceneryId, s = o.unionId, d = o.openId, c = o.newSceneryInfo, !o.fromAgent) {
              t.next = 3;
              break
            }
            return t.abrupt("return");
          case 3:
            return u = {
              sceneryId: r,
              unionId: s,
              openId: d,
              platId: i.default.platId,
              needOtherInfo: 1,
              userSelectCityId: c && c.cityId || ""
            }, t.next = 6, a.default.getDetailRightInfoHotelCross({
              params: u
            });
          case 6:
            (l = t.sent) && l.StateCode && 200 == l.StateCode && l.Body && (l.Body.rights && l.Body.rights.length > 2 || l.Body.couponList && l.Body.couponList.length) && e.setData({
              hotelCouponRightsInfo: l.Body
            });
          case 8:
          case "end":
            return t.stop()
        }
      }), n, e)
    })))()
  },
  checkCouponDetail: function(t) {
    var e = this,
      a = t.detail,
      n = a.item,
      i = a.index,
      o = this.data.cardExpandStateList;
    if (n && i >= 0 && i < o.length) {
      var r = "cardExpandStateList[" + i + "]",
        s = !o[i];
      this.setData(function(t, e, a) {
        return e in t ? Object.defineProperty(t, e, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = a, t
      }({}, r, s), (function() {
        console.log("Updated cardExpandStateList:", e.data.cardExpandStateList)
      }))
    }
  },
  receiveBatch: function(t) {
    var e = this,
      n = t.detail.batchNo;
    if (n) {
      var i = {
        clientType: 1,
        batchNo: n,
        source: 1,
        userKey: this.data.unionId,
        OpenId: this.data.openId,
        IsPackage: 0
      };
      a.default.receiveBatch({
        params: i
      }, (function(t) {
        if (t && t.StateCode && 200 == t.StateCode) {
          wx.showToast({
            title: "领取成功",
            icon: "none",
            image: "",
            duration: 1500,
            mask: !1
          }), e.initDetailPriceList(e.data.beginDay, e.data.endDay), e.getDetailPageRedpackageInfo();
          var a = e.data.selectBatch;
          a && (a.isGet = 1, e.setData({
            selectBatch: a
          }))
        } else wx.showToast({
          title: t.ResultMsg || "领取失败",
          icon: "none",
          image: "",
          duration: 1500,
          mask: !1
        })
      }))
    }
  },
  showCardListPopFn: function() {
    var t = this.data,
      e = t.detailRightInfo,
      a = void 0 === e ? {} : e,
      i = t.cardInfoList;
    this.setData({
      isShowCardList: !this.data.isShowCardList,
      selectBatch: null
    }), n.EventTrack.track(100050, {
      list: i,
      detailRightInfo: a
    }), this.data.isShowCardList || this.getDetailPageRedpackageInfo()
  },
  closeCardPopAndReload: function() {
    this.setData({
      isShowCardList: !this.data.isShowCardList,
      selectBatch: null
    })
  },
  backToBatchList: function() {
    this.setData({
      selectBatch: null
    })
  }
};