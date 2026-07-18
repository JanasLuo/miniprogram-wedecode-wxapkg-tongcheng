require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../common/js/trackEvent"),
  t = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    shelfETicketSeat: {
      type: Object,
      value: {},
      observer: function(e) {
        var t = 0;
        e && e.shelfInfo && e.shelfInfo.map((function(e) {
          ["HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"].includes(e.shelfCode) && e.num && (t += e.num)
        }));
        var a = t < this.data.total,
          n = t > 0;
        e && (e.seating || {}).berthSelectable, this.setData({
          choosedNum: t,
          canAdd: a,
          canSub: n,
          showMZTips: n,
          freeXp: !1
        })
      }
    },
    passengers: {
      type: Array,
      value: [],
      observer: function() {
        this.reset()
      }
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
    choosedNum: 0,
    canAdd: !0,
    canSub: !1,
    showMZTips: !1,
    mzTipsArr: [],
    freeXp: !1,
    acceptOtherSeat: !1,
    isFree: !1
  },
  attached: function() {
    var t = this.data.shelfETicketSeat && this.data.shelfETicketSeat.shelfInfo || [],
      a = (this.data.shelfETicketSeat.seating, t && t[0] && t[0].configTextList || {}) || {},
      n = a.recommendPoint,
      s = a.subTitle,
      r = s && s.split("<br/>") || [],
      c = 0;
    t.map((function(e) {
      e.num && (c += e.num)
    }));
    var i = c < this.data.total,
      o = c > 0;
    this.setData({
      recommendPoint: n,
      mzTipsArr: r,
      choosedNum: c,
      canAdd: i,
      canSub: o
    }), 2 == t.length ? t.map((function(t) {
      (0, e.setTrackPoint)("hxtianxiepage-ruanwoxuanpu-show", "软卧选铺曝光", t)
    })) : t.map((function(t) {
      (0, e.setTrackPoint)("hxtianxiepage-yingwoxuanpu-show", "硬卧选铺曝光", t)
    }))
  },
  methods: {
    reset: function() {
      var e = this.data.shelfETicketSeat || {}(e.shelfInfo || []).forEach((function(e) {
        e.num = 0
      }));
      this.setData({
        canSub: !0,
        choosedNum: 0,
        shelfETicketSeat: e
      }), this.triggerEvent("change", {
        shelfETicketSeat: e
      })
    },
    handleSameBox: function() {
      if (this.data.total >= 3) {
        var e = (this.data.shelfETicketSeat.shelfInfo || []).filter((function(e) {
            return ["HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"].includes(e.shelfCode)
          })),
          a = [0, 0, 0];
        e.forEach((function(e, t) {
          e.num && (a[t] = e.num)
        }));
        var n = a.every((function(e) {
          return e > 2
        }));
        return t.showToast("同包厢最多2个上/中/下铺"), this.setData({
          canAdd: !n,
          canSub: !0
        }), !1
      }
      return !0
    },
    add: function(t) {
      var a = this;
      if (this.setData({
          showMZTips: !0
        }), !(this.data.choosedNum >= this.data.total)) {
        var n = this.data.shelfETicketSeat || {},
          s = 0;
        n.shelfInfo && n.shelfInfo.map((function(e) {
          ["HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"].includes(e.shelfCode) && e.num && e.num, "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode && e.num && (s += e.num)
        }));
        var r = (n.shelfInfo[t.currentTarget.id] || {}).num || 0;
        (n.shelfInfo[t.currentTarget.id] || {})._type = "choosePu", s > 0 && r >= 2 && !this.handleSameBox() || (n.shelfInfo[t.currentTarget.id].num = (n.shelfInfo[t.currentTarget.id].num || 0) + 1, this.setAcceptOtherSeat(n, this.data.acceptOtherSeat || this.data.bothAcceptOtherSeat), this.setData({
          choosedNum: this.data.choosedNum + 1,
          shelfETicketSeat: n,
          canSub: !(this.data.choosedNum >= this.data.total)
        }), this.triggerEvent("pushShelfEvent", {
          shelfInfo: [n.shelfInfo[t.currentTarget.id]],
          type: "click"
        }), this.triggerEvent("change", {
          shelfETicketSeat: n
        }), this.confirmPop(n.shelfInfo[t.currentTarget.id], (function() {
          a.setAcceptOtherSeat(n, a.data.acceptOtherSeat || a.data.bothAcceptOtherSeat), a.setData({
            choosedNum: a.data.choosedNum + 1,
            shelfETicketSeat: n,
            canSub: !0
          }), a.data.choosedNum >= a.data.total && a.setData({
            canAdd: !1
          }), a.triggerEvent("change", {
            shelfETicketSeat: n
          }), 2 == n.shelfInfo.length ? (0, e.setTrackPoint)("hxtianxiepage-ruanwoxuanpuplus-click", "软卧选铺选择", n.shelfInfo[t.currentTarget.id], {
            seat: "软卧",
            loc: n.shelfInfo[t.currentTarget.id].productName
          }) : (0, e.setTrackPoint)("hxtianxiepage-yingwoxuanpuplus-click", "硬卧选铺选择", n.shelfInfo[t.currentTarget.id], {
            seat: "硬卧",
            loc: n.shelfInfo[t.currentTarget.id].productName
          })
        })))
      }
    },
    sub: function(e) {
      var t = this.data.shelfETicketSeat;
      if (this.data.choosedNum > 0) {
        if (this.setData({
            canSub: !0
          }), 0 == t.shelfInfo[e.currentTarget.id].num || !t.shelfInfo[e.currentTarget.id].num) return;
        t.shelfInfo[e.currentTarget.id].num = t.shelfInfo[e.currentTarget.id].num - 1, this.triggerEvent("pushShelfEvent", {
          shelfInfo: [t.shelfInfo[e.currentTarget.id]],
          type: "cancel"
        }), this.setAcceptOtherSeat(t, this.data.acceptOtherSeat || this.data.bothAcceptOtherSeat), this.setData({
          choosedNum: this.data.choosedNum - 1,
          shelfETicketSeat: t
        })
      } else this.setData({
        canSub: !1
      });
      this.setData({
        canAdd: !0
      }), this.triggerEvent("change", {
        shelfETicketSeat: t
      })
    },
    confirmPop: function(e, t) {
      var a = this,
        n = (this.data || {}).shelfETicketSeat,
        s = n.shelfInfo.filter((function(e) {
          return e.num > 0
        })).map((function(e) {
          return e.productName
        })).join("、"),
        r = ((n.shelfInfo.find((function(e) {
          return e.num > 0
        })) || {}).extendInfo || {}).attach12306;
      this.setData({
        isFree: r
      }), this.triggerEvent("confirm", {
        shelfInfo: {
          routeIndex: n.routeIndex,
          shelfGroupName: "选铺",
          needPopConfirmInHxBook2: (e || {}).needPopConfirmInHxBook2,
          productName: (e || {}).productName,
          skuCode: (e || {}).skuCode,
          spuCode: (e || {}).spuCode,
          curNum: (e || {}).num || 0,
          orderForm: (e || {}).orderForm
        },
        isFree: r,
        productNames: s,
        cb: function(e, n) {
          (e || n) && a.setData({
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
    setAcceptOtherSeat: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments[1],
        a = (e.shelfInfo || []).filter((function(e) {
          return ["HX-WECHAT-CX-HX-DDTX-P6", "HX-WECHAT-CX-HX-DDTX-P7"].includes(e.shelfCode)
        }));
      a.map((function(e) {
        return e.num > 0 ? e.acceptOtherSeat = t : e.acceptOtherSeat = !1, e.defaultAcceptOtherSeat = !1, e
      }))
    },
    handleAcceptOtherSeat: function(e) {
      var t = this,
        a = this.data,
        n = a.shelfETicketSeat,
        s = a.showMZTips,
        r = a.showMZ,
        c = (e || {}).detail,
        i = c.accept,
        o = c.cb;
      r && s || (i = !1);
      var h = n.shelfInfo.filter((function(e) {
        return e.num > 0
      })).map((function(e) {
        return e.productName
      })).join("、");
      this.triggerEvent("confirm", {
        productNames: h,
        isHidePop: !0,
        userChangeVal: !!i,
        cb: function() {
          o && o(), t.setAcceptOtherSeat(n, !!i), t.setData({
            acceptOtherSeat: !!i,
            shelfETicketSeat: n
          }), r && s && t.triggerEvent("change", {
            shelfETicketSeat: n
          })
        }
      })
    }
  }
});