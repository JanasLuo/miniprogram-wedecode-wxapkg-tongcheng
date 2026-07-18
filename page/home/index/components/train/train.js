var t = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../../../../@babel/runtime/helpers/typeof"),
  r = require("../../../../../@babel/runtime/helpers/objectSpread2");
require("../../../../../@babel/runtime/helpers/Objectentries");
var c = require("../../../../../@babel/runtime/helpers/slicedToArray"),
  o = (t(require("../../../../../util/regenerator-runtime")), t(require("../../../../../util/util")), t(require("../../../../../util/userInfo"))),
  s = t(require("../../../../../util/common")),
  d = t(require("../../../../../util/calendar")),
  u = require("../../../../hotelfw/js/nextTick"),
  l = require("../../util/index"),
  m = require("../../store/train"),
  v = require("../../store/index"),
  h = require("../../../../../util/reportAd.js"),
  f = getApp(),
  g = "/page/home/index/index",
  p = 2e3,
  y = "微信同程入口-首页-小程序",
  b = "火车票",
  T = {
    0: {
      codes: ["TRAIN", "huoche"]
    },
    1: {
      codes: ["SUBWAY", "ditie"]
    },
    2: {
      codes: ["CAR", "dachezuche", "shunfengche"],
      childType: 1
    },
    3: {
      codes: ["zhuanxianjin"]
    },
    4: {
      codes: ["xingcheng"]
    },
    5: {
      codes: ["mianfeifuwu"]
    },
    6: {
      codes: ["tieyoupiao"]
    },
    7: {
      codes: ["kaishouchaxun"]
    },
    8: {
      codes: ["zhaoyouhui"]
    },
    9: {
      codes: ["wodecheci"]
    },
    10: {
      codes: ["dache_zuche"],
      childType: 1
    },
    11: {
      codes: ["songhaoli"]
    },
    12: {
      codes: ["houbuyuce"]
    },
    13: {
      codes: ["gongjujuhe"],
      childType: 2
    },
    14: {
      codes: ["faxianzhilv"]
    },
    15: {
      codes: ["lichengqiandao"]
    }
  },
  S = Object.fromEntries(Object.entries(T).flatMap((function(t) {
    var e = c(t, 2),
      a = e[0];
    return e[1].codes.map((function(t) {
      return [t, parseInt(a)]
    }))
  }))),
  C = ["初始化", "出发城市", "到达城市", "互换", "历史", "出发日期"],
  x = ["请求中", "成功", "失败"],
  w = {},
  D = {
    flag: "h=1",
    defType: 1
  },
  A = "",
  N = {
    from: 1,
    net: 1
  },
  k = !1,
  I = !1,
  E = !1,
  B = "",
  _ = 0,
  j = m.vm.storage,
  L = j.trainTab,
  U = j.trainStartCity,
  M = j.trainEndCity,
  P = j.trainStartDate,
  R = j.btnSearchList,
  V = j.metroCityInfo;
Component({
  options: {
    virtualHost: !0
  },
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
    active: {
      type: Number,
      value: 0
    },
    trainActive: {
      type: Number,
      value: 0
    },
    trainMulActive: {
      type: Number,
      value: 0
    },
    is51: {
      type: Boolean,
      value: !1
    },
    wxrefid: {
      type: String,
      value: ""
    },
    trainHBInfo: {
      type: Object,
      value: {}
    },
    setActiveIndex: {
      type: Number,
      value: 0,
      observer: function(t) {
        this.init()
      }
    },
    homeLoadIndex: {
      type: Number,
      value: 0,
      observer: function(t) {
        E = !1, this.init()
      }
    },
    pullDownRefreshIndex: {
      type: Number,
      value: 0,
      observer: function(t) {
        this.onPullDownRefresh(t)
      }
    },
    scrollToLowerIndex: {
      type: Number,
      value: 0
    },
    showDiscoverToTop: {
      type: Boolean,
      value: !1
    },
    pageShowIndex: {
      type: Number,
      value: 0
    },
    selectACBArr: {
      type: Array,
      value: []
    },
    trainBtnLabel: {
      type: Object,
      value: {}
    },
    metroBtnLabel: {
      type: Object,
      value: {}
    }
  },
  data: {
    trainTab: L,
    portTabs: {},
    tabTypeMapping: Object.fromEntries(Object.entries(T).map((function(t) {
      var e = c(t, 2);
      return [e[0], {
        childType: e[1].childType || 0
      }]
    }))),
    relTabMapping: {},
    tabTransfer: {
      title: "tabName",
      index: "_index"
    },
    trainStartCity: U,
    trainEndCity: M,
    trainStartDate: P,
    metroCityInfo: V,
    btnSearchList: R,
    rotate: 0,
    cityMove: !1,
    onlyHighRail: 0,
    student: 0,
    isSelectPerson: !1,
    loctionInfo: {},
    loctionInfoStatus: 0,
    trainCityDate: {},
    showReduceBox: !1,
    reduceBoxText: "",
    showHb: !0,
    preSaleAB: ""
  },
  methods: {
    setState: u.setState,
    tcTrackEvent: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
        e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        i = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      n = n || y, a = a || b, s.default.newEv({
        pagename: g,
        productCode: p,
        label: t,
        value: e,
        category: n,
        action: a,
        immediately: i
      })
    },
    compareChildTabs: function(t, e) {
      var a;
      return (null === (a = T[t]) || void 0 === a ? void 0 : a.childType) === e
    },
    getLocationMsg: function() {
      var t = this.data.loctionInfo || {},
        e = t.cityName,
        a = void 0 === e ? "" : e,
        n = t.cityId,
        i = void 0 === n ? "" : n;
      return "定位城市:".concat(a, "^定位城市ID:").concat(i)
    },
    renderCityInspect: function(t, e) {
      var a = t || this.data.trainStartCity,
        n = e || this.data.trainEndCity;
      try {
        return "321" === (null == a ? void 0 : a.id) && "53" === (null == n ? void 0 : n.id) ? "兜底" : "缓存"
      } catch (t) {
        return "兜底"
      }
    },
    getTabName: function(t, e, a) {
      var n = this.data.portTabs,
        i = e.find((function(e) {
          return e._index == t
        })),
        r = (null == i ? void 0 : i.tabName) || "火车票",
        c = (null == i ? void 0 : i.tabCode) || "huoche",
        o = "",
        s = "",
        d = (Array.isArray(n[t]) ? n[t] : []).find((function(t) {
          return void 0 !== a ? t._index == a : t.selected
        }));
      return d && (o = d.tabName, s = d.tabCode), {
        tName: r,
        tCode: c,
        thirTName: o,
        thirTCode: s
      }
    },
    getBackendaAB: function(t) {
      return new Promise((function(e) {
        o.default.getUnionid((function(a) {
          v.commonVm.requestData({
            url: "https://wx.17u.cn/homemarketapi/tools/abtest",
            data: {
              ab: t,
              user: a
            },
            header: {
              debug: "true",
              token: "7auish1pJb8RfVZt"
            },
            method: "GET",
            canDomainDemotion: !0,
            timeout: 3e3,
            success: function(t) {
              var a = t.data,
                n = wx.tcUtil.get(a, "Data", "Z");
              e(n)
            },
            fail: function() {
              e("Z")
            }
          })
        }))
      }))
    },
    ensureOneSelected: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return Array.isArray(t) && 0 !== t.length ? t.some((function(t) {
        return !(null == t || !t.selected)
      })) ? t : t.map((function(t, e) {
        return r(r({}, t), {}, {
          selected: 0 === e
        })
      })) : []
    },
    selectOne: function() {
      for (var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], e = arguments.length > 1 ? arguments[1] : void 0, a = Array.isArray(t) ? t : [], n = a.find((function(t) {
          return !(null == t || !t.selected)
        })), i = "function" == typeof e ? e : function(t, a) {
          return a === e
        }, c = -1, o = 0; o < a.length; o++)
        if (i(a[o], o)) {
          c = o;
          break
        } var s = a.map((function(t, e) {
          return r(r({}, t), {}, {
            selected: e === c
          })
        })),
        d = (s = this.ensureOneSelected(s)).find((function(t) {
          return !(null == t || !t.selected)
        }));
      return {
        nextTabs: s,
        oldItem: n,
        newItem: d
      }
    },
    getServerNow: function() {
      return Date.now() + (l._wx.getStorageSync("serverTimeDiff") || 0)
    },
    parseRentalCarLocation: function(t) {
      var e, a, n = t || {},
        i = n.Id,
        r = n.nameShort,
        c = n.ShortName,
        o = n.Name,
        s = wx.tcUtil.get(t, "detail.address", ""),
        d = wx.tcUtil.get(t, "detail.address_reference.landmark_l2", {});
      return {
        cityId: i,
        cityName: r || c || o || "",
        longitude: (null === (e = d.location) || void 0 === e ? void 0 : e.lng) || "",
        latitude: (null === (a = d.location) || void 0 === a ? void 0 : a.lat) || "",
        poiName: d.title || "",
        address: s
      }
    },
    setStateAndStorage: function(t, e, a) {
      e && "object" == i(e) && !Array.isArray(e) && (t.setState(e, a), m.vm.setStorage(e))
    },
    init: function() {
      var t = this,
        e = this.data.active,
        a = m.vm.storage,
        n = a.metroCityInfo,
        i = a.trainTab,
        r = a.trainStartDate,
        c = a.btnSearchList,
        o = a.trainStartCity,
        s = a.trainEndCity;
      k = !1, I = !1, 0 !== e || E || (E = !0, v.hotelVm.trace("train_5"), this.setState({
        trainTab: i,
        metroCityInfo: n,
        trainStartCity: o,
        trainEndCity: s,
        btnSearchList: c
      }), this.getNewLogicDate(r, (function() {
        t.getTrainTab()
      })), this.getCommonTrainData(), this.setupRentalCarListener())
    },
    setupRentalCarListener: function() {
      var t = this;
      v.commonVm.mitt.off("train_rentalCar_once").once("train_rentalCar_once", (function(e) {
        t.setState({
          loctionInfoStatus: 1,
          loctionInfo: t.parseRentalCarLocation(e)
        }), t.getCityPass()
      }), !0)
    },
    getNewLogicDate: function(t, e) {
      var i = this;
      return n(a().mark((function n() {
        var r, c;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (!m.vm.storage.isValidDate) {
                a.next = 3;
                break
              }
              return a.abrupt("return", (i.setState({
                trainStartDate: t
              }), i.getTrainSearchTag(), void(e && e())));
            case 3:
              return a.next = 5, m.vm.getABfromKey("20251110_trainHomepageDate");
            case 5:
              "A" == (r = a.sent) && (c = i.getServerNow(), new Date(c).getHours() < 18 && (t = m.vm.getFormatDate(c))), i.setStateAndStorage(i, {
                trainStartDate: t
              }), i.data.logicDateMsg = "^ab:".concat(r, "^"), i.getTrainSearchTag(), e && e();
            case 8:
            case "end":
              return a.stop()
          }
        }), n)
      })))()
    },
    getStartGrabEndDate: function() {
      var t = this.getServerNow(),
        e = m.vm.getFormatDate(t),
        a = m.vm.getFormatDate(t + 50976e5),
        n = new wx.tcDate(t).add(14, "day");
      if (!wx.tcValidate.isempty(w)) {
        var i = w.PreData || {};
        w.IsPass28 && i.preSwitch ? (n = wx.tcDate(t).add(Number(i.preDays) - 1, "day"), a = m.vm.getFormatDate(t + 24 * (Number(i.preDays) + 44) * 60 * 60 * 1e3)) : i.buyAndDeadLineSwitch && (n = wx.tcDate(i.deadlineDate).add(1, "day"), a = m.vm.getFormatDate(wx.tcDate(i.deadlineDate).add(45, "day").format()))
      }
      return {
        now: t,
        startDate: e,
        endDate: a,
        startGrab: n
      }
    },
    setErrCity: function() {
      try {
        var t = this.data,
          e = t.trainStartCity,
          a = t.trainEndCity;
        if ("undefined" === e || null == e || !e.cityId || "undefined" === a || null == a || !a.cityId) {
          this.setState({
            trainStartCity: r({}, m.vm.defaultStart),
            trainEndCity: r({}, m.vm.defaultEnd),
            trainStartDate: m.vm.getFormatDate()
          });
          var n = {
            a: void 0 === e,
            b: void 0 === a,
            c: m.vm.storage.trainStartCity,
            d: m.vm.storage.trainEndCity,
            e: e,
            f: a
          };
          this.tcTrackEvent("火车票城市", n, "首页错误上报埋点", "微信同程入口-小程序")
        }
      } catch (e) {
        this.tcTrackEvent("火车票城市-2", String(e), "首页错误上报埋点", "微信同程入口-小程序")
      }
    },
    setTrainCityDate: function() {
      var t = m.vm.storage,
        e = t.trainStartCity,
        a = t.trainEndCity,
        n = t.trainStartDate,
        i = e || {},
        r = a || {};
      this.setState({
        trainCityDate: {
          depDate: n.value,
          depType: i.type || 0,
          endType: r.type || 0,
          depCity: i.cityName || "",
          arrCity: r.cityName || "",
          depCityId: i.cityId || "",
          arrCityId: r.cityId || "",
          depCityCode: i.code || "",
          endCityCode: r.code || "",
          depStationCode: i.code || "",
          arrStationCode: r.code || "",
          depStationName: i.showName || "",
          arrStationName: r.showName || ""
        }
      })
    },
    buildTabIndex: function(t) {
      var e = this,
        a = wx.tcUtil.get(t, "tabs", []);
      this.data.portTabs = {}, this.data.relTabMapping = {};
      var n = new Set;
      return a.forEach((function(t) {
        var a;
        n.has(t.tabCode) ? t._index = -1 : (t._index = null !== (a = S[t.tabCode]) && void 0 !== a ? a : -1, t._index > -1 && (n.add(t.tabCode), e.data.relTabMapping[t._index] = t.tabCode, e.setPortTab(t._index, t)))
      })), this.setState({
        relTabMapping: this.data.relTabMapping
      }), a.filter((function(t) {
        return t._index > -1
      }))
    },
    setPortTab: function(t, a) {
      var n = wx.tcUtil.get(a, "subItems", []);
      if (this.compareChildTabs(t, 2)) {
        var i = new Set;
        n.forEach((function(t) {
          var e;
          i.has(t.tabCode) ? t._index = -1 : (t._index = null !== (e = S[t.tabCode]) && void 0 !== e ? e : -1, t._index > -1 && i.add(t.tabCode))
        })), n = this.ensureOneSelected(n.filter((function(t) {
          return t._index > -1
        })))
      }
      this.setState(e({}, "portTabs[".concat(t, "]"), n))
    },
    getCommonTrainData: function() {
      var t = this,
        e = m.vm.getParent();
      m.vm.trainLoadOptions(m.vm.loadOptions), this.setErrCity(), this.getSearchViewAbTest(1), (0, l.getUnionid)(n(a().mark((function n() {
        var i, r, c;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (t.trainCalendar(), t.getFurionGroup(), null !== (i = e.getTrainHBInfo) && void 0 !== i && i.call(e), null !== (r = e.getTrainFloatIcon) && void 0 !== r && r.call(e), null !== (c = e.getTrainRecommend) && void 0 !== c && c.call(e), a.t0 = t.data.preSaleAB, a.t0) {
                a.next = 13;
                break
              }
              return a.next = 9, t.getBackendaAB("20260416_noGrab");
            case 9:
              if (a.t1 = a.sent, a.t1) {
                a.next = 12;
                break
              }
              a.t1 = "Z";
            case 12:
              t.data.preSaleAB = a.t1;
            case 13:
            case "end":
              return a.stop()
          }
        }), n)
      }))));
      var i = this.data,
        r = i.trainStartCity,
        c = i.trainEndCity;
      this.tcTrackEvent("城市选择框", "^曝光^出发城市:".concat(r.showName || r.jumpName || "", "^出发城市id:").concat(r.cityId || "", "^到达城市:").concat(c.showName || c.jumpName || "", "^到达城市id:").concat(c.cityId || "", "^定位:0^"))
    },
    getTrainTab: function() {
      var t = this;
      return n(a().mark((function e() {
        var i, r, c, o, s, d, u, l, h;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return i = m.vm.getParent(), r = t.data, c = r.trainStartCity, o = r.trainEndCity, s = r.trainStartDate, e.next = 7, i.getTabData("10", {
                depCityId: c.cityId || "",
                desCityId: o.cityId || "",
                depDate: s.value || "",
                depStationCode: c.code || "",
                desStationCode: o.code || ""
              });
            case 7:
              d = e.sent, u = wx.tcUtil.get(d, "Data.tabdata"), t.getTabdataABInfo(u), l = t.buildTabIndex(u), h = t.data.trainActive, 35 == wx.tcUtil.get(i, "options.tab", "") && (h = 1), h = m.vm.getTrainActive(l, h), m.vm.setStorage({
                trainTab: l,
                trainActive: h
              }), v.hotelVm.trace("train_6"), t.setState({
                trainTab: l
              }, (function() {
                v.hotelVm.trace("train_7"), v.commonVm.preloadManager(n(a().mark((function e() {
                  return a().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return v.hotelVm.trace("train_8"), e.next = 3, m.vm.getABfromKey("20251119_trainTabAB");
                      case 3:
                        if (e.t0 = e.sent, e.t1 = "A" != e.t0, !e.t1) {
                          e.next = 7;
                          break
                        }
                        t.filerPackageError();
                      case 7:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                }))))
              })), t.setTrainCityDate(), t.triggerEvent("setTrainActive", {
                trainActive: h
              }), t.setTrackEvent(h);
            case 12:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    },
    getTabdataABInfo: function(t) {
      var e = wx.tcUtil.get(t, "abList", {});
      m.vm.setStorage({
        mTrainTabAB: e["20250612_HomePageTabRank"] || "Z"
      })
    },
    getMetroCityInfo: function(t) {
      var e = wx.tcUtil.get(t, "Data.train_citypass", {});
      (null == e ? void 0 : e.cityId) && this.setStateAndStorage(this, {
        metroCityInfo: e
      })
    },
    filerPackageError: function() {
      var t = this,
        a = this.data.trainTab,
        n = function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            a = new Set;
          return e.forEach((function(e) {
            var n = e._index,
              i = e.subItems;
            void 0 !== n && a.add(n), t.compareChildTabs(n, 2) && Array.isArray(i) && i.forEach((function(t) {
              var e = t._index;
              void 0 !== e && a.add(e)
            }))
          })), a
        }(a),
        i = [{
          path: "/page/home/subPackages/finger/modules/index.js",
          indexes: [2, 10]
        }, {
          path: "/page/flightcommon/hometab/common/api.js",
          indexes: [3, 4, 8, 11]
        }, {
          path: "/page/mergeTrain/subtrain/indexTab/common/utils/saleDate.js",
          indexes: [5, 6, 7, 12]
        }].filter((function(t) {
          return t.indexes.some((function(t) {
            return n.has(t)
          }))
        }));
      i.length && Promise.all(i.map((function(t) {
        return wx.tcfw.requireAsync({
          path: t.path,
          priority: 1
        }).then((function() {
          return {
            success: !0,
            cfg: t
          }
        })).catch((function() {
          return {
            success: !1,
            cfg: t
          }
        }))
      }))).then((function(n) {
        v.hotelVm.trace("train_9");
        var i = new Set;
        if (n.forEach((function(t) {
            var e = t.success,
              a = t.cfg;
            e || a.indexes.forEach((function(t) {
              return i.add(t)
            }))
          })), i.size) {
          var r = [];
          a.forEach((function(a) {
            var n = a._index;
            if (n > -1 && t.compareChildTabs(n, 2)) {
              var c = (a.subItems || []).filter((function(t) {
                return !i.has(t._index)
              }));
              c.length > 0 ? (r.push(a), t.setState(e({}, "portTabs[".concat(n, "]"), t.ensureOneSelected(c)))) : t.setState(e({}, "portTabs[".concat(n, "]"), []))
            } else i.has(n) || r.push(a)
          }));
          var c = m.vm.getTrainActive(r, t.data.trainActive);
          t.setStateAndStorage(t, {
            trainTab: r
          }), m.vm.setStorage({
            trainActive: c
          }), t.triggerEvent("setTrainActive", {
            trainActive: c
          })
        }
      }))
    },
    setTrackEvent: function(t) {
      var e = this;
      return n(a().mark((function n() {
        var i, r, c, o, s, d, u, l, v, h, f, g, p, y, b;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (r = e.data, c = r.trainStartCity, o = void 0 === c ? {} : c, s = r.trainEndCity, d = void 0 === s ? {} : s, u = r.trainStartDate, l = r.trainTab, v = r.btnSearchList, h = e.getTabName(t, l), f = l.length > 0 ? l.map((function(t) {
                  return t.tabName
                })).join(",") : "火车票", g = l.some((function(t) {
                  return 1 == t._index
                })), p = "^出发城市:".concat(o.cityId || "", "^到达城市:").concat(d.cityId || "", "^出发场站:").concat(o.code || "", "^到达场站:").concat(d.code || "", "^站点来源:").concat(e.renderCityInspect(), "^默认日期:").concat(u.str, "^"), e.tcTrackEvent("火车票tab", "^曝光".concat(f).concat(p)), B = h.tName, y = e.getLocationMsg(), e.tcTrackEvent("首页曝光", "^tab:".concat(B, "^").concat(y, "^缓存城市:").concat(d.cityName, "^")), e.tcTrackEvent("开城记录", "^地铁tab显隐:".concat(g ? "" : "不", "显示^").concat(y, "^"), "地铁"), !((null === (i = v[0]) || void 0 === i ? void 0 : i.length) > 0)) {
                a.next = 8;
                break
              }
              return a.next = 6, m.vm.getABfromKey("20251106_trainHomepageHistory");
            case 6:
              b = a.sent, e.tcTrackEvent("首页历史记录", "^曝光^线路:".concat(v[0].map((function(t) {
                return t.title
              })).join(","), "^ab:").concat(b, "^"));
            case 8:
            case "end":
              return a.stop()
          }
        }), n)
      })))()
    },
    handleTabShown: function(t) {
      var e = t.detail,
        a = e.tab,
        n = e.markMsg,
        i = m.vm.storage.mTrainTabAB,
        r = a.map((function(t) {
          return t.tabName
        })).join(","),
        c = a.flatMap((function(t) {
          return Array.isArray(t.subItems) ? t.subItems.map((function(t) {
            return t.tabName
          })) : []
        })).join(",");
      this.tcTrackEvent("二级tab曝光", "^二级tab名称:".concat(r, "^角标:").concat(n, "^三级tab名称:").concat(c, "^").concat(this.getLocationMsg(), "^tabAB:").concat(i, "^"))
    },
    handleTabItemShown: function(t) {
      var e = m.vm.getParent(),
        a = this.data.trainTab,
        n = t.detail,
        i = n.item,
        r = n.isMark,
        c = m.vm.storage.mTrainTabAB,
        o = this.getTabName(i._index, a),
        s = wx.tcUtil.get(e, "options", {}),
        d = "^二级tab:".concat(o.tName, "^角标:").concat(r ? 1 : 0, "^三级tab:").concat(o.thirTName, "^三级tabcode:").concat(o.thirTCode, "^").concat(this.getLocationMsg(), "^tabAB:").concat(c, "^trainTabCode:").concat(s.trainTabCode || "", "^shareKey:").concat(s.shareKey || "", "^shareTime:").concat(s.shareTime || "", "^");
      this.tcTrackEvent("页面曝光", d)
    },
    handleTabViewport: function(t) {
      var e = t.detail || "",
        a = m.vm.storage.mTrainTabAB;
      this.tcTrackEvent("tab曝光", "^".concat(e, "^tabAB:").concat(a, "^"))
    },
    setTrainActive: function(t) {
      var e = t.detail.item,
        a = this.data,
        n = a.trainActive,
        i = a.trainTab,
        r = a.trainEndCity,
        c = e._index,
        o = i.find((function(t) {
          return t._index == n
        }));
      if (c !== n) {
        this.setTrainCityDate(), this.triggerEvent("setTrainMulTabs", {
          curJsTabIndex: 0
        }), this.triggerEvent("setTrainActive", {
          trainActive: c
        });
        var s = this.getTabName(c, i);
        if (B = s.tName, this.tcTrackEvent("头部切换", "^tab层级:二级^切换前:".concat(o ? o.tabName : "", "^切换后:").concat(B, "^")), this.tcTrackEvent("tab切换", "^切换前:".concat((null == o ? void 0 : o.tabName) || "", "^切换后:").concat(B, "^")), this.tcTrackEvent("首页曝光", "^tab:".concat(B, "^").concat(this.getLocationMsg(), "^缓存城市:").concat(r.cityName, "^")), this.compareChildTabs(c, 1)) {
          var d = m.vm.storage.mTrainTabAB,
            u = this.data.portTabs,
            l = [],
            v = [];
          (u[c] || []).forEach((function(t) {
            l.push(t.tabName), t.tabMark && v.push(t.tabName)
          }));
          var h = l.join(",") + "^tab层级:三级^角标:" + v.join(",");
          this.tcTrackEvent("tab曝光", "^".concat(h, "^tabAB:").concat(d, "^"))
        }
      }
    },
    setTrainMulActive: function(t) {
      var a = t.detail.item,
        n = this.data,
        i = n.trainActive,
        r = n.portTabs;
      if (!(i < 0)) {
        var c = r[i] || [],
          o = this.selectOne(c, (function(t) {
            return (null == t ? void 0 : t._index) === (null == a ? void 0 : a._index)
          })),
          s = o.nextTabs,
          d = o.oldItem,
          u = o.newItem,
          l = (null == d ? void 0 : d.tabName) || "",
          m = (null == u ? void 0 : u.tabName) || "";
        this.setState(e({}, "portTabs[".concat(i, "]"), s)), this.tcTrackEvent("头部切换", "^tab层级:三级^切换前:".concat(l, "^切换后:").concat(m, "^"))
      }
    },
    handleActiveTab: function(t) {
      var e = t.detail,
        a = e.item,
        n = e.isMark,
        i = this.data.trainTab,
        r = m.vm.getParent(),
        c = wx.tcUtil.get(r, "options", {});
      this.triggerEvent("setTrainMulTabs", {
        curJsTabIndex: a._index
      });
      var o = m.vm.storage.mTrainTabAB,
        s = this.getTabName(this.data.trainActive, i, a._index),
        d = "^二级tab:".concat(s.tName, "^角标:").concat(n ? 1 : 0, "^三级tab:").concat(s.thirTName, "^三级tabcode:").concat(s.thirTCode, "^").concat(this.getLocationMsg(), "^tabAB:").concat(o, "^trainTabCode:").concat(c.trainTabCode || "", "^shareKey:").concat(c.shareKey || "", "^shareTime:").concat(c.shareTime || "", "^");
      this.tcTrackEvent("页面曝光", d)
    },
    handleChangeTrainTab: function(t) {
      var e = ((null == t ? void 0 : t.detail) || {}).active,
        a = void 0 === e ? 0 : e,
        n = this.data.trainTab.find((function(t) {
          return t._index == a
        }));
      n && this.setTrainActive({
        detail: {
          item: n
        }
      })
    },
    setMulTabs: function(t) {
      var a = t.detail,
        n = a.opeId,
        i = a.curJsTabIndex,
        r = a.curRenderTabIndex,
        c = this.data,
        o = c.trainTab,
        s = c.portTabs,
        d = c.trainActive;
      if (!(d < 0)) {
        var u = o.find((function(t) {
            return t._index == d
          })) || {},
          l = s[d] || [],
          v = this.selectOne(l, r),
          h = v.nextTabs,
          f = v.oldItem,
          g = v.newItem,
          p = (null == f ? void 0 : f.tabCode) || "",
          y = (null == g ? void 0 : g.tabCode) || "",
          b = (null == f ? void 0 : f.tabName) || "",
          T = (null == g ? void 0 : g.tabName) || "";
        if (this.setState(e({}, "portTabs[".concat(d, "]"), h)), this.triggerEvent("setTrainMulTabs", {
            opeId: n,
            curJsTabIndex: i,
            curTabName: T
          }), !y || y !== p) {
          var S = m.vm.getParent(),
            C = wx.tcUtil.get(S, "options", {}),
            x = m.vm.storage.mTrainTabAB;
          this.tcTrackEvent("头部切换", "^tab层级:三级^切换前:".concat(b, "^切换后:").concat(T, "^")), this.tcTrackEvent("页面曝光", "^二级tab:".concat(u.tabName || "", "^角标:0^三级tab:").concat(T, "^三级tabCode:").concat(y, "^").concat(this.getLocationMsg(), "^tabAB:").concat(x, "^trainTabCode:").concat(C.trainTabCode || "", "^shareKey:").concat(C.shareKey || "", "^shareTime:").concat(C.shareTime || "", "^"))
        }
      }
    },
    scrollToHx: function(t) {
      var e = m.vm.getParent(),
        a = e.data.tabFold ? "skyline" == e.renderer ? e.maxDistance.value : v.commonVm.tabScrollTop : 0,
        n = t.detail.scrollToTop,
        i = this.createSelectorQuery();
      i.select(".train_content").boundingClientRect(), i.exec((function(t) {
        var i = c(t, 1)[0];
        i && e.goPageTop(n - i.top + a, 1)
      }))
    },
    toCity: function(t) {
      if (!m.vm.isLock()) {
        var e = t.currentTarget.dataset.type;
        this.toSelectTrainCity(e);
        var a = 0 === e ? "出发" : "到达";
        this.tcTrackEvent("城市选择", "^tab选中:".concat(B, "^类型:").concat(a, "^"))
      }
    },
    toSelectTrainCity: function(t) {
      var e = this;
      return n(a().mark((function n() {
        var i, r, c, o, s, d;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              i = e.data, r = i.trainActive, c = i.trainStartCity, o = i.trainEndCity, s = i.trainStartDate, d = i.loctionInfo, m.vm.options = {
                trainActive: r,
                type: t,
                trainStartCity: c,
                trainEndCity: o,
                isMultiTrip: 0,
                trainStartDate: s,
                halfScreen: !1,
                rentalLocInfo: d
              }, m.vm.setCity = function(a) {
                k = !0;
                var n = m.vm.getParent(),
                  i = n.data,
                  r = i.IgoCity,
                  s = i.IbackCity;
                if (a.trainOutlindCity) {
                  var d = f.globalData.flight;
                  return 0 == t ? r = a : s = a, n.setState({
                    IgoCity: r,
                    IbackCity: s
                  }), d.methods.setStorage(), n.setActive({
                    detail: {
                      index: 1
                    }
                  }), void n.setFlight({
                    currentTarget: {
                      dataset: {
                        index: 5
                      }
                    }
                  })
                }
                if (a.istrainNum) e.setTrainSearchList(a);
                else {
                  a.isRecommends ? (c = a.depart, o = a.dest) : 0 == t ? c = a : o = a, e.setStateAndStorage(e, {
                    trainStartCity: c,
                    trainEndCity: o
                  }), e.getSearchViewAbTest(0 == t ? 2 : 3), e.getTrainSearchTag(), 1 == t && e.getCityPass(), n.getTrainHour();
                  try {
                    e.tcTrackEvent("wscityset1", JSON.stringify(a))
                  } catch (t) {}
                }
              }, wx.navigateTo({
                url: "/page/common/citytrain/citytrain"
              });
            case 3:
            case "end":
              return a.stop()
          }
        }), n)
      })))()
    },
    changeCity: function(t) {
      var e = this;
      if (!m.vm.isLock()) {
        var a = this.data,
          n = a.rotate,
          i = a.trainStartCity,
          r = a.trainEndCity;
        this.setState({
          rotate: n - 180,
          cityMove: !0
        }), setTimeout((function() {
          k = !0, e.setState({
            cityMove: !1
          }), e.setStateAndStorage(e, {
            trainStartCity: r,
            trainEndCity: i
          }), e.getSearchViewAbTest(4), e.getTrainSearchTag(), e.getCityPass(), m.vm.getParent().getTrainHour()
        }), 300), this.tcTrackEvent("城市选择", "^tab选中:".concat(B, "^类型:互换^"))
      }
    },
    calendarHandler: function(t) {
      var e = this;
      return n(a().mark((function t() {
        var n, i, r, c, o, s;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n = e.data.trainStartDate, i = e.getStartGrabEndDate(), r = i.now, c = i.startDate, o = i.startGrab, s = i.endDate, t.t0 = e.data.preSaleAB, t.t0) {
                t.next = 9;
                break
              }
              return t.next = 5, e.getBackendaAB("20260416_noGrab");
            case 5:
              if (t.t1 = t.sent, t.t1) {
                t.next = 8;
                break
              }
              t.t1 = "Z";
            case 8:
              e.data.preSaleAB = t.t1;
            case 9:
              d.default.show({
                startDate: c.value,
                today: new Date(r),
                startGrab: o,
                endDate: s.value,
                selectDate: n.value,
                tipsMessage: "A" == e.data.preSaleAB ? "当前预售期为15天" : "当前预售期为15天，您可提前预约抢票，开售自动抢。",
                soursePath: "train",
                preSaleAB: e.data.preSaleAB,
                halfScreen: "skyline" == e.renderer,
                skylineMode: "skyline" == e.renderer,
                callback: function(t) {
                  var a = t.date;
                  I = !0, n = m.vm.getFormatDate(a), e.setStateAndStorage(e, {
                    trainStartDate: n
                  }), e.getSearchViewAbTest(6), e.getTrainSearchTag()
                }
              }), e.closeReduceBox(), e.tcTrackEvent("日期选择", "^tab选中:单程^类型:出发".concat(e.data.logicDateMsg));
            case 12:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    setGT: function() {
      var t = this.data.onlyHighRail;
      t = 0 === t ? 1 : 0, this.setState({
        onlyHighRail: t
      }), this.tcTrackEvent("高铁动车", "^tab选中:".concat(B, "^类型:").concat(1 === t ? "选择" : "取消", "^"))
    },
    setStu: function() {
      var t = this.data.student;
      t = 0 === t ? 1 : 0, this.setState({
        student: t
      }), this.tcTrackEvent("学生票", "^tab选中:单程^类型:".concat(1 === t ? "选择" : "取消", "^"))
    },
    clickTrainPerson: function() {
      var t = this.data.selectACBArr,
        e = void 0 === t ? [] : t;
      m.vm.getParent().clickTrainPerson(), this.tcTrackEvent("乘客人数", "^点击^人数:".concat(e[0] || 1, "成人").concat(e[1] || 0, "儿童"))
    },
    search: function() {
      var t = this;
      return n(a().mark((function e() {
        var n, i, r, c, o, d, u, v, f, g, p, y, b, T, S, w, k, I, E, _, j, L, U, M, P, R, V, H, O;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!m.vm.isLock()) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return (0, h.reportAdInfo)({
                url: "page/home/index/index?tab=0"
              }), n = m.vm.getParent(), i = t.data, r = i.trainStartCity, c = i.trainEndCity, o = i.trainStartDate, d = i.onlyHighRail, u = i.student, v = o.value, f = m.vm.json(r), g = m.vm.json(c), y = (p = A || {}).startStationName, b = p.endStationName, T = p.startStationCode, S = p.endStationCode, y && b && (f.jumpName = y, g.jumpName = b, f.code = T, g.code = S), w = f.cityId || "", k = g.cityId || "", I = (f.code || "").toUpperCase(), E = (g.code || "").toUpperCase(), _ = wx.tcUtil.get(n, "options.outRefid", ""), j = wx.tcUtil.get(n, "options.wxrefid", ""), n.hasClickTrain = !0, e.next = 9, m.vm.getABfromKey("20240827_abtest_train_samecity_lby");
            case 9:
              if (L = e.sent, f.jumpName != g.jumpName || "A" == L) {
                e.next = 13;
                break
              }
              try {
                t.tcTrackEvent("弹窗", "^曝光^".concat(B, "^出发城市:").concat(r.cityId || "", "^到达城市:").concat(c.cityId || "", "^出发场站:").concat(r.code || "", "^到达场站:").concat(c.code || "", "^"))
              } catch (t) {}
              return e.abrupt("return", s.default.alert("出发城市和到达城市不能相同"));
            case 13:
              n.setFlightCity(), U = 0;
              try {
                (null == (M = n.data.trainNoticeSignTask) ? void 0 : M.ab) && ["A", "B", "C"].indexOf(M.ab) > -1 && (U = n.handleTrainSearchSignTask())
              } catch (t) {}
              P = "", m.vm.isAir(f) && m.vm.isAir(g) ? P = t.buildFlightUrl(f, g, v) : D.url && 2 == D.jumpType ? P = t.buildH5TrainUrl(f, g, v, d, u, U) : (P = t.buildTrainListUrl(f, g, v, d, u, w, k, I, E, _, j, U), R = "写死兜底", V = C[N.from - 1] || "", "成功" == (H = x[N.net - 1] || "") && (R = "接口"), t.tcTrackEvent("查询-跳转", "^请求节点:".concat(V, "^接口状态:").concat(H, "-").concat(R, "^"))), wx.navigateTo({
                url: P
              }), t.setTrainSearchList(), l._wx.setStorageSync("train_toListTime", t.getServerNow()), O = t.buildSearchTrackSupplement(d, u, o), t.tcTrackEvent("查询", "^tab选中:".concat(B, "^出发城市:").concat(f.jumpName, "^到达城市:").concat(g.jumpName, "^出发城市id:").concat(f.cityId, "^到达城市id:").concat(g.cityId, "^出发日期:").concat(v, "^").concat(O, "^"), "", "", !0);
            case 21:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    },
    buildFlightUrl: function(t, e, a) {
      var n = function(t) {
          return (t || "").toUpperCase() || t
        },
        i = {
          sha: "上海虹桥",
          pvg: "上海浦东",
          pek: "北京首都",
          nay: "北京南苑"
        },
        r = i[t.code] || t.cityName,
        c = i[e.code] || e.cityName;
      return "/page/flight/views/book1/book1?fromCode=".concat(n(t.code), "&toCode=").concat(n(e.code), "&fromCity=").concat(r, "&toCity=").concat(c, "&date=").concat(a, "&backDate=&childticket=0,0&labelid=&RefId=367347826&cabin=&fromcitytype=0&fromcitycode=").concat(n(t.code), "&tocitycode=").concat(n(e.code), "&nametype=2,2")
    },
    buildH5TrainUrl: function(t, e, a, n, i, r) {
      var c = encodeURIComponent,
        o = D.url;
      return o = "".concat(o, "fromcity=").concat(c(t.jumpName), "&tocity=").concat(c(e.jumpName), "&date=").concat(a, "&onlyHighRail=").concat(n, "&BeginId=").concat(t.id, "&BeginType=").concat(t.type, "&BeginBizType=").concat(t.bizType, "&ArrId=").concat(e.id, "&ArrType=").concat(e.type, "&ArrBizType=").concat(e.bizType, "&fromCityName=").concat(c(t.cityName), "&toCityName=").concat(c(e.cityName), "&planCode=280066"), i && (o += "&stu=1"), 1 == r && (o += "&checkin=1"), "/page/home/webview/webview?needwrap=1&src=".concat(c(o))
    },
    buildTrainListUrl: function(t, e, a, n, i, r, c, o, s, d, u, l) {
      var m = D.url || "/page/mergeTrain/preload/list/list",
        v = D.flag || "";
      return m = "".concat(m, "?fromcity=").concat(t.jumpName, "&tocity=").concat(e.jumpName, "&date=").concat(a, "&onlyHighRail=").concat(n, "&BeginId=").concat(t.id, "&BeginType=").concat(t.type, "&BeginBizType=").concat(t.bizType, "&ArrId=").concat(e.id, "&ArrType=").concat(e.type, "&ArrBizType=").concat(e.bizType, "&fromCityName=").concat(t.cityName, "&fromCityId=").concat(r, "&fromStationCode=").concat(o, "&toCityName=").concat(e.cityName, "&toCityId=").concat(c, "&toStationCode=").concat(s, "&outRefid=").concat(d, "&wxrefid=").concat(u), v && (m += "&".concat(v)), i && (m += "&stu=1"), 1 == l && (m += "&checkin=1"), m
    },
    buildSearchTrackSupplement: function(t, e, a) {
      try {
        var n = k ? "手动选择" : this.renderCityInspect(),
          i = wx.tcDate().format("HH:mm"),
          r = this.data.loctionInfo || {},
          c = r.cityId,
          o = r.cityName,
          s = r.poiName;
        return "是否勾选高铁/动车:".concat(1 === t ? "是" : "否", "^是否勾选学生:").concat(1 === e ? "是" : "否", "^站点选择类型:").concat(n, "^日期选择类型:").concat(a.recent, "^用户点击时间:").concat(i, "^是否修改日期:").concat(I ? "是" : "否", "^定位城市:").concat(o || "", "^定位城市id:").concat(c || "", "^定位点:").concat(s || "", "^类型:不呈现任何入口^ab:^交互:^")
      } catch (t) {
        return ""
      }
    },
    setTrainSearchList: function(t) {
      var e = this.data,
        a = e.trainStartCity,
        n = e.trainEndCity,
        i = e.trainStartDate,
        r = e.btnSearchList;
      if (a && n) {
        var c = (t || {}).istrainNum,
          o = r[0] || [],
          s = c ? t.showName : "".concat(a.showName || a.jumpName, "-").concat(n.showName || n.jumpName);
        (o = o.filter((function(t) {
          return t && t.title !== s
        }))).unshift({
          title: s,
          start: a,
          end: n,
          date: i.value,
          clickTime: Date.now(),
          trainNum: t
        }), o.length > 10 && (o.length = 10), r[0] = o, this.setStateAndStorage(this, {
          btnSearchList: r
        })
      }
    },
    clickTrainSearchHistory: function(t) {
      var e = this;
      return n(a().mark((function n() {
        var i, r, c, o, s, d, u, l, v;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return i = t.detail.index || 0, r = e.data.btnSearchList, a.next = 4, m.vm.getABfromKey("20251106_trainHomepageHistory");
            case 4:
              c = a.sent, o = r[0][i], d = (s = o || {}).title, u = s.start, l = s.end, v = s.trainNum, -1 === i ? (r[0] = [], e.setStateAndStorage(e, {
                btnSearchList: r
              })) : v && v.url ? wx.navigateTo({
                url: v.url
              }) : (e.setStateAndStorage(e, {
                trainStartCity: u,
                trainEndCity: l
              }), e.getSearchViewAbTest(5), e.getTrainSearchTag(), "A" == c && e.search()), -1 !== i && e.tcTrackEvent("首页历史记录", "^点击^线路:".concat(d, "^ab:").concat(c, "^"));
            case 12:
            case "end":
              return a.stop()
          }
        }), n)
      })))()
    },
    getSearchViewAbTest: function(t) {
      var e = this.data,
        a = e.trainStartCity,
        n = e.trainEndCity;
      A = "", D = {
        flag: "h=1",
        defType: 1
      }, N = {
        from: t,
        net: 1
      };
      var i = [{
          method: "train_newpageconfig",
          data: {
            fromStation: (null == a ? void 0 : a.jumpName) || "",
            toStation: (null == n ? void 0 : n.jumpName) || "",
            isCareMode: !1
          }
        }],
        r = null != a && a.jumpName ? a.jumpName.replace(/\s/g, "") : "",
        c = null != n && n.jumpName ? n.jumpName.replace(/\s/g, "") : "";
      r == c && i.push({
        method: "train_loopline",
        data: {
          fromStation: r || "",
          toStation: c || "",
          type: 1
        }
      }), v.commonVm.ajax4({
        apis: i,
        success: function(t) {
          D = wx.tcUtil.get(t, "data.Data.train_newpageconfig.Scheme", {
            flag: "h=1",
            defType: 1
          }), A = wx.tcUtil.get(t, "data.Data.train_loopline", "")
        },
        complete: function() {
          N.net = D.flag && !D.defType ? 2 : 3
        }
      })
    },
    getTrainSearchTag: function() {
      var t = this;
      (0, l.getUnionid)((function() {
        var e = t.data,
          a = e.trainStartDate,
          n = e.trainStartCity,
          i = e.trainEndCity,
          r = m.vm.getParent(),
          c = wx.tcUtil.get(r, "options.wxrefid", "");
        r.getSearchBtnTag && r.getSearchBtnTag("", {
          departureDate: (null == a ? void 0 : a.value) || "",
          refid: c || "",
          orgCityCode: (n.code || "").toUpperCase(),
          destCityCode: (i.code || "").toUpperCase()
        })
      }))
    },
    trainCalendar: function() {
      v.commonVm.ajax4({
        data: {
          method: "train_presalecalendar"
        },
        success: function(t) {
          w = wx.tcUtil.get(t, "data.Data.train_presalecalendar", {})
        }
      })
    },
    getCityPass: function() {
      var t = this,
        e = this.data.trainEndCity;
      v.commonVm.ajax4({
        url: "https://wx.17u.cn/homemarketapi/aggregator/index",
        header: {
          TCxcxVersion: f.appVersion
        },
        apis: [{
          method: "train_citypass",
          data: {
            cityId: e.cityId,
            cityName: e.cityName
          }
        }],
        success: function(e) {
          var a = e.data;
          t.getMetroCityInfo(a)
        }
      })
    },
    getFurionGroup: function() {
      var t = this,
        e = m.vm.storage.reduceBoxTime,
        a = this.getServerNow();
      e && wx.tcDate(a).isSame(e, "day") || v.commonVm.ajax4({
        url: "https://wx.17u.cn/homemarketapi/aggregator/index",
        data: {
          method: "getfurion",
          sceneId: 128562
        },
        success: function(e) {
          var n = wx.tcUtil.get(e, "data.Data.getfurion", {});
          "实验组" !== (null == n ? void 0 : n.name) && "新客实验组" !== (null == n ? void 0 : n.name) || v.commonVm.ajax4({
            url: "https://wx.17u.cn/homemarketapi/home/feconfig",
            apis: [{
              method: "feconfig",
              data: {
                ckey: "FedConfigHomeData",
                jpath: "trainChunyunTagConfig"
              }
            }],
            success: function(e) {
              var n = wx.tcUtil.get(e, "data.Data.feconfig", {});
              if (null != n && n.tagText && null != n && n.startDate && null != n && n.endDate) {
                if (wx.tcDate(a).isBefore(n.startDate) || wx.tcDate(a).isAfter(n.endDate)) return;
                t.setState({
                  showReduceBox: !0,
                  reduceBoxText: n.tagText
                }, (function() {
                  t.tcTrackEvent("日期活动浮层", "^曝光^")
                }))
              }
            }
          })
        }
      })
    },
    checkStuDate: function(t) {
      if (!t) return !1;
      if ((t = new Date(t.replace(/-/g, "/"))) < new Date("2021/03/31")) return !0;
      var e = (new Date).getFullYear();
      return [
        [new Date("".concat(e, "/6/1")), new Date("".concat(e, "/9/30"))],
        [new Date("".concat(e, "/12/1")), new Date("".concat(e + 1, "/5/31"))],
        [new Date(e - 1 + "/12/1"), new Date("".concat(e, "/5/31"))]
      ].some((function(e) {
        var a = c(e, 2),
          n = a[0],
          i = a[1];
        return t >= n && t <= i
      }))
    },
    clickHBTips: function() {
      var t = m.vm.getParent(),
        e = t.data.trainHBInfo;
      e.AllowTransferCount && e.TransferUrl && "A" != e.abVer ? (wx.homeUtil.navigateTo({
        url: e.TransferUrl
      }), this.tcTrackEvent("红包入口", "^点击^可赠券^")) : e.count ? (t.getTrainHBList(), this.tcTrackEvent("红包入口", "^点击^有红包^")) : (e.click = !0, e.url && wx.navigateTo({
        url: e.url
      }), this.tcTrackEvent("红包入口", "^点击^无红包^")), t.setState({
        trainHBInfo: e
      }), this.tcTrackEvent("券模块", "^点击^ab:".concat(e.abVer, "^"))
    },
    clickStuTips: function() {
      this.tcTrackEvent("学生票购票须知", "^点击^"), wx.homeUtil.navigateTo({
        url: "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=xs&qpk=two"
      })
    },
    jumpMetro: function(t) {
      var e = t.currentTarget.dataset.from,
        a = this.data.metroCityInfo,
        n = a.url,
        i = a.type;
      "0" == e ? (this.jumpMiniApp("/pages/cityList/cityList?channelCode=zztclvxcx", i), this.tcTrackEvent("切换城市", "^点击^二级tab:地铁^")) : (this.jumpMiniApp(n, i), this.tcTrackEvent("乘车按钮", "^点击^二级tab:地铁^"))
    },
    jumpMiniApp: function(t, e) {
      var a = v.commonVm.locParamReplace(t),
        n = 0 == e;
      wx.homeUtil.navigateTo({
        url: a,
        appId: "wx624dc2cce62f7008",
        embeddedApp: n
      })
    },
    closeReduceBox: function() {
      if (this.data.showReduceBox) {
        this.setData({
          showReduceBox: !1
        });
        var t = m.vm.getFormatDate(Date.now());
        m.vm.setStorage({
          reduceBoxTime: t.value
        })
      }
    },
    onPullDownRefresh: function(t) {
      0 == this.data.active && m.vm.getParent().getTrainRecommend()
    },
    setCrepromise: function(t) {
      var e = t.detail.car_servicepromise;
      this.triggerEvent("setCarCrepromise", {
        carServicepromise: e
      })
    },
    getUsecarLocInfo: function(t) {
      m.vm.getParent().getUsecarLocInfo(t)
    }
  },
  detached: function() {
    v.commonVm.mitt.off("train_rentalCar_once"), v.commonVm.mitt.off("train_rentalCar_continue"), m.vm.getData = function() {}, m.vm.setCityDate = function() {}, m.vm.toSetTrainStartDate = function() {}, m.vm.trainLoadOptions = function() {}
  },
  created: function() {
    var t = this;
    v.hotelVm.trace("train_3"), this.setData({
      renderer: this.renderer
    }), f.globalData.homeTrain = m.vm, m.vm.getData = function() {
      return t.data
    }, m.vm.setCityDate = function(e) {
      if (null != e && e.startCity) {
        var a = m.vm.getParent(),
          n = e.startCity,
          i = e.endCity,
          r = e.date,
          c = t.getStartGrabEndDate(),
          o = c.startDate,
          s = c.endDate,
          d = m.vm.getFormatDate(r);
        wx.tcDate(d.value).isBefore(o.value) ? d = m.vm.getFormatDate(o.value) : wx.tcDate(d.value).isAfter(s.value) && (d = m.vm.getFormatDate(wx.tcDate(o.value).add(1, "day"))), t.setStateAndStorage(t, {
          trainStartCity: n,
          trainEndCity: i,
          trainStartDate: d
        }), t.getCityPass(), t.getSearchViewAbTest(1), t.getTrainSearchTag(), a.getTrainHour();
        var u = t.data.loctionInfo;
        t.tcTrackEvent("城市选择框", "^曝光^出发城市:".concat(n.showName || n.jumpName || "", "^出发城市id:").concat(n.cityId || "", "^到达城市:").concat(i.showName || i.jumpName || "", "^到达城市id:").concat(i.cityId || "", "^定位:").concat(null != u && u.cityId ? 1 : 0, "^"));
        try {
          t.tcTrackEvent("wscityset2", JSON.stringify(n) + "|" + JSON.stringify(i))
        } catch (e) {}
      }
    }, m.vm.toSetTrainStartDate = function(e) {
      if (e) {
        var a = m.vm.getFormatDate(e);
        t.setStateAndStorage(t, {
          trainStartDate: a
        }), t.getTrainSearchTag()
      }
    }, m.vm.trainLoadOptions = function(e) {
      var a = e || {};
      if ("adprojectlist" != a.from && 0 == a.tab) {
        var n = m.vm.getTrainOptions(a);
        if (Object.keys(n).length > 0) {
          t.setState(n);
          try {
            t.tcTrackEvent("wscityset3", JSON.stringify(n))
          } catch (e) {}
        }
        "true" == a.integrated && m.vm.getParent().setFlightCity()
      }
    }, v.commonVm.mitt.off("train_rentalCar_continue").on("train_rentalCar_continue", (function(e) {
      var a = t.data,
        n = a.active,
        i = a.loctionInfo,
        r = void 0 === i ? {} : i,
        c = a.loctionInfoStatus,
        o = t.parseRentalCarLocation(e);
      0 == n && !r.poiName && 1 == c && o.poiName && (t.setState({
        loctionInfo: o
      }), 0 == _ && (_++, t.getCityPass()))
    }), !0)
  }
});