var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var r = e(require("../../../../mergeTraincommon/new/script/reqService")),
  n = (e(require("../../../../mergeTraincommon/new/script/api")), require("../../../../mergeTraincommon/script/tUtil"));
Component({
  properties: {
    extLoginPageArgs: {
      type: Object,
      value: {}
    }
  },
  data: {
    recList: []
  },
  methods: {
    init: function(e) {
      var a = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, r) {
            return function n(a, i) {
              try {
                var o = e[a](i),
                  c = o.value
              } catch (t) {
                return void r(t)
              }
              return o.done ? void t(c) : Promise.resolve(c).then((function(t) {
                n("next", t)
              }), (function(t) {
                n("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function i() {
        var o, c, s, u, d, m, f;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (o = e.depStationCode, c = e.arrStationCode, s = e.depDate, "A" === (u = e.ab) || "B" === u) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return "https://train.17u.cn/smarttravelbff/recommend/mix", d = {
                date: s,
                fromStationCode: o,
                toStationCode: c,
                sceneName: "LOGIN_12306",
                platId: 852
              }, t.next = 7, r.default.apiPost("https://train.17u.cn/smarttravelbff/recommend/mix", d);
            case 7:
              m = t.sent, f = n.shortObj(m, "mixPlans", []), a.setData({
                recList: f
              }), a.trackEvt("wx-12306denglu-car-show");
            case 11:
            case "end":
              return t.stop()
          }
        }), i, a)
      })))()
    },
    goToRec: function(t) {
      var e = n.shortObj(t, "currentTarget.dataset.item", null);
      e && e.jumpUrl && (this.trackEvt("wx-12306denglu-car-click"), wx.navigateTo({
        url: e.jumpUrl
      }))
    },
    trackEvt: function(t) {
      try {
        var e = this.data.extLoginPageArgs || {};
        if (!e.loadUseCar) return;
        var r = this.data.recList || [];
        if (!r.length) return;
        n.pushEvent(t, {
          from: e.depStationCode,
          to: e.arrStationCode,
          fromPage: e.fromPage,
          fromDate: e.depDate,
          rank: "A" === e.ab ? 2 : 1,
          Price: r[0].price
        })
      } catch (t) {}
    }
  },
  attached: function() {
    var t = this.data.extLoginPageArgs;
    return t.loadUseCar ? void this.init(t) : void this.setData({
      recList: []
    })
  }
});