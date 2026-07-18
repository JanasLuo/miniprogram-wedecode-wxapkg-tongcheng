var e = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../../../utils/proxy"),
  r = require("../../../../../../stores/index");
wx.tn.regeneratorRuntime;
(0, t.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    _loading: !1
  },
  lifetimes: {
    attached: function() {
      var e = (0, r.getListStore)();
      this.storeBindings = (0, r.createStoreBindings)(this, {
        store: e,
        fields: {
          isLocal: "isLocal",
          address: function() {
            var t = e.isLocal,
              r = e.locationInfo,
              n = e.cityName;
            return t && r && r.address ? r.address.recommend : n + "市中心"
          }
        }
      })
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    refreshLocation: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function n(i, o) {
              try {
                var s = t[i](o),
                  a = s.value
              } catch (e) {
                return void r(e)
              }
              return s.done ? void e(a) : Promise.resolve(a).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function n() {
        var i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!t.data._loading) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return t.setData({
                _loading: !0
              }), e.prev = 3, i = (0, r.getListStore)(), e.next = 7, i.refreshLbs();
            case 7:
              i.locationInfo && wx.showToast({
                title: "刷新成功",
                icon: "none",
                duration: 2e3
              }), e.next = 13;
              break;
            case 10:
              e.prev = 10, e.t0 = e.catch(3), console.log("refreshLocation error", e.t0);
            case 13:
              return e.prev = 13, t.setData({
                _loading: !1
              }), e.finish(13);
            case 16:
            case "end":
              return e.stop()
          }
        }), n, t, [
          [3, 10, 13, 16]
        ])
      })))()
    }
  }
});