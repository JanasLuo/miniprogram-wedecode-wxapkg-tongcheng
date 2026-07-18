function e(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}
var t = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    shelfETicketSeat: {
      type: Array,
      value: [],
      observer: function(e) {
        var a = this,
          n = this.data || {},
          r = n.routeIndex,
          i = n.isCombineBook,
          o = n.isSeparateChannel,
          h = n.isTTAndAllSameTrain,
          s = n.bookType,
          f = (n.trafficType, n.transferType),
          c = n.multiFlag,
          l = o && !i ? e.slice(r - 1, r) : e,
          u = c && !h || "TTT" == f;
        h && (l = "12306split" === s ? e.slice(r - 1, r + 1) : e);
        var p = l.filter((function(e) {
          return 1 == e.type || e.shelfInfo && e.shelfInfo.length > 0
        })).length > 0;
        p && t.pushEvent("hxwx-new-txy-zxxz-show", {
          trafficType: this.data.trafficType
        });
        var S = 0,
          d = !1,
          m = !1,
          C = !1;
        if (l.length) {
          m = u ? l.every((function(e) {
            return 1 == e.type && e.onlineSeatShow || 3 == e.type && (e.seating || {}).berthSelectable || 1 !== e.type && (!e.shelfInfo || !e.shelfInfo.length)
          })) : l.every((function(e) {
            return 1 == e.type && e.onlineSeatShow || 3 == e.type && (e.seating || {}).berthSelectable
          })), C = l.some((function(e) {
            return 1 == e.type && e.onlineSeatShow || 3 == e.type && (e.seating || {}).berthSelectable
          }));
          var T = l.filter((function(e) {
              return e.shelfInfo && e.shelfInfo.filter((function(e) {
                return "HX-WECHAT-CX-HX-DDTX-P8" !== e.shelfCode && e.num > 0
              })).length
            })),
            g = T.length > 0 && T.every((function(e) {
              return e.shelfInfo.every((function(e) {
                return e.defaultAcceptOtherSeat
              }))
            }));
          d = m || g, S = T.length
        }
        l.forEach((function(e) {
          e._isHadFreeChoose = h && a.isHadFreeChoose(e), e._hadCustomizedCarriage = !1
        }));
        var v = l.findIndex((function(e) {
            return e._isHadFreeChoose
          })),
          y = l.some((function(e) {
            return e._hadCustomizedCarriage
          }));
        y && (S = (this.data.choosedSeatShelf || []).reduce((function(e, t) {
          return e + (t.value || []).length
        }), 0), d = (this.data.choosedSeatShelf || []).every((function(e) {
          return (e.value || []).every((function(e) {
            return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode || "seatFree" === e._type || e.extendInfo && e.extendInfo.attach12306
          }))
        }))), this.setData({
          shelfETicketSeatShow: l,
          showSeat: p,
          hideCheck: d,
          computedBuyNum: S,
          allFree: m,
          hasFreeSeat: C,
          multiSameTrainHasFree: v >= 0,
          hadCustomizedCarriage: y
        })
      }
    },
    routeIndex: Number,
    bookType: String,
    total: {
      type: Number,
      value: 0,
      observer: function(e) {
        var t = this.data || {},
          a = t.shelfETicketSeatShow,
          n = t.notShowSeatNum,
          r = a.every((function(e) {
            return 1 == e.type
          }));
        e > n && r && this.setData({
          showMZTips: !1
        })
      }
    },
    isCombineBook: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        var a = this.data || {},
          n = a.routeIndex,
          r = a.isSeparateChannel,
          i = a.shelfETicketSeat,
          o = r && !e ? i.slice(n - 1, n) : i,
          h = o.filter((function(e) {
            return 1 == e.type || e.shelfInfo && e.shelfInfo.length > 0
          })).length > 0;
        h && t.pushEvent("hxwx-new-txy-zxxz-show", {
          trafficType: this.data.trafficType
        }), this.setData({
          shelfETicketSeatShow: o,
          showSeat: h
        })
      }
    },
    isSeparateChannel: {
      type: Boolean,
      value: !1
    },
    passengers: Array,
    planInfo: Object,
    mzTips: Array,
    trafficType: String,
    transferType: String,
    choosedSeatShelf: {
      type: Array,
      value: []
    },
    showMZTips: {
      type: Boolean,
      value: !1
    },
    notShowSeatNum: {
      type: Number,
      value: 5
    },
    cacheAcceptOtherSeat: {
      type: Object,
      value: {
        1: !1,
        2: !1
      },
      observer: function(e, t) {
        e[1] && e[2] ? this.setData({
          acceptOtherSeat: !0
        }) : e[1] && e[2] || !t[1] || !t[2] || this.setData({
          acceptOtherSeat: !1
        })
      }
    },
    multiFlag: {
      type: Boolean,
      value: !1
    },
    fourthTrainAB: String,
    isTTAndAllSameTrain: {
      type: Boolean,
      value: !1
    },
    showPayMZTips: {
      type: Boolean,
      value: !1
    },
    isChoosedSameVan: {
      type: Boolean,
      value: !1
    },
    requestid: String,
    shelfBook2TraceId: String,
    routes: {
      type: Array,
      value: []
    },
    channelCode: {
      type: String,
      value: ""
    }
  },
  data: {
    firstChooseSeat: {},
    secondChooseSeat: {},
    trainInfo: [],
    showSeat: !1,
    choosedSeats: [{}, {}],
    hideCheck: !1,
    otherSeatConfirmCft: {
      slotTitle: !0,
      slotMsg: !0,
      customBtn: !0
    },
    isShowOtherSeatConfirm: !1,
    productNames: "",
    computedBuyNum: 0,
    allFree: !1,
    hasFreeSeat: !1,
    acceptOtherSeat: !1,
    isSelectAllSameBox: !1,
    sameTrainShelfTab: 1
  },
  methods: {
    showLimitTip: function() {
      return t.showToast("最多可同时选中2个项服务")
    },
    getCustomizedCarriagePostion: function(e) {
      return e ? [1 == e.type && !(e.shelfInfo && 1 == e.shelfInfo.length && "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfInfo[0].shelfCode), 2 == e.type && e.shelfInfo && e.shelfInfo.length > 1, 2 == e.type && e.shelfInfo && 1 == e.shelfInfo.length, 3 == e.type && e.shelfInfo && e.shelfInfo.length > 1, e.shelfInfo && e.shelfInfo.length].filter(i).length : 0
    },
    isHadFreeChoose: function(e) {
      var t = 1 == e.type && !(e.shelfInfo && 1 == e.shelfInfo.length && "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfInfo[0].shelfCode),
        a = 3 == e.type && e.shelfInfo && e.shelfInfo.length > 1 && e.shelfInfo.some((function(e) {
          return "9503" === e.categoryType
        }));
      return t || a
    },
    sameBoxChange: function(e) {
      var t = (e.detail || {}).data,
        a = this.data.shelfETicketSeat;
      a[e.currentTarget.id] = t;
      var n = this.selectComponent("#mzTips"),
        r = a.every((function(e) {
          var t = (e.shelfInfo || []).filter((function(e) {
            return "HX-WECHAT-CX-HX-DDTX-P8" === e.shelfCode
          }));
          return !!t.length && t.every((function(e) {
            return e.num > 0
          }))
        }));
      this.setData({
        isSelectAllSameBox: r
      }), this.triggerEvent("change", {
        shelfETicketSeat: a,
        acceptOtherSeat: n && this.data.acceptOtherSeat
      })
    },
    itemChange: function(e) {
      var t = this.data.shelfETicketSeat;
      t[e.currentTarget.id] = e.detail.shelfETicketSeat;
      var a = this.selectComponent("#mzTips");
      this.triggerEvent("change", {
        shelfETicketSeat: t,
        acceptOtherSeat: a && this.data.acceptOtherSeat
      })
    },
    itemConfrim: function(e) {
      var t = this,
        a = e.detail,
        n = a.cb,
        r = a.productNames,
        i = a.isHidePop,
        o = (a.reject, a.userChangeVal),
        h = a.isFree;
      this.acceptOrReject = void 0 !== o ? o : this.acceptOrReject, this.showPopConfirm(e, (function() {
        return t.acceptOtherSeatConfirmShow || !r || i || h ? void(h ? n && n("", !0) : n && n(t.acceptOrReject)) : (t.acceptOtherSeatConfirmShow = !0, void t.accept(n))
      }))
    },
    freeItemChange: function(e) {
      this.triggerEvent("change", {
        list: e.detail["12306xuanzuo"],
        id: e.currentTarget.id
      })
    },
    reject: function() {
      this.rejectCallBack && this.rejectCallBack(), this.acceptOrReject = !1, this.setData({
        isShowOtherSeatConfirm: !1
      }), this.setAllAcceptOtherSeat(!1)
    },
    accept: function(e) {
      e && e("", !0), this.acceptOrReject = !0, this.setData({
        isShowOtherSeatConfirm: !1
      }), this.setAllAcceptOtherSeat(!0)
    },
    setAllAcceptOtherSeat: function(e) {
      if (this.selectComponent("#mzTips")) {
        var t = this.data.shelfETicketSeatShow;
        this.setData({
          acceptOtherSeat: !!e
        });
        for (var a = 0; a < t.length; a++) {
          var n = t[a];
          this.setAcceptOtherSeat(n, !!e), this.itemChange({
            currentTarget: {
              id: n.routeIndex - 1
            },
            detail: {
              shelfETicketSeat: n
            }
          })
        }
      }
    },
    setAcceptOtherSeat: function(e, t) {
      e.shelfInfo.map((function(e) {
        return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode ? e.acceptOtherSeat = !0 : e.num > 0 ? e.acceptOtherSeat = t : e.acceptOtherSeat = !1, e.defaultAcceptOtherSeat = !1, e
      }))
    },
    handleAcceptOtherSeat: function(t) {
      var a = this,
        n = this.data,
        r = n.shelfETicketSeatShow,
        i = n.showMZTips,
        o = n.computedBuyNum,
        h = (t || {}).detail,
        s = h.accept,
        f = h.cb;
      i && o || (s = !1);
      for (var c = [], l = 0; l < r.length; l++) {
        var u = r[l].shelfInfo.filter((function(e) {
          return e.num > 0
        })).map((function(e) {
          return e.productName
        }));
        c = c.concat(u)
      }
      c.length && this.itemConfrim({
        detail: {
          isHidePop: !0,
          productNames: [].concat(e(new Set(c))).join("、"),
          userChangeVal: !!s,
          cb: function() {
            a.setData({
              acceptOtherSeat: !!s
            }), f && f();
            for (var e = 0; e < r.length; e++) {
              var t = r[e];
              a.setAcceptOtherSeat(t, !!s), a.itemChange({
                currentTarget: {
                  id: t.routeIndex - 1
                },
                detail: {
                  shelfETicketSeat: t
                }
              })
            }
          }
        }
      })
    },
    pushShelfEvent: function(e) {
      var t = (e || {}).detail || {};
      this.triggerEvent("pushShelfEvent", t)
    },
    showPopConfirm: function(e, t) {
      var a = (e.detail || {}).shelfInfo;
      if ((a = a || {}) && a.needPopConfirmInHxBook2) return !!this._confirmPopMap && !!this._confirmPopMap[a.spuCode] ? void(t && t()) : (this._confirmPopMap[a.spuCode] = 1, void this.setData({
        shelfOrderConfirmShow: !0,
        shelfOrderConfirmData: a,
        shelfOrderConfirmCb: t
      }));
      t && t()
    },
    rejectConfirmShelf: function() {
      this.acceptOtherSeatConfirmShow = !0, this.setData({
        shelfOrderConfirmShow: !1
      })
    },
    acceptConfirmShelf: function() {
      var e = this.data.shelfOrderConfirmCb;
      e && e(), this.acceptOtherSeatConfirmShow = !0, this.setData({
        shelfOrderConfirmShow: !1
      })
    },
    switchMultiSametrainShelfTab: function(e) {
      var t = (e.currentTarget.dataset || {}).tab;
      t && this.setData({
        sameTrainShelfTab: t
      })
    }
  },
  attached: function() {
    this._confirmPopMap = {}
  }
});