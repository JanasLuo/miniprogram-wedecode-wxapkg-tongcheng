var t, e, a, i, r, n, s, c = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  o = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  d = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  u = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  p = require("../../../../../@babel/runtime/helpers/defineProperty"),
  l = (c(require("../../../../../util/regenerator-runtime")), require("../../../index/util/index")),
  h = c(require("../../../../../util/util.js")),
  m = c(require("../../../../../util/userInfo.js")),
  f = require("../../store/index.js"),
  y = require("../../store/storage.js"),
  g = c(require("../../modules/usecar")),
  b = (require("../../../../../util/location.js"), require("../../../../../util/common.js")),
  I = "__pickup__tabs__",
  v = "/page/usecar/address/address",
  _ = "/page/usecar/myOrder/myOrder",
  C = "/page/usecar/immediateCar/immediateCar",
  T = "微信同程入口-首页-小程序",
  S = "/page/home/index/index",
  D = ["startAddress", "startAddressDetail", "startLatitude", "startLongitude", "startCityId", "startCityName", "startPoiId", "pointShowText", "startPoiName", "hint"],
  x = ["endAddress", "endAddressDetail", "endCityId", "endCityName", "endLatitude", "endLongitude", "endPoiId", "endShortCityName", "endPoiName"],
  w = [{
    name: "接送机",
    active: !0,
    refId: "753602341",
    tabId: "31",
    types: [{
      name: "送我去机场",
      productId: 13,
      active: !0,
      template: "airport-dropoff",
      data: {}
    }, {
      name: "到机场接我",
      productId: 12,
      active: !1,
      template: "airport-pickup",
      data: {}
    }]
  }, {
    name: "接送火车",
    active: !1,
    refId: "753602290",
    tabId: "32",
    types: [{
      name: "送我去车站",
      productId: 15,
      active: !1,
      template: "railway-dropoff",
      data: {}
    }, {
      name: "到车站接我",
      productId: 14,
      active: !0,
      template: "railway-pickup",
      data: {}
    }]
  }, {
    name: "打车",
    productId: 19,
    active: !1,
    refId: "1316270351",
    data: {},
    tabId: "38",
    types: [{
      name: "现在",
      active: !0,
      template: "taxi",
      productId: 19,
      data: {}
    }, {
      name: "预约",
      active: !1,
      template: "taxi",
      productId: 11,
      data: {}
    }]
  }, {
    name: "顺风车",
    active: !1,
    refId: "1563853693",
    url: "",
    data: {},
    template: "lift",
    productId: 80,
    tabId: "39",
    types: [{
      name: "现在",
      active: !0,
      template: "lift",
      productId: 80,
      data: {}
    }, {
      name: "预约",
      active: !1,
      template: "lift",
      productId: 80,
      data: {}
    }]
  }, {
    name: "租车",
    active: !1,
    refId: "1563853693",
    url: "",
    data: {},
    template: "lift",
    productId: 77,
    tabId: "40",
    types: [{
      name: "租车",
      active: !0,
      template: "lift",
      productId: 77,
      data: {}
    }]
  }],
  j = y.storageInfo.__pickup__version__,
  N = "";
"1.10" == j ? N = y.storageInfo[I] : l._wx.removeStorageSync(I), w = N || w;
try {
  w[2].data.poi && x.forEach((function(t) {
    return delete w[2].data.poi[t]
  })), w[2].types[1].data.time = null, w[3].data.poi && x.forEach((function(t) {
    return delete w[3].data.poi[t]
  })), w[0].types[0].data.siteTips = null, w[0].types[1].data.siteTips = null, w[1].types[0].data.siteTips = null, w[1].types[1].data.siteTips = null, w[0].types[0].data.time = null, w[1].types[0].data.time = null, w[1].types[1].data.time = null, w[2].data.siteTips = null, w[3].data.siteTips = null
} catch (t) {}
var A = {
    12: (t = {}, p(t, _, "start"), p(t, v, "end"), t),
    13: (e = {}, p(e, v, "start"), p(e, _, "end"), e),
    14: (a = {}, p(a, "/page/usecar/selectStation/selectStation", "start"), p(a, _, "start"), p(a, v, "end"), a),
    15: (i = {}, p(i, v, "start"), p(i, _, "end"), p(i, "/page/usecar/selectStation/selectStation", "end"), i),
    19: (r = {}, p(r, v, "end"), p(r, C, "start"), r),
    11: (n = {}, p(n, v, "end"), p(n, C, "start"), n),
    80: (s = {}, p(s, v, "end"), p(s, C, "start"), s)
  },
  L = getApp(),
  P = {},
  k = !0,
  O = !0,
  U = !0,
  q = "",
  F = !0,
  E = wx.tcUtil.getSystemInfoSync(),
  B = (E.SDKVersion, E.system),
  J = "";
Component({
  mapCtx: null,
  properties: {
    skin: {
      type: Object,
      value: null
    },
    newHome: {
      type: Boolean,
      value: !1
    },
    isNew2025: {
      type: Boolean,
      value: !1
    },
    new2025AB: {
      type: String,
      value: "Z"
    },
    coupon: {
      type: Object
    },
    init: {
      type: Number,
      value: 0,
      observer: function(t, e) {
        t > e && this._prepare()
      }
    },
    usecarTab: {
      type: Object,
      value: {}
    },
    order: {
      type: Array,
      observer: function(t) {
        this._updateOrder(t)
      }
    },
    is51: {
      type: Boolean,
      value: !1
    },
    active: {
      type: Number,
      value: -1,
      observer: function(t) {
        this.__init__(!0), setTimeout((function() {
          q && clearTimeout(q)
        }), 10)
      }
    },
    tabMark: {
      type: Object,
      value: {}
    }
  },
  data: u({
    tabs: w,
    isLoaction: !0,
    isAndroid: !1,
    updateFirst: !0,
    carRentalInfo: {},
    locInfo: {},
    carRentalLoc: {},
    promotionArr: [],
    renderer: "webview",
    waitCardList: [],
    curCardIndex: -1,
    curCardData: {},
    waitTransData: {},
    cardLocData: {},
    rentBtnLabel: {}
  }, g.default.data),
  attached: function() {
    var t = this;
    this.odEndType = "", this.catchlocInfo = null, this.timeParamsObj = {}, this.isForeignLoading = !1, this.catchLocId = "", this.locStatus = !1, this.isWaitIng = !1, this.istoLoc = !1, this.prevLocTime = 0, this.locInfoAll = null, this.stopLoc = !1, this.homeRefid = "", this.myOrderSelect = !1, this.myIdxs = null, this.trainIdxs = null, this.setData({
      renderer: this.renderer
    }), this.data.updateFirst && (this._prepare(), q = setTimeout((function() {
      t.__init__(!0), t.data.updateFirst = !1
    }), 2e3), this.requireAsync()), f.usecarVm.handleH5BackData = function(e) {
      "adprojectlist" != e.from && (console.log("---打车 从H5收到的MSG---\x3e", e.from, e), t.handlePickupFlight(e), t.handleSelectTerminal(e), t.handleSelectStation(e), t.handleflightAndStation(e), t.setData({
        carRentalInfo: e
      }))
    };
    var e = f.commonVm.getParent();
    J = e ? J || e.options.wxrefid : J || getApp().globalData.wxrefid || "", this.homeRefid = J
  },
  pageLifetimes: {
    show: function() {
      this.prevLocTime && Date.now() - this.prevLocTime > 12e4 && this._getLocation({
        fromType: 3,
        cache: !1
      }), k = !0
    }
  },
  methods: u(u({}, g.default.methods), {}, {
    beacon: function(t, e, a, i, r, n) {
      b.ev(t, e, a, i, r, n)
    },
    __init__: function(t) {
      var e = this;
      return d(o().mark((function a() {
        var i, r, n, s;
        return o().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (e.data.updateFirst) {
                a.next = 2;
                break
              }
              return a.abrupt("return");
            case 2:
              e.locInfoAll = null, e.catchLocId = "", t && f.usecarVm.locEvent.remove(), L.globalData.useCar || (L.globalData.useCar = {});
              try {
                /android/.test(B.toLowerCase()) && e.setData({
                  isAndroid: !0
                })
              } catch (t) {}
              if ((i = e.data.tabs)[2].types[0].active = !0, i[2].types[1].active = !1, +e.data.active >= 0 && +e.data.active < 4 && i.map((function(t, a) {
                  t.active = a === e.data.active
                })), e.data.order && e.data.order.length && (r = !1, n = !1, s = e.data.order.filter((function(t) {
                  return r || "AIR_TICKET" !== t.type ? n || "TRAIN_TICKET" !== t.type ? void 0 : (n = !0, !0) : (r = !0, !0)
                })), wx.tcCommon.getPrivacyAuthorization(1).then(function() {
                  var t = d(o().mark((function t(a) {
                    return o().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          a && a.agree && (s.forEach((function(t) {
                            var e = t.orderId,
                              a = (t.startUseTime, t.startAddress),
                              r = t.startCityId,
                              n = t.startCityName,
                              s = t.startLatitude,
                              c = t.startLongitude,
                              o = t.startThreeCode,
                              d = t.endUseTime,
                              p = {
                                marker: !0,
                                orderId: e,
                                startAddress: a,
                                startCityId: r,
                                startCityName: n,
                                startLatitude: s,
                                startLongitude: c,
                                startThreeCode: o
                              },
                              l = {
                                marker: !0,
                                orderId: e,
                                endAddress: t.endAddress,
                                endCityId: t.endCityId,
                                endCityName: t.endCityName,
                                endLatitude: t.endLatitude,
                                endLongitude: t.endLongitude,
                                endThreeCode: t.endThreeCode
                              };
                            if ("AIR_TICKET" === t.type) {
                              var h = t.flightNumber,
                                m = t.startDate,
                                f = t.startUseTimeText,
                                y = t.endDate,
                                g = t.planDepTime,
                                b = t.startTerminalNo,
                                I = t.endTerminalNo;
                              i[0].types[1].data = {
                                time: {
                                  useTime: d
                                },
                                order: u(u({
                                  flt: h,
                                  flightDepDate: m,
                                  flightArrDate: y,
                                  planDepTime: g
                                }, l), {}, {
                                  endTerminalNo: I
                                })
                              }, i[0].types[0].data = {
                                time: null,
                                order: u(u({
                                  flt: h,
                                  flightDepDate: m,
                                  _startUseTimeText: (f || []).join(" ")
                                }, p), {}, {
                                  startTerminalNo: b
                                })
                              }
                            } else if ("TRAIN_TICKET" === t.type) {
                              var v = t.number,
                                _ = t.startDate,
                                C = t.endDate;
                              i[1].types[1].data = {
                                time: {
                                  useTime: d
                                },
                                order: u({
                                  trainNum: v,
                                  trainArrDate: C
                                }, l)
                              }, i[1].types[0].data = {
                                time: null,
                                order: u({
                                  trainNum: v,
                                  trainDepDate: _
                                }, p)
                              }
                            }
                          })), e.setData({
                            tabs: i
                          }), e.toUseJSTime());
                        case 1:
                        case "end":
                          return t.stop()
                      }
                    }), t)
                  })));
                  return function(e) {
                    return t.apply(this, arguments)
                  }
                }())), e.setData({
                  tabs: i
                }), l._wx.setStorageSync(I, i), l._wx.setStorageSync("__pickup__version__", "1.10"), e._prepare(t), e._getLocation({
                  fromType: 2
                }), t && e._getSiteTips(), t && e._getNearbyCar(1), 2 == e.data.i && e.getWaitOrderCard(), 3 == e.data.i) try {
                e.getsfCouponInfo("WX_Car_SFcarB0_SFcarSearchLagB").then((function(t) {
                  var a = wx.tcUtil.get(t, "data.Data.searchbuttontag", "");
                  a && a.value && e.beacon(S, "2000", "优惠标签", "^曝光^分流:".concat(e.data.sfCouponAB, "^顺风车^优惠类型:").concat(a.name, "^优惠文案:").concat(a.value), T, "用车")
                }))
              } catch (t) {}
              setTimeout((function() {
                t && e._getPromotion()
              }), 60);
            case 8:
            case "end":
              return a.stop()
          }
        }), a)
      })))()
    },
    _updateOrder: function(t) {
      var e = this;
      if (t && "[object Array]" === Object.prototype.toString.call(t) && 0 == t.length) {
        var a = this.data.tabs,
          i = !1;
        wx.tcUtil.get(a, "[0].types[0].data.order.orderId") && (a[0].types[0].data.order = null, a[0].types[0].data.time = null, i = !0), wx.tcUtil.get(a, "[0].types[1].data.order.orderId") && (a[0].types[1].data.order = null, a[0].types[1].data.time = null, i = !0), wx.tcUtil.get(a, "[1].types[0].data.order.orderId") && (a[1].types[0].data.order = null, a[1].types[0].data.time = null, i = !0), wx.tcUtil.get(a, "[1].types[1].data.order.orderId") && (a[1].types[1].data.order = null, a[1].types[1].data.time = null, i = !0), i && this.setData({
          tabs: a
        }, (function() {
          l._wx.setStorageSync(I, e.data.tabs)
        }))
      }
    },
    _updateTabs: function() {
      var t = this.data.tabs;
      t[4].isHidden = !F, w = N = t, this.setData({
        tabs: w
      }, (function() {
        l._wx.setStorageSync(I, w)
      }))
    },
    requireAsync: function() {
      var t = this;
      try {
        wx.tcfw.requireAsync({
          path: "/page/home/subPackages/finger/modules/index.js",
          priority: 1
        }).then((function(e) {
          t._updateTabs()
        })).catch((function(e) {
          F = !1, t._updateTabs()
        }))
      } catch (t) {}
    },
    _prepare: function(t) {
      var e = this.data.tabs;
      this._updateIJ(e, t), this._checkTimeDue()
    },
    _updateIJ: function(t, e, a) {
      var i = this;
      t.forEach((function(t, r) {
        t.active && (i.setData({
          i: r
        }), e && i._beaconPage(r), i.triggerEvent("setUsecarActive", {
          _usecarActive: r,
          markinfo: a
        }), l._wx.setStorageSync("home-usecarActive", r), t.types && t.types.forEach((function(t, e) {
          t.active && i.setData({
            j: e,
            switchName: t.name
          })
        })))
      }))
    },
    _beaconPage: function(t) {
      var e = {
        0: 31,
        1: 32,
        2: 38,
        3: 39,
        4: 40
      };
      e[t] && b.page("/page/home/index/index?tab=".concat(e[t]), 2036)
    },
    _checkTimeDue: function() {
      var t = this,
        e = this.data,
        a = e.tabs,
        i = e.i,
        r = e.j,
        n = a[i].types[r].data,
        s = n.time,
        c = n.order,
        o = 0 == i && 1 == r,
        d = Date.now();
      if (s && s.useTime && !o)
        if (d > new Date(s.useTime.replace(/-/g, "/")).getTime() + 3e5) {
          var m = "tabs[".concat(i, "].types[").concat(r, "].data.time");
          this.setData(p({}, m, null), (function() {
            l._wx.setStorageSync(I, t.data.tabs)
          }))
        } else {
          var f = "tabs[".concat(i, "].types[").concat(r, "].data.time"),
            y = u({}, a[i].types[r].data.time);
          if (y.recent && y.dateStr) {
            var g = y.recent || "",
              b = h.default.nearDay(y.useTime);
            y.dateStr = y.dateStr.replace(g, b), y.recent = b
          }
          this.setData(p({}, f, y), (function() {
            l._wx.setStorageSync(I, t.data.tabs)
          }))
        } if (c && c.trainDepDate && d - new Date(c.trainDepDate.replace(/-/g, "/")).getTime() > 0) {
        var v = "tabs[".concat(i, "].types[").concat(r, "].data.order");
        this.setData(p({}, v, null), (function() {
          l._wx.setStorageSync(I, t.data.tabs)
        }))
      }
      if (c && c.trainArrDate && d - new Date(c.trainArrDate.replace(/-/g, "/")).getTime() > 72e5) {
        var _ = "tabs[".concat(i, "].types[").concat(r, "].data.order");
        this.setData(p({}, _, null), (function() {
          l._wx.setStorageSync(I, t.data.tabs)
        }))
      }
      if (c && c.flightArrDate && o && d - new Date(c.flightArrDate.replace(/-/g, "/")).getTime() > 144e5) {
        var C = "tabs[".concat(i, "].types[").concat(r, "].data"),
          T = this.data.tabs[i].types[r].data;
        T.order = null, T.poi = null, T.time = null, this.setData(p({}, C, T), (function() {
          l._wx.setStorageSync(I, t.data.tabs)
        }))
      }
      if (c && c.flightDepDate && !o && d - new Date(c.flightDepDate.replace(/-/g, "/")).getTime() > 0) {
        var S = "tabs[".concat(i, "].types[").concat(r, "].data.order");
        this.setData(p({}, S, null), (function() {
          l._wx.setStorageSync(I, t.data.tabs)
        }))
      }
    },
    onPickupTabTap: function(t) {
      var e = this,
        a = this.data.tabs[this.data.i],
        i = t.currentTarget.dataset,
        r = i.tab,
        n = i.index,
        s = i.markinfo;
      if (!r.active) {
        var c = this.data.tabs.map((function(t, e) {
          return t.active = e === n, t
        }));
        if (this._updateIJ(c, !0, s), l._wx.setStorageSync(I, c), l._wx.setStorageSync("home-usecarActive", n), this.setData({
            tabs: c,
            current: 0
          }), this._checkTimeDue(), 2 == n || 3 == n) {
          if (this.data.curCardIndex > -1 && 2 == n || setTimeout((function() {
              e.clearGetOff()
            }), 10), 2 == n && (this.getWaitOrderCard(), this.ODChange({
              type: this.odEndType
            })), 3 == n) try {
            this.getsfCouponInfo("WX_Car_SFcarB0_SFcarSearchLagB").then((function(t) {
              var a = wx.tcUtil.get(t, "data.Data.searchbuttontag", "");
              a && a.value && e.beacon(S, "2000", "优惠标签", "^曝光^分流:".concat(e.data.sfCouponAB, "^顺风车^优惠类型:").concat(a.name, "^优惠文案:").concat(a.value), T, "用车")
            }))
          } catch (t) {}
        } else this._getSiteTips();
        0 != n && 1 != n || (f.usecarVm.refreshUseCarOrder && f.usecarVm.refreshUseCarOrder(), this._getPromotion(), this.getJSTime()), 0 == n && this.catchlocInfo && !this.isForeignLoading && this._getLocationTab0(), this.beacon(S, "2000", "二级tab切换", "^切换前:".concat(a.name, "^切换后:").concat(r.name), T, "用车")
      }
    },
    onSwitchTap: function(t) {
      var e, a = this,
        i = t.currentTarget.dataset,
        r = i.type,
        n = i.i,
        s = i.j;
      if (!r.active) {
        var c = this.data.tabs[this.data.i].types[this.data.j],
          o = this.data.tabs[n].types.map((function(t, e) {
            return t.active = e === s, t
          })),
          d = "tabs[".concat(n, "].types");
        this.setData((p(e = {}, d, o), p(e, "i", n), p(e, "j", s), p(e, "switchName", o[s].name), e)), this.getJSTime(), l._wx.setStorageSync(I, this.data.tabs), this._checkTimeDue(), this._getSiteTips(), 2 != n && 3 != n || setTimeout((function() {
          a.clearGetOff()
        }), 10), 2 == n && this.setData({
          carODcurIndex: -1
        }), this.ODChange();
        var u = {
          1: "接送火车tab",
          2: "打车tab"
        } [n] || "接送机tab";
        this.beacon(S, "2000", u, "^三级tab切换^切换前:".concat(c.name, "^切换后:").concat(r.name), T, "用车")
      }
    },
    onPickupSearch: function(t) {
      this.jumpPickSearch({
        wxrefid: J
      })
    },
    onTaxiPickupLocationStart: function(t) {
      var e = t.currentTarget.dataset,
        a = e.i,
        i = e.productId;
      this._selectImmediate({
        i: a,
        productId: i
      })
    },
    onTaxiPickupLocationEnd: function(t) {
      var e = this.data,
        a = e.tabs,
        i = e.j,
        r = t.currentTarget.dataset,
        n = r.i,
        s = r.productId;
      2 == n && this.data.curCardIndex > -1 && (s = 11), this._selectPOI({
        i: n,
        productId: s
      });
      var c = this.beaWait();
      this.beacon(S, "2000", "".concat(a[n].name, "tab"), 3 == n ? "^点击^送达地^" : "^点击^送达地^三级tab:".concat(a[n].types[i].name, "^").concat(c), T, "用车")
    },
    _onTimeSelect: function(t) {
      var e = this,
        a = t.productId,
        i = t.initDate,
        r = t.i,
        n = t.j;
      L.globalData.useCar.selectTimeBack = function(t) {
        var a = "tabs[".concat(r, "].types[").concat(n, "].data.time");
        if (2 == r && 1 == n && t && "现在用车" == t.dateStr) {
          var i;
          t = null, n = 0;
          var s = e.data.tabs[r].types.map((function(t, e) {
              return t.active = e === n, t
            })),
            c = "tabs[".concat(r, "].types");
          e.setData((p(i = {}, c, s), p(i, "i", r), p(i, "j", n), p(i, "switchName", s[n].name), i))
        }
        try {
          t.recent = h.default.nearDay(t.useTime)
        } catch (t) {}
        e.setData(p({}, a, t), (function() {
          l._wx.setStorageSync(I, e.data.tabs)
        })), 2 == r && e.checkUcJump()
      }, this.toUseSelectTime({
        productId: a,
        initDate: i,
        i: r,
        j: n,
        wxrefid: J
      })
    },
    onTPickupLocationSelect: function(t) {
      var e = t.currentTarget.dataset,
        a = e.i,
        i = e.j,
        r = e.productId;
      this._selectPOI({
        i: a,
        j: i,
        productId: r
      }), this.beacon(S, "2000", "接送火车tab", "^接站^选择送达地^", T, "用车")
    },
    onFPickupLocationSelect: function(t) {
      var e = t.currentTarget.dataset,
        a = e.i,
        i = e.j,
        r = e.productId;
      this._selectPOI({
        i: a,
        j: i,
        productId: r
      }), this.beacon(S, "2000", "接送机tab", "^接机^选择送达地^", T, "用车")
    },
    onFDropoffLocationSelect: function(t) {
      var e = t.currentTarget.dataset,
        a = e.i,
        i = e.j,
        r = e.productId;
      this._onLocationSelect({
        i: a,
        j: i,
        productId: r
      }), this.beacon(S, "2000", "接送机tab", "^送机^选择出发地^", T, "用车")
    },
    onFPickupSelectPerson: function(t) {
      var e = this,
        a = t.currentTarget.dataset,
        i = a.i,
        r = a.j,
        n = a.productId;
      L.globalData.useCar.selectPersonBack = function(t) {
        console.log(t);
        var a = "tabs[".concat(i, "].types[").concat(r, "].data.selectPerson"),
          n = {
            adultsNum: 0,
            childrenNum: 0,
            max: 0
          };
        try {
          n = {
            adultsNum: t.val[0] || 0,
            childrenNum: t.val[1] || 0,
            max: t.max
          }
        } catch (t) {}
        e.setData(p({}, a, n), (function() {
          l._wx.setStorageSync(I, e.data.tabs)
        }))
      };
      try {
        var s = this.data.tabs[i].types[r].data.selectPerson;
        s || (s = {});
        var c = this._getCityInfo({
          i: i,
          j: r,
          productId: n
        }).countryCode;
        wx.navigateTo({
          url: "".concat("/page/usecar/selectPerson/selectPerson", "?adultsNum=").concat(s.adultsNum || "", "&childrenNum=").concat(s.childrenNum || "", "&countryCode=").concat(c)
        }), this.beacon(S, "2000", "接送机tab", "^点击^".concat(1 == r ? "接机" : "送机", "^选择乘车人数^"), T, "用车")
      } catch (t) {}
    },
    onTDropoffLocationSelect: function(t) {
      var e = t.currentTarget.dataset,
        a = e.i,
        i = e.j,
        r = e.productId;
      this._onLocationSelect({
        i: a,
        j: i,
        productId: r
      }), this.beacon(S, "2000", "接送火车tab", "^送站^选择出发地^", T, "用车")
    },
    _onLocationSelect: function(t) {
      var e = t.i,
        a = t.j,
        i = t.productId,
        r = this.data.tabs[e].types[a].data.poi;
      r && r.startAddress ? this._selectPOI({
        i: e,
        j: a,
        productId: i
      }) : this._getLocation({
        i: e,
        j: a,
        productId: i
      })
    },
    _selectImmediate: function(t) {
      var e = this,
        a = t.i,
        i = t.productId,
        r = this.data.tabs[a],
        n = r.refId,
        s = r.data.poi,
        c = r.types,
        o = this.data.j;
      L.globalData.useCar.chooseTarget = function(t) {
        console.log("========上车", t);
        var a = e.data.tabs[2].data.poi,
          i = e.data.tabs[3].data.poi;
        a && a.hint && (a.hint = ""), e.setData({
          "tabs[2].data.poi": Object.assign({}, a, t),
          "tabs[3].data.poi": Object.assign({}, i, t)
        }, (function() {
          l._wx.setStorageSync(I, e.data.tabs)
        })), e.closeSiteTips(), e.prevLocTime = 0, e._getSiteTips(!0, !0), e._getNearbyCar(3), e.updateMapCenter(t), e.getCurCardInfo(), e.checkUcJump(), e.ODChange({
          type: "poi"
        })
      };
      try {
        var d = this.beaWait();
        this.beacon(S, "2000", 3 == a ? "跨城特惠tab" : "打车tab", 3 == a ? "^点击^出发地^" : "^点击^出发地^三级tab:".concat(c[o].name, "^").concat(d), T, "用车")
      } catch (a) {}(!wx.tcyc || 1 != wx.tcyc.__recClose) && this.data.is_recommend && s && s.startAddress ? (this.data.curCardIndex > -1 && (i = 11), this.toimmediateCarPage({
        poi: s || {},
        wxrefid: J || n,
        productId: i
      })) : this._startSelectPOI()
    },
    _startSelectPOI: function(t) {
      var e = {
        wxrefid: J
      };
      this.handleStartPOI(e)
    },
    _selectPOI: function(t) {
      var e, a = this,
        i = t.i,
        r = t.j,
        n = t.productId,
        s = A[n][v],
        c = {
          i: i,
          j: r,
          productId: n,
          wxrefid: J,
          type: s
        };
      e = 2 == i || 3 == i ? "tabs[".concat(i, "].data.poi") : "tabs[".concat(i, "].types[").concat(r, "].data.poi"), L.globalData.useCar.chooseTarget = function(t) {
        var n;
        if (console.log("========xiaceh", t), n = 2 == i || 3 == i ? a.data.tabs[i].data.poi : a.data.tabs[i].types[r].data.poi, a.setData(p({}, e, Object.assign({}, n, t)), (function() {
            (0 == i || 1 == i) && a.toUseJSTime(), l._wx.setStorageSync(I, a.data.tabs)
          })), a.getCurCardInfo(), a.closeSiteTips(), 0 != i && 1 != i || (a.prevLocTime = 0), a._getSiteTips(!0, !0), 2 != i && 3 != i || (t.startAddress && t.startLongitude && t.startLatitude && (a._getNearbyCar(3), a.updateMapCenter(t)), 2 == i && a.setData({
            carODcurIndex: -1
          }), a.checkUcJump()), 0 == i) try {
          a.beacon(S, "2000", "接送机tab", "^上下车点赋值^".concat(1 == r ? "到机场接我" : "送我去机场", "^POI城市名称:").concat(t.startCityName || t.endCityName || "", "^POI城市ID:").concat(t.startCityId || t.endCityId || "", "^POI名称:").concat(t.startAddress || t.endAddress || "", "^赋值方式:手动填写^赋值上/下车点:下车点^是否境外:").concat(t.startinternational || t.endinternational ? "是" : "否", "^"), T, "用车")
        } catch (t) {}
      }, this.handleOtherPOI(c)
    },
    _getCityInfo: function(t) {
      var e = t.i,
        a = t.j,
        i = t.productId,
        r = 2 == e || 3 == e ? this.data.tabs[e].data : this.data.tabs[e].types[a].data,
        n = r.order,
        s = r.poi,
        c = "",
        o = "",
        d = "CN",
        u = "",
        p = !1;
      return s ? 12 == i || 14 == i ? (c = s.endCityId, o = s.endCityName) : 13 == i || 15 == i ? (c = s.startCityId, o = s.startCityName) : 19 != i && 11 != i && 80 != i || (s.endCityId && s.endCityName ? (c = s.endCityId, o = s.endCityName) : (c = s.startCityId, o = s.startCityName)) : n && (12 == i || 14 == i ? n.marker ? (c = n.endCityId, o = n.endCityName) : (c = n.startCityId, o = n.startCityName) : 13 == i || 15 == i ? n.marker ? (c = n.startCityId, o = n.startCityName) : (c = n.endCityId, o = n.endCityName) : 19 != i && 11 != i || (c = n.startCityId, o = n.startCityName)), 0 == e && (0 == a && s && s.startinternational && (d = s.startCountryCode || d || ""), 1 == a && n && n.international && (d = (n.marker ? n.endCountryCode : n.startCountryCode) || "")), n && n.international && (u = n.endCityId || "", p = !0), {
        cityId: c,
        cityName: o = o || "",
        cityCode: "",
        countryCode: d,
        nationalCityId: u,
        international: p
      }
    },
    clickredbagtip: function() {
      var t = [],
        e = this.data,
        a = e.i,
        i = e.coupon;
      if (4 != a) {
        i && i.title && t.push({
          key: "coupon",
          value: i
        });
        var r = t[this.data.current || 0];
        r && r.key && "coupon" === r.key && this.goCoupon()
      } else this.goCredit()
    },
    carSwiperChange: function(t) {
      var e = t.detail.current || 0;
      this.data.current = e
    },
    _getNearbyCar: function(t) {
      var e = this,
        a = this.data;
      a.tabs, a.i, a.j;
      (U || 1 != t) && (1 == t && (U = !1), f.usecarVm.locEvent.listen((function(a) {
        a && m.default.getUnionid((function(a) {
          e._getNewFenceYardAjax(t)
        }))
      })))
    },
    _getSiteTips: function(t, e) {
      var a = this,
        i = this.data,
        r = i.tabs,
        n = i.i,
        s = i.j,
        c = "",
        o = r[n].types[s].data.order,
        d = "".concat(n, "_").concat(s);
      if (2 == n) {
        if (!t) {
          if (P[d]) return;
          P["2_0"] = P["2_1"] = !0
        }
      } else if (0 == n || 1 == n)
        if (t) o && (c = (0 == s ? o.startCityId : o.endCityId) || "");
        else {
          if (o && (c = (0 == s ? o.startCityId : o.endCityId) || "", d = "".concat(d, "_").concat(o.orderId, "_").concat(c)), P[d]) return;
          P[d] = !0
        } f.usecarVm.locEvent.listen((function(t) {
        t && (0 != n && 1 != n || t.startCityId != c) && m.default.getUnionid((function(i) {
          wx.tcCommon.getPrivacyAuthorization(1).then((function(c) {
            c && c.agree && a._getSiteTipsAjax({
              info: t,
              unionId: i,
              tabs: r,
              i: n,
              j: s,
              usePoi: e
            })
          }))
        }))
      }))
    },
    clearGetOff: function(t) {
      this.clearGetTip("off", x, t)
    },
    clearGetOn: function() {
      this.clearGetTip("on", D)
    },
    updateMapCenter: function(t) {
      this.toUpdataMap(t, this.locInfoAll)
    },
    toFillInPage: function() {
      k && (k = !1, setTimeout((function() {
        k = !0
      }), 2e3), this.mapJumpToPage(J))
    },
    setTabStorage: function() {
      l._wx.setStorageSync(I, this.data.tabs)
    },
    getClickType: function(t) {
      return A[t][_]
    },
    opTipsFirst: function(t) {
      if (1 === t) return O;
      O = !1
    }
  })
});