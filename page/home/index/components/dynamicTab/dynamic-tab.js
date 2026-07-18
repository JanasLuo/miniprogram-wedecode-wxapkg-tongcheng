var t = require("../../../../../@babel/runtime/helpers/slicedToArray"),
  e = require("../../../../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  r = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  i = {
    LEVEL_2: 30,
    LEVEL_3: 22
  },
  n = {
    LEVEL_2: 30,
    LEVEL_3: 20
  },
  o = {
    LEVEL_2: 5,
    LEVEL_3: 7
  },
  s = "dynamic-tab-250820",
  c = {},
  l = 0;
Component({
  properties: {
    from: {
      type: String,
      value: "train"
    },
    level: {
      type: Number,
      value: 2,
      observer: function() {
        this.setLocalTab(this.data.tab)
      }
    },
    active: {
      type: Number,
      value: 0,
      observer: function() {
        var t = this.getRenderIndex(this.data.active);
        this.handleScrollWrap(t)
      }
    },
    activeMode: {
      type: String,
      value: "renderIndex"
    },
    logicKey: {
      type: String,
      value: "index"
    },
    tab: {
      type: Array,
      value: [],
      observer: function(t) {
        this.setLocalTab(t)
      }
    },
    transfer: {
      type: Object,
      value: {}
    },
    forceOneScereen: {
      type: Boolean,
      value: !1
    },
    forceWidthLeft: {
      type: Boolean,
      value: !1
    },
    tabMark: {
      type: Object,
      value: {}
    },
    hideOneItem: {
      type: Boolean,
      value: !1
    },
    listenViewport: {
      type: Boolean,
      value: !1
    },
    isNew2025: {
      type: Boolean,
      value: !1
    },
    scrollPos: {
      type: Number,
      value: 0,
      observer: function(t) {
        t != this.data.scrollLeft && this.setData({
          scrollLeft: t
        })
      }
    }
  },
  data: {
    mode: "custom",
    scrollLeft: 0,
    wrapInfo: {},
    tabList: [],
    isLineError: !1,
    tabObserv: [],
    viewportDebounceTimer: null
  },
  pageLifetimes: {
    show: function() {
      var t = this.getRenderIndex(this.data.active);
      this.handleScrollWrap(t)
    }
  },
  detached: function() {
    this.removeConnect()
  },
  methods: {
    removeConnect: function() {
      this.data.tabObserv.length > 0 && (this.data.tabObserv.forEach((function(t) {
        t && t.disconnect && t.disconnect()
      })), this.data.tabObserv = []), this.data.viewportDebounceTimer && (clearTimeout(this.data.viewportDebounceTimer), this.data.viewportDebounceTimer = null)
    },
    buildLayoutBaseKey: function(t) {
      try {
        var e = t.map((function(t) {
          return "".concat(t.title, "|").concat(t._order, "|").concat(t.isHide ? 1 : 0)
        })).join("||");
        return "".concat(this.data.from, "|").concat(this.data.level, "|").concat(e)
      } catch (e) {
        return "".concat(this.data.from, "|").concat(this.data.level, "|len:").concat((t || []).length)
      }
    },
    buildPxKey: function(t) {
      try {
        if (0 == l) {
          var e = wx.getWindowInfo();
          l = e.screenWidth
        }
      } catch (t) {}
      return "".concat(t, "|px|").concat(l || "0")
    },
    setLocalTab: function(t) {
      var e = this;
      if (this.data.forceOneScereen && this.data.forceWidthLeft && console.warn("forceOneScereen和forceWidthLeft不可同时设置为true"), Array.isArray(t) && 0 !== t.length) {
        var a = this.processTabData(t),
          r = this.buildLayoutBaseKey(a),
          i = c[r],
          n = null,
          o = null;
        if (i && Array.isArray(i.widths) && i.widths.length === a.length) n = i.widths, o = i.centers;
        else {
          var s = this.calculateTabWidths(a);
          n = s.widths, o = s.centerPositions, c[r] = {
            widths: n,
            centers: o
          }
        }
        for (var l = 0; l < a.length; l++) a[l]._width = n[l].toFixed(2) + "%", a[l]._centerLeft = o[l].toFixed(2) + "%";
        var d = this.decideDisplayMode(a, n),
          h = !1;
        if ("scroller" === d) {
          var u = this.buildPxKey(r),
            f = c[u];
          if (f && Array.isArray(f.pxCenters) && f.pxCenters.length === a.length) {
            for (var v = 0; v < a.length; v++) {
              var b = f.pxCenters[v];
              a[v]._centerLeft = Number(b).toFixed(2) + "px", a[v]._rLeft = b
            }
            h = !0
          }
        }
        this.setData({
          tabList: a,
          mode: d,
          isLineError: !1
        }, (function() {
          if ("scroller" != d || h) {
            var t = e.getRenderIndex(e.data.active);
            e.handleScrollWrap(t)
          } else e.updateTabPositions();
          for (var r = [], i = e.getRenderIndex(e.data.active), n = null, o = 0; o < a.length; o++) a[o].tabMark && !a[o]._hideMark && r.push(a[o].title), o === i && (n = a[o]);
          var s = r.join(",");
          if (e.triggerEvent("onTabShown", {
              tab: e.data.tab,
              markMsg: s
            }), n && e.triggerEvent("onTabItemShown", {
              item: n._origin,
              isMark: n.tabMark && !n._hideMark
            }), e.data.listenViewport) try {
            e.removeConnect();
            var c = [],
              l = [];
            setTimeout((function() {
              for (var t = function() {
                  var t = e.createIntersectionObserver();
                  e.data.tabObserv.push(t), t.relativeToViewport({
                    right: -30
                  }).observe("#tab_viewport_".concat(r), (function(a) {
                    t.disconnect();
                    var r = a.dataset,
                      i = r.item,
                      n = r.hidemark;
                    e.data.viewportDebounceTimer && (clearTimeout(e.data.viewportDebounceTimer), e.data.viewportDebounceTimer = null), c.push(i.tabName), i.tabMark && !n && l.push(i.tabName), e.data.viewportDebounceTimer = setTimeout((function() {
                      e.triggerEvent("onTabViewport", c.join(",") + "^tab层级:" + (2 == e.data.level ? "二级" : "三级") + "^角标:" + l.join(",")), e.data.viewportDebounceTimer = null, c = [], l = []
                    }), 1e3)
                  }))
                }, r = 0; r < a.length; r++) t()
            }), 0)
          } catch (r) {}
        }))
      }
    },
    processTabData: function(t) {
      for (var e = Object.keys(this.data.transfer), i = wx.getStorageSync(s + this.data.from) || {}, n = [], o = 0; o < t.length; o++) {
        var c, l = t[o],
          d = r(r({}, l), {}, {
            _origin: l
          }),
          h = a(e);
        try {
          for (h.s(); !(c = h.n()).done;) {
            var u = c.value,
              f = this.data.transfer[u];
            f && d.hasOwnProperty(f) && (d[u] = d[f])
          }
        } catch (t) {
          h.e(t)
        } finally {
          h.f()
        }
        d._order = d.hasOwnProperty("order") ? d.order : o + 1, d._length = this.countCharacters(d.title || ""), l.tabCode && (l.tabMark ? i[l.tabCode] == l.tabMark && (d._hideMark = !0) : i[l.tabCode] = ""), d.isHide || n.push(d)
      }
      return wx.setStorage({
        key: s + this.data.from,
        data: i
      }), n
    },
    decideDisplayMode: function(t, a) {
      if (this.data.forceWidthLeft) return "custom";
      if (this.data.forceOneScereen) return "custom";
      try {
        if (0 == l) {
          var r = wx.getWindowInfo();
          l = r.screenWidth
        }
        if (l) {
          var s = a && a.length === t.length ? a : this.calculateTabWidths(t).widths,
            c = Math.max.apply(Math, e(s)),
            d = t[s.indexOf(c)]._length;
          return l * c / 100 < d * this.rpx2px(2 === this.data.level ? i.LEVEL_2 : i.LEVEL_3) + 2 * this.rpx2px(2 === this.data.level ? n.LEVEL_2 : n.LEVEL_3) ? "scroller" : "custom"
        }
        var h = 2 === this.data.level ? o.LEVEL_2 : o.LEVEL_3;
        return t.length > h ? "scroller" : "custom"
      } catch (a) {
        var u = 2 === this.data.level ? o.LEVEL_2 : o.LEVEL_3;
        return t.length > u ? "scroller" : "custom"
      }
    },
    updateTabPositions: function() {
      var e = this;
      "custom" == this.data.mode || this.data.forceWidthLeft || setTimeout((function() {
        try {
          var a = e.createSelectorQuery();
          a.select(".wrap").boundingClientRect(), a.selectAll(".second-tab").boundingClientRect(), a.exec((function(a) {
            var r = t(a, 2),
              i = r[0],
              n = r[1];
            if (i && n) {
              e.data.wrapInfo = {
                left: i.left,
                width: i.width
              };
              for (var o = [], s = 0; s < n.length; s++) {
                var l = n[s].left - i.left + n[s].width / 2;
                e.data.tabList[s]._centerLeft = l.toFixed(2) + "px", e.data.tabList[s]._rLeft = l, o[s] = l
              }
              try {
                var d = e.buildLayoutBaseKey(e.data.tabList || []),
                  h = e.buildPxKey(d);
                c[h] = {
                  pxCenters: o
                }
              } catch (i) {}
              e.setData({
                tabList: e.data.tabList
              }, (function() {
                var t = e.getRenderIndex(e.data.active);
                e.handleScrollWrap(t)
              }))
            } else e.setData({
              isLineError: !0
            })
          }))
        } catch (a) {
          e.setData({
            isLineError: !0
          })
        }
      }), 0)
    },
    handleScrollWrap: function(t) {
      if (!("scroller" != this.data.mode || "number" != typeof t || t < 0 || 0 == l)) {
        var e = this.data.tabList[t];
        if (null != e && e._rLeft) {
          var a = Math.max(0, e._rLeft - l / 2);
          this.setData({
            scrollLeft: a
          })
        }
      }
    },
    setMarkStorage: function(t) {
      var e = this.data.tabList[t];
      if (null != e && e.tabCode && null != e && e.tabMark) {
        var a = wx.getStorageSync(s + this.data.from) || {};
        a[e.tabCode] = e.tabMark, wx.setStorageSync(s + this.data.from, a)
      }
    },
    handleTapTab: function(t) {
      var e = t.currentTarget.dataset,
        a = e.index,
        r = e.item,
        i = e.markinfo,
        n = e.hidemark,
        o = this.getRenderIndex(this.data.active);
      a == o || o < 0 || (this.triggerEvent("handleSetActive", {
        index: a,
        item: r,
        markinfo: i
      }), this.triggerEvent("onTabItemShown", {
        item: r,
        isMark: r.tabMark && !n
      }), this.setMarkStorage(a), this.data.tabList[a].tabMark = "", this.setData({
        tabList: this.data.tabList
      }))
    },
    getRenderIndex: function(t) {
      var e = this,
        a = this.data.activeMode;
      return "renderIndex" == a ? t : "logicIndex" == a ? this.data.tabList.findIndex((function(a) {
        return a[e.data.logicKey] === t
      })) : "logicBoolean" == a ? this.data.tabList.findIndex((function(t) {
        return t[e.data.logicKey]
      })) : t
    },
    rpx2px: function(t) {
      if (0 == l) {
        var e = wx.getWindowInfo();
        l = e.screenWidth
      }
      return t / (750 / l)
    },
    countCharacters: function(t) {
      var e = (t.match(/[\u4e00-\u9fa5]/g) || []).length;
      return e + (t.length - e) / 3
    },
    calculateTabWidths: function(t) {
      for (var e = t.map((function(t, e) {
          return {
            index: e,
            order: t._order
          }
        })).sort((function(t, e) {
          return t.order - e.order
        })).map((function(t) {
          return t.index
        })), a = [], r = 0, i = 0; i < t.length; i++) {
        var n = Math.sqrt(t[i]._length);
        a[i] = n, r += n
      }
      for (var o = [], s = 0, c = 0; c < a.length; c++) {
        var l = a[c] / r * 100;
        o[c] = l, s += l
      }
      o.length > 0 && (o[o.length - 1] += 100 - s);
      for (var d = new Array(t.length), h = 0, u = 0; u < e.length; u++) {
        var f = e[u],
          v = o[f];
        d[f] = h + v / 2, h += v
      }
      return {
        widths: o,
        centerPositions: d
      }
    }
  }
});