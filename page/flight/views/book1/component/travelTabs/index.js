var t = require("../../../../../../@babel/runtime/helpers/typeof");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var i = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  n = e(require("../../../../fcommon/behaviors/careMode")),
  r = e(require("../../../../../flightcommon/util/iComponent")),
  a = require("../../../../fcommon/scripts/setData");
(0, r.default)({
  behaviors: [n.default],
  properties: {
    isFixed: {
      type: Boolean,
      value: !1
    },
    offsetTop: {
      type: Number,
      value: 0
    },
    kkList: {
      type: Array,
      value: [],
      observer: function(t, e) {
        t && this.updatePrice("kk", t)
      }
    },
    ktList: {
      type: Array,
      value: [],
      observer: function(t, e) {
        t && this.updatePrice("kt", t)
      }
    },
    ljP: {
      type: Number,
      value: 0
    },
    rdP: {
      type: Number,
      value: 0
    },
    tabSeq: {
      type: Array,
      value: []
    },
    tabKey: {
      type: String,
      value: "",
      observer: function(t, e) {
        t != e && this.updateTabKey(t)
      }
    },
    positionRecommend: {
      type: Number,
      value: 0
    },
    trainTabPrice: {
      type: Object,
      value: {}
    },
    kkNewFilters: {
      type: Array,
      value: []
    },
    transferFilters: {
      type: Array,
      value: []
    },
    abModel: {
      type: Object,
      value: {}
    },
    showNearAndRecent: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    cIndex: 0,
    tabList: [],
    _attached: !1,
    isOpenToFixed: !1
  },
  detached: function() {
    this.data._attached = !1, this.disconnectObserver()
  },
  attached: function() {
    this.data.isFixed || (this.data._attached = !0, this.initObserver());
    var t = this.initTabList();
    this.data.tabList = t, a.$setData.call(this, {
      tabList: t
    }), this.data.isFixed || this.loadTrack(t)
  },
  ready: function() {
    this.loadReady = !0, this.triggerEvent("switchTab", {
      type: this.data.tabList[0] ? this.data.tabList[0].t : "",
      index: 0
    })
  },
  methods: {
    initTabList: function() {
      var t, e = this.data,
        i = e.kkList,
        n = e.ktList,
        r = e.ljP,
        a = e.rdP,
        s = e.tabSeq,
        o = e.trainTabPrice,
        c = e.showNearAndRecent,
        u = e.abModel,
        l = [];
      t = 0 != r && 0 != a ? r > a ? a : r : 0 == r ? a : r;
      for (var d = this.getLowPrice(i), h = {
          lj: {
            t: "lj",
            n: u.ljAB ? "临近推荐" : "邻近直飞",
            p: c ? t : 0
          },
          kk: {
            t: "kk",
            n: "飞机中转",
            p: d
          },
          kt: {
            t: "kt",
            n: "飞机+火车",
            p: this.getLowPrice(n)
          },
          hc: {
            t: "hc",
            n: "火车直达",
            p: o.p1 || 0
          },
          hh: {
            t: "hh",
            n: "火车中转",
            p: o.p2 || 0
          }
        }, b = 0; b < s.length; b++) {
        var f = h[s[b]];
        f && f.p > 0 && l.push(f)
      }
      return l
    },
    initObserver: function() {
      this.disconnectObserver(), this.observerContent()
    },
    observerContent: function() {
      var t = this,
        e = this.data.offsetTop;
      this.disconnectObserver("contentObserver");
      var i = t.createIntersectionObserver();
      i.relativeToViewport({
        top: -e
      }), i.observe(".tabs_flow_relative", (function(i) {
        t.setFixed(i, e)
      })), t.contentObserver = i
    },
    disconnectObserver: function(t) {
      if (t) {
        var e = this[t];
        e && e.disconnect()
      } else this.contentObserver && this.contentObserver.disconnect()
    },
    setFixed: function(t, e) {
      var i = !1;
      0 == t.intersectionRatio && t.boundingClientRect.top < e ? i = !0 : t.intersectionRatio > 0 && t.boundingClientRect.bottom < t.relativeRect.bottom / 2 && (i = !1), this.triggerEvent("fixedHandle", {
        isOpenToFixed: i,
        tabList: this.data.tabList
      }), a.$setData.call(this, {
        isOpenToFixed: i
      })
    },
    clone: function(t) {
      var e;
      if ("object" == (void 0 === t ? "undefined" : i(t)))
        if (null === t) e = null;
        else if (t instanceof Array) {
        e = [];
        for (var n = 0, r = t.length; r > n; n++) e.push(this.clone(t[n]))
      } else
        for (var a in e = {}, t) e[a] = this.clone(t[a]);
      else e = t;
      return e
    },
    switchTab: function(t) {
      var e = this,
        i = this.data,
        n = i.tabList,
        r = i.cIndex,
        s = t.currentTarget.dataset,
        o = s.index,
        c = s.type;
      if (o != r) {
        var u = n.map((function(t) {
          return t.n + ",¥" + t.p
        })).join(";");
        a.$setData.call(this, {
          cIndex: o
        }, (function() {
          e.triggerEvent("switchTab", {
            index: o,
            type: c,
            extra: ["加载:[" + u + "]", "当前选中:[" + n[r].n + ",¥" + n[r].p + "]", "点击:[" + n[o].n + ",¥" + n[o].p + "]"].join("^"),
            from: "flow"
          })
        }))
      } else "kk" == c && this.triggerEvent("showtransferpexpain")
    },
    getLowPrice: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        e = 0;
      return t && t.length && (e = t.map((function(t) {
        return t.newLps.app || t.atp
      })).sort((function(t, e) {
        return t - e
      }))[0]), e
    },
    updatePrice: function(t, e) {
      if (this.loadReady) {
        var i = this.clone(this.initTabList()) || [],
          n = this.getLowPrice(e),
          r = i.findIndex((function(e) {
            return e.t == t
          }));
        r > -1 && (i[r] && (i[r].p = n), this.triggerEvent("switchTab", {
          type: i[0].t,
          index: 0
        })), a.$setData.call(this, {
          tabList: i
        }), this.data.isFixed || this.initObserver()
      }
    },
    updateTabKey: function(t) {
      var e = this.data.tabList,
        i = 0;
      if (t && e.length > 0) {
        var n = e.findIndex((function(e) {
          return e.t == t
        }));
        n > -1 && (i = n)
      }
      a.$setData.call(this, {
        cIndex: i
      })
    },
    loadTrack: function(t) {
      var e = t.map((function(t) {
        return t.n + ",¥" + t.p
      })).join(";");
      this.triggerEvent("load-track", {
        extra: ["加载:[" + e + "]"].join("^")
      })
    },
    transferFilterClick: function(t) {
      this.triggerEvent("transferFilterClick", {
        dataset: t.currentTarget.dataset
      })
    },
    kkNewFilterChange: function(t) {
      this.triggerEvent("kkNewFilterChange", {
        dataset: t.currentTarget.dataset
      })
    }
  }
});