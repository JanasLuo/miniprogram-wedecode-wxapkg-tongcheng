var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../common/js/activityAdHelper");
module.exports = Behavior({
  lifetimes: {
    ready: function() {
      "FF" === this.data.transferType && this.loadAirportSubsidiesAdHeadUrl("WX_Flight_Multi_B15FCKK", "B15FCKK", "flight")
    }
  },
  methods: {
    loadAirportSubsidiesAdHeadUrl: function(r, i) {
      var n = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function i(n, o) {
              try {
                var a = t[n](o),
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
      }(e().mark((function o() {
        var a, s, u, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = n.data.trafficInfos, s = void 0 === a ? [] : a, e.next = 3, (0, t.fetchActivityAdHeadUrl)({
                positionCode: r,
                positionKey: i
              }, s);
            case 3:
              (u = e.sent) && ((d = n.selectComponent("#airportSubsidiesPop")) && d.setAdHeadUrl(u));
            case 5:
            case "end":
              return e.stop()
          }
        }), o, n)
      })))()
    }
  }
});