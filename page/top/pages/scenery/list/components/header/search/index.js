var e = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var r = require("../../../../../../utils/proxy"),
  i = require("../../../../../../stores/index"),
  o = t(require("../../../../../../utils/api")),
  n = t(require("../../../../../../utils/navigation")),
  a = require("../../../utils"),
  s = require("../../../../../../utils/storage");
wx.tn.regeneratorRuntime;
(0, r.$Component)({
  data: {
    hotWords: [],
    hotWordsInited: !1
  },
  properties: {
    isSticky: {
      type: Boolean,
      value: !1
    },
    cityId: {
      type: null,
      value: "",
      observer: function(e) {
        e && this.fetchHotWords()
      }
    }
  },
  lifetimes: {
    attached: function() {
      var e = (0, i.getListStore)();
      this.storeBindings = (0, i.createStoreBindings)(this, {
        store: e,
        fields: {
          cityName: "cityName",
          keyword: "keyword",
          noTab: "noTab"
        }
      })
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    fetchHotWords: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function i(o, n) {
              try {
                var a = t[o](n),
                  s = a.value
              } catch (e) {
                return void r(e)
              }
              return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
                i("next", e)
              }), (function(e) {
                i("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var n, a, s, c, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n = (0, i.getListStore)(), a = n.locationInfo, s = n.cityId, c = n.user, e.prev = 1, e.next = 4, o.default.getHotWords({
                params: {
                  selectCityId: s,
                  locationCityId: a ? a.cityId : "",
                  lon: a && a.longitude || 0,
                  lat: a && a.latitude || 0,
                  changeCity: 1,
                  unionId: c && c.unionId || ""
                }
              });
            case 4:
              d = e.sent, t.setData({
                hotWords: d && d.Body || []
              }), e.next = 11;
              break;
            case 8:
              e.prev = 8, e.t0 = e.catch(1), console.log("fetchHotWords error", e.t0);
            case 11:
              return e.prev = 11, t.setData({
                hotWordsInited: !0
              }), e.finish(11);
            case 14:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [1, 8, 11, 14]
        ])
      })))()
    },
    handleClearKeyWord: function() {
      (0, a.resetCityIdAndKeyword)({
        keyword: ""
      }), this.goToSearchPage()
    },
    goToSearchPage: function(e) {
      var t = this;
      if (!this.navigating) {
        this.navigating = !0, setTimeout((function() {
          t.navigating = !1
        }), 2e3);
        var r = (0, i.getListStore)(),
          o = null;
        e && e.currentTarget && e.currentTarget.dataset && (o = e.currentTarget.dataset.hotWord);
        var s = r.cityId,
          c = r.cityName,
          d = r.activeTab,
          u = r.noTab,
          l = r.keyword,
          y = "1";
        0 === d ? y = "3" : 2 === d && (y = "2");
        var g = {
          cityId: String(s),
          cityName: c,
          fromPage: "list",
          businessType: y,
          noTab: u ? "1" : ""
        };
        if (o) {
          var h = o,
            v = h.title,
            f = h.jumpUrl,
            p = h.preTypeId,
            m = JSON.stringify({
              title: v,
              jumpUrl: f,
              preTypeId: p
            });
          g.hotSearchWord = encodeURIComponent(m)
        } else g.keyword = l;
        console.log("goto search by list", g), n.default.go({
          url: "/page/top/pages/scenery/search/search",
          params: g,
          events: {
            resetListState: function(e) {
              console.log("litsv2 back from search", e);
              var t = e.keyword,
                i = e.theme,
                o = e.pureKeyword,
                n = e.type,
                s = e.isTicket;
              if ((0, a.resetCityIdAndKeyword)({
                  keyword: t
                }), !o && !i) {
                var c = 0;
                "dayTripList" === n ? c = 2 : s && (c = 1), r.setActiveTab(c)
              }
            }
          }
        }), r.setJumpSearchFlag(!0)
      }
    },
    goToCityListPage: function() {
      var e = this;
      if (!this.navigating) {
        this.navigating = !0, setTimeout((function() {
          e.navigating = !1
        }), 2e3);
        console.log("goto citySelect by list");
        var t = (0, i.getListStore)(),
          r = {
            cityId: t.cityId,
            cityName: t.cityName,
            fromPage: "list",
            businessType: t.activeTab,
            noTab: t.noTab ? "1" : ""
          };
        n.default.go({
          url: "/page/top/pages/scenery/citySelect/citySelect",
          params: r,
          events: {
            acceptSelectedCity: function(e) {
              console.log("litsv2 back from citySelect", e), wx.setStorageSync(s.SCENERY_LIST_SELECTED_CITY, {
                id: String(e.cityId),
                name: e.shortName
              });
              var t = {
                cityId: e.cityId,
                cityName: e.shortName
              };
              e.keyword && (t.keyword = e.keyword), (0, a.resetCityIdAndKeyword)(t)
            }
          }
        })
      }
    }
  }
});