var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  a = require("../../../../config"),
  r = require("../../../../util/storage"),
  n = require("../../../../util/tool"),
  i = require("../../../../util/track"),
  o = require("../../../../util/wrapConfig"),
  u = 0;
Component((0, o.wrapComponentConfig)({
  properties: {
    dataList: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = this;
        e && e.length && (this.getUnread(), e.forEach((function(e, a) {
          var n = (0, r.getStorageSync)("djtravel_entry_" + e.mainTitle);
          e.showBubble = !n || Date.now() - n > 864e5, (0, i.track)({
            category: "cvg2021_xdj_度假_去旅行频道",
            action: "view",
            label: "金刚区入口",
            value: {
              iconname: e.mainTitle,
              rank: a + 1
            },
            observer: {
              dom: "#entry-item-" + a,
              relativeTo: ".main-entry-scroller",
              ratio: .5
            }
          }, t)
        })), this.setData({
          dataList: e
        }))
      }
    },
    message: {
      type: Object,
      value: {}
    }
  },
  data: {
    activeIndex: 0,
    unread: 0,
    timer: null,
    listSize: 0
  },
  detached: function() {
    clearInterval(this.data.timer)
  },
  methods: {
    getUnread: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, a) {
            return function r(n, i) {
              try {
                var o = t[n](i),
                  u = o.value
              } catch (e) {
                return void a(e)
              }
              return o.done ? void e(u) : Promise.resolve(u).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var i, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, n.djRequest)({
                method: "POST",
                url: a.baseURL + "/vacation/webapp/im/unread"
              });
            case 2:
              i = e.sent, o = t.data.dataList.length + (i.unRead > 0 ? 1 : 0), t.setData({
                unread: i.unRead > 0 ? i.unRead : 0,
                listSize: o
              }), i.keep && !t.data.timer && (t.data.timer = setInterval((function() {
                t.getUnread()
              }), 15e3));
            case 6:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    onMessageClick: function() {
      var e = this.data.message.url;
      (0, n.openUrl)(e)
    },
    onEntryClick: function(e) {
      var a = this,
        o = this.data.dataList,
        s = e.currentTarget.dataset,
        c = s.index,
        l = s.item;
      this.setData({
        activeIndex: Math.max(0, Math.min(c - 3, o.length - 1))
      }), l.brief && l.showBubble && (0, r.setStorageSync)("djtravel_entry_" + l.mainTitle, Date.now()), o[c] = t({}, l, {
        showBubble: !1
      }), u = setTimeout((function() {
        a.setData({
          dataList: o
        }), clearTimeout(u)
      }), 300), (0, i.track)({
        category: "cvg2021_xdj_度假_去旅行频道",
        label: "金刚区入口",
        value: {
          iconname: l.mainTitle,
          rank: c + 1
        }
      }), (0, n.openUrl)(l.jumpUrl)
    }
  }
}));