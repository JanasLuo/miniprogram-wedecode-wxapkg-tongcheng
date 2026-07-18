var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  r = require("../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/slicedToArray"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = (t(require("../../../../util/regenerator-runtime")), require("./bury/index.js")),
  s = t(require("../../../../util/userInfo.js")),
  c = require("./util/helper"),
  l = require("./instance/instance"),
  h = require("./progress/progress"),
  u = t(require("./behavior/cardBehavior")),
  d = t(require("./behavior/mockBehavior")),
  f = require("./util/share"),
  p = require("../../../../util/switchScreen"),
  T = getApp(),
  v = null,
  g = {},
  w = null,
  m = null,
  y = null,
  b = !1,
  x = 0,
  k = null,
  C = null,
  S = new wx.tcUtil.Event;
Component({
  behaviors: (0, c.isProdEnv)() ? [u.default] : [u.default, d.default],
  properties: {
    initype: {
      type: String,
      value: ""
    }
  },
  data: {
    showAd: !1,
    showCommunity: !1,
    mpCommunityEntrance: {},
    showNoresultPage: !1,
    isloading: !0,
    orderList: [],
    footerList: "",
    entryTime: "",
    canShare: 1,
    cross: {},
    crTabs: [],
    crTabsOri: [],
    crTabLeft: 0,
    crCurtTab: 0,
    crObj: null,
    pageNavAB: !1,
    headerTop: getApp().globalData.totalNavHeightNew,
    sysType: "",
    floatWinAB: "",
    showFloatWin: !1,
    isFwVisible: !1,
    showTpFloat: !1,
    hasTpLs: -1,
    yqd: null,
    yqdRwStr: "",
    feedsAB: "",
    btmHtlAB: "",
    topHtlAB: "",
    navToolsInAB: ""
  },
  attached: function() {
    this.menuBtnRect = wx.getMenuButtonBoundingClientRect(), this._subPageEventHandle("page/home/order/order_trip_radiant", "2053")
  },
  detached: function() {
    this.clearUseCarTimer(), this.clearYqdRwTimer(), this.clearDareTaskTimer(), this.closeFWTimer(), y && (y.cancel(), y = null)
  },
  lastTab: "",
  currentTab: "",
  firstShowTapIndex: "",
  localInfo: "",
  memberinfo: {},
  hasPullDownRefreshing: !1,
  hasLoaded: !1,
  refreshUseCar: !1,
  orderObj: null,
  abList: {},
  singleCd: !1,
  singleHtl: !1,
  notRefreshToast: !1,
  to12306Login: !1,
  menuBtnRect: null,
  _sTop: 0,
  yqdRwInterId: null,
  yqdUpdate: !1,
  toCashOut: !1,
  dareTaskInterId: null,
  dareTaskUpdate: !1,
  toDareTask: !1,
  isFetchedAll: -1,
  methods: {
    setTabIndex: function(t) {
      if (this.lastTab = this.currentTab, this.currentTab = t, this.regainPgTop(t), void 0 === this.firstShowTapIndex && (this.firstShowTapIndex = t), 1 === t && null !== this.memberinfo && (0, l.notifyEmpty)("sendCardCount"), (0, l.notifyEmpty)("onTabChange", t), 1 === t && this.sendTipTck(), 1 === t) {
        var e = "";
        this.currentTab > 0 && this.lastTab > 0 && this.lastTab !== this.currentTab && (e = "mayUpdate"), this.fillPage(e, "changeTab"), this.setData({
          showAd: !0
        })
      } else this.setData({
        showAd: !1
      });
      (0, l.notifyEmpty)("_actionExposureEvent", {
        allowExposure: this.data.showNoresultPage && 1 === this.firstShowTapIndex && 1 === t
      }), 1 == t ? this.startUseCarTimer(this.data.orderList) : (this.clearUseCarTimer(), this.resetOpty())
    },
    regainPgTop: function(t) {
      1 == t && this._sTop >= 0 && wx.pageScrollTo({
        scrollTop: this._sTop,
        duration: 0
      })
    },
    onPageShow: function(t) {
      console.log("---待出行--onPageShow->", t), (0, l.setRootIns)(this), (0, l.notifyEmpty)("onPageShow", {
        tab: t
      }), this.setData({
        entryTime: (new Date).getTime()
      }), this.reloadOrderInfos(), this.hasLoaded = !0, null == this._sTop && (this._sTop = 0), 1 == t && (this.startUseCarTimer(this.data.orderList), this.ycJumpWithRed && (this.ycJumpWithRed = !1, this.fetchButtons()), this.to12306Login && (this.to12306Login = !1, this.sync12306(0)), (this.yqdUpdate || this.toCashOut) && (this.yqdUpdate = !1, this.toCashOut = !1, this.fetchYqdData(1)), (this.dareTaskUpdate || this.toDareTask) && (this.dareTaskUpdate = !1, this.toDareTask = !1, this.updateTopTips()), this.isFetchedAll > -1 ? this.setFloatWin() : this.showTripPlanFlt())
    },
    onPageHide: function(t) {
      console.log("---待出行--onPageHide->", t), this.clearUseCarTimer(), (this.yqdRwInterId || this.toCashOut) && (this.yqdUpdate = !0), this.clearYqdRwTimer(), (this.dareTaskInterId || this.toDareTask) && (this.dareTaskUpdate = !0), this.clearDareTaskTimer(), b = this.data.showFloatWin, this.data.showNoresultPage || (0, o.evtTrack)("停留时长", "^停留时长^".concat(Date.now() - this.data.entryTime, "^")), this.hidePopup(), (0, l.notifyEmpty)("onPageHide", t)
    },
    onPullDownRefresh: function(t) {
      if (!this.hasPullDownRefreshing && 1 === t) {
        this.hasPullDownRefreshing = !0, this.fillPage();
        var e = "下拉刷新";
        (0, o.evtTrack)(e, "^".concat(e, "^"))
      }
    },
    fillPage: function() {
      var t = arguments,
        e = this;
      return i(a().mark((function r() {
        var i, s, c, l, h, u, d, p;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (i = t.length > 0 && void 0 !== t[0] ? t[0] : "", s = t.length > 1 && void 0 !== t[1] ? t[1] : "", c = e.continuesNextFetch(), l = T.orderTravelGlobal || {}, h = l.cardId, u = void 0 === h ? "" : h, c || "" !== u) {
                r.next = 5;
                break
              }
              return r.abrupt("return", void("changeTab" == s && (e.isFetchedAll > -1 ? e.setFloatWin() : e.showTripPlanFlt())));
            case 5:
              return "mayUpdate" == i && (e.hasPullDownRefreshing = !0), r.next = 8, e.fetchOrders();
            case 8:
              if (d = r.sent, S.remove(), e.fetchTopTips().then((function(t) {
                  t || d && e.fetchYqdData()
                })), d && e.getTopHtlAB(d), d && e.getBtmHtlAB(d), e.getTripPlanAB(), e.getFloatWinAB(), e.get12306(), !d) {
                r.next = 22;
                break
              }
              if (e.cdNum = d.cardCount || 0, e.cdNum > 0 && (0, o.evtTrack)("非空态页曝光", "^非空态页曝光^订单数量:".concat(e.cdNum, "^")), e.afterFetchOrderHandle(d), p = Date.now(), r.t0 = !e.locationFail, !r.t0) {
                r.next = 16;
                break
              }
              return r.next = 16, e.getLocation();
            case 16:
              (0, o.evtTrack)("强制定位耗时", "^强制定位耗时: ".concat(Date.now() - p, "^")), e.otherAsyncFetch(d).then((function(t) {
                if (e.isFetchedAll = 1, e.setFloatWin(), "" !== u) {
                  var r = 0,
                    a = wx.createSelectorQuery();
                  a.select("#orderComp >>> .mytrip >>> .trip-container").boundingClientRect(), a.exec((function(t) {
                    var e = n(t, 1)[0];
                    e && (r = e.top)
                  }));
                  var i = wx.createSelectorQuery();
                  i.selectAll("#orderComp >>> .mytrip >>> .card-order").boundingClientRect(), i.exec((function(t) {
                    var a = n(t, 1)[0];
                    if (a.length > 0) {
                      var i = null;
                      if (a.every((function(t, e) {
                          return t.id !== u || (i = e, !1)
                        })), a[i]) {
                        T.orderTravelGlobal.cardId = "";
                        var o = e.getCurRouteStr();
                        1 !== e.currentTab || "page/home/order/order" !== o && "page/home/ordernew/order" !== o || wx.pageScrollTo({
                          scrollTop: a[i].top - r + 14,
                          duration: 200
                        })
                      }
                    }
                  }))
                }
              })), (0, f.getTripCanvas)(e, "#tripCdCanvas"), e.startUseCarTimer(e.data.orderList || []), r.next = 23;
              break;
            case 22:
              e.startUseCarTimer([]), e.clearYqdRwTimer();
            case 23:
              setTimeout((function() {
                e.autoIpt12306()
              }), 500), e.sendLocTrack();
            case 24:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    autoIpt12306: function() {
      var t = wx.getStorageSync("to_travel_imp12306_day_fetched") || 0,
        e = t > 0 && this.isSameDay(t, Date.now());
      "A" != this.data.navToolsInAB || e || 1 == (wx.getStorageSync("to_travel_imp12306_switch") || 0) && this.sync12306(9);
      try {
        (0 == t || !e) && wx.setStorageSync("to_travel_imp12306_day_fetched", Date.now())
      } catch (t) {}
    },
    getLocation: function() {
      var t = this,
        e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return new Promise((function(r) {
        if (e && t.localInfo) return r(t.localInfo);
        var a = setTimeout((function() {
          r({})
        }), 2e3);
        (0, c._getLocation)().then((function(e) {
          t.localInfo = e || {}, clearTimeout(a), t.locationFail = !!t.localInfo.locationFail, r(t.localInfo)
        })).catch((function(t) {
          r({})
        }))
      }))
    },
    getFetchOrderReq: function() {
      var t, e = wx.tcUtil.getUser(),
        a = {
          aesOpenId: encodeURIComponent(e.aesOpenId),
          aesUnionId: encodeURIComponent(e.aesUnionId)
        };
      try {
        t = wx.getStorageSync("thirdOrderSwitch")
      } catch (e) {
        t = !1, (0, o.evtTrack)("第三方订单展示", "^获取缓存报错^")
      }
      return r(r({}, a), {}, {
        isOpenPrivacy: !!t
      })
    },
    fetchOrders: function() {
      var t = this,
        e = this.getFetchOrderReq();
      return new Promise((function(r, a) {
        (0, c._fetchData)(e, "/mytourapi/mytrip/newCardList").then((function(e) {
          if (!(e && e.groupInfoList && e.groupInfoList.length)) throw t.orderObj = e, new Error;
          t.orderObj = null;
          var a = t.data.showNoresultPage,
            n = e.groupInfoList,
            i = void 0 === n ? [] : n,
            s = e.extendData,
            u = void 0 === s ? {} : s,
            d = e.ablist,
            f = void 0 === d ? {} : d,
            p = e.hasCrossOrder,
            T = void 0 !== p && p,
            v = e.oneHotelOrder,
            g = void 0 !== v && v;
          t.abList = f, t.singleCd = T, t.singleHtl = g, t.setData({
            showNoresultPage: !1,
            isloading: !1,
            orderList: (0, h.progressOrders)(i),
            siglCd: T,
            pcPltf: (0, c.isPC)()
          }, (function() {
            t.pullDownFinish((function() {
              !a && (0, l.notify)("_update")
            }))
          }));
          var w = (0, c.compareVersion)("2.15.0") >= 0;
          (0, c.getDeviceOsInfo)().then((function(e) {
            var r = w && !("ohos" === e);
            t.setData({
              sysType: e,
              isShowAddCalenBtn: r
            }, (function() {
              (0, l.notify)("_upShowCalen", r)
            }))
          })), u && 1 == u.mpEntranceType && u.mpCommunityEntrance && u.mpCommunityEntrance.imgUrl ? (u.mpCommunityEntrance.mpSceneId = u.mpSceneId, t.setData({
            showCommunity: !0,
            mpCommunityEntrance: u.mpCommunityEntrance
          }), (0, o.evtTrack)("MP点位流量", "^MP点位流量^社群^".concat(t.getMpSceneStr(u.mpSceneId), "^")), (0, o.evtTrack)("底部banner曝光", "^底部banner曝光^".concat(t.cdNum || "", "^底部广告^").concat(u.mpCommunityEntrance.jumpUrl || "", "^"))) : (t.setData({
            showCommunity: !1,
            mpCommunityEntrance: {}
          }), (0, o.evtTrack)("MP点位流量", "^MP点位流量^MP广告^无^")), (0, o.addCalendarShow)(t.data.orderList, t.data.isShowAddCalenBtn), setTimeout((function() {
            t.sendTipTck()
          }), 300), r(e)
        })).catch((function(e) {
          e instanceof Error && t.orderObj && (e = t.orderObj, t.orderObj = null);
          var a = (e || {}).ablist,
            n = void 0 === a ? {} : a;
          t.abList = n, t.singleCd = !1, t.singleHtl = !1, t.getFeedsAB(e), t.fetchOrderFail(e), t.pullDownFinish((function() {
            (0, l.notifyEmpty)("onPullDownRefresh")
          })), (0, l.notifyEmpty)("onNavToolsAB", t.data.navToolsInAB), r(null)
        }))
      }))
    },
    setFloatWin: function() {
      var t = this;
      console.log("---当前场景值---\x3e", getApp().globalData.scene), (0, c.getDeviceOsInfo)().then((function(e) {
        "ios" == e || "android" == e ? t.displayFloatWin().then((function() {
          t.showTripPlanFlt()
        })) : t.showTripPlanFlt()
      }))
    },
    displayFloatWin: function() {
      var t = this;
      return new Promise((function(e) {
        "1019" == getApp().globalData.scene && !t.data.showNoresultPage && t.data.pageNavAB ? (0, p.getSwitchScreen)({
          activityId: "daichuxingqianbaofuchuang"
        }).then((function(r) {
          if (console.log("---getSwitchScreen--res->", r), r && r.isOpen) {
            var a = wx.getStorageSync("to_travel_float_win_show") || 0;
            if (a > 0 && Date.now() - a < 2592e5) return void e();
            if ("A" == t.data.floatWinAB) {
              var n = t.menuBtnRect || null,
                i = "376rpx";
              n && n.left > 0 && (i = n.left + n.width / 2 / 2 - t.tfpx(230) + "px"), b = !0, t.setData({
                showFloatWin: !0,
                showTpFloat: !1,
                lftDis: i
              }, (function() {
                wx.nextTick((function() {
                  t.setData({
                    isFwVisible: !0
                  })
                }))
              }));
              try {
                wx.setStorageSync("to_travel_float_win_show", Date.now())
              } catch (t) {}
              k = setInterval((function() {
                x += 1e3
              }), 1e3), C = setTimeout((function() {
                t.setData({
                  isFwVisible: !1
                }), setTimeout((function() {
                  t.setData({
                    showFloatWin: !1
                  }), t.closeFWTimer(), (0, o.evtTrack)("浮窗引导", "^动作:自动关闭^时间:8000^系统:".concat(t.data.sysType || "", "^"), "关闭", "钱包进浮窗")
                }), 500), clearInterval(k)
              }), 7500), (0, o.evtTrack)("浮窗引导", "^展示时机:频道停留^系统:".concat(t.data.sysType || "", "^"), "曝光", "钱包进浮窗")
            } else {
              try {
                wx.setStorageSync("to_travel_float_win_show", Date.now())
              } catch (t) {}
              e()
            }(0, o.evtTrack)("实验分流", "^实验分组:".concat(t.data.floatWinAB, "^系统:").concat(t.data.sysType || "", "^"), "曝光", "钱包进浮窗")
          } else e();
          (0, o.evtTrack)("切屏方法", "^结果:".concat(r && r.isOpen || !1, "^系统:").concat(t.data.sysType || "", "^"), "曝光", "钱包进浮窗")
        })) : e()
      }))
    },
    closeFWTimer: function() {
      C && (clearTimeout(C), C = null), k && (clearInterval(k), k = null), x = 0
    },
    hideFltWin: function() {
      var t = this;
      this.setData({
        isFwVisible: !1
      }), setTimeout((function() {
        t.setData({
          showFloatWin: !1
        }), t.closeFWTimer()
      }), 500), (0, o.evtTrack)("浮窗引导", "^动作:主动关闭^时间:".concat(x, "^系统:").concat(this.data.sysType || "", "^"), "关闭", "钱包进浮窗")
    },
    sendLocTrack: function() {
      var t = this;
      wx.getSetting({
        success: function(e) {
          e.authSetting["scope.userLocation"] ? (0, o.userLocation)(!0, t.localInfo) : (0, o.userLocation)(!1, t.localInfo)
        }
      })
    },
    afterFetchOrderHandle: function(t) {
      try {
        this.generateLocker(), (0, l.clearEmptyInstance)(), this.cardCount = t.cardCount, (0, o.indexShow)(t), (0, o.cardShow)(t), this.listenToCaptureScreen()
      } catch (t) {}
    },
    otherAsyncFetch: function() {
      var t = arguments,
        e = this;
      return i(a().mark((function r() {
        var n, i, o, s, c, l, h, u;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return n = t.length > 0 && void 0 !== t[0] ? t[0] : {}, i = e.fetchButtons(), o = e.fetchCross(n), s = e.fetchNewCross(n), c = e.fetchHuixingCross(n), l = e.fetchFooter(), h = e.fetchCarSeries(), u = e.fetchHotelSeries(), r.abrupt("return", Promise.all([i, c, o, s, l, h, u]));
            case 3:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    fetchOrderFail: function() {
      var t = this;
      wx.hideShareMenu(), this.setData({
        showNoresultPage: !0,
        isloading: !1,
        orderList: []
      }), setTimeout((function() {
        1 == t.currentTab && t.sendTipTck()
      }), 300), this.stayDcx || this.changeShowService({})
    },
    changeShowService: function(t) {
      t.detail = {}, this.triggerEvent("afterquerytrip", t, {
        bubbles: !0
      })
    },
    continuesNextFetch: function() {
      if (this.hasPullDownRefreshing) return !0;
      if (this.cancleContinuesByBack) return this.cancleContinuesByBack = !1, !1;
      var t = (isNaN(6e4), 6e4),
        e = this.fetchLocker,
        r = e && "number" == typeof parseInt(e),
        a = (new Date).getTime();
      return (!r || a - parseInt(e) >= t) && (this.generateLocker(), !0)
    },
    generateLocker: function() {
      this.fetchLocker = "".concat((new Date).getTime(), "_locker")
    },
    pullDownFinish: function(t) {
      if (wx.stopPullDownRefresh(), this.hasPullDownRefreshing) {
        var e = (T.orderTravelGlobal || {}).cardId;
        "" === (void 0 === e ? "" : e) && (this.refreshUseCar ? (this.refreshUseCar = !1, wx.showToast({
          title: "订单发生改派，已为您分配新司机",
          icon: "none",
          duration: 3e3
        })) : this.notRefreshToast ? this.notRefreshToast = !1 : wx.showToast({
          title: "更新成功",
          icon: "success",
          duration: 1e3
        })), t && t.call(this), this.hasPullDownRefreshing = !1
      }
    },
    showTripModal: function(t) {
      var e = t || {},
        a = e.buttonType,
        n = e.modalData;
      if (a && n) {
        var i = {
          modalData: n
        };
        Object.assign(i, {
          windowStopTransfer: {
            showStopTransfer: !0
          },
          windowFlightInfoShow: {
            showFlightInfo: !0
          },
          windowSharePanelShow: {
            showSharePanel: !0
          }
        } [a] || {}), console.log(i), this.setData(r({}, i)), this.clearUseCarTimer()
      }
    },
    btnTransferClose: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (this.data.showFlightInfo) {
        var e = this.data.modalData.popType,
          r = void 0 === e ? "" : e;
        "1" == r ? (0, o.evtTrack)("经停弹框", "^关闭^经停弹框^") : "2" == r ? (0, o.evtTrack)("值机柜台弹框", "^关闭^值机柜台弹框^") : "3" == r && (0, o.evtTrack)("乘客弹框", "^关闭^乘客弹框^")
      }
      if (this.data.showSharePanel) try {
        var a = t || {},
          n = a.currentTarget.dataset,
          i = n.shareid,
          s = n.pj,
          c = n.opt;
        if (i) {
          var l = (0, f.getShMoneyState)();
          (0, o.evtTrack)("分享行程弹窗点击", "^项目名称:".concat(s, "^方式:").concat(c, "^是否有活动:").concat(l ? "是" : "否", "^关闭^").concat(i, "^ab实验分流版本:A^"))
        }
      } catch (t) {}
      this.setData({
        showStopTransfer: !1,
        showFlightInfo: !1,
        showSharePanel: !1,
        canScroll: !1,
        modalData: {}
      }), this.startUseCarTimer(this.data.orderList)
    },
    cancelBackReLoad: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      this.cancleContinuesByBack = t
    },
    updateTopTips: function() {
      var t = this;
      this.fetchTopTips(1).then((function(e) {
        !e && !t.data.showNoresultPage && t.fetchYqdData()
      }))
    },
    fetchTopTips: function(t) {
      var e = this;
      return new Promise((function(r) {
        var a = e.getFetchOrderReq();
        (0, c._fetchData)(a, "/mytourapi/mytrip/toptips").then((function(a) {
          if (a && (1 == a.tipType || 1 != a.tipType && (a.imageUrl || a.showText))) {
            if (1 == a.tipType)
              if (1 != a.taskStatus)
                if (a.countDownSeconds > 0) {
                  var n = 1e3 * a.countDownSeconds;
                  e.setData({
                    topTip: a,
                    dareTaskTimeStr: e.calCdStr(n)
                  }), e.dealDareTaskCountDown(n - 1e3)
                } else e.setData({
                  topTip: null,
                  dareTaskTimeStr: ""
                });
            else e.setData({
              topTip: a
            });
            else e.setData({
              topTip: a
            });
            try {
              var i = "";
              1 == a.tipType && a.textList && a.textList.forEach((function(t) {
                i += t.text
              }));
              var o = 1 == a.tipType ? i : a.showText || "";
              w = {
                lab: "顶部tip曝光",
                val: "^tip曝光^场景ID:".concat(a.sceneId || "", "^人群名称:").concat(a.crowd || "", "^标题:").concat(o, "^按钮名称:").concat(a.btnText || "", "^")
              }, 1 == t && 1 == a.tipType && e.sendTipTck()
            } catch (t) {}
          } else e.setData({
            topTip: null
          });
          e.data.topTip || e.clearDareTaskTimer(), r(e.data.topTip && 1 == e.data.topTip.tipType || !1)
        })).catch((function(t) {
          e.setData({
            topTip: null
          }), e.clearDareTaskTimer(), r(!1)
        }))
      }))
    },
    fetchGetTask: function(t) {
      var e = this;
      (0, c._fetchData)({
        taskId: t
      }, "/mytourapi/mytrip/receiveTask").then((function(t) {
        t && t.taskUrl ? (e.openUrl({
          jumpUrl: t.taskUrl
        }), e.toDareTask = !0) : e.updateTopTips()
      })).catch((function(t) {
        wx.showToast({
          title: "任务领取失败，换个时间试试吧~",
          icon: "none"
        })
      }))
    },
    sendTipTck: function() {
      w && ((0, o.evtTrack)(w.lab, w.val, this.data.showNoresultPage ? "行程空态页面" : "行程助手首页焕新"), w = null)
    },
    topTipsClick: function() {
      var t = (this.data || {}).topTip;
      if (t) {
        var e = t.jumpUrl,
          r = t.appId,
          a = t.showText,
          n = t.crowd,
          i = t.sceneId,
          s = t.taskStatus,
          c = t.taskId,
          l = t.taskUrl,
          h = t.textList,
          u = t.tipType,
          d = t.btnText;
        1 == u ? 1 == s ? c ? this.fetchGetTask(c) : wx.showToast({
          title: "任务领取失败，换个时间试试吧!",
          icon: "none"
        }) : l && (this.openUrl({
          jumpUrl: l
        }), this.toDareTask = !0) : (e || r) && this.openUrl({
          jumpUrl: e,
          appId: r
        });
        try {
          var f = "";
          1 == u && h && h.forEach((function(t) {
            f += t.text
          })), (0, o.evtTrack)("顶部tip点击", "^tip点击^场景ID:".concat(i || "", "^人群名称:").concat(n || "", "^标题:").concat(1 == u ? f : a || "", "^按钮名称:").concat(d || "", "^"), this.data.showNoresultPage ? "行程空态页面" : "行程助手首页焕新")
        } catch (t) {}
      }
    },
    fetchFooter: function() {
      var t = this;
      return i(a().mark((function e() {
        var r, n, i, s;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, r = t.getFetchOrderReq(), e.next = 4, (0, c._fetchData)(r, "/mytourcross/cross/footprint");
            case 4:
              if (e.t0 = e.sent, e.t0) {
                e.next = 7;
                break
              }
              e.t0 = {};
            case 7:
              if (n = e.t0, (i = n.EntranceInfoList) && i.length) {
                e.next = 11;
                break
              }
              return e.abrupt("return", Promise.resolve({}));
            case 11:
              return i.length && (i = i.filter((function(t) {
                return !!t.EntranceText && "1" === t.IsShowEntrance
              }))), i.length > 4 && (i.length = 4), s = i.length, e.abrupt("return", (s > 2 && s % 2 == 1 && (i.length = s - 1), i.length < 2 && (i.length = 0), t.setData({
                footerList: i
              }), (0, o.bottomShow)(i, t.cdNum), Promise.resolve(i)));
            case 16:
              e.prev = 16, e.t1 = e.catch(0);
            case 18:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [0, 16]
        ])
      })))()
    },
    checkFooterEntrance: function(t) {
      var e = t.currentTarget.dataset.item,
        r = e || {},
        a = r.EntranceUrl,
        n = r.appId;
      (a || n) && this.openUrl({
        jumpUrl: a,
        appId: n,
        isNewPageCanShare: !0
      }), (0, o.bottomClick)(e, this.cdNum)
    },
    getMpSceneStr: function(t) {
      return 1 == t ? "火新" : 2 == t ? "机新" : "兜底"
    },
    communityClick: function() {
      var t = this.data.mpCommunityEntrance,
        e = t.appId,
        r = t.jumpUrl,
        a = t.mpSceneId;
      r && ((0, o.evtTrack)("MP点位点击", "^MP点位点击^社群^".concat(this.getMpSceneStr(a), "^")), this.openUrl({
        jumpUrl: r,
        appId: e
      }), (0, o.evtTrack)("底部banner点击", "^底部banner点击^".concat(this.cdNum || "", "^底部广告^").concat(r || "", "^")))
    },
    _alreadyButtons: !1,
    fetchButtons: function() {
      var t = this;
      return i(a().mark((function e() {
        var n, i, o, s, h;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = wx.tcUtil.getUser(), delete(i = r({}, {
                secToken: n.sectoken,
                aesOpenId: encodeURIComponent(n.aesOpenId),
                aesUnionId: encodeURIComponent(n.aesUnionId)
              })).secToken, e.prev = 3, e.next = 6, (0, c._fetchData)(i, "/mytourapi/mytrip/btnlist");
            case 6:
              if (e.t0 = e.sent, e.t0) {
                e.next = 9;
                break
              }
              e.t0 = {};
            case 9:
              if (o = e.t0, s = o.buttonListAll, (h = void 0 === s ? [] : s) && h.length) {
                e.next = 16;
                break
              }
              if (!t._alreadyButtons) {
                e.next = 15;
                break
              }
              throw new Error;
            case 15:
              return e.abrupt("return", Promise.resolve({}));
            case 16:
              return e.abrupt("return", (t._alreadyButtons = !0, h.forEach((function(t) {
                var e = (0, l.getIndexForKey)(t.cardUniqueKey);
                (0, l.notify)("_updateButtons", t, e)
              })), Promise.resolve({
                buttonListAll: h
              })));
            case 19:
              e.prev = 19, e.t1 = e.catch(3), t._alreadyButtons && (0, l.notify)("_fetchSyncDataFail", "button"), t._alreadyButtons = !1;
            case 22:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [3, 19]
        ])
      })))()
    },
    _alreadyCarSeries: !1,
    fetchCarSeries: function() {
      var t = this;
      return i(a().mark((function e() {
        var r, n;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, (0, c._fetchData)("", "/mytourcross/cross/jointcar");
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              if (!(r = e.t0) || !r.cardUniqueKey) {
                e.next = 13;
                break
              }
              t._alreadyCarSeries = !0, n = (0, l.getIndexForKey)(r.cardUniqueKey), (0, l.notify)("_updateCarSeries", r, n), e.next = 15;
              break;
            case 13:
              if (!t._alreadyCarSeries) {
                e.next = 15;
                break
              }
              throw new Error;
            case 15:
              e.next = 20;
              break;
            case 17:
              e.prev = 17, e.t1 = e.catch(0), t._alreadyCarSeries && (0, l.notify)("_fetchSyncDataFail", "carSeries"), t._alreadyCarSeries = !1;
            case 20:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [0, 17]
        ])
      })))()
    },
    _alreadyHotelSeries: !1,
    fetchHotelSeries: function() {
      var t = this;
      return i(a().mark((function e() {
        var r, n;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, (0, c._fetchData)("", "/mytourcross/cross/jointhotel");
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              if (!(r = e.t0) || !r.cardUniqueKey) {
                e.next = 13;
                break
              }
              t._alreadyHotelSeries = !0, n = (0, l.getIndexForKey)(r.cardUniqueKey), (0, l.notify)("_updateHotelSeries", r, n), e.next = 15;
              break;
            case 13:
              if (!t._alreadyHotelSeries) {
                e.next = 15;
                break
              }
              throw new Error;
            case 15:
              e.next = 20;
              break;
            case 17:
              e.prev = 17, e.t1 = e.catch(0), t._alreadyHotelSeries && (0, l.notify)("_fetchSyncDataFail", "hotelSeries"), t._alreadyHotelSeries = !1;
            case 20:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [0, 17]
        ])
      })))()
    },
    _alreadyCross: !1,
    fetchCross: function(t) {
      var e = this;
      return i(a().mark((function r() {
        var n, i, o, s, u, d, f;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (n = (t || {}).hasCrossOrder, (i = void 0 !== n && n) || (0, l.notify)("_fetchSyncDataFail", "newcross"), !i && !e.isSingleHx(t)) {
                r.next = 3;
                break
              }
              return r.abrupt("return", Promise.resolve({}));
            case 3:
              return e.setData({
                crTabs: [],
                crTabsOri: []
              }), r.prev = 4, r.next = 7, (0, c._fetchData)("", "/mytourapi/mytrip/crosslist");
            case 7:
              if (r.t0 = r.sent, r.t0) {
                r.next = 10;
                break
              }
              r.t0 = {};
            case 10:
              if (o = r.t0, s = o.crossListAll, u = void 0 === s ? [] : s, d = o.cardNumConfig, u && u.length) {
                r.next = 18;
                break
              }
              if (!e._alreadyCross) {
                r.next = 17;
                break
              }
              throw new Error;
            case 17:
              return r.abrupt("return", Promise.resolve({}));
            case 18:
              return d = Number(d), e._alreadyCross = !0, 9999, f = null, r.abrupt("return", (Number(e.cardCount) < d && (f = u.reduce((function(t, e) {
                return Math.min(t, e.crossList.length ? (0, h.getKey2CardNo)(e.cardUniqueKey) : 9999)
              }), 9999)), u.forEach((function(t) {
                var e = (0, l.getIndexForKey)(t.cardUniqueKey);
                (0, l.notify)("_updateCross", {
                  cross: t,
                  defaultPickup: f
                }, e)
              })), Promise.resolve({
                crossListAll: u,
                cardNumConfig: d
              })));
            case 24:
              r.prev = 24, r.t1 = r.catch(4), e._alreadyCross && (0, l.notify)("_fetchSyncDataFail", "cross"), e._alreadyCross = !1;
            case 27:
            case "end":
              return r.stop()
          }
        }), r, null, [
          [4, 24]
        ])
      })))()
    },
    _alreadyNewCross: !1,
    fetchNewCross: function(t) {
      var e = this;
      return i(a().mark((function r() {
        var n, i;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (n = (t || {}).hasCrossOrder, void 0 !== n && n) {
                r.next = 3;
                break
              }
              return r.abrupt("return", Promise.resolve({}));
            case 3:
              return (0, l.notify)("_fetchSyncDataFail", "cross"), e.fetchNewCross2(), r.prev = 4, r.next = 7, (0, c._fetchData)("", "/mytourcross/cross/getBottomTravelCrossList");
            case 7:
              if (r.t0 = r.sent, r.t0) {
                r.next = 10;
                break
              }
              r.t0 = [];
            case 10:
              if (!(i = r.t0) || !i.length) {
                r.next = 13;
                break
              }
              return r.abrupt("return", (e._alreadyNewCross = !0, (0, l.notify)("_updateNewCross", {
                ls: i
              }), Promise.resolve({})));
            case 13:
              if (!e._alreadyNewCross) {
                r.next = 15;
                break
              }
              throw new Error;
            case 15:
              return r.abrupt("return", Promise.resolve({}));
            case 18:
              r.prev = 18, r.t1 = r.catch(4), e._alreadyNewCross && (0, l.notify)("_fetchSyncDataFail", "newcross"), e._alreadyNewCross = !1;
            case 21:
            case "end":
              return r.stop()
          }
        }), r, null, [
          [4, 18]
        ])
      })))()
    },
    fetchNewCross2: function() {
      var t = this;
      return i(a().mark((function e() {
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              (0, c._fetchData)("", "/mytourcross/cross/getTopTravelCrossListNew").then((function(e) {
                var r = e || [];
                if (r && r.length) {
                  r.forEach((function(t) {
                    t && t.recommendList && t.recommendList.length && (t.rc = t.recommendList[0])
                  })), r = r.filter((function(t) {
                    return t.rc
                  })), t.setData({
                    crTabs: r || [],
                    crTabsOri: r || [],
                    crCurtTab: 0,
                    crObj: r[0]
                  }), S.trigger();
                  try {
                    var a = t.data.orderList[0].cardList[0];
                    r.forEach((function(e, r) {
                      var n = t.getCrAttr(e) || {},
                        i = n.yw,
                        s = n.type,
                        c = n.tit,
                        l = n.subTit;
                      (0, o.crNewShow)(a, i, s, c, l, r + 1, "", "", "", -1), 0 == r && (0, o.crNewRealShow)(a, i, s, c, l, 1, "", "默认", -1)
                    }))
                  } catch (e) {}
                } else t.setData({
                  crTabs: [],
                  crTabsOri: []
                }), S.trigger();
                return Promise.resolve({})
              })).catch((function(e) {
                return t.setData({
                  crTabs: [],
                  crTabsOri: []
                }), S.trigger(), Promise.resolve({})
              }));
            case 1:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    },
    fetchHuixingCross: function(t) {
      var e = this;
      if (!this.isSingleHx(t)) return Promise.resolve({});
      (0, c._fetchData)("", "/mytourcross/cross/getTopTravelCrossListNew").then((function(t) {
        var r = t || [];
        if (r && r.length) {
          r.forEach((function(t) {
            t && t.recommendList && t.recommendList.length && (t.rc = t.recommendList[0])
          })), r = r.filter((function(t) {
            return t.rc
          })), e.setData({
            crTabs: r || [],
            crTabsOri: r || [],
            crCurtTab: 0,
            crObj: r[0]
          });
          try {
            var a = e.data.orderList[0].cardList[0];
            r.forEach((function(t, r) {
              var n = e.getCrAttr(t) || {},
                i = n.yw,
                s = n.type,
                c = n.tit,
                l = n.subTit;
              (0, o.crNewShow)(a, i, s, c, l, r + 1, "", "", "", -1), 0 == r && (0, o.crNewRealShow)(a, i, s, c, l, 1, "", "默认", -1)
            }))
          } catch (t) {}
        } else e.setData({
          crTabs: [],
          crTabsOri: []
        });
        return Promise.resolve({})
      })).catch((function(t) {
        return e.setData({
          crTabs: [],
          crTabsOri: []
        }), Promise.resolve({})
      }))
    },
    isSingleHx: function(t) {
      try {
        var e = (t || {}).cardCount,
          r = (this.data.orderList || [])[0].cardList[0];
        return 1 == e && "huixing" == r.projectTag
      } catch (t) {
        return !1
      }
    },
    getBkAB: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        r = e || {},
        a = r.ablist,
        n = void 0 === a ? null : a;
      return !n && (n = this.abList), n && n[t] ? n[t] : "Z"
    },
    listenToCaptureScreen: function() {
      var t = this;
      return new Promise((function(e, r) {
        try {
          wx.tcUtil.offUserCaptureScreen(), wx.tcUtil.onUserCaptureScreen((function(r) {
            var a = t.getCurRouteStr();
            if (("page/home/order/order" == a || "page/home/ordernew/order" == a) && a.indexOf(t.data.initype) > -1 && 1 == t.currentTab) {
              if (t.singleCd || t.singleHtl) try {
                var n = t.data.orderList[0].cardList[0],
                  i = (0, l.getIndexForKey)(n.journeyCardUniqueKey);
                if (t.singleCd) {
                  var s = (0, l.obtainDep)(i);
                  s && s.length && s.forEach((function(t) {
                    var e = wx.tcUtil.get(t, "data.buttonList", []).find((function(t) {
                      return "分享行程" == t.butText
                    }));
                    e && (e.optMode = "capture", (0, l.notify)("btnClickForFuncArea", {
                      target: {
                        dataset: {
                          detail: e
                        }
                      },
                      currentTarget: {
                        dataset: {
                          detail: e
                        }
                      }
                    }, i))
                  }))
                }
                if (t.singleHtl) {
                  var c = {
                    buttonId: "2",
                    butText: "分享行程",
                    optMode: "capture"
                  };
                  (0, l.notify)("btnClickForFuncArea", {
                    target: {
                      dataset: {
                        detail: c
                      }
                    },
                    currentTarget: {
                      dataset: {
                        detail: c
                      }
                    }
                  }, i)
                }
              } catch (t) {
                console.log("capture err >>>", t)
              }(0, o.evtTrack)("待出行截屏", "^截屏^".concat(a || "", "^单机火:").concat(t.singleCd, "^单酒店:").concat(t.singleHtl, "^"))
            }
            e(r), (0, o.evtTrack)("截屏", "^截屏^")
          }))
        } catch (e) {
          r(e)
        }
      }))
    },
    onShareAppMessage: function(t) {
      console.log("---onShareAppMessage---\x3e", t);
      var e = t || {},
        r = e.tab,
        a = e.target.dataset,
        n = a.shareid,
        i = a.shmny,
        o = a.imgurl,
        s = a.opt,
        c = a.pj;
      if (1 != r) return null;
      if (!n) return wx.showToast({
        title: "行程分享失败，请稍后再试！",
        icon: "none"
      }), null;
      var l = !!i,
        h = "";
      l && ((0, f.becomeRecommender)(), h = (0, f.getShareKey)());
      var u;
      u = "jiudian" == c ? "截屏分享" == s ? "2000257357" : "2000257356" : "截屏分享" == s ? "2000257381" : "2000140194";
      var d = "/page/home/webview/webview?src=".concat(encodeURIComponent("https://wx.17u.cn/trip/scene/travelmap/sharetrip?tripshareid=".concat(n, "&shareKey=").concat(h, "&refid=").concat(u)), "&needwrap=1&isRdUserId=1&hideShare=1"),
        p = l ? "快来关注我的行程轨迹吧~最高送你¥666出行券包!" : "快来关注我的行程轨迹吧~";
      return console.log("---shareURL---\x3e", p, d), {
        title: p,
        path: d,
        imageUrl: o || "https://pic5.40017.cn/i/ori/1tnGxqMu63u.jpg"
      }
    },
    reloadOrderInfos: function() {
      var t = this;
      return i(a().mark((function e() {
        var r, n, i, s, c, l, h;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = getApp(), n = (r || {}).orderTravelGlobal || {}, i = n.refid, s = n.channel, c = n.isRefresh, l = n.cardId, h = void 0 === l ? "" : l, e.t0 = c || "" !== h, !e.t0) {
                e.next = 13;
                break
              }
              if (e.t1 = t.hasLoaded, !e.t1) {
                e.next = 10;
                break
              }
              return "" === h && wx.pageScrollTo({
                scrollTop: 0,
                duration: 0
              }), t.hasPullDownRefreshing = !0, e.next = 10, t.fillPage();
            case 10:
              c && (r.orderTravelGlobal = {}), r.orderTravelGlobal.cardId = h, (0, o.evtTrack)("项目详情返回刷新", "^刷新曝光^".concat(s, "^").concat(i, "^").concat(t.cardCount, "^"));
            case 13:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    },
    hidePopup: function() {
      this.setData({
        showTpFloat: !1
      })
    },
    showTripPlanFlt: function() {
      var t = this.data.orderList;
      if (t && t.length) {
        var e = wx.getStorageSync("to_travel_trip_plan_float") || 0,
          r = this.isSameDay(e, Date.now());
        if (!e || !r) {
          this.data.showFloatWin || b ? this.setData({
            showTpFloat: !1
          }) : this.setData({
            showTpFloat: !0
          });
          try {
            (0, o.evtTrack)("我的行程引导浮层曝光", "^我的行程引导浮层:曝光^文案:".concat(1 == this.data.hasTpLs ? "查看我的行程攻略" : this.data.newTipCity ? "创建" + this.data.newTipCity + "2日游攻略" : "创建我的行程攻略", "^"))
          } catch (t) {}
        }
      } else this.setData({
        showTpFloat: !1
      })
    },
    hideTpFlt: function() {
      this.setData({
        showTpFloat: !1
      });
      try {
        wx.setStorageSync("to_travel_trip_plan_float", Date.now())
      } catch (t) {}
      try {
        (0, o.evtTrack)("我的行程引导浮层关闭", "^我的行程引导浮层:关闭^文案:".concat(1 == this.data.hasTpLs ? "查看我的行程攻略" : this.data.newTipCity ? "创建" + this.data.newTipCity + "2日游攻略" : "创建我的行程攻略", "^"))
      } catch (t) {}
    },
    isSameDay: function(t, e) {
      var r = new Date(t),
        a = new Date(e);
      return r.setHours(0, 0, 0, 0) == a.setHours(0, 0, 0, 0)
    },
    checkUseCarUpdate: function(t, e) {
      return i(a().mark((function r() {
        var n, i;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return r.prev = 0, n = {
                orderNoList: t || []
              }, r.next = 4, (0, c._fetchData)(n, "/mytourapi/mytrip/driverinfo");
            case 4:
              if (r.t0 = r.sent, r.t0) {
                r.next = 7;
                break
              }
              r.t0 = {};
            case 7:
              i = r.t0, e && e(i), r.next = 14;
              break;
            case 11:
              r.prev = 11, r.t1 = r.catch(0), e && e(null);
            case 14:
            case "end":
              return r.stop()
          }
        }), r, null, [
          [0, 11]
        ])
      })))()
    },
    startUseCarTimer: function(t) {
      var e = this;
      this.clearUseCarTimer();
      var r = !1,
        a = [],
        n = {};
      t && t.length > 0 && t.forEach((function(t) {
        var e = (t || {}).cardList;
        e && e.length > 0 && e.forEach((function(t) {
          var e = t || {},
            i = e.actureProjectTag,
            o = e.orderSerialId,
            s = e.orderText,
            c = e.extendData,
            l = (void 0 === c ? {} : c).plateNumber;
          t && "yongche" == i && "行程中" != s && "派车中" != s && (r = !0, a.push(o), n[o] = l || "")
        }))
      })), r && (v = setInterval((function() {
        var t = e.getCurRouteStr();
        1 != e.currentTab || "page/home/order/order" != t && "page/home/ordernew/order" != t ? e.clearUseCarTimer() : a && a.length > 0 && e.checkUseCarUpdate(a, (function(r) {
          var a = (r || {}).driverInfoList,
            i = !1,
            o = !1;
          if (a && a.length > 0)
            for (var s = 0; s < a.length; s++) {
              var c = a[s] || {},
                l = c.orderNo,
                h = c.plateNumber,
                u = c.statusName,
                d = l ? n[l] : "";
              u && "已取消" === u ? o = !0 : h && d && h != d && (i = !0)
            }
          return !i || 1 != e.currentTab || "page/home/order/order" != t && "page/home/ordernew/order" != t ? !o || 1 != e.currentTab || "page/home/order/order" != t && "page/home/ordernew/order" != t ? void 0 : (e.clearUseCarTimer(), void e.onPullDownRefresh(e.currentTab)) : (e.refreshUseCar = !0, void e.onPullDownRefresh(e.currentTab))
        }))
      }), 15e3))
    },
    clearUseCarTimer: function() {
      v && (clearInterval(v), v = null)
    },
    getPos: function(t) {
      return t = "#orderComp >>> " + t, new Promise((function(e) {
        wx.createSelectorQuery().select(t).boundingClientRect((function(t) {
          e(t)
        })).exec()
      }))
    },
    chgeCrTab: function(t) {
      var e = t.currentTarget,
        r = (void 0 === e ? {} : e).dataset,
        a = void 0 === r ? {} : r,
        n = a.itm,
        i = a.idx;
      if (this.data.crCurtTab != i) {
        n && i >= 0 && (this.setData({
          crCurtTab: i,
          crObj: n
        }), this.scrollToCenter(i));
        try {
          var s = this.data.orderList[0].cardList[0],
            c = this.getCrAttr(n) || {},
            l = c.yw,
            h = c.type,
            u = c.tit,
            d = c.subTit,
            f = n.rc && n.rc.rightsList && n.rc.rightsList[0] || "",
            p = n.rc && n.rc.taskMode;
          (0, o.crNewRealShow)(s, l, h, u, d, this.data.crCurtTab + 1, f, "手动", p)
        } catch (t) {}
      }
    },
    chgeCrCont: function(t) {
      var e = this.data.crObj;
      if (e && e.rc) {
        var r = e.rc.btnUrl;
        r && this.openUrl({
          jumpUrl: r
        })
      }
      try {
        var a = this.data.orderList[0].cardList[0],
          n = this.getCrAttr(e) || {},
          i = n.yw,
          s = n.type,
          c = n.tit,
          l = n.subTit,
          h = e.rc && e.rc.rightsList && e.rc.rightsList[0] || "",
          u = e.rc && e.rc.amount || "",
          d = e.rc && e.rc.frontAmount || "",
          f = e.rc && e.rc.taskMode;
        (0, o.crNewClick)(a, i, s, c, l, this.data.crCurtTab + 1, h, u, d, f)
      } catch (t) {}
    },
    getCrAttr: function(t) {
      var e = "",
        r = "";
      return "909" == t.entranceType ? (e = "业务1016", r = "度假单品") : (e = "业务".concat(t.entranceType), r = "".concat(t.entranceName, "入口")), {
        yw: e,
        type: r,
        tit: t.rc.mainTitle,
        subTit: t.rc.subTitle
      }
    },
    scrollToCenter: function(t) {
      var e = this;
      return i(a().mark((function r() {
        var n, i, o, s;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (r.prev = 0, !(e.data.crTabs.length < 5)) {
                r.next = 3;
                break
              }
              return r.abrupt("return");
            case 3:
              if (n = 0, !(t > 0)) {
                r.next = 14;
                break
              }
              i = 0;
            case 6:
              if (!(i < t)) {
                r.next = 14;
                break
              }
              return r.t0 = n, r.next = 10, e.getPos(".mytrip >>> #cr_tab_".concat(i));
            case 10:
              n = r.t0 += r.sent.width;
            case 11:
              i++, r.next = 6;
              break;
            case 14:
              return r.next = 16, e.getPos(".mytrip >>> #cr_tab_".concat(t));
            case 16:
              o = r.sent.width, s = n - e.tfpx(710) / 2 + o / 2, e.setData({
                crTabLeft: s
              }), r.next = 24;
              break;
            case 21:
              r.prev = 21, r.t1 = r.catch(0), console.log("err>>>", r.t1);
            case 24:
            case "end":
              return r.stop()
          }
        }), r, null, [
          [0, 21]
        ])
      })))()
    },
    fetchYqdData: function(t) {
      var e = this,
        r = this.getFetchOrderReq();
      (0, c._fetchData)(r, "/mytourcross/cross/getTopTravelCrossListTemp").then((function(r) {
        e.handleYqdRes(r, t)
      })).catch((function(r) {
        e.handleYqdRes(null, t)
      }))
    },
    handleYqdRes: function(t, e) {
      var r = this;
      this.singleCd ? 1 == e ? this.handleYqdData(t) : S.listen((function() {
        r.handleYqdData(t)
      })) : this.handleYqdData(t)
    },
    handleYqdData: function(t) {
      var r = this,
        a = t || {},
        n = a.startingList,
        i = void 0 === n ? [] : n,
        s = a.awardList,
        c = void 0 === s ? [] : s;
      if (t && (i.length > 0 || c.length > 0)) {
        if (this.singleCd)
          if (i.length > 0 && (i.forEach((function(t) {
              t && t.recommendList && t.recommendList.length && (t.rc = t.recommendList[0])
            })), i = i.filter((function(t) {
              return t.rc
            }))), i.length > 0) {
            var l;
            i.forEach((function(t) {
              var e = t.rc;
              e && e.mainTitle && e.mainTitle.length > 10 && (t.rc.mt30 = !0)
            }));
            var h = this.data.crTabsOri || [];
            if ((h = JSON.parse(JSON.stringify(h))).length) {
              var u = i.some((function(t) {
                  return "租车" == t.entranceName
                })),
                d = h.some((function(t) {
                  return "租车" == t.entranceName
                }));
              if (u && d) {
                var f = h.findIndex((function(t) {
                  return "租车" == t.entranceName
                }));
                f > -1 && (h.splice(f, 1), (0, o.evtTrack)("头部服务卡片删除租车", "^头部服务卡片删除租车^"))
              }
              var p = i.some((function(t) {
                  return "酒店" == t.entranceName
                })),
                T = h.some((function(t) {
                  return "酒店" == t.entranceName
                }));
              if (p && T) {
                var v = h.findIndex((function(t) {
                  return "酒店" == t.entranceName
                }));
                v > -1 && (h.splice(v, 1), (0, o.evtTrack)("头部服务卡片删除酒店", "^头部服务卡片删除酒店^"))
              }
            }(l = h).unshift.apply(l, e(i)), this.setData({
              crTabs: h,
              crCurtTab: 0,
              crObj: h[0]
            });
            var g = i[0].rc;
            g && g.countDownSeconds > 0 && this.handleYQDRwCountDown(1e3 * g.countDownSeconds);
            try {
              var w = this.data.orderList[0].cardList[0];
              i.forEach((function(t, e) {
                var a = r.getCrAttr(t) || {},
                  n = a.yw,
                  i = a.type,
                  s = a.tit,
                  c = a.subTit,
                  l = t.rc && t.rc.rightsList && t.rc.rightsList[0] || "",
                  h = t.rc && t.rc.amount || "",
                  u = t.rc && t.rc.frontAmount || "",
                  d = t && t.rc && t.rc.taskMode;
                (0, o.crNewShow)(w, n, i, s, c, e + 1, l, h, u, d), 0 == e && (0, o.crNewRealShow)(w, n, i, s, c, 1, l, "默认", d)
              }))
            } catch (t) {}
          } else {
            this.clearYqdRwTimer();
            var m = this.data.crTabsOri || [];
            this.setData({
              yqdRwStr: "",
              crTabs: m,
              crCurtTab: 0,
              crObj: m && m.length ? m[0] : null
            })
          }
        else {
          this.clearYqdRwTimer();
          var y = this.data.crTabsOri || [];
          this.setData({
            yqdRwStr: "",
            crTabs: y,
            crCurtTab: 0,
            crObj: y && y.length ? y[0] : null
          })
        }
        if (c.length > 0 && (c.forEach((function(t) {
            t && t.recommendList && t.recommendList.length && (t.rc = t.recommendList[0])
          })), c = c.filter((function(t) {
            return t.rc
          }))), c.length > 0) {
          var b = c[0].rc;
          b && b.btnUrl && (this.setData({
            yqd: b
          }), (0, o.evtTrack)("一起订提现曝光", "^曝光^提现金额:".concat(b.amount, "^")))
        } else this.setData({
          yqd: null
        })
      } else {
        this.clearYqdRwTimer();
        var x = this.data.crTabsOri || [];
        this.setData({
          yqdRwStr: "",
          yqd: null,
          crTabs: x,
          crCurtTab: 0,
          crObj: x && x.length ? x[0] : null
        })
      }
    },
    handleYQDRwCountDown: function(t) {
      var e = this;
      if (this.yqdRwInterId && clearInterval(this.yqdRwInterId), t < 1e3) this.setData({
        yqdRwStr: ""
      });
      else {
        var r = t;
        this.yqdRwInterId = setInterval((function() {
          if (r <= 0) {
            clearInterval(e.yqdRwInterId);
            var t = e.data.crTabsOri || [];
            e.setData({
              yqdRwStr: "",
              crTabs: t,
              crCurtTab: 0,
              crObj: t && t.length ? t[0] : null
            })
          } else {
            var a = (0, c.formatTime)(r),
              n = a.hh > 9 ? a.hh : "0" + a.hh,
              i = a.mm > 9 ? a.mm : "0" + a.mm,
              o = a.ss > 9 ? a.ss : "0" + a.ss;
            e.setData({
              yqdRwStr: "".concat(n, ":").concat(i, ":").concat(o)
            }), r -= 1e3
          }
        }), 1e3)
      }
    },
    clearYqdRwTimer: function() {
      this.yqdRwInterId && (clearInterval(this.yqdRwInterId), this.yqdRwInterId = null, this.setData({
        yqdRwStr: ""
      }))
    },
    onYqdCashOut: function(t) {
      var e = (t || {}).currentTarget.dataset.yqd;
      e && e.btnUrl && (this.openUrl({
        jumpUrl: e.btnUrl
      }), this.toCashOut = !0), (0, o.evtTrack)("一起订提现点击", "^点击^提现金额:".concat(e.amount, "^"))
    },
    dealDareTaskCountDown: function(t) {
      var e = this;
      if (this.dareTaskInterId && clearInterval(this.dareTaskInterId), t < 1e3) this.setData({
        dareTaskTimeStr: "",
        topTip: null
      });
      else {
        var r = t;
        this.dareTaskInterId = setInterval((function() {
          r <= 0 ? (clearInterval(e.dareTaskInterId), e.setData({
            dareTaskTimeStr: "",
            topTip: null
          })) : (e.setData({
            dareTaskTimeStr: e.calCdStr(r)
          }), r -= 1e3)
        }), 1e3)
      }
    },
    calCdStr: function(t) {
      var e = (0, c.formatTime)(t);
      return "".concat(e.dd > 0 ? e.dd + "天" : "").concat(e.hh > 9 ? e.hh : "0" + e.hh, ":").concat(e.mm > 9 ? e.mm : "0" + e.mm, ":").concat(e.ss > 9 ? e.ss : "0" + e.ss)
    },
    clearDareTaskTimer: function() {
      this.dareTaskInterId && (clearInterval(this.dareTaskInterId), this.dareTaskInterId = null, this.setData({
        dareTaskTimeStr: ""
      }))
    },
    onHeaderAB: function(t) {
      this.setData({
        pageNavAB: t
      })
    },
    onExpAB: function(t) {
      try {
        var e = "Z";
        t && ["A", "B", "Z"].indexOf(t.expt_1704263221) > -1 && (e = t.expt_1704263221), (0, o.evtTrack)("微信实验分流流量", "^AB实验号:expt_1704263221^实验结果:".concat(e, "^"))
      } catch (t) {}
    },
    onNavToolsAB: function(t) {
      var e = t && t.toolsAB || "Z";
      this.setData({
        navToolsInAB: e
      })
    },
    resetOpty: function() {
      var t = this.data.orderList;
      t && t.length && (t.forEach((function(t) {
        return t && (t.dtOpty = 0)
      })), this.setData({
        orderList: t
      }))
    },
    calcRect: function(t) {
      var e = this;
      return i(a().mark((function r() {
        var n, i, o, s;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (n = [], !t || !t.length) {
                r.next = 12;
                break
              }
              i = t.length, o = 0;
            case 4:
              if (!(o < i)) {
                r.next = 12;
                break
              }
              return r.next = 7, e.getPos(".mytrip >>> #fixed-date-".concat(o));
            case 7:
              s = r.sent, n.push(s && s.top || 0);
            case 9:
              o++, r.next = 4;
              break;
            case 12:
              return r.abrupt("return", n);
            case 13:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    tfpx: function(t) {
      if (!this.cpx) {
        var e = wx.tcUtil.getSystemInfoSync();
        this.cpx = e && e.windowWidth / 750 || 1
      }
      return t * this.cpx
    },
    onPageScroll: wx.tcUtil.throttle(function() {
      var t = i(a().mark((function t(e) {
        var r, n, i, o, s, c, h, u, d, f, p;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n = (r = e || {}).e, i = (void 0 === n ? {} : n).scrollTop, 1 == (o = r.tab) && (this._sTop = i || 0), !this.data.showNoresultPage) {
                t.next = 3;
                break
              }
              return t.abrupt("return", void(0, l.notifyEmpty)("onPageScroll", e));
            case 3:
              if (!o || 1 === o) {
                t.next = 5;
                break
              }
              return t.abrupt("return");
            case 5:
              if (!(this.cdNum < 2)) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              if (e.over || this.scrollPgEnd(e), s = this.data.orderList, c = this.data.headerTop, !(i >= 0 && s && s.length)) {
                t.next = 17;
                break
              }
              return s.forEach((function(t) {
                return t.dtOpty = 0
              })), t.next = 13, this.calcRect(s);
            case 13:
              h = t.sent, u = this.tfpx(96), (this.data.topTip || this.data.crTabs && this.data.crTabs.length || this.data.yqd || "A" != this.data.navToolsInAB ? i : i + u) >= h[0] && (d = -1, h = h.map((function(t) {
                return t + i
              })), f = this.tfpx(60), p = i + c + u, h.forEach((function(t, e) {
                0 == e ? p >= t && (d = e) : p >= t + f && (d = e)
              })), d > -1 && d + 1 < h.length && p >= h[d + 1] - 66 && (d = -1), d > -1 && (s[d].dtOpty = 1)), this.setData({
                orderList: s
              });
            case 17:
            case "end":
              return t.stop()
          }
        }), t, this)
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), 200, {
      leading: !0,
      trailing: !0
    }),
    scrollPgEnd: function(t) {
      var e = this;
      m = t, y && y.cancel(), (y = wx.tcUtil.debounce((function() {
        m && (m.over = !0, e.onPageScroll(m), m = null, y = null)
      }), 211))()
    },
    toShareCard: function(t) {
      this.btnTransferClose();
      try {
        var e = (t || {}).currentTarget.dataset,
          r = e.shareid,
          a = e.pj,
          n = e.opt,
          i = (0, f.getShMoneyState)();
        (0, o.evtTrack)("分享行程弹窗点击", "^项目名称:".concat(a, "^方式:").concat(n, "^是否有活动:").concat(i ? "是" : "否", "^分享至微信好友^").concat(r, "^ab实验分流版本:A^"))
      } catch (t) {}
    },
    checkSharePsg: function(t) {
      var e = this;
      return i(a().mark((function r() {
        var n, i, s, c, l, h, u;
        return a().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              return console.log("---checkSharePsg---\x3e", t), n = (t || {}).currentTarget.dataset, i = n.check, s = n.shareid, c = n.pj, l = n.opt, wx.showLoading({
                title: "加载中...",
                mask: !0
              }), r.next = 5, (0, f.setPrivacyState)(!!i);
            case 5:
              h = r.sent, u = (0, f.getShMoneyState)(), wx.hideLoading(), h ? (e.showTripModal({
                buttonType: "windowSharePanelShow",
                modalData: {
                  isShowPsg: !i,
                  isShMny: u,
                  pj: c,
                  opt: l
                }
              }), (0, o.evtTrack)("分享行程弹窗点击", "^项目名称:".concat(c, "^方式:").concat(l, "^是否有活动:").concat(u ? "是" : "否", "^是否公开个人信息:").concat(i ? 0 : 1, "^").concat(s, "^ab实验分流版本:A^"))) : wx.showToast({
                title: "设置失败，请稍后再试！",
                icon: "none"
              });
            case 8:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    saveShareDta: function(t, e) {
      g[t] = e
    },
    getShareDta: function(t) {
      return console.log("---getShareDta---\x3e", g), g[t] || null
    },
    getFeedsAB: function(t) {
      var e = this.getBkAB("20251125_feeds_jiekou", t);
      this.setData({
        feedsAB: e
      })
    },
    getTopHtlAB: function(t) {
      var e = this.getBkAB("20260528_toubu_huiyuanqy", t);
      this.setData({
        topHtlAB: e
      })
    },
    getBtmHtlAB: function(t) {
      var e = this.getBkAB("20260109_huoji_jiudianjiekou", t);
      this.setData({
        btmHtlAB: e
      })
    },
    getTripPlanAB: function() {
      var t = this,
        e = "20240827_daichuxing_znxcghzs";
      s.default.getAbTesting([e], (function(r) {
        var a = "A" == ((r || {})[e] || "Z");
        t.isTripPlan = a, t.setData({
          isTripPlan: a
        }), t.data.showNoresultPage && (0, l.notifyEmpty)("getTripPlanAB", a), t.triggerEvent("afterquerytrip", {
          dcxTp: !0,
          isTripPlan: a
        }), a && t.getTpLs(), a && !t.data.showNoresultPage && t.getTripPlanTips()
      }))
    },
    getFloatWinAB: function() {
      var t = this,
        e = "20251202_daichuxingqianbaojinfuchuang";
      s.default.getAbTesting([e], (function(r) {
        var a = (r || {})[e] || "Z";
        t.setData({
          floatWinAB: a
        })
      }))
    },
    getTripPlanTips: function() {
      var t = this.getFirstDestCity() || "";
      this.setData({
        newTipCity: t || ""
      })
    },
    showTripPlanModal: function() {
      var t = "https://wx.17u.cn/trip/scene/travelplan/tripaddnew?input=1&from=".concat(encodeURIComponent("待出行"), "&refid=2000257382"),
        e = "/page/home/webview/webview?src=".concat(encodeURIComponent(t), "&needwrap=1&isRdUserId=1&hideShare=1");
      this.openUrl({
        jumpUrl: e
      }), (0, o.evtTrack)("智能规划助手点击", "^点击^按钮:开始规划^", "行程空态页面")
    },
    getTpLs: function() {
      var t = this;
      (0, c._fetchData)({
        pageNum: 1,
        pageSize: 1
      }, "/footprintapi/ainew/getHomeHistoryTravelList").then((function(e) {
        var r = e && e.total > 0;
        t.setData({
          hasTpLs: r ? 1 : 0
        }), t.data.showNoresultPage && (0, l.notifyEmpty)("getTpLs", r)
      })).catch((function(e) {
        t.setData({
          hasTpLs: 0
        }), t.data.showNoresultPage && (0, l.notifyEmpty)("getTpLs", !1)
      }))
    },
    goTripPlanList: function(t) {
      var e, r = (t || {}).currentTarget.dataset.from,
        a = "";
      "nav" == r ? a = "2000257370" : "flt" == r ? a = "2000257371" : "ept" == r && (a = "2000257372"), e = "https://wx.17u.cn/trip/scene/travelplan/triplistnew?refid=".concat(a);
      var n = "/page/home/webview/webview?src=".concat(encodeURIComponent(e), "&needwrap=1&isRdUserId=1&hideShare=1");
      this.openUrl({
        jumpUrl: n
      });
      try {
        "flt" == r && (0, o.evtTrack)("我的行程引导浮层点击", "^我的行程引导浮层:点击^文案:".concat(1 == this.data.hasTpLs ? "查看我的行程攻略" : this.data.newTipCity ? "创建" + this.data.newTipCity + "2日游攻略" : "创建我的行程攻略", "^跳转:列表页^")), "nav" == r && (0, o.evtTrack)("头部导航栏更多功能点击", "^头部导航栏tab:待出行^功能名称:我的行程^")
      } catch (t) {}
    },
    getFirstDestCity: function() {
      var t = "";
      try {
        var e = (this.data.orderList || [])[0].cardList[0] || null;
        e && ["huoche", "guoneijipiao", "jiudian", "eljiudian", "minsu", "qiche", "jingqu"].indexOf(e.actureProjectTag) > -1 && (t = e.destinationCity.cityName || "")
      } catch (e) {
        t = ""
      }
      return t
    },
    goPlanTrip: function(t) {
      var e = (t || {}).currentTarget.dataset.type,
        r = this.getFirstDestCity() || "";
      r && (r += "2日游攻略");
      var a = "",
        n = "https://wx.17u.cn/trip/scene/travelplan",
        i = encodeURIComponent;
      a = "new" == e && r ? "".concat(n, "/tripaddnew?tabIndex=1&isrun=1&iptxt=").concat(r, "&from=").concat(i("待出行"), "&refid=2000257383") : "".concat(n, "/tripaddnew?").concat(r ? "tabIndex=1&input=1&iptxt=".concat(r, "&") : "", "from=").concat(i("待出行"), "&refid=2000257347");
      var s = "/page/home/webview/webview?src=".concat(i(a), "&needwrap=1&isRdUserId=1&hideShare=1");
      this.openUrl({
        jumpUrl: s
      });
      try {
        (0, o.evtTrack)("我的行程引导浮层点击", "^我的行程引导浮层:点击^文案:".concat("new" == e && r ? "创建" + r : "创建我的行程攻略", "^跳转:识别页^"))
      } catch (t) {}
    },
    onDcxStay: function(t) {
      this.stayDcx = "1" == t
    },
    get12306: function() {
      this.data.showNoresultPage ? (0, l.notifyEmpty)("get12306", !0) : "A" != this.data.navToolsInAB && (0, o.evtTrack)("导入12306曝光", "^入口曝光^")
    },
    onIptOrder: function(t) {
      var e = (t || {}).currentTarget.dataset.ipt;
      this.sync12306(e), (0, o.evtTrack)("导入12306点击", "^入口点击^", 2 == e ? "行程空态页面" : "行程助手首页焕新")
    },
    updateIpt12306: function() {
      this.sync12306(this.data.showNoresultPage ? 2 : 1)
    },
    sync12306: function(t) {
      var e = this,
        r = "导入失败，请稍后再试！",
        a = "导入12306toast曝光";
      9 != t && wx.showLoading({
        title: "导入中...",
        mask: !0
      }), (0, c._fetchData)("", "/mytourapi/blankpage/syncTrainOrder").then((function(n) {
        if (9 != t && wx.hideLoading(), n) {
          var i = n.code;
          if (0 == i) {
            var s = e.getCurRouteStr();
            1 != e.currentTab || "page/home/order/order" != s && "page/home/ordernew/order" != s || (9 != t && wx.showToast({
              title: "已为您同步12306订单",
              icon: "none"
            }), e.notRefreshToast = !0, e.onPullDownRefresh(e.currentTab), (0, o.evtTrack)(a, "^toast曝光^内容:已为您同步12306订单^", 2 == t ? "行程空态页面" : "行程助手首页焕新"))
          } else if (3001 == i || 3002 == i || 3003 == i) {
            if (9 == t) return;
            0 == t ? (wx.showToast({
              title: "12306账号登录异常，请稍后再试！",
              icon: "none"
            }), (0, o.evtTrack)(a, "^toast曝光^内容:12306账号登录异常，请稍后再试！^", 2 == t ? "行程空态页面" : "行程助手首页焕新")) : (e.to12306Login = !0, e.openUrl({
              jumpUrl: "/page/mergeTrain/12306/login/login?from=pubImport12306Order"
            }))
          } else 9 != t && wx.showToast({
            title: r,
            icon: "none"
          })
        } else 9 != t && wx.showToast({
          title: r,
          icon: "none"
        })
      })).catch((function(e) {
        9 != t && wx.hideLoading(), 9 != t && wx.showToast({
          title: r,
          icon: "none"
        })
      }))
    },
    getCurRouteStr: function() {
      var t = getCurrentPages() || [],
        e = t.length - 1;
      return ((e >= 0 ? t[e] : {}) || {}).route || ""
    },
    refreshList: function() {
      var t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      this.notRefreshToast = t, this.onPullDownRefresh(this.currentTab)
    }
  }
});