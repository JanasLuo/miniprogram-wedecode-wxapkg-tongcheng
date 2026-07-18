require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e, t) {
  var r = {};
  for (var n in e) t.indexOf(n) >= 0 || Object.prototype.hasOwnProperty.call(e, n) && (r[n] = e[n]);
  return r
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, a) {
        try {
          var o = t[i](a),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  i = require("../../../utils/proxy"),
  a = require("./store.js");
wx.tn.regeneratorRuntime;
(0, i.$Component)({
  properties: {
    defaultSelectFirst: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    title: "选择国家",
    formatter: {
      label: "label",
      value: "countryCode"
    }
  },
  methods: {
    open: function() {
      var i = this,
        a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        o = a.ignore,
        s = t(a, ["ignore"]);
      return r(e().mark((function t() {
        var r, a, l, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = i.selectComponent("#list-popup"), a = i.data, l = a.title, u = a.formatter, !i.properties.defaultSelectFirst) {
                e.next = 6;
                break
              }
              r.open(n({}, i.list.length ? {
                value: i.list[0][u.value]
              } : {}, s, {
                title: l,
                list: i.ignoreFilter(i.list, o),
                formatter: u
              })), e.next = 9;
              break;
            case 6:
              return e.next = 8, i.loadList();
            case 8:
              r.open(n({}, s, {
                title: l,
                list: i.ignoreFilter(i.list, o),
                formatter: u
              }));
            case 9:
            case "end":
              return e.stop()
          }
        }), t, i)
      })))()
    },
    ignoreFilter: function(e, t) {
      var r = this.data.formatter;
      return Array.isArray(t) && t.length ? e.filter((function(e) {
        return !t.includes(e[r.value])
      })) : e
    },
    select: function(e) {
      var t = e.detail;
      this.triggerEvent("select", t)
    },
    loadList: function() {
      var t = this;
      return r(e().mark((function r() {
        var n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (t.list) {
                e.next = 4;
                break
              }
              return e.next = 3, a.getList();
            case 3:
              t.list = e.sent;
            case 4:
              t.list && t.list.length && t.properties.defaultSelectFirst && (n = t.data.formatter, t.triggerEvent("select", {
                value: t.list[0][n.value],
                item: t.list[0]
              }));
            case 5:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    }
  },
  lifetimes: {
    attached: function() {
      this.properties.defaultSelectFirst && this.loadList()
    }
  }
});