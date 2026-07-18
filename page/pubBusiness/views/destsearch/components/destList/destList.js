var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = require("../../../../config"),
  i = require("../../../../util/tool"),
  n = require("../../../../util/wrapConfig"),
  o = require("../util.js"),
  a = {
    charterTab: 7,
    tailorTab: 9
  };
wx.getSystemInfoSync();
Component((0, n.wrapComponentConfig)({
  properties: {
    pageOptions: {
      type: Object,
      value: {}
    },
    paddingBottom: {
      type: Number,
      value: 0
    },
    scenetype: {
      type: String,
      value: ""
    },
    scrollBoxHeight: {
      type: Number,
      value: 0
    }
  },
  data: {
    belong: 2,
    categoryList: [],
    tabIndex: 0,
    sectionPositions: [],
    scrollTopLeft: 0,
    scrollTopRight: 0,
    isCustom: !1
  },
  lifetimes: {
    attached: function() {
      var t = this,
        e = this.data.pageOptions,
        i = e.belong,
        n = void 0 === i ? 2 : i,
        o = e.refer;
      this.business = a[o], this.setData({
        belong: n
      }, (function() {
        t.getCategoryList()
      }))
    }
  },
  pageLifetimes: {
    show: function() {}
  },
  methods: {
    getCategoryList: function() {
      var n = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, i) {
            return function n(o, a) {
              try {
                var s = e[o](a),
                  r = s.value
              } catch (t) {
                return void i(t)
              }
              return s.done ? void t(r) : Promise.resolve(r).then((function(t) {
                n("next", t)
              }), (function(t) {
                n("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function o() {
        var a, s, r, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = n.data, s = a.pageOptions, r = a.belong, t.next = 3, (0, i.djRequest)({
                method: "POST",
                url: e.baseURL + "/vacation/webapp/dest/main",
                data: {
                  belong: r,
                  business: n.business,
                  pure: s.pure
                }
              });
            case 3:
              c = t.sent, n.setData({
                categoryList: c.flatMap((function(t) {
                  return t.subList
                }))
              }, (function() {
                n.initSectionPositions()
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), o, n)
      })))()
    },
    initSectionPositions: function() {
      var t = this,
        e = wx.createSelectorQuery().in(this),
        i = [],
        n = 0;
      this.data.categoryList.forEach((function(o, a) {
        e.select("#anchor_" + a).boundingClientRect((function(e) {
          0 == a && (n = e.top), i[a] = e.top - n, i.length === t.data.categoryList.length && t.setData({
            sectionPositions: i
          })
        })).exec()
      }))
    },
    changeLeftTab: function(t) {
      var e = t.currentTarget.dataset,
        i = e.index,
        n = e.item,
        a = this.data.scenetype;
      (0, o.track)({
        label: "省份",
        value: {
          provincename: n.name,
          scenetype: a
        }
      }), this.setData({
        tabIndex: i,
        isCustom: !0
      }), this.updateLeftScrollTop(i), this.updateRightScrollTop(i)
    },
    updateRightScrollTop: function(t) {
      void 0 !== this.data.sectionPositions[t] && this.setData({
        scrollTopRight: this.data.sectionPositions[t]
      })
    },
    handleRightScroll: wx.tcUtil.throttle((function(t) {
      var e = this;
      if (this.data.isCustom) return this.endDebounce && clearTimeout(this.endDebounce), void(this.endDebounce = setTimeout((function() {
        e.endDebounce = null, e.setData({
          isCustom: !1
        })
      }), 150));
      var i = t.detail.scrollTop;
      this.updateleftTab(i)
    }), 100, {
      trailing: !0
    }),
    updateleftTab: function(t) {
      var e = this,
        i = this.data.sectionPositions;
      i.find((function(n, o) {
        var a = i[o + 1];
        return t >= n && (void 0 === a || a > t) ? (o !== e.data.tabIndex && (e.setData({
          tabIndex: o
        }), e.updateLeftScrollTop(o)), !0) : void 0
      }))
    },
    updateLeftScrollTop: function(t) {
      var e = this;
      wx.createSelectorQuery().in(this).select(".content-v-left").boundingClientRect((function(i) {
        var n = i.height,
          o = 42 * t - (n + 42) / 2;
        e.setData({
          scrollTopLeft: o
        })
      })).exec()
    },
    choose: function(t) {
      var e = t.currentTarget.dataset.item,
        i = e.name,
        n = e.extra,
        a = e.belong,
        s = n || {},
        r = s.cityId,
        c = void 0 === r ? 0 : r,
        u = s.regionPath,
        l = void 0 === u ? "" : u,
        d = this.data.scenetype;
      this.triggerEvent("dispatch", {
        keyword: i,
        cityId: c,
        belong: a,
        idpath: l
      }), (0, o.track)({
        label: "城市卡片",
        value: {
          cityname: e.name,
          scenetype: d
        }
      })
    }
  }
}));