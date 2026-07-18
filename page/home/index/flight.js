var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../@babel/runtime/helpers/Arrayincludes");
var a = require("../../../@babel/runtime/helpers/slicedToArray"),
  e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  c = require("../../../@babel/runtime/helpers/defineProperty"),
  o = require("../../../@babel/runtime/helpers/toConsumableArray"),
  n = require("../../../@babel/runtime/helpers/objectSpread2"),
  r = require("./store/index.js"),
  s = require("./util/index"),
  h = require("../../../util/reportAd.js"),
  l = require("../../iflight/common/js/preload"),
  d = require("../../flight/fcommon/scripts/preload"),
  y = t(require("./modules/flight.js")),
  g = getApp(),
  C = "../../../",
  f = require(C + "util/common.js"),
  m = require(C + "util/calendar.js"),
  u = require(C + "util/util.js"),
  b = "/page/home/index/index",
  D = require(C + "util/userInfo.js"),
  p = require(C + "util/storage.js"),
  v = "",
  A = "微信同程入口-首页-小程序",
  T = f.eventTrack(b, 2e3, A, "机票"),
  I = require("../../flightcommon/homeEvent/flightEV.js").wkev("首页", 0),
  k = r.flightVm.storage,
  R = function(t) {
    return {
      city: (t.countAirport > 1 ? t.PortName : t.CityName) || t.CityName || "",
      cn: t.CityName || ""
    }
  },
  S = {
    0: "城市",
    1: "城市",
    2: "机场",
    3: "机场",
    4: "国内省份",
    5: "国家",
    6: "航线",
    7: "国际省份",
    8: "主题"
  };
var w, x = 0;
module.exports = n(n({
  data: n({
    moreFlightCity: !0,
    goCitys: k.goCitys || "",
    backCitys: k.backCitys || "",
    IgoCitys: k.IgoCitys || "",
    IbackCitys: k.IbackCitys || "",
    goCity: k.goCity || {
      CityName: "",
      ShowName: "",
      CityCode: "",
      CityCodeReal: "",
      countAirport: 0,
      nameType: 0,
      hasAirPort: 0,
      type: 1
    },
    backCity: k.backCity || {
      CityName: "",
      ShowName: "",
      CityCode: "",
      CityCodeReal: "",
      nameType: 0,
      countAirport: 0,
      hasAirPort: 0,
      type: 1,
      cityNameSource: ""
    },
    sDTime: "",
    sDTimeFull: "",
    nDay: "",
    IgoCity: k.IgoCity,
    IbackCity: k.IbackCity,
    IsDTime: "",
    IsDTimeFull: "",
    InDay: "",
    RgoCity: k.RgoCity,
    RbackCity: k.RbackCity,
    RCityType: k.RCityType || 0,
    RsDTime: "",
    RsDTimeFull: "",
    RnDay: "",
    RbackTime: "",
    RbackTimeFull: "",
    RbackDay: "",
    Rchildren: 0,
    Rbaby: 0,
    RshowNotice: 0,
    kindArray: ["经济舱", "公务/头等舱"],
    kindIndex: k.kindIndex || 0,
    children: 0,
    baby: 0,
    showNotice: 0,
    cabinArr: ["Y|S", "C|F"],
    cabinName: "经济/超级经济舱",
    RselectACBArr: [1, 0, 0],
    GATselectACBArr: [1, 0, 0],
    selectACBArr: [1, 0, 0],
    flightPassengerObj: {
      show: !1,
      list: [1, 0, 0],
      isIFlight: !1
    },
    flightIsoutland: !1,
    flightIszero: !1,
    flightIsHideDateTips: !1,
    flightDateTips: "",
    flightNumTips: k.flightNumTips || 0,
    iFlightNumTips: k.iFlightNumTips || 0,
    sFlightStartCity: k.newSFlightStartCity,
    sFlightEndCity: k.newSFlightEndCity,
    flightWrapPrice: !1,
    btnDownTips: [],
    flightLowprice: null,
    gjpCurrent: 0,
    couponremind: null,
    flightHotel: null,
    flashSell: null,
    flightStudent: null,
    showRecommonReturn: null,
    recommendReturn: {},
    flightBtnLabel: {},
    iflightBtnLabel: {},
    sflightBtnLabel: {},
    flightSearchHistoryNew: k.flightSearchHistoryNew,
    fTabs: [],
    fTabsActive: 0,
    flightTabIndex: 0,
    carTabIndex: -1,
    flightTripIndex: -1,
    cashIndex: -1,
    discountIndex: -1,
    rentalCarIndex: -1,
    rentalCarNewIndex: -1,
    taxiIndex: 7,
    flightABTab: {},
    flightTabList: [{
      title: "国内",
      mark: "5",
      idx: "1"
    }, {
      title: "国际",
      mark: "6",
      idx: "5"
    }, {
      title: "特价",
      mark: "23",
      idx: "23"
    }, {
      title: "多程",
      mark: "",
      idx: "27"
    }, {
      title: "往返",
      mark: "30",
      idx: "30"
    }],
    toView: "",
    flightShowTaxiCard: !1,
    giftIndex: -1,
    fassionIndex: -1,
    swiperCardIndex: -1,
    fTabTransfer: {
      title: "tabName",
      markKey: "mark",
      index: "idx"
    },
    distributionParams: {},
    showFlightAd: !0,
    showTopUnpaid: !1,
    fPrivateDomainAbTest: "A"
  }, y.default.data),
  selfData: {
    bcDate: "",
    IbcDate: "",
    RbcDate: "",
    RbackDate: "",
    sFlightDateInfo: {}
  }
}, y.default.methods), {}, {
  onLoad: function(t) {
    var a = this;
    r.mFlightVm.getParent = function() {
      return a
    }, k = r.flightVm.storage;
    var e = r.flightVm.isGAT(this.data.IgoCity),
      i = r.flightVm.isGAT(this.data.IbackCity);
    (e && i || e && 0 != this.data.IbackCity.type || i && 0 != this.data.IgoCity.type) && (k.IgoCity = "", k.IbackCity = "");
    var c = {
      refid: t.refid || "",
      thirdMemberId: t.thirdMemberId || ""
    };
    this.setData({
      distributionParams: c
    })
  },
  getIsFightGAT: function() {
    var t = this.data,
      a = t.moreFlightCity,
      e = t.goCitys,
      i = t.backCitys,
      c = [t.goCity, t.backCity];
    return a && (e.length > 1 || i.length > 1) && (c = [].concat(e, i)), c.filter((function(t) {
      return r.flightVm.isGAT(t)
    })).length
  },
  initHome: function() {
    var t = this;
    this.setState({
      goCitys: k.goCitys || "",
      backCitys: k.backCitys || "",
      IgoCitys: k.IgoCitys || "",
      IbackCitys: k.IbackCitys || "",
      IgoCity: k.IgoCity,
      IbackCity: k.IbackCity,
      RgoCity: k.RgoCity,
      RbackCity: k.RbackCity,
      RCityType: k.RCityType || 0,
      sFlightStartCity: k.newSFlightStartCity,
      sFlightEndCity: k.newSFlightEndCity,
      kindIndex: k.kindIndex || 0,
      cabinName: k.cabinName || "经济/超级经济舱",
      cabinLetter: k.cabinLetter || "Y|S"
    });
    var a = new Date;
    a.setDate(a.getDate() + 1);
    var e = k.goCity || {},
      i = k.backCity || {},
      c = u.format(new Date, "yyyy-MM-dd"),
      o = wx.tcDate().format("ddd"),
      n = c;
    if (k.bcDate) {
      var s = u.parseDate(k.bcDate).getTime();
      a.getTime() < s && (n = u.format(new Date(s), "yyyy-MM-dd"))
    }
    var h = wx.tcDate(n).format("ddd");
    if (this.isMainSearchSkippedToday()) {
      var l = this.getCachedMainSearchOdOptions();
      this.nextHome(l || {});
      var d = l && (l.goCity || l.IgoCity) || e,
        y = l && (l.backCity || l.IbackCity) || i,
        g = l && (l.sDTimeFull || l.IsDTimeFull) || n;
      I("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:".concat(d.CityCode || "SHA", "-").concat(y.CityCode || "PEK", "^查询日期:").concat(g).concat(wx.tcDate(g).format("ddd"), "^当前日期:").concat(c).concat(o, "^类型:7^分流:"))
    } else r.flightVm.urlParamsHasCity ? (this.flightReturnRecommend(), this.nextHome(), I("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:".concat(e.CityCode || "SHA", "-").concat(i.CityCode || "PEK", "^查询日期:").concat(n).concat(h, "^当前日期:").concat(c).concat(o, "^类型:8^分流:A"))) : this.flightReturnRecommend({
      fillOd: !0,
      onComplete: function(a) {
        a ? t.ensureDomesticOdDefault() : k.goCity ? (t.nextHome(), I("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:".concat(e.CityCode || "SHA", "-").concat(i.CityCode || "PEK", "^查询日期:").concat(n).concat(h, "^当前日期:").concat(c).concat(o, "^类型:8^分流:A"))) : t.defaultOD()
      }
    });
    1 == this.data.active && this.getStartCityTime()
  },
  defaultOD: function() {
    var t = this;
    r.commonVm.ajax4({
      data: {
        method: "flight_defaultcity"
      },
      timeout: 3e3,
      success: function(a) {
        var e = a.data,
          i = wx.tcUtil.get(e, "Data.flight_defaultcity", {}),
          c = wx.tcUtil.get(i, "startCity", {}),
          o = wx.tcUtil.get(i, "destinationCity", {}),
          n = c.airports || [],
          s = o.airports || [],
          h = {},
          l = {};
        n.forEach((function(t) {
          t.masterPort && (h = t)
        })), s.forEach((function(t) {
          t.masterPort && (l = t)
        }));
        var d = u.format(new Date, "yyyy-MM-dd"),
          y = wx.tcDate(t.data.sDTimeFull).format("ddd"),
          g = wx.tcDate().format("ddd");
        c.name ? (t.nextHome({
          goCity: {
            CityName: c.name || "",
            ShowName: c.name || "",
            CityCodeReal: c.code || "",
            CityCode: h.code || c.code || "",
            nameType: 0,
            countAirport: n.length,
            hasAirPort: n.length > 0 ? 1 : 0,
            type: 1
          },
          backCity: {
            CityName: o.name || "",
            ShowName: o.name || "",
            CityCodeReal: o.code || "",
            CityCode: l.code || o.code || "",
            nameType: 0,
            countAirport: s.length,
            hasAirPort: s.length > 0 ? 1 : 0,
            type: 1
          }
        }), I("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:".concat(c.code || "SHA", "-").concat(o.code || "PEK", "^查询日期:").concat(t.data.sDTimeFull).concat(y, "^当前日期:").concat(d).concat(g, "^类型:").concat(i.dataSource || "2", "^分流:A"))) : (t.nextHome(r.flightVm.defaultDomesticOD), I("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:SHA-PEK^查询日期:".concat(t.data.sDTimeFull).concat(y, "^当前日期:").concat(d).concat(g, "^类型:8^分流:Z")))
      },
      fail: function() {
        t.nextHome(r.flightVm.defaultDomesticOD);
        var a = u.format(new Date, "yyyy-MM-dd"),
          e = wx.tcDate(t.data.sDTimeFull).format("ddd"),
          i = wx.tcDate().format("ddd");
        I("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:SHA-PEK^查询日期:".concat(t.data.sDTimeFull).concat(e, "^当前日期:").concat(a).concat(i, "^类型:8^分流:Z"))
      }
    })
  },
  nextHome: function() {
    var t = this,
      a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      e = {
        goCity: a.goCity || k.goCity,
        backCity: a.backCity || k.backCity
      };
    a.IgoCity && (e.IgoCity = a.IgoCity), a.IbackCity && (e.IbackCity = a.IbackCity), null != a.flightActive && (e.flightActive = a.flightActive), a.sDTimeFull && (e.sDTime = a.sDTime, e.sDTimeFull = a.sDTimeFull, e.nDay = a.nDay), a.IsDTimeFull && (e.IsDTime = a.IsDTime, e.IsDTimeFull = a.IsDTimeFull, e.InDay = a.InDay), this.setState(e), this.flightLoadOptions(a), g.globalData.flight.getHomeData = function() {
      return t.data
    }, this.FlightHot(), this.getRecommendReturn(this.data.flightActive), this.vipTips(), this.getFlightBtnLabel(), this.initHomePoint(), this.getFlightRed(), this.getTabInfoData(), this.tabShowEvent()
  },
  homeLoad: function(t) {
    v = "", r.flightVm.urlParamsHasCity = 0, this.defaultData(t), this.defaultIData(t), this.defaultRData(t), this.flightLoadOptions(t)
  },
  flightLoadOptions: function(t) {
    var a = t;
    if ("adprojectlist" != a.from) {
      var e = {};
      if (a && "home_iflight_h5_city_data" == a.from && a.data) {
        var i = a.data;
        return 0 == this.data.flightActive && this.getIsFightGAT() ? this.listSetHomeDate({
          type: 1,
          flightABCArr: i.flightABCArr || []
        }) : this.listSetHomeDate({
          type: 2,
          flightABCArr: i.flightABCArr || []
        }), void this.listSetHomeDate({
          type: 2,
          fromDate: i.fromDate || ""
        })
      }
      if (1 == a.tab && (a.fromcity && a.fromctc && (r.flightVm.urlParamsHasCity = 1, e.goCity = {
          CityName: a.fromcity,
          ShowName: a.fromcity,
          CityCode: a.fromctc,
          type: 1
        }), a.tocity && a.toctc ? (r.flightVm.urlParamsHasCity = 1, e.backCity = {
          CityName: a.tocity,
          ShowName: a.tocity,
          CityCode: a.toctc,
          type: 1
        }) : a.totag && 3 == a.totype && (e.backCity = {
          CityCode: encodeURIComponent(a.totag),
          CityCodeReal: "",
          CityName: a.totag,
          ShowName: a.totag,
          isRecResult: "1",
          nameType: "8",
          tagIcon: "",
          type: 1,
          PortName: "",
          CountryName: "",
          hasAirPort: "1",
          CityId: ""
        }), a.bcDate && (this.selfData.bcDate = a.bcDate, e.sDTime = u.format(new Date(a.bcDate), "MM月dd日"), e.sDTimeFull = u.format(new Date(a.bcDate), "yyyy-MM-dd"), e.nDay = u.nearDay(a.bcDate))), 5 == a.tab) {
        var c = a.fromcity && a.fromctc && 1 == a.fromtype,
          o = a.fromcity && a.fromctc && 0 == a.fromtype,
          n = a.tocity && a.toctc && 1 == a.totype,
          s = a.tocity && a.toctc && 0 == a.totype,
          h = a.totag && 3 == a.totype;
        (o || c && s) && (e.IgoCity = {
          CityName: a.fromcity,
          ShowName: a.fromcity,
          CityCode: a.fromctc,
          type: a.fromtype
        }), (s || n && o) && (e.IbackCity = {
          CityName: a.tocity,
          ShowName: a.tocity,
          CityCode: a.toctc,
          type: a.totype
        }), h && (e.IbackCity = {
          CityCode: encodeURIComponent(a.totag),
          CityCodeReal: "",
          CityName: a.totag,
          ShowName: a.totag,
          isRecResult: "1",
          nameType: "8",
          tagIcon: "",
          type: 1,
          PortName: "",
          CountryName: "",
          hasAirPort: "1",
          CityId: ""
        }), a.bcDate && (this.selfData.IbcDate = a.bcDate, e.IsDTime = u.format(new Date(a.bcDate), "MM月dd日"), e.IsDTimeFull = u.format(new Date(a.bcDate), "yyyy-MM-dd"), e.InDay = u.nearDay(a.bcDate))
      }
      if (30 == a.tab) {
        var l = a.fromcity && a.fromctc && a.hasOwnProperty("fromtype"),
          d = a.tocity && a.toctc && a.hasOwnProperty("totype"),
          y = this.data.RgoCity.type,
          g = this.data.RbackCity.type;
        l && (e.RgoCity = {
          CityName: a.fromcity,
          ShowName: a.fromcity,
          CityCode: a.fromctc,
          type: a.fromtype
        }, y = a.fromtype), d && (e.RbackCity = {
          CityName: a.tocity,
          ShowName: a.tocity,
          CityCode: a.toctc,
          type: a.totype
        }, g = a.totype), e.RCityType = 0 == y || 0 == g ? 1 : 0, a.bcDate && (this.selfData.RbcDate = a.bcDate, e.RsDTime = u.format(new Date(a.bcDate), "MM月dd日"), e.RsDTimeFull = u.format(new Date(a.bcDate), "yyyy-MM-dd"), e.RnDay = u.nearDay(a.bcDate)), a.backDate && (this.selfData.RbackDate = a.backDate, e.RbackTime = u.format(new Date(a.backDate), "MM月dd日"), e.RbackTimeFull = u.format(new Date(a.backDate), "yyyy-MM-dd"), e.RbackDay = u.nearDay(a.backDate))
      }
      Object.keys(e).length && this.setState(e)
    }
  },
  flightTabEvent: function() {
    var t = this;
    (0, s.getUnionid)((function() {
      t.flightChangeCodes(), t.fetchLowPrice(), t.getFlightUnpaidOrder(), t.getChallengeTask(), t.getFlightMileage()
    })), setTimeout((function() {
      1 == t.data.flightActive && t.previousSearch(), 0 == t.data.flightActive && t.previousflightSearch()
    }), 1e3), f.ev(b, "2000", "返程日期关闭按钮", "^操作：曝光^实验版本:A", A, "机票"), r.commonVm.execSubFn("flightSearchHistoryInit")
  },
  getChallengeTask: function() {
    0 == this.data.flightActive && r.commonVm.execSubFn("getChallengeActivity")
  },
  flightChangeCodes: function() {
    var t = this,
      a = this,
      e = k.goCity || {},
      i = k.backCity || {},
      c = k.IgoCity || {},
      o = k.IbackCity || {},
      n = k.RgoCity || {},
      s = k.RbackCity || {},
      h = {
        0: 1,
        1: 1,
        2: 0,
        3: 0,
        4: 2,
        5: 2,
        6: 2,
        7: 2,
        8: 2
      },
      l = [{
        index: 1,
        dataType: h[e.nameType],
        code: e.CityCodeReal,
        name: e.ShowName
      }, {
        index: 2,
        dataType: h[i.nameType],
        code: i.CityCodeReal,
        name: i.ShowName
      }, {
        index: 3,
        dataType: h[c.nameType],
        code: c.CityCodeReal,
        name: c.ShowName
      }, {
        index: 4,
        dataType: h[o.nameType],
        code: o.CityCodeReal,
        name: o.ShowName
      }, {
        index: 5,
        dataType: h[n.nameType],
        code: n.CityCodeReal,
        name: n.ShowName
      }, {
        index: 6,
        dataType: h[s.nameType],
        code: s.CityCodeReal,
        name: s.ShowName
      }];
    try {
      for (var d = r.mFlightVm.storage.trackList || [], y = 0; y < d.length; y++) {
        var g = d[y];
        l.push({
          index: y + 7,
          dataType: h[g.start.nameType],
          code: g.start.CityCodeReal,
          name: g.start.ShowName
        }), g.end.CityCodeReal && l.push({
          index: y + 7,
          dataType: h[g.end.nameType],
          code: g.end.CityCodeReal,
          name: g.end.ShowName
        })
      }
    } catch (a) {}
    0 == (l = l.filter((function(t) {
      return t && (0 === t.dataType || 1 === t.dataType)
    }))).length || r.flightVm.urlParamsHasCity ? this.initHome() : r.commonVm.requestData({
      canDowngrade: !0,
      pagePath: "page/home/index/index",
      url: "https://wx.17u.cn/homemarketapi/flightsearch/flightchangecodes",
      method: "POST",
      data: l,
      timeout: 8e3,
      success: function(a) {
        if (0 == a.data.RspCode) {
          var e = a.data.Data || [];
          if ((e = e.filter((function(t) {
              return t && t.newCode
            }))).length > 0) try {
            k.goCity = "", k.backCity = "", k.IgoCity = "", k.IbackCity = "", k.RgoCity = "", k.RbackCity = "", k.RCityType = 0, r.flightVm.methods.setStorage({
              historyCitys: []
            }), r._wx.removeStorageSync("xcx_home_mflight_20200210"), T("三字码变动", "tab:".concat(t.data.flightActive))
          } catch (a) {}
        }
      },
      complete: function() {
        a.initHome()
      }
    })
  },
  fetchLowPrice: function() {
    r.commonVm.execSubFn("getLowerPrice")
  },
  getFlightBtnLabel: function() {
    var t = this.data,
      a = t.flightActive,
      e = t.goCity,
      i = t.backCity;
    if (1 == a || 0 == a || 2 == a) {
      var c = {};
      0 == a && (c = {
        orgCityCode: e.CityCodeReal || e.CityCode || e.PortCode || "",
        destCityCode: i.CityCodeReal || i.CityCode || i.PortCode || "",
        departureDate: this.selfData.bcDate
      }), this.getSearchBtnTag("", c)
    }
  },
  onShow: function() {
    setTimeout(this.setFlightDateTips, 300), 0 != x++ && 1 == this.data.active && 2 != this.data.flightActive && (this.fetchLowPrice(), this.getFlightUnpaidOrder(), this.getFlightMileage(), this.getChallengeTask())
  },
  toSetFlightHomeData: function(t) {
    if (1 == this.data.active && r.flightVm.flightHomeData) {
      var a = {},
        e = r.flightVm.flightHomeData || {},
        i = e.flightActive,
        c = e.goCity,
        o = e.backCity,
        n = e.bcDate,
        s = e.IgoCity,
        h = e.IbackCity,
        l = e.IbcDate;
      r.flightVm.flightHomeData = null, 0 !== i && 1 !== i || (a.flightActive = i, wx.setStorage({
        key: "home-flightActive",
        data: i
      })), c && o && (a.goCity = c, a.backCity = o, a.goCitys = "", a.backCitys = ""), n && (this.selfData.bcDate = n, k.bcDate = n, a.sDTime = u.format(n, "MM月dd日"), a.sDTimeFull = u.format(n, "yyyy-MM-dd"), a.nDay = u.nearDay(n)), s && h && (a.IgoCity = s, a.IbackCity = h, a.IgoCitys = "", a.IbackCitys = ""), l && (this.selfData.IbcDate = l, k.IbcDate = l, a.IsDTime = u.format(l, "MM月dd日"), a.IsDTimeFull = u.format(l, "yyyy-MM-dd"), a.InDay = u.nearDay(l)), Object.keys(a).length && (this.setState(a), r.flightVm.setStorage(a), this.FlightHot(), this.getFlightRed(), this.getRecommendReturn(this.data.flightActive), this.getFlightBtnLabel(), this.tabShowEvent())
    }
  },
  defaultData: function(t) {
    var a = {},
      e = k.bcDate;
    1 == t.tab && (e = t.fromdate || e);
    var i = new Date;
    if (i.setDate(i.getDate() + 1), 1 == t.tab && (t.fromdate || t.backdate) && i.setDate(i.getDate() - 1), this.selfData.bcDate = u.format(i, "yyyy-MM-dd"), a.sDTime = u.format(i, "MM月dd日"), a.sDTimeFull = u.format(i, "yyyy-MM-dd"), a.nDay = u.nearDay(this.selfData.bcDate), e) {
      var c = u.parseDate(e).getTime();
      i.getTime() < c && (this.selfData.bcDate = e, a.sDTime = u.format(new Date(c), "MM月dd日"), a.sDTimeFull = u.format(new Date(c), "yyyy-MM-dd"), a.nDay = u.nearDay(e))
    }
    this.setState(a)
  },
  defaultIData: function(t) {
    var a = {},
      e = k.IbcDate || "";
    5 == t.tab && (e = t.fromdate || e);
    var i = new Date;
    if (i.setDate(i.getDate() + 1), 5 == t.tab && (t.fromdate || t.backdate) && i.setDate(i.getDate() - 1), this.selfData.IbcDate = u.format(i, "yyyy-MM-dd"), a.IsDTime = u.format(i, "MM月dd日"), a.IsDTimeFull = u.format(i, "yyyy-MM-dd"), a.InDay = u.nearDay(this.selfData.IbcDate), e) {
      var c = u.parseDate(e).getTime();
      i.getTime() < c && (this.selfData.IbcDate = e, a.IsDTime = u.format(new Date(c), "MM月dd日"), a.IsDTimeFull = u.format(new Date(c), "yyyy-MM-dd"), a.InDay = u.nearDay(e))
    }
    this.setState(a)
  },
  defaultRData: function(t) {
    var a = {},
      e = k.RbcDate || "",
      i = k.RbackDate || "";
    30 == t.tab && (e = t.fromdate || e, i = t.backdate || i);
    var c = new Date;
    if (c.setDate(c.getDate() + 1), 30 == t.tab && (t.fromdate || t.backdate) && c.setDate(c.getDate() - 1), this.selfData.RbcDate = u.format(c, "yyyy-MM-dd"), a.RsDTime = u.format(c, "MM月dd日"), a.RsDTimeFull = u.format(c, "yyyy-MM-dd"), a.RnDay = u.nearDay(this.selfData.RbcDate), e) {
      var o = u.parseDate(e).getTime();
      c.getTime() < o && (this.selfData.RbcDate = e, a.RsDTime = u.format(new Date(o), "MM月dd日"), a.RsDTimeFull = u.format(new Date(o), "yyyy-MM-dd"), a.RnDay = u.nearDay(e))
    }
    var n = u.parseDate(this.selfData.RbcDate).getTime(),
      r = 0;
    i && (r = u.parseDate(i).getTime()), n > r && ((i = new Date(n)).setDate(i.getDate() + 4), i = u.format(i, "yyyy-MM-dd"), r = u.parseDate(i).getTime()), this.selfData.RbackDate = i, a.RbackTime = u.format(new Date(r), "MM月dd日"), a.RbackTimeFull = u.format(new Date(r), "yyyy-MM-dd"), a.RbackDay = u.nearDay(i), this.setState(a)
  },
  checkDTime: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      t.hideFlightDateTips(), t.chooseCalendar(t.selfData.bcDate, t.data.goCity, t.data.backCity, !1), T("国内日期选择", "类型:单程")
    }))
  },
  checkBackDTime: function() {
    var t = this;
    this.isSearchFlightMoreCity() ? r.flightVm.toast("多城市查询仅支持单程机票查询") : getApp().syncIgnoreDo(this, (function() {
      t.chooseReturnCalendar(1), T("国内日期选择", "类型:返程")
    }))
  },
  checkDTimeI: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      t.chooseCalendar(t.selfData.IbcDate, t.data.IgoCity, t.data.IbackCity, !1), T("国际日期选择", "类型:单程")
    }))
  },
  checkBackDTimeI: function() {
    var t = this;
    this.isSearchFlightMoreCity() ? r.flightVm.toast("多城市查询仅支持单程机票查询") : getApp().syncIgnoreDo(this, (function() {
      t.chooseReturnCalendar(1), T("国际日期选择", "类型:返程")
    }))
  },
  RcheckDTime: function() {
    this.chooseReturnCalendar(0), T("往返_日期选择", "类型:去程")
  },
  RcheckBackDTime: function() {
    this.chooseReturnCalendar(1), T("往返_日期选择", "类型:返程")
  },
  jumpState: !1,
  chooseReturnCalendar: function(t) {
    var a = this,
      e = this.data,
      i = e.flightActive,
      c = e.IgoCity,
      n = e.IbackCity,
      s = e.RgoCity,
      h = e.RbackCity;
    if (!this.jumpState) {
      this.jumpState = !0;
      try {
        var l = new Date(Date.now() + (r._wx.getStorageSync("serverTimeDiff") || 0)),
          d = u.format(l, "yyyy-MM-dd"),
          y = v || d,
          g = new Date(u.parseDate(y));
        g.setMonth(l.getMonth() + 12), g.setDate(l.getDate() - 1);
        var C = u.format(g, "yyyy-MM-dd"),
          f = 0 == this.data.flightActive ? this.data.goCity.CityCode : 1 == this.data.flightActive ? this.data.IgoCity.CityCode : this.data.RgoCity.CityCode,
          m = 0 == this.data.flightActive ? this.data.backCity.CityCode : 1 == this.data.flightActive ? this.data.IbackCity.CityCode : this.data.RbackCity.CityCode,
          b = 0 == this.data.flightActive ? this.selfData.bcDate : 1 == this.data.flightActive ? this.selfData.IbcDate : this.selfData.RbcDate,
          D = 0 == this.data.flightActive || 1 == this.data.flightActive ? "" : this.selfData.RbackDate,
          p = r.flightVm.methods,
          A = r.flightVm.storage,
          T = r.flightVm.calendarInfo = {};
        T.flightActive = 4 == this.data.flightActive ? this.data.RCityType : this.data.flightActive, 0 == this.data.flightActive && this.getIsFightGAT() && (T.flightActive = 1);
        var I = {};
        if (1 == T.flightActive) {
          var R = o(this.data.selectACBArr),
            S = k.cabinLetter || "Y|S";
          0 == this.data.flightActive && this.getIsFightGAT() ? R = o(this.data.GATselectACBArr) : 4 == this.data.flightActive && (R = o(this.data.RselectACBArr)), I = {
            cabinLetter: S,
            selectACBArr: R
          }
        }
        T.iflightSelectInfo = I, T.gostartDate = y, T.golastDate = C, T.startport = f, T.endport = m || "", T.departure = b, T.arrival = D, T.calendarType = t, T.halfScreen = "skyline" == this.renderer;
        var w = "",
          x = this.isSearchFlightMoreCity(),
          F = [];
        1 != i || x || (F = [n, c]), 4 != i || x || (F = [h, s]), F.forEach((function(t) {
          !w && r.flightVm.isIFlightNotGAT(t) && (w = t.CountryName || "")
        })), T.countryName = w, p.setCalendar = function() {
          var t = {};
          4 != a.data.flightActive && a.setFlight({
            currentTarget: {
              dataset: {
                index: 30
              }
            }
          }), a.selfData.RbcDate = T.departure, A.RbcDate = T.departure, t.RsDTime = u.format(u.parseDate(T.departure), "MM月dd日"), t.RsDTimeFull = u.format(u.parseDate(T.departure), "yyyy-MM-dd"), t.RnDay = u.nearDay(T.departure), a.selfData.RbackDate = T.arrival, A.RbackDate = T.arrival, t.RbackTime = u.format(u.parseDate(T.arrival), "MM月dd日"), t.RbackTimeFull = u.format(u.parseDate(T.arrival), "yyyy-MM-dd"), t.RbackDay = u.nearDay(T.arrival), p.setStorage(), a.setState(t), a.getEndCityTime(), (1 == a.data.flightActive || 4 == a.data.flightActive && 0 != a.data.RCityType) && a.previousSearch(), a.getRecommendReturn(a.data.flightActive)
        };
        var N = {
          url: "/page/common/flightcalendar/calendar"
        };
        "skyline" == this.renderer && (N.routeType = "wx://modal"), wx.navigateTo(N), setTimeout((function() {
          a.jumpState = !1
        }), 400)
      } catch (t) {
        this.jumpState = !1
      }
    }
  },
  chooseCalendar: function(t, a, e) {
    var i, c = this.data,
      n = c.flightActive,
      s = c.IgoCity,
      h = c.IbackCity,
      l = new Date(Date.now() + (r._wx.getStorageSync("serverTimeDiff") || 0)),
      d = u.format(l, "yyyy-MM-dd");
    d = v || d;
    var y = 0 == this.data.flightActive ? this.selfData.bcDate : this.selfData.IbcDate;
    l.setMonth(l.getMonth() + 12), l.setDate(l.getDate());
    var C = u.format(l, "yyyy-MM-dd"),
      f = "";
    0 == this.data.flightActive && Math.abs(r._wx.getStorageSync("serverTimeDiff") || 0) / 1e3 / 60 > 30 && (f = "出发时间为中国当地时间"), 1 == this.data.flightActive && (f = "查询日期为出发地日期，机票价格变动频繁，以实际成交价为准");
    var b = "";
    1 != n || this.isSearchFlightMoreCity() || (r.flightVm.isIFlightNotGAT(h) ? b = h.CountryName || "" : r.flightVm.isIFlightNotGAT(s) && (b = s.CountryName || ""));
    var D = this,
      p = {};
    if (0 != this.data.flightActive || this.getIsFightGAT()) {
      var A = k.cabinLetter || "Y|S",
        T = this.data.selectACBArr;
      if (0 == this.data.flightActive && this.getIsFightGAT()) {
        A = k.cabinLetter || "Y|S";
        var R = this.data.GATselectACBArr;
        T = o(R)
      }
      p = {
        cabinLetter: A,
        selectACBArr: T
      }
    }
    m.show({
      hidePrice: this.isSearchFlightMoreCity(),
      countryName: b,
      startDate: d,
      currentDate: [y, ""],
      rangeText: [],
      rangeTipsOne: "",
      rangeSame: !1,
      range: !1,
      endDate: C,
      nowSelect: t,
      basePageUrl: "../../../",
      soursePath: 0 != this.data.flightActive || this.getIsFightGAT() ? "iflight" : "flight",
      tipsMessage: f,
      startport: a.CityCode,
      endport: e.CityCode,
      iflightSelectInfo: p,
      halfScreen: "skyline" == this.renderer,
      skylineMode: "skyline" == this.renderer,
      flightActive: this.data.flightActive,
      iflightChecked: null === (i = g.globalData.calendarParam) || void 0 === i ? void 0 : i.iflightChecked,
      isSearchFlightMoreCity: this.isSearchFlightMoreCity(),
      jumpPage: "home",
      callback: function(t) {
        if (t.date) {
          var a = t.date;
          0 == D.data.flightActive ? I("国内搜索", "0_4", "出发日期选择", "0_4_4", "默认日期:".concat(D.selfData.bcDate, "(/)^新日期:").concat(a, "(￥").concat(t.price, ")")) : I("国际搜索", "0_5", "出发日期选择", "0_5_4", "默认日期:".concat(D.selfData.IbcDate, "(/)^新日期:").concat(a, "(￥").concat(t.price, ")"));
          try {
            0 == D.data.flightActive ? (D.selfData.bcDate = a, D.setState({
              sDTime: u.format(u.parseDate(a), "MM月dd日"),
              sDTimeFull: u.format(u.parseDate(a), "yyyy-MM-dd"),
              nDay: u.nearDay(a)
            }), k.bcDate = a, r.flightVm.methods.setStorage()) : (D.selfData.IbcDate = a, D.setState({
              IsDTime: u.format(u.parseDate(a), "MM月dd日"),
              IsDTimeFull: u.format(u.parseDate(a), "yyyy-MM-dd"),
              InDay: u.nearDay(a)
            }), k.IbcDate = a, r.flightVm.methods.setStorage()), D.getEndCityTime()
          } catch (t) {}(1 == D.data.flightActive || 4 == D.data.flightActive && 0 != D.data.RCityType) && D.previousSearch(), 0 == D.data.flightActive && (D.previousflightSearch(), D.getFlightBtnLabel()), D.getRecommendReturn(D.data.flightActive)
        }
      }
    })
  },
  tabShowEvent: function() {
    var t, a, e, i = this,
      c = this.data,
      o = c.flightActive,
      n = c.RCityType,
      s = c.sFlightStartCity,
      h = c.sFlightEndCity,
      l = {
        0: "国内",
        1: "国际",
        2: "特价",
        3: "多程",
        4: "往返"
      } [o];
    if (l) {
      var d = null !== (t = null === (a = (e = {
        0: function() {
          return i.getIsFightGAT()
        },
        1: function() {
          return !0
        },
        2: function() {
          return s.concat(h).some((function(t) {
            return 1 == t.type
          }))
        },
        3: function() {
          return 1 == r.mFlightVm.storage.cabinType
        },
        4: function() {
          return 1 == n
        }
      })[o]) || void 0 === a ? void 0 : a.call(e)) && void 0 !== t && t;
      T("首页曝光", "".concat(d ? "国际" : "国内", "^tab:").concat(l, "^"))
    }
  },
  toSelectFlightCity: function(t) {
    var a = this,
      e = r.flightVm.methods,
      i = r.flightVm.storage,
      c = this.data,
      o = c.flightActive,
      n = c.RgoCity,
      s = c.RbackCity,
      h = c.goCity,
      l = c.backCity,
      d = c.IgoCity,
      y = c.IbackCity,
      C = c.moreFlightCity,
      m = c.goCitys,
      D = c.backCitys,
      p = c.IgoCitys,
      v = c.IbackCitys,
      A = this.selfData,
      I = A.bcDate,
      k = A.IbcDate,
      R = A.RbcDate,
      S = A.RbackDate,
      w = {
        0: h,
        1: d,
        4: n
      } [o] || h,
      x = {
        0: l,
        1: y,
        4: s
      } [o] || l,
      F = {
        0: I,
        1: k,
        4: R
      } [o] || I,
      N = {
        4: S
      } [o] || "",
      M = r.flightVm.store = {
        type: t,
        flightActive: o,
        start: w,
        end: x,
        startDate: F,
        endDate: N,
        halfScreen: "skyline" == this.renderer
      };
    if (C && (0 == o || 1 == o)) {
      var _ = m.length ? m : [h],
        P = D.length ? D : [l];
      1 == o && (_ = p.length ? p : [d], P = v.length ? v : [y]), Object.assign(M, {
        moreFlightCity: C,
        starts: _,
        ends: P
      })
    }
    e.setCity = r.flightVm.setCity = function(t) {
      var e = {},
        c = r.flightVm.isIFlight(t.start) || r.flightVm.isIFlight(t.end) ? 1 : 0;
      if (0 == t.flightActive && (1 == o && (I = k || "", a.selfData.bcDate = I, i.bcDate = I, e.sDTime = u.format(I, "MM月dd日"), e.sDTimeFull = u.format(I, "yyyy-MM-dd"), e.nDay = u.nearDay(I), f.page(b + "?wxrefid=" + a.data.wxrefid + "&tab=1", 2002)), e.goCity = t.start, e.backCity = t.end, e.goCitys = t.starts || "", e.backCitys = t.ends || ""), 1 == t.flightActive && (0 == o && (k = I || "", a.selfData.IbcDate = k, i.IbcDate = k, e.IsDTime = u.format(k, "MM月dd日"), e.IsDTimeFull = u.format(k, "yyyy-MM-dd"), e.InDay = u.nearDay(k), f.page(b + "?wxrefid=" + a.data.wxrefid + "&tab=5", 2012)), e.IgoCity = t.start, e.IbackCity = t.end, e.IgoCitys = t.starts || "", e.IbackCitys = t.ends || ""), 4 == t.flightActive && (e.RCityType = c, e.RgoCity = t.start, e.RbackCity = t.end), e.flightActive = t.flightActive, a.setState(e), r.flightVm.setStorage(e), (1 == t.flightActive || 4 == t.flightActive && 0 != c) && a.previousSearch(), 0 == t.flightActive && a.previousflightSearch(), a.isSearchFlightMoreCity() && B(), wx.setStorage({
          key: "home-flightActive",
          data: t.flightActive
        }), a.getStartCityTime(), a.FlightHot(), a.getFlightRed(), 4 == t.flightActive && T("往返_城市选择", "类型:选择^出发城市:".concat(t.start.CityName, "^到达城市:").concat(t.end.CityName, "^航线类型:").concat(0 == c ? "国内" : "国际")), a.getRecommendReturn(a.data.flightActive), a.getFlightBtnLabel(), a.tabShowEvent(), 0 == t.flightActive) {
        var n = t.start || {},
          s = t.end || {},
          h = g.globalData.locationInfo || (r._wx.getStorageSync("commonLocationCache") || {}).data || {},
          l = String(h.Id || ""),
          d = !(!l || String(n.CityId || "") !== l),
          y = !(!l || String(s.CityId || "") !== l),
          C = function(t) {
            return 1 == t || "1" === t ? "有" : "无"
          },
          m = function(t) {
            return "".concat(t.CityCodeReal || "", "-").concat(t.ShowName || "")
          };
        T("OD二次曝光", "定位：出发地".concat(d ? "是" : "不是", "定位地;到达地").concat(y ? "是" : "不是", "定位地^有无机场：出发地").concat(C(n.hasAirPort), "机场;到达地").concat(C(s.hasAirPort), "机场^").concat(m(n), ";").concat(m(s), "^微信uid:").concat(r._wx.getStorageSync("tongcheng.unionid") || ""))
      }
    };
    var B = function() {
        0 == a.data.flightActive ? a.getIsFightGAT() ? H() : V() : E()
      },
      V = function() {
        1 == a.data.kindIndex && (a.setChooseCabin(0), setTimeout((function() {
          r.flightVm.toast("多城市查询仅支持经济舱查询")
        }), 500));
        var t = a.data.GATselectACBArr.map(Number);
        (t[0] > 1 || t[1] || t[2]) && (a.setState({
          GATselectACBArr: [1, 0, 0],
          showNotice: 0
        }), setTimeout((function() {
          r.flightVm.toast("多城市查询仅支持成人价格查询")
        }), 500))
      },
      H = function() {
        0 != a.data.kindIndex && (a.setChooseCabin(0), setTimeout((function() {
          r.flightVm.toast("多城市查询仅支持经济舱查询")
        }), 500));
        var t = a.data.GATselectACBArr.map(Number);
        (t[0] > 1 || t[1] || t[2]) && (a.setState({
          GATselectACBArr: [1, 0, 0]
        }), setTimeout((function() {
          r.flightVm.toast("多城市查询仅支持成人价格查询")
        }), 500))
      },
      E = function() {
        0 != a.data.kindIndex && (a.setChooseCabin(0), setTimeout((function() {
          r.flightVm.toast("多城市查询仅支持经济舱查询")
        }), 500));
        var t = a.data.selectACBArr.map(Number);
        (t[0] > 1 || t[1] || t[2]) && (a.setState({
          selectACBArr: [1, 0, 0]
        }), setTimeout((function() {
          r.flightVm.toast("多城市查询仅支持成人价格查询")
        }), 500))
      },
      O = {
        url: "/page/common/cityflight/cityflight"
      };
    "skyline" == this.renderer && (O.routeType = "wx://modal"), wx.navigateTo(O)
  },
  _checkFlightCity: function(t, a) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      e.toSelectFlightCity(t ? 2 : 1), T((a ? "国际" : "国内") + "城市选择", "类型:" + (t ? "到达" : "出发"));
      var i = function() {
          var t = (r._wx.getStorageSync("commonLocationCache") || {}).data || {};
          return {
            lat: t.latitude || "",
            lng: t.longitude || ""
          }
        }(),
        c = i.lat,
        o = i.lng,
        n = t ? a ? e.data.IbackCity : e.data.backCity : a ? e.data.IgoCity : e.data.goCity;
      I(a ? "国际搜索" : "国内搜索", a ? "0_5" : "0_4", t ? "到达城市选择" : "出发城市选择", a ? t ? "0_5_2" : "0_5_1" : t ? "0_4_2" : "0_4_1", "经纬度:".concat(o, ",").concat(c, "^").concat(t ? "到达地" : "出发地", ":[").concat(S[n.nameType + ""], "][").concat(n.ShowName, "][").concat(n.CityCodeReal, "]"))
    }))
  },
  checkArriveCity: function() {
    this._checkFlightCity(!0, !1)
  },
  checkStartCity: function() {
    this._checkFlightCity(!1, !1)
  },
  icheckArriveCity: function() {
    this._checkFlightCity(!0, !0)
  },
  icheckStartCity: function() {
    this._checkFlightCity(!1, !0)
  },
  RcheckStartCity: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      t.toSelectFlightCity(1), T("往返_城市选择", "出发城市:".concat(t.data.RgoCity.ShowName))
    }))
  },
  RcheckArriveCity: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      t.toSelectFlightCity(2), T("往返_城市选择", "到达城市:".concat(t.data.RbackCity.ShowName))
    }))
  },
  exchangeCity: function() {
    var t = this.data,
      a = t.flightActive,
      e = t.goCity,
      i = t.backCity,
      c = this.data[{
        0: "backCity",
        1: "IbackCity",
        4: "RbackCity"
      } [a]];
    if ([4, 5, 7, 8].indexOf(Number(c.nameType)) >= 0) r.flightVm.toast("出发城市暂不支持选择主题城市/热门地区，请更换其他城市后再尝试");
    else {
      this.setState({
        rotate: this.data.rotate - 180,
        flightMove: !0
      }), clearTimeout(o);
      var o = setTimeout(function() {
        var t = this.data,
          a = t.flightActive,
          e = t.goCity,
          i = t.backCity,
          c = t.IgoCity,
          o = t.IbackCity,
          n = t.goCitys,
          s = t.backCitys,
          h = t.IgoCitys,
          l = t.IbackCitys;
        if (0 == a) this.setState({
          goCity: i,
          backCity: e,
          goCitys: s,
          backCitys: n,
          flightMove: !1
        }), r.flightVm.setStorage({
          goCity: i,
          backCity: e,
          goCitys: s,
          backCitys: n
        });
        else if (1 == a) this.setState({
          IgoCity: o,
          IbackCity: c,
          IgoCitys: l,
          IbackCitys: h,
          flightMove: !1
        }), r.flightVm.setStorage({
          IgoCity: o,
          IbackCity: c,
          IgoCitys: l,
          IbackCitys: h
        });
        else {
          var d = this.data.RgoCity,
            y = this.data.RbackCity;
          this.setState({
            RgoCity: y,
            RbackCity: d,
            flightMove: !1
          }), r.flightVm.setStorage({
            RgoCity: y,
            RbackCity: d
          })
        }
        this.getStartCityTime(), this.getFlightBtnLabel(), this.getRecommendReturn(this.data.flightActive), this.FlightHot(), (1 == this.data.flightActive || 4 == this.data.flightActive && 0 != this.data.RCityType) && this.previousSearch(), 0 == this.data.flightActive && this.previousflightSearch()
      }.bind(this), 300);
      T(0 === this.data.flightActive ? "国内城市选择" : 1 === this.data.flightActive ? "国际城市选择" : "往返_城市选择", "类型:互换"), 0 == this.data.flightActive ? I("国内搜索", "0_4", "城市互换", "0_4_3", "互换前:".concat(this.data.goCity.ShowName, "-").concat(this.data.backCity.ShowName, "^互换后:").concat(this.data.backCity.ShowName, "-").concat(this.data.goCity.ShowName)) : 1 == this.data.flightActive ? I("国际搜索", "0_5", "城市互换", "0_5_3", "互换前:".concat(this.data.IgoCity.ShowName, "-").concat(this.data.IbackCity.ShowName, "^互换后:").concat(this.data.IbackCity.ShowName, "-").concat(this.data.IgoCity.ShowName)) : I("往返搜索", "0_5", "城市互换", "0_5_3", "互换前:".concat(this.data.RgoCity.ShowName, "-").concat(this.data.RbackCity.ShowName, "^互换后:").concat(this.data.RbackCity.ShowName, "-").concat(this.data.RgoCity.ShowName)), 0 == a && T("反向箭头", "曝光^反向后:出发地".concat(1 == e.hasAirPort ? "有" : "无", "机场;到达地").concat(1 == i.hasAirPort ? "有" : "无", "机场^").concat(r.flightVm.cityCode(e), "-").concat(e.ShowName, "^").concat(r.flightVm.cityCode(i), "-").concat(i.ShowName, "^二级tab:国内机票"))
    }
  },
  chooseCabin: function(t) {
    var a = t.currentTarget.dataset.value;
    if (this.isSearchFlightMoreCity() && 0 != a) return this.setChooseCabin(0), void setTimeout((function() {
      r.flightVm.toast("多城市查询仅支持经济舱查询")
    }), 0);
    T("国际舱等选择", "类型:选择^" + this.data.kindArray[a]), I("国际搜索", "0_5", "舱等选择", "0_5_6", "默认舱等:".concat(this.data.cabinName, "^当前舱等:").concat(this.data.kindArray[a])), this.setChooseCabin(a), this.previousSearch()
  },
  setChooseCabin: function(t) {
    if (this.data.kindIndex != t) {
      var a = this.data.kindArray[t],
        e = this.data.cabinArr[t];
      this.setState({
        cabinName: a,
        kindIndex: t,
        cabinLetter: e
      }), r.flightVm.setStorage({
        cabinName: a,
        kindIndex: t,
        cabinLetter: e
      })
    }
  },
  GATchooseCabin: function(t) {
    var a = t.currentTarget.dataset.value;
    if (this.isSearchFlightMoreCity() && 0 != a) return this.setChooseCabin(0), void setTimeout((function() {
      r.flightVm.toast("多城市查询仅支持经济舱查询")
    }), 0);
    T("国际舱等选择", "类型:选择^" + this.data.kindArray[a]), I("国际搜索", "0_5", "舱等选择", "0_5_6", "默认舱等:".concat(this.data.cabinName, "^当前舱等:").concat(this.data.kindArray[a])), this.setChooseCabin(a), this.previousSearch()
  },
  RchooseCabin: function(t) {
    var a = t.currentTarget.dataset.value;
    T("往返_舱位选择_国际机票", "舱位:" + this.data.kindArray[a]), this.setChooseCabin(a), this.previousSearch()
  },
  kindclick: function(t) {
    if (this.isSearchFlightMoreCity()) return r.flightVm.toast("多城市查询仅支持经济舱查询"), void this.setChooseCabin(0);
    this.kindchange({
      detail: {
        value: t.currentTarget.dataset.value
      }
    })
  },
  Rkindclick: function(t) {
    this.Rkindchange({
      detail: {
        value: t.currentTarget.dataset.value
      }
    })
  },
  kindchange: function(t) {
    var a = this.data.kindIndex,
      e = r.flightVm.cabinFurion ? "是" : "否";
    I("国内搜索", "0_4", "舱等选择", "0_4_6", "默认舱等:".concat(this.data.kindArray[this.data.kindIndex], "^当前舱等:").concat(this.data.kindArray[t.detail.value], "^高潜人群默认选中:").concat(e)), this.setChooseCabin(t.detail.value);
    var i = 1 == t.detail.value ? "头等/公务舱" : "经济舱";
    f.ev(b, "2000", "\t国内舱位选择", "^类型:选择^".concat(i, "^"), A, "机票"), r.flightVm.cabinFurion && 1 == a && 0 == this.data.kindIndex && (k.cabinTime = Date.now()), this.previousflightSearch()
  },
  Rkindchange: function(t) {
    this.setChooseCabin(t.detail.value);
    var a = 1 == t.detail.value ? "头等/公务舱" : "经济舱";
    f.ev(b, "2000", "往返_舱位选择_国内机票", "^舱位:".concat(a, "^"), A, "机票")
  },
  initHomePoint: function() {
    var t = this;
    getApp().commonEvent.listen((function(a) {
      var e = wx.tcUtil.get(a, "Data.comconfig.flightTipsData", {});
      if (!e.date || !wx.tcDate().add(-1, "day").isAfter(e.date)) {
        var i = e.text || "";
        i && i.length > 10 && (i = i.substring(0, 10)), t.setState({
          flightTipsText: i
        }), i && T("引流标签呈现", "类型:曝光^国内机票")
      }
    }))
  },
  clickCabinPicker: function() {
    this.isSearchFlightMoreCity() && r.flightVm.toast("多城市查询仅支持经济舱查询")
  },
  clickiflightPerson: function(t) {
    var a = this.data,
      e = a.flightActive,
      i = a.RCityType,
      c = !1;
    if (this.isSearchFlightMoreCity()) r.flightVm.toast("多城市查询仅支持成人价格查询");
    else {
      if (0 == e) this.setflightNumTips(), this.getIsFightGAT() ? T("国际乘机人选择", "类型:点击") : T("国内乘机人选择", "类型:点击^路线:单程"), c = !!this.getIsFightGAT();
      else if (1 == e) c = !0, this.setIFlightNumTips("", 1), T("国际乘机人选择", "类型:点击");
      else {
        if (4 != e) return;
        0 == i ? T("国内乘机人选择", "类型:点击^路线:往返") : (c = !0, T("往返_人数选择_国际机票", "类型:点击"))
      }
      var o = {
        1: this.data.selectACBArr,
        4: this.data.RselectACBArr
      } [e] || this.data.GATselectACBArr;
      this.setState({
        flightPassengerObj: {
          show: !0,
          list: o,
          isIFlight: c
        }
      }), T("乘机人选择弹框新", "类型:曝光^tab：首页".concat({
        1: "国际",
        4: "往返"
      } [e] || "国内", "机票tab"))
    }
  },
  confirmPeopleNum: function(t) {
    var a = this.data,
      e = a.flightActive,
      i = a.RCityType,
      o = t.detail || {},
      n = o.list,
      s = void 0 === n ? [] : n;
    if (o.isCancel) this.setData({
      "flightPassengerObj.show": !1
    });
    else if (3 != e) {
      var h = {
        1: "selectACBArr",
        4: "RselectACBArr"
      } [e] || "GATselectACBArr";
      if (this.isSearchFlightMoreCity() && (s[1] || s[2])) return this.setState(c({}, h, [1, 0, 0])), void r.flightVm.toast("多城市查询仅支持成人价格查询");
      this.setState(c({}, h, s));
      var l = s[1] + s[2] > 0 ? 1 : 0;
      0 == e ? (this.setState({
        showNotice: l
      }), !this.getIsFightGAT() && l > 0 && T("新国内婴幼须知", "类型:曝光^路线:单程")) : 4 == e && (this.setState({
        RshowNotice: l
      }), 0 == i && l > 0 && T("新国内婴幼须知", "类型:曝光^路线:往返")), 0 != e || this.getIsFightGAT() ? 4 == e && 0 == i ? (this.previousflightSearch(), T("国内乘机人选择", "类型:选择^".concat(s[0], "^").concat(s[1], "^").concat(s[2], "^路线:往返"))) : 4 == e && 0 != i ? (this.previousSearch(), T("往返_人数选择_国际机票", "^人数:[" + s[0] + "," + s[1] + "," + s[2] + "]")) : (this.previousSearch(), T("国际乘机人选择", "类型:选择^" + s[0] + "^" + s[1] + "^" + s[2]), I("国际搜索", "0_5", "选择出行人数", "0_5_7", "默认出行人数:[1成人0儿童0婴儿]^当前出行人数:[".concat(s[0], "成人").concat(s[1], "儿童").concat(s[2], "婴儿]"))) : (this.previousflightSearch(), T("国内乘机人选择", "类型:选择^".concat(s[0], "^").concat(s[1], "^").concat(s[2], "^路线:单程")))
    } else r.mFlightVm.setACB(s)
  },
  hasClickflight: !1,
  getCityEventName: function(t) {
    return {
      "上海虹桥": "上海",
      "上海浦东": "上海",
      "北京首都": "北京",
      "北京南苑": "北京",
      "茅台机场": "遵义",
      "新舟机场": "遵义"
    } [(t || {}).CityName] || (t || {}).CityName
  },
  searchFlight: function(t, a) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      if (t && e.isSearchFlightMoreCity()) return (0, h.reportAdInfo)({
        url: "page/home/index/index?tab=1"
      }), void e.searchFlightMoreCity();
      if (e.getIsFightGAT()) e.searchiFlightGAT(t, a);
      else {
        var i = e.data,
          c = i.goCity,
          o = i.backCity,
          n = i.flightRentalCar;
        if (c.CityName == o.CityName || c.CityCode && c.CityCode == o.CityCode || c.CityCodeReal && c.CityCodeReal == o.CityCodeReal) wx.showModal({
          title: "温馨提示",
          content: "出发城市和到达城市不能相同",
          showCancel: !1
        });
        else {
          if (u.format(u.parseDate(e.selfData.bcDate), "MM月dd日") != e.data.sDTime && e.data.sDTime) {
            f.ev(b, "2000", "日期错误", "原日期：".concat(e.data.sDTime, "^展示日期：").concat(e.selfData.bcDate), A, "机票");
            var s = "2019-" + e.data.sDTime.replace("日", "").replace("月", "-");
            e.selfData.bcDate = s
          }
          e.setTrainCityFromFlightSearch(c, o, e.selfData.bcDate);
          var l = encodeURIComponent;
          (0, h.reportAdInfo)({
            url: "page/home/index/index?tab=1"
          });
          var d = e.data;
          e.hasClickflight = !0;
          var y = "&hasAirPort=".concat(null == d.goCity.countAirport ? "-" : d.goCity.countAirport, ",").concat(null == d.backCity.countAirport ? "-" : d.backCity.countAirport, "&nametype=").concat(null == d.goCity.nameType ? "-" : d.goCity.nameType, ",").concat(null == d.backCity.nameType ? "-" : d.backCity.nameType);
          g.globalData.flightCommon._tq_home_btn_click_ = Date.now();
          try {
            wx.setStorage({
              key: p.STORAGE_KEY.history_city,
              data: JSON.stringify({
                goCity: e.data.goCity,
                backCity: e.data.backCity
              })
            })
          } catch (t) {}
          var C = e.getCityEventName(d.goCity),
            m = e.getCityEventName(d.backCity),
            D = d.GATselectACBArr || [],
            v = "出发城市:" + d.goCity.CityName + "^到达城市:" + d.backCity.CityName + "^tc出发城市:" + C + "^tc到达城市:" + m + "^tc出发城市id:" + (d.goCity.CityCodeReal || "") + "^tc到达城市id:" + (d.backCity.CityCodeReal || "") + "^出发日期:" + e.selfData.bcDate + "^到达日期:^机场:".concat(d.goCity.PortCode, "^定位城市:").concat((g.globalData.locationInfo ? g.globalData.locationInfo : {}).Id || "无", "^标签:^勾选乘机人情况:成人数:").concat(D[0], "^儿童数:").concat(D[1], "^婴儿数:").concat(D[2]),
            k = "^出发城市:" + d.goCity.CityName + "[" + d.goCity.CityCodeReal + "]^到达城市:" + d.backCity.CityName + "[" + d.backCity.CityCodeReal + "]^出发日期:" + e.selfData.bcDate + "^返程日期:^舱等:".concat(d.kindArray[d.kindIndex], "^勾选乘机人情况:成人数:").concat(D[0], "^儿童数:").concat(D[1], "^婴儿数:").concat(D[2]),
            S = "^交叉显隐:不展示^";
          if (n && n.openFlag && (S = "^交叉显隐:展示^"), k += S, T("国内查询", v += S, !0), I("国内搜索", "0_4", "国内查询", "0_4_11", k), !e.searchFlightBlur(t, a)) {
            e.markMainSearchClicked();
            var w = R(c).city,
              x = R(o).city,
              F = R(c).cn,
              N = R(o).cn;
            if (e.flightBookUrlIsH5.flight) {
              var M = e.data,
                _ = 0 == M.goCity.hasAirPort ? 1 : 0 == M.backCity.hasAirPort ? 2 : 3,
                P = e.flightBookUrlIsH5.flightUrl || "https://wx.17u.cn/kylinwechat/plist";
              return P += "/".concat(M.goCity.CityCode, "/").concat(M.backCity.CityCode, "/").concat(l(w), "/").concat(l(x), "/").concat(e.selfData.bcDate, "/").concat(M.backDate || "", "?cabin=").concat(e.data.kindIndex, "&refid=1482213550&hasAirPort=").concat(_), P += "&an=".concat(M.GATselectACBArr[0], "&cn=").concat(M.GATselectACBArr[1], "&baby=").concat(M.GATselectACBArr[2], "&childticket=").concat(M.GATselectACBArr[1] > 0 ? 1 : 0, ",").concat(M.GATselectACBArr[2] > 0 ? 1 : 0), P = e.getNewFlightH5(1) || P, P = "/page/home/webview/webview?needwrap=1&src=".concat(l(P)), wx.navigateTo({
                url: P
              }), void(2 != a && e.flightSearchHistoryAdd())
            }
            var B = 1 == e.data.kindIndex ? "1" : "",
              V = e.data.distributionParams || {},
              H = V.refid,
              E = void 0 === H ? "" : H,
              O = V.thirdMemberId,
              G = void 0 === O ? "" : O,
              j = "/page/flight/sky/pages/book1/book1?fromCode=".concat(d.goCity.CityCode, "&toCode=").concat(d.backCity.CityCode, "&fromCity=").concat(w, "&toCity=").concat(x, "&date=").concat(e.selfData.bcDate, "&backDate=&labelid=&RefId=").concat(d.wxrefid).concat(y, "&cabin=").concat(B, "&fromcitytype=0&fromcitycode=").concat(d.goCity.CityCodeReal || "", "&tocitycode=").concat(d.backCity.CityCodeReal || "", "&hasfx=&dcn=").concat(F, "&acn=").concat(N, "&innerRefid=").concat(e.innerRefid || "", "&thirdMemberId=").concat(G || "", "&refid=").concat(E || "");
            j += "&an=".concat(d.GATselectACBArr[0], "&cn=").concat(d.GATselectACBArr[1], "&baby=").concat(d.GATselectACBArr[2], "&childticket=").concat(d.GATselectACBArr[1] > 0 ? 1 : 0, ",").concat(d.GATselectACBArr[2] > 0 ? 1 : 0), console.log("url-----\x3e", j), wx.navigateTo({
              url: j
            }), 2 != a && e.flightSearchHistoryAdd();
            var U = e.data.flightMileageInfo || {};
            if (U.ljPrice || e.data.mileageValue && ("A" == e.data.mileageAB || "C" == e.data.mileageAB)) {
              var L = e.data.mileageValue ? "普通里程" : U.ljPrice ? "即时里程" : "",
                q = e.data.mileageValue ? e.data.mileagePopId || "" : U.code || "",
                z = e.data.mileageValue ? e.data.mileageAB || "" : U.groupTag || "",
                J = e.data.mileageValue ? e.data.mileageValue || "" : U.ljPrice || "",
                Y = "";
              U.ljPrice && (5 == U.memberRestriction ? Y = U.userTags.join(",") : 6 == U.memberRestriction && (Y = "".concat((null == U ? void 0 : U.prophetScene) || "", ",").concat((null == U ? void 0 : U.prophetUserTags) || ""))), f.ev(b, "2000", "查询角标", "^点击^类型:".concat(L, "^活动id:").concat(q, ",").concat(Y, "^标签分流:").concat(z, "^一级tab名称:国内^优惠金额:").concat(J, "^  "), A, "机票")
            }
            r._wx.setStorageSync("flight_btn_click", Date.now())
          }
        }
      }
    }))
  },
  getNewFlightH5: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
      a = "",
      e = this.data,
      i = e.goCity,
      c = e.backCity,
      o = e.GATselectACBArr,
      n = e.RgoCity,
      s = e.RbackCity,
      h = e.RselectACBArr,
      l = this.selfData,
      d = l.bcDate,
      y = l.RbcDate,
      g = l.RbackDate,
      C = this.data.kindIndex,
      f = "";
    if (1 == t) {
      if (-1 == (a = this.flightBookUrlIsH5.flightUrl || "").indexOf("wx.17u.cn/fwx/wechat/book1")) return
    } else {
      if (-1 == (a = this.flightBookUrlIsH5.flightUrl2 || "").indexOf("wx.17u.cn/fwx/wechat/frbook1")) return;
      i = n, c = s, d = y, f = g, o = h
    }
    var m = encodeURIComponent,
      u = m(r.flightVm.cityFormat(i).city),
      b = m(r.flightVm.cityFormat(c).city),
      D = m(r.flightVm.cityFormat(i).cn),
      p = m(r.flightVm.cityFormat(c).cn),
      v = {
        platcode: "10015",
        refId: this.data.wxrefid || "",
        date: d || "",
        backDate: f,
        childticket: "".concat(o[1] > 0 ? 1 : 0, ",").concat(o[2] > 0 ? 1 : 0),
        fromCode: i.PortCode || "",
        toCode: c.PortCode || "",
        fromCity: u,
        toCity: b,
        fromcitycode: r.flightVm.cityCode(i),
        tocitycode: r.flightVm.cityCode(c),
        dcn: D,
        acn: p,
        cabin: C || 0,
        hasAirPort: "".concat(r.flightVm.countAirport(i) || "-", ",").concat(r.flightVm.countAirport(c) || "-"),
        fromcitytype: "0",
        an: o[0],
        cn: o[1],
        baby: o[2],
        nametype: "".concat(r.flightVm.nameType(i) || "-", ",").concat(r.flightVm.nameType(c) || "-"),
        frompage: "HOME"
      };
    return a = r.commonVm.urlAddParams(a, v)
  },
  searchiFlightGAT: function(t, a) {
    var e;
    (0, h.reportAdInfo)({
      url: "page/home/index/index?tab=1"
    });
    var i = this.data,
      c = this.data.goCity,
      o = this.data.backCity;
    if (c.CityName == o.CityName && 0 == c.type && c.CountryName && 0 == o.type && o.CountryName && c.CountryName != o.CountryName || c.CityName != o.CityName && c.CityCode != o.CityCode) {
      if (0 == c.hasAirPort && 0 == o.hasAirPort) return this.wisdomtravelcross(1), !1;
      var n = "&hasAirPort=3";
      0 == c.hasAirPort ? n = "&hasAirPort=1" : 0 == o.hasAirPort && (n = "&hasAirPort=2"), g.globalData.flightCommon._tq_home_btn_click_ = Date.now();
      var s = this.selfData.bcDate,
        l = c.CityCodeReal || c.CityCode || c.PortCode || "",
        d = o.CityCodeReal || o.CityCode || o.PortCode || "",
        y = i.GATselectACBArr,
        C = this.data.cabinLetter,
        f = "".concat(r.flightVm.nameType(c) || "-", ",").concat(r.flightVm.nameType(o) || "-"),
        m = "出发城市:".concat(c.CityName, "^到达城市:").concat(o.CityName, "^出发日期:").concat(s, "^到达日期:1900-01-01^成人:").concat(y[0], "^儿童:").concat(y[1], "^婴儿:").concat(y[2], "^舱等:").concat(C, "^from:tc^出发城市三字码:").concat(c.CityCode, "^到达城市三字码:").concat(o.CityCode),
        u = "^出发城市:".concat(c.CityName, "[").concat(c.CityCodeReal, "]^到达城市:").concat(o.CityName, "[").concat(o.CityCodeReal, "]^出发日期:").concat(s, "^到达日期:1900-01-01^舱等:").concat(i.cabinName, "^成人:").concat(y[0], "^儿童:").concat(y[1], "^婴儿:").concat(y[2], "}");
      if (T("国内查询", m, !0), I("国内搜索", "0_4", "国内查询", "0_4_11", u), encodeURIComponent, !this.searchFlightBlur(t, a)) {
        if (this.markMainSearchClicked(), this.flightBookUrlIsH5.iFlight) {
          var b = this.getNewIFlightH5(0);
          return r.commonVm.navigateTo({
            url: b
          }), void(2 != a && this.flightSearchHistoryAdd())
        }
        var D = null !== (e = g.globalData.calendarParam) && void 0 !== e && e.iflightChecked ? 1 : 0,
          p = this.data.distributionParams || {},
          v = p.refid,
          A = void 0 === v ? "" : v,
          k = p.thirdMemberId,
          R = void 0 === k ? "" : k,
          S = "/page/iflight/flightList/pages/book1/book1";
        S = "".concat(S, "?tt=0&dc=").concat(l, "&dcn=").concat(c.CityName, "&ac=").concat(d, "&acn=").concat(o.CityName, "&dt=").concat(s, "&at=1900-01-01&an=").concat(y[0], "&cn=").concat(y[1], "&baby=").concat(y[2], "&cabin=").concat(C, "&refId=").concat(i.wxrefid, "&dcpn=").concat(c.PortName || "-", "&dcp=").concat(c.PortCode || "-", "&acpn=").concat(o.PortName || "-", "&acp=").concat(o.PortCode || "-").concat(n, "&fromcitytype=").concat(1 == c.type ? 0 : 1, "&hasfx=&innerRefid=").concat(this.innerRefid, "&nametype=").concat(f, "&dfp=").concat(D, "&thirdMemberId=").concat(R || "", "&refid=").concat(A || ""), console.log("url-----\x3e", S), wx.navigateTo({
          url: S
        }), 2 != a && this.flightSearchHistoryAdd(), r._wx.setStorageSync("flight_btn_click", Date.now())
      }
    } else wx.showModal({
      title: "温馨提示",
      content: "出发城市和到达城市不能相同",
      showCancel: !1
    })
  },
  searchiFlight: function(t, a) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      var i;
      if ((0, h.reportAdInfo)({
          url: "page/home/index/index?tab=5"
        }), t && e.isSearchFlightMoreCity()) e.searchFlightMoreCity();
      else {
        var c = e.data,
          o = e.data,
          n = o.IgoCity,
          s = o.IbackCity;
        if (n.CityName == s.CityName && 0 == n.type && n.CountryName && 0 == s.type && s.CountryName && n.CountryName != s.CountryName || n.CityName != s.CityName && n.CityCode != s.CityCode) {
          if (0 == n.hasAirPort && 0 == s.hasAirPort) return e.wisdomtravelcross(1), !1;
          var l = "&hasAirPort=3";
          0 == n.hasAirPort ? l = "&hasAirPort=1" : 0 == s.hasAirPort && (l = "&hasAirPort=2"), g.globalData.flightCommon._tq_home_btn_click_ = Date.now();
          try {
            wx.setStorage({
              key: p.STORAGE_KEY.Ihistory_city,
              data: JSON.stringify({
                goCity: n,
                backCity: s
              })
            })
          } catch (t) {}
          var d = e.selfData.IbcDate,
            y = n.CityCodeReal || n.CityCode || n.PortCode || "",
            C = s.CityCodeReal || s.CityCode || s.PortCode || "",
            m = "".concat(r.flightVm.nameType(n) || "-", ",").concat(r.flightVm.nameType(s) || "-");
          if (u.format(u.parseDate(d), "MM月dd日") != e.data.IsDTime && e.data.IsDTime) {
            f.ev(b, "2000", "日期错误", "原日期：".concat(e.data.IsDTime, "^展示日期：").concat(e.selfData.IbcDate), A, "国际机票");
            var D = "2019-" + e.data.IsDTime.replace("日", "").replace("月", "-");
            d = e.selfData.IbcDate = D
          }
          var v = "出发城市:".concat(c.IgoCity.CityName, "^到达城市:").concat(c.IbackCity.CityName, "^出发日期:").concat(e.selfData.IbcDate, "^到达日期:1900-01-01^成人:").concat(c.selectACBArr[0], "^儿童:").concat(c.selectACBArr[1], "^婴儿:").concat(c.selectACBArr[2], "^舱等:").concat(e.data.cabinLetter, "^from:tc^出发城市三字码:").concat(c.IgoCity.CityCode, "^到达城市三字码:").concat(c.IbackCity.CityCode),
            k = "^出发城市:".concat(c.IgoCity.CityName, "[").concat(c.IgoCity.CityCodeReal, "]^到达城市:").concat(c.IbackCity.CityName, "[").concat(c.IbackCity.CityCodeReal, "]^出发日期:").concat(e.selfData.IbcDate, "^到达日期:1900-01-01^舱等:").concat(c.cabinName, "^成人:").concat(c.selectACBArr[0], "^儿童:").concat(c.selectACBArr[1], "^婴儿:").concat(c.selectACBArr[2]);
          if (T("国际查询", v, !0), I("国际搜索", "0_5", "国际查询", "0_5_9", k), e.setIFlightNumTips("", 2), encodeURIComponent, !e.searchFlightBlur(t, a)) {
            if (e.markMainSearchClicked(), e.flightBookUrlIsH5.iFlight) {
              var R = e.getNewIFlightH5(1);
              return r.commonVm.navigateTo({
                url: R
              }), void(2 != a && e.flightSearchHistoryAdd())
            }
            var S = null !== (i = g.globalData.calendarParam) && void 0 !== i && i.iflightChecked ? 1 : 0,
              w = e.data.distributionParams || {},
              x = w.refid,
              F = void 0 === x ? "" : x,
              N = w.thirdMemberId,
              M = void 0 === N ? "" : N,
              _ = "/page/iflight/flightList/pages/book1/book1";
            _ = "".concat(_, "?tt=0&dc=").concat(y, "&dcn=").concat(c.IgoCity.CityName, "&ac=").concat(C, "&acn=").concat(c.IbackCity.CityName, "&dt=").concat(e.selfData.IbcDate, "&at=1900-01-01&an=").concat(c.selectACBArr[0], "&cn=").concat(c.selectACBArr[1], "&baby=").concat(c.selectACBArr[2], "&cabin=").concat(e.data.cabinLetter, "&refId=").concat(c.wxrefid, "&dcpn=").concat(c.IgoCity.PortName || "-", "&dcp=").concat(c.IgoCity.PortCode || "-", "&acpn=").concat(c.IbackCity.PortName || "-", "&acp=").concat(c.IbackCity.PortCode || "-").concat(l, "&fromcitytype=").concat(1 == c.IgoCity.type ? 0 : 1, "&hasfx=&innerRefid=").concat(e.innerRefid, "&dcna=").concat(c.IgoCity.CountryName || "", "&acna=").concat(c.IbackCity.CountryName || "", "&nametype=").concat(m, "&dfp=").concat(S, "&thirdMemberId=").concat(M || "", "&refid=").concat(F || ""), console.log("url-----\x3e", _), wx.navigateTo({
              url: _
            }), 2 != a && e.flightSearchHistoryAdd()
          }
        } else wx.showModal({
          title: "温馨提示",
          content: "出发城市和到达城市不能相同",
          showCancel: !1
        })
      }
    }))
  },
  getNewIFlightH5: function(t) {
    var a = this.data,
      e = a.IgoCity,
      i = a.IbackCity,
      c = a.selectACBArr,
      o = a.goCity,
      n = a.backCity,
      s = a.GATselectACBArr,
      h = this.selfData,
      l = h.IbcDate,
      d = h.bcDate,
      y = this.data.cabinLetter,
      g = encodeURIComponent;
    0 == t && (e = o, i = n, l = d, c = s);
    var C = [r.flightVm.cityCode(e), r.flightVm.cityCode(i), l, "1900-01-01", "OW", "".concat(c[0], "_").concat(c[1], "_").concat(c[2]), g(y)],
      f = {
        departureCity: g(e.CityName),
        arrivalCity: g(i.CityName),
        departAirportCode: e.PortCode || "",
        arriveAirportCode: i.PortCode || "",
        refid: this.data.wxrefid
      };
    return r.commonVm.urlAddParams("https://wx.17u.cn/wxiflightnfe/book1/".concat(C.join("/")), f)
  },
  getNewIFlightFRH5: function() {
    var t = this.data,
      a = t.RgoCity,
      e = t.RbackCity,
      i = t.RselectACBArr,
      c = this.selfData,
      o = c.RbcDate,
      n = c.RbackDate,
      s = this.data.cabinLetter,
      h = encodeURIComponent,
      l = {
        para: [r.flightVm.cityCode(a), r.flightVm.cityCode(e), o, n, "1", "".concat(i[0], "_").concat(i[1], "_").concat(i[2]), h(s)].join("*"),
        dcn: h(a.CityName),
        acn: h(e.CityName),
        dcp: a.PortCode || "",
        acp: e.PortCode || "",
        refid: this.data.wxrefid
      };
    return r.commonVm.urlAddParams("https://wx.17u.cn/wxiflight/book1RoundTrip.html", l)
  },
  RsearchiFlight: function(t, a) {
    var c = this;
    getApp().syncIgnoreDo(this, i(e().mark((function t() {
      var i, o, n, s, l, d, y, C, f, m, u, b, D, v, A, I, k, S, w, x, F, N, M, _, P, B, V, H, E, O, G, j, U, L, q, z, J, Y, K;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (i = c.data, o = i.RgoCity, n = i.RbackCity, s = c.data, l = c.data.cabinLetter, d = encodeURIComponent, !(o.CityName == n.CityName && 0 == o.type && o.CountryName && 0 == n.type && n.CountryName && o.CountryName != n.CountryName || o.CityName != n.CityName && o.CityCode != n.CityCode)) {
              t.next = 37;
              break
            }(0, h.reportAdInfo)({
              url: "page/home/index/index?tab=30"
            }), g.globalData.flightCommon._tq_home_btn_click_ = Date.now();
            try {
              wx.setStorage({
                key: p.STORAGE_KEY.Ihistory_city,
                data: JSON.stringify({
                  goCity: o,
                  backCity: n
                })
              })
            } catch (t) {}
            if (0 != c.data.RCityType) {
              t.next = 21;
              break
            }
            if (y = "&hasAirPort=".concat(null == o.countAirport ? "-" : o.countAirport, ",").concat(null == n.countAirport ? "-" : n.countAirport, "&nametype=").concat(null == o.nameType ? "-" : o.nameType, ",").concat(null == n.nameType ? "-" : n.nameType), C = c.getCityEventName(o), f = c.getCityEventName(n), "", m = s.RselectACBArr[1] > 0 ? 1 : 0, u = s.RselectACBArr[2] > 0 ? 1 : 0, b = "出发城市:" + o.CityName + "^到达城市:" + n.CityName + "^tc出发城市:" + C + "^tc到达城市:" + f + "^tc出发城市id:" + (o.CityId || "") + "^tc到达城市id:" + (n.CityId || "") + "^出发日期:" + c.selfData.RbcDate + "^到达日期:".concat("/" + c.selfData.RbackDate, "^携带儿童:").concat(1 === m ? "是" : "否", "^携带婴儿:").concat(1 === u ? "是" : "否", "^机场:").concat(o.PortCode || "", "^定位城市:").concat((g.globalData.locationInfo ? g.globalData.locationInfo : {}).Id || "无", "^标签:").concat("", "^"), T("往返国内查询", b, !0), !([4, 5, 7, 8].indexOf(Number(n.nameType)) >= 0)) {
              t.next = 11;
              break
            }
            return t.abrupt("return", void r.flightVm.toast("往返搜索暂不支持主题/国家/省份类型"));
          case 11:
            if (D = R(o).city, v = R(n).city, A = R(o).cn, I = R(n).cn, !c.flightBookUrlIsH5.flight) {
              t.next = 15;
              break
            }
            return k = c.data, S = 0 == k.RgoCity.hasAirPort ? 1 : 0 == k.RbackCity.hasAirPort ? 2 : 3, w = "https://wx.17u.cn/kylinwechat/plist", x = c.flightBookUrlIsH5.flightUrl2, t.abrupt("return", (x && (w = x, S = "".concat(null == o.countAirport ? "-" : o.countAirport, ",").concat(null == n.countAirport ? "-" : n.countAirport)), w += "/".concat(k.RgoCity.CityCode, "/").concat(k.RbackCity.CityCode, "/").concat(d(D), "/").concat(d(v), "/").concat(c.selfData.RbcDate, "/").concat(c.selfData.RbackDate || "", "?cabin=").concat(1 == c.data.kindIndex ? "1" : "", "&refid=1482213550&hasAirPort=").concat(S), w += "&an=".concat(k.RselectACBArr[0], "&cn=").concat(k.RselectACBArr[1], "&baby=").concat(k.RselectACBArr[2], "&childticket=").concat(k.RselectACBArr[1] > 0 ? 1 : 0, ",").concat(k.RselectACBArr[2] > 0 ? 1 : 0), w = c.getNewFlightH5(2) || w, w = "/page/home/webview/webview?needwrap=1&src=".concat(d(w)), wx.navigateTo({
              url: w
            }), void(2 != a && c.flightSearchHistoryAdd())));
          case 15:
            F = c.data.distributionParams || {}, N = F.refid, M = void 0 === N ? "" : N, _ = F.thirdMemberId, P = void 0 === _ ? "" : _, B = "fromCode=".concat(o.CityCode, "&toCode=").concat(n.CityCode, "&fromCity=").concat(D, "&toCity=").concat(v, "&date=").concat(c.selfData.RbcDate, "&backDate=").concat(c.selfData.RbackDate, "&labelid=&RefId=").concat(s.wxrefid).concat(y, "&cabin=").concat(c.data.kindIndex, "&fromcitytype=0&fromcitycode=").concat(o.CityCodeReal || "", "&tocitycode=").concat(n.CityCodeReal || "", "&hasfx=&dcn=").concat(A, "&acn=").concat(I, "&innerRefid=").concat(c.innerRefid || ""), B += "&an=".concat(s.RselectACBArr[0], "&cn=").concat(s.RselectACBArr[1], "&baby=").concat(s.RselectACBArr[2], "&childticket=").concat(s.RselectACBArr[1] > 0 ? 1 : 0, ",").concat(s.RselectACBArr[2] > 0 ? 1 : 0, "&thirdMemberId=").concat(P || "", "&refid=").concat(M || ""), V = "/page/flight/sky/pages/frbook1/frbook1?".concat(B), wx.navigateTo({
              url: V
            }), 2 != a && c.flightSearchHistoryAdd(), t.next = 35;
            break;
          case 21:
            if (0 != o.hasAirPort || 0 != n.hasAirPort) {
              t.next = 23;
              break
            }
            return t.abrupt("return", (c.wisdomtravelcross(1), !1));
          case 23:
            if (H = "&hasAirPort=3", 0 == o.hasAirPort ? H = "&hasAirPort=1" : 0 == n.hasAirPort && (H = "&hasAirPort=2"), E = "出发城市:".concat(o.CityName, "^到达城市:").concat(n.CityName, "^出发日期:").concat(c.selfData.RbcDate, "^到达日期:").concat(c.selfData.RbackDate, "^成人:").concat(s.RselectACBArr[0], "^儿童:").concat(s.RselectACBArr[1], "^婴儿:").concat(s.RselectACBArr[2], "^舱等:").concat(l, "^from:tc^出发城市三字码:").concat(o.CityCode, "^到达城市三字码:").concat(n.CityCode), T("往返国际查询", E, !0), O = o.CityCodeReal || o.CityCode || o.PortCode || "", G = n.CityCodeReal || n.CityCode || n.PortCode || "", j = "".concat(r.flightVm.nameType(o) || "-", ",").concat(r.flightVm.nameType(n) || "-"), !([4, 5, 7, 8].indexOf(Number(n.nameType)) >= 0)) {
              t.next = 30;
              break
            }
            return t.abrupt("return", void r.flightVm.toast("往返搜索暂不支持主题/国家/省份类型"));
          case 30:
            if (!c.flightBookUrlIsH5.iFlight) {
              t.next = 33;
              break
            }
            return U = c.getNewIFlightFRH5(), t.abrupt("return", (r.commonVm.navigateTo({
              url: U
            }), void(2 != a && c.flightSearchHistoryAdd())));
          case 33:
            "/page/iflight/flightList/pages/roundTrip/roundTrip", L = c.data.distributionParams || {}, q = L.refid, z = void 0 === q ? "" : q, J = L.thirdMemberId, Y = void 0 === J ? "" : J, K = "?tt=1&dc=".concat(O, "&dcn=").concat(o.CityName, "&ac=").concat(G, "&acn=").concat(n.CityName, "&dt=").concat(c.selfData.RbcDate, "&at=").concat(c.selfData.RbackDate, "&an=").concat(s.RselectACBArr[0], "&cn=").concat(s.RselectACBArr[1], "&baby=").concat(s.RselectACBArr[2], "&cabin=").concat(l, "&refId=").concat(s.wxrefid, "&dcpn=").concat(o.PortName || "-", "&dcp=").concat(o.PortCode || "-", "&acpn=").concat(n.PortName || "-", "&acp=").concat(n.PortCode || "-").concat(H, "&fromcitytype=").concat(1 == o.type ? 0 : 1, "&hasfx=&innerRefid=").concat(c.innerRefid, "&dcna=").concat(o.CountryName || "", "&acna=").concat(n.CountryName || "", "&nametype=").concat(j, "&thirdMemberId=").concat(Y || "", "&refid=").concat(z || ""), wx.navigateTo({
              url: "/page/iflight/flightList/pages/roundTrip/roundTrip" + K
            }), 2 != a && c.flightSearchHistoryAdd();
          case 35:
            t.next = 38;
            break;
          case 37:
            wx.showModal({
              title: "温馨提示",
              content: "出发城市和到达城市不能相同",
              showCancel: !1
            });
          case 38:
          case "end":
            return t.stop()
        }
      }), t)
    }))))
  },
  searchFlightBlur: function(t, a) {
    var e = this.data,
      i = e.flightActive,
      c = e.goCity,
      o = e.backCity,
      n = e.IgoCity,
      r = e.IbackCity,
      s = e.RgoCity,
      h = e.RbackCity,
      l = (e.children, e.baby, e.selectACBArr, e.wxrefid, this.selfData),
      d = l.bcDate,
      y = l.IbcDate,
      g = l.RbcDate,
      C = l.RbackDate,
      f = {
        0: c,
        1: n,
        4: s
      } [i] || c,
      m = {
        0: o,
        1: r,
        4: h
      } [i] || o,
      u = [4, 5, 7, 8].indexOf(Number(m.nameType)) >= 0,
      b = {
        0: d,
        1: y,
        4: g
      } [i],
      D = {
        0: d,
        1: y,
        4: C
      } [i];
    if (u && this.searchFlightaggreco(f, m, a, b, D)) return !0
  },
  searchFlightaggreco: function(t, a, e, i, c) {
    var o = encodeURIComponent;
    if (this.searchCountryBlur(t, a, e)) return !0;
    var n = [{
        code: 8 == Number(t.nameType) ? t.tagId : t.CityCodeReal || t.CityCode || t.PortCode,
        name: t.CityName,
        nameType: t.nameType
      }],
      r = [{
        code: 8 == Number(a.nameType) ? a.tagId : a.CityCodeReal || a.CityCode || a.PortCode,
        name: a.CityName,
        nameType: a.nameType
      }],
      s = a.applyScene || 3,
      h = a.applyEntrance || 2,
      l = {
        originList: o(JSON.stringify(n)),
        destList: o(JSON.stringify(r)),
        startDate: i,
        endDate: c,
        applyScene: s,
        applyEntrance: h,
        refid: 1 == a.fromSearch ? "2000191605" : "2000191604",
        platcode: 852
      };
    "66fffeeb77d248f6a406879327ef74b3" == a.tagId && (l.refid = "2000183033");
    var d = "https://wx.17u.cn/flightaggreco/index?".concat(Object.keys(l).map((function(t) {
      return "".concat(t, "=").concat(l[t])
    })).join("&"));
    return wx.navigateTo({
      url: "/page/home/webview/webview?needwrap=1&src=".concat(o(d))
    }), 2 != e && this.flightSearchHistoryAdd(), !0
  },
  searchCountryBlur: function(t, a, e) {
    var i = encodeURIComponent;
    if ([5, 8].includes(Number(a.nameType)) && 1 == a.countryValid) {
      var c = {
          countryId: a.CityCodeReal || a.CityCode,
          countryName: a.CountryName,
          depCity: t.CityName,
          depCode: (1 == t.type ? t.CityCode : "") || t.CityCodeReal || t.CityCode || t.PortCode || "",
          depNameType: t.nameType,
          arrCity: a.CityName,
          refid: 2000191605
        },
        o = "".concat("https://wx.17u.cn/flightaggreco/country", "?").concat(Object.keys(c).map((function(t) {
          return "".concat(t, "=").concat(c[t])
        })).join("&"));
      return wx.navigateTo({
        url: "/page/home/webview/webview?needwrap=1&src=".concat(i(o))
      }), 2 != e && this.flightSearchHistoryAdd(), !0
    }
    return !1
  },
  searchFlightMoreCity: function() {
    var t = this.data,
      a = t.flightActive,
      e = t.goCitys,
      i = t.backCitys,
      c = t.IgoCitys,
      o = t.IbackCitys,
      n = this.selfData,
      s = n.bcDate,
      h = n.IbcDate,
      l = {},
      d = function(t) {
        return t.map((function(t) {
          return {
            cc: r.flightVm.cityCode(t),
            ac: r.flightVm.cityCode(t),
            ct: r.flightVm.isIFlight(t) ? 1 : 0,
            cn: t.CityName || ""
          }
        }))
      },
      y = function(t) {
        return encodeURIComponent(JSON.stringify(t))
      };
    l = 0 == a ? {
      orig: d(e),
      dest: d(i),
      date: s,
      pass: [{
        type: "ADT",
        count: 1
      }]
    } : {
      orig: d(c),
      dest: d(o),
      date: h,
      pass: [{
        type: "ADT",
        count: 1
      }]
    };
    var g = [],
      C = [],
      f = [],
      m = [];
    l.orig.forEach((function(t) {
      g.push(t.cn), C.push(t.cc)
    })), l.dest.forEach((function(t) {
      f.push(t.cn), m.push(t.cc)
    })), l.orig = y(l.orig), l.dest = y(l.dest), l.pass = y(l.pass);
    var u = "https://wx.17u.cn/multisearch/index?".concat(wx.tcUtil.JsonToQuery(l));
    u = "/page/home/webview/webview?src=".concat(encodeURIComponent(u)), wx.navigateTo({
      url: u
    });
    var b = 0 == a ? "国内查询" : "国际查询";
    r.commonVm.ubtEvent("", "机票", b, "^多OD查询^出发城市:".concat(g.join("/"), "^到达城市:").concat(f.join("/"), "^出发日期:").concat(l.date, "^成人:1^舱等:^出发城市三字码:").concat(C.join("/"), "^到达城市三字码:").concat(m.join("/"), "^"))
  },
  isSearchFlightMoreCity: function(t) {
    var a = (t || this.data).flightActive,
      e = this.data,
      i = e.moreFlightCity,
      c = e.goCitys,
      o = e.backCitys,
      n = e.IgoCitys,
      r = e.IbackCitys;
    return !(!i || 0 != a || !(c.length > 1 || o.length > 1)) || !(!i || 1 != a || !(n.length > 1 || r.length > 1))
  },
  previousSearch: function() {
    var t = this.data,
      a = 4 == t.flightActive ? "R" : "I",
      e = 4 == t.flightActive ? "R" : "";
    0 == t.flightActive && (a = "", e = "GAT"), (0, l.ifPreload)({
      tt: 4 == t.flightActive ? 1 : 0,
      dc: t[a + "goCity"].CityCode,
      ac: t[a + "backCity"].CityCode,
      dcn: t[a + "goCity"].CityName,
      acn: t[a + "backCity"].CityName,
      dt: this.selfData[a + "bcDate"],
      at: 4 == t.flightActive ? this.selfData.RbackDate : "1900-01-01",
      cabin: this.selfData[e + "cabinLetter"],
      an: t[e + "selectACBArr"][0],
      cn: t[e + "selectACBArr"][1],
      baby: t[e + "selectACBArr"][2]
    })
  },
  previousflightSearch: function() {
    if (this.getIsFightGAT()) this.previousSearch();
    else {
      var t = this.data,
        e = this.data,
        i = e.goCity,
        c = e.backCity,
        o = R(i).city,
        r = R(c).city;
      if (!(0 != i.nameType && 2 != i.nameType || 0 != c.nameType && 2 != c.nameType)) {
        var s, h, l = a(t.GATselectACBArr, 3),
          y = l[0],
          g = l[1],
          C = l[2];
        s = g > 0 && C > 0 ? 3 : 0 == g && C > 0 ? 2 : g > 0 && 0 == C ? 1 : 0, h = {
          an: y,
          cn: g,
          baby: C
        }, (0, d.fPreload)(n({
          Departure: t.goCity.CityCode,
          Arrival: t.backCity.CityCode,
          DepartureCityCode: t.goCity.CityCodeReal,
          ArrivalCityCode: t.backCity.CityCodeReal,
          DepartureName: decodeURIComponent(o),
          ArrivalName: decodeURIComponent(r),
          DepartureDate: this.selfData.bcDate,
          IsBaby: s,
          HasAirPort: "".concat(null == t.goCity.countAirport ? "-" : t.goCity.countAirport, ",").concat(null == t.backCity.countAirport ? "-" : t.backCity.countAirport),
          NameType: "".concat(null == t.goCity.nameType ? "-" : t.goCity.nameType, ",").concat(null == t.backCity.nameType ? "-" : t.backCity.nameType),
          cabin: this.data.kindIndex || 0
        }, h))
      }
    }
  },
  getRecommendReturn: function(t) {
    r.commonVm.execSubFn("getRecommendPrice", t)
  },
  clearBackDFlight: function() {
    var t = this.data,
      a = r.flightVm.isGAT(t.RgoCity),
      e = r.flightVm.isGAT(t.RbackCity),
      i = a && e || a && 0 != t.RbackCity.type || e && 0 != t.RgoCity.type;
    this.setFlight({
      currentTarget: {
        dataset: {
          index: 0 == this.data.RCityType || i ? 1 : 5
        }
      }
    }), f.ev(b, "2000", "返程日期关闭按钮", "^操作：点击^实验版本:A", A, "机票")
  },
  showBabyTipHandler: function() {
    T("新国内婴幼须知", "类型:点击^路线:" + (0 == this.data.flightActive ? "单程" : 3 == this.data.flightActive ? "多程" : "往返")), I("国内搜索", "0_4", "查看婴幼须知", "0_4_9", "查看婴幼须知"), wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/fwx/wechat/booknotice")
    })
  },
  getStartCityTime: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
      a = this;
    r.mFlightVm.flightStartDate = "";
    var e = this.data.goCity,
      i = this.data.backCity,
      c = this.selfData.bcDate,
      o = "",
      n = "",
      s = "";
    try {
      var h = r.mFlightVm.storage.trackList || [];
      e = h[t].start, i = h[t].end, c = h[t].date.value
    } catch (t) {}
    try {
      n = k.newSFlightStartCity[0], s = k.newSFlightEndCity[0], o = this.selfData.sFlightDateInfo.startAndEndDate[0]
    } catch (t) {}
    var l = {
        0: this.selfData.bcDate,
        1: this.selfData.IbcDate,
        2: o,
        3: c,
        4: this.selfData.RbcDate
      } [this.data.flightActive + ""] || this.selfData.bcDate,
      d = {
        0: this.data.goCity,
        1: this.data.IgoCity,
        2: n,
        3: e,
        4: this.data.RgoCity
      } [this.data.flightActive + ""] || this.data.goCity,
      y = {
        0: this.data.backCity,
        1: this.data.IbackCity,
        2: s,
        3: i,
        4: this.data.RbackCity
      } [this.data.flightActive + ""] || this.data.backCity;
    (d.cityCode || d.CityCode || d.code) && (v = "", r.commonVm.requestData({
      canDowngrade: !0,
      pagePath: "page/home/index/index",
      url: "https://wx.17u.cn/homemarketapi/flightsearch/queryavailabletime",
      method: "POST",
      timeout: 8e3,
      data: {
        queryType: 0,
        dateTime: l,
        departureCityCode: d.cityCode || d.CityCode || d.code,
        arrivalCityCode: y.cityCode || y.CityCode || y.code
      },
      success: function(e) {
        if ("string" == typeof(e = (e.data || {}).Data || {}) && (e = JSON.parse(e)), e && e.RemoteTime) {
          var i = new Date(Date.parse(e.RemoteTime.replace(/-/g, "/")));
          i.setHours(0, 0, 0, 0), v = u.format(i, "yyyy-MM-dd"), r.mFlightVm.flightStartDate = v, r.mFlightVm["moreflightDate".concat(t)] = v, i.getTime() > new Date(l.replace(/-/g, "/")).getTime() && (0 == a.data.flightActive ? (a.selfData.bcDate = v, a.setState({
            sDTime: u.format(i, "MM月dd日"),
            sDTimeFull: v,
            nDay: u.nearDay(v)
          })) : 1 == a.data.flightActive ? (a.selfData.IbcDate = v, a.setState({
            IsDTime: u.format(i, "MM月dd日"),
            IsDTimeFull: v,
            InDay: u.nearDay(v)
          })) : 2 == a.data.flightActive ? r.flightVm.setsFlightDate && r.flightVm.setsFlightDate(1) : 3 == a.data.flightActive ? r.flightVm.setMoreFlightDate && r.flightVm.setMoreFlightDate([], t) : 4 == a.data.flightActive && (a.selfData.RbcDate = v, a.setState({
            RsDTime: u.format(i, "MM月dd日"),
            RsDTimeFull: v,
            RnDay: u.nearDay(v)
          }))), a.getEndCityTime()
        }
      }
    }))
  },
  getEndCityTime: function(t) {},
  wisdomtravelcross: function() {
    var t = this.data.flightActive;
    wx.showModal({
      title: "温馨提示",
      content: "两个城市均没有机场，请尝试查询其他城市",
      showCancel: !1,
      success: function(a) {
        T(0 === t ? "国内查询" : "国际查询", "类型:确定")
      }
    })
  },
  setFlightDateTips: function() {
    var t = this;
    if (1 == this.data.active && 0 == this.data.flightActive) {
      var a, e, i, c, o, n = parseInt(r._wx.getStorageSync("serverTimeDiff"), 10) || 0;
      a = new Date(Date.now() + n), e = Math.abs(n || 0) / 1e3 / 60 > 30, i = a.getHours() >= 0 && a.getHours() <= 2, c = t.data.flightIsHideDateTips, o = t.data.flightDateTips, e && (o = "出发时间为中国当地时间"), i && (o = "今天是".concat(a.getMonth() + 1, "月").concat(a.getDate(), "日，请注意预订日期哦")), c && (o = ""), o && !w && (w = setTimeout((function() {
        c = !0
      }), 1e4)), e == t.data.flightIsoutland && i == t.data.flightIszero && c == t.data.flightIsHideDateTips && o == t.data.flightDateTips || t.setState({
        flightIsoutland: e,
        flightIszero: i,
        flightIsHideDateTips: c,
        flightDateTips: o
      })
    }
  },
  hideFlightDateTips: function() {
    1 == this.data.active && 0 == this.data.flightActive && this.setState({
      flightIsHideDateTips: !0
    })
  },
  setIFlightNumTipLayer: function() {
    var t = "";
    return function() {
      1 == this.data.active && 1 == this.data.flightActive && (t || (t = setTimeout((function() {}), 2e4)))
    }
  }(),
  setIFlightNumTips: function(t, a) {
    2 != a && 1 != this.data.iFlightNumTips && (t && t.currentTarget && (a = 1), this.setState({
      iFlightNumTips: a
    }), 1 == a && f.ev(b, "2000", "多人定，享优惠", "操作：点击^", A, "机票"), 2 == a && (k.iFlightNumTips = 2, r.flightVm.methods.setStorage()))
  },
  setflightNumTips: function() {
    this.setState({
      flightNumTips: 1
    }), f.ev(b, "2000", "多人定，享优惠", "操作：点击^", A, "机票")
  },
  flightBookUrlIsH5: {},
  vipTips: function() {
    var t = this,
      a = this;
    1 == this.data.active && r.commonVm.ajax4({
      apis: [{
        method: "flight_showphone"
      }, {
        method: "flight_h5internatpageswitch"
      }, {
        method: "flight_dh5downgrade"
      }],
      complete: function(e) {
        var i = e.data,
          c = wx.tcUtil,
          o = c.get(i, "Data.flight_showphone") ? 2 : 3;
        g.globalData.flight.flightBookPhone = o, a.setState({
          flightBookPhone: o
        }), t.flightBookUrlIsH5 = {
          iFlight: c.get(i, "Data.flight_h5internatpageswitch"),
          flightUrl: c.get(i, "Data.flight_dh5downgrade.DH5PageUrl") || "",
          flightUrl2: c.get(i, "Data.flight_dh5downgrade.BH5PageUrl") || "",
          flight: c.get(i, "Data.flight_dh5downgrade.IsDowngrade")
        }
      }
    })
  },
  getFlightRed: function() {
    r.commonVm.execSubFn("getFlightRed")
  },
  setSFlightStartCity: function(t) {
    var a = t || {},
      e = a.cities,
      i = a.dateInfo,
      c = this.selectComponent("#sflight_block");
    c && c.getCityTab && e && e.length > 0 && (0 == c.getCityTab() ? (this.setState({
      sFlightStartCity: e
    }), k.newSFlightStartCity = e || []) : (this.setState({
      sFlightEndCity: e
    }), k.newSFlightEndCity = e || []), this.getFlightRed(), r.flightVm.methods.setStorage(), this.selfData.sFlightDateInfo && 0 == this.selfData.sFlightDateInfo.type && this.getStartCityTime(), this.tabShowEvent(), f.ev("/page/home/index/index", "2000", "特价机票-搜索", "^曝光^类型:城市选择^", A, "机票"), this.FlightHot()), i && (this.selfData.sFlightDateInfo = i, r.flightVm.setsFlightDate && r.flightVm.setsFlightDate(0, i), f.ev("/page/home/index/index", "2000", "特价机票-搜索", "^曝光^类型:日期选择^", A, "机票"))
  },
  refreshsFlightInfo: function() {
    var t = k.newSFlightStartCity,
      a = k.newSFlightEndCity;
    this.setState({
      sFlightStartCity: t,
      sFlightEndCity: a
    }), this.FlightHot()
  },
  setFlightCabin: function() {
    this.isSearchFlightMoreCity() && 1 == this.data.kindIndex && this.setChooseCabin(0)
  },
  changeTabReturn: function(t) {
    if (!this.isSearchFlightMoreCity()) {
      var a, e, i, c, o = {},
        n = {},
        s = "",
        h = "",
        l = "",
        d = "",
        y = this.data,
        g = y.RselectACBArr,
        C = y.Rchildren,
        f = y.Rbaby,
        m = y.RshowNotice,
        b = t;
      0 == t ? (o = JSON.parse(JSON.stringify(this.data.goCity)), n = JSON.parse(JSON.stringify(this.data.backCity)), s = this.selfData.bcDate, h = this.data.sDTime, l = this.data.sDTimeFull, d = this.data.nDay, this.getIsFightGAT() ? (g = this.data.GATselectACBArr, b = 1) : (g = this.data.GATselectACBArr, m = this.data.showNotice), T("国内乘机人选择", "类型:曝光^实验号:^实验结果:^路线:往返")) : (o = JSON.parse(JSON.stringify(this.data.IgoCity)), n = JSON.parse(JSON.stringify(this.data.IbackCity)), s = this.selfData.IbcDate, h = this.data.IsDTime, l = this.data.IsDTimeFull, d = this.data.InDay, g = this.data.selectACBArr);
      var D = u.addDay(4, u.parseDate(s));
      if (this.selfData.RbackDate) {
        var p = u.parseDate(this.selfData.RbackDate),
          v = (p - u.parseDate(s)) / 864e5;
        if (p > u.parseDate(s) && v < 90) D = u.addDay(0, p);
        else {
          var A = (p - u.parseDate(this.selfData.RbcDate)) / 864e5;
          D = u.addDay(A, u.parseDate(s))
        }
      }
      a = D.day, e = u.format(D.date, "MM月dd日"), i = u.format(D.date, "yyyy-MM-dd"), c = u.nearDay(D.day), this.selfData.RbcDate = s, this.selfData.RbackDate = a, this.setState({
        RgoCity: o,
        RbackCity: n,
        RsDTime: h,
        RsDTimeFull: l,
        RnDay: d,
        RbackTime: e,
        RbackTimeFull: i,
        RbackDay: c,
        RCityType: b,
        RselectACBArr: g,
        Rchildren: C,
        Rbaby: f,
        RshowNotice: m
      }), r.flightVm.setStorage({
        RgoCity: o,
        RbackCity: n,
        RCityType: b,
        RbcDate: s,
        RbackDate: a
      })
    }
  },
  changeTabFromReturn: function() {
    var t = this.data,
      a = r.flightVm.isGAT(t.RgoCity),
      e = r.flightVm.isGAT(t.RbackCity),
      i = a && e || a && 0 != t.RbackCity.type || e && 0 != t.RgoCity.type,
      c = 0 == t.RCityType || i ? 0 : 1;
    if (!this.isSearchFlightMoreCity({
        flightActive: c
      }))
      if (0 == t.RCityType || i) {
        this.selfData.bcDate = this.selfData.RbcDate;
        var o;
        this.setState({
          goCity: t.RgoCity,
          backCity: t.RbackCity,
          sDTime: t.RsDTime,
          sDTimeFull: t.RsDTimeFull,
          nDay: t.RnDay
        }), o = {
          goCity: t.RgoCity,
          backCity: t.RbackCity,
          bcDate: this.selfData.RbcDate
        }, i ? this.setState({
          GATselectACBArr: t.RselectACBArr
        }) : (this.setState({
          showNotice: t.RshowNotice
        }), this.setState({
          GATselectACBArr: t.RselectACBArr
        }), T("国内乘机人选择", "类型:曝光^实验号:^实验结果:^路线:单程")), r.flightVm.setStorage(o)
      } else this.selfData.IbcDate = this.selfData.RbcDate, this.setState({
        IgoCity: t.RgoCity,
        IbackCity: t.RbackCity,
        IsDTime: t.RsDTime,
        IsDTimeFull: t.RsDTimeFull,
        InDay: t.RnDay,
        selectACBArr: t.RselectACBArr
      }), r.flightVm.setStorage({
        IgoCity: t.RgoCity,
        IbackCity: t.RbackCity,
        IbcDate: this.selfData.RbcDate
      })
  },
  listSetReturnDate: function(t) {
    var a = u.format(t.goDate, "MM月dd日"),
      e = u.format(t.goDate, "yyyy-MM-dd"),
      i = u.nearDay(t.goDate),
      c = u.format(t.backDate, "MM月dd日"),
      o = u.format(t.backDate, "yyyy-MM-dd"),
      n = u.nearDay(t.backDate);
    this.selfData.RbcDate = t.goDate, this.selfData.RbackDate = t.backDate, this.setState({
      RsDTime: a,
      RsDTimeFull: e,
      RnDay: i,
      RbackTime: c,
      RbackTimeFull: o,
      RbackDay: n
    }), this.getEndCityTime()
  },
  flightSearchHistoryAdd: function() {
    r.commonVm.execSubFn("flightSearchHistoryAddInfo")
  },
  FlightHot: function() {
    var t = this;
    3 == this.data.flightActive ? r.commonVm.mitt.once("mflight_init", (function() {
      var a = t.data,
        e = a.active,
        i = a.flightActive;
      1 == e && 3 == i && t._flightHot()
    }), !0) : this._flightHot()
  },
  _flightHot: function() {
    r.commonVm.execSubFn("_flightHotModule")
  },
  clickSecondTabByDynamic: function(t) {
    var a = t.detail,
      e = a.index,
      i = a.item.tabName;
    this.clickSecondTab({
      currentTarget: {
        dataset: {
          index: e,
          name: i
        }
      }
    })
  },
  clickSecondTab: function(t) {
    var a = this,
      e = t.currentTarget.dataset,
      i = e.index,
      c = e.name,
      o = this.data.fTabsActive;
    if (i != o) {
      T("tab切换", "tab层级:二级^切换前:".concat(this.data.fTabs[o].tabName, "^切换后:").concat(c)), this.setState({
        fTabsActive: i
      });
      var n = (this.data.fTabs[i] || {}).tabCode || "",
        r = g.globalData.locationInfo || {};
      this.data.fTabs.forEach((function(t, e) {
        if (e == i && ["zhuanxianjin", "zhaoyouhui", "xingcheng", "songhaoli", "faxianzhilv", "huahuaka"].includes(t.tabCode)) {
          var c = t.tabName || "",
            o = t.tabMark;
          T("页面曝光", "二级tab:".concat(c, "^角标:").concat(o ? "1" : "0", "^三级tab:^三级tabcode:^定位城市:").concat(r.Name || "", "^定位城市ID:").concat(r.Id || "", "^tabAB:").concat(a.data.flightABTab["20250610_Home_tab"] || "Z"))
        }
      })), ["zhuanxianjin", "zhaoyouhui", "xingcheng", "dingjipiao", "songhaoli", "faxianzhilv", "huahuaka"].includes(n) && this.setState({
        flightShowTaxiCard: !1
      })
    }
  },
  getTabInfoData: function() {
    return i(e().mark((function t() {
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            r.commonVm.execSubFn("getFlightTabsData");
          case 1:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  getFlightTabsData: function() {
    var t = this;
    return i(e().mark((function a() {
      var i, c, o, n, r, s, h, l, d, y, C, f, m, u;
      return e().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return a.next = 2, t.getTabData(20);
          case 2:
            if (null != (i = a.sent) && i.Data) {
              a.next = 5;
              break
            }
            return a.abrupt("return");
          case 5:
            if (c = wx.tcUtil.get(i, "Data.tabdata.tabs", []), o = wx.tcUtil.get(i, "Data.tabdata.abList", {}), c.length) {
              a.next = 8;
              break
            }
            return a.abrupt("return");
          case 8:
            n = g.globalData.locationInfo || {};
            try {
              s = c.find((function(t) {
                return "jiesongji" === t.tabCode
              })), h = (null == s || null === (r = s.subItems) || void 0 === r ? void 0 : r.map((function(t) {
                return t.tabName
              })).join(",")) || "", l = c.map((function(t) {
                return t.tabName
              })).join(","), T("二级tab曝光", "二级tab名称:".concat(l, "^角标:^三级tab名称:").concat(h, "^定位城市:").concat(n.Name || "", "^定位城市ID:").concat(n.Id || "", "^tabAB:").concat(o["20250610_Home_tab"])), d = c.find((function(t) {
                return "dingjipiao" === t.tabCode
              })), t.flightCarEvent(d, o)
            } catch (t) {}
            if (!(c.length < 2)) {
              a.next = 12;
              break
            }
            return a.abrupt("return");
          case 12:
            return y = {}, c.forEach((function(t, a) {
              null != t.tabCode && void 0 === y[t.tabCode] && (y[t.tabCode] = a)
            })), C = function(t) {
              var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
              return void 0 !== y[t] ? y[t] : a
            }, f = c.length, m = new Set(["xingcheng", "zhuanxianjin", "zhaoyouhui", "songhaoli", "faxianzhilv", "huahuaka"]), u = c, a.next = 18, t.getFlightSubPackage();
          case 18:
            if (a.t0 = a.sent, a.t0) {
              a.next = 21;
              break
            }
            u = c.filter((function(t) {
              return !m.has(t.tabCode)
            }));
          case 21:
            t.setData({
              fTabs: u,
              flightTabIndex: C("dingjipiao"),
              carTabIndex: C("jiesongji"),
              flightABTab: o,
              enableTabScrolls: f > 4,
              flightTripIndex: C("xingcheng"),
              cashIndex: C("zhuanxianjin"),
              discountIndex: C("zhaoyouhui"),
              rentalCarIndex: C("zuche"),
              rentalCarNewIndex: C("zuchenew"),
              taxiIndex: C("dache"),
              giftIndex: C("songhaoli"),
              fassionIndex: C("faxianzhilv"),
              swiperCardIndex: C("huahuaka")
            });
          case 22:
          case "end":
            return a.stop()
        }
      }), a)
    })))()
  },
  getABResult: function(t) {
    return new Promise((function(a) {
      D.getAbTesting([t], (function(e) {
        var i = e[t] || "Z";
        a(i)
      }))
    }))
  },
  getFlightSubPackage: function() {
    return new Promise((function(t) {
      wx.tcfw.requireAsync({
        path: "/page/flightcommon/hometab/pages/index/index.js",
        priority: 1
      }).then((function() {
        t(!0)
      })).catch((function(a) {
        t(!1)
      }))
    }))
  },
  flightCarEvent: function(t, a) {
    try {
      var e = g.globalData.locationInfo || {},
        i = t || this.data.fTabs[this.data.flightTabIndex],
        c = {
          0: "国内",
          1: "国际",
          2: "特价",
          3: "多程",
          4: "往返"
        } [this.data.flightActive],
        o = i.subItems.length > 0 && i.subItems.filter((function(t) {
          return t.tabName == c
        }))[0].tabCode || "";
      T("页面曝光", "二级tab:订机票^角标:".concat(i.tabMark ? "1" : "0", "^三级tab:").concat(c, "^三级tabcode:").concat(o, "^定位城市:").concat(e.Name || "", "^定位城市ID:").concat(e.Id || "", "^tabAB:").concat(a["20250610_Home_tab"] || "Z"))
    } catch (t) {}
  },
  applyTeamTicket: function(t) {
    var a = this.data,
      e = a.IgoCity,
      i = a.IbackCity,
      c = t.detail.arr,
      o = {
        travelType: "0",
        departureCity: e.ShowName,
        arrivalCity: i.ShowName,
        departureDate: this.selfData.IbcDate,
        cabin: this.data.cabinLetter,
        adult: c[0],
        child: c[1],
        baby: c[2],
        position: "首页"
      },
      n = "https://wx.17u.cn/wxiflight/groupTicket.html?".concat(Object.keys(o).map((function(t) {
        return "".concat(t, "=").concat(o[t])
      })).join("&"));
    wx.navigateTo({
      url: "/page/home/webview/webview?src=".concat(encodeURIComponent(n), "&needwrap=1")
    })
  },
  showCard: function() {},
  getFlightUnpaidOrder: function() {
    [0, 1].includes(this.data.flightActive) ? r.commonVm.execSubFn("getUnpaidOrder", {
      active: 1
    }) : this.setState({
      showFlightAd: !0,
      travelUnpaidFlag: !0,
      showTopUnpaid: !1
    })
  },
  setFMulTabs: function(t) {
    var a = t.detail,
      e = a.curRenderTabIndex,
      i = a.opeId,
      c = a.curJsTabIndex,
      o = this.data.fcurRenderTabIndex;
    this.setState({
      _fusecarActive: c,
      opeId: i,
      fcurRenderTabIndex: e
    });
    var n = this.data,
      r = n.active,
      s = n.trainActive,
      h = n.flightActive,
      l = n.busActive,
      d = n.hotelActive,
      y = n.sceneryActive,
      g = n.fTabsActive,
      C = n.carTabIndex,
      m = n.fTabs,
      u = n.flightABTab,
      D = n.rentalCarIndex,
      p = n.rentalCarNewIndex,
      v = n.taxiIndex,
      T = {
        active: r,
        trainActive: s,
        flightActive: h,
        busActive: l,
        hotelActive: d,
        sceneryActive: y,
        fTabsActive: g,
        _fusecarActive: c,
        opeId: i,
        showTabsCar: g == C || g == D || g == p || g == v,
        curJsTabIndex: c
      };
    this.getOpeicon(T);
    try {
      var I, k, R = m[g].subItems || [];
      if (0 == R.length) return;
      var S = getApp().globalData.locationInfo || {},
        w = m[g].tabName || "",
        x = m[g].tabMark || "",
        F = null === (I = R[e]) || void 0 === I ? void 0 : I.tabName,
        N = null === (k = R[e]) || void 0 === k ? void 0 : k.tabCode,
        M = u && u["20250610_Home_tab"] || "Z";
      if (this.setState({
          flightShowTaxiCard: "dache" == N
        }), o) {
        var _, P = (null === (_ = R[o]) || void 0 === _ ? void 0 : _.tabName) || "";
        f.ev(b, "2000", "tab切换", "^tab层级:三级^切换前:".concat(P, "^切换后:").concat(F, "^"), A, "机票")
      }
      f.ev(b, "2000", "页面曝光", "二级tab:".concat(w, "^角标:").concat(x ? "1" : "0", "^三级tab:").concat(F, "^三级tabcode:").concat(N, "^定位城市:").concat(S.Name || "", "^定位城市ID:").concat(S.Id || "", "^tabAB:").concat(M), A, "机票")
    } catch (t) {}
  },
  setFCrepromise: function(t) {
    var a = t.detail.car_servicepromise || {};
    this.setState({
      car_servicepromise: a
    })
  },
  goFlightAbout: function() {
    wx.homeUtil.navigateTo({
      url: "https://wx.17u.cn/pub/page/about#page_img/3_1,3_2/%E8%8B%8F%E5%B7%9E%E7%A8%8B%E4%BC%9A%E7%8E%A9%E5%9B%BD%E9%99%85%E6%97%85%E8%A1%8C%E7%A4%BE%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8"
    })
  },
  mapRtodRecommendCity: function(t, a, e) {
    var i = a ? t.departureCityCode : t.arrivalCityCode,
      c = a ? t.departureCity : t.arrivalCity,
      o = a ? t.departureAirportCode : t.arrivalAirportCode,
      n = a ? t.departureAirport : t.arrivalAirport,
      s = a ? t.departureNameType : t.arrivalNameType,
      h = 0 === s || "0" === s ? "0" : null != s && "" !== s ? String(s) : "",
      l = {
        0: 1,
        1: 0,
        2: 1,
        3: 0,
        4: 1,
        5: 0,
        7: 0,
        8: 1
      },
      d = 7 === e ? 0 : 1;
    "" !== h && null != l[h] && (d = l[h]);
    var y = {
      CityCode: i || "",
      CityCodeReal: i || "",
      CityId: "",
      CityName: c || "",
      CountryName: "",
      DuplicateFlag: "",
      PortCode: o || "",
      PortName: n || "",
      ShowName: c || "",
      applyEntrance: "",
      applyScene: "",
      countAirport: "",
      nameType: h,
      odSource: "rtodRecommend",
      type: d
    };
    return r.flightVm.isGAT(y) && (y.nameType = "1", y.type = 0), y
  },
  isRtodOdFromRecommend: function(t, a) {
    return t && "rtodRecommend" === t.odSource || a && "rtodRecommend" === a.odSource
  },
  hasDomesticOd: function() {
    var t = function(t) {
        return t && (t.CityCode || t.CityName)
      },
      a = this.data.goCity || k.goCity,
      e = this.data.backCity || k.backCity;
    return t(a) && t(e)
  },
  ensureDomesticOdDefault: function() {
    this.hasDomesticOd() || (k.goCity && (k.goCity.CityCode || k.goCity.CityName) ? this.nextHome() : this.defaultOD())
  },
  isMainSearchSkippedToday: function() {
    var t = wx.tcDate().format("YYYYMMDD");
    return k.rtodRecommendSkipDate === t
  },
  getCachedMainSearchOdOptions: function() {
    var t = function(t) {
      return t && (t.CityCode || t.CityName)
    };
    if (1 === k.mainSearchFlightActive && t(k.IgoCity) && t(k.IbackCity)) {
      var a = k.IbcDate;
      return a ? (this.selfData.IbcDate = a, {
        flightActive: 1,
        IgoCity: k.IgoCity,
        IbackCity: k.IbackCity,
        IsDTime: u.format(u.parseDate(a), "MM月dd日"),
        IsDTimeFull: a,
        InDay: u.nearDay(a)
      }) : null
    }
    if (t(k.goCity) && t(k.backCity)) {
      var e = k.bcDate;
      return e ? (this.selfData.bcDate = e, {
        goCity: k.goCity,
        backCity: k.backCity,
        sDTime: u.format(u.parseDate(e), "MM月dd日"),
        sDTimeFull: e,
        nDay: u.nearDay(e)
      }) : null
    }
    return null
  },
  markMainSearchClicked: function() {
    var t = this.data,
      a = t.flightActive,
      e = t.goCity,
      i = t.backCity,
      c = t.IgoCity,
      o = t.IbackCity,
      n = 1 === a ? c : e,
      s = 1 === a ? o : i;
    if (this.isRtodOdFromRecommend(n, s)) {
      var h = wx.tcDate().format("YYYYMMDD");
      k.rtodRecommendSkipDate = h, k.mainSearchFlightActive = a;
      var l = {
        rtodRecommendSkipDate: h,
        mainSearchFlightActive: a
      };
      1 === a ? (k.IgoCity = c, k.IbackCity = o, k.IbcDate = this.selfData.IbcDate, Object.assign(l, {
        IgoCity: c,
        IbackCity: o,
        IbcDate: this.selfData.IbcDate
      })) : 0 === a && (k.goCity = e, k.backCity = i, k.bcDate = this.selfData.bcDate, Object.assign(l, {
        goCity: e,
        backCity: i,
        bcDate: this.selfData.bcDate
      })), r.flightVm.setStorage(l)
    }
  },
  normalizeRtodReturnDate: function(t) {
    if (!t) return t;
    var a = u.format(new Date, "yyyy-MM-dd");
    if (u.parseDate(t).getTime() < u.parseDate(a).getTime()) {
      var e = new Date;
      return e.setDate(e.getDate() + 1), u.format(e, "yyyy-MM-dd")
    }
    return t
  },
  applyRtodDepartureDate: function(t, a) {
    if (t) return 2 === a ? (this.selfData.bcDate = t, k.bcDate = t, this.setState({
      sDTime: u.format(u.parseDate(t), "MM月dd日"),
      sDTimeFull: u.format(u.parseDate(t), "yyyy-MM-dd"),
      nDay: u.nearDay(t)
    }), void r.flightVm.setStorage({
      bcDate: t
    })) : void(7 === a && (this.selfData.IbcDate = t, k.IbcDate = t, this.setState({
      IsDTime: u.format(u.parseDate(t), "MM月dd日"),
      IsDTimeFull: u.format(u.parseDate(t), "yyyy-MM-dd"),
      InDay: u.nearDay(t)
    }), r.flightVm.setStorage({
      IbcDate: t
    })))
  },
  buildRtodOdOptions: function(t, a, e) {
    var i = n({
        A: t.lowPriceDate,
        C: t.date,
        D: t.recPriceDate
      }, 7 == a ? {
        E: t.lowPriceDate2
      } : {}),
      c = null != i[e] ? i[e] : t.date;
    if (!(c = this.normalizeRtodReturnDate(c))) return null;
    this.applyRtodDepartureDate(c, a);
    var o = this.mapRtodRecommendCity(t, !0, a),
      s = this.mapRtodRecommendCity(t, !1, a);
    return 2 === a ? (k.goCity = o, k.backCity = s, r.flightVm.setStorage({
      goCity: o,
      backCity: s,
      bcDate: c
    }), {
      goCity: o,
      backCity: s,
      sDTime: u.format(u.parseDate(c), "MM月dd日"),
      sDTimeFull: u.format(u.parseDate(c), "yyyy-MM-dd"),
      nDay: u.nearDay(c)
    }) : 7 === a ? (k.IgoCity = o, k.IbackCity = s, r.flightVm.setStorage({
      IgoCity: o,
      IbackCity: s,
      IbcDate: c
    }), {
      IgoCity: o,
      IbackCity: s,
      flightActive: 1,
      IsDTime: u.format(u.parseDate(c), "MM月dd日"),
      IsDTimeFull: u.format(u.parseDate(c), "yyyy-MM-dd"),
      InDay: u.nearDay(c)
    }) : null
  },
  flightReturnRecommend: function() {
    var t = this,
      a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      e = a.fillOd,
      i = a.onComplete;
    this.isMainSearchSkippedToday() ? e && i && i(!1) : r.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/aggregator/index",
      data: {
        method: "flight_rtodrecommend",
        sceneId: 3
      },
      success: function(a) {
        var c = wx.tcUtil.get(a.data, "Data.flight_rtodrecommend") || {};
        if (c.abVersion) {
          var o = (c.abVersion || "").toUpperCase(),
            r = c.productId,
            s = 2 === r ? ["A", "C", "D"].includes(o) : 7 === r && ["A", "C", "D", "E"].includes(o);
          if (s ? c.odSource = "rtodRecommend" : c = {}, t.setData({
              rtodrecommend: c
            }), s) {
            var h = n({
                A: c.lowPriceDate,
                C: c.date,
                D: c.recPriceDate
              }, 7 == r ? {
                E: c.lowPriceDate2
              } : {}),
              l = null != h[o] ? h[o] : c.date;
            if (l && t.applyRtodDepartureDate(l, r), f.ev(b, "2000", "查询推荐", "^曝光^ab:".concat(o, "^路线类型:返程推荐^出发城市:").concat(c.departureCity, "^抵达城市:").concat(c.arrivalCity, "^出发日期:").concat(c.originDepartureTime, ",").concat(c.originArrivalTime, ",").concat(l, "^项目:").concat(2 == c.productId ? "国内" : "国际"), A, "机票"), e && c.departureCity && c.arrivalCity) {
              var d = t.buildRtodOdOptions(c, r, o);
              if (d) return t.nextHome(d), void(i && i(!0))
            }
          }
          e && i && i(!1)
        } else e && i && i(!1)
      },
      fail: function() {
        e && i && i(!1)
      }
    })
  }
});