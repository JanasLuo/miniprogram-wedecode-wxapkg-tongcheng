var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(o, i) {
        try {
          var a = e[o](i),
            s = a.value
        } catch (t) {
          return void r(t)
        }
        return a.done ? void t(s) : Promise.resolve(s).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var r = require("../../new/script/base"),
  n = require("../../script/tUtil.js"),
  o = new r.BaseTpl;
Component({
  properties: {},
  data: {
    stopOverData: []
  },
  created: function() {
    this.newStopOverPop = this.selectComponent("#newStopOverPop"), this.newStopOverPop.setConfig({
      title: "经停站",
      scrollToView: {
        component: this,
        referToNode: ".line-list",
        targetNode: "#start"
      }
    })
  },
  methods: {
    open: function(t, e) {
      e && this.newStopOverPop.setConfig(e), this.getStopOver(t)
    },
    getStopOver: function(r) {
      var i = this;
      return e(t().mark((function e() {
        var a, s, u, p;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (wx.showLoading({
                  mask: !0
                }), a = r.fromDate.replace(/-/g, ""), !r.isPreRob) {
                t.next = 8;
                break
              }
              return t.next = 5, i.getPreSaleDays();
            case 5:
              s = t.sent, u = n.getServerDate(), a = n.formatDate(n.getNewTime(u, s - 1), "yyyyMMdd");
            case 8:
              p = {
                trainCode: r.trainCode,
                stationCode: r.startStationCode,
                date: a,
                queryType: "D"
              }, o.apiPost(o.tApi.trainRealInfo, p).then((function(t) {
                wx.hideLoading(), t && t.stationList && t.stationList.length ? i.parseStopOver(t, r) : i.parseStopOver(null, r)
              })).catch((function() {
                wx.hideLoading(), i.parseStopOver(null, r)
              }));
            case 10:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    getPreSaleDays: function() {
      var r = this;
      return e(t().mark((function e() {
        var n, i, a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, o.apiGet(o.tApi.querySaleDays);
            case 3:
              if (n = t.sent, i = n.preB, a = +i.preDays, !isNaN(a)) {
                t.next = 8;
                break
              }
              return t.abrupt("return", 1);
            case 8:
              return t.abrupt("return", a);
            case 11:
              return t.prev = 11, t.t0 = t.catch(0), t.abrupt("return", 1);
            case 14:
            case "end":
              return t.stop()
          }
        }), e, r, [
          [0, 11]
        ])
      })))()
    },
    parseStopOver: function(t, e) {
      for (var r = t && t.stationList || Array.from({
          length: 11
        }, (function() {
          return {
            station: "- -",
            arriveTime: "- -",
            startTime: "- -",
            stopTime: "- -",
            info: "- - "
          }
        })), n = "", o = "", i = -1, a = -1, s = 0; s < r.length && !(i > -1 && a > -1); s++) {
        var u = r[s];
        u.station == e.fromCity && (n = u.station, i = s), u.station == e.toCity && (o = u.station, a = s), t || 3 !== s || (u.station = e.fromCity, n = e.fromCity, i = s), t || 9 !== s || (u.station = e.toCity, o = e.toCity, a = s)
      }
      r.forEach((function(e, s) {
        t && 0 == s && (e.arriveTime = "----", e.stopTime = "始发"), t && s == r.length - 1 && (e.startTime = "----", e.stopTime = "终点"), e.info.indexOf("晚点") > -1 && (e.info = '<i style="color: #FF7446; font-style: normal;">' + e.info + "</i>"), e.info.indexOf("早") > -1 && (e.info = '<i style="color: #06C584; font-style: normal;">' + e.info + "</i>");
        var u = s >= i && a >= s,
          p = e.station == n,
          c = e.station == o;
        p && s, e.curClass = function(t, e, r) {
          return e ? "cur start" : r ? "cur end" : t ? "" : "cur disable"
        }(u, p, c), e.tid = p ? "start" : ""
      })), this.setData({
        stopOverData: r
      }), this.newStopOverPop.show()
    }
  }
});