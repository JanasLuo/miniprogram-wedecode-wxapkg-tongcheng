var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.default = Behavior({
  data: {
    refreshTimeConfig: 18e4,
    lastTimestamp: null
  },
  methods: {
    updateRefreshTimeConfig: function(e) {
      this.setData({
        refreshTimeConfig: e || 18e4
      })
    },
    updateLastTimestamp: wx.tcUtil.debounce((function() {
      this.setData({
        lastTimestamp: (new Date).getTime()
      })
    }), 1e3),
    checkPageStayPop: function() {
      var t = this;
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
      }(e().mark((function r() {
        var a, n, i, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = t.data, n = a.refreshTimeConfig, i = a.lastTimestamp) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              if (s = (new Date).getTime(), !(s - i >= n)) {
                e.next = 9;
                break
              }
              return wx.showModal({
                title: "温馨提示",
                content: "页面停留时间较长，航班可能有变，为您重新查询",
                showCancel: !1,
                confirmText: "知道了",
                confirmColor: "#19C580",
                success: function() {
                  t.initFlightData && t.initFlightData(), t.pageStayTrack(240)
                }
              }), t.pageStayTrack(239), e.abrupt("return", !0);
            case 9:
              return e.abrupt("return", !1);
            case 10:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    pageStayTrack: function(e) {
      this.htTrackB1wb && this.htTrackB1wb(e, {
        baseParams: this.data.searchParams || {}
      })
    }
  }
});