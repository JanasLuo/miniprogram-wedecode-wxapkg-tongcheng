var t = Object.assign || function(t) {
    for (var a = 1; a < arguments.length; a++) {
      var e = arguments[a];
      for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i])
    }
    return t
  },
  a = require("../../util/request"),
  e = require("../common/train"),
  i = require("../../wk/index").WuKongJS;
Component({
  properties: {
    zIndex: {
      type: Number,
      value: 20100
    },
    depDate: {
      type: String,
      value: ""
    },
    depCityName: {
      type: String,
      value: ""
    },
    arrCityName: {
      type: String,
      value: ""
    },
    depCityCode: {
      type: String,
      value: ""
    },
    arrCityCode: {
      type: String,
      value: ""
    },
    cabin: {
      type: Number,
      value: 0
    },
    childrenNum: {
      type: Number,
      value: 0
    },
    babyNum: {
      type: Number,
      value: 0
    },
    needShow: {
      type: Boolean,
      value: !1
    }
  },
  options: {
    pureDataPattern: /^_/
  },
  data: {
    show: !1,
    styleType: 1,
    _curKey: "",
    _today: "",
    _historyCahce: [],
    popInfo: null,
    _isInit: !0,
    _disable: !1
  },
  lifetimes: {
    attached: function() {
      this.setData({
        _curKey: "" + this.data.depCityCode + this.data.arrCityCode + this.data.depDate.replace(/-/g, ""),
        _today: this.getToday(),
        _isInit: !1
      }), this.validIsNeedQueryPop() && this.queryPop()
    }
  },
  observers: {
    needShow: function(t) {
      t && this.data.popInfo && "NONE" !== this.data.popInfo.popType && !this.data._disable && this.showPop()
    },
    depDate: function(t) {
      this.data._isInit || (this.setData({
        _disable: !0
      }), this.triggerEvent("popResult", {
        popType: "NONE"
      }))
    }
  },
  methods: {
    validIsNeedQueryPop: function() {
      var t = this;
      if (0 != this.data.cabin || 0 != this.data.childrenNum || 0 != this.data.babyNum) return !1;
      var a = wx.tcfw.getStorageSync("flight-train-pk-pop-history");
      if (a && Array.isArray(a.list)) {
        var e = a.exp === this.data._today ? a.list : [];
        if (e.find((function(a) {
            return a === t.data._curKey
          }))) return !1;
        this.setData({
          _historyCahce: e
        })
      }
      return !0
    },
    getToday: function() {
      var t = new Date,
        a = t.getMonth() + 1,
        e = t.getDate();
      return t.getFullYear() + "-" + (10 > a ? "0" + a : a) + "-" + (10 > e ? "0" + e : e)
    },
    queryPop: function() {
      var t = this,
        e = getApp().fp,
        i = wx.tcUtil.getUser(),
        o = {
          depDate: this.data.depDate,
          depCityName: this.data.depCityName,
          arrCityName: this.data.arrCityName,
          depCityCode: this.data.depCityCode,
          arrCityCode: this.data.arrCityCode,
          memberId: i.memberId,
          unionId: i.unionId,
          openId: i.openId,
          deviceId: e
        };
      (0, a.request)({
        url: "https://wx.17u.cn/mihawkapi/traincross/pkpop",
        data: o,
        method: "POST",
        success: function(a) {
          if (a && a.data && a.data.data && a.data.data.trainInfo && a.data.data.flightInfo) {
            var e = a.data.data;
            t.setData({
              popInfo: e,
              styleType: "CROSS" === e.type ? 1 : 2
            }), t.triggerEvent("popResult", {
              popType: e.popType
            })
          } else t.triggerEvent("popResult", {
            popType: "NONE"
          })
        },
        fail: function() {
          t.triggerEvent("popResult", {
            popType: "NONE"
          })
        }
      })
    },
    onClickBtn: function() {
      this.sendEvent({
        rootPageName: "flight_pk",
        subPageName: "click",
        actionName: "click",
        actionCode: "flight_pk_click",
        extra: this.handleEventJson(t({
          type: "TRAIN" === this.data.popInfo.trainInfo.category ? 0 : 1,
          jumptype: "CROSS" === this.data.popInfo.type ? 0 : 1,
          startdate: this.data.depDate,
          fromid: this.data.depCityCode,
          toid: this.data.arrCityCode,
          fmstation: this.data.depCityName,
          tostation: this.data.arrCityName,
          "pop-uptype": "APPEAR" === this.data.popInfo.popType ? 0 : 1
        }, (0, e.getEventData)(this.data.popInfo.trainInfo, this.data.popInfo.flightInfo)))
      }), this.setData({
        show: !1
      }), wx.navigateTo({
        url: this.data.popInfo.url
      })
    },
    updateCache: function() {
      this.data._historyCahce.length >= 10 && this.data._historyCahce.shift(), this.data._historyCahce.push(this.data._curKey), wx.setStorage({
        key: "flight-train-pk-pop-history",
        data: {
          list: this.data._historyCahce,
          exp: this.data._today
        }
      })
    },
    sendEvent: function(t) {
      i.sendEvent2(Object.assign({
        projectId: "1"
      }, t))
    },
    handleEventJson: function(t) {
      return JSON.stringify(t)
    },
    onClose: function() {
      this.setData({
        show: !1
      }), this.triggerEvent("close"), this.sendEvent({
        rootPageName: "flight_pk",
        subPageName: "close",
        actionName: "close",
        actionCode: "flight_pk_close",
        extra: this.handleEventJson(t({
          type: "TRAIN" === this.data.popInfo.trainInfo.category ? 0 : 1,
          jumptype: "CROSS" === this.data.popInfo.type ? 0 : 1,
          startdate: this.data.depDate,
          fromid: this.data.depCityCode,
          toid: this.data.arrCityCode,
          fmstation: this.data.depCityName,
          tostation: this.data.arrCityName,
          "pop-uptype": "APPEAR" === this.data.popInfo.popType ? 0 : 1
        }, (0, e.getEventData)(this.data.popInfo.trainInfo, this.data.popInfo.flightInfo)))
      })
    },
    showPop: function() {
      this.setData({
        show: !0
      }), this.updateCache(), this.sendEvent({
        rootPageName: "flight_pk",
        subPageName: "show",
        actionName: "show",
        actionCode: "flight_pk_show",
        extra: this.handleEventJson(t({
          fromid: this.data.depCityCode,
          toid: this.data.arrCityCode,
          type: "TRAIN" === this.data.popInfo.trainInfo.category ? 0 : 1,
          jumptype: "CROSS" === this.data.popInfo.type ? 0 : 1,
          fmstation: this.data.depCityName,
          tostation: this.data.arrCityName,
          startdate: this.data.depDate,
          "pop-uptype": "APPEAR" === this.data.popInfo.popType ? 0 : 1
        }, (0, e.getEventData)(this.data.popInfo.trainInfo, this.data.popInfo.flightInfo)))
      })
    }
  }
});