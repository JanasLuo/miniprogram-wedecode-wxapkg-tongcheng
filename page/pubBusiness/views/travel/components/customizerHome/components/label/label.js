var t = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  if (Array.isArray(t)) {
    for (var e = 0, n = Array(t.length); e < t.length; e++) n[e] = t[e];
    return n
  }
  return Array.from(t)
}

function n(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, n) {
      return function i(a, r) {
        try {
          var s = e[a](r),
            o = s.value
        } catch (t) {
          return void n(t)
        }
        return s.done ? void t(o) : Promise.resolve(o).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i])
    }
    return t
  },
  a = require("../../../../../../util/wrapConfig"),
  r = require("../../../../../../config"),
  s = require("../../../../../../util/tool"),
  o = require("../../../../../../util/storage"),
  c = [{
    id: 199,
    name: "亲子家庭"
  }, {
    id: 204,
    name: "旅行团建"
  }, {
    id: 200,
    name: "网红打卡"
  }, {
    id: 206,
    name: "人文景观"
  }, {
    id: 205,
    name: "亲近自然"
  }, {
    id: 203,
    name: "City walk"
  }, {
    id: 201,
    name: "美食探店"
  }, {
    id: 215,
    name: "特色体验"
  }],
  d = [{
    id: 56,
    name: "旅游达人"
  }, {
    id: 55,
    name: "家庭旅游"
  }, {
    id: 70,
    name: "行走的地图"
  }, {
    id: 53,
    name: "城市游达人"
  }, {
    id: 54,
    name: "省钱小能手"
  }, {
    id: 121,
    name: "家庭出行"
  }, {
    id: 67,
    name: "自由主义"
  }, {
    id: 118,
    name: "带娃亲子"
  }];
Component((0, a.wrapComponentConfig)({
  properties: {
    isFixed: {
      type: Boolean,
      value: !1
    },
    activeTab: {
      type: Number,
      value: 0,
      observer: function(t) {
        this.updateDestList(), this.scrollToItem(0)
      }
    },
    destObj: {
      type: Object,
      value: null
    }
  },
  data: {
    loading: !0,
    destList: [],
    initDest: [],
    scrollLeft: 0
  },
  pageLifetimes: {
    show: function() {
      this.onChangeDest()
    }
  },
  methods: {
    initData: function(a) {
      var r = this;
      return n(t().mark((function n() {
        var s, o, c, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, r.setData({
                loading: !0
              }), t.next = 4, r.fetchDestData();
            case 4:
              s = t.sent, o = s.dest || [], c = [], a && a.id ? (d = o.some((function(t) {
                return t.id == a.id
              })), c = d ? o.map((function(t) {
                return t.id == a.id ? i({}, t, {
                  name: a.name
                }) : t
              })).sort((function(t) {
                return t.id == a.id ? -1 : 0
              })) : [a].concat(e(o))) : c = o, r.setData({
                initDest: c,
                loading: !1
              }), c.length > 0 && !r.data.destObj && (r.setData({
                destObj: c[0]
              }), r.triggerEvent("change", c[0])), r.updateDestList(), t.next = 17;
              break;
            case 13:
              t.prev = 13, t.t0 = t.catch(0), console.error("初始化数据失败:", t.t0), r.setData({
                loading: !1
              });
            case 17:
            case "end":
              return t.stop()
          }
        }), n, r, [
          [0, 13]
        ])
      })))()
    },
    fetchDestData: function() {
      var e = this;
      return n(t().mark((function n() {
        var i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, s.djRequest)({
                method: "POST",
                url: r.baseURL + "/vacation/webapp/tailor/getCustomizerOp"
              });
            case 2:
              return i = t.sent, t.abrupt("return", i);
            case 4:
            case "end":
              return t.stop()
          }
        }), n, e)
      })))()
    },
    onChangeDest: function() {
      var t = (0, o.getStorageSync)("selectDestCity") || {},
        e = t.cityId,
        n = void 0 === e ? "" : e,
        i = t.keyword,
        a = void 0 === i ? "" : i,
        r = this.data.destObj;
      if (n && r.id && (n != r.id || a != r.name)) {
        var s = {
          id: n,
          name: a
        };
        this.initData(s), (0, o.setStorageSync)("selectDestCity", null)
      }
    },
    updateDestList: function() {
      var t;
      t = 1 === this.data.activeTab ? c : 2 === this.data.activeTab ? d : this.data.initDest, this.setData({
        destList: t
      }), t.length > 0 && (this.setData({
        destObj: t[0]
      }), this.triggerEvent("change", t[0]))
    },
    onChange: function(t) {
      var e = t.currentTarget.dataset,
        n = e.index,
        i = e.city,
        a = this.data,
        r = a.activeTab,
        s = a.destObj;
      return r || 0 !== n || i.id != s.id ? void(i.id != s.id && (this.setData({
        destObj: i
      }), this.triggerEvent("change", i), r || (0, o.setStorageSync)("destCity", i), this.scrollToItem(n))) : void wx.navigateTo({
        url: "/page/pubBusiness/views/destsearch/destsearch?refer=tailorTab"
      })
    },
    scrollToItem: function(t) {
      var e = this,
        n = this.createSelectorQuery();
      n.select(".scroll-content").boundingClientRect(), n.selectAll(".city-item").boundingClientRect(), n.exec((function(n) {
        if (n[0] && n[1] && n[1][t]) {
          var i = n[0].width,
            a = n[1][t].left - n[0].left - (i - n[1][t].width) / 2;
          e.setData({
            scrollLeft: Math.max(0, a)
          })
        }
      }))
    }
  },
  lifetimes: {
    attached: function() {
      var t = (0, o.getStorageSync)("destCity");
      this.initData(t)
    },
    detached: function() {}
  }
}));