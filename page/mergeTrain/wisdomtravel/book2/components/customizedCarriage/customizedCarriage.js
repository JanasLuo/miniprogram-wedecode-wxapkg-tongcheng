require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    shelfETicketSeat: {
      type: Object,
      value: {},
      observer: function() {
        this.init()
      }
    },
    acceptOtherSeat: {
      type: Boolean,
      value: !1
    },
    passengers: {
      type: Array,
      value: [],
      observer: function(e, t) {
        e.length === t.length && e.every((function(e) {
          return t.some((function(t) {
            return e.isChecked && t.isChecked && e.cardType === t.cardType && e.Lid === t.Lid
          }))
        })) || this.reset()
      }
    },
    disable: {
      type: Boolean,
      value: !1
    },
    choosedSeatShelf: {
      type: Array,
      value: []
    },
    requestid: String,
    shelfBook2TraceId: String,
    routes: {
      type: Array,
      value: []
    },
    position: {
      type: Number,
      value: 0
    },
    showMZTips: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && this.setData({
          mzTipsList: ["无指定座位将转购其他座席(退选座费),退改手续费需自行承担"]
        })
      }
    },
    showPayMZTips: {
      type: Boolean,
      value: !1
    },
    channelCode: {
      type: String,
      value: ""
    }
  },
  data: {
    shelf: {},
    mzTipsList: []
  },
  methods: {
    init: function(e) {
      var t = this.data.shelfETicketSeat || {},
        a = (t.shelfInfo || []).find((function(e) {
          return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode
        }));
      if (a) {
        var i = t.routeIndex,
          r = a.productName,
          n = a.salePrice,
          s = a.extendInfo && a.extendInfo.trainCoachList || [],
          o = a._choosedCarriage || [],
          c = o.length > 0 && "已选" + o.map((function(e) {
            return e.label
          })).join("/") + (3 - o.length > 0 ? "（还可选" + (3 - o.length) + "个）" : ""),
          h = {
            routeIndex: i,
            productName: r,
            salePrice: n,
            trainCoachList: s.map((function(e) {
              var t = e.tags || [],
                a = t.includes(1),
                i = !a && t.includes(2),
                r = !a && !i && t.includes(3);
              return {
                label: e.carriageNo > 9 ? "" + e.carriageNo : "0" + e.carriageNo,
                carriageNo: e.carriageNo,
                selectAble: e.selectAble,
                seatsName: e.seatsName,
                isDiner: a,
                isCloseToDiner: r,
                isCloseToExit: i,
                checked: o.some((function(t) {
                  return t.carriageNo === e.carriageNo
                }))
              }
            }))
          };
        this.setData({
          shelf: h,
          choosedLabel: c
        }, (function() {
          e && e()
        }))
      }
    },
    initScroll: function() {
      var e = this,
        t = this.data.shelf || {},
        a = this.data.shelfETicketSeat || {},
        i = (t.trainCoachList || []).findIndex((function(e) {
          return e.selectAble && !e.isDiner
        })),
        r = a.routeIndex || 0;
      if (!(0 > i)) {
        var n = "#carriage_" + r + "_" + i;
        wx.createSelectorQuery().in(this).select(n).boundingClientRect((function(t) {
          t && e.setData({
            scrollLeft: t.left - t.width
          })
        })).exec()
      }
    },
    getEvtValue: function() {
      var e = ((this.data.shelfETicketSeat || {}).shelfInfo || []).find((function(e) {
        return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode
      }));
      if (e) {
        var t = this.data.requestid || "",
          a = this.data.shelfBook2TraceId || "",
          i = this.data.routes || [],
          r = this.data.position;
        return {
          tripSegments: i.map((function(e) {
            return {
              arrStationCode: e.toStationCode,
              arrStationName: e.toStation,
              arrTime: e.toDateTime,
              trainNo: e.trafficNo,
              trainType: e.trainClass,
              segmentIndex: e.stageNo
            }
          })),
          requestid: t,
          traceId: a,
          itemList: [{
            skuCode: e.skuCode,
            spuCode: e.spuCode,
            categoryType: e.categoryType,
            salePrice: e.salePrice,
            position: r
          }],
          channelCode: this.data.channelCode || ""
        }
      }
    },
    onHandleChoose: function(t) {
      var a = (t.currentTarget || {}).dataset;
      if (a) {
        var i = a.id,
          r = a.disable,
          n = a.isdiner;
        if (null != i && !n) {
          var s = this.data.shelf || {},
            o = s.trainCoachList || [],
            c = o[i];
          if (c) {
            if (r) return e.showToast("此车厢为“" + c.seatsName + "”，请选择其他车厢");
            if (o.filter((function(e, t) {
                return e.checked && t !== i
              })).length >= 3) return e.showToast("最多指定3个车厢");
            c.checked = !c.checked, this.emitChange(s);
            var h = c.checked ? "wx-wisdom-product-click" : "wx-wisdom-product-cancel";
            e.pushEvent(h, this.getEvtValue())
          }
        }
      }
    },
    emitChange: function(e) {
      var t = this.data.shelfETicketSeat || {},
        a = (t.shelfInfo || []).find((function(e) {
          return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode
        }));
      if (a) {
        var i = (e.trainCoachList || []).filter((function(e) {
            return e.checked
          })),
          r = this.data.passengers || [];
        a.num = i && i.length ? r.length : 0, a._choosedCarriage = i, a._type = "customizedCarriage", this.triggerEvent("change", {
          shelfETicketSeat: t
        })
      }
    },
    reset: function() {
      var e = ((this.data.shelfETicketSeat || {}).shelfInfo || []).find((function(e) {
        return "HX-WECHAT-CX-HX-DDTX-P20" === e.shelfCode
      }));
      e.num = 0, e._choosedCarriage = [], e._type = "customizedCarriage";
      var t = this.data.shelf || {};
      (t.trainCoachList || []).forEach((function(e) {
        return e.checked = !1
      })), this.emitChange(t)
    },
    showTip: function() {
      this.data.disable && e.showToast("当前服务不可选")
    },
    setAcceptOtherSeat: function(e, t) {
      e.shelfInfo.forEach((function(e) {
        return "HX-WECHAT-CX-HX-DDTX-P20" == e.shelfCode ? (e.acceptOtherSeat = !0, void(e.defaultAcceptOtherSeat = !0)) : (e.acceptOtherSeat = e.num > 0 && t, void(e.defaultAcceptOtherSeat = !1))
      })), e._customizedCarriageAcceptOther = !!t
    }
  },
  attached: function() {
    var t = this;
    this.init((function() {
      t.initScroll();
      var a = t.data.shelf || {};
      a.trainCoachList && a.trainCoachList.length && e.pushEvent("wx-wisdom-product-show", t.getEvtValue())
    }))
  }
});