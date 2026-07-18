var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function a(s, n) {
        try {
          var i = t[s](n),
            o = i.value
        } catch (e) {
          return void r(e)
        }
        return i.done ? void e(o) : Promise.resolve(o).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}

function a(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.ListFilterItemType = void 0;
var s = Object.assign || function(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t];
    for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
  }
  return e
};
exports.getListStore = function() {
  var t = getCurrentPages().filter((function(e) {
      return e.route.includes("/scenery/list")
    })),
    v = t[t.length - 1] || {};
  return v.listStore || (v.listStore = (0, n.observable)(s({}, g, {
    reset: function() {
      Object.assign(this, y())
    },
    setIsLocal: function() {
      this.isLocal = !!this.locationInfo && this.locationInfo.cityId.toString() === this.cityId.toString()
    },
    setPageParams: function(e) {
      this.cityId = e.cityId, this.cityName = e.cityName, this.keyword = e.keyword, this.activeTab = e.activeTab, this.queryFilter = e.queryFilter, this.noTab = e.noTab, this.user = e.user, this.setIsLocal()
    },
    setCityIdAndKeyword: function(e) {
      "cityId" in e && (this.cityId = e.cityId, this.setIsLocal()), "cityName" in e && this.setCityName(e.cityName), "keyword" in e && (this.keyword = e.keyword), "tab" in e && this.setActiveTab(e.tab)
    },
    setCityName: function(e) {
      this.cityName = e
    },
    setTabCompleted: function(e) {
      this.tabCompleted = e
    },
    setTabAllInfo: function(e) {
      this.tabAllInfo = e, this.preloadOtherTabsData()
    },
    setActiveTab: function(e) {
      this.activeTab = e, this.cityId && this.searchCompleted && (this.tabDataList[e] || this.search({
        page: 1,
        tabIndex: e,
        clearTabData: !0
      }))
    },
    setBackHotelConfig: function(e) {
      this.backHotelConfig = e
    },
    setBackSceneryInfo: function(e) {
      this.backSceneryInfo = e
    },
    setBackListFlag: function(e) {
      this.backListFlag = e
    },
    setJumpSearchFlag: function(e) {
      this.jumpSearchFlag = e
    },
    setJumpBk3Flag: function(e) {
      this.jumpBk3Flag = e
    },
    setHasFaceCouponPop: function(e) {
      this.hasFaceCouponPop = e
    },
    initSelectFilterItems: function(e) {
      if (this.queryFilter.length && e.searchResult) {
        var t = e.searchResult.filters;
        t && t.length && ((0, d.initFilters)(t, this.queryFilter), e.selectFilterItems = [].concat(a(this.queryFilter)).filter((function(e) {
          return !!e.name
        })), this.queryFilter = [])
      }
    },
    addSelectFilterItem: function(e, t, r, s) {
      var n = this.tabDataList[this.activeTab],
        i = n.selectFilterItems,
        o = n.searchResult;
      if (o && o.filters && o.filters.length && !i.some((function(e) {
          return e.type === t && e.value === r
        }))) {
        var c = o.filters.findIndex((function(t) {
          return t.type === e
        }));
        this.setTabSelectFilterItems(this.activeTab, [].concat(a(i), [{
          menuIndex: c,
          type: t,
          value: r,
          name: s
        }]))
      }
    },
    resetPageData: function() {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              for (t.preloadOtherTabs = !1, t.inited = !1, a = 0; a < t.tabDataList.length; a++) t.tabDataList[a] = null, t.setTabResourceValue(a, 1, []);
              if (t.productRecommends = [], t.noTab && t.setTabCompleted(!0), t.searchCompleted) {
                e.next = 8;
                break
              }
              return e.next = 8, t.checkLbs();
            case 8:
              t.search({
                page: 1,
                tabIndex: t.activeTab,
                clearTabData: !0
              }), setTimeout((function() {
                t.setPageScroll(0, !1, !0)
              }), 200);
            case 10:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    setTabResourceValue: function(e, t, r) {
      this.setTabResourcesFn && this.setTabResourcesFn(e, t, r)
    },
    setPageScroll: function(e, t, r) {
      var a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      this.setPageScrollTopFn && this.setPageScrollTopFn(e, t, r, a)
    },
    checkLbs: function() {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (e.prev = 0, t.locationInfo && t.locationInfo.time && !(Date.now() - t.locationInfo.time > 3e5)) {
                e.next = 6;
                break
              }
              return e.next = 4, (0, l.promiseWithTimeout)((0, i.getLocationInfo)(), 2e3);
            case 4:
              a = e.sent, t.setLocationInfo(a);
            case 6:
              e.next = 11;
              break;
            case 8:
              e.prev = 8, e.t0 = e.catch(0), console.log("checkLbs error", e.t0);
            case 11:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [0, 8]
        ])
      })))()
    },
    refreshLbs: function() {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, i.getLocationInfo)(0, !0);
            case 2:
              a = e.sent, t.setLocationInfo(a);
            case 4:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    setLocationInfo: function(e) {
      this.locationInfo = e, this.setIsLocal()
    },
    setTabData: function(e, t) {
      if (0 === this.tabDataList.length) {
        var r = new Array(t + 1);
        r[t] = e, this.tabDataList = r
      } else this.tabDataList[t] = e
    },
    setTabSelectFilterMenuItems: function(e, t, r) {
      var s = this.tabDataList[e].selectFilterItems.filter((function(e) {
        return e.menuIndex !== t
      }));
      this.setTabSelectFilterItems(e, [].concat(a(s), a(r)))
    },
    setTabSelectFilterItems: function(e, t) {
      var r = this,
        a = this.tabDataList[e];
      a.resultInited = !1, a.selectFilterItems = t.filter((function(e) {
        return !!e.name
      })), wx.nextTick((function() {
        r.setPageScroll(0, !0), r.search({
          page: 1,
          tabIndex: e,
          clearTabData: !1
        })
      }))
    },
    nextPage: function() {
      var e = this.tabDataList[this.activeTab];
      !e || e.loading || e.pageFinished || this.search({
        page: e.page + 1,
        tabIndex: this.activeTab,
        clearTabData: !1
      })
    },
    get currentTabData() {
      return this.tabDataList ? this.tabDataList[this.activeTab] : null
    },
    search: function(t) {
      var a = this;
      return r(e().mark((function r() {
        var n, i, c, u, d, h, y, g, v, R, _, L, F;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return i = (n = t || {}).page, c = void 0 === i ? 1 : i, u = n.tabIndex, d = void 0 === u ? a.activeTab : u, h = n.clearTabData, g = s({}, t || {}, {
                page: c,
                tabIndex: d,
                clearTabData: y = void 0 !== h && h
              }), (v = a.tabDataList[d] || JSON.parse(JSON.stringify(I))).page = c, e.prev = 4, a.searchRequest && v.searchResult && a.searchRequest.cancel(), 1 === c && (v.resultInited = !1, v.pageFinished = !1), v.searchResult && (y ? Object.assign(v, {
                searchResult: s({}, v.searchResult, {
                  filters: [],
                  fastFilters: [],
                  recommendResources: [],
                  fewResults: 0
                })
              }) : 1 === c && Object.assign(v, {
                searchResult: s({}, v.searchResult, {
                  recommendResources: [],
                  fewResults: 0
                })
              })), v.loading = !0, a.setTabData(v, d), R = a.getSearchParams(c, d), _ = o.default.searchList({
                params: R,
                retryCount: 1
              }), a.searchRequest = (0, l.createCancelablePromise)(_), e.next = 15, a.searchRequest;
            case 15:
              if (L = e.sent, !b.default.isFirstPageClearTabNetworkError(c, y, L)) {
                e.next = 19;
                break
              }
              return b.default.handleSearchListFail(g, L), e.abrupt("return");
            case 19:
              y || (L.Body = s({}, L.Body, {
                filters: v.searchResult && v.searchResult.filters || [],
                fastFilters: v.searchResult && v.searchResult.fastFilters || []
              })), L.Body && L.Body.abTestResult && (a.abTestResult = L.Body.abTestResult), L.Body && L.Body.resources && (F = L.Body.resources || [], a.setTabResourcesFn && a.setTabResourcesFn(d, c, F), v.resourceCount += F.length, a.memberType = L.Body.memberType || 0, a.getProductRecommend(F, d, L.Body.abTestResult), delete L.Body.resources), L.Body && L.Body.recommendResources && L.Body.recommendResources.forEach((function(e) {
                Object.assign(e, {
                  isHidden: Number((e.showPrice ? e.showPrice.showDesc : 0) || e.showPriceDesc),
                  resourceHeadImage: (0, p.newSetImageSize)(e.resourceHeadImage, "400x600"),
                  listType: "recommend",
                  __key: e.resourceId + "_" + e.bizType + "_" + d
                })
              })), 1 === c ? (v.searchResult = L.Body || {}, v.dataKey = Date.now()) : v.searchResult && L.Body && (v.searchResult.total = L.Body.total || 0, v.searchResult.recommendResources = (v.searchResult.recommendResources || []).concat(L.Body.recommendResources || []), v.searchResult.responseId = L.Body.responseId || "", v.searchResult.fewResults = L.Body.fewResults), v.pageFinished = !v.searchResult || c * T >= (v.searchResult.total || 0), 200 !== L.StateCode ? v.requestStatus = 2003 === L.StateCode ? m.ApiRequestStatus.EMPTY : m.ApiRequestStatus.FAIL : v.requestStatus = m.ApiRequestStatus.DEFAULT, b.default.markSuccess({
                type: "searchList",
                tabIndex: d,
                _networkRecoverRetry: g._networkRecoverRetry
              }), e.next = 32;
              break;
            case 29:
              e.prev = 29, e.t0 = e.catch(4), "Promise canceled" !== e.t0 && (v.pageFinished = !0, b.default.isFirstPageClearTabNetworkError(c, y, e.t0) ? b.default.handleSearchListFail(g, e.t0) : v.requestStatus = m.ApiRequestStatus.FAIL);
            case 32:
              return e.prev = 32, v.loading = !1, v.inited = !0, v.resultInited = !0, a.searchCompleted || a.initSelectFilterItems(v), wx.nextTick((function() {
                a.setTabData(v, d)
              })), a.inited = !0, a.searchCompleted || wx.nextTick((function() {
                a.searchCompleted = !0, f.EventTrack.track(100583), f.EventTrack.track(100690)
              })), a.preloadOtherTabsData(), 1 === c && (v.searchResult && !v.searchResult.total && f.EventTrack.track(100598, v.searchResult.recommendResources && v.searchResult.recommendResources.length > 0), a.setPageScroll(0, !0, !1, d)), e.finish(32);
            case 43:
            case "end":
              return e.stop()
          }
        }), r, a, [
          [4, 29, 32, 43]
        ])
      })))()
    },
    getSearchParams: function(e, t) {
      var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if (null === r)
        if (this.queryFilter.length) r = this.queryFilter;
        else {
          var a = this.tabDataList[t];
          r = a ? a.selectFilterItems : []
        } var s = c.default.getOptions(),
        n = s.distanceFrom,
        i = s.lon,
        o = s.lat,
        u = s.poiName,
        l = s.poiCityId,
        d = s.poiRange,
        h = s.sid,
        f = (s.refId, s.of, s.ch, s.if, s.locationCityId),
        p = this.locationInfo || {},
        b = p.latitude,
        m = void 0 === b ? "" : b,
        y = p.longitude,
        g = void 0 === y ? "" : y,
        I = p.cityId,
        v = void 0 === I ? "" : I;
      return {
        chooseDestId: Number(this.cityId),
        keyword: this.keyword,
        tabType: t,
        page: e,
        pageSize: T,
        filters: r || this.tabDataList[t].selectFilterItems,
        isNeedHasUser: this.user.unionId ? 1 : 0,
        userInfo: {
          unionId: this.user.unionId,
          openId: this.user.openId,
          memberId: this.user.memberId,
          lat: m,
          lon: g,
          locationCityId: f || v,
          permanentCityId: this.residentCityId
        },
        locationPrefix: n,
        refId: c.default.getRefid(),
        of: c.default.getOf(),
        ch: c.default.getNewCh(),
        ifValue: c.default.getIf(),
        allFilters: this.searchCompleted ? 0 : 1,
        poiInfo: {
          poiName: u,
          cityId: l,
          lat: Number(o),
          lon: Number(i),
          range: Number(d)
        },
        poiIdList: h ? h.split(",").filter((function(e) {
          return e
        })).map((function(e) {
          return Number(e)
        })) : void 0
      }
    },
    getProductRecommend: function(t, s, n) {
      var i = this;
      return r(e().mark((function r() {
        var s, c, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              if (s = n && n["20260331_WX_BK2xiaoweiba"] || "", (c = t.filter((function(e) {
                  return "scenery" === e.bizType && ("B" === s ? e.goodsTypeIds && e.goodsTypeIds.length : e.navBarIdList && e.navBarIdList.length)
                })).map((function(e) {
                  var t = e.resourceId,
                    r = e.resourceName,
                    a = e.cityId,
                    n = e.cityName,
                    i = e.baiduLat,
                    o = e.baiduLon,
                    c = e.navBarIdList,
                    u = e.countryId,
                    l = e.goodsTypeIds;
                  return {
                    sceneryId: t || "",
                    name: r,
                    categoryCodeList: "B" === s ? l : c,
                    lat: i,
                    lon: o,
                    locType: "BD09",
                    cityId: a,
                    cityName: n,
                    countryId: u
                  }
                }))).length) {
                e.next = 6;
                break
              }
              return e.abrupt("return");
            case 6:
              return e.prev = 6, e.next = 9, o.default.recommendProduct({
                params: {
                  sceneryInfoList: c,
                  abTestVersionList: [{
                    expNo: "20260331_WX_BK2xiaoweiba",
                    version: s
                  }],
                  userKey: i.user.unionId
                }
              });
            case 9:
              (u = e.sent) && u.Body && u.Body.list && (i.productRecommends = [].concat(a(u.Body.list), a(i.productRecommends))), e.next = 16;
              break;
            case 13:
              e.prev = 13, e.t0 = e.catch(6), console.log("get_productRecommend_error", e.t0);
            case 16:
            case "end":
              return e.stop()
          }
        }), r, i, [
          [6, 13]
        ])
      })))()
    },
    preloadOtherTabsData: function() {},
    getHotelConfigAsync: function() {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, o.default.getBaseConfig({
                resource: "listNode"
              });
            case 3:
              if (!((a = e.sent) && 200 === a.StateCode && a.Body && a.Body.listIntersectHotelConfig)) {
                e.next = 6;
                break
              }
              return e.abrupt("return", a.Body.listIntersectHotelConfig);
            case 6:
              e.next = 11;
              break;
            case 8:
              e.prev = 8, e.t0 = e.catch(0), console.log("get_backHotelConfig_error", e.t0);
            case 11:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [0, 8]
        ])
      })))()
    },
    getHotelConfig: function() {
      var t = this;
      return r(e().mark((function r() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (null !== t.backHotelConfig) {
                e.next = 6;
                break
              }
              return e.t0 = t, e.next = 4, t.getHotelConfigAsync();
            case 4:
              e.t1 = e.sent, e.t0.setBackHotelConfig.call(e.t0, e.t1);
            case 6:
              return e.abrupt("return", t.backHotelConfig);
            case 7:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getResidentCity: function() {
      var t = this;
      return r(e().mark((function r() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, u.default.getResidentCity();
            case 3:
              (a = e.sent) && (t.residentCityId = a.cityId, t.residentCityName = a.cityName), e.next = 10;
              break;
            case 7:
              e.prev = 7, e.t0 = e.catch(0), console.log("getResidentCity error", e.t0);
            case 10:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [0, 7]
        ])
      })))()
    },
    getPromotionPlans: function() {
      var t = this;
      return r(e().mark((function r() {
        var a, s, n, i, c, u, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return t.bannerLoading = !0, a = {
                cityId: t.cityId,
                positionCodes: ["P8_7_0_0_1_0_2", "P8_1_3_3_2_6_1", "P8_1_3_2_2_6_1", "P8_1_3_1_2_6_1"],
                platform: h.default.platId
              }, e.prev = 2, e.next = 5, o.default.getPromotionPlans({
                params: a
              });
            case 5:
              s = e.sent, n = s && s.Body ? s.Body : [], i = n.filter((function(e) {
                return "P8_7_0_0_1_0_2" === e.code
              })), t.headerBg = i.length && i[0] && i[0].plans && i[0].plans.length && i[0].plans[0] ? i[0].plans[0] : null, c = n.filter((function(e) {
                return "P8_1_3_1_2_6_1" === e.code
              })), t.bannerCombined = c.length && c[0] && c[0].plans ? c[0].plans : [], u = n.filter((function(e) {
                return "P8_1_3_2_2_6_1" === e.code
              })), t.bannerScenery = u.length && u[0] && u[0].plans ? u[0].plans : [], l = n.filter((function(e) {
                return "P8_1_3_3_2_6_1" === e.code
              })), t.bannerDayTrip = l.length && l[0] && l[0].plans ? l[0].plans : [];
            case 15:
              return e.prev = 15, t.bannerLoading = !1, e.finish(15);
            case 18:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [2, , 15, 18]
        ])
      })))()
    }
  }))), v.listStore
};
var n = require("../miniStore.js"),
  i = require("../../utils/location"),
  o = t(require("../../utils/api.js")),
  c = t(require("../../utils/navigation")),
  u = t(require("../../utils/User")),
  l = require("../../utils/promise"),
  d = require("../../pages/scenery/list/utils"),
  h = t(require("../../utils/config")),
  f = require("../../track/eventTrack"),
  p = require("../../utils/index.js"),
  b = t(require("../../pages/scenery/list/networkRecover")),
  m = require("../../utils/enum"),
  y = (wx.tn.regeneratorRuntime, exports.ListFilterItemType = {
    DEFAULT: "",
    SORT: "SORT",
    THEME: "THEME",
    LOCATION_DISTANCE: "LOCATION_DISTANCE",
    ALL_TAB_FILTER: "ALL_TAB_FILTER",
    SCENERY_FILTER: "SCENERY_FILTER",
    TRAVEL_OPTION: "TRAVEL_OPTION",
    DAY_TRAVEL_FILTER: "DAY_TRAVEL_FILTER",
    FAST_TAG: "FAST_TAG"
  }, function() {
    return {
      cityId: "",
      cityName: "",
      keyword: "",
      noTab: !1,
      activeTab: "",
      tabDataList: [],
      inited: !1,
      tabCompleted: !1,
      tabAllInfo: null,
      locationInfo: null,
      residentCityId: "",
      residentCityName: "",
      user: {
        unionId: "",
        openId: "",
        memberId: "",
        sectoken: ""
      },
      queryFilter: [],
      searchCompleted: !1,
      memberType: 0,
      productRecommends: [],
      isLocal: !1,
      searchRequest: null,
      otherTabsPreloaded: !1,
      backHotelConfig: null,
      backSceneryInfo: null,
      backListFlag: !1,
      jumpSearchFlag: !1,
      jumpBk3Flag: !1,
      setPageScrollTopFn: null,
      headerBg: null,
      bannerCombined: [],
      bannerScenery: [],
      bannerDayTrip: [],
      bannerLoading: !1,
      setTabResourcesFn: null,
      hasFaceCouponPop: !1
    }
  }),
  g = y(),
  I = {
    selectFilterItems: [],
    page: 1,
    pageFinished: !1,
    loading: !1,
    scrollTop: 0,
    requestStatus: m.ApiRequestStatus.DEFAULT,
    dataKey: 0,
    inited: !1,
    resourceCount: 0,
    resultInited: !1
  },
  T = 20;