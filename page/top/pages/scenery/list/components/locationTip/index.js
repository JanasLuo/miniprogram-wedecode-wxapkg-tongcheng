var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(i, o) {
        try {
          var s = t[i](o),
            a = s.value
        } catch (e) {
          return void n(e)
        }
        return s.done ? void e(a) : Promise.resolve(a).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var n = require("../../../../../utils/proxy"),
  r = require("../../../../../stores/index"),
  i = require("../../utils");
wx.tn.regeneratorRuntime;
(0, n.$Component)({
  data: {
    visible: !0,
    _loading: !1
  },
  lifetimes: {
    attached: function() {
      var n = this;
      return t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              n.storeBindings = (0, r.createStoreBindings)(n, {
                store: (0, r.getListStore)(),
                fields: {
                  locationInfo: "locationInfo"
                }
              }), setTimeout((function() {
                n.close()
              }), 1e4);
            case 2:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    close: function() {
      this.setData({
        visible: !1
      })
    },
    startLbs: function() {
      var n = this;
      return t(e().mark((function t() {
        var o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!n.data._loading) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return n.setData({
                _loading: !0
              }), e.prev = 3, o = (0, r.getListStore)(), e.next = 7, o.refreshLbs();
            case 7:
              o.locationInfo && o.locationInfo.longitude && (wx.showToast({
                title: "刷新成功",
                icon: "none",
                duration: 2e3
              }), (0, i.resetCityIdAndKeyword)({
                cityId: o.locationInfo.cityId,
                cityName: o.locationInfo.cityName
              })), e.next = 13;
              break;
            case 10:
              e.prev = 10, e.t0 = e.catch(3), console.log("refreshLocation error", e.t0);
            case 13:
              return e.prev = 13, n.setData({
                _loading: !1
              }), e.finish(13);
            case 16:
            case "end":
              return e.stop()
          }
        }), t, n, [
          [3, 10, 13, 16]
        ])
      })))()
    }
  }
});