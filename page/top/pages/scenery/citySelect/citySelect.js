require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function s(r, n) {
        try {
          var a = e[r](n),
            o = a.value
        } catch (t) {
          return void i(t)
        }
        return a.done ? void t(o) : Promise.resolve(o).then((function(t) {
          s("next", t)
        }), (function(t) {
          s("throw", t)
        }))
      }("next")
    }))
  }
}
var s = require("../../../utils/proxy"),
  r = require("../../../utils/enum.js"),
  n = e(require("../../../utils/api")),
  a = e(require("../../../utils/User")),
  o = e(require("../../../utils/navigation")),
  c = require("../../../stores/index"),
  u = require("../../../utils/location"),
  d = require("../../../utils/scroll"),
  h = require("../../../track/eventTrack");
require("../../../../../util/userInfo");
(0, s.$Page)({
  originCityData: {},
  cityObserver: null,
  IntersectionMap: {},
  changeLoading: !1,
  currentItemHeight: 0,
  contentClientHeight: 0,
  rpx2px: .5,
  searchStore: null,
  data: {
    requestStatus: r.ApiRequestStatus.DEFAULT,
    ApiRequestStatus: r.ApiRequestStatus,
    cityId: "",
    cityName: "",
    businessType: "1",
    fromPage: "",
    tabIndex: 0,
    tabs: [],
    sideBarList: [],
    locationCity: {
      cityId: "",
      cityName: "",
      latitude: 0,
      longitude: 0,
      countryId: ""
    },
    regionCitiesData: {},
    sideBarId: "city-history",
    resourceIntoView: "",
    sidebarScrollTop: 0,
    resourceScrollTop: 0,
    searchHeaderHeight: 0,
    _enterTimes: 0
  },
  onLoad: function(t) {
    var e = (0, c.getSearchStore)();
    this.searchStore = e, e.setNavBarHeight(), this.storeBindings = (0, c.createStoreBindings)(this, {
      store: e,
      fields: {
        statusBarHeight: "statusBarHeight",
        navBarHeight: "navBarHeight",
        keyword: "keyword"
      }
    }), this.pageInit(t), this.getCalcRpx2px(), e.getResidentCity(), this.setData({
      _enterTimes: Date.now()
    }), h.EventTrack.initConfig().finally((function() {
      h.EventTrack.track(100787)
    }))
  },
  onShow: function() {},
  onUnload: function() {
    this.storeBindings && this.storeBindings.destroyStoreBindings(), h.EventTrack.track(100789, Date.now() - this.data._enterTimes)
  },
  onReady: function() {
    var t = this;
    (0, d.getNodeRect)(this, ".search-header").then((function(e) {
      var i;
      i = e && e.height ? e.height : 74 * t.rpx2px, t.setData({
        searchHeaderHeight: i
      })
    })), h.EventTrack.track(100788)
  },
  pageInit: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var r, n, o, c, d, h;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return s.searchStore.setCitySelectPage({
              isCitySelect: !0,
              cityId: e.cityId || "",
              cityName: e.cityName || "",
              hotSearchWord: {
                title: "全球城市(如北京/beijing/bj)"
              }
            }), s.setData({
              cityId: e.cityId || "",
              cityName: e.cityName || "",
              businessType: e.businessType || "1",
              fromPage: e.fromPage || ""
            }), t.next = 4, a.default.getCacheUserInfo();
          case 4:
            return r = t.sent, n = r.unionId, o = r.openId, c = r.memberId, d = r.sectoken, s.searchStore.setUser({
              unionId: n,
              openId: o,
              memberId: c,
              sectoken: d
            }), s.initTabIndex(), s.fetchRegionCities(), t.next = 14, (0, u.getLocationInfo)();
          case 14:
            (h = t.sent) && h.cityId && s.setData({
              locationCity: h
            });
          case 16:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  fetchRegionCities: function() {
    var e = this;
    return i(t().mark((function i() {
      var s, a, o, c, u, d;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, s = e.searchStore.user, a = "2" === e.data.businessType ? "2" : "1", o = !1, c = wx.getStorageSync("scenery_city_select_cache") || {}, u = function(t) {
              var i = t.chinaTag,
                s = t.overseasTag;
              e.originCityData = t, e.setRegionCitiesData(), e.setData({
                tabs: [i, s]
              })
            }, c.data && c.expires && c.businessType === a && Date.now() - c.expires < 432e5 && (u(c.data), o = !0), t.next = 9, n.default.regionCities({
              params: {
                businessType: a,
                cache: 1,
                unionId: s && s.unionId || "",
                openId: s && s.openId || ""
              }
            });
          case 9:
            (d = t.sent) && d.Body && 200 === d.StateCode ? (o || u(d.Body), wx.setStorageSync("scenery_city_select_cache", {
              businessType: a,
              data: d.Body,
              expires: Date.now()
            })) : e.setData({
              requestStatus: r.ApiRequestStatus.FAIL
            }), t.next = 17;
            break;
          case 13:
            t.prev = 13, t.t0 = t.catch(0), e.setData({
              requestStatus: r.ApiRequestStatus.FAIL
            }), console.log("fetchRegionCities", t.t0);
          case 17:
          case "end":
            return t.stop()
        }
      }), i, e, [
        [0, 13]
      ])
    })))()
  },
  getHistoryCityList: function() {
    var t = this.data,
      e = t.tabIndex,
      i = t.locationCity,
      s = wx.getStorageSync(0 === e ? "scenery_history_selectcity_domestic" : "scenery_history_selectcity_overseas") || "",
      r = [];
    s.includes("[") && JSON.parse(s).forEach((function(t) {
      i.cityId != t.cityId && r.length < 2 && r.push(t)
    }));
    return r
  },
  setHistoryCityList: function(t, e) {
    var i = 0 === this.data.tabIndex ? "scenery_history_selectcity_domestic" : "scenery_history_selectcity_overseas";
    (t.isSearchSelect || e) && (i = "1" == t.countryId ? "scenery_history_selectcity_domestic" : "scenery_history_selectcity_overseas");
    var s = wx.getStorageSync(i) || "",
      r = [t];
    if (s.includes("[")) {
      var n = (r = JSON.parse(s)).findIndex((function(e) {
        return e.cityId === t.cityId
      }));
      n > -1 ? r.splice(n, 1) : r.length > 2 && r.pop(), r.unshift(t)
    }
    wx.setStorageSync(i, JSON.stringify(r))
  },
  useCitySug: function(t) {
    var e = t.detail.cityInfo;
    this.selectCity({
      detail: {
        cityInfo: e,
        isLocation: !1
      }
    })
  },
  initTabIndex: function() {
    var t = this.data.cityId,
      e = wx.getStorageSync("scenery_history_selectcity_domestic") || "",
      i = wx.getStorageSync("scenery_history_selectcity_overseas") || "",
      s = 0;
    e.includes(t) ? s = 0 : i.includes(t) && (s = 1), this.setData({
      tabIndex: s
    })
  },
  setRegionCitiesData: function() {
    var t = this,
      e = this.originCityData,
      i = e.china,
      s = e.overseas,
      r = 0 === this.data.tabIndex ? i : s,
      n = [{
        barId: "city-history",
        barName: "历史/热门"
      }];
    r.regionList.forEach((function(t, e) {
      n.push({
        barId: "city-region-" + e,
        barName: t.regionName || ""
      })
    })), r.letterList.forEach((function(t, e) {
      n.push({
        barId: "city-letter-" + e,
        barName: t.letter || ""
      })
    })), r.historyList = this.getHistoryCityList(), this.setData({
      sideBarList: n,
      regionCitiesData: r,
      sideBarId: "city-history"
    }, (function() {
      t.initObserver(), t.scrollToTop(), setTimeout((function() {
        t.changeLoading = !1
      }), 200)
    }))
  },
  changeCountryTab: function(t) {
    this.changeLoading = !0, this.setData({
      tabIndex: t.detail
    }), this.setRegionCitiesData()
  },
  setSideBarIndex: function(t) {
    var e = this;
    this.changeLoading = !0;
    var i = t.detail;
    this.setData({
      sideBarId: i,
      resourceIntoView: i
    }), setTimeout((function() {
      e.changeLoading = !1
    }), 100)
  },
  scrollToTop: function() {
    this.setData({
      sidebarScrollTop: 0,
      resourceScrollTop: 0
    })
  },
  initObserver: function() {
    var t = this;
    this.observer && (this.observer.disconnect(), this.observer = null), this.IntersectionMap = {}, this.cityObserver = this.createIntersectionObserver({
      thresholds: [0, .5, .9, 1],
      observeAll: !0
    }), this.cityObserver.relativeTo(".select-resource >>> .resource").observe(".select-resource >>> .select-city-box", (function(e) {
      t.IntersectionMap[e.id] = e.intersectionRatio, t.changeLoading || t.setActiveTab()
    })), this.currentItemHeight = 96 * this.rpx2px, (0, d.getNodeRect)(this, ".select-sidebar >>> .sidebar").then((function(e) {
      t.contentClientHeight = e.height
    }))
  },
  setActiveTab: function() {
    var t = "",
      e = 0;
    for (var i in this.IntersectionMap) this.IntersectionMap[i] > e && (e = this.IntersectionMap[i], t = i);
    t !== this.data.sideBarId && (this.setData({
      sideBarId: t
    }), this.getSideBarItemBottom(t))
  },
  getSideBarItemBottom: wx.tcUtil.debounce((function(t) {
    var e = this,
      i = this.contentClientHeight,
      s = this.currentItemHeight,
      r = this.data.sideBarList.findIndex((function(e) {
        return e.barId === t
      }));
    if (-1 !== r) {
      var n = r * s;
      this.createSelectorQuery().select(".select-sidebar >>> .sidebar").scrollOffset((function(t) {
        var a = t.scrollTop;
        n > a + i - s ? e.setData({
          sidebarScrollTop: s * (r + 2) - i
        }) : a > n && e.setData({
          sidebarScrollTop: s * r
        })
      })).exec()
    }
  }), 200),
  selectCity: function(t) {
    var e = t.detail,
      i = e.cityInfo,
      s = e.isLocation;
    this.setHistoryCityList(i, s);
    var r = this.getOpenerEventChannel();
    r && r.emit && r.emit("acceptSelectedCity", i), o.default.back({
      delta: 1
    })
  },
  refreshLocation: function() {
    var e = this;
    return i(t().mark((function i() {
      var s;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, (0, u.getLocationInfo)(0, !0);
          case 2:
            (s = t.sent) && s.cityId && e.setData({
              locationCity: s
            });
          case 4:
          case "end":
            return t.stop()
        }
      }), i, e)
    })))()
  },
  getCalcRpx2px: function() {
    var t = getApp(),
      e = .5;
    t.globalData && t.globalData.comSystemInfo && t.globalData.comSystemInfo.windowWidth && (this.rpx2px = e = t.globalData.comSystemInfo.windowWidth / 750), this.rpx2px = e
  },
  trackBackClick: function() {
    var t = this.data,
      e = t.cityId,
      i = t.locationCity;
    h.EventTrack.track(100796, {
      selectCityId: e,
      locationCityId: i && i.cityId || ""
    })
  }
});