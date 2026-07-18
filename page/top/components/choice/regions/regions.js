var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t, e, i) {
  return e in t ? Object.defineProperty(t, e, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = i, t
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function n(r, a) {
        try {
          var s = e[r](a),
            o = s.value
        } catch (t) {
          return void i(t)
        }
        return s.done ? void t(o) : Promise.resolve(o).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (t[n] = i[n])
    }
    return t
  },
  r = require("../../../utils/proxy"),
  a = require("./store.js");
wx.tn.regeneratorRuntime;
(0, r.$Component)({
  data: {
    visible: !1,
    title: "选择国家或地区",
    list: [],
    scrollViewHeight: 0,
    currentItem: {},
    itemClass: {},
    selectView: ["left-item-base radius-bottom-right", "left-item-base left-item-select-center", "left-item-base radius-top-right"],
    translateY: "",
    value: "",
    scrollTop: 0
  },
  methods: {
    setSelectedNationality: function(t) {
      var e = this.data.list.find((function(e) {
        return e.countryList.some((function(e) {
          return e.nationalCode === t
        }))
      }));
      e && this.data.currentItem.title !== e.title && this.setCurrentItem({
        item: e
      }), this.setData({
        value: t
      })
    },
    selectNational: function(t) {
      var e = t.currentTarget.dataset.item;
      this.setSelectedNationality(e.nationalCode), this.triggerEvent("select", {
        value: e.nationalCode,
        item: e
      })
    },
    setCurrentItem: function(t) {
      var e = this,
        i = t.title,
        n = t.item,
        r = t.index,
        a = n || this.data.list[r] || this.data.list.find((function(t) {
          return t.title === i
        })) || {};
      this.setData({
        currentItem: a
      }), this.createSelectorQuery().in(this).select("." + this.data.selectView[0].replace(/\s/g, ".")).boundingClientRect((function(t) {
        e.createSelectorQuery().in(e).selectAll(".left-item").boundingClientRect((function(i) {
          var n = i.find((function(t) {
              return t.dataset.item.title === a.title
            })),
            r = i[0] ? i[0].top : 0,
            s = n.top - r - t.height;
          e.setData({
            translateY: s + "px",
            scrollTop: n.top - r - (e.data.scrollViewHeight / 2 - t.height)
          })
        })).exec()
      })).exec()
    },
    selectHandler: function(t) {
      var e = t.currentTarget.dataset.item;
      this.setCurrentItem({
        item: e
      })
    },
    open: function() {
      var r = this,
        s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return i(t().mark((function i() {
        var o, l, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = s.visible, l = void 0 === o || o, t.next = 3, a.getList();
            case 3:
              c = t.sent, r.setData(n({}, s, {
                list: c,
                visible: l,
                itemClass: e({
                  0: "radius-top-right"
                }, c.length - 1, "radius-bottom-right")
              }), (function() {
                r.getScrollHeight(), s.value || 0 === s.value ? r.setSelectedNationality(s.value) : r.setCurrentItem({
                  index: 0
                })
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), i, r)
      })))()
    },
    getScrollHeight: function() {
      var t = this;
      wx.nextTick((function() {
        var e = t.selectComponent("#popup-base");
        t.createSelectorQuery().in(e).select("#content").boundingClientRect((function(e) {
          t.setData({
            scrollViewHeight: e.height
          })
        })).exec()
      }))
    },
    close: function() {
      this.setData({
        visible: !1
      })
    }
  }
});