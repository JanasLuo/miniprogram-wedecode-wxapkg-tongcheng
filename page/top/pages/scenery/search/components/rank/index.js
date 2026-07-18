var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e, n = require("../../../../../utils/proxy"),
  r = require("../../../../../utils/api"),
  i = (e = r) && e.__esModule ? e : {
    default: e
  },
  o = require("../../../../../stores/index");
(0, n.$Component)({
  searchStore: null,
  properties: {
    pageInited: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        t && this.fetchList()
      }
    }
  },
  data: {
    rankList: [],
    loading: !0
  },
  lifetimes: {
    attached: function() {
      var t = (0, o.getSearchStore)();
      this.searchStore = t
    },
    ready: function() {}
  },
  methods: {
    fetchList: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, n) {
            return function r(i, o) {
              try {
                var c = e[i](o),
                  a = c.value
              } catch (t) {
                return void n(t)
              }
              return c.done ? void t(a) : Promise.resolve(a).then((function(t) {
                r("next", t)
              }), (function(t) {
                r("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function n() {
        var r, o, c, a, s, u, l, h, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = e.searchStore.locationInfo || {}, o = r.latitude, c = void 0 === o ? 0 : o, a = r.longitude, s = void 0 === a ? 0 : a, u = r.cityId, l = void 0 === u ? "" : u, t.prev = 1, t.next = 4, i.default.getSearchRank({
                params: {
                  lat: c,
                  lon: s,
                  locationCityId: l,
                  selectCityId: e.searchStore.cityId
                }
              });
            case 4:
              h = t.sent, d = [], h && h.hotList && h.hotList.length && h.hotList.forEach((function(t) {
                "1" === t.type ? (t.listInfo = {
                  titleImg: "https://file.40017.cn/img140017cnproduct/cn/s/2025/0124/country_icon.png",
                  ch: "2060",
                  trackEventIds: [100785, 100786]
                }, d[2] = t) : "2" === t.type ? (t.listInfo = {
                  titleImg: "https://file.40017.cn/img140017cnproduct/cn/s/2025/0124/hote_icon.png",
                  ch: "2058",
                  trackEventIds: [100781, 100782]
                }, d[0] = t) : "3" === t.type && (t.listInfo = {
                  titleImg: "https://file.40017.cn/img140017cnproduct/cn/s/2025/0124/newhot_icon.png",
                  ch: "2059",
                  trackEventIds: [100783, 100784]
                }, d[1] = t)
              })), d = d.filter((function(t) {
                return !!t
              })), e.setData({
                rankList: d.length > 2 ? d : []
              });
            case 9:
              return t.prev = 9, e.setData({
                loading: !1
              }), t.finish(9);
            case 12:
            case "end":
              return t.stop()
          }
        }), n, e, [
          [1, , 9, 12]
        ])
      })))()
    },
    onItemClick: function(t) {
      var e = t.currentTarget.dataset,
        n = e.item,
        r = e.listInfo;
      this.triggerEvent("navigateToResource", {
        type: "detail",
        resourceId: n.resId,
        title: n.name,
        ch: r.ch
      })
    }
  }
});