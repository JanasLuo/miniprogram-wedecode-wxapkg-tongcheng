var e = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}
var r, i = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        i = !0,
        n = !1,
        a = void 0;
      try {
        for (var c, o = e[Symbol.iterator](); !(i = (c = o.next()).done) && (r.push(c.value), !t || r.length !== t); i = !0);
      } catch (e) {
        n = !0, a = e
      } finally {
        try {
          !i && o.return && o.return()
        } finally {
          if (n) throw a
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = require("../../../../../../utils/proxy"),
  a = require("../../../../../../utils/api"),
  c = (r = a) && r.__esModule ? r : {
    default: r
  },
  o = require("../../../../../../stores/index"),
  s = require("../../../../../../utils/location");
(0, n.$Component)({
  searchStore: null,
  properties: {
    cityId: {
      type: String,
      value: "",
      observer: function(e) {
        e && this.fetchList()
      }
    }
  },
  data: {
    loading: !0,
    list: []
  },
  lifetimes: {
    attached: function() {
      var e = (0, o.getSearchStore)();
      this.searchStore = e, this.storeBindings = (0, o.createStoreBindings)(this, {
        store: this.searchStore,
        fields: {
          ch: function() {
            var e = this.searchStore.businessType;
            return 1 === e ? "12" : 2 === e ? "2063" : "2062"
          }
        }
      })
    },
    ready: function() {}
  },
  methods: {
    fetchList: function() {
      var r = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function i(n, a) {
              try {
                var c = t[n](a),
                  o = c.value
              } catch (e) {
                return void r(e)
              }
              return c.done ? void e(o) : Promise.resolve(o).then((function(e) {
                i("next", e)
              }), (function(e) {
                i("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function n() {
        var a, o, u, h, l, d, y, p, f, v;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, o = r.searchStore, u = o.cityId, h = o.cityName, l = [], d = [c.default.getHotSearch({
                params: {
                  cid: u,
                  isfromapi: 1,
                  rType: 25003
                },
                method: "GET"
              })], u && !h && d.push((0, s.getCityNameById)(u)), e.next = 7, Promise.all(d);
            case 7:
              y = e.sent, p = i(y, 2), f = p[0], (v = p[1]) && r.searchStore.setCityName(v), r.searchStore.cityName && l.push({
                Title: r.searchStore.cityName + "景点",
                iconUrl: "https://file.40017.cn/img140017cnproduct/mpwl/search/icon_city_scenery.png"
              }), (a = l).push.apply(a, t(f && f.content || [])), l = l.map((function(e) {
                var t = e.IsFromApi,
                  r = e.Title,
                  i = e.SearchTitle,
                  n = i || r || "";
                return {
                  title: n,
                  icon: e.iconUrl || "",
                  IsFromApi: t,
                  Title: r,
                  SearchTitle: i,
                  SearchResourceId: e.SearchResourceId,
                  searchresourceid: e.searchresourceid,
                  SearchDestinationId: e.SearchDestinationId,
                  SearchType: e.SearchType,
                  LinkModel: e.LinkModel,
                  __uniqueKey: n
                }
              })), r.setData({
                list: l
              });
            case 16:
              return e.prev = 16, r.setData({
                loading: !1
              }), e.finish(16);
            case 19:
            case "end":
              return e.stop()
          }
        }), n, r, [
          [0, , 16, 19]
        ])
      })))()
    },
    onItemClick: function(e) {
      var t = e.detail,
        r = this.data.ch,
        i = this.searchStore,
        n = i.cityId,
        a = i.cityName;
      if (0 !== t) {
        var c = this.data.list[t],
          o = c.IsFromApi,
          s = c.Title,
          u = c.SearchTitle,
          h = c.SearchResourceId,
          l = c.searchresourceid,
          d = c.SearchDestinationId,
          y = c.SearchType,
          p = c.LinkModel,
          f = u || s || "";
        if (1 === o) "scenery" === y ? this.triggerEvent("navigateToResource", {
          type: "detail",
          resourceId: l || h,
          title: f,
          ch: r
        }) : "destination" === y && this.triggerEvent("navigateToResource", {
          type: "list",
          cityId: Number(d),
          cityName: f,
          keyword: f,
          title: f,
          ch: r
        });
        else {
          var v = p || {},
            m = v.UrlType,
            g = v.JumpUrl;
          1 === m || 4 === m ? this.triggerEvent("navigateToResource", {
            type: "url",
            url: g,
            title: f,
            ch: r
          }) : 2 === m ? this.triggerEvent("navigateToResource", {
            type: "detail",
            resourceId: g,
            title: f,
            ch: r
          }) : 3 === m && this.triggerEvent("navigateToResource", {
            type: "list",
            cityId: Number(g),
            cityName: f,
            keyword: f,
            title: f,
            ch: r
          })
        }
      } else this.triggerEvent("navigateToResource", {
        type: "list",
        cityId: n,
        cityName: a,
        keyword: a,
        title: a,
        ch: r
      })
    }
  }
});