function e(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}
var t, a = require("../../util/request"),
  i = require("../../wk/index").WuKongJS,
  o = "https://wx.17u.cn/cheapflightapi/";
Component((e(t = {
  options: {
    virtualHost: !0
  },
  properties: {
    extendStyle: {
      type: String,
      value: "padding: 16rpx;"
    },
    origCityName: {
      type: String,
      value: ""
    },
    destCityName: {
      type: String,
      value: ""
    },
    origCityCode: {
      type: String,
      value: ""
    },
    destCityCode: {
      type: String,
      value: ""
    },
    origCityType: {
      type: Number,
      value: 0
    },
    destCityType: {
      type: Number,
      value: 0
    },
    date: {
      type: String,
      value: ""
    },
    price: {
      type: Number,
      value: 0
    },
    showPop: {
      type: Boolean,
      value: !1
    },
    traceId: {
      type: String,
      value: ""
    },
    vipStyle: {
      type: Boolean,
      value: !1
    }
  }
}, "options", {
  pureDataPattern: /^_/
}), e(t, "data", {
  _wkInfo: {
    subPageName: "航班列表",
    subPageCode: "1_2",
    rootPageName: "单程Book1",
    rootPageCode: "OW1",
    projectId: "2"
  },
  expectPrice: 0,
  minPrice: 0,
  midPrice: 0,
  recommendPrice: 0,
  isReseved: !1,
  isShow: !1,
  isShowPopup: !1,
  _userInfo: {},
  reserveInfo: {},
  componentType: [],
  isShowModule: !1,
  isDisablePhoneBtn: !1,
  isShowSubDialog: !1
}), e(t, "observers", {
  showPop: function(e) {
    e && this.data.componentType.includes("lowprice_pop") && !this.data.isReseved && (this.setData({
      isShowPopup: !0
    }), this.updateCache(), this.wuKongEvent({
      actionName: "低价提醒弹窗曝光",
      actionCode: "1_2_15",
      extra: "^traceid:" + this.data.traceId + "^起抵城市:" + this.data.origCityName + "-" + this.data.destCityName + "^起抵三字码:" + this.data.origCityCode + "-" + this.data.destCityCode + "^当日最低价:￥" + this.data.price
    }))
  }
}), e(t, "lifetimes", {
  attached: function() {
    var e = wx.tcUtil.getUser();
    this.setData({
      _userInfo: e
    }), this.queryReservation()
  }
}), e(t, "ready", (function() {})), e(t, "methods", {
  wuKongEvent: function(e) {
    var t = this.data._wkInfo;
    i && i.sendEvent2 && i.sendEvent2(Object.assign({}, t, e))
  },
  onDrag: function(e) {
    var t = e.detail.value;
    this.setData({
      expectPrice: t
    })
  },
  addReservation: function(e) {
    var t = this;
    (0, a.request)({
      url: o + "reservation/component_add",
      method: "POST",
      data: {
        ocn: this.data.origCityName,
        occ: this.data.origCityCode,
        oac: this.data.origCityCode,
        oct: this.data.origCityType,
        dcn: this.data.destCityName,
        dcc: this.data.destCityCode,
        dac: this.data.destCityCode,
        dct: this.data.destCityType,
        start: this.data.date,
        end: this.data.date,
        price: this.data.expectPrice,
        time: 0,
        uid: this.data._userInfo.unionId,
        openId: this.data._userInfo.openId,
        channel: 2,
        followPrice: this.data.price,
        iv: e && e.iv,
        encryptedData: e && e.encryptedData,
        code: e && e.code
      },
      success: function(e) {
        if (t.setData({
            isDisablePhoneBtn: !1
          }), e && e.data && e.data.success) {
          var a = t.validIsNeedShowSubDialog();
          a ? (t.updateSubDialogCache(), t.wuKongEvent({
            actionName: "订阅弹窗曝光",
            actionCode: "7_1_23",
            extra: '{"三字码":"' + t.data.origCityCode + "-" + t.data.destCityCode + '"}'
          })) : (wx.showToast({
            title: "设置成功",
            icon: "none",
            duration: 2e3
          }), t.triggerEvent("reserveSuccess", {
            type: t.data.isShowPopup ? "pop" : "module"
          })), t.setData({
            reserveInfo: e.data.data.reserveInfo,
            isReseved: !0,
            isShowPopup: !1,
            isShowSubDialog: a
          }), t.data.componentType.includes("lowprice_pop") && t.triggerEvent("showResult", {
            type: "finish"
          })
        } else wx.showToast({
          title: "设置失败，请重试",
          icon: "none",
          duration: 2e3
        })
      },
      fail: function() {
        wx.showToast({
          title: "设置失败，请重试",
          icon: "none",
          duration: 2e3
        }), t.setData({
          isDisablePhoneBtn: !1
        })
      }
    })
  },
  queryReservation: function() {
    var e = this;
    (0, a.request)({
      url: o + "reservation/component_query",
      method: "POST",
      data: {
        occ: this.data.origCityCode,
        dcc: this.data.destCityCode,
        date: this.data.date,
        uid: this.data._userInfo.unionId,
        channel: 2,
        type: 1
      },
      success: function(t) {
        if (t && t.data && t.data.data) {
          var a = t.data.data;
          if (a.reserveInfo) return e.setData({
            reserveInfo: a.reserveInfo,
            isReseved: !0,
            isShow: !0
          }), void e.triggerEvent("showResult", {
            type: "finish"
          });
          var i = e.data.price,
            o = a.componentType.includes("lowprice_module"),
            s = .95,
            d = .8,
            r = .6;
          a.priceSelectRatio && (a.priceSelectRatio[0] && (s = a.priceSelectRatio[0] / 100), a.priceSelectRatio[1] && (d = a.priceSelectRatio[1] / 100), a.priceSelectRatio[2] && (r = a.priceSelectRatio[2] / 100)), e.setData({
            expectPrice: Math.ceil(s * i),
            recommendPrice: Math.ceil(s * i),
            midPrice: Math.ceil(d * i),
            minPrice: Math.ceil(r * i),
            isShow: !0,
            isReseved: !1,
            componentType: a.componentType,
            isShowModule: o
          }), a.componentType.includes("lowprice_pop") && e.validIsNeedShowPop() ? e.triggerEvent("showResult", {
            type: "pop"
          }) : e.triggerEvent("showResult", {
            type: "module"
          }), e.data.isShowModule ? e.wuKongEvent({
            actionName: "低价提醒banner曝光",
            actionCode: "1_2_13",
            extra: "^traceid:" + e.data.traceId + "^起抵城市:" + e.data.origCityName + "-" + e.data.destCityName + "^起抵三字码:" + e.data.origCityCode + "-" + e.data.destCityCode + "^当日最低价:￥" + e.data.price
          }) : e.triggerEvent("willNotShow")
        } else e.triggerEvent("willNotShow")
      },
      fail: function() {
        e.triggerEvent("willNotShow")
      }
    })
  },
  getPhoneNumber: function(e) {
    this.setData({
      isDisablePhoneBtn: !0
    });
    var t = !(e.detail && (e.detail.encryptedData && e.detail.iv || e.detail.code));
    if (this.wuKongEvent({
        actionName: "手机号授权按钮点击",
        actionCode: "1_2_17",
        extra: "^traceid:" + this.data.traceId + "^起抵城市:" + this.data.origCityName + "-" + this.data.destCityName + "^起抵三字码:" + this.data.origCityCode + "-" + this.data.destCityCode + "^当日最低价:￥" + this.data.price + "^设置低价:￥" + this.data.expectPrice + "^点击明细:" + (t ? "不允许" : "授权")
      }), t) this.addReservation();
    else {
      var a = e.detail,
        i = a.code,
        o = a.encryptedData,
        s = a.iv;
      this.addReservation({
        code: i,
        encryptedData: o,
        iv: s
      })
    }
  },
  closePop: function() {
    this.setData({
      isShowPopup: !1
    }), this.triggerEvent("popClose")
  },
  getPhoneNumberFromModule: function(e) {
    this.getPhoneNumber(e), this.wuKongEvent({
      actionName: "低价提醒banner设置点击",
      actionCode: "1_2_14",
      extra: "^traceid:" + this.data.traceId + "^起抵城市:" + this.data.origCityName + "-" + this.data.destCityName + "^起抵三字码:" + this.data.origCityCode + "-" + this.data.destCityCode + "^当日最低价:￥" + this.data.price + "^设置低价:￥" + this.data.expectPrice + "}"
    })
  },
  getPhoneNumberFromPop: function(e) {
    this.getPhoneNumber(e), this.wuKongEvent({
      actionName: "低价提醒弹窗设置点击",
      actionCode: "1_2_16",
      extra: "^traceid:" + this.data.traceId + "^起抵城市:" + this.data.origCityName + "-" + this.data.destCityName + "^起抵三字码:" + this.data.origCityCode + "-" + this.data.destCityCode + "^当日最低价:￥" + this.data.price + "^设置低价:￥" + this.data.expectPrice + "}"
    })
  },
  goToDetail: function() {
    this.wuKongEvent({
      actionName: "我的提醒入口点击",
      actionCode: "1_2_18",
      extra: "^traceid:" + this.data.traceId + "^起抵城市:" + this.data.origCityName + "-" + this.data.destCityName + "^起抵三字码:" + this.data.origCityCode + "-" + this.data.destCityCode + "^当日最低价:￥" + this.data.price + "^设置低价:￥" + this.data.reserveInfo.price
    }), wx.navigateTo({
      url: this.data.reserveInfo.url
    })
  },
  updateCache: function() {
    wx.setStorage({
      key: "low-price-reserve-pop-history",
      data: {
        month: (new Date).getMonth() + 1
      }
    })
  },
  validIsNeedShowPop: function() {
    var e = wx.tcfw.getStorageSync("low-price-reserve-pop-history");
    if (e && e.month) {
      var t = (new Date).getMonth() + 1;
      return e.month !== t
    }
    return !0
  },
  validIsNeedShowSubDialog: function() {
    var e = wx.tcfw.getStorageSync("low-price-reserve-subscri-dialog");
    return !e || !e.exp || e.exp !== wx.tcDate().format("YYYY-MM-DD")
  },
  updateSubDialogCache: function() {
    wx.setStorage({
      key: "low-price-reserve-subscri-dialog",
      data: {
        exp: wx.tcDate().format("YYYY-MM-DD")
      }
    })
  },
  closeSubDialog: function() {
    this.popTrack("取消")
  },
  confirmSubDialog: function() {
    var e = this;
    if (this.setData({
        isShowSubDialog: !1
      }), wx.requestSubscribeMessage) {
      var t = "Rl8dQSmrlR8a3imEjhvcJfi-ZvfOWP2j6qWjWt5VZ8k";
      wx.requestSubscribeMessage({
        tmplIds: [t],
        complete: function(a) {
          var i = a && "accept" === a[t];
          e.wuKongEvent({
            actionName: "订阅授权结果",
            actionCode: "7_1_21",
            extra: '"三字码":"' + e.data.origCityCode + "-" + e.data.destCityCode + '","结果":"' + (i ? "成功" : "失败") + '","来源":"国际b1","航线属性":"国际"}'
          })
        }
      })
    }
    this.popTrack("开启")
  },
  popTrack: function(e) {
    this.wuKongEvent({
      actionName: "订阅弹窗操作",
      actionCode: "7_1_24",
      extra: '{"三字码":"' + this.data.origCityCode + "-" + this.data.destCityCode + '","结果":"' + e + '"}'
    })
  }
}), t));