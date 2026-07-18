var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(n, i) {
        try {
          var o = t[n](i),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var a = require("../../../../config"),
  r = require("../../../../util/tool"),
  n = require("../../../../util/track"),
  i = require("../../../../util/wrapConfig"),
  o = "cvg2021_xdj_度假_去旅行频道";
Component((0, i.wrapComponentConfig)({
  pageLifetimes: {
    show: function() {
      this.getUserAll()
    }
  },
  properties: {},
  data: {
    themeMap: {},
    userMapList: [],
    themeLoading: !0,
    userLoading: !0,
    aiView: !1
  },
  lifetimes: {
    attached: function() {
      this.getThemeMap()
    }
  },
  methods: {
    getUserAll: function() {
      var i = this;
      return t(e().mark((function t() {
        var s, u, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return s = i.data.userMapList, e.next = 3, (0, r.djRequest)({
                method: "POST",
                url: a.baseURL + "/vacation/webapp/map/userAll"
              });
            case 3:
              u = e.sent, c = u || [], i.setData({
                userMapList: c,
                userLoading: !1
              }, (function() {
                s && s.length || !c.length || (0, n.track)({
                  category: o,
                  action: "view",
                  label: "我的地图",
                  observer: {
                    dom: ".user-map"
                  }
                }, i), i.aiTrackView()
              }));
            case 6:
            case "end":
              return e.stop()
          }
        }), t, i)
      })))()
    },
    getThemeMap: function() {
      var i = this;
      return t(e().mark((function t() {
        var s, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, r.djRequest)({
                method: "POST",
                url: a.baseURL + "/vacation/webapp/map/topTheme"
              });
            case 2:
              s = e.sent, u = s || {}, i.setData({
                themeMap: u,
                themeLoading: !1
              }, (function() {
                (0, n.track)({
                  category: o,
                  action: "view",
                  label: "主题地图",
                  value: {
                    name: u.title || ""
                  },
                  observer: {
                    dom: ".theme-map"
                  }
                }, i), i.aiTrackView()
              }));
            case 5:
            case "end":
              return e.stop()
          }
        }), t, i)
      })))()
    },
    aiTrackView: function() {
      var e = this.data,
        t = e.themeLoading,
        a = e.userLoading,
        r = e.aiView;
      t || a || r || (this.setData({
        aiView: !0
      }), (0, n.track)({
        category: o,
        action: "view",
        label: "行程规划",
        observer: {
          dom: ".ai-map"
        }
      }, this))
    },
    toTheme: function() {
      var e = this.data.themeMap,
        t = "/tourism/map/theme?mapCode=" + e.mapCode;
      (0, n.track)({
        category: o,
        label: "主题地图",
        value: {
          name: e.title || ""
        }
      }), (0, r.openUrl)(t)
    },
    toUserAll: function() {
      (0, n.track)({
        category: o,
        label: "我的地图"
      }), (0, r.openUrl)("/tourism/map/userAll")
    },
    toTripDest: function() {
      (0, n.track)({
        category: o,
        label: "行程规划"
      }), (0, r.openUrl)("/tourism/trip/dest")
    }
  }
}));