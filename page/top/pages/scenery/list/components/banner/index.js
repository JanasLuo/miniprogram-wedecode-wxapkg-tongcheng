var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var n, r = require("../../../../../utils/proxy"),
  t = require("../../../../../stores/index"),
  i = require("../../../../../utils/navigation"),
  a = (n = i) && n.__esModule ? n : {
    default: n
  };
require("../../../../../utils/index"), wx.tn.regeneratorRuntime;
(0, r.$Component)({
  properties: {
    _tabIndex: {
      type: Number,
      value: -1
    }
  },
  data: {
    itemClass: "banner-img-" + Math.random().toString().replace(".", "")
  },
  lifetimes: {
    attached: function() {
      var n = this;
      return function(e) {
        return function() {
          var n = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function t(i, a) {
              try {
                var o = n[i](a),
                  u = o.value
              } catch (e) {
                return void r(e)
              }
              return o.done ? void e(u) : Promise.resolve(u).then((function(e) {
                t("next", e)
              }), (function(e) {
                t("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              i = (0, t.getListStore)(), n.storeBindings = (0, t.createStoreBindings)(n, {
                store: i,
                fields: {
                  bannerLoading: "bannerLoading",
                  currentBanner: function() {
                    return [i.bannerCombined, i.bannerScenery, i.bannerDayTrip][this.properties._tabIndex]
                  }
                }
              });
            case 2:
            case "end":
              return e.stop()
          }
        }), r, n)
      })))()
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    jumpHandler: function(e) {
      var n = e.currentTarget.dataset.url;
      a.default.go({
        url: n
      })
    }
  }
});