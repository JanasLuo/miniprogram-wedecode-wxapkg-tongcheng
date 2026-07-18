var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../../@babel/runtime/helpers/defineProperty"),
  o = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../@babel/runtime/helpers/objectSpread2"),
  l = require("./util/hotelGeolocation2.js"),
  c = t(require("../../hotelfw/js/hotel-selector/openCitySelector")),
  h = t(require("../../hotelfw/js/hotel-selector/openHotelKeyword")),
  s = t(require("../../hotelfw/js/hotel-selector/openHotelPageSelector.js")),
  r = require("../../../util/reportAd.js"),
  d = require("./util/index"),
  m = require("./store/index"),
  u = t(require("./modules/zhotel")),
  y = t(require("./modules/mhotel")),
  g = t(require("./modules/hotel")),
  f = t(require("./modules/ihotel")),
  v = getApp(),
  D = "../../../",
  p = require(D + "util/common.js"),
  b = require(D + "util/calendar.js"),
  w = require(D + "util/userInfo.js"),
  V = require(D + "util/util.js"),
  S = require(D + "util/api.js"),
  k = p.eventTrack("/page/home/index/index", 2e3, "微信同程入口-首页-小程序", "酒店"),
  A = m.hotelVm.storage,
  x = function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
      e = d._wx.getStorageSync("ihotel-city-2");
    try {
      if (e && !wx.elong_api.isGAT(e.id, e.name)) return 0 === e.fromType && "曼谷及周边" == e.name && (e.name = "曼谷"), m.hotelVm.clearCityLoc(e), m.hotelVm.delCurrentPage(e)
    } catch (t) {}
    if (t) {
      var a = {
        name: "曼谷",
        id: 110020517,
        address: "",
        isOutLand: 2,
        type: 1,
        countryName: "泰国",
        countryCode: "TH",
        attachment: {
          isOutLand: 2,
          isHotelId: 1
        },
        fromType: 0
      };
      return wx.setStorage({
        key: "ihotel-city-2",
        data: a
      }), a
    }
    return null
  },
  H = l.createHotelGeo,
  T = m.hotelVm.initCity(),
  L = T.hcity,
  C = T.zhcity,
  _ = T.mhcity;
module.exports = n(n(n(n(n({
  data: n(n(n(n(n({}, u.default.data), y.default.data), g.default.data), f.default.data), {}, {
    hotelLocationType: !1,
    hotelLocResType: 1,
    locationEnabled: 1,
    locationAuth: -1,
    hcity: L,
    hdatecheck: null,
    allDays: 1,
    keywords: [
      [],
      [],
      []
    ],
    priceStar: [],
    priceStarObj: {
      isOutLand: 0,
      values: [{}, {}],
      index: 0
    },
    hRoomNumber: 0,
    ihcity: {},
    zhcity: C,
    zhTime: "",
    zhDiff: "",
    zhDay: "",
    zkeywords: "",
    mhcity: _,
    minsuKeyword: {},
    minsuDateObj: null,
    hotelAiSug: !1,
    voiceOnlyVisible: !1
  }),
  selfData: {
    hotelFixType: 1,
    hotelLocation: {},
    hDate: "",
    hBackDate: "",
    ihDate: "",
    ihBackDate: "",
    zhDate: "",
    minsuDate: "",
    minsuBackDate: "",
    choosePrice: [
      [],
      []
    ],
    chooseStar: [
      [],
      []
    ],
    iHotelLocalTime: null,
    hotelUseNewLocation: !0,
    h5hourroomswitch: {
      swicth: !1,
      link: ""
    }
  }
}, u.default.methods), y.default.methods), g.default.methods), f.default.methods), {}, {
  _hotelTouchMove: function(t) {
    this._$touchmove && this._$touchmove(t)
  },
  _hotelTouchStart: function(t) {
    this._$touchstart && this._$touchstart(t)
  },
  _hotelTouchEnd: function(t) {
    this._$touchend && this._$touchend(t)
  },
  _hotelTouchCancel: function(t) {
    this._$touchcancel && this._$touchcancel(t)
  },
  _hotelTap: function(t) {
    this._$tap && this._$tap(t)
  },
  hotelPageInit: function(t) {
    var e = this,
      a = t.type,
      o = this.data,
      i = o.active,
      n = o.hotelActive;
    3 == i && (0 == n ? (m.hotelVm.hotelOnReady(), m.hotelVm.hotelOnReady = function() {}) : 2 == n ? (m.hotelVm.zHotelOnReady(), m.hotelVm.zHotelOnReady = function() {}) : 3 == n ? (m.hotelVm.mHotelOnReady(), m.hotelVm.mHotelOnReady = function() {}) : 1 == n ? (m.hotelVm.iHotelOnReady(), m.hotelVm.iHotelOnReady = function() {}) : m.commonVm.throwErr(new Error("hotelActive:".concat(n, ";"))), 1 == a && m.hotelVm.initLocEvent.listen((function() {
      e.sendHotelXlog({
        active: i,
        hotelActive: n
      })
    })), this.sendHotelXlog())
  },
  onLoad: function(t) {
    var e = this;
    m.hotelVm.getParent = function() {
      return e
    }, m.hotelVm.init(t), this.getTicket(), getApp().globalData.hotel.toHotelLocation = this.toHotelLocation.bind(this), this.toSetGlobalHotelData(), m.hotelVm._createHotelGeo = H = function() {
      var t = i(o().mark((function t(a, i) {
        var n;
        return o().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return e.setState({
                hotelLocationType: !0,
                hotelLocResType: 1
              }), n = function() {
                var t = m.hotelVm.json(arguments.length <= 0 ? void 0 : arguments[0]),
                  a = t && t.lat && t.lng;
                e.setState({
                  hotelLocationType: !1,
                  hotelLocResType: a ? 2 : 3
                }), m.hotelVm.locInfo = e.selfData.hotelLocation = arguments.length <= 0 ? void 0 : arguments[0], i && i.apply(void 0, arguments);
                var o = e.data,
                  n = o.locationAuth,
                  l = o.locationEnabled;
                a ? (0 !== n && e.setState({
                  locationAuth: 0
                }), 2 !== l && e.setState({
                  locationEnabled: 2
                })) : 1 !== n && m.hotelVm.getLocationAuth().then((function(t) {
                  e.setState({
                    locationAuth: t,
                    locationEnabled: m.hotelVm.getLocationEnabled()
                  }), e.hotelLocViewEvent()
                })), e.duanzuViewEvent();
                try {
                  if (!t) return;
                  t.timeStamp = Date.now(), t.cityName = t.name || "", m.hotelVm.setLocationInfoLS(t);
                  var c = m.hotelVm.json(arguments.length <= 1 ? void 0 : arguments[1]);
                  m.hotelVm.ubtEvent({
                    category: "通用页",
                    action: "info",
                    label: "定位",
                    value: c
                  })
                } catch (t) {
                  m.commonVm.throwErr(t)
                }
              }, t.next = 4, m.hotelVm.notNetwork();
            case 4:
              if (!t.sent) {
                t.next = 8;
                break
              }
              n(), t.next = 9;
              break;
            case 8:
              (0, l.createHotelGeo)(a, n);
            case 9:
            case "end":
              return t.stop()
          }
        }), t)
      })));
      return function(e, a) {
        return t.apply(this, arguments)
      }
    }();
    var a = m.hotelVm.pageEvent = function(t, a) {
        var o = m.hotelVm.getTab(),
          i = o.category,
          l = o.ch,
          c = o.tab,
          h = e.data,
          s = h.hcity,
          r = h.mhcity,
          d = !!(0 == t && m.hotelVm.isgat(s) || 1 == t),
          u = m.hotelVm.getOf(),
          y = 0 == t ? {
            isOutLand: d,
            value: m.hotelVm.eLocationType()
          } : {
            i: t
          },
          g = d ? 179 : 2132,
          f = {};
        i = a || i, 3 == t && (y = {
          i: t,
          id: r.id,
          category: i
        }, g = m.hotelVm.isgat(r) || m.hotelVm.isOut(r) ? 378 : 181, f = {
          city: r.name
        }), m.commonVm.interceptFn("hotel_page_event_".concat(t), y) || p.newPage({
          pagename: "/page/home/index/index?wxrefid=".concat(e.data.wxrefid, "&tab=").concat(c),
          productCode: g,
          category: i,
          ch: l,
          of: u,
          hotelImmediately: !0,
          value: n(n({}, m.hotelVm.eLocationType()), f)
        })
      },
      c = function() {
        var t = i(o().mark((function t(e) {
          var a, i;
          return o().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                if (a = e.hotelActive, i = null, 0 == a ? (m.hotelVm.trace("9_2"), i = m.hotelVm.operationAB()) : 1 == a ? i = m.hotelVm.iOperationAB() : 3 == a && (i = m.hotelVm.mOperationAB()), t.t0 = !!i, !t.t0) {
                  t.next = 7;
                  break
                }
                return t.next = 6, i;
              case 6:
                t.t0 = t.sent;
              case 7:
                if (!t.t0) {
                  t.next = 11;
                  break
                }
                m.commonVm.execSubFn("getHotelNewGuest", e), t.next = 12;
                break;
              case 11:
                m.hotelVm.initLocEventListen((function() {
                  m.commonVm.getElongCardNo().then((function() {
                    0 === e.hotelActive && m.hotelVm.trace("9_2"), m.commonVm.execSubFn("getHotelNewGuest", e)
                  }))
                }));
              case 12:
              case "end":
                return t.stop()
            }
          }), t)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }();
    m.hotelVm.readyHash = {}, m.hotelVm.hotelOnReady = function() {
      var t = {
        active: 3,
        hotelActive: 0
      };
      m.hotelVm.readyHash[0] = 1, a(0), m.hotelVm.initLocEvent.listen((function(o) {
        a(0), e.getNotice(t), e.getHotelIcon(t), m.commonVm.execSubFn("getHotelSug", {
          isFirst: 1
        }, t), m.commonVm.getElongCardNo().then((function() {
          m.hotelVm.trace(9), m.commonVm.execSubFn("getHotelPointRank", t)
        })), m.hotelVm.sendICityInfo({
          hotelActive: 0
        }), e.getIhotelPeopleTip2(), e.getIhotelAdultAB(), m.commonVm.execSubFn("getHotelBtnTag")
      })), c(t)
    }, m.hotelVm.zHotelOnReady = function() {
      var t = {
        active: 3,
        hotelActive: 2
      };
      m.hotelVm.readyHash[2] = 1, a(2), m.hotelVm.initLocEvent.listen((function() {
        e.getNotice(t), e.getZhotelPreload(), m.commonVm.getElongCardNo().then((function() {
          m.commonVm.execSubFn("getZhotelFeedsTab", t)
        }))
      }))
    }, m.hotelVm.mHotelOnReady = function() {
      var t = {
        active: 3,
        hotelActive: 3
      };
      m.hotelVm.readyHash[3] = 1, a(3), m.hotelVm.initLocEvent.listen((function(o) {
        a(3), m.hotelVm.tabMIDate || e.setMinsuDate2(m.hotelVm._minsuDate, m.hotelVm._minsuBackdate), e.getNotice(t), e.getHotelIcon(t), e.getMinsuPreload(), m.commonVm.getElongCardNo().then((function() {
          m.commonVm.execSubFn("getHotelPointRank", t), m.commonVm.execSubFn("getMinsuSug", t)
        }))
      })), c(t), e.getMHotelUrlSwitch(), e.getMinsuFilterAB()
    }, m.hotelVm.iHotelOnReady = function() {
      var t = {
        active: 3,
        hotelActive: 1
      };
      m.hotelVm.readyHash[1] = 1, a(1), m.hotelVm.initLocEvent.listen((function() {
        e.getNotice(t), e.getHotelIcon(t), m.commonVm.execSubFn("getHotelSug", {
          isFirst: 1
        }, t), m.commonVm.getElongCardNo().then((function() {
          m.commonVm.execSubFn("getHotelPointRank", t)
        })), e.getTimezone().then((function() {
          m.hotelVm.tabIDate || e.setIHotelDate(A.ihDate, A.ihBackDate, 2)
        })), e.getIhotelPeopleTip2(), m.hotelVm.sendICityInfo({
          hotelActive: 1
        })
      })), c(t), e.getIhotelAdultAB()
    }, m.hotelVm.hotelOnShow = function() {
      var t = e.data,
        o = t.active,
        i = t.hotelActive;
      if (3 == o) {
        var n = {
          active: o,
          hotelActive: i
        };
        2 == i && e.getZhotelPreload(), 1 == i && e.getTimezone(), e.getIhotelAdultAB(), setTimeout((function() {
          a(i), e.getDataFromHotelList(), e.getNotice(), e.getHotelIcon(), m.commonVm.execSubFn("getHotelSug", "", n), m.commonVm.execSubFn("getMinsuSug", n), e.ihotelPeopleUpdate(), e.getMHotelUrlSwitch(), m.commonVm.rmInterceptKey("getHotelUnpaid"), m.commonVm.getElongCardNo().then((function() {
            m.commonVm.execSubFn("getHotelNewGuest", n), m.commonVm.execSubFn("getZhotelFeedsTab", n), m.commonVm.execSubFn("getHotelPointRank", n)
          }));
          var t = m.hotelVm.getCity();
          t && t.address && (0 !== e.data.locationAuth && e.setState({
            locationAuth: 0
          }), 3 === e.data.hotelLocResType && e.setState({
            hotelLocResType: 2
          })), e.duanzuViewEvent()
        }))
      }
    };
    try {
      wx.tn.AsyncModWrap.invokeMethodAsync("listenHomeBasePerformance", this)
    } catch (t) {}
  },
  homeLoad: function(t) {
    var e = m.hotelVm.initCity(),
      a = e.hcity,
      o = e.zhcity,
      i = e.mhcity,
      n = x(!0) || this.data.ihcity;
    3 == t.tab && t.cityname && t.cityid && (a = {
      name: t.cityname,
      id: t.cityid,
      address: "",
      fromType: 2
    }), 6 == t.tab && t.cityname && t.cityid && (n = {
      name: t.cityname,
      id: t.cityid,
      address: "",
      fromType: 2
    }), this.setState({
      hcity: a,
      ihcity: n,
      zhcity: o,
      mhcity: i
    });
    try {
      t.of && wx.elong_api.setCookie("outerFrom", t.of, +new Date + 18e5)
    } catch (t) {
      console.log(t)
    }
  },
  setHotelActiveFn: function(t, e, a) {
    var o = this,
      i = {
        hotelActive: e
      };
    this.setPrevMinsuDate(), m.hotelVm.hasChangeCity = !1, t && this.toSyncHotelCity(e, a), this.toSyncHotelDate({
      oldHotelActive: a
    }), this.checkDuanzuPriceMode();
    var n = this.data.mhcity;
    t && 0 == e && (m.hotelVm.eLocType = "lastnear"), 0 == e && m.hotelVm.hasChangeCity && (m.hotelVm.pageEvent(0), this.clearKeysPrice(0));
    var l = function() {
      m.commonVm.execSubFn("getHotelNewGuest", null, 1), m.commonVm.execSubFn("getZhotelFeedsTab"), o.getHotelIcon(), o.getMinsuPreload(), o.getZhotelPreload()
    };
    1 == e ? this.getTimezone().then((function() {
      setTimeout((function() {
        l()
      }))
    })) : 3 == e && m.hotelVm.isOut(n) ? this.getTimezone(n).then((function() {
      setTimeout((function() {
        l()
      }))
    })) : l(), this.getIhotelAdultAB(), this.getNotice(), m.commonVm.execSubFn("getHotelSug", "", i), m.commonVm.execSubFn("getMinsuSug", i), m.commonVm.execSubFn("getHotelPointRank", i), this.duanzuViewEvent(), this.aiSugViewEvent()
  },
  toSyncHotelCity: function(t, e) {
    var a;
    if (!this.toSyncIHotelCity(t, e)) {
      var o = this.data,
        i = o.keywords,
        n = o.minsuKeyword,
        l = o.hcity,
        c = o.zhcity,
        h = o.mhcity,
        s = {
          0: l,
          2: c,
          3: h
        },
        r = s[e];
      r = null !== (a = r) && void 0 !== a && a.validType || m.hotelVm.isOut(r) ? null : r;
      var d = m.hotelVm.preTabCity = r || m.hotelVm.preTabCity,
        u = s[t],
        y = d && u && (d.id != u.id || d.address != u.address) ? d : null;
      if (y && y.address && (y = m.hotelVm.getInitCityObj() || y), y && y.address && u && y.address == u.address && (y = null), m.hotelVm.isgat(y) && 2 == t) {
        wx.showToast({
          title: "当前城市没有钟点房资源，去看看其他类别吧~",
          icon: "none",
          duration: 3e3
        })
      }
      return y && 0 == t && (i[0] = "", l = y, this.setState({
        keywords: i,
        hcity: l
      })), y && 2 == t && (i[2] = "", c = y, this.setState({
        keywords: i,
        zhcity: c
      })), y && 3 == t && (n = {}, h = y, this.setState({
        minsuKeyword: n,
        mhcity: h
      })), y && u && (m.hotelVm.hasChangeCity = y.id != u.id), !!y
    }
  },
  toSyncIHotelCity: function(t, e) {
    var a = this.data,
      o = (a.keywords, a.minsuKeyword),
      i = a.ihcity,
      n = a.mhcity,
      l = a.hcity,
      c = a.zhcity,
      h = 0,
      s = n.id != i.id || n.address != i.address,
      r = m.hotelVm.isOut(n),
      d = {
        0: l,
        1: i,
        2: c,
        3: n
      } [e] || {};
    if (3 == e && r) {
      if (1 == t && s) {
        var u = m.commonVm.json(n);
        m.hotelVm.hasChangeCity = u.id != this.data.ihcity.id, this.setState({
          ihcity: u
        }), this.clearKeysPrice(), wx.setStorage({
          key: "ihotel-city-2",
          data: u
        }), h = 1
      }
    } else 1 == e && 3 == t ? (s && ((n = m.commonVm.json(i)).type = 1, o = {}, m.hotelVm.hasChangeCity = n.id != this.data.mhcity.id, this.setState({
      mhcity: n,
      minsuKeyword: o
    })), h = 1) : 3 == t && r && d && d.validType && (h = 1);
    return h
  },
  toSyncHotelDate: function(t) {
    var e = this,
      a = (t.oldHotelActive, t.needChange),
      o = this.data.hotelActive,
      i = this.selfData,
      n = i.hDate,
      l = i.hBackDate,
      c = i.ihDate,
      h = i.ihBackDate,
      s = i.zhDate,
      r = i.minsuDate,
      d = i.minsuBackDate,
      u = m.hotelVm.startSyncDate,
      y = m.hotelVm.endSyncDate,
      g = m.hotelVm.hasChangeCity;
    u && y && m.hotelVm.initLocOver && (0 == o && (u != n || y != l || g) && this.setHomeInnerHotelDate([u, y]), 1 == o && (u != c || y != h || g) && (m.hotelVm.tabIDate = 1, this.getTimezone().then((function() {
      e.setIHotelDate(u, y)
    }))), 2 == o && (u != s || g) && this.setZhotelDate(u), 3 == o && (u != r || y != d || g || a) && (m.hotelVm.tabMIDate = 1, this.setMinsuDate2(u, y)))
  },
  setHotelSyncDate: function(t, e) {
    var a = this.data.hotelActive,
      o = this.selfData,
      i = o.hDate,
      n = o.hBackDate,
      l = o.ihDate,
      c = o.ihBackDate,
      h = o.zhDate,
      s = o.minsuDate,
      r = o.minsuBackDate;
    if (t && e) return m.hotelVm.startSyncDate = wx.tcDate(t).format(), void(m.hotelVm.endSyncDate = wx.tcDate(e).format());
    0 == a && (m.hotelVm.startSyncDate = i, m.hotelVm.endSyncDate = n), 1 == a && (m.hotelVm.startSyncDate = l, m.hotelVm.endSyncDate = c), 2 == a && (m.hotelVm.startSyncDate = h, m.hotelVm.endSyncDate = wx.tcDate(h).add(1, "day").format()), 3 == a && (m.hotelVm.startSyncDate = s, m.hotelVm.endSyncDate = r)
  },
  onShow: function() {
    var t = this.data,
      e = (t.active, t.hotelActive, v.globalData.hotel);
    if (e.setHomeDataPre && (this.hotelParamBackFill(e.setHomeDataPre), e.setHomeDataPre = null), e.setHomeInnerHotelDatePre) try {
      this.setHomeInnerHotelDate(e.setHomeInnerHotelDatePre)
    } catch (t) {} finally {
      e.setHomeInnerHotelDatePre = null
    }
  },
  onPullDownRefresh: function() {
    var t = this.data,
      e = t.active,
      a = t.hotelActive;
    if (3 == e) {
      var o = {
        active: e,
        hotelActive: a
      };
      this.getMHotelUrlSwitch(), m.commonVm.rmInterceptKey("getHotelUnpaid"), m.commonVm.getElongCardNo().then((function() {
        m.commonVm.execSubFn("getHotelNewGuest", o), m.commonVm.execSubFn("getHotelPointRank", o, 1)
      }))
    }
  },
  hotelTabEvent: function() {
    var t = this,
      e = m.commonVm.getEntrance(),
      a = 0;
    !m.hotelVm.appStartTime && getApp().appStartTime && (m.hotelVm.appStartTime = 2 === e ? getApp().appStartTime : Date.now(), a = Date.now() - getApp().appStartTime), m.hotelVm.trace(3, {
      e: e,
      d: a
    }), this.hinit(this.options), this.ihotelPeopleUpdate(), this.initHotelBusness(), this.getCHotelCity(), m.hotelVm.eLocType = "autonear";
    var o = !0,
      i = m.hotelVm.tdata,
      n = i.hcity,
      l = i.hkeyword,
      c = this.data.keywords,
      h = {};
    n && !m.hotelVm.locTimeout(n) && (h.hcity = n, l && (c[0] = l), m.hotelVm.eLocType = "lastnear", o = !1, this.setState(h)),
      function() {
        if (1 != t.options.isSwitch && o) {
          m.hotelVm.getLocationInfoLS() || function() {
            var t = wx.tcUtil.getLocInfo();
            return t && t.lat && t.lng
          }() ? (t.setState({
            locationAuth: 0,
            locationEnabled: 2,
            keywords: ["", "", ""]
          }), m.hotelVm.trace("5_1"), t.hotelAutoLocation()) : wx.tcCommon.getPrivacyAuthorization().then((function(e) {
            t.handleTabEventHotelLocation(e && e.agree)
          }))
        } else m.hotelVm.trace("4_2"), m.hotelVm.initLocOver = 1, m.hotelVm.initLocEvent.trigger(), m.hotelVm.getUserLocationAuth().then((function(e) {
          t.setState({
            locationAuth: e,
            locationEnabled: m.hotelVm.getLocationEnabled()
          })
        }))
      }(), setTimeout((function() {
        m.hotelVm.initLocEvent2.trigger(), t.hotelAuthorize()
      }), 2e3), (0, d.getUnionid)((function() {
        t.getClockHotelDisaster()
      })), this.setHotelSyncDate(),
      function() {
        var e = t.data.hotelOperationList,
          a = !1;
        for (var o in e) {
          var i = e[o],
            n = A.operations2[o];
          i && i.init && n && !n.init && (e[o] = n, a = !0)
        }
        a && t.setState({
          hotelOperationList: e
        })
      }();
    var s = "20260331_WX_duanzupindao",
      r = "20260327_AISearch_WX";
    w.getAbTesting([s, r], (function(e) {
      var a = "A" == e[s] || "B" == e[s];
      a ? m.commonVm.getConfigData().then((function(e) {
        var o, i = {};
        ((null == e || null === (o = e.hotel) || void 0 === o ? void 0 : o.duanzuCitys) || []).forEach((function(t) {
          +t && (i[t] = 1, i[+t] = 1)
        })), t.setState({
          isDuanzuAB: a,
          duanzuCitys: i
        }), t.duanzuViewEvent()
      })) : t.setState({
        isDuanzuAB: a
      });
      var o = wx.tcUtil.getSystemInfoSync() || {};
      m.commonVm.getConfigData().then((function(a) {
        var i, n = (null == a || null === (i = a.hotel) || void 0 === i ? void 0 : i.aiSug) || {},
          l = (null == n ? void 0 : n.blockeds) || {},
          c = !(null == n || !n.switch),
          h = "A" == e[r] || "B" == e[r],
          s = !l["".concat(o.platform, "-").concat(o.version)],
          d = o.SDKVersion && -1 != wx.tcUtil.compareVersion(o.SDKVersion, "3.0.2");
        t.setState({
          hotelAiSug: c && h && s && d
        }), console.log("hotelAiSug", c, h, s, d), t.aiSugViewEvent()
      }))
    }))
  },
  handleTabEventHotelLocation: function(t) {
    var e = this;
    return i(o().mark((function a() {
      var i, l;
      return o().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return m.hotelVm.trace(4), a.next = 3, m.hotelVm.getUserLocationAuth();
          case 3:
            if (i = a.sent, e.setState({
                locationAuth: i,
                locationEnabled: m.hotelVm.getLocationEnabled(),
                keywords: ["", "", ""]
              }), m.hotelVm.trace(5, {
                locationAuth: e.data.locationAuth,
                locationEnabled: e.data.locationEnabled
              }), l = function() {
                m.hotelVm.trace(6);
                var t = m.hotelVm.getDefCity(),
                  a = x(!0);
                e.setState({
                  hcity: n(n({}, t), {}, {
                    tab: 0
                  }),
                  ihcity: n(n({}, a), {}, {
                    tab: 1
                  }),
                  zhcity: n(n({}, t), {}, {
                    tab: 2
                  }),
                  mhcity: n(n({}, t), {}, {
                    tab: 3
                  })
                }), m.commonVm.getUnionid((function() {
                  m.hotelVm.initLocOver = 1, m.hotelVm.initLocEvent.trigger()
                }))
              }, !t) {
              a.next = 17;
              break
            }
            return a.next = 9, m.hotelVm.notNetwork();
          case 9:
            if (!a.sent) {
              a.next = 13;
              break
            }
            a.t1 = l(), a.next = 14;
            break;
          case 13:
            a.t1 = 0 === i ? e.hotelAutoLocation() : (e.hotelLocViewEvent(), void l());
          case 14:
            a.t0 = a.t1, a.next = 18;
            break;
          case 17:
            a.t0 = l();
          case 18:
            return a.abrupt("return", a.t0);
          case 19:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  hotelParamBackFill: function(t) {
    var e = this,
      a = t.tab,
      o = t.date;
    if (1 == a && (1 != this.data.hotelActive && this.setState({
        hotelActive: 1
      }), o && 2 == o.length)) {
      var i = V.format(o[0], "yyyy-MM-dd"),
        n = V.format(o[1], "yyyy-MM-dd");
      this.setIHotelDate(i, n), this.getTimezone().then((function() {
        e.setIHotelDate(i, n), e.setHotelSyncDate()
      }))
    }
  },
  hotelAutoLocation: function() {
    var t = this;
    m.hotelVm.trace(7);
    var e = m.hotelVm.getLocationInfoLS(),
      a = this.data.hotelActive;
    H([a, {
      auto: 1
    }], (function(a) {
      var o = m.commonVm.json(a),
        i = m.commonVm.json(m.hotelVm.getLocationInfoLS());
      m.hotelVm.clearCityLoc(i);
      var l = null,
        c = null,
        h = null,
        s = null,
        r = !!(o && o.lat && o.lng);
      m.hotelVm.trace(8, {
        _isok: r
      }), r && 0 == o.type ? (l = o, c = o, s = o) : i && 0 === i.type ? (l = i, c = i, s = i) : (l = m.hotelVm.getDefCity(), c = m.hotelVm.getDefCity(), s = m.hotelVm.getDefCity()), r && 1 == o.type ? (h = o, wx.setStorage({
        key: "ihotel-city-2",
        data: h
      }), s = m.commonVm.json(o)) : h = x();
      var d = r && t.isNewMinsuTab(),
        u = {
          3: 1,
          6: 1,
          7: 1,
          26: 1
        } [t.options.tab],
        y = !e || o && e && e.id && e.type !== o.type;
      if (r && !u && y && !d) {
        m.hotelVm.changeArea = !0;
        var g = 1 == t.data.hotelActive ? 1 : 0,
          f = 1 == o.type ? 1 : 0;
        if (g != f) {
          m.hotelVm.changeAreaTab = !0;
          var v = m.hotelVm.getTab(f).tab;
          t.setHotel("", v)
        }
      }
      t.setState({
        hcity: n(n({}, l), {}, {
          tab: 0
        }),
        ihcity: n(n({}, h), {}, {
          tab: 1
        }),
        zhcity: n(n({}, c), {}, {
          tab: 2
        }),
        mhcity: s,
        minsuKeyword: {}
      }), m.commonVm.getUnionid((function() {
        m.hotelVm.initLocOver = 1, m.hotelVm.initLocEvent.trigger()
      }))
    }))
  },
  calInnerHotelDate: function(t, e) {
    var a = this,
      o = {},
      i = function(t) {
        return new Date(new Date(t).setHours(0, 0, 0, 0))
      },
      n = function(t, e) {
        return V.addDay(t, e).date
      },
      l = function(t) {
        return V.format(i(t), "MM月dd日")
      },
      c = m.hotelVm.getServerTimeDiff(),
      h = new Date(Date.now() + c);
    !V.isValidDate(h) && (h = new Date);
    var s = h.getHours() <= 5;
    o.nowIsNight = s;
    var r = !1;
    t || (t = d._wx.getStorageSync("hotel-date"), r = !0), e || (e = d._wx.getStorageSync("hotel-backdate"), r = !0);
    var u = e;
    if (r) try {
      var y = i(t),
        g = i(e),
        f = Math.floor((y - h) / 864e5),
        v = Math.floor((g - h) / 864e5);
      f > 177 && (t = V.format(h, "yyyy-MM-dd")), v > 178 && (e = V.format(i(n(1, t)), "yyyy-MM-dd"))
    } catch (o) {
      t = d._wx.getStorageSync("hotel-date"), e = d._wx.getStorageSync("hotel-backdate")
    }
    s ? (!V.isValidDate(t) || i(t) < i(n(-1, h)) ? o.indate = i(n(-1, h)) : o.indate = i(t), !V.isValidDate(e) || o.indate >= i(e) ? o.backdate = i(n(1, o.indate)) : o.backdate = i(e)) : (!V.isValidDate(t) || i(t) <= i(h) ? o.indate = i(h) : o.indate = i(t), !V.isValidDate(e) || i(e) <= o.indate ? o.backdate = i(n(1, o.indate)) : o.backdate = i(e)), o.allDays = parseInt((o.backdate - o.indate) / 864e5), o.indateShow = "", o.indateTag = "", o.backdateShow = "", o.backdateTag = "", o.bannerShow = {
      isShow: !1,
      txt: ""
    };
    var D = function(t) {
      return a.dateDiff(t, i(h)) || V.format(t, "ww")
    };
    return s ? (i(o.indate).getTime() == i(n(-1, h)).getTime() ? (o.indateShow = l(h), o.indateTag = "今天凌晨") : i(o.indate).getTime() == i(h).getTime() ? (o.indateShow = l(o.indate), o.indateTag = "今天中午") : (o.indateShow = l(o.indate), o.indateTag = D(o.indate)), i(o.backdate).getTime() == i(h).getTime() ? (o.backdateShow = l(o.backdate), o.backdateTag = "今天中午", o.bannerShow = {
      isShow: !0,
      txt: "如果您不是今天中午离店，请更改"
    }) : (o.backdateShow = l(o.backdate), o.backdateTag = D(o.backdate)), i(o.indate).getTime() == i(n(-1, h)).getTime() && i(o.backdate).getTime() != i(h).getTime() && (o.bannerShow = {
      isShow: !0,
      txt: "如果您不是今天凌晨入住，请更改"
    })) : (o.indateShow = l(o.indate), o.indateTag = D(o.indate), o.backdateShow = l(o.backdate), o.backdateTag = D(o.backdate)), console.log("calInnerHotelDate", o), wx.tcDate(u).format() != wx.tcDate(o.backdate).format() && (m.hotelVm.rm_rooml_s = 1), o
  },
  setHomeInnerHotelDate: function(t) {
    var e = t[0],
      a = t[1];
    "string" == typeof t[0] && (e = new Date(t[0].replace(/-/g, "/"))), "string" == typeof t[1] && (a = new Date(t[1].replace(/-/g, "/")));
    var o = this.calInnerHotelDate(e, a);
    this.selfData.hDate = V.format(o.indate, "yyyy-MM-dd"), this.selfData.hBackDate = V.format(o.backdate, "yyyy-MM-dd"), this.setState({
      hdatecheck: o
    }), d._wx.setStorageSync("hotel-date", this.selfData.hDate), d._wx.setStorageSync("hotel-backdate", this.selfData.hBackDate), v.globalData.hotel.hotelStartDate = this.selfData.hDate, v.globalData.hotel.hotelEndDate = this.selfData.hBackDate
  },
  selectMinsuCity: function() {
    this.isNewMinsuTab() && this.selectMinsuCityNew()
  },
  hinit: function(t) {
    var e = this,
      a = V.isValidDate,
      o = m.hotelVm.getServerTimeDiff(),
      i = new Date(Date.now() + o);
    a(i) || (this.tcTrackEvent("", "酒店日期错误", "now", o), i = new Date);
    var n = V.addDay(-1, i),
      l = V.addDay(0, i),
      c = V.addDay(1, i);
    n.date.setHours(0, 0, 0, 0), l.date.setHours(0, 0, 0, 0), c.date.setHours(0, 0, 0, 0), A.zhDate = a(A.zhDate) ? A.zhDate : "";
    var h = A.zhDate || l.day;
    Date.parse(h.replace(/-/g, "/")) < Date.parse(l.day.replace(/-/g, "/")) && (h = l.day);
    var s = "",
      r = "";
    3 == t.tab && (s = t.indate || "", r = t.outdate || ""),
      function() {
        var t = e.calInnerHotelDate(s, r);
        e.selfData.hDate = V.format(t.indate, "yyyy-MM-dd"), e.selfData.hBackDate = V.format(t.backdate, "yyyy-MM-dd"), wx.setStorage({
          key: "hotel-date",
          data: e.selfData.hDate
        }), wx.setStorage({
          key: "hotel-backdate",
          data: e.selfData.hBackDate
        }), v.globalData.hotel.hotelStartDate = e.selfData.hDate, v.globalData.hotel.hotelEndDate = e.selfData.hBackDate, e.setState({
          hdatecheck: t
        })
      }(), this.selfData.zhDate = h, this.setState({
        keywords: this.data.keywords,
        zhTime: V.format(h, "MM月dd日"),
        zhDiff: this.dateDiff(h, i),
        zhDay: V.format(h, "ww")
      });
    var d = A.minsuDate || "",
      u = A.minsuBackDate || "",
      y = this.setMinsuDateObj(d, u);
    this.setState({
      minsuDateObj: y
    }), this.selfData.minsuDate = y.indate, this.selfData.minsuBackDate = y.backdate, this.setPrevMinsuDate("init"), m.hotelVm._minsuDate = d, m.hotelVm._minsuBackdate = u, 6 == t.tab && (A.ihDate = t.indate || A.ihDate || "", A.ihBackDate = t.outdate || A.ihBackDate || ""), this.setIHotelDate(A.ihDate, A.ihBackDate)
  },
  ticket: "",
  getTicket: function() {
    var t = this;
    w.getUnionid((function() {
      w.getTcTicket((function(e) {
        t.ticket = e
      }))
    }), (function() {}), !1)
  },
  keywordsHandler: function() {
    m.hotelVm.isLock() || (3 == this.data.hotelActive ? this.mKeywordsHandler() : this._keywordsHandler())
  },
  _keywordsHandler: function() {
    var t = this;
    this.toSetGlobalHotelData();
    var e = this.data,
      a = e.hotelActive,
      o = e.hcity;
    if (2 == a) return this.zKeywordsHandler(), void m.hotelVm.ubtEvent({
      label: "搜索关键字",
      ch: "clockhotel_entrybar"
    });
    if (k("关键词", this.getTabName()), 0 == a && m.hotelVm.ubtEvent({
        label: "搜索关键字",
        value: n({}, m.hotelVm.eLocationType()),
        ch: "hotel_entrybar",
        isOutLand: m.hotelVm.isgat(o)
      }), 1 == a && m.hotelVm.ubtEvent({
        label: "搜索关键字",
        ch: "hotel_oversea_search",
        isOutLand: 1
      }), 1 == this.data.hotelActive) {
      var i = this.data,
        l = i.hotelActive,
        c = i.keywords,
        s = i.ihcity,
        r = this.selfData,
        d = r.ihDate,
        u = r.ihBackDate,
        y = r.choosePrice,
        g = r.chooseStar,
        f = y[1] || {},
        v = g[1] || [],
        D = {
          localMsg: m.hotelVm.getLocalMsg(),
          indate: d,
          outdate: u,
          cityName: s.name,
          cityId: s.id,
          type: +l,
          searchTxt: (c[l] || {}).name || "",
          isListV2: 1,
          isOutLand: s.isOutLand,
          isgat: m.hotelVm.isgat(s),
          starlevels: v.map((function(t) {
            return t.type
          })).join(",") || "",
          lowprice: f.lowPrice,
          highprice: f.highPrice,
          ch: "entrybar_global"
        };
      m.hotelVm.delEmpty(D), (0, h.default)(D), console.log("openHotelKeyword", D)
    } else if (0 == this.data.hotelActive) {
      o.validType ? this.toSelectHotelCity() : function(e) {
        ! function() {
          var a = t.data,
            o = a.hotelActive,
            i = a.hcity,
            n = (a.zhcity, t.selfData),
            l = n.choosePrice,
            c = n.chooseStar,
            s = +t.data.hotelActive,
            r = i,
            d = {
              localMsg: m.hotelVm.getLocalMsg(),
              indate: t.selfData.hDate,
              outdate: t.selfData.hBackDate,
              type: 0,
              isListV2: 1,
              isgat: m.hotelVm.isgat(r),
              cityName: r.name,
              cityId: r.id,
              isOutLand: r.isOutLand || 0,
              ch: {
                0: "entrybar",
                2: "entrybar_clock"
              } [o] || ""
            },
            u = t.data.keywords[s] || {};
          if (u.name && (d.searchTxt = u.name), e && e.fromAfterCity && (d.routerMode = "redirectTo"), 0 == o) {
            var y = l[0] || {},
              g = {
                starlevels: (c[0] || []).map((function(t) {
                  return t.type
                })).join(",") || "",
                lowprice: y.lowPrice,
                highprice: y.highPrice
              };
            Object.assign(d, g)
          }
          m.hotelVm.delEmpty(d), console.log("openHotelKeyword", d), (0, h.default)(d)
        }()
      }()
    }
  },
  setHotelCity: function(t) {
    if ((t = t || {}).id && t.name && t.hasOwnProperty("tab")) {
      t.type = m.hotelVm.isgat(t) ? 0 : m.hotelVm.isOut(t) ? 1 : 0, 2 == t.tab && m.hotelVm.isOut(t) && (t.tab = 1);
      var e = ["hcity", "ihcity", "zhcity"][t.tab];
      e && this.setState(a({}, e, t));
      var o = +t.tab;
      this.setState({
        hotelActive: o
      }), 1 == t.tab && wx.setStorage({
        key: "ihotel-city-2",
        data: m.hotelVm.delCurrentPage(t)
      }), this.clearKeysPrice(), wx.setStorage({
        key: "home-hotelActive",
        data: o
      }), p.page("page/home/index/index?wxrefid=" + this.data.refId + "&tab=" + (1 == t.tab ? 6 : 3), 1 == t.tab ? 2024 : 2001)
    }
  },
  setHotelKeyWord: function(t) {
    console.log("酒店关键词回填:", t);
    var e = t;
    this.data.keywords[this.data.hotelActive] = t, this.setState({
      keywords: this.data.keywords
    }), !m.hotelVm.kwLocCoexist(t) && this.clearCityAddress(), t && (this.getCHotelCity(), t.nameCn = t.name, t.cityid = this.cHotelCity.id, 1 != this.data.hotelActive && delete(e = Object.assign({}, e)).sugActInfo)
  },
  getDataFromHotelList: function() {
    var t = v.globalData.hotel.toHomeData || {};
    if (v.globalData.hotel.toHomeData = {}, t.priceStarData && this.onhpristarchange({
        detail: t.priceStarData
      }, 2), m.hotelVm.hasRoom) {
      var e = +d._wx.getStorageSync("roomNumber") || 1;
      this.setState({
        hRoomNumber: e
      })
    }
  },
  toSetGlobalHotelData: function() {
    var t = this,
      e = Object.assign(v.globalData.hotel, {
        toHomeData: {},
        currentTabIndex: this.data.hotelActive,
        hotelStartDate: this.selfData.hDate,
        hotelEndDate: this.selfData.hBackDate,
        iHotelStartDate: this.selfData.ihDate,
        iHotelEndDate: this.selfData.ihBackDate,
        clockHotelStartDate: this.selfData.zhDate,
        hotelLocation: this.selfData.hotelLocation,
        hotelKeyword: this.data.keywords[0],
        ihotelKeyword: this.data.keywords[1],
        clockhotelKeyword: this.data.keywords[2],
        iHotelCity: this.data.ihcity,
        hotelCity: this.data.hcity,
        clockhotelCity: this.data.zhcity,
        setHomeInnerHotelDate: function(e) {
          t.setHomeInnerHotelDate(e), t.setHotelSyncDate()
        },
        setCity: function(e) {
          e && e.address && e.lat && e.lng && (e.time = Date.now(), m.hotelVm.eLocType = "mannear"), e && e.address && 0 !== t.data.locationAuth && t.setState({
            locationAuth: 0
          }), t.setHotelCity(e);
          var a = t.data.hotelActive;
          0 == a || 1 == a && t.ihotelCityCB(), t.sendHotelXlog(), m.hotelVm.sendICityInfo()
        },
        setHotelKeyWord: function(e) {
          t.setHotelKeyWord(e)
        },
        setTabIndex: function(e) {
          t.setState({
            hotelActive: e
          }), p.page("page/home/index/index?wxrefid=" + t.data.refId + "&tab=" + (1 == e ? 6 : 3), 1 == e ? 2024 : 2001)
        }
      });
    v.globalData.hotel = e, this.data.pageScrollTop = m.commonVm.pageScrollTop || 0
  },
  onhpristarchange: function(t, e) {
    var a = t.detail || {};
    if (console.log(a), a.bgclose + "" != "true") {
      var o = this.data,
        i = o.hotelActive,
        l = o.hcity,
        c = o.ihcity,
        h = o.priceStar,
        s = o.priceStarObj;
      if (0 == i || 1 == i) {
        var r = 0 == i ? l.id : c.id,
          d = s.index = i;
        s.isOutLand = 0 == i ? m.hotelVm.isgat(l) ? 1 : 0 : 2;
        var u = "",
          y = "",
          g = {
            highPrice: -1,
            lowPrice: 0,
            txt: ""
          },
          f = [],
          v = [];
        if (a.priceRange) {
          u = "￥" + a.priceRange, v.push(u);
          var D = a.priceRange.split("-");
          g.lowPrice = D[0] || "", g.highPrice = D[1] ? "不限" == D[1] ? "-1" : D[1] : ""
        }
        a.stars && a.stars.length && (y = a.stars.map((function(t) {
          return t.text
        })).join("、"), v.push(y), f = a.stars.map((function(t) {
          return {
            type: t.value
          }
        })));
        var p = 0 == i && !m.hotelVm.isgat(l);
        if (2 != e && p && m.hotelVm.hasRoom && a.hasOwnProperty("roomNumber")) {
          var b = +a.roomNumber;
          this.setState({
            hRoomNumber: b
          }), wx.setStorage({
            key: "roomNumber",
            data: b
          }), m.hotelVm.ubtEvent({
            leadlabel: "间数筛选",
            label: "确认选择间数",
            value: n({
              roomnumber: b
            }, m.hotelVm.eLocationType())
          })
        }
        this.selfData.chooseStar[d] = f, this.selfData.choosePrice[d] = g, h[d] = v.join("、"), s.values[d] = n(n({}, a), {}, {
          id: r
        }), this.setState({
          priceStar: h,
          priceStarObj: s
        }), this.hotelPreload()
      }
    }
  },
  submitLevel: function(t) {
    this.clearPriceStar(+this.data.hotelActive, 1), this.hotelPreload()
  },
  clearKeywords: function(t) {
    var e = this.data,
      a = e.hotelActive,
      o = e.hcity,
      i = 0 == a && m.hotelVm.isgat(o) || 1 == a;
    i = 3 != a && i, this._clearKeywords(), this.clearPriceStar(+this.data.hotelActive, 1), this.hotelPreload(), this.getMinsuPreload(), this.getZhotelPreload(), m.hotelVm.ubtEvent({
      label: "关键词关闭",
      value: {},
      isOutLand: i
    })
  },
  _clearKeywords: function(t) {
    var e = (t || this.data).hotelActive,
      a = this.data.keywords;
    3 == e ? this.setState({
      minsuKeyword: {}
    }) : (a[e] = "", this.setState({
      keywords: a
    }))
  },
  clearCityAddress: function(t) {
    var e = (t || this.data).hotelActive,
      a = this.data,
      o = a.hcity,
      i = a.zhcity,
      l = a.mhcity,
      c = a.ihcity;
    0 == e ? o.address && (o = m.hotelVm.clearCityLoc(n({}, o)), this.setState({
      hcity: o
    })) : 1 == e ? c.address && (c = m.hotelVm.clearCityLoc(n({}, c)), this.setState({
      ihcity: c
    })) : 2 == e ? i.address && (i = m.hotelVm.clearCityLoc(n({}, i)), this.setState({
      zhcity: i
    })) : 3 == e && l.address && (l = m.hotelVm.clearCityLoc(n({}, l)), this.setState({
      mhcity: l
    }))
  },
  hcalendarHandler: function(t) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      var t = e.data,
        a = t.hotelActive,
        o = t.hcity,
        i = t.ihcity,
        l = t.mhcity,
        c = e.selfData,
        h = [
          [c.hDate, c.hBackDate],
          [c.ihDate, c.ihBackDate],
          [c.zhDate, c.zhBackDate],
          [c.minsuDate, c.minsuBackDate]
        ],
        s = m.hotelVm.getServerTimeDiff(),
        r = new Date(Date.now() + s),
        u = wx.tcDate(r).format(),
        y = r.getHours() <= 5,
        g = "",
        f = !1;
      if (1 == a || 3 == a && m.hotelVm.isOut(l)) {
        f = 1;
        var D = 1 == a ? i : l,
          p = e.getiHotelLocalTime();
        p ? (r = wx.tcDate(p.localTimeStr).$d, u = wx.tcDate(r).format(), y = r.getHours() <= 5) : y = !1, g = D.countryName || ""
      }
      var w = {};
      if (0 == a || 1 == a) {
        var S = 1 == a ? i : o;
        w = S.validType ? {} : {
          cityId: S.id,
          cityName: S.name,
          isOutLand: S.isOutLand,
          countryName: g
        }
      }
      var A = (m.hotelVm.dayConfig || {})[1 == a ? "outland" : "inland"] || {},
        x = (A.selectDays || 365) - 1,
        H = A.liveDays || 30,
        T = y ? wx.tcDate(u).add(-1, "d").format() : u,
        L = wx.tcDate(u).add(x, "d").format();
      b.show({
        basePageUrl: "../../../",
        currentDate: h[a],
        startDate: T,
        endDate: L,
        countryName: g,
        holidayParams: w,
        rangeText: ["入住", "离店"],
        tipsTop: !0,
        rangeTips: ["", "选择离店日期"],
        range: !0,
        soursePath: "hotel",
        hotelIsNight: y,
        today: r,
        fromHotel: 1 * a + 1,
        halfScreen: "skyline" == e.renderer,
        skylineMode: "skyline" == e.renderer,
        tipsMessage: 2 == a ? "入住离店时间为北京时间" : f ? y ? "当前为当地时间，今晨0-6点入住，入住日期请选择".concat(wx.tcDate(u).add(-1, "d").format("MM月DD日"), "。") : "入住离店时间为酒店当地时间" : 0 == a ? y ? "今晨0-6点入住，日期请选择今天凌晨" : "入住离店时间为北京时间" : 3 == a && y ? "今晨0-6点入住，日期请选择今天凌晨" : void 0,
        rangeUnPass: function(t) {
          return "请选择结束时间"
        },
        callback: function(t) {
          var o = this;
          if (2 == t.length) {
            if ((parseInt((t[1].times - t[0].times) / 864e5) || 1) > H) return setTimeout((function() {
              ! function(t) {
                m.commonVm.ubtEvent({
                  category: "微信同程入口-日历选择页-小程序",
                  action: "view",
                  label: "弹窗弹出曝光",
                  value: {
                    StartDate: t[0].date,
                    EndDate: t[1].date,
                    Page: "Home"
                  }
                })
              }(t)
            })), "如果您需要在酒店入住".concat(H, "天以上，请拨打客服热线400-666-1166，或修改入住时间。");
            var i = new Date(parseInt(t[0].times)),
              l = new Date(parseInt(t[1].times));
            if (0 == a) {
              var c = this.calInnerHotelDate(i, l);
              this.selfData.hDate = V.format(c.indate, "yyyy-MM-dd"), this.selfData.hBackDate = V.format(c.backdate, "yyyy-MM-dd"), this.setState({
                hdatecheck: c
              }), d._wx.setStorageSync("hotel-date", this.selfData.hDate), d._wx.setStorageSync("hotel-backdate", this.selfData.hBackDate), v.globalData.hotel.hotelStartDate = this.selfData.hDate, v.globalData.hotel.hotelEndDate = this.selfData.hBackDate
            } else 1 == a ? (this.setIHotelDate(i, l), this.getTimezone().then((function() {
              o.setIHotelDate(i, l), o.setIHotelDateStorage()
            }))) : 3 == a && (this.setPrevMinsuDate(), this.setMinsuDate2(i, l, 1, (function() {
              o.checkDuanzuPriceMode(), o.getMinsuPreload()
            })));
            setTimeout((function() {
                o.setHotelSyncDate(i, l)
              }), 100),
              function(t) {
                e.isDuanzuTab() && m.hotelVm.ubtEvent(n(n({}, e.getMinsuCategory()), {}, {
                  label: "入离日期确认",
                  value: {
                    indate: t[0].date,
                    outdate: t[1].date
                  }
                }))
              }(t)
          }
        }.bind(e)
      }), k("入店日期", "^tab选中:" + e.getTabName());
      var C = {
          0: "hotel_home",
          1: "hotel_oversea_date",
          3: "minsuhotel_home"
        } [a],
        _ = 0 == a && m.hotelVm.isgat(o) || 1 == a;
      C && m.hotelVm.ubtEvent(n(n({}, e.getMinsuCategory()), {}, {
        label: "入离日期",
        value: n({}, m.hotelVm.eLocationType()),
        ch: C,
        isOutLand: _
      }))
    }))
  },
  setMinsuDate: function(t, e, a) {
    var o = this.setMinsuDateObj(t, e);
    this.setState({
      minsuDateObj: o
    }), this.selfData.minsuDate = o.indate, this.selfData.minsuBackDate = o.backdate, a && m.hotelVm.setStorage({
      minsuDate: o.indate,
      minsuBackDate: o.backdate
    })
  },
  setMinsuDate2: function(t, e, a, o) {
    var i = this,
      n = this.data.mhcity;
    m.hotelVm.isOut(n) ? this.getTimezone(n).then((function() {
      i.setMinsuDate(t, e, a), o && o()
    })) : (this.setMinsuDate(t, e, a), o && o())
  },
  setMinsuDateObj: function(t, e) {
    var a = {},
      o = this.data.mhcity,
      i = m.hotelVm.isOut(o) ? this.getINow(o) : this.getNow(),
      n = wx.tcDate(i).add(-1, "day").format(),
      l = wx.tcDate(i).format(),
      c = wx.tcDate(i).add(1, "day").format(),
      h = wx.tcDate(i).add(2, "day").format(),
      s = function(t) {
        return t === l ? "今天" : t === c ? "明天" : t === h ? "后天" : wx.tcDate(t).format("ddd")
      },
      r = i.hour() <= 5,
      d = r ? n : l;
    return t = !V.isValidDate(t) || wx.tcDate(t).valueOf() < wx.tcDate(d).valueOf() ? d : wx.tcDate(t).format(), e = !V.isValidDate(e) || wx.tcDate(e).valueOf() <= wx.tcDate(t).valueOf() ? wx.tcDate(t).add(1, "day").format() : wx.tcDate(e).format(), a.nowIsNight = r, a.indate = t, a.backdate = e, a.indateShow = wx.tcDate(t).format("MM月DD日"), a.indateTag = s(t), a.backdateShow = wx.tcDate(e).format("MM月DD日"), a.backdateTag = s(e), a.allDays = wx.tcDate(e).diff(t, "d") || 1, r && (t === n ? (a.indateShow = wx.tcDate(l).format("MM月DD日"), a.indateTag = "今天凌晨", a.bannerShow = {
      isShow: !0,
      txt: "如果您不是今天凌晨入住，请更改"
    }) : t === l && (a.indateTag = "今天中午"), e === l && (a.backdateTag = "今天中午", a.bannerShow = {
      isShow: !0,
      txt: "如果您不是今天中午离店，请更改"
    })), a
  },
  zhcalendarHandler: function(t) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      var t, a;
      k("入店日期", e.getTabName()), m.hotelVm.ubtEvent({
        label: "入离日期",
        ch: "clockhotel_home"
      });
      var o = m.hotelVm.getServerTimeDiff(),
        i = ((null === (t = m.hotelVm.dayConfig) || void 0 === t || null === (a = t.inland) || void 0 === a ? void 0 : a.selectDays) || 365) - 1,
        n = new Date(Date.now() + o),
        l = V.format(n, "yyyy-MM-dd"),
        c = wx.tcDate(n).add(i, "d").format();
      b.show({
        basePageUrl: "../../../",
        selectDate: e.selfData.zhDate,
        startDate: l,
        endDate: c,
        soursePath: "hotel",
        fromHotel: 3,
        tipsMessage: "入住离店时间为北京时间",
        halfScreen: "skyline" == e.renderer,
        skylineMode: "skyline" == e.renderer,
        callback: function(t) {
          this.setZhotelDate(t.date), this.setHotelSyncDate(), this.getZhotelPreload()
        }.bind(e)
      })
    }))
  },
  cHotelCity: {},
  getCHotelCity: function(t) {
    var e = (t || this.data).hotelActive,
      a = this.data,
      o = a.hcity,
      i = a.ihcity,
      n = a.zhcity,
      l = a.mhcity;
    return this.cHotelCity = [o, i, n, l][e] || o, this.cHotelCity
  },
  getTabName: function(t) {
    var e = "";
    switch (1 * (t || this.data).hotelActive) {
      case 0:
        e = "国内酒店";
        break;
      case 1:
        e = "国际酒店";
        break;
      case 2:
        e = "钟点房";
        break;
      case 3:
        e = "民宿"
    }
    return e
  },
  clearKeysPrice: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
      e = this.data.hotelActive,
      a = +e;
    this.clearPriceStar(a), t && this._clearKeywords()
  },
  clearPriceStar: function(t, e) {
    var a = this.data,
      o = a.priceStarObj,
      i = a.priceStar,
      n = a.hotelActive,
      l = a.hcity,
      c = a.ihcity;
    if (t = +t, !e) {
      var h, s = null === (h = o.values[t]) || void 0 === h ? void 0 : h.id;
      if (0 == n && s && l.id == s) return;
      if (1 == n && s && c.id == s) return
    }
    0 !== t && 1 !== t || (this.selfData.choosePrice[t] = {}, this.selfData.chooseStar[t] = [], i[t] = "", o.values[t] = {}, this.setState({
      priceStar: i,
      priceStarObj: o
    }))
  },
  toHotelLocation: function(t, e, a, l, c) {
    var h = this;
    if (!this.data.hotelLocationType && 0 === this.data.locationAuth) {
      var s = {
        11: "hotel_mylocation",
        21: "hotel_oversea_location",
        31: "wxmylocation-clock",
        41: "minsuhotel_nearby"
      } [e = wx.tcUtil.get(t, "currentTarget.dataset.locType") || e];
      if (t && s) {
        m.hotelVm.ubtEvent(n(n({}, this.getMinsuCategory()), {}, {
          label: "我的附近",
          value: {},
          ch: s
        }))
      }
      getApp().syncIgnoreDo(this, (function() {
        var t = "tab选中:".concat(h.getTabName()),
          r = h.getProjectName();
        s && k("我的附近", "操作:点击^项目:".concat(r));
        var u = h.data.hotelActive;
        H([u, {
          useFakeResult: l && l.useFakeResult,
          fakeResult: l ? l.fakeResult : null
        }, "locType_".concat(e), e], function() {
          var l = i(o().mark((function i(l) {
            var s, r, y, g, f, v, D, b, w, V, S, A;
            return o().wrap((function(o) {
              for (;;) switch (o.prev = o.next) {
                case 0:
                  s = null;
                  try {
                    s = JSON.parse(JSON.stringify(l))
                  } catch (t) {}
                  if (getApp().unlockSyncDo(), s && s.lat && s.lng) {
                    o.next = 6;
                    break
                  }
                  if (3 == h.data.active && "page/home/index/index" == (null === (r = wx.tcUtil.getPage()) || void 0 === r ? void 0 : r.route)) {
                    o.next = 5;
                    break
                  }
                  return o.abrupt("return");
                case 5:
                  return o.abrupt("return", (h.clearCityAddress({
                    hotelActive: 0
                  }), h.clearCityAddress({
                    hotelActive: 1
                  }), h.clearCityAddress({
                    hotelActive: 2
                  }), h.clearCityAddress({
                    hotelActive: 3
                  }), k(a || "我的附近", t + "^定位状态:失败"), void h.xlog.send("home_location_fail")));
                case 6:
                  y = {}, g = 0 == s.type ? "国内" : "国际", y.hotelActive = 0 == s.type ? 0 : 1, 0 != s.type || 2 != u && 3 != u || (y.hotelActive = u), h.selfData.hotelLocation = s, f = m.hotelVm.delCurrentPage(s), 0 == s.type ? (y.hcity = s, y.zhcity = s, y.mhcity = s, y.ihcity = m.hotelVm.clearCityLoc(h.data.ihcity)) : (y.hcity = m.hotelVm.clearCityLoc(h.data.hcity), y.zhcity = m.hotelVm.clearCityLoc(h.data.zhcity), y.mhcity = m.hotelVm.clearCityLoc(h.data.mhcity), y.ihcity = s, wx.setStorage({
                    key: "ihotel-city-2",
                    data: f
                  }), 3 == u && (y.hotelActive = u, y.mhcity = m.hotelVm.json(s)));
                  try {
                    d._wx.setStorageSync("home-hotelActive", y.hotelActive)
                  } catch (t) {}
                  20 == e && 1 == u && 0 == y.hotelActive ? p.page("/page/home/index/index?wxrefid=" + h.data.refId + "&tab=3", "2001") : 10 == e && 0 == u && 1 == y.hotelActive && p.page("/page/home/index/index?wxrefid=" + h.data.refId + "&tab=6", "2001"), delete(v = n({}, y)).hotelActive, h.setState(v), 0 == s.type || h.ihotelCityCB(), h.getNotice(), y.hotelActive != u && (D = 0 == y.hotelActive ? 3 : 1 == y.hotelActive ? 6 : 7, h.setHotel("", D)), m.hotelVm.pageEvent(h.data.hotelActive), 0 == s.type ? (b = h.data.keywords[0], (!m.hotelVm.kwLocCoexist(b) || b && b.cityid && +b.cityid != +s.id ? 1 : 0) && h._clearKeywords({
                    hotelActive: 0
                  }), h._clearKeywords({
                    hotelActive: 2
                  }), h._clearKeywords({
                    hotelActive: 3
                  })) : (w = h.data.keywords[1], !!(!m.hotelVm.kwLocCoexist(w) || w && w.cityid && +w.cityid != +s.id) && h._clearKeywords({
                    hotelActive: 1
                  })), h.clearKeysPrice(0), "function" == typeof c && c(), V = "", 0 == s.type ? ([11, 12, 31, 32, 41].indexOf(e) >= 0 && (V = e), 22 == e && (V = 12)) : (12 == e && (V = 22), 21 == e && (V = e), 22 == e && (V = 22), 32 == e && (V = 32), 41 == e && (V = e)), 100 == e && (V = ""), s.isgat && 31 == e && (V = "", "当前城市没有钟点房资源，去看看其他类别吧~", wx.showToast({
                    title: "当前城市没有钟点房资源，去看看其他类别吧~",
                    icon: "none",
                    duration: 3e3
                  })), S = s ? s.lat + "," + s.lng : "", k(a || "我的附近", t + "^定位状态:成功^定位结果:" + g + "^当前城市:" + s.name + "^当前街道:" + s.address + "^当前经纬度:" + S), V ? (h.xlog.send("home_tab_hotel_nearbybtn"), h.submitHotel("", V)) : (A = {
                    hotelActive: h.data.hotelActive
                  }, h.hotelPreload(), h.getMinsuPreload(), h.getZhotelPreload(), m.commonVm.execSubFn("getHotelNewGuest"), m.commonVm.execSubFn("getZhotelFeedsTab"), m.commonVm.execSubFn("getHotelPointRank"), m.commonVm.execSubFn("getHotelSug", "", A), m.commonVm.execSubFn("getMinsuSug", A)), m.hotelVm.sendICityInfo();
                case 21:
                case "end":
                  return o.stop()
              }
            }), i)
          })));
          return function(t) {
            return l.apply(this, arguments)
          }
        }())
      }))
    }
  },
  hotelNearLoction: function() {
    var t = arguments,
      a = this;
    m.commonVm.isLock() || wx.tcCommon.showPrivacyAuthorization().then((function(o) {
      o && o.agree && a._hotelNearLoction.apply(a, e(t))
    }))
  },
  _hotelNearLoction: function() {
    var t = arguments,
      a = this,
      o = this.data,
      i = o.hotelActive,
      n = o.locationAuth;
    0 != i && 1 != i || (m.hotelVm.eLocType = "mannear");
    var l = function(o) {
        a.data.locationAuth !== o && a.setState({
          locationAuth: o
        }), a.toHotelLocation.apply(a, e(t))
      },
      c = function() {
        wx.createSelectorQuery().select("#setting-id").boundingClientRect((function(t) {
          t ? (a.setData({
            showSetting: !0
          }), a.myEventListener = function(t) {
            (t = t.detail || {}).authSetting && t.authSetting["scope.userLocation"] && l(0)
          }) : wx.showModal({
            title: "开启定位",
            content: "为您提供身边的酒店、机场、车站等信息",
            cancelText: "稍等一会",
            confirmText: "立即开启",
            success: function(t) {
              t && t.confirm && h()
            }
          })
        })).exec()
      },
      h = function() {
        wx.openSetting({
          success: function(t) {
            t.authSetting && t.authSetting["scope.userLocation"] && l(0)
          }
        })
      }; - 1 !== n && (0 === n ? l(n) : m.hotelVm.getLocationAuth().then((function(t) {
      n !== t && a.setState({
        locationAuth: t
      }), 0 === t ? l(t) : 2 === n && c()
    })))
  },
  hotelRelocation: function() {
    if (!m.commonVm.isLock()) {
      var t = this.data.hotelActive;
      0 != t && 1 != t || (m.hotelVm.eLocType = "mannear"), this.toHotelLocation("", 100)
    }
  },
  hotelOpenSetting: function() {
    var t = this;
    if (!m.commonVm.isLock()) {
      var e = getApp().globalData.PrivacyInfo;
      e && e.agree ? this._hotelOpenSetting() : wx.tcCommon.showPrivacyAuthorization().then((function(e) {
        e && e.agree && t._hotelOpenSetting()
      }))
    }
  },
  _hotelOpenSetting: function() {
    var t = this,
      e = this.data.locationAuth,
      a = function(e) {
        t.data.locationAuth !== e && t.setState({
          locationAuth: e
        }), t.toHotelLocation("", 200)
      }; - 1 !== e && (1 === e ? m.hotelVm.getLocationAuth().then((function(o) {
      e !== o && t.setState({
        locationAuth: o
      }), 0 === o && a(o)
    })) : wx.openSetting({
      success: function(t) {
        t.authSetting && t.authSetting["scope.userLocation"] && a(0)
      }
    }), m.hotelVm.ubtEvent({
      label: "初始开启定位点击",
      value: {
        locationAuth: this.data.locationAuth,
        locationEnabled: this.data.locationEnabled
      }
    }))
  },
  getNewLocAuth: function() {
    var t = this,
      e = this.data.locationAuth; - 1 !== e && (1 === e ? m.hotelVm.getUserLocationAuth() : m.hotelVm.getLocationAuth()).then((function(e) {
      if (e !== t.data.locationAuth) {
        t.setState({
          locationAuth: e
        });
        var a = m.hotelVm.getCity();
        0 === e ? (a.validType || a.address) && t.hotelRelocation() : (t.clearCityAddress({
          hotelActive: 0
        }), t.clearCityAddress({
          hotelActive: 1
        }), t.clearCityAddress({
          hotelActive: 2
        }), t.clearCityAddress({
          hotelActive: 3
        }))
      }
    }))
  },
  submitHotel: function(t, e) {
    var a = this;
    t && m.commonVm.isLock() || (this.toSetGlobalHotelData(), getApp().syncIgnoreDo(this, (function() {
      var o = a.data,
        i = o.hotelActive,
        l = o.hcity,
        c = o.ihcity,
        h = o.zhcity,
        s = o.mhcity,
        d = o.keywords,
        u = {
          0: l,
          1: c,
          2: h,
          3: s
        } [i],
        y = d[i] || {},
        g = y._isHistory ? 1 : 0,
        f = y._historyDate || "",
        D = m.hotelVm.isOut(u) ? "国际" : m.hotelVm.isgat(u) ? "港澳台" : "国内";
      if (u && u.validType) return getApp().unlockSyncDo(), void a.toSelectHotelCity();
      if (a.isNewMinsuTab()) a.minsuSubmitNew(t, e);
      else {
        t && a.xlog.send("home_tab_hotel_searchbtn");
        var p = a.data.hotelAiSug && 800 == y.areatype && (y.placename || y.keywords) ? 1 : 0;
        if (0 == a.data.hotelActive && t) {
          (0, r.reportAdInfo)({
            url: "page/home/index/index?tab=3"
          });
          var b = a.data,
            w = b.hcity,
            V = b.priceStarObj,
            S = a.selfData,
            A = S.hDate,
            x = S.hBackDate,
            H = wx.tcUtil.get(V, "values.[0].priceRange", ""),
            T = wx.tcUtil.get(V, "values.[0].stars", []).map((function(t) {
              return t.text
            })).join("、");
          m.hotelVm.ubtEvent({
            category: "国内酒店-首页",
            label: "酒店查询",
            value: n(n({
              checkin: A,
              checkout: x,
              city: w.id,
              price: H,
              star: T,
              isHistory: g,
              historyTime: f,
              isGlobal: D
            }, m.hotelVm.eLocationType()), {}, {
              isAI: p
            }),
            ch: "hotel_general",
            rcity: w.name,
            isOutLand: m.hotelVm.isgat(w)
          })
        }
        if (1 == a.data.hotelActive && t) {
          var L = a.data,
            C = L.ihcity,
            _ = L.priceStarObj,
            I = a.selfData,
            P = I.ihDate,
            O = I.ihBackDate,
            M = wx.tcUtil.get(_, "values.[1].priceRange", ""),
            E = wx.tcUtil.get(_, "values.[1].stars", []).map((function(t) {
              return t.text
            })).join("、");
          m.hotelVm.ubtEvent({
            category: "海外-首页",
            label: "酒店查询",
            value: {
              checkin: P,
              checkout: O,
              city: C.id,
              price: M,
              star: E,
              isHistory: g,
              historyTime: f,
              isGlobal: D,
              isAI: p
            },
            ch: "hotel_oversea_general",
            rcity: C.name,
            isOutLand: 1
          })
        }
        2 == a.data.hotelActive && t && (0, r.reportAdInfo)({
          url: "page/home/index/index?tab=7"
        }), t && t.currentTarget && t.currentTarget.dataset && (e = 0), v.elTimeStart(), encodeURIComponent, a.getCHotelCity();
        var N = a.selfData.choosePrice[a.data.hotelActive] || {},
          z = a.selfData.chooseStar[a.data.hotelActive] || [],
          B = [a.selfData.hDate, a.selfData.ihDate, a.selfData.zhDate][a.data.hotelActive],
          j = [a.selfData.hBackDate, a.selfData.ihBackDate][a.data.hotelActive],
          R = a.cHotelCity.id,
          U = a.cHotelCity.lat || "",
          F = (a.cHotelCity.lng, a.cHotelCity.isgat, z.map((function(t) {
            return t.type
          })).join(",") || ""),
          K = (N.lowPrice || "") + "," + (N.highPrice || ""),
          q = a.data.keywords[a.data.hotelActive] || {};
        try {
          k("查询", "tab选中:".concat(a.getTabName(), "^是否有经纬度进行周边搜索:").concat(U ? "是" : "否", "^街道地址:").concat(a.cHotelCity.address, "^当前城市:").concat(a.cHotelCity.name, "^当前城市id:").concat(R, "^商圈id:").concat(q.areaid || q.poiId || "", "^商圈类型id:").concat(q.typeId || q.areatype || q.placetype || q.type || "", "^入店日期:").concat(B, "^离店日期:").concat(j, "^关键词:").concat(a.data.keywords[a.data.hotelActive].name || "", "^价格:[").concat(K || "", "]^星级:[").concat(F || "", "]^ELopenid:''^"), !0)
        } catch (t) {}
        if (0 == a.data.hotelActive) {
          var G = a.getHotelListOptions(e, t);
          a.gotoElList(G)
        }
        if (1 == a.data.hotelActive) {
          var Z = a.getIHotelListOptions(e);
          a.gotoElList(Z)
        }
        2 != a.data.hotelActive || a.zHotelNewSubmit(e)
      }
    })))
  },
  zHotelNewSubmit: function(t) {
    var e;
    encodeURIComponent;
    var o = this.data.zhcity,
      i = this.selfData.zhDate,
      n = this.getZhotelSubmitObj();
    Object.assign(n, {
      preLoadToken: m.hotelVm.zholtePreLoadToken || "",
      pagesize: 20,
      versions: !0,
      ch: {
        31: "wxmylocation-clock",
        32: "wxnearby-clock",
        101: "clockhotel_bonu"
      } [t] || "wxhotelgeneral-clock",
      clockhotelfrom: "wxclockhotel",
      of: wx.tcUtil.get(this, "options.of", ""),
      "20210106_zhongdianfanglink": "A",
      t: Date.now()
    });
    var l = "https://x.elong.com/clockhotel/hotellist",
      c = this.selfData.h5hourroomswitch;
    if (c && c.swicth && c.link && 0 === (l = this.selfData.h5hourroomswitch.link).indexOf("/page/hotel/pages/")) {
      var h = wx.tcDate(n.indate).add(1, "day").format();
      return l = l.replace("{city}", n.city).replace("{indate}", n.indate).replace("{outdate}", h).replace("{keywords}", ""), void wx.elong_api.navigateTo({
        url: l
      })
    }
    l = m.commonVm.urlAddParams(l, n), console.log(l, n), l = m.hotelVm.getZWebview(l), m.commonVm.navigateTo({
      url: l
    }), !t && m.hotelVm.ubtEvent((e = {
      label: "钟点房查询",
      ch: "index_search",
      value: {
        checkin: i,
        city: o.id
      }
    }, a(e, "ch", "clockhotel_general"), a(e, "rcity", o.name), e))
  },
  getHotelListOptions: function(t) {
    var e = this.data,
      a = e.hcity,
      o = e.keywords,
      i = this.selfData,
      n = i.choosePrice,
      l = i.chooseStar,
      c = i.hDate,
      h = i.hBackDate,
      s = encodeURIComponent,
      r = o[0] || {},
      d = n[0] || {},
      u = l[0] || [],
      y = {
        indate: c || "",
        outdate: h || "",
        city: a.id || "",
        cityname: s(a.name || ""),
        address: s(a.address || ""),
        startlat: a.lat || "",
        startlng: a.lng || "",
        coord: wx.tcUtil.get(a, "coord", ""),
        isgat: a.isgat || 0,
        attachment: a.attachment,
        areaid: r.areaid || "",
        areatype: r.areatype || "",
        brandtype: r.brandtype || "",
        hotelbrandids: r.hotelbrandids || "",
        keywords: s(r.keywords || ""),
        keywordsname: s(r.name || ""),
        placename: s(r.placename || ""),
        sugActInfo: r.sugActInfo || "",
        poiinfo: r.poiinfo || "",
        groupid: r.groupid || "",
        groupname: s(r.groupname || ""),
        starlevels: u.map((function(t) {
          return t.type
        })).join(",") || "",
        lowprice: d.lowPrice,
        highprice: d.highPrice,
        lbstype: 2,
        isnear: "",
        nearbysearch: "",
        if: "130000",
        ref: "wxqbh5",
        isListV2: 1,
        showNewUserPlace: this.getShowNewUserPlace(0)
      };
    return r._isHistory && (y.of = "5113933"), m.hotelVm.hasRoom && !m.hotelVm.isgat(a) && (y.roomNumber = this.data.hRoomNumber), 0 == y.lowprice && -1 == y.highprice && (y.lowprice = "", y.highprice = ""), 0 == t || 101 == t ? (y.ch = 101 == t ? "hongbaoclick" : "wxhotelgeneral", y.if = "120002", y.startlat && y.startlng ? (y.isnear = "1", y.areaid || y.areatype || (y.areaid = "n10000100001_100006", y.areatype = "100001", y.nearbysearch = "1")) : (y.isnear = "", y.nearbysearch = "", y.lbstype = "")) : (y.ch = "wxmylocation", y.if = "120002"), 11 != t && 12 != t || (y.isnear = "1", y.isPositioning = "true", y.areaid || y.areatype || (y.areaid = "n10000100001_100006", y.areatype = "100001", y.nearbysearch = "1"), 11 == t && (y.ch = "wxmylocation"), 12 == t && (y.ch = "wxnearby_8icon")), 105 == t && (y.ch = "", y.if = ""), y
  },
  getIHotelListOptions: function(t, e) {
    var a = this.data,
      o = a.ihcity,
      i = a.keywords[1] || {},
      n = this.selfData.choosePrice[1] || {},
      l = (this.selfData.chooseStar[1] || []).map((function(t) {
        return t.type
      })).join(",") || "",
      c = encodeURIComponent,
      h = {
        city: o.id,
        indate: this.selfData.ihDate,
        outdate: this.selfData.ihBackDate,
        startlat: o.lat || "",
        startlng: o.lng || "",
        coord: wx.tcUtil.get(o, "coord", ""),
        isgat: o.isgat,
        areaid: i.areaid || "",
        areatype: i.areatype || "",
        brandtype: i.brandtype || "",
        hotelbrandids: i.hotelbrandids || "",
        keywords: c(i.keywords || ""),
        keywordsname: c(i.name || ""),
        groupid: i.groupid || "",
        placename: c(i.placename || ""),
        sugActInfo: o.sugActInfo || i.sugActInfo || "",
        starlevels: l,
        lowprice: n.lowPrice,
        highprice: n.highPrice,
        lbstype: 2,
        ch: "wxhotelgeneral-global",
        if: "120004",
        ref: "wxqbh5",
        address: c(o.address || ""),
        cityname: c(o.name || ""),
        attachment: o.attachment,
        timeZone: wx.tcUtil.get(this, "selfData.iHotelLocalTime.timeZone", void 0),
        isListV2: 1,
        currentPage: o.currentPage || "",
        showNewUserPlace: this.getShowNewUserPlace(1)
      };
    return i._isHistory && (h.of = "5113933"), 22 == t && (h.ch = "tcwxho_nearby", h.if = "120005"), h.startlat && h.startlng && (21 != t && 22 != t || (h.isPositioning = "true"), h.areaid || h.areatype || (h.areaid = "n10000100001_100006", h.areatype = "100001", h.nearbysearch = "1")), h
  },
  getShowNewUserPlace: function(t) {
    var e = this.data.hotelNewGuest,
      a = wx.tcUtil.get(e, "[".concat(t, "]"));
    return !(!a || 1 != a.type && 4 != a.type || !a.len)
  },
  toSelectHotelCity: function(t) {
    var e = this;
    if (!t || !m.commonVm.isLock()) {
      if (!this.isNewMinsuTab()) return this.isZhotelTab() ? (this.selectZHotelCity(), k("城市选择", "tab选中:钟点房"), void m.hotelVm.ubtEvent({
        label: "目的地城市",
        ch: "clockhotel_city"
      })) : void getApp().syncIgnoreDo(this, (function() {
        e.toSetGlobalHotelData();
        var t = e.data,
          a = t.hotelActive,
          o = t.hcity,
          i = t.ihcity,
          l = 1 == a ? i : o;
        switch (1 * e.data.hotelActive) {
          case 0:
            k("城市选择", "tab选中:国内酒店"), m.hotelVm.ubtEvent({
              label: "目的地城市",
              value: n({}, m.hotelVm.eLocationType()),
              ch: "hotel_city",
              isOutLand: m.hotelVm.isgat(o)
            });
            break;
          case 1:
            k("城市选择", "tab选中:国际酒店"), m.hotelVm.ubtEvent({
              label: "目的地城市",
              ch: "hotel_oversea_city",
              isOutLand: 1
            })
        }
        var h = {
          localMsg: m.hotelVm.getLocalMsg(),
          type: 1 * e.data.hotelActive,
          showTab: !0,
          isListV2: 1,
          ch: {
            0: "city",
            1: "city_global"
          } [a] || "",
          isgat: m.hotelVm.isgat(l),
          default: {
            cityName: l.name,
            cityId: l.id,
            isOutLand: l.isOutLand || 0
          },
          cityName: l.name,
          cityId: l.id,
          isOutLand: l.isOutLand || 0
        };
        console.log("openCitySelector", h), (0, c.default)(h, (function(t) {}))
      }));
      this.selectMinsuCityNew()
    }
  },
  initHotelBusness: function() {
    m.commonVm.ajax4({
      apis: [{
        method: "hotel_calendardatelimit"
      }, {
        method: "hotel_goodstag"
      }, {
        method: "hotel_isdisability"
      }, {
        method: "hotel_h5pageswitch"
      }],
      complete: function(t) {
        var e, a = t.data;
        a = (null === (e = a) || void 0 === e ? void 0 : e.Data) || {}, m.hotelVm.dayConfig = a.hotel_calendardatelimit, Object.assign(getApp().globalData.hotel, {
          HotelGoodsTag: a.hotel_goodstag || !1,
          isDisability: a.hotel_isdisability || !1,
          H5PageSwitch: a.hotel_h5pageswitch || !1
        })
      }
    })
  },
  hotelAuthorize: function() {
    w.getUnionid((function() {
      v.globalData.TCsectoken && V.requestData({
        url: S.hotelAuthorize,
        method: "POST",
        header: {
          sectoken: v.globalData.TCsectoken
        },
        timeout: 6e3
      })
    }), (function(t) {}), !1)
  },
  gotoElList: function(t) {
    for (var e = n({}, t = t || {}), a = 0, o = Object.keys(e); a < o.length; a++) {
      var i = o[a];
      null == e[i] && delete e[i]
    }
    console.log(m.hotelVm.json(e));
    var l = e.placename || e.keywords || "";
    this.data.hotelAiSug && 800 == e.areatype && l ? this.gotoElListAi({
      query: l,
      AIfrom: "home-keyword"
    }) : (0, s.default)({
      pageName: "List",
      params: e,
      isPreload: !0
    })
  },
  gotoElListAi: function(t) {
    var e = t.query,
      a = t.AIfrom,
      o = this.data,
      i = o.hotelActive,
      n = o.hcity,
      l = o.ihcity,
      c = this.selfData,
      h = c.hDate,
      r = c.hBackDate,
      d = c.ihDate,
      m = c.ihBackDate,
      u = n,
      y = h || "",
      g = r || "";
    1 == i && (u = l, y = d || "", g = m || ""), (0, s.default)({
      pageName: "hotel-sse-list",
      params: {
        query: e,
        AIfrom: a,
        city: u.id,
        cityName: u.name,
        indate: y,
        outdate: g,
        if: "5023558"
      }
    })
  },
  hotelPreload: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
      e = this.data.hotelActive;
    if (0 == e || 1 == e) {
      for (var a = n(n({}, 1 == e ? this.getIHotelListOptions(0) : this.getHotelListOptions(0)), {}, {
          perLoad: 1,
          __point: 1 == e ? "homePreloadIhotel" : "homePreloadHotel"
        }), o = 0, i = Object.keys(a); o < i.length; o++) {
        var l = i[o];
        null == a[l] && delete a[l]
      }
      console.log(m.hotelVm.json(a), t), m.commonVm.preloadManager((function() {
        console.log("->酒店预加载执行<-"), (0, s.default)({
          pageName: "List",
          params: a,
          autoJump: !1,
          isPreload: !0,
          forceCleanCache: t
        }, {
          defaultDelay: 0
        })
      }))
    }
  },
  onPageScroll: function(t) {},
  isClockHotelDisasterInit: !1,
  getClockHotelDisaster: function() {
    var t = this;
    this.isClockHotelDisasterInit || m.commonVm.ajax4({
      data: {
        method: "hotel_h5hourroomswitch-hotel_h5webviewswitch"
      },
      success: function(e) {
        t.isClockHotelDisasterInit = !0;
        var a = V.getJSON(e.data, "Data.hotel_h5hourroomswitch");
        a && (t.selfData.h5hourroomswitch = {
          swicth: a.IsOpen,
          link: a.DomainUrl
        }), m.hotelVm.zWebviewObj = wx.tcUtil.get(e.data, "Data.hotel_h5webviewswitch")
      }
    })
  },
  refreshClockHotelDisaster: function() {
    3 == this.data.active && 2 == this.data.hotelActive && (this.isClockHotelDisasterInit = !1, this.getClockHotelDisaster())
  },
  sendHotelXlog: function(t) {
    var e = t || this.data,
      a = e.active,
      o = e.hotelActive;
    if (3 == a) {
      var i = this.getCHotelCity(t),
        n = "";
      try {
        n = wx.elong_api.getCityType(i.id)
      } catch (t) {}
      var l = 1 == n ? 1 : 0,
        c = "".concat(o, "-").concat(l);
      m.hotelVm.prv_xlog_str != c && (1 == o ? this.xlog.send("home_tab_hotel", {
        type: "g_diy",
        key_regionType: 2
      }) : 3 == o ? this.xlog.send("home_tab_hotel", {
        type: "tujia_diy",
        key_regionType: 0
      }) : 1 == l ? this.xlog.send("home_tab_hotel", {
        type: "g_diy",
        key_regionType: 1
      }) : this.xlog.send("home_tab_hotel", {
        type: "diy",
        key_regionType: 0
      }), m.hotelVm.prv_xlog_str = c)
    }
  },
  openVoicePanel: function() {
    this.setState({
      voiceOnlyVisible: !0
    }), m.hotelVm.ubtEvent({
      label: "语音按钮",
      leadlabel: "语音按钮"
    })
  },
  onVoiceResult: function(t) {
    var e, a = ((null == t || null === (e = t.detail) || void 0 === e ? void 0 : e.value) || "").trim();
    a && (this.gotoElListAi({
      query: encodeURIComponent(a),
      AIfrom: "home-voice"
    }), this.setState({
      voiceOnlyVisible: !1
    }), m.hotelVm.ubtEvent({
      action: "info",
      label: "发送",
      leadlabel: "语音弹层"
    }))
  },
  onVoiceClose: function(t) {
    this.setState({
      voiceOnlyVisible: !1
    }), m.hotelVm.ubtEvent({
      label: "关闭",
      leadlabel: "语音弹层"
    })
  }
});