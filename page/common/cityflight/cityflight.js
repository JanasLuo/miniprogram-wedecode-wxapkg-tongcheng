var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../@babel/runtime/helpers/Arrayincludes");
var e, a, o = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../@babel/runtime/helpers/objectSpread2"),
  c = require("../../home/index/store/index"),
  r = t(require("../modules/util")),
  s = getApp(),
  l = "../../../util/",
  h = require(l + "util.js"),
  d = require(l + "common.js"),
  y = require(l + "location.js"),
  g = require(l + "userInfo.js"),
  m = "/flight/homepage",
  p = require("../../flightcommon/homeEvent/flightEV.js").wkev("首页", 0),
  u = "/page/common/cityflight/cityflight",
  C = "微信同程入口-首页-小程序",
  f = function(t, e, a, o) {
    d.ev("/page/common/cityflight/cityflight", 2e3, a, o, t || "微信同程入口-首页-小程序", e || "机票城市选择")
  },
  b = function(t, e, a, o) {
    c.flightVm.store.oldVersion && d.ev("/page/common/cityflight/cityflight", 2e3, a, o, t || "微信同程入口-城市选择页-老年版", e || "机票")
  },
  v = function(t) {
    return {
      city: (t.countAirport > 1 ? t.PortName : t.CityName) || t.CityName || "",
      cn: t.CityName || ""
    }
  },
  N = [],
  T = {},
  w = {},
  D = [],
  x = [],
  I = "ABCDEFGHJKLMNPQRSTWXYZ".split(""),
  A = {
    lock: !1,
    fn: function() {},
    start: function(t) {
      var e = this;
      if (this.fn = t, this.lock) return !0;
      this.lock = !0, setTimeout((function(t) {
        e.fn && e.fn(), e.lock = !1
      }), 100)
    }
  },
  k = null,
  S = {
    0: 1,
    1: 0,
    2: 1,
    3: 0,
    4: 1,
    5: 0,
    7: 0,
    8: 2
  },
  V = function(t) {
    return {
      0: 1,
      1: 1,
      2: 1,
      3: 1,
      4: 1,
      5: 1,
      7: 1,
      8: 1
    } [t]
  };
Page(n({
  data: {
    totalNavHeight: s.globalData.totalNavHeight,
    from: 0,
    type: 1,
    tabIndex: 0,
    historyCitys: [],
    selectCity: {},
    scrollTop: 0,
    hotCitys: [
      [],
      []
    ],
    hotAreas: [
      [],
      []
    ],
    recomCity: [
      [],
      []
    ],
    letterCitys: [{}, {}],
    locationType: 0,
    locationCitys: [],
    lat: "",
    lng: "",
    cityId: "",
    isFocus: !1,
    isSearch: !1,
    searchValue: "",
    searchData: [],
    keywordTokens: "",
    endDropDownRec: {},
    startDropDownRec: {},
    iFlightLeft: ["历史/热门"],
    iFlightLetter: "历史/热门",
    iFlightAreaCitys: {},
    iCountryIndex: 0,
    flightLeft: ["历史/热门"].concat(I),
    flightAZ: I,
    ifCurrentView: 0,
    flightLetter: "历史/热门",
    flightAreaCitys: {},
    remLineData: "",
    oldVersion: !1,
    moreFlightCity: !1,
    mCitys: [],
    msDropdown: {
      show: !1,
      index: 0,
      list: [{
        label: "单选城市"
      }, {
        label: "多选城市"
      }]
    },
    rightLetters: ["定位", "历史", "热门", "榜单"].concat(I),
    swipeLetter: "",
    isSwipe: !1,
    toView: "",
    searchCityInfo: {},
    isLoad: !1,
    title: "城市选择",
    isFoldUp: !1,
    hotCityFold: !1,
    locationABTest: "",
    isFlightNewMember: !1,
    isLoadingLetter: !1,
    visaData: "",
    freeVisaAB: "Z",
    flightSearchHistoryNew: {},
    odrecommendList: [],
    guessLikeAB: "",
    guessLikeLen: 0,
    collectList: [],
    showCollectMore: !1,
    collectAbTest: "Z",
    rtodrecommend: {},
    tishiAbTest: "Z",
    openSetting: {
      title: "如何开启城市定位？",
      content: "为了推荐邻近机场等信息，需要获取位置信息"
    },
    showSetting: !1
  },
  clickPage: function() {
    var t = this.data.msDropdown;
    t.show && (t.show = !1, this.setData({
      msDropdown: t
    }))
  },
  onLoad: (a = i(o().mark((function t() {
    var e, a, i, n, r, s, l, h, y, g, m, u, C, b, v, T, w, D, x, A, k, S, P, R, L = this;
    return o().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          this.getParams(), e = c.flightVm.store, a = e.type, i = e.start, n = e.end, r = e.from, s = void 0 === r ? 0 : r, l = e.flightActive, h = e.oldVersion, y = void 0 !== h && h, g = e.moreFlightCity, m = void 0 !== g && g, u = e.starts, C = e.ends, b = e.halfScreen, v = void 0 !== b && b, T = this.data.msDropdown, w = (1 == a ? i : n) || {};
          try {
            setTimeout((function() {
              L.setData({
                renderer: L.renderer,
                halfScreen: v
              })
            })), this._useWorklet = "skyline" === this.renderer && !!wx.worklet, this._useWorklet && (this.customRouteContext = wx.router && wx.router.getRouteContext(this) || {}, this.scrollTop = wx.worklet.shared(0), this.startPan = wx.worklet.shared(!1)), D = 2 != a || y || 0 != l && 1 != l ? ["定位", "历史", "热门"].concat(I) : ["定位", "历史", "热门", "榜单"].concat(I), this.setData({
              rightLetters: D
            })
          } catch (t) {}
          i && V(i.nameType) && (i.type = c.flightVm.nameTypeToType(i)), n && V(n.nameType) && (n.type = c.flightVm.nameTypeToType(n)), 3 != l && 4 != l && (l = c.flightVm.store.flightActive = c.flightVm.isIFlightNotGAT(i) || c.flightVm.isIFlightNotGAT(n) ? 1 : 0), x = c.flightVm.json(c.flightVm.storage.historyCitys || []), 3 != s && 5 != s || (x = x.filter((function(t) {
            return !c.flightVm.isBlur(t)
          }))), x.forEach((function(t) {
            t.showName = "1" === t.DuplicateFlag && t.CountryName ? "".concat(t.CityName, "(").concat(t.CountryName, ")") : t.CityName, t.eventLocation = "历史城市", t.valuestr = "", t.valuestr = JSON.stringify(t)
          })), y && (x = x.filter((function(t) {
            return c.flightVm.isFlightNotGAT(t)
          }))).length >= 5 && (x.length = 5), x.length > 9 ? this.setData({
            isFoldUp: !0
          }) : this.setData({
            isFoldUp: !1
          }), A = (wx.getSystemInfoSync().screenWidth - 20) / 9 - 6;
          try {
            A = A.toFixed(2)
          } catch (t) {}
          return k = (k = (1 == a ? u : C) || []).length > 1 ? c.flightVm.json(k) : [], T.index = m && k.length > 1 ? 1 : 0, this.setData({
            oldVersion: y,
            type: a,
            selectCity: w,
            from: s,
            tabIndex: !y && c.flightVm.isIFlightNotGAT(w) ? 1 : 0,
            historyCitys: x,
            boxWidth: A,
            moreFlightCity: m,
            mCitys: k,
            msDropdown: T
          }), N = [], t.next = 12, this.getABResult("20250717_mianqian");
        case 12:
          S = t.sent, this.setData({
            freeVisaAB: S
          }), this.getFlightHotCitys(0), this.getFlightHotCitys(1), P = x.map((function(t) {
            return t.showName
          })).join(","), p("城市选择页面", "0_8", "加载城市选择页面", "0_8_1", "入口:".concat({
            0: "国内",
            1: "国际",
            3: "多程",
            4: "往返"
          } [l] || "").concat(1 === a ? "出发" : "到达", "^历史:").concat(P)), f("", "", "城市列表", "^曝光^".concat(this.getComEvent(), "^")), d.page("page/common/cityflight/cityflight", 2e3), (R = ["", "选择出发地", "选择目的地"][a] || "") && wx.setNavigationBarTitle({
            title: R
          }), R && this.setData({
            title: R
          }), this.getIFlightCitySelect(), this.getLocation(), this.setLetterinit(), this.flightODRecommend(), this.getCollectFlight(), this.flightReturnRecommend();
        case 18:
        case "end":
          return t.stop()
      }
    }), t, this)
  }))), function() {
    return a.apply(this, arguments)
  }),
  getIFlightCitySelect: function() {
    var t = this;
    return i(o().mark((function e() {
      var a, i, n;
      return o().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            t.setData({
              flightLetter: "A",
              isLoad: !0
            }), a = c.flightVm.json(c.flightVm.storage.historyCitys || []), i = a.map((function(t) {
              return t.ShowName
            })).join(","), a.length > 0 && f("search", "13", "/show/history", "|*|k:".concat(i, "|*|locCId:").concat(s.globalData.locationInfo.Id, "|*|resTp:").concat(t.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:").concat(t.data.locationABTest, "|*|城市定位:").concat(0 == t.data.tabIndex ? "国内" : "国际", "|*|")), n = Object.assign({}, t.data.msDropdown, {
              list: [{
                label: "单选"
              }, {
                label: "多选"
              }]
            }), t.setData({
              msDropdown: n
            });
          case 5:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  getLocation: function() {
    var t = this;
    return i(o().mark((function e() {
      var a, i, n;
      return o().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return t.setData({
              locationType: 0
            }), e.next = 3, t.getProjectBGNew();
          case 3:
            if (!e.sent) {
              e.next = 8;
              break
            }
            return e.next = 6, t.getABResult("20250702_FlightCitylocal");
          case 6:
            a = e.sent, t.setData({
              locationABTest: a
            });
          case 8:
            if ("A" != t.data.locationABTest) {
              e.next = 16;
              break
            }
            if (!(i = s.globalData.locationInfo || {}).latitude || !i.longitude) {
              e.next = 12;
              break
            }
            return e.abrupt("return", void t.handleLocation(i));
          case 12:
            n = t.data.type, f("search", "13", "/show/odSearch", "|*|locCId:|*|resTp:".concat(n, "|*|pgPath:/flight/homepage|*|plat:5|*|ab版本:").concat(t.data.locationABTest, "|*|")), f("search", "13", "/show/local", "|*|k:|*|locCId:|*|resTp:".concat(n, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:").concat(t.data.locationABTest, "|*|")), e.next = 17;
            break;
          case 16:
            t._locationUserInitiated = !1, t.location();
          case 17:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  locationnew: function() {
    "A" == this.data.locationABTest && f("search", "13", "/sbox/local/click", "|*|k:|*|locCId:|*|resTp:".concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:").concat(this.data.locationABTest, "|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|")), this._locationUserInitiated = !0, this.location()
  },
  getABResult: function(t) {
    return new Promise((function(e) {
      g.getAbTesting([t], (function(a) {
        var o = a[t] || "Z";
        e(o)
      }))
    }))
  },
  primeTishiAbOnFirstAutoFail: function() {
    var t = this;
    return this._locationUserInitiated ? Promise.resolve("Z") : (this._tishiAbSplitPromise || (this._tishiAbSplitPromise = this.getABResult("20260403_tishi").then((function(e) {
      return e = e || "Z", t.setData({
        tishiAbTest: e
      }), e
    }))), this._tishiAbSplitPromise)
  },
  hasShownTishiPathToday: function() {
    try {
      var t = wx.tcDate().format("YYYYMMDD");
      return wx.getStorageSync("flight_tishi_dialog_shown") === t
    } catch (t) {
      return !1
    }
  },
  markTishiPathShownToday: function() {
    try {
      var t = wx.tcDate().format("YYYYMMDD");
      wx.setStorageSync("flight_tishi_dialog_shown", t)
    } catch (t) {}
  },
  getProjectBGNew: function() {
    var t = this;
    return new Promise((function(e) {
      var a;
      c.commonVm.ajax4({
        url: "https://wx.17u.cn/homemarketapi/aggregator/index",
        apis: [{
          method: "projectnewmember",
          data: {
            projectId: "100020"
          }
        }],
        success: (a = i(o().mark((function a(i) {
          var n, c;
          return o().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                n = i.data, c = wx.tcUtil.get(n, "Data.projectnewmember", {}).isNewMember, t.setData({
                  isFlightNewMember: c
                }), e(c);
              case 3:
              case "end":
                return a.stop()
            }
          }), a)
        }))), function(t) {
          return a.apply(this, arguments)
        })
      })
    }))
  },
  showMoreHistory: function() {
    this.setData({
      isFoldUp: !1
    })
  },
  getParams: function() {
    var t = this.options.params;
    try {
      t = JSON.parse(decodeURIComponent(t))
    } catch (t) {}
    if (t && "search" == t.from) {
      var e = {
        CityId: t.startCityId || "",
        CityCodeReal: t.startCityCode || "",
        CityName: t.startCityName || "",
        PortCode: t.startPortCode || "",
        PortName: t.startPortName || "",
        CityCode: t.startPortCode || t.startCityCode || "",
        ShowName: t.startPortName || t.startCityName || "",
        nameType: V(t.startNameType) ? t.startNameType : t.startPortCode ? "2" : "0"
      };
      e.type = c.flightVm.nameTypeToType(e);
      var a = {
        CityId: t.endCityId || "",
        CityCodeReal: t.endCityCode || "",
        CityName: t.endCityName || "",
        PortCode: t.endPortCode || "",
        PortName: t.endPortName || "",
        CityCode: t.endPortCode || t.endCityCode || "",
        ShowName: t.endPortName || t.endCityName || "",
        nameType: V(t.endNameType) ? t.endNameType : t.endPortCode ? "2" : "0"
      };
      a.type = c.flightVm.nameTypeToType(a);
      var o = 1 == t.type ? a : e,
        i = t.bcDate || c.flightVm.storage.bcDate || "";
      c.flightVm.store = {
        flightActive: 0,
        type: 1 == t.type ? 2 : 1,
        from: 4,
        start: e,
        end: a,
        selectCity: o,
        startDate: i
      }
    }
  },
  location: function(t) {
    var e = this.data.locationType;
    1 != e && (e = 1, this.setData({
      locationType: e
    }), f("search", "13", "/show/odSearch", "|*|locCId:|*|resTp:".concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|ab版本:").concat(this.data.locationABTest, "|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|")), y.location(this.getFlightLocationRequestOptions(!!t)))
  },
  getFlightLocationRequestOptions: function(t) {
    var e = this;
    return {
      showPrivacy: t,
      cache: 1800,
      userInitiated: !!this._locationUserInitiated,
      callback: function(t) {
        t = t || {}, e.handleLocation(t)
      },
      onScopeUserLocationDenied: function(t) {
        e.openFlightLocationAuthGuide(t)
      }
    }
  },
  openFlightLocationAuthGuide: function(t) {
    var e = this;
    return i(o().mark((function a() {
      var i, n, c;
      return o().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (e._flightLocationRetryParam = t, e._flightLocationOpenSettingCb = function(a) {
                var o = a && a.detail || {};
                if (o.authSetting && o.authSetting["scope.userLocation"]) y.location(e._flightLocationRetryParam);
                else {
                  var i = h.extend({}, {
                    locationFail: !0
                  }, o);
                  t.callback && t.callback(i)
                }
                e._flightLocationOpenSettingCb = null
              }, !t || !t.userInitiated) {
              a.next = 2;
              break
            }
            return a.abrupt("return", void e.setData({
              showSetting: !0
            }));
          case 2:
            return a.next = 4, e.primeTishiAbOnFirstAutoFail();
          case 4:
            if ("C" !== (i = a.sent)) {
              a.next = 8;
              break
            }
            return n = h.extend({}, {
              locationFail: !0
            }, {}), a.abrupt("return", (t.callback && t.callback(n), void(e._flightLocationOpenSettingCb = null)));
          case 8:
            if ("A" !== i || !e.hasShownTishiPathToday()) {
              a.next = 11;
              break
            }
            return c = h.extend({}, {
              locationFail: !0
            }, {}), a.abrupt("return", (t.callback && t.callback(c), void(e._flightLocationOpenSettingCb = null)));
          case 11:
            "A" === i && e.markTishiPathShownToday(), e.setData({
              showSetting: !0
            });
          case 12:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  myEventListener: function(t) {
    var e = this._flightLocationOpenSettingCb;
    e && e(t)
  },
  reportFlightLocationFailure: function(t) {
    var e = this;
    setTimeout((function() {
      e.setData({
        locationType: 3
      })
    }), 100), p("城市选择页面", "0_8", "获取位置授权选择", "0_8_5", "选择结果:不允许"), f("", "", "定位", "^定位状态:失败^"), f("search", "13", "/show/local", "|*|k:".concat(t.nameShort, "|*|locCId:|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:").concat(this.data.locationABTest, "|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|"))
  },
  handleLocation: function(t) {
    var e = t.TcLocation || {};
    if (t && t.latitude && t.longitude) {
      s.globalData.locationInfo = t, this.setData({
        lat: t.latitude,
        lng: t.longitude,
        cityId: t.Id || "",
        locationType: 1
      });
      var a = 156 != h.getJSON(t, "detail.ad_info.nation_code"),
        o = e.nameShort || t.ShortName || t.Name || "",
        i = (a ? h.getJSON(t, "detail.address_component.locality") : o) || o,
        n = t.Id || "",
        c = this.data.type;
      !this.data.oldVersion && 1 == c && this.setData({
        tabIndex: a ? 1 : 0
      }), this.getFlightNearCitys(n, i, t.longitude, t.latitude), this.flightODRecommend(), this.flightReturnRecommend(), p("城市选择页面", "0_8", "获取位置授权选择", "0_8_5", "选择结果:允许"), f("search", "13", "/show/local", "|*|k:".concat(e.nameShort, "|*|locCId:").concat(n, "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:").concat(this.data.locationABTest, "|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|"))
    } else this._locationUserInitiated || this.primeTishiAbOnFirstAutoFail(), this.reportFlightLocationFailure(e);
    var r = e.id || t.Id || "";
    this.getStartDropDownRec(r), f("search", "13", "/show/odSearch", "|*|locCId:".concat(r, "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|ab版本:|*|"))
  },
  setLetterinit: function() {
    var t = this,
      e = this.data.tabIndex;
    N[e] || (N[e] = 1, 0 == e && setTimeout((function() {
      t.getAllLetterCitys()
    }), 200))
  },
  getFlightNearCitys: function(t, e, a, o) {
    var i = this,
      n = this.data.from,
      c = (((s.globalData.locationInfo || {}).detail || {}).address_component || {}).nation || "";
    h.requestData({
      method: "POST",
      url: "https://wx.17u.cn/homemarketapi/flightsearch/queryflightbearbylist",
      canDomainDemotion: !0,
      data: {
        category: 0,
        keyword: e,
        lon: a,
        lat: o,
        loccounty: c,
        rescitytp: 1,
        calltype: 3 == n ? "1" : "",
        domesticFilter: this.data.oldVersion ? 1 : 0,
        locCId: t
      },
      timeout: 8e3,
      success: function(a) {
        var o = a.data,
          n = [],
          c = ((o || {}).Data || {}).rl || [];
        if (!c.length) {
          if (!e) return void i.setData({
            locationType: 3
          });
          n.push({
            type: 1,
            showName: e,
            clickable: 0,
            hasAirPort: 0,
            countAirport: 0,
            distance: "无机场"
          })
        }
        var r = !0;
        if (c.forEach((function(e, a) {
            var o = {};
            o.type = 0 == e.nameType || 2 == e.nameType ? 1 : 0, o.CityName = e.cityName, o.CityCode = e.code, o.CityCodeReal = e.cityCode, o.PortName = 2 == e.nameType || 3 == e.nameType ? e.name : "", o.PortCode = 2 == e.nameType || 3 == e.nameType ? e.code : "", o.showName = (e.showName || "").split(" ")[0], o.clickable = "1" == e.clickable ? "0" : "1", o.hasAirPort = e.hasAirPort, o.countAirport = e.countAirport, o.nameType = e.nameType, o.distance = parseInt(e.distance, 10) ? e.distance + "km" : 0, o.eventLocation = 0 == a ? "定位及历史" : "邻近机场", o.valuestr = JSON.stringify(o), n.push(o), 0 != a || "0" != e.hasAirPort || t || (r = !1)
          })), n.length >= 5 && (n.length = 5), i.setData({
            locationType: n.length ? 2 : 3,
            showLocCity: r,
            locationCitys: n
          }), n.length > 1 && f("", "", "定位", "^定位状态:成功^当前城市:".concat(n[0].CityName, "^是否有机场:").concat("0" != n[0].hasAirPort ? "是" : "否", "^")), n.length > 1) {
          var s = n.map((function(t) {
              return t.showName
            })).join(","),
            l = i.data.type;
          f("search", "13", "/show/near", "|*|k:".concat(s, "|*|locCId:|*|resTp:").concat(l, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|城市定位:").concat(0 == i.data.tabIndex ? "国内" : "国际", "|*|"))
        }
      },
      fail: function() {
        i.setData({
          locationType: 3
        })
      }
    })
  },
  jumpTripHome: function() {
    var t = "/page/home/webview/webview?src=".concat(encodeURIComponent("https://wx.17u.cn/flightaggreco/index/?&applyEntrance=2&applyScene=2&refid=2000183037"));
    wx.navigateTo({
      url: t
    }), f("search", "13", "/sbox/pricepush", "|*|k:|*|locCId:".concat(this.data.cityId, "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|"))
  },
  showMoreHotCity: function() {
    this.setData({
      hotCityFold: !1
    })
  },
  getFlightHotCitys: function(t) {
    var e = this,
      a = this.data,
      o = a.type,
      i = a.from,
      n = wx.getStorageSync("tongcheng.unionid") || "",
      r = wx.getStorageSync("tongcheng.openid") || "",
      s = h.getJSON(wx.getStorageSync("commonLocationCache"), "data.Id") || "",
      l = c.flightVm.store.start || {},
      d = c.flightVm.store.end || {},
      y = l.CityCodeReal || l.CityCode || "",
      g = d.CityCodeReal || d.CityCode || "",
      m = {
        category: t,
        isDestCity: 1 == o ? 0 : 1,
        version: "V1.0",
        unionId: n,
        openId: r,
        selectCityCode: y,
        destCityCode: g,
        callType: "",
        callerUk: this.data.oldVersion ? "old_version_hotcity" : "",
        selectCityType: 6,
        locationCity: s,
        origCity: {
          code: y,
          name: l.ShowName || l.CityName,
          type: 0,
          nameType: t,
          airportCode: y
        }
      };
    4 == c.flightVm.store.flightActive && (m.subCategory = t), h.requestData({
      method: "POST",
      canDomainDemotion: !0,
      url: "https://wx.17u.cn/homeapi/flightsearch/queryflighthotcity",
      header: {
        tcxcxversion: getApp().appVersion
      },
      data: m,
      timeout: 8e3,
      success: function(a) {
        var o = a.data,
          n = e.data,
          r = n.oldVersion,
          s = n.hotCitys,
          l = n.hotAreas,
          d = n.recomCity,
          y = (n.type, n.iFlightLetter),
          g = r || 3 == i || 5 == i,
          m = [];
        (((o || {}).Data || {}).HotCity || []).forEach((function(t) {
          var e = {
            CityName: t.name,
            CityCode: t.airportcode || t.citycode || "",
            CityCodeReal: t.citycode || "",
            type: 0 == t.ischina ? 0 : 1,
            eventLocation: "热门城市",
            countAirport: t.countAirport,
            nameType: t.nameType,
            _label: t.label || "",
            _labelCss: {
              "落地签": "label_1",
              "免签": "label_1",
              "免签地": "label_1",
              "电子签": "label_2",
              "免费落地签": "label_1"
            } [t.label] || "label_1"
          };
          c.flightVm.isGAT(e) && (e.type = 0), c.flightVm.isIFlightNotGAT(e) && (e.CountryName = t.countryName || ""), e.valuestr = JSON.stringify(e), m.push(e)
        })), r && m.length >= 6 && (m.length = 6), s[t] = m, m && m.length > 0 && 1 == t && (m.length > 12 ? e.setData({
          hotCityFold: !0
        }) : e.setData({
          hotCityFold: !1
        }));
        var p = [];
        if ((((o || {}).Data || {}).CityLabel2 || []).forEach((function(t, a) {
            var o = {
              CityName: t.tagName,
              CityCode: encodeURIComponent(t.tagName),
              CityCodeReal: "",
              nameType: "8",
              isRecResult: "1",
              eventLocation: "主题推荐",
              type: 2,
              tagIcon: t.tagIcon || "",
              _index: a,
              applyScene: t.scene || "",
              tagId: t.tagId || "",
              applyEntrance: t.scene || "",
              list: t.list || []
            };
            o.valuestr = JSON.stringify(o), p.push(o), "全国低价" != t.tagName || g || e.setData({
              searchCityInfo: o
            });
            var i = JSON.stringify({
              tagId: "66fffeeb77d248f6a406879327ef74b3",
              CityName: "免签/落地签",
              nameType: 8
            });
            "A" == e.data.freeVisaAB && e.setData({
              visaData: i
            }), f("search", "13", "/sbox/hotRanking", "|*|k:".concat(t.tagName, "|*|pos:").concat(a, "|*|locCId:").concat(e.data.cityId, "|*|resTp:2|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:|*|"))
          })), p.length > 6 && (p.length = 6), g || (d[t] = p), 1 == t) {
          var u = h.getJSON(o, "Data.ContinentLabel") || [];
          D = [], w = {}, u.forEach((function(t) {
            "港澳台" == t.tagName && (t.tagName = "中国港澳台"), D.push(t.tagName), w[t.tagName] = t, t.countryList = [], (h.getJSON(t, "areas") || []).forEach((function(e) {
              var a = h.getJSON(e, "cityList") || [];
              e.cityLength = a.length, e.specialTagCss = {
                "落地签": "icountry_tips_3",
                "免签": "",
                "电子签": "icountry_tips_4",
                "免费落地签": "icountry_tips_2"
              } [e.specialTag] || "", e.specialTagCss2 = {
                "落地签": "label_1",
                "免签": "label_1",
                "电子签": "label_2",
                "免费落地签": "label_1"
              } [e.specialTag] || "label_1", e.hasImg = 1 === e.tagType, a.forEach((function(o, i) {
                var n = o;
                if (o = {
                    CountryName: (t.tagName || "").indexOf("港澳台") >= 0 ? "" : e.areaName,
                    CityName: o.cityCnName || "",
                    CityCode: o.cityCode || "",
                    CityCodeReal: o.cityCode || "",
                    type: 0,
                    eventLocation: "大区",
                    countAirport: o.countAirport,
                    nameType: "1",
                    _areaName: e.areaName,
                    _tabName: t.tagName,
                    _areaIcon: o.areaIcon,
                    _intro: o.intro
                  }, a[i] = o, a.length > 1 && i + 1 == a.length && -1 == (t.tagName || "").indexOf("港澳台") && 1 != e.tagType && !g) {
                  var c = {
                    CountryName: e.areaName,
                    CityCode: e.areaCode,
                    CityCodeReal: e.areaCode,
                    CityName: e.areaName,
                    nameType: "5",
                    type: 0,
                    eventLocation: "大区",
                    _areaName: e.areaName,
                    _tabName: t.tagName,
                    _label: e.specialTag || "",
                    _labelCss: {
                      "落地签": "label_1",
                      "免签": "label_1",
                      "免签地": "label_1",
                      "电子签": "label_2",
                      "免费落地签": "label_1"
                    } [e.specialTag] || "label_1"
                  };
                  a.unshift(c), t.countryList.push(JSON.parse(JSON.stringify(c)))
                }
                n.areaIcon || (e.hasImg = !1)
              })), a.length > 1 && -1 == (t.tagName || "").indexOf("港澳台") && 1 != e.tagType && !g ? (e.hasCountry = !0, e.isFoldUp = a.length > 8) : (e.hasCountry = !1, e.isFoldUp = a.length > 9)
            })), t.countryList.length = t.countryList.length >= 6 ? 6 : 0
          }));
          var C = ["历史/热门"].concat(D),
            b = w[y] || {};
          e.setData({
            iFlightLeft: C,
            iFlightAreaCitys: b
          })
        }
        var v = h.getJSON(o, "Data.RecommendLine") || "";
        (e.data.oldVersion || e.data.moreFlightCity || 5 == e.data.from) && (v = ""), e.setData({
          hotCitys: s,
          recomCity: d,
          hotAreas: l,
          remLineData: v
        })
      }
    })
  },
  showMoreAreaCity: function(t) {
    var e = this.data.iFlightAreaCitys,
      a = t.currentTarget.dataset.index,
      o = Object.assign({}, e),
      i = h.getJSON(o, "areas") || [];
    i && i.length > 0 && (i[a].isFoldUp = !1, this.setData({
      iFlightAreaCitys: o
    }))
  },
  getAllLetterCitys: function() {
    var t = this,
      e = this.data.tabIndex;
    this.setData({
      isLoadingLetter: !0
    }), h.requestData({
      method: "POST",
      canDomainDemotion: !0,
      url: "https://wx.17u.cn/homeapi/flightsearch/queryflightallcityv2",
      data: {
        type: 0
      },
      timeout: 8e3,
      success: function(a) {
        var o = a.data;
        (o = (o || {}).Data || []) && Object.keys(o).length && Object.keys(o).forEach((function(a) {
          var i = o[a] || [],
            n = [];
          i.forEach((function(a) {
            var o = {
              type: 0 == e ? 1 : 0,
              CityName: a.cityFullName || "",
              CityCode: a.mainAirportCode || a.cityCode || "",
              CityCodeReal: a.cityCode,
              CountryName: a.countryCNName || "",
              eventLocation: "更多城市",
              _letter: "",
              hasAirPort: a.isHaveAirport,
              countAirport: a.isHaveAirport,
              nameType: 0 == e ? 0 : 1,
              CountryCode: a.countryCode || "",
              CityId: a.cityId || "",
              DuplicateFlag: a.DuplicateFlag || ""
            };
            c.flightVm.methods.isGAT(o) && (o.nameType = 1, o.type = 0), o.valuestr = JSON.stringify(o), (!t.data.oldVersion || 0 !== o.type) && n.push(o)
          })), T[a] = n, t.setData({
            allLetterCitys: T,
            isLoadingLetter: !1
          })
        }))
      },
      complete: function() {}
    })
  },
  setTab: function(t) {
    var e = t.currentTarget.dataset.tabIndex;
    if (e != this.data.tabIndex) {
      f("", "", "tab", "^".concat(0 == e ? "国内tab点击" : "国际tab点击", "^").concat(this.getComEvent(), "^")), this.setData({
        tabIndex: e,
        scrollTop: 0,
        iCountryIndex: 0
      }), this.setLetterinit();
      var a = ["国内城市", "国际/地区"];
      p("城市选择页面", "0_8", "tab切换", "0_8_3", "默认选择:".concat(c.flightVm.isIFlightNotGAT(this.data.selectCity) ? a[1] : a[0], "^当前选择:").concat(a[e]))
    }
  },
  oldSearchValue: void 0,
  searchFocus: function() {
    this.setData({
      isFocus: !0,
      isSearch: !0
    });
    var t = 1 == c.flightVm.store.flightActive ? "国际" : "国内",
      e = 2 == this.data.type ? "到达" : "出发";
    f("", "", "搜索框", "^航线:".concat(t, "^类型:").concat(e, "^点击^")), this.baoguangevent()
  },
  searchCancel: function() {
    this.oldSearchValue = void 0, this.setData({
      isFocus: !1,
      isSearch: !1,
      searchValue: "",
      searchData: [],
      tagData: []
    }), d.ev(u, "2000", "搜索栏", "^搜索框点击内容:取消^", C, "机票城市选择"), b("", "", "搜索栏", "^点击^搜索框点击内容:取消^")
  },
  searchClear: function() {
    this.oldSearchValue = void 0, this.setData({
      isFocus: !0,
      searchValue: "",
      searchData: [],
      tagData: []
    }), d.ev(u, "2000", "搜索栏", "^搜索框点击内容:叉号^", C, "机票城市选择"), b("", "", "搜索栏", "^点击^搜索框点击内容:叉号^"), this.baoguangevent()
  },
  searchInput: function(t) {
    this.oldSearchValue = this.data.searchValue;
    var e = (t.detail.value || "").trim();
    if (console.log("val", e), !e) return this.setData({
      searchValue: "",
      searchData: [],
      tagData: []
    }), void this.baoguangevent();
    this.setData({
      isSearch: !0,
      searchValue: e
    }), this.search(e), d.ev(u, "2000", "搜索栏", "^搜索框点击内容:".concat(e, "^"), C, "机票城市选择"), b("", "", "搜索栏", "^点击^搜索框点击内容:".concat(e, "^")), this.baoguangevent()
  },
  clickInput: function() {
    this.setData({
      isSearch: !0
    });
    var t = this.data.type;
    f("search", "13", "/show", "|*|locCId:".concat(this.data.CityId, "|*|resTp:").concat(t, "|*|pgPath:/flight/homepage|*|plat:5|*|ab版本:|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|"))
  },
  a: function() {},
  baoguangevent: function() {
    var t = this.data,
      e = t.isSearch,
      a = t.searchValue,
      o = t.startDropDownRec,
      i = t.endDropDownRec,
      n = t.remLineData;
    if (this.oldSearchValue !== a && e && !a) {
      var r = h.getJSON(o, "list.length"),
        s = h.getJSON(i, "list.length"),
        l = r ? "搜索栏_次热门城市" : s ? "搜索栏_到达特价机票" : "",
        d = {
          0: "国内",
          1: "国际",
          3: "多程",
          4: "往返"
        } [c.flightVm.store.flightActive] || "";
      l && f("", "", l, "^".concat(d, "^曝光^")), (l = r ? "搜索栏_大家都在搜" : s ? "搜索栏_特价机票推荐" : "") && f("", "", l, "^曝光^".concat(this.getComEvent(), "^"));
      var y = c.flightVm.store,
        g = y.type,
        m = y.flightActive,
        p = "首页tab:".concat({
          0: "国内",
          1: "国际",
          3: "多程",
          4: "往返"
        } [m] || "", "^类型:").concat(1 === g ? "出发" : "到达");
      n && n.length && f("", "", "搜索栏_推荐航线", "^曝光^".concat(p, "^"))
    }
  },
  search: function(t) {
    var e = this;
    clearTimeout(k), k = setTimeout((function() {
      e._search(t)
    }), 300)
  },
  _search: function(t) {
    var e = this,
      a = this,
      o = this.data,
      i = o.oldVersion,
      n = o.from,
      r = o.type,
      s = "";
    i && (s = "0,2"), 5 == n && (s = "0,1,2,3,4,5");
    var l = {
      0: 0,
      1: 1,
      4: 2
    } [c.flightVm.store.flightActive] || "";

    function h(t) {
      var e = {};
      return e.type = null != t.isInter ? 1 == t.isInter ? 0 : 1 : 2, e.CityCode = t.code, e.CityCodeReal = t.cityCode || t.code || "", e.CityName = t.cityName || t.name, e.CityNameEV = t.cityName || t.name, e.PortCode = t.airPortCode || "", e.PortName = 2 == t.nameType || 3 == t.nameType ? t.name : "", e.CountryName = t.countryName || (5 == t.nameType ? t.name : "") || "", e.DuplicateFlag = "number" == typeof t.duplicateFlag ? new String(t.duplicateFlag) : "", e.parentName = t.parentName, e.showName = t.showName || "", e.showName2 = a.replaceSeach(e.showName), e.clickable = t.clickable, e.hasAirPort = t.hasAirPort, e.countAirport = t.countAirport, e.nameType = t.nameType, e.subType = t.subType || "", e.acClickEvent = t.acClickEvent, e.near = t.near, e.distance = t.distance, e.CityId = t.cityId || t.CityId || "", e.tagId = t.tagCode || "", e.applyEntrance = t.tagEntrance || "", e.applyScene = t.tagScene || "", e.countryValid = t.countryValid || 0, e.handleType = t.handleType || "", e
    }

    function d(t) {
      var e = {};
      return e.type = S[t.nameType] || 0, e.CityCode = t.code, e.CityCodeReal = t.cityCode || t.code || "", e.CityName = t.name, e.CountryName = t.countryName || (5 == t.nameType ? t.name : "") || "", e.acClickEvent = t.acClickEvent, e.CityId = t.cityId || t.CityId || "", e.countAirport = t.countAirport, e.nameType = t.nameType, e.subType = t.subType || "", e.code = t.code, e.name = t.name, e.DuplicateFlag = "number" == typeof t.duplicateFlag ? new String(t.duplicateFlag) : "", e
    }
    c.commonVm.requestData({
      method: "POST",
      canDomainDemotion: !0,
      url: "https://wx.17u.cn/homeapi/flightsearch/searchdropdown",
      data: {
        keyword: t,
        lat: this.data.lat,
        lon: this.data.lng,
        plat: 5,
        resTp: r,
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        encryOpenId: wx.getStorageSync("tongcheng.encryopenid"),
        resCityTp: 1,
        locCId: this.data.cityId || "",
        pgPath: m,
        callType: "",
        isMultiTrip: 3 == n ? "1" : "",
        resTpType: i || 5 == n ? "" : -1,
        versionNumber: 346,
        nameType: s,
        homeTab: l
      },
      timeout: 8e3,
      success: function(o) {
        var i = o.data,
          n = [],
          c = [],
          r = (i.Data || {}).keywordTokens || "";
        if (e.setData({
            keywordTokens: r
          }), i && i.Data && i.Data.rl && i.Data.rl.length) i.Data.rl.forEach((function(t) {
          if (1 == t.isRecResult) {
            if (t.list && t.list.length) {
              var e = function(t) {
                var e = {};
                return e.type = 5 == t.nameType ? 0 : 2, e.CityCode = t.code || encodeURIComponent(t.name), e.CityCodeReal = t.cityCode || t.code || "", e.CityName = t.name, e.CountryName = t.countryName || (5 == t.nameType ? t.name : "") || "", e.isRecResult = "1", e.nameType = t.nameType, e.subType = t.subType || "", e.parentName = t.parentName, e.acClickEvent = t.acClickEvent, e.countAirport = t.countAirport, e.CityId = t.cityId || t.CityId || "", e.code = t.code, e.name = t.name, e.DuplicateFlag = "number" == typeof t.duplicateFlag ? new String(t.duplicateFlag) : "", e.tagId = t.tagCode || "", e.applyEntrance = t.tagEntrance || "", e.applyScene = t.tagScene || "", e
              }(t);
              e.searchType = 0, e.eventLocation = "搜索栏", e.fromSearch = "1", e.valuestr = JSON.stringify(e), e._mhCanClick = (4 == t.nameType || 5 == t.nameType || 7 == t.nameType || 8 == t.nameType) && 1 == t.clickable, e.showStr = e.CityName + "：", t.list.forEach((function(t) {
                e.showStr += t.name + "、"
              })), e.showStr = e.showStr.substr(0, e.showStr.length - 1), e.showStr.length > 15 && (e.showStr = e.showStr.substr(0, 15) + "…"), c.push(e)
            }
          } else {
            var a = h(t);
            a.searchType = 0, a.eventLocation = "搜索栏", a.fromSearch = "1", a.valuestr = JSON.stringify(a), a._mhCanClick = (4 == t.nameType || 5 == t.nameType || 7 == t.nameType || 8 == t.nameType) && 1 == t.clickable, a.specialTag = t.specialTag || "", a.list = [], t.list && t.list.length && t.list.forEach((function(t) {
              var e = h(t);
              e.searchType = 0, e.eventLocation = "搜索栏", e.fromSearch = "1", e.valuestr = JSON.stringify(e), a.list.push(e)
            })), n.push(a)
          }
        }));
        else if (i && i.Data && i.Data.tl && i.Data.tl.length) {
          var s = i.Data.nearContent;
          s && n.push({
            nearContent: s
          }), i.Data.tl.forEach((function(t) {
            if (6 == t.nameType && (t.searchType = 1, t.depart = d(t.depart), t.dest = d(t.dest), t.showName = t.showName || "", t.showName2 = a.replaceSeach(t.showName), t.eventLocation = "搜索栏", t.CityId = t.CityId || "", t.valuestr = JSON.stringify(t)), 0 == t.nameType && t.city) {
              var e = {};
              e.showName = t.showName || "", e.showName2 = a.replaceSeach(e.showName), e.acClickEvent = t.acClickEvent || "", e.searchType = 0 == t.city.searchBoxType ? 2 : 3, e.city = d(t.city), e.eventLocation = "搜索栏", e.nameType = "0", e.CityId = t.CityId || "", (t = e).valuestr = JSON.stringify(t)
            }
            t.keywordTokens = i.Data.keywordTokens, n.push(t)
          }))
        } else n = [{
          searchType: -1,
          txt: "对不起，找不到相关信息"
        }];
        e.setData({
          searchData: n,
          tagData: c
        }), console.log("搜索结果", n), f("search", "13", "/sbox/ac", "*|rc:".concat(n.length, "|*|k:").concat(t, "|*|locCId:").concat(e.data.cityId, "|*|resTp:").concat(e.data.type, "|*|ab:|*|pgPath:/flight/homepage|*|plat:5|*|ab版本:|*|plat:5|*|"))
      },
      complete: function() {
        !e.data.searchValue && e.setData({
          searchData: [],
          tagData: []
        })
      }
    })
  },
  replaceSeach: function(t) {
    var e = (this.data.keywordTokens || this.data.searchValue || "").replace(/\s/g, "").toLocaleLowerCase(),
      a = [],
      o = t.split("");
    return o.forEach((function(t, i) {
      var n;
      a.push({
        last: i + 1 == o.length,
        txt: t,
        type: e.indexOf(t.toLocaleLowerCase()) >= 0,
        space: null === (n = t.match(/\s/)) || void 0 === n ? void 0 : n.length
      })
    })), a
  },
  getCollectFlight: function() {
    var t = this;
    return i(o().mark((function e() {
      return o().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.abrupt("return", new Promise((function(e) {
              var a;
              c.commonVm.ajax4({
                url: "https://wx.17u.cn/homemarketapi/aggregator/index",
                apis: [{
                  method: "flight_favorite"
                }],
                success: (a = i(o().mark((function a(i) {
                  var n, r, s, l, h, d, y, g, m;
                  return o().wrap((function(a) {
                    for (;;) switch (a.prev = a.next) {
                      case 0:
                        if (n = i.data, !((r = wx.tcUtil.get(n, "Data.flight_favorite.list", [])).length > 0)) {
                          a.next = 13;
                          break
                        }
                        return r = r.filter((function(t) {
                          return t.departureCityName && t.arrivalCityName
                        })), a.next = 6, t.getABResult("20251021_chengshishoucang");
                      case 6:
                        s = a.sent, l = !1, r.length > 4 && (l = !0), t.setData({
                          collectList: r,
                          showCollectMore: l,
                          collectAbTest: s
                        }), h = 0 == t.data.tabIndex ? "国内" : "国际", d = {
                          0: "国内",
                          1: "国际",
                          3: "多程",
                          4: "往返"
                        } [c.flightVm.store.flightActive] || "", y = 1 === t.data.type ? "出发" : "到达", g = r.map((function(t) {
                          return "".concat(t.departureCityName, "-").concat(t.arrivalCityName)
                        })).join(","), m = r.map((function(t) {
                          return "".concat(t.departureCityCode, "-").concat(t.arrivalCityCode)
                        })).join(","), f("", "", "收藏航班", "^曝光^分流:".concat(t.data.collectAbTest, "^路线数量:").concat(t.data.collectList.length, "^城市名称:").concat(g, "^").concat(m, "^首页tab名称:").concat(d, "^类型:").concat(y, "^tab名称:").concat(h, "^")), a.next = 14;
                        break;
                      case 13:
                        t.setData({
                          collectList: [],
                          showCollectMore: !1
                        });
                      case 14:
                        e(r);
                      case 15:
                      case "end":
                        return a.stop()
                    }
                  }), a)
                }))), function(t) {
                  return a.apply(this, arguments)
                })
              })
            })));
          case 1:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  toggleCollectMore: function() {
    this.setData({
      showCollectMore: !this.data.showCollectMore
    });
    var t = 0 == this.data.tabIndex ? "国内" : "国际",
      e = {
        0: "国内",
        1: "国际",
        3: "多程",
        4: "往返"
      } [c.flightVm.store.flightActive] || "",
      a = 1 === this.data.type ? "出发" : "到达";
    f("", "", "收藏更多", "^点击^分流:".concat(this.data.collectAbTest, "^首页tab名称:").concat(e, "^类型:").concat(a, "^tab名称:").concat(t, "^"))
  },
  toSelectCityOD: function(t) {
    var e = t.currentTarget.dataset.item,
      a = {
        CityCodeReal: e.departureCityCode,
        CityCode: e.departureCityCode,
        CityName: e.departureCityName,
        ShowName: e.departureCityName,
        PortCode: e.departureAirportCode,
        nameType: "0"
      },
      o = {
        CityCodeReal: e.arrivalCityCode,
        CityCode: e.arrivalCityCode,
        CityName: e.arrivalCityName,
        ShowName: e.arrivalCityName,
        PortCode: e.arrivalAirportCode,
        nameType: "0"
      },
      i = this.data.tabIndex;
    this.newSetCity(a, o, i);
    var n = 0 == this.data.tabIndex ? "国内" : "国际",
      r = {
        0: "国内",
        1: "国际",
        3: "多程",
        4: "往返"
      } [c.flightVm.store.flightActive] || "",
      s = 1 === this.data.type ? "出发" : "到达";
    f("", "", "收藏航班", "^点击^分流:".concat(this.data.collectAbTest, "^路线数量:").concat(this.data.collectList.length, "^城市名称:").concat(a.ShowName, "-").concat(o.ShowName, "^").concat(a.CityCode, "-").concat(o.CityCode, "^首页tab名称:").concat(r, "^类型:").concat(s, "^tab名称:").concat(n, "^"))
  },
  toSelectCity: function(t) {
    var e = this;
    return i(o().mark((function a() {
      var i, c, r, l, h, y, g, m, b, v, N, T, w, x, A, k, S, V, P, R, L, _, F, O, E, B, j, U, G;
      return o().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (i = t.currentTarget.dataset || {}, c = i.valuestr, r = i.val, l = i.index, h = i.from, y = e.data, g = y.type, m = y.tabIndex, b = y.iFlightLetter, v = y.flightLetter, N = y.moreFlightCity, T = 0 == m ? "国内" : "国际", (r = c || r) && "string" == typeof r && (r = JSON.parse(r)), r) {
              a.next = 3;
              break
            }
            return a.abrupt("return", d.ev(u, "2000", "搜索栏", "^是否可点击:无法点击^原因:点击搜索无结果^", C, "机票城市选择"));
          case 3:
            if (e.selectCityEvent(r, l), "搜索栏" == r.eventLocation ? ("0" == r.clickable && (w = "", "0" == r.countAirport && (w = "点击搜索栏无机场城市"), "4" == r.nameType && (w = "点击搜索栏省份"), "5" == r.nameType && (w = "点击搜索栏国家"), w && d.ev(u, "2000", "搜索栏", "^是否可点击:无法点击^原因:".concat(w, "^"), C, "机票城市选择")), d.ev(u, "2000", "/sbox/ac/click", r.acClickEvent, "search", 13), x = {
                0: "城市",
                1: "城市",
                2: "机场",
                3: "机场",
                4: "国内省份",
                5: "国家",
                6: "航线",
                7: "国际省份",
                8: "主题"
              }, p("城市选择页面", "0_8", "搜索框", "0_8_2", "搜索关键词:".concat(e.data.searchValue, "^选择:[").concat(x[r.nameType + ""], "][").concat(r.CityName, "][").concat(r.CityCode, "]"))) : "主题推荐-城市选择" == r.eventLocation ? (A = "^".concat(T, "^名称:").concat(r.tagName, "^城市:").concat(r.CityName, "^"), f("", "", r.eventLocation, A)) : 1 == m ? (k = "", S = "", "历史/热门" == b ? (k = "国际导航栏_历史/热门", S = "^模块:".concat("定位及历史" == r.eventLocation || "历史城市" == r.eventLocation ? "定位历史" : r.eventLocation, "^城市名称:").concat(r.CityName, "^")) : D.indexOf(b) >= 0 && (k = "国际导航栏_大区", S = "^".concat(b, "^").concat(r._areaName, "^").concat(r.CityName, "^"), "5" == r.nameType && (S = "^".concat(b, "^").concat(r._areaName, "^")), f("search", "13", "/sbox/indexleftinside/click", "|*|k:".concat(r._areaName, "|*|group:").concat(b, "|*|locCId:").concat(e.data.cityId, "|*|resTp:").concat(e.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|城市定位:").concat(0 == e.data.tabIndex ? "国内" : "国际", "|*|"))), k && S && f("", "", k, S)) : 0 == m && (V = "", P = "", "历史/热门" == v ? (V = "历史/热门", P = "模块:".concat({
                "定位及历史": "定位",
                "历史城市": "历史",
                "邻近机场": "临近",
                "热门城市": "热门城市",
                "主题推荐": "热门主题"
              } [r.eventLocation] || "", "^国内^城市名称:").concat(r.CityName, "^实验版本:A")) : I.indexOf(v) >= 0 && (V = "A-Z", P = "^国内^首字母:".concat(v, "^城市名称:").concat(r.CityName, "^实验版本:A")), V && P && f("", "", V, P)), "0" != r.clickable) {
              a.next = 6;
              break
            }
            return a.abrupt("return");
          case 6:
            if (R = e.data.type, "recom" == h ? ((L = {}).CityCode = L.CityCodeReal = r.dcc, L.CityName = r.dcn, r = n(n({}, r), L), f("search", "13", "/sbox/hotRanking/click", "|*|k:".concat(r.dcn, "|*|pos:").concat(l, "|*|locCId:").concat(e.data.cityId, "|*|resTp:2|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:|*|"))) : "location" == h ? f("search", "13", "/sbox/local/click", "|*|k:".concat(s.globalData.locationInfo.Name, "|*|locCId:").concat(e.data.cityId, "|*|resTp:").concat(R, "|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:").concat(e.data.locationABTest, "|*|城市定位:").concat(0 == e.data.tabIndex ? "国内" : "国际", "|*|")) : "near" == h ? (_ = r.showName, f("search", "13", "/sbox/near/click", "|*|k:".concat(_, "|*|locCId:|*|resTp:").concat(R, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|城市定位:").concat(0 == e.data.tabIndex ? "国内" : "国际", "|*|"))) : "history" == h ? (F = r.ShowName, f("search", "13", "/sbox/k/history", "|*|k:".concat(F, "|*|locCId:|*|resTp:").concat(R, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|城市定位:").concat(0 == e.data.tabIndex ? "国内" : "国际", "|*|"))) : "recom2" == h ? f("search", "13", "/sbox/hotRanking/click", "|*|k:".concat(r.CityName, "|*|pos:").concat(l, "|*|locCId:").concat(e.data.cityId, "|*|resTp:").concat(R, "|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:|*|")) : "letter_list" == h ? f("search", "13", "/sbox/k/indexkeyword", "|*|k:".concat(r.CityName, "|*|pos:").concat(l, "|*|locCId:").concat(e.data.cityId, "|resTp:").concat(R, "|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:|*|")) : "hot" == h && f("search", "13", "/sbox/k/hot", "|*|k:".concat(r.CityName, "|*|pos:").concat(l, "|*|locCId:").concat(e.data.cityId, "|*|resTp:").concat(R, "|*|pgPath:/flight/homepage|*|plat:5|*|language:1|*|ab版本:").concat(e.data.freeVisaAB, "|*|城市定位:").concat(0 == e.data.tabIndex ? "国内" : "国际", "|*|")), a.prev = 8, 5 != Number(r.nameType) || null != r.countryValid || !r.CountryName) {
              a.next = 14;
              break
            }
            return a.next = 12, e.getCountryValid(r);
          case 12:
            O = a.sent, r.countryValid = O;
          case 14:
            a.next = 18;
            break;
          case 16:
            a.prev = 16, a.t0 = a.catch(8);
          case 18:
            E = "", B = "", 1 == r.searchType ? (E = r.depart, B = r.dest) : 2 == r.searchType ? E = r.city : 3 == r.searchType ? B = r.city : 1 == g ? E = r : 2 == g && (B = r), "搜索栏" == r.eventLocation && (U = B || {}, f("", "", "搜索栏", "^是否可点击:可点击^".concat((j = E || {}).CityName || 0, "^").concat(j.PortName || 0, "^").concat(U.CityName || 0, "^").concat(U.PortName || 0, "^"))), G = function(t) {
              return t ? ((1 == t.type && 1 == t.nameType || 0 == t.type && 0 == t.nameType) && (t.nameType = void 0), {
                type: t.type,
                CityCode: t.CityCode,
                CityCodeReal: t.CityCodeReal || "",
                CityName: t.CityName || "",
                PortCode: t.PortCode || "",
                PortName: t.PortName || "",
                CountryName: t.CountryName || "",
                hasAirPort: "0" == t.hasAirPort ? "0" : "1",
                countAirport: t.countAirport,
                nameType: t.nameType,
                CityId: t.CityId || "",
                ShowName: t.PortName || t.CityName || "",
                DuplicateFlag: t.DuplicateFlag || "",
                applyScene: t.applyScene || "",
                tagId: t.tagId || "",
                applyEntrance: t.applyEntrance || "",
                fromSearch: t.fromSearch || 0,
                countryValid: t.countryValid || 0
              }) : t
            }, N && 1 != r.searchType ? e.addMCitys(G(r)) : e.newSetCity(G(E), G(B));
          case 22:
          case "end":
            return a.stop()
        }
      }), a, null, [
        [8, 16]
      ])
    })))()
  },
  getCountryValid: function(t) {
    return new Promise((function(e) {
      c.commonVm.ajax4({
        data: {
          method: "flight_nationalpavilion",
          countryName: t.CountryName
        },
        success: function(t) {
          var a = wx.tcUtil.get(t, "data.Data.flight_nationalpavilion", {});
          e(a.countryValid || 0)
        },
        fail: function(t) {
          e(0)
        }
      })
    }))
  },
  selectCityEvent: function(t, e) {
    var a = this.data,
      o = a.searchValue,
      i = a.cityId,
      n = a.type,
      c = this.getComEvent(),
      r = t.eventLocation,
      s = {
        "定位及历史": "定位",
        "历史城市": "历史",
        "热门城市": "热门城市",
        "主题推荐": "热门主题",
        "热门地区": "热门地区",
        "搜索栏_次热门城市": "搜索栏_大家都在搜"
      } [r];
    s && f("", "", s, "^点击^城市名称:".concat(t.CityName, "^").concat(t.CityCode, "^").concat(c, "^")), "邻近机场" == r && f("", "", "邻近机场", "^点击^城市名称:".concat(t.CityName, "^").concat(t.CityCode, "^机场名称:").concat(t.PortName, "^").concat(t.PortCode, "^").concat(c, "^")), "大区" == r && f("", "", "导航栏_大区", "^点击^导航栏:".concat(t._tabName, "^二级名称:").concat(t._areaName, "^城市名称:").concat(t.CityName, "^").concat(t.CityCode, "^").concat(c, "^")), "更多城市" == r && f("", "", "A-Z", "^点击^首字母:".concat(t._letter, "^城市名称:").concat(t.CityName, "^").concat(t.CityCode, "^").concat(c, "^")), "搜索栏" == r && (f("search", "13", "/sbox/ac/click", "|*|pos:".concat(e + 1, "|*|k:").concat(o, "|*|locCId:").concat(i, "|*|resTp:").concat(n, "|*|ab:|*|pgPath:").concat(m, "|*|plat:5|*|")), f("", "", "搜索栏", "^点击^输入内容:".concat(o, "^城市名称:").concat(t.CityName, "^").concat(t.CityCode, "^").concat(c, "^"))), "热门城市" == r && f("search", "13", "/sbox/k/hot", "|*|k:".concat(t.CityName, "|*|pos:").concat(e + 1, "|*|locCId:").concat(i, "|*|resTp:").concat(n, "|*|ab:|*|pgPath:").concat(m, "|*|plat:5|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|")), "搜索栏_次热门城市" == r && f("search", "13", "/sbox/searchRecommend/click", "|*|k:".concat(t.CityName, "|*|pos:").concat(e + 1, "|*|locCId:").concat(i, "|*|resTp:").concat(n, "|*|ab:|*|pgPath:").concat(m, "|*|plat:5|*|")), "定位及历史" == r && b("", "", r, "^点击^定位城市^城市名称:".concat(t.CityName, "^").concat(t.CityCode, "^")), "历史城市" == r && b("", "", "定位及历史", "^点击^历史城市^城市名称:".concat(t.CityName, "^").concat(t.CityCode, "^")), "邻近机场" == r && b("", "", r, "^点击^城市名称:".concat(t.CityName, "^").concat(t.CityCode, "^机场名称:").concat(t.PortName, "^").concat(t.PortCode, "^")), "热门城市" == r && b("", "", r, "^点击^城市名称:".concat(t.CityName, "^").concat(t.CityCode, "^")), "更多城市" == r && b("", "", r, "^点击^首字母:".concat(t._letter, "^城市名称:").concat(t.CityName, "^").concat(t.CityCode, "^"))
  },
  getComEvent: function() {
    var t = this.data.tabIndex,
      e = c.flightVm.store,
      a = e.type,
      o = e.flightActive;
    return "首页tab名称:".concat({
      0: "国内",
      1: "国际",
      3: "多程",
      4: "往返"
    } [o] || "", "^类型:").concat(1 === a ? "出发" : "到达", "^tab名称:").concat(0 === t ? "国内" : "国际")
  },
  setHistoryCitys: function(t) {
    if (t && t.CityName) {
      t = JSON.parse(JSON.stringify(t));
      var e = this.data,
        a = e.locationCitys,
        o = (e.from, a[0] || {}),
        i = "historyCitys",
        n = c.flightVm.storage[i] || [];
      if (t.CityName != o.CityName) {
        2 == t.nameType && (t.nameType = "0"), 3 == t.nameType && (t.nameType = "1"), "SHA" != t.CityCode && "PVG" != t.CityCode || (t.CityCode = "SHA", t.CityName = "上海"), "PEK" != t.CityCode && "NAY" != t.CityCode && "PKX" != t.CityCode || (t.CityCode = "PEK", t.CityName = "北京"), "ZYI" != t.CityCode && "WMT" != t.CityCode || (t.CityCode = "ZYI", t.CityName = "遵义"), t.PortCode = t.PortName = "", n = n.filter((function(e) {
          return e && e.CityName && e.CityName != t.CityName
        }));
        var r = t.CityCodeReal || t.CityCode || "";
        r && (n = n.filter((function(t) {
          var e = t.CityCodeReal || t.CityCode || "";
          return r != e
        }))), n.unshift(t), n.length >= 8 && 0 == this.data.tabIndex && (n.length = 8), c.flightVm.storage[i] = n, c.flightVm.methods.setStorage()
      }
    }
  },
  emptyHistory: function() {
    this.setData({
      historyCitys: []
    }), c.flightVm.setStorage({
      historyCitys: []
    }), d.ev(u, "2000", "清除历史", "机票", C, "机票城市选择")
  },
  getStartDropDownRec: function(t) {
    var e = this,
      a = c.flightVm.store.type,
      o = c.flightVm.store.start;
    o && 1 == a && (this.data.oldVersion || h.requestData({
      method: "POST",
      canDomainDemotion: !0,
      url: "https://wx.17u.cn/homeapi/flightsearch/queryflighthotcity",
      data: {
        category: 0,
        isDestCity: 0,
        version: "V1.0",
        unionId: wx.getStorageSync("tongcheng.unionid") || "",
        selectCityCode: o.CityCodeReal || o.CityCode || "",
        callType: "",
        type: "search",
        locationCity: t
      },
      timeout: 8e3,
      success: function(t) {
        var a = t.data,
          o = h.getJSON(a, "Data.HotCity") || [];
        o && o.forEach && o.forEach((function(t, a) {
          var i = {
            CityName: t.name,
            CityCode: t.airportcode || t.citycode || "",
            CityCodeReal: t.citycode || "",
            type: 0 == t.ischina ? 0 : 1,
            eventLocation: "搜索栏_次热门城市",
            countAirport: t.countAirport,
            nameType: t.nameType
          };
          i.valuestr = JSON.stringify(i), o[a] = i, f("search", "13", "/show/searchRecommend", "|*|k:".concat(t.name, "|*|locCId:").concat(e.data.cityId, "|*|resTp:").concat(e.data.type, "|*|pgPath::/flight/homepage|*|plat:5|*|ab版本:|"))
        })), o.length && e.setData({
          startDropDownRec: {
            list: o
          }
        })
      }
    }))
  },
  selectIFlightLetter: function(t) {
    var e = t.currentTarget.dataset.val,
      a = this.data.iFlightLetter;
    if (e && a != e) {
      var o = w[e] || {};
      if (this.setData({
          iFlightLetter: e,
          iFlightAreaCitys: o,
          scrollTop: 0,
          iCountryIndex: 0
        }), o.countryList && o.countryList.length) {
        x = [];
        var i = wx.createSelectorQuery();
        i.select(".country_box_1").boundingClientRect();
        for (var n = 0; n <= 6; n++) i.select(".icountry_".concat(n)).boundingClientRect();
        i.exec((function(t) {
          t.forEach((function(e, a) {
            var o = e.top - t[0].top;
            0 != a && x.push(parseInt(o, 10))
          }))
        }))
      }
      f("", "", "国际左侧边导航栏^".concat(e), "^曝光^"), f("search", "13", "/sbox/indexleft/click", "|*|k:".concat(e, "|*|locCId:").concat(this.data.cityId, "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|"))
    }
  },
  selectCountry: function(t) {
    var e = this,
      a = t.currentTarget.dataset,
      o = a.index,
      i = a.val,
      n = wx.createSelectorQuery();
    n.select(".country_box_1").boundingClientRect(), n.select(".icountry_".concat(o)).boundingClientRect(), n.exec((function(t) {
      var a = t[1].top - t[0].top;
      e.setData({
        scrollTop: a,
        iCountryIndex: o
      })
    })), f("", "", "国际左侧边导航栏^".concat(this.data.iFlightLetter), "^点击^国家名:".concat(i.CityName, "^顺序:").concat(o + 1, "^"))
  },
  contentScroll: function(t) {
    var e = this;
    this.handleScroll(t), 0 != this.data.tabIndex && x.length && A.start((function() {
      for (var a = t.detail.scrollTop, o = e.data.iCountryIndex, i = -1, n = 0, c = x.length; n < c; n++) a < x[n] && -1 == i && (i = n - 1);
      o != i && e.setData({
        iCountryIndex: i
      })
    }))
  },
  newSetCity: function(t, e, a) {
    var o = c.flightVm.store,
      i = o.from,
      n = o.flightActive,
      r = o.type,
      s = t || c.flightVm.store.start,
      l = e || c.flightVm.store.end;
    if (3 == n || 4 == n ? a = n : void 0 === a && (a = c.flightVm.isIFlightNotGAT(s) || c.flightVm.isIFlightNotGAT(l) ? 1 : 0), c.flightVm.isBlur(s) && 1 == r) {
      c.flightVm.toast("出发城市暂不支持选择主题城市/热门地区，请更换其他城市后再尝试");
      try {
        var h = {
          0: "国内",
          1: "国际",
          3: "多程",
          4: "往返"
        } [n] || "";
        f("", "", "城市页拦截报错", "^类型:出发页^搜索输入词:".concat(s.showName, "^二级tab:").concat(h))
      } catch (t) {}
    } else {
      var d = {
        flightActive: a,
        start: s,
        end: l,
        starts: "",
        ends: ""
      };
      console.log(d), Object.assign(c.flightVm.store, d), c.flightVm.methods.setCity(d), this.setHistoryCitys(e), this.setHistoryCitys(t), 4 == i ? this.fromSearchToHome() : wx.navigateBack()
    }
  },
  fromSearchToHome: function() {
    var t = c.flightVm.store,
      e = t.flightActive,
      a = t.start,
      o = t.end,
      i = t.startDate,
      n = {},
      r = 1;
    0 == e ? n = {
      goCity: a,
      backCity: o,
      goCitys: "",
      backCitys: "",
      bcDate: i
    } : (n = {
      IgoCity: a,
      IbackCity: o,
      IgoCitys: "",
      IbackCitys: "",
      IbcDate: i
    }, r = 5), c.flightVm.setStorage(n), wx.reLaunch({
      url: "/page/home/index/index?tab=".concat(r)
    })
  },
  selectRemLine: function(t) {
    var e = c.flightVm.store,
      a = e.type,
      o = e.flightActive,
      i = (t.currentTarget.dataset || {}).val,
      n = {
        type: 1 == i.departIschina ? 1 : 0,
        CityName: i.departName || "",
        CityCode: i.departAirportCode || i.departCode || "",
        CityCodeReal: i.departCode || "",
        hasAirPort: i.departCountAirport >= "1" ? "1" : "0",
        countAirport: i.departCountAirport,
        nameType: 1 == i.departIschina ? "0" : "1",
        ShowName: i.departName || "",
        DuplicateFlag: ""
      },
      r = {
        type: 1 == i.destIschina ? 1 : 0,
        CityName: i.destName || "",
        CityCode: i.destAirportCode || i.destCode || "",
        CityCodeReal: i.destCode || "",
        hasAirPort: i.destCountAirport >= "1" ? "1" : "0",
        countAirport: i.destCountAirport,
        nameType: 1 == i.destIschina ? "0" : "1",
        ShowName: i.destName || "",
        DuplicateFlag: ""
      },
      s = c.flightVm.isIFlightNotGAT(n) || c.flightVm.isIFlightNotGAT(r) ? 1 : 0,
      l = 2 == i.type ? 4 : s;
    this.newSetCity(n, r, l);
    var h = 1 == i.type ? "单程" : "往返",
      d = {
        train: "火车票",
        flight: "国内机票",
        iflight: "国际机票",
        hotel: "国内酒店",
        intlhotel: "国际酒店"
      } [i.bizType] || "",
      y = {
        0: "国内",
        1: "国际",
        3: "多程",
        4: "往返"
      } [o] || "",
      g = "^点击^类型:".concat(1 === a ? "出发" : "到达", "^航线类型:").concat(h, "^航线名称:").concat(i.departName, "^").concat(i.departCode, "^").concat(i.destName, "^").concat(i.destCode, "^渠道来源:").concat(d, "^首页tab:").concat(y, "^预测值:").concat(i.score, "^");
    f("", "", "搜索栏_推荐航线", g)
  },
  getNewStartEnd: function(t, e) {
    var a = this.data.type,
      o = c.flightVm.store,
      i = o.starts,
      n = o.ends;
    return t && (e = c.flightVm.json(e).filter((function(e) {
      return !c.flightVm.isSameCity(t, e)
    }))).push(t), 1 == a ? i = e : n = e, {
      starts: i,
      ends: n,
      newFlightActive: [].concat(i, n).filter((function(t) {
        return c.flightVm.isIFlightNotGAT(t)
      })).length ? 1 : 0
    }
  },
  addMCitys: function(t) {
    var e = this;
    t = t || {};
    var a = this.data,
      o = a.mCitys,
      i = a.searchValue,
      n = a.type,
      r = (a.tabIndex, 0 === this.data.msDropdown.index);
    r && (o = []);
    var s = function() {
      var a = e.getNewStartEnd(t, o),
        i = a.starts,
        n = a.ends;
      return 1 == i.length && 1 == n.length || ![].concat(i, n).filter((function(t) {
        return !c.flightVm.isCityOrAir(t)
      })).length
    };
    if (o.length >= 3) c.flightVm.toast("最多可添加3个城市");
    else if (0 == o.length) {
      if (!s()) return void c.flightVm.toast("暂不支持省份/国家/主题/机场和城市同时搜索");
      if (c.flightVm.isBlur(t) && 1 == n) {
        c.flightVm.toast("出发城市暂不支持选择主题城市/热门地区，请更换其他城市后再尝试");
        try {
          var l = {
            0: "国内",
            1: "国际",
            3: "多程",
            4: "往返"
          } [c.flightVm.store.flightActive] || "";
          f("", "", "城市页拦截报错", "^类型:出发页^搜索输入词:".concat(t.ShowName, "^二级tab:").concat(l))
        } catch (t) {}
        return
      }
      o.push(t), this.setData({
        mCitys: o
      })
    } else {
      var h = !!o.filter((function(e) {
          return c.flightVm.isSameCity(t, e)
        })).length,
        d = !!o.filter((function(e) {
          return c.flightVm.isSameAir(t, e)
        })).length,
        y = !!o.filter((function(t) {
          return c.flightVm.isAir(t)
        })).length,
        g = c.flightVm.isAir(t);
      if (h && (y && d || !y)) return void c.flightVm.toast("您已选择此项了");
      if (!c.flightVm.isCityOrAir(t) || !s()) return void c.flightVm.toast("暂不支持省份/国家/主题/机场和城市同时搜索");
      !h && o.push(t);
      var m = o.filter((function(t) {
          return c.flightVm.isAir(t) && (g = !0, c.flightVm.airToCity(t)), c.flightVm.isCity(t)
        })),
        p = m.length != o.length;
      o = m, s(), this.setData({
        mCitys: o
      }), g && c.flightVm.toast("暂不支持机场多选，已为您选择城市"), p && c.flightVm.toast("暂不支持省份/国家/主题/机场和城市同时搜索")
    }
    r && this.setMCitys(), i && this.setData({
      isSearch: !0,
      searchValue: "",
      searchData: [],
      tagData: []
    })
  },
  delMCity: function(t) {
    var e = t.currentTarget.dataset.item || {},
      a = this.data.mCitys;
    a = a.filter((function(t) {
      return !c.flightVm.isSameCity(e, t)
    })), this.setData({
      mCitys: a
    })
  },
  setMCitys: function() {
    var t = this,
      e = this.data,
      a = e.type,
      o = e.mCitys;
    if (o.length) {
      var i = c.flightVm.store,
        n = i.flightActive,
        r = i.starts,
        s = i.ends,
        l = i.from;
      1 == a ? r = o : s = o, n = [].concat(r, s).filter((function(t) {
        return c.flightVm.isIFlightNotGAT(t)
      })).length ? 1 : 0;
      var h = r[0],
        d = s[0];
      1 == n && (h = (r ? r.filter((function(t) {
        return c.flightVm.isIFlightNotGAT(t)
      }))[0] : "") || h, d = (s ? s.filter((function(t) {
        return c.flightVm.isIFlightNotGAT(t)
      }))[0] : "") || d), 1 == r.length && 1 == s.length ? (r = "", s = "") : [].concat(r, s).forEach((function(t) {
        c.flightVm.isAir(t) && c.flightVm.airToCity(t)
      }));
      var y = {
        flightActive: n,
        starts: r,
        ends: s,
        start: h,
        end: d
      };
      console.log(y), c.flightVm.setCity(y), wx.navigateBack(), o.forEach((function(e) {
        t.setHistoryCitys(e)
      }));
      var g = 1 == a ? "出发" : "到达",
        m = 1 == n ? "国际" : "国内",
        p = o.map((function(t) {
          return t.CityName
        })).join("/");
      if (c.commonVm.ubtEvent("", "机票城市选择", "搜索栏", "^确定^".concat(g, "^").concat(m, "^").concat(o.length, "^").concat(p, "^")), "flightbargain" == l) {
        var u, C = ["国内", "国际", "特价", "多程", "往返"][n] || "",
          f = (null === (u = this.data.locationCitys[0] || {}) || void 0 === u ? void 0 : u.CityName) || "";
        c.commonVm.ubtEvent("", "机票城市选择", "tab名称：".concat(C, "^猜你喜欢^选择出发地^"), "^点击^tab名称:".concat(m, "^定位城市名称:").concat(f, "^城市名称:").concat(p, "^"))
      }
    }
  },
  closeSearhView: function() {
    var t = this;
    this.data.moreFlightCity && (this.hideSearchView(), setTimeout((function() {
      t.hideSearchView()
    })))
  },
  hideSearchView: function() {
    this.setData({
      isSearch: !1,
      searchValue: "",
      searchData: [],
      tagData: []
    })
  },
  toShowMs: function() {
    var t = this.data.msDropdown;
    t.show = !t.show, this.setData({
      msDropdown: t
    })
  },
  toSelectMs: function(t) {
    var e = this.data,
      a = e.msDropdown,
      o = e.type,
      i = t.currentTarget.dataset.index,
      n = a.index;
    a.index = i, a.show = !1, this.setData({
      msDropdown: a
    });
    var r = 1 == o ? "出发" : "到达",
      s = a.list;
    c.commonVm.ubtEvent("", "机票城市选择", "搜索栏", "^城市选择栏^".concat(r, "^默认:").concat(s[n].label, "^切换后:").concat(s[i].label)), f("search", "13", "/citynumber/click", "|*|type:".concat(0 === i ? "单选" : "多选", "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|ab版本:|*|城市定位:").concat(0 == this.data.tabIndex ? "国内" : "国际", "|*|"))
  },
  swipeCallback: function(t) {
    var a = this;
    this.rightState ? this.swipeRight(t) : wx.createSelectorQuery().in(this).select(".right_box").boundingClientRect().exec((function(o) {
      o && o[0] && o[0].height && (e = o[0]), a.rightState = !0, a.swipeRight(t)
    }))
  },
  swipeRight: function(t) {
    var a = this.data,
      o = a.rightLetters,
      i = a.letterCitys,
      n = a.tabIndex,
      c = (t.touches || [])[0] || (t.changedTouches || [])[0];
    if (c && e) {
      var r = o.length,
        l = e.height / r,
        h = c.pageY - e.top,
        d = Math.floor(h / l),
        y = o[d = d < 0 ? 0 : d > r - 1 ? r - 1 : d];
      if ("touchend" == t.type || y != this.oldLetter) {
        this.oldLetter = y;
        var g = "flight_".concat({
          "定位": "location",
          "历史": "history",
          "热门": "hot",
          "榜单": "recom"
        } [y] || y);
        if (this.setData({
            toView: g,
            swipeLetter: y,
            isSwipe: !0
          }), "touchend" == t.type) {
          this.data.oldVersion ? f("", "", "侧边导航栏", "^点击^模块:".concat(y, "^")) : f("", "", "侧边导航栏", "^tab选中:".concat(n, "^").concat(y, "^")), f("search", "13", "/sbox/indexRight/click", "|*|k:".concat(y, "|*|pos:").concat(d, "|*|locCId:").concat(s.globalData.locationInfo.Id, "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|"));
          try {
            var m = s.globalData.locationInfo.Id || "",
              p = this.data.type,
              u = this.data.flightAZ.findIndex((function(t) {
                return t == y
              })),
              C = "|*|k:".concat(y, "|*|pos:").concat(u + 1, "|*|locCId:").concat(m, "|*|resTp:").concat(p, "|*|pgPath:/flight/homepage|*|plat:5|*|");
            1 == y.length && (i[n].flightLetter = y), f("search", "13", "/sbox/indexRight/click", C)
          } catch (t) {}
          this.setData({
            letterCitys: i,
            swipeLetter: "",
            isSwipe: !1
          }), 1 == y.length && this.setData({
            flightLetter: y
          })
        }
      }
    }
  },
  selectLetter: function(t) {
    var e = t.currentTarget.dataset,
      a = e.nav,
      o = e.letter,
      i = e.index,
      n = "";
    "letter" == a ? n = "flight_".concat(o) : "rightletter" == a && (n = "flight_".concat({
      "当前": "location",
      "历史": "history",
      "热门": "hot",
      "榜单": "recom"
    } [o] || o)), f("search", "13", "/sbox/index/click", "|*|k:".concat(o, "|*|pos:").concat(i, "|*|locCId:").concat(s.globalData.locationInfo.Id, "|*|resTp:").concat(this.data.type, "|*|pgPath:/flight/homepage|*|plat:5|*|language:2|*|ab版本:|*|")), this.setData({
      toView: n
    }), 1 == o.length && this.setData({
      flightLetter: o
    })
  },
  flightReturnRecommend: function() {
    var t = this;
    c.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/aggregator/index",
      data: {
        method: "flight_rtodrecommend",
        sceneId: 2
      },
      success: function(e) {
        var a = wx.tcUtil.get(e.data, "Data.flight_rtodrecommend") || {};
        if (a.abVersion) {
          var o = (a.abVersion || "").toUpperCase(),
            i = a.productId,
            c = 2 === i ? ["A", "C", "D"].includes(o) : 7 === i && ["A", "C", "D", "E"].includes(o);
          if (c || (a = {}), t.setData({
              rtodrecommend: a
            }), c) {
            var r = n({
                A: a.lowPriceDate,
                C: a.date,
                D: a.recPriceDate
              }, 7 == i ? {
                E: a.lowPriceDate2
              } : {}),
              s = null != r[o] ? r[o] : a.date;
            f("", "", "猜你想去", "^曝光^ab:".concat(o, "^路线总数量:1^当前路线来源:大研发^当前路线排序值:0^路线类型:返程推荐^出发城市:").concat(a.departureCity, "^抵达城市:").concat(a.arrivalCity, "^出发日期:").concat(a.originDepartureTime, ",").concat(a.originArrivalTime, ",").concat(s, "^行程类型:^项目:").concat(2 == a.productId ? "国内" : "国际"))
          }
        }
      },
      fail: function() {}
    })
  },
  flightODRecommend: function() {
    var t = this;
    c.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/aggregator/index",
      data: {
        method: "flight_odrecommend"
      },
      success: function(e) {
        var a = wx.tcUtil.get(e.data, "Data.flight_odrecommend.list") || [];
        t.initGuessLikeCitys(a)
      },
      fail: function() {
        t.initGuessLikeCitys([])
      }
    })
  },
  toReturnRecommend: function() {
    var t = this.data.rtodrecommend || {},
      e = t.productId,
      a = t.url,
      o = t.lowPriceUrl,
      i = t.recPriceUrl,
      c = t.lowPriceUrl2,
      r = t.abVersion,
      s = t.departureCity,
      l = t.arrivalCity,
      h = t.originDepartureTime,
      d = t.originArrivalTime,
      y = t.recPriceDate,
      g = t.lowPriceDate,
      m = t.date,
      p = t.lowPriceDate2,
      u = n({
        A: o,
        C: a,
        D: i
      }, 7 == e ? {
        E: c
      } : {}),
      C = n({
        A: g,
        C: m,
        D: y
      }, 7 == e ? {
        E: p
      } : {}),
      b = null != u[r] ? u[r] : a,
      v = null != C[r] ? C[r] : m;
    b && (/^https?:\/\//.test(b) && (b = "/page/home/webview/webview?src=".concat(encodeURIComponent(b), "&needwrap=1")), wx.navigateTo({
      url: b
    }), f("", "", "猜你想去", "^点击^ab:".concat(r, "^路线总数量:1^当前路线来源:大研发^当前路线排序值:0^路线类型:返程推荐^出发城市:").concat(s, "^抵达城市:").concat(l, "^出发日期:").concat(h, ",").concat(d, ",").concat(v, "^行程类型:^项目:").concat(2 === e ? "国内" : "国际")))
  },
  initGuessLikeCitys: function(t) {
    var e = this;
    return i(o().mark((function a() {
      var i, n, r, s, l;
      return o().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (i = c.flightVm.json(c.flightVm.storage.flightSearchHistoryNew || []), n = wx.tcDate().format(), i.list = i.list.filter((function(t) {
                return t && t.startDate && (n == t.startDate || wx.tcDate(n).isBefore(t.startDate))
              })), r = (i.list || []).slice(0, 4), e.setData({
                flightSearchHistoryNew: r
              }), (s = (r.length || 0) + (t.length || 0)) > 2) try {
              r.length > 0 && r.forEach((function(t, e) {
                var a = "",
                  o = "",
                  i = t.data.flightActive;
                4 == i ? (a = t.selfData.RbcDate, o = 0 == t.RCityType ? "国内" : "国际") : 0 == i ? (a = t.selfData.bcDate, o = "国内") : 1 == i && (a = t.selfData.IbcDate, o = "国际");
                var n = 4 == t.data.flightActive ? "往返" : "单程";
                f("", "", "猜你想去", "^曝光^ab:^路线总数量:".concat(s, "^当前路线来源:公共^当前路线排序值:").concat(e, "^路线类型:^出发城市:").concat(t.startName, "^抵达城市:").concat(t.endNmae, "^出发日期:").concat(a, "^行程类型:").concat(n, "^项目:").concat(o))
              })), t.length > 0 && t.forEach((function(t, e) {
                var a = "20250926110840775" == t.sceneId ? "定位热门" : "交叉路线";
                f("", "", "猜你想去", "^曝光^ab:^路线总数量:".concat(s, "^当前路线来源:大搜^当前路线排序值:").concat(e + r.length, "^路线类型:").concat(a, "^出发城市:").concat(t.startCityName, "^抵达城市:").concat(t.endCityName, "^出发日期:").concat(t.startDate, "^行程类型:^项目:国内"))
              }))
            } catch (t) {}
            l = e.filterSecondArray(r, t), e.setData({
              odrecommendList: l,
              guessLikeLen: s
            });
          case 8:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  filterSecondArray: function(t, e) {
    if (0 == t.length) return e;
    var a = new Set;
    return t.forEach((function(t) {
      var e = "".concat(t.startName, "-").concat(t.endNmae);
      a.add(e)
    })), e.filter((function(t) {
      var e = "".concat(t.startCityName, "-").concat(t.endCityName);
      return !a.has(e)
    }))
  },
  toGuessLikeCity: function(t) {
    var e = t.currentTarget.dataset,
      a = e.item,
      o = e.index,
      i = a.redirectUrl || "";
    if (i) {
      /^https?:\/\//.test(i) && (i = "/page/home/webview/webview?src=".concat(encodeURIComponent(i), "&needwrap=1")), wx.redirectTo({
        url: i
      });
      var n = "20250926110840775" == a.sceneId ? "定位热门" : "交叉路线";
      f("", "", "猜你想去", "^点击^ab:^路线总数量:".concat(this.data.guessLikeLen, "^当前路线来源:大搜^当前路线排序值:").concat(o + this.data.flightSearchHistoryNew.length, "^路线类型:").concat(n, "^出发城市:").concat(a.startCityName, "^抵达城市:").concat(a.endCityName, "^出发日期:").concat(a.startDate, "^行程类型:^项目:国内"))
    }
  },
  toHistoryCity: function(t) {
    var e = t.currentTarget.dataset,
      a = e.item,
      o = e.index,
      i = a.data.flightActive,
      n = "",
      c = "";
    4 == i ? (this.RsearchiFlight(a, 2), n = a.selfData.RbcDate, c = 0 == a.RCityType ? "国内" : "国际") : 0 == i ? (this.searchFlight(a, 2), n = a.selfData.bcDate, c = "国内") : 1 == i && (this.searchiFlight(a, 2), n = a.selfData.IbcDate, c = "国际");
    var r = 4 == a.data.flightActive ? "往返" : "单程";
    f("", "", "猜你想去", "^点击^ab:^路线总数量:".concat(this.data.guessLikeLen, "^当前路线来源:公共^当前路线排序值:").concat(o, "^路线类型:^出发城市:").concat(a.startName, "^抵达城市:").concat(a.endNmae, "^出发日期:").concat(n, "^行程类型:").concat(r, "^项目:").concat(c))
  },
  searchiFlight: function(t, e) {
    var a = this;
    getApp().syncIgnoreDo(this, (function() {
      var o, i = s.globalData.wxrefid || "",
        n = t.data,
        r = n.IgoCity,
        l = n.IbackCity,
        h = n.selectACBArr;
      if (r.CityName == l.CityName && 0 == r.type && r.CountryName && 0 == l.type && l.CountryName && r.CountryName != l.CountryName || r.CityName != l.CityName && r.CityCode != l.CityCode) {
        if (0 == r.hasAirPort && 0 == l.hasAirPort) return a.wisdomtravelcross(1), !1;
        var d = "&hasAirPort=3";
        0 == r.hasAirPort ? d = "&hasAirPort=1" : 0 == l.hasAirPort && (d = "&hasAirPort=2");
        var y = t.selfData.IbcDate,
          g = r.CityCodeReal || r.CityCode || r.PortCode || "",
          m = l.CityCodeReal || l.CityCode || l.PortCode || "",
          p = "".concat(c.flightVm.nameType(r) || "-", ",").concat(c.flightVm.nameType(l) || "-");
        if (encodeURIComponent, !a.searchFlightBlur(t, e)) {
          var u = null !== (o = s.globalData.calendarParam) && void 0 !== o && o.iflightChecked ? 1 : 0,
            C = "/page/iflight/flightList/pages/book1/book1";
          C = "".concat(C, "?tt=0&dc=").concat(g, "&dcn=").concat(r.CityName, "&ac=").concat(m, "&acn=").concat(l.CityName, "&dt=").concat(y, "&at=1900-01-01&an=").concat(h[0], "&cn=").concat(h[1], "&baby=").concat(h[2], "&cabin=").concat(c.flightVm.storage.cabinLetter || "Y|S", "&refId=").concat(i, "&dcpn=").concat(r.PortName || "-", "&dcp=").concat(r.PortCode || "-", "&acpn=").concat(l.PortName || "-", "&acp=").concat(l.PortCode || "-").concat(d, "&fromcitytype=").concat(1 == r.type ? 0 : 1, "&hasfx=&innerRefid=").concat(a.innerRefid, "&dcna=").concat(r.CountryName || "", "&acna=").concat(l.CountryName || "", "&nametype=").concat(p, "&dfp=").concat(u), console.log("url-----\x3e", C), wx.redirectTo({
            url: C
          })
        }
      } else wx.showModal({
        title: "温馨提示",
        content: "出发城市和到达城市不能相同",
        showCancel: !1
      })
    }))
  },
  getIsFightGAT: function(t) {
    var e = t.data;
    return [e.goCity, e.backCity].filter((function(t) {
      return c.flightVm.isGAT(t)
    })).length
  },
  RsearchiFlight: function(t, e) {
    var a = this;
    getApp().syncIgnoreDo(this, i(o().mark((function i() {
      var n, r, l, h, d, y, g, m, p, u, C, f, b, N, T, w, D, x, I, A;
      return o().wrap((function(o) {
        for (;;) switch (o.prev = o.next) {
          case 0:
            if (n = t.data, r = n.RgoCity, l = n.RbackCity, h = n.RCityType, d = n.RselectACBArr, y = s.globalData.wxrefid || "", g = c.flightVm.storage.cabinLetter || "Y|S", encodeURIComponent, !(r.CityName == l.CityName && 0 == r.type && r.CountryName && 0 == l.type && l.CountryName && r.CountryName != l.CountryName || r.CityName != l.CityName && r.CityCode != l.CityCode)) {
              o.next = 28;
              break
            }
            if (0 != h) {
              o.next = 15;
              break
            }
            if (m = "&hasAirPort=".concat(null == r.countAirport ? "-" : r.countAirport, ",").concat(null == l.countAirport ? "-" : l.countAirport, "&nametype=").concat(null == r.nameType ? "-" : r.nameType, ",").concat(null == l.nameType ? "-" : l.nameType), !a.searchFlightBlur(t, e)) {
              o.next = 7;
              break
            }
            return o.abrupt("return");
          case 7:
            if (!([4, 5, 7, 8].indexOf(Number(l.nameType)) >= 0)) {
              o.next = 9;
              break
            }
            return o.abrupt("return", void c.flightVm.toast("往返搜索暂不支持主题/国家/省份类型"));
          case 9:
            p = v(r).city, u = v(l).city, C = v(r).cn, f = v(l).cn, b = "fromCode=".concat(r.CityCode, "&toCode=").concat(l.CityCode, "&fromCity=").concat(p, "&toCity=").concat(u, "&date=").concat(t.selfData.RbcDate, "&backDate=").concat(t.selfData.RbackDate, "&labelid=&RefId=").concat(y).concat(m, "&cabin=").concat(c.flightVm.storage.kindIndex, "&fromcitytype=0&fromcitycode=").concat(r.CityCodeReal || "", "&tocitycode=").concat(l.CityCodeReal || "", "&hasfx=&dcn=").concat(C, "&acn=").concat(f, "&innerRefid=").concat(a.innerRefid || ""), b += "&an=".concat(d[0], "&cn=").concat(d[1], "&baby=").concat(d[2], "&childticket=").concat(d[1] > 0 ? 1 : 0, ",").concat(d[2] > 0 ? 1 : 0), console.log("params----\x3e", b), N = "/page/flight/sky/pages/frbook1/frbook1?".concat(b), wx.redirectTo({
              url: N
            }), o.next = 26;
            break;
          case 15:
            if (0 != r.hasAirPort || 0 != l.hasAirPort) {
              o.next = 17;
              break
            }
            return o.abrupt("return", (a.wisdomtravelcross(), !1));
          case 17:
            if (T = "&hasAirPort=3", 0 == r.hasAirPort ? T = "&hasAirPort=1" : 0 == l.hasAirPort && (T = "&hasAirPort=2"), w = r.CityCodeReal || r.CityCode || r.PortCode || "", D = l.CityCodeReal || l.CityCode || l.PortCode || "", x = "".concat(c.flightVm.nameType(r) || "-", ",").concat(c.flightVm.nameType(l) || "-"), !a.searchFlightBlur(t, e)) {
              o.next = 22;
              break
            }
            return o.abrupt("return");
          case 22:
            if (!([4, 5, 7, 8].indexOf(Number(l.nameType)) >= 0)) {
              o.next = 24;
              break
            }
            return o.abrupt("return", void c.flightVm.toast("往返搜索暂不支持主题/国家/省份类型"));
          case 24:
            I = "/page/iflight/flightList/pages/roundTrip/roundTrip", A = "?tt=1&dc=".concat(w, "&dcn=").concat(r.CityName, "&ac=").concat(D, "&acn=").concat(l.CityName, "&dt=").concat(t.selfData.RbcDate, "&at=").concat(t.selfData.RbackDate, "&an=").concat(d[0], "&cn=").concat(d[1], "&baby=").concat(d[2], "&cabin=").concat(g, "&refId=").concat(y, "&dcpn=").concat(r.PortName || "-", "&dcp=").concat(r.PortCode || "-", "&acpn=").concat(l.PortName || "-", "&acp=").concat(l.PortCode || "-").concat(T, "&fromcitytype=").concat(1 == r.type ? 0 : 1, "&hasfx=&innerRefid=").concat(a.innerRefid, "&dcna=").concat(r.CountryName || "", "&acna=").concat(l.CountryName || "", "&nametype=").concat(x), console.log("url----\x3e", I + A), wx.redirectTo({
              url: I + A
            });
          case 26:
            o.next = 29;
            break;
          case 28:
            wx.showModal({
              title: "温馨提示",
              content: "出发城市和到达城市不能相同",
              showCancel: !1
            });
          case 29:
          case "end":
            return o.stop()
        }
      }), i)
    }))))
  },
  searchFlightBlur: function(t, e) {
    var a = t.data,
      o = a.flightActive,
      i = a.goCity,
      n = a.backCity,
      c = a.IgoCity,
      r = a.IbackCity,
      s = a.RgoCity,
      l = a.RbackCity,
      h = t.selfData,
      d = h.bcDate,
      y = h.IbcDate,
      g = h.RbcDate,
      m = h.RbackDate,
      p = {
        0: i,
        1: c,
        4: s
      } [o] || i,
      u = {
        0: n,
        1: r,
        4: l
      } [o] || n,
      C = [4, 5, 7, 8].indexOf(Number(u.nameType)) >= 0,
      f = {
        0: d,
        1: y,
        4: g
      } [o],
      b = {
        0: d,
        1: y,
        4: m
      } [o];
    return !(!C || !this.searchFlightaggreco(p, u, e, f, b))
  },
  searchCountryBlur: function(t, e) {
    var a = encodeURIComponent;
    if ([5, 8].includes(Number(e.nameType)) && 1 == e.countryValid) {
      var o = {
          countryId: e.CityCodeReal || e.CityCode,
          countryName: e.CountryName,
          depCity: t.CityName,
          depCode: (1 == t.type ? t.CityCode : "") || t.CityCodeReal || t.CityCode || t.PortCode || "",
          depNameType: t.nameType,
          arrCity: e.CityName,
          refid: 2000191605
        },
        i = "".concat("https://wx.17u.cn/flightaggreco/country", "?").concat(Object.keys(o).map((function(t) {
          return "".concat(t, "=").concat(o[t])
        })).join("&"));
      return console.log("国家馆链接", i), wx.redirectTo({
        url: "/page/home/webview/webview?needwrap=1&src=".concat(a(i))
      }), !0
    }
    return !1
  },
  searchFlightaggreco: function(t, e, a, o, i) {
    var n = encodeURIComponent;
    if (this.searchCountryBlur(t, e, a)) return !0;
    var c = [{
        code: 8 == Number(t.nameType) ? t.tagId : t.CityCodeReal || t.CityCode || t.PortCode,
        name: t.CityName,
        nameType: t.nameType
      }],
      r = [{
        code: 8 == Number(e.nameType) ? e.tagId : e.CityCodeReal || e.CityCode || e.PortCode,
        name: e.CityName,
        nameType: e.nameType
      }],
      s = e.applyScene || 3,
      l = e.applyEntrance || 2,
      h = {
        originList: n(JSON.stringify(c)),
        destList: n(JSON.stringify(r)),
        startDate: o,
        endDate: i,
        applyScene: s,
        applyEntrance: l,
        refid: 1 == e.fromSearch ? "2000191605" : "2000191604",
        platcode: 852
      };
    "66fffeeb77d248f6a406879327ef74b3" == e.tagId && (h.refid = "2000183033");
    var d = "https://wx.17u.cn/flightaggreco/index?".concat(Object.keys(h).map((function(t) {
      return "".concat(t, "=").concat(h[t])
    })).join("&"));
    return console.log("种草链接", d), wx.redirectTo({
      url: "/page/home/webview/webview?needwrap=1&src=".concat(n(d))
    }), !0
  },
  searchFlight: function(t, e) {
    var a = this;
    getApp().syncIgnoreDo(this, (function() {
      if (a.getIsFightGAT(t)) a.searchiFlightGAT(t, e);
      else {
        var o = t.data,
          i = o.goCity,
          n = o.backCity,
          r = o.GATselectACBArr;
        if (i.CityName == n.CityName || i.CityCode && i.CityCode == n.CityCode || i.CityCodeReal && i.CityCodeReal == n.CityCodeReal) wx.showModal({
          title: "温馨提示",
          content: "出发城市和到达城市不能相同",
          showCancel: !1
        });
        else {
          encodeURIComponent;
          var l = s.globalData.wxrefid || "";
          a.hasClickflight = !0;
          var h = "&hasAirPort=".concat(null == i.countAirport ? "-" : i.countAirport, ",").concat(null == n.countAirport ? "-" : n.countAirport, "&nametype=").concat(null == i.nameType ? "-" : i.nameType, ",").concat(null == n.nameType ? "-" : n.nameType);
          if (!a.searchFlightBlur(t, e)) {
            var d = v(i).city,
              y = v(n).city,
              g = v(i).cn,
              m = v(n).cn,
              p = 1 == c.flightVm.storage.kindIndex ? "1" : "",
              u = "/page/flight/sky/pages/book1/book1?fromCode=".concat(i.CityCode, "&toCode=").concat(n.CityCode, "&fromCity=").concat(d, "&toCity=").concat(y, "&date=").concat(t.selfData.bcDate, "&backDate=&labelid=&RefId=").concat(l).concat(h, "&cabin=").concat(p, "&fromcitytype=0&fromcitycode=").concat(i.CityCodeReal || "", "&tocitycode=").concat(n.CityCodeReal || "", "&hasfx=&dcn=").concat(g, "&acn=").concat(m, "&innerRefid=").concat(a.innerRefid || "");
            u += "&an=".concat(r[0], "&cn=").concat(r[1], "&baby=").concat(r[2], "&childticket=").concat(r[1] > 0 ? 1 : 0, ",").concat(r[2] > 0 ? 1 : 0), console.log("url-----\x3e", u), wx.redirectTo({
              url: u
            })
          }
        }
      }
    }))
  },
  wisdomtravelcross: function() {
    wx.showModal({
      title: "温馨提示",
      content: "两个城市均没有机场，请尝试查询其他城市",
      showCancel: !1,
      success: function(t) {}
    })
  },
  searchiFlightGAT: function(t, e) {
    var a, o = s.globalData.wxrefid || "",
      i = t.data.goCity,
      n = t.data.backCity;
    if (i.CityName == n.CityName && 0 == i.type && i.CountryName && 0 == n.type && n.CountryName && i.CountryName != n.CountryName || i.CityName != n.CityName && i.CityCode != n.CityCode) {
      if (0 == i.hasAirPort && 0 == n.hasAirPort) return this.wisdomtravelcross(1), !1;
      var r = "&hasAirPort=3";
      0 == i.hasAirPort ? r = "&hasAirPort=1" : 0 == n.hasAirPort && (r = "&hasAirPort=2");
      var l = t.selfData.bcDate,
        h = i.CityCodeReal || i.CityCode || i.PortCode || "",
        d = n.CityCodeReal || n.CityCode || n.PortCode || "",
        y = t.data.GATselectACBArr,
        g = c.flightVm.storage.cabinLetter || "Y|S",
        m = "".concat(c.flightVm.nameType(i) || "-", ",").concat(c.flightVm.nameType(n) || "-");
      if (encodeURIComponent, !this.searchFlightBlur(t, e)) {
        var p = null !== (a = s.globalData.calendarParam) && void 0 !== a && a.iflightChecked ? 1 : 0,
          u = "/page/iflight/flightList/pages/book1/book1";
        u = "".concat(u, "?tt=0&dc=").concat(h, "&dcn=").concat(i.CityName, "&ac=").concat(d, "&acn=").concat(n.CityName, "&dt=").concat(l, "&at=1900-01-01&an=").concat(y[0], "&cn=").concat(y[1], "&baby=").concat(y[2], "&cabin=").concat(g, "&refId=").concat(o, "&dcpn=").concat(i.PortName || "-", "&dcp=").concat(i.PortCode || "-", "&acpn=").concat(n.PortName || "-", "&acp=").concat(n.PortCode || "-").concat(r, "&fromcitytype=").concat(1 == i.type ? 0 : 1, "&hasfx=&innerRefid=").concat(this.innerRefid, "&nametype=").concat(m, "&dfp=").concat(p), console.log("url---", u), wx.redirectTo({
          url: u
        })
      }
    } else wx.showModal({
      title: "温馨提示",
      content: "出发城市和到达城市不能相同",
      showCancel: !1
    })
  }
}, r.default.methods));