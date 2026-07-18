var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function a(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function n(r, i) {
        try {
          var o = e[r](i),
            s = o.value
        } catch (t) {
          return void a(t)
        }
        return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var n, r = e(require("../../utils/navigation")),
  i = e(require("../../utils/api")),
  o = e(require("../../utils/daytripService")),
  s = require("../../utils/storage"),
  u = require("../../utils/proxy").$Component;
wx.tn.regeneratorRuntime;
u({
  properties: {
    cityId: {
      type: String,
      value: ""
    },
    sid: {
      type: String,
      value: ""
    },
    unionId: {
      type: String,
      value: ""
    },
    openId: {
      type: String,
      value: ""
    },
    pageType: {
      type: Number,
      value: 3
    },
    isDayTrip: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    showdetainmentPop: !1,
    listIntersectHotelRedPacketInfo: null,
    rightsList: [],
    jumpUrl: "",
    hasData: !1,
    showNum: 0,
    isShowBasic: !1,
    _oldCityId: null,
    redPacketSize: 80,
    isCityCard: !1,
    showHome: !1
  },
  wxSearchChannel: !0,
  jumpCityCardUrl: "",
  lifetimes: {
    attached: function() {
      this.wxSearchChannel = !0, this.resetDetaimmentConfig(), this.jumpCityCardUrl = getApp().wlGlobalData.jumpCityCardUrl, this.jumpCityCardUrl && this.setData({
        isCityCard: !0
      })
    }
  },
  observers: {
    cityId: (n = a(t().mark((function e(a) {
      var n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (n = this.data._oldCityId, !a || a === n) {
              t.next = 12;
              break
            }
            return this.setData({
              _oldCityId: a
            }), t.next = 5, this.getBaseConfigDetainmentPop();
          case 5:
            if (!(this.getPopupState().showPopupNum < this.data.showNum)) {
              t.next = 11;
              break
            }
            return t.next = 9, this.getSceneryListPopUpInfo();
          case 9:
            t.next = 12;
            break;
          case 11:
            this.resetPopupStorage();
          case 12:
          case "end":
            return t.stop()
        }
      }), e, this)
    }))), function(t) {
      return n.apply(this, arguments)
    })
  },
  methods: {
    getPopupState: function() {
      var t = {
        date: (new Date).toDateString(),
        showPopupNum: 0
      };
      return wx.getStorageSync(s.INTERSECT_RED_PACKET_INFO) || t
    },
    resetPopupStorage: function() {
      wx.setStorageSync(s.BACK_POPUP_INFO, {
        hasData: !1
      })
    },
    getSceneryListPopUpInfo: function() {
      var e = this;
      return a(t().mark((function a() {
        var n, r, o, s, u, p, c, l, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (t.prev = 0, n = e.data, r = n.unionId, o = n.pageType, s = n.sid, u = n.isDayTrip, p = e.buildPopupParmas(r, o, s), c = void 0, !u) {
                t.next = 13;
                break
              }
              return t.next = 7, e.getDayTripPopUpInfo(p);
            case 7:
              if (l = t.sent) {
                t.next = 10;
                break
              }
              return t.abrupt("return");
            case 10:
              c = e.processPopupTypeSpecificData(l), t.next = 19;
              break;
            case 13:
              return t.next = 15, i.default.getListDetailPopUpInfo({
                params: p
              });
            case 15:
              if (d = t.sent, e.isValidResponse(d)) {
                t.next = 18;
                break
              }
              return t.abrupt("return");
            case 18:
              c = e.processPopupTypeSpecificData(d.Body);
            case 19:
              e.setTrackStorageData(c), e.checkDate(c) && e.triggerEvent("openInterceptPop"), e.setData(c), t.next = 28;
              break;
            case 25:
              t.prev = 25, t.t0 = t.catch(0), console.error("获取弹窗信息失败:", t.t0);
            case 28:
            case "end":
              return t.stop()
          }
        }), a, e, [
          [0, 25]
        ])
      })))()
    },
    buildPopupParmas: function(t, e, a) {
      var n = (getApp().wlGlobalData && getApp().wlGlobalData.trackParam || {}).locationCityId,
        r = this.data,
        i = r.cityId,
        o = r.openId,
        s = r.isDayTrip,
        u = getApp().wlGlobalData.openId || o,
        p = getApp().wlGlobalData.unionId || "";
      return s ? {
        unionId: p,
        openId: u,
        clientType: 1,
        cityId: i,
        fromPage: e,
        userLocationCityId: n || i
      } : {
        userKey: t,
        unionId: t,
        openId: u,
        platId: 852,
        cityId: i,
        userLocationCityId: n,
        userSelectCityId: i,
        sid: a,
        fromPage: e
      }
    },
    getDayTripPopUpInfo: function(t) {
      return new Promise((function(e, a) {
        o.default.getDaytripDetainment({
          params: t
        }, (function(t) {
          e(t && 200 === t.stateCode && t.data ? t.data : null)
        }))
      }))
    },
    isValidResponse: function(t) {
      return t && t.IsSucess && 200 == t.StateCode && t.Body
    },
    setTrackStorageData: function(t) {
      var e = {
        hasData: !!t.listIntersectHotelRedPacketInfo
      };
      wx.setStorageSync(s.BACK_POPUP_INFO, e)
    },
    processPopupTypeSpecificData: function(t) {
      var e = {},
        a = t.couponList,
        n = t.rightsList,
        r = t.jumpUrl;
      return n && n.length && (e.rightsList = n.slice(0, 4)), a && a.length && (e.listIntersectHotelRedPacketInfo = a[0]), e.isShowBasic = !n.some((function(t) {
        return "免费取消" === t.title
      })), a && a.length && a[0] && this.handlePacketInput(a[0].amount), e.jumpUrl = r, e
    },
    getBaseConfigDetainmentPop: function() {
      var e = this;
      return a(t().mark((function a() {
        var n, r, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!e.data.isDayTrip) {
                t.next = 8;
                break
              }
              return n = getApp().wlGlobalData.unionId, t.next = 4, new Promise((function(t, e) {
                o.default.getDaytripDetainmentConfig({
                  params: {
                    key: "DetainmentPopConfig",
                    unionId: n
                  }
                }, (function(e) {
                  t(e && 200 === e.stateCode && e.data ? e.data.showDetainmentPop : 0)
                }))
              }));
            case 4:
              r = t.sent, e.setData({
                showNum: r
              }), t.next = 12;
              break;
            case 8:
              return t.next = 10, i.default.getBaseConfig({
                resource: "detainmentPopNode"
              });
            case 10:
              (s = t.sent) && s.Body && (e.wxSearchChannel = s.Body.wxSearchChannel, e.setData({
                showNum: s.Body.showDetainmentPop
              }), e.triggerEvent("setDetainmentPopShowNum", s.Body.showDetainmentPop));
            case 12:
            case "end":
              return t.stop()
          }
        }), a, e)
      })))()
    },
    resetDetaimmentConfig: function() {
      var t = this.getPopupState(),
        e = (new Date).toDateString();
      t.date !== e && (t.date = e, t.showPopupNum = 0, wx.setStorageSync(s.INTERSECT_RED_PACKET_INFO, t))
    },
    openPopup: function(t, e) {
      if (e && e.isWxSearch && !this.wxSearchChannel) return !1;
      var a = this.data,
        n = a.showNum,
        r = a.listIntersectHotelRedPacketInfo,
        i = a.isShowBasic,
        o = wx.getStorageSync(s.INTERSECT_RED_PACKET_INFO) || {
          date: (new Date).toDateString(),
          showPopupNum: 0
        },
        u = this.jumpCityCardUrl ? "更多券包" : "残忍离开";
      if (o.showPopupNum >= n) return !1;
      if (!this.checkDate({
          listIntersectHotelRedPacketInfo: r
        })) return !1;
      o.showPopupNum += 1, wx.setStorageSync(s.INTERSECT_RED_PACKET_INFO, o);
      var p = {
        showdetainmentPop: !0
      };
      return e && e.showHome && (p.showHome = !0), this.setData(p), "function" == typeof t && t({
        isShowBasic: i,
        buttonName: u
      }), !0
    },
    closePopup: function(t) {
      var e, a = t.currentTarget.dataset.type,
        n = this.data,
        i = n.isDayTrip,
        o = n.isShowBasic,
        s = n.showHome;
      return e = "mosk" === a ? i ? "关闭" : "蒙层关闭" : "look" === a ? "查看" : this.jumpCityCardUrl ? "更多券包" : "残忍离开", this.triggerEvent("closedetainmentPopupTrack", i ? {
        isShowBasic: o,
        clickType: e
      } : {
        isShowBasic: o,
        type: e,
        clickType: !0
      }), "look" === a ? void this.goToHotelList() : (this.setData({
        showdetainmentPop: !1
      }), void(this.jumpCityCardUrl && "mosk" !== a ? r.default.go({
        url: this.jumpCityCardUrl
      }) : s ? r.default.reLaunch({
        url: "/page/home/shadow/index?tab=24"
      }) : r.default.back({
        delta: 1
      })))
    },
    checkDate: function(t) {
      var e = !!t.listIntersectHotelRedPacketInfo;
      return this.setData({
        hasData: e
      }), e
    },
    goToHotelList: function() {
      var t = this.data,
        e = t.jumpUrl,
        a = t.isShowBasic,
        n = t.isDayTrip;
      e && (this.triggerEvent("closedetainmentPopupTrack", n ? {
        isShowBasic: a,
        clickType: a ? "优惠订" : "查看"
      } : {
        isShowBasic: a,
        type: "弹窗内容",
        clickType: !1
      }), this.setData({
        showdetainmentPop: !1
      }), r.default.go({
        url: e
      }))
    },
    handlePacketInput: function(t) {
      var e = String(t).length,
        a = 80;
      e > 5 ? a = 44 : e > 4 ? a = 50 : e > 3 && (a = 62), this.setData({
        redPacketSize: a
      })
    }
  }
});