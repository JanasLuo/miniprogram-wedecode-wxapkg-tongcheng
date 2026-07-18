var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  t = require("../../../common/js/trackEvent");
require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    shelfETicketSeat: {
      type: Object,
      value: {}
    },
    total: {
      type: Number,
      value: 0
    },
    showMZ: {
      type: Boolean,
      value: !1
    },
    shelfETicketSeatShowLength: {
      type: Number,
      value: 0
    },
    bothAcceptOtherSeat: Boolean,
    cacheAcceptOtherSeat: {
      type: Object,
      value: {
        1: !1,
        2: !1
      },
      observer: function(e, t) {
        e[this.data.shelfETicketSeat.routeIndex] ? this.setData({
          acceptOtherSeat: !0
        }) : e[1] || e[2] || !t[1] && !t[2] || this.setData({
          acceptOtherSeat: !1
        })
      }
    },
    hideRoute: {
      type: Boolean,
      value: !1
    },
    choosedSeatShelf: {
      type: Array,
      value: []
    },
    id: {
      type: Number,
      value: 0
    }
  },
  data: {
    showMZTips: !1,
    mzTipsArr: ["无指定座位将转购其他座席(退选座费),退改手续费需自行承担"],
    chooseNum: 0,
    acceptOtherSeat: !1
  },
  attached: function() {
    var a = (this.data || {}).shelfETicketSeat,
      r = (a || {}).shelfInfo,
      n = r && r[0] && r[0].configTextList || {} || {},
      c = n.recommendPoint,
      o = (n.subTitle, r.filter((function(e) {
        return e.num > 0 && "HX-WECHAT-CX-HX-DDTX-P20" !== e.shelfCode
      })).length);
    this.setData({
      recommendPoint: c,
      chooseNum: o,
      showMZTips: o > 0
    }), r.map((function(r) {
      (0, t.setTrackPoint)("hxtianxiepage-yingzuoxuanzuo-show", "硬座选座曝光", e({}, r, {
        isTreeTrain: a._isSwitchSeatService
      }))
    }))
  },
  methods: {
    select: function(e) {
      var a = this;
      this.setData({
        showMZTips: !0
      });
      var r = this.data || {},
        n = r.shelfETicketSeat,
        c = r.bothAcceptOtherSeat;
      n.shelfInfo[e.currentTarget.id].num > 0 ? n.shelfInfo[e.currentTarget.id].num = 0 : (n.shelfInfo.filter((function(e) {
        return "HX-WECHAT-CX-HX-DDTX-P20" !== e.shelfCode
      })).map((function(e) {
        e.num = 0, e._type = "chooseHardSeat"
      })), n.shelfInfo[e.currentTarget.id].num = 1, n.shelfInfo[e.currentTarget.id]._type = "chooseHardSeat", (0, t.setTrackPoint)("hxtianxiepage-yingzuoxuanzuoplus-click", "硬座选座选择", n.shelfInfo[e.currentTarget.id], {
        seat: "硬座",
        loc: n.shelfInfo[e.currentTarget.id].productName,
        isTreeTrain: n._isSwitchSeatService
      }));
      var o = n.shelfInfo.filter((function(e) {
        return e.num > 0 && "HX-WECHAT-CX-HX-DDTX-P20" !== e.shelfCode
      })).length;
      this.triggerEvent("pushShelfEvent", {
        shelfInfo: [n.shelfInfo[e.currentTarget.id]],
        type: o > 0 ? "click" : "cancel"
      }), this.setData({
        shelfETicketSeat: n,
        chooseNum: o
      }), this.triggerEvent("change", {
        shelfETicketSeat: n
      }), this.confirmPop(n.shelfInfo[e.currentTarget.id], (function() {
        a.setAcceptOtherSeat(n, a.data.acceptOtherSeat || c), a.setData({
          shelfETicketSeat: n,
          chooseNum: o
        }), a.triggerEvent("change", {
          shelfETicketSeat: n
        })
      }))
    },
    confirmPop: function(e, t) {
      var a = this,
        r = (this.data || {}).shelfETicketSeat,
        n = r.shelfInfo.filter((function(e) {
          return e.num > 0
        })).map((function(e) {
          return e.productName
        })).join("、");
      this.triggerEvent("confirm", {
        shelfInfo: {
          routeIndex: r.routeIndex,
          shelfGroupName: "选座",
          needPopConfirmInHxBook2: (e || {}).needPopConfirmInHxBook2,
          productName: (e || {}).productName,
          skuCode: (e || {}).skuCode,
          spuCode: (e || {}).spuCode,
          curNum: (e || {}).num || 0,
          orderForm: (e || {}).orderForm
        },
        productNames: n,
        cb: function(e, r) {
          (e || r) && a.setData({
            acceptOtherSeat: !0
          }), t && t()
        },
        reject: function() {
          a.setData({
            acceptOtherSeat: !1
          }), t && t()
        }
      })
    },
    setAcceptOtherSeat: function(e, t) {
      e.shelfInfo.map((function(e) {
        return e.num > 0 ? e.acceptOtherSeat = t : e.acceptOtherSeat = !1, e.defaultAcceptOtherSeat = !1, e
      }))
    },
    handleAcceptOtherSeat: function(e) {
      var t = this,
        a = this.data,
        r = a.shelfETicketSeat,
        n = a.showMZTips,
        c = a.showMZ,
        o = (e || {}).detail,
        i = o.accept,
        s = o.cb;
      c && n || (i = !1);
      var h = r.shelfInfo.filter((function(e) {
        return e.num > 0
      })).map((function(e) {
        return e.productName
      })).join("、");
      this.triggerEvent("confirm", {
        productNames: h,
        isHidePop: !0,
        userChangeVal: !!i,
        cb: function() {
          s && s(), t.setAcceptOtherSeat(r, !!i), t.setData({
            acceptOtherSeat: !!i,
            shelfETicketSeat: r
          }), c && n && t.triggerEvent("change", {
            shelfETicketSeat: r
          })
        }
      })
    }
  }
});