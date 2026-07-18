require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, r = require("../../../../../utils/proxy"),
  s = require("../../../../../utils/api"),
  i = (t = s) && t.__esModule ? t : {
    default: t
  },
  o = require("../../../../../utils/util"),
  a = require("../../../../../stores/index"),
  n = require("./utils");
(0, r.$Component)({
  searchStore: null,
  properties: {
    cityId: {
      type: String,
      value: ""
    },
    cityName: {
      type: String,
      value: ""
    },
    offsetTop: {
      type: Number,
      value: 0
    },
    citySelectFrom: {
      type: String,
      value: ""
    },
    keyword: {
      type: String,
      value: "",
      observer: wx.tcUtil.debounce((function(e) {
        e ? this.search() : this.searchStore.setSearchResult(null)
      }), 200)
    }
  },
  data: {
    searchErrorVisible: !1,
    scrollTop: 0
  },
  lifetimes: {
    attached: function() {
      var e = (0, a.getSearchStore)();
      this.searchStore = e, this.storeBindings = (0, a.createStoreBindings)(this, {
        store: this.searchStore,
        fields: {
          statusBarHeight: "statusBarHeight",
          navBarHeight: "navBarHeight",
          isCitySelect: "isCitySelect",
          hotSearchWord: "hotSearchWord",
          searchResult: "searchResult",
          resourceList: function() {
            var e = this.searchStore.searchResult;
            return e && e.resources || []
          },
          noCityDestResult: function() {
            var e = this.searchStore,
              t = e.isCitySelect,
              r = e.searchResult,
              s = e.keyword;
            return t && r && r.resources && 0 === r.resources.length && s
          }
        }
      })
    },
    ready: function() {}
  },
  methods: {
    useItemClick: function(e) {
      var t = e.detail,
        r = t.resource,
        s = t.index;
      this.triggerEvent("useItemClick", {
        resource: r,
        index: s
      })
    },
    sugItemClick: function(e) {
      var t = e.currentTarget.dataset.item,
        r = this.searchStore.isCitySelect;
      if (this.triggerEvent("useItemClick", {
          resource: t
        }), r) {
        var s = this.properties,
          i = s.cityId,
          o = s.cityName,
          a = (0, n.getCitySearchInfo)(t, i, o),
          c = a.cityId,
          u = a.cityName,
          l = a.countryId,
          h = a.keyword;
        if (0 === c || "" === u) return;
        this.triggerEvent("useCitySug", {
          cityInfo: {
            isSearchSelect: !0,
            cityId: c,
            shortName: u,
            countryId: l,
            keyword: h
          }
        })
      }
    },
    search: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function s(i, o) {
              try {
                var a = t[i](o),
                  n = a.value
              } catch (e) {
                return void r(e)
              }
              return a.done ? void e(n) : Promise.resolve(n).then((function(e) {
                s("next", e)
              }), (function(e) {
                s("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var s, o, a, n, c, u, l, h, d, y, p, f, v, S, m, g, I, b, C;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t.setData({
                  searchErrorVisible: !1
                }), s = t.searchStore, o = s.keyword, a = s.cityId, n = s.businessType, c = s.isCitySelect, u = s.user, l = s.residentCityId, h = s.locationInfo, !o) {
                e.next = 19;
                break
              }
              return y = (d = h || {}).latitude, p = void 0 === y ? 0 : y, f = d.longitude, v = void 0 === f ? 0 : f, S = d.cityId, m = void 0 === S ? "" : S, g = !getApp().globalData.diyIsClosed, e.prev = 5, I = c ? i.default.getCitySearchResult : i.default.getSearchResult, e.next = 9, I({
                params: {
                  keyword: o,
                  personSwitch: g ? 1 : 0,
                  isNeedHasUser: 1,
                  chooseDestId: a,
                  userInfo: {
                    unionId: u && u.unionId || "",
                    openId: u && u.openId || "",
                    lat: p,
                    lon: v,
                    locationCityId: m,
                    permanentCityId: l || ""
                  },
                  sort: 2 === n ? 2 : 1
                }
              });
            case 9:
              200 === (b = e.sent).StateCode ? (C = t.processSearchResult(b.Body, o, c), t.searchStore.setSearchResult(C)) : (t.searchStore.setSearchResult(null), t.setData({
                searchErrorVisible: !0
              })), e.next = 16;
              break;
            case 13:
              e.prev = 13, e.t0 = e.catch(5), t.setData({
                searchErrorVisible: !0
              });
            case 16:
              return e.prev = 16, wx.nextTick((function() {
                t.setData({
                  scrollTop: 0
                })
              })), e.finish(16);
            case 19:
            case "end":
              return e.stop()
          }
        }), r, t, [
          [5, 13, 16, 19]
        ])
      })))()
    },
    processSearchResult: function(e, t, r) {
      var s = this;
      return e ? (e.resources && e.resources.length && (r && "index" === this.data.citySelectFrom && (e.resources = e.resources.filter((function(e) {
        return Number(e.destLevel) > 2
      }))), e.resources.forEach((function(e) {
        e.promotionLabelListStr = [], e.hotDestLabels = [];
        var r = e.viewType,
          i = e.promotionLabelList,
          a = e.hotDest;
        "scenery" === r && i && i.length && (e.promotionLabelListStr = i.map((function(e) {
          return e.label || ""
        }))), a && a.length && (e.hotDestLabels = a.map((function(e) {
          return e.shortName || e.name || ""
        })) || []);
        var c = e.title,
          u = void 0 === c ? "" : c,
          l = e.resourceCount,
          h = void 0 === l ? "" : l,
          d = e.secondTitleList,
          y = u;
        !s.searchStore.isCitySelect || "" !== h && "0" !== h || (y += "(暂无可售景点)");
        var p = t.trim(),
          f = p ? (0, o.dynamicRegexTest)(p, "i") : null,
          v = '<span style="color: #00b075;">' + p + "</span>";
        e.formatedTitle = p && y ? y.replace(f, v) : y;
        var S = [];
        if (d)
          if (p && f.test(u)) S = d;
          else {
            var m = !1;
            S = d.map((function(e) {
              return p && !m && e.includes(p) ? (m = !0, e.replace(f, v)) : e
            }))
          } e.formatedSecondTitleList = S;
        var g = (0, n.useTrackData)(e),
          I = g.exposureId,
          b = g.clickId;
        e.trackExposureId = I, e.trackClickId = b
      }))), e) : null
    }
  }
});