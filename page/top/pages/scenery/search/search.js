var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../utils/proxy"),
  r = require("../../../stores/index"),
  a = require("./utils"),
  n = require("./components/suggest/utils"),
  i = require("../../../utils/scroll"),
  s = require("../../../track/eventTrack");
(0, t.$Page)({
  rpx2px: .5,
  searchStore: null,
  data: {
    searchHeaderHeight: 0,
    _enterTimes: 0
  },
  onLoad: function(t) {
    var n = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, r) {
          return function a(n, i) {
            try {
              var s = t[n](i),
                o = s.value
            } catch (e) {
              return void r(e)
            }
            return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
              a("next", e)
            }), (function(e) {
              a("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function i() {
      var o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            o = (0, r.getSearchStore)(), n.searchStore = o, o.setNavBarHeight(), n.storeBindings = (0, r.createStoreBindings)(n, {
              store: n.searchStore,
              fields: {
                statusBarHeight: "statusBarHeight",
                navBarHeight: "navBarHeight",
                keyword: "keyword",
                cityId: "cityId",
                searchResult: "searchResult",
                pageInited: "pageInited"
              }
            }), (0, a.initPageParams)(t, o), n.getCalcRpx2px(), o.getResidentCity(), n.setData({
              _enterTimes: Date.now()
            }), s.EventTrack.initConfig().finally((function() {
              s.EventTrack.track(100731)
            }));
          case 9:
          case "end":
            return e.stop()
        }
      }), i, n)
    })))()
  },
  onReady: function() {
    var e = this;
    (0, i.getNodeRect)(this, ".search-header").then((function(t) {
      var r;
      r = t && t.height ? t.height : 74 * e.rpx2px, e.setData({
        searchHeaderHeight: r
      })
    })), s.EventTrack.track(100732)
  },
  onUnload: function() {
    this.storeBindings && this.storeBindings.destroyStoreBindings(), s.EventTrack.track(100733, Date.now() - this.data._enterTimes)
  },
  useItemClick: function(e) {
    var t = e.detail,
      r = t.resource,
      a = t.index;
    n.useItemClick.call(this, r, a)
  },
  useNavigateToResource: function(e) {
    var t = e.detail;
    a.useNavigateToResource.call(this, t)
  },
  getCalcRpx2px: function() {
    var e = getApp(),
      t = .5;
    e.globalData && e.globalData.comSystemInfo && e.globalData.comSystemInfo.windowWidth && (this.rpx2px = t = e.globalData.comSystemInfo.windowWidth / 750), this.rpx2px = t
  },
  trackBackClick: function() {
    s.EventTrack.track(100735)
  },
  trackBackExposure: function() {
    s.EventTrack.track(100736)
  }
});