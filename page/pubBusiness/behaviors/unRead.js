var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var t = require("../config"),
  n = require("../util/tool");
exports.default = Behavior({
  data: {
    unRead: 0,
    timer: null,
    initUnReadDone: !1
  },
  lifetimes: {
    attached: function() {
      this.getUnread()
    },
    detached: function() {
      clearInterval(this.data.timer)
    }
  },
  pageLifetimes: {
    show: function() {
      this.data.initUnReadDone && this.getUnread()
    },
    hide: function() {
      clearInterval(this.data.timer)
    }
  },
  methods: {
    getUnread: function() {
      var r = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(a, i) {
              try {
                var u = t[a](i),
                  o = u.value
              } catch (e) {
                return void n(e)
              }
              return u.done ? void e(o) : Promise.resolve(o).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function a() {
        var i, u, o, d, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, n.djRequest)({
                method: "POST",
                url: t.baseURL + "/vacation/webapp/im/unread"
              });
            case 2:
              i = e.sent, o = (u = i || {}).unRead, d = u.keep, s = Math.min(o || 0, 99), r.setData({
                unRead: s,
                initUnReadDone: !0
              }), wx.tcUtil.getPage().setData({
                unRead: s,
                initUnReadDone: !0
              }), d && !r.data.timer && (r.data.timer = setInterval((function() {
                r.getUnread()
              }), 15e3));
            case 9:
            case "end":
              return e.stop()
          }
        }), a, r)
      })))()
    }
  }
});