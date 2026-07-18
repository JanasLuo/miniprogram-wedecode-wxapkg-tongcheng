require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = require("../../../../config"),
  i = require("../../../../util/storage"),
  a = require("../../../../util/tool"),
  n = require("../../../../util/wrapConfig");
Component((0, n.wrapComponentConfig)({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    type: {
      type: String,
      value: ""
    }
  },
  data: {
    title: "选择出发地",
    allCities: {},
    nearCities: [],
    provList: [],
    letter: [],
    capitalize: "default",
    currentCityList: [],
    historyCity: [],
    inputValue: "",
    siteDatas: [],
    hotCitys: [{
      id: 133,
      name: "三亚"
    }, {
      id: 321,
      name: "上海"
    }, {
      id: 324,
      name: "成都"
    }, {
      id: 394,
      name: "重庆"
    }, {
      id: 80,
      name: "广州"
    }, {
      id: 53,
      name: "北京"
    }, {
      id: 373,
      name: "昆明"
    }, {
      id: 91,
      name: "深圳"
    }, {
      id: 383,
      name: "杭州"
    }],
    popAnimation: null,
    maskAnimation: null,
    animating: !1
  },
  observers: {
    type: function(t) {
      this.setData({
        title: "dest" === t ? "选择目的地" : "选择出发地"
      })
    },
    show: function(t) {
      t ? this.showPop() : this.hidePop()
    }
  },
  lifetimes: {
    attached: function() {
      this.getHistoryCity(), this.fetchCities()
    }
  },
  pageLifetimes: {
    show: function() {
      this.getHistoryCity()
    }
  },
  methods: {
    getHistoryCity: function() {
      var t = (0, i.getStorageSync)("dpCityHistory") || [];
      this.setData({
        historyCity: t
      })
    },
    showPop: function() {
      var t = this;
      setTimeout((function() {
        var e = wx.createAnimation({
            duration: 300,
            timingFunction: "ease"
          }),
          i = wx.createAnimation({
            duration: 300,
            timingFunction: "ease"
          });
        e.opacity(1).step(), i.translateY(0).step(), t.setData({
          animating: !0,
          maskAnimation: e.export(),
          popAnimation: i.export()
        })
      }), 0)
    },
    hidePop: function() {
      var t = this,
        e = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        }),
        i = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        });
      e.opacity(0).step(), i.translateY("100%").step(), this.setData({
        maskAnimation: e.export(),
        popAnimation: i.export()
      }), setTimeout((function() {
        t.setData({
          animating: !1
        })
      }), 300)
    },
    onClose: function() {
      this.triggerEvent("update", {
        show: !1
      })
    },
    preventTouchMove: function() {},
    fetchCities: function() {
      var n = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, i) {
            return function a(n, r) {
              try {
                var o = e[n](r),
                  s = o.value
              } catch (t) {
                return void i(t)
              }
              return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
                a("next", t)
              }), (function(t) {
                a("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function r() {
        var o, s, u, c, p, d, l, h, f, m, y, v, C, g, w;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = (0, i.getStorageSync)("LbsCity") || {}, s = o.cid, u = void 0 === s ? "" : s, c = o.lat, p = void 0 === c ? "" : c, d = o.lon, l = void 0 === d ? "" : d, t.next = 4, (0, a.djRequest)({
                method: "POST",
                url: e.baseURL + "/vacation/webapp/dep/airport",
                data: {
                  belong: 2,
                  cityId: u || 321,
                  userLon: l || 121.480236,
                  userLat: p || 31.236301
                }
              });
            case 4:
              h = t.sent, f = h.allCitys, m = void 0 === f ? {} : f, y = h.nearCitys, v = void 0 === y ? [] : y, C = h.provList, g = void 0 === C ? [] : C, w = Object.keys(m), n.setData({
                allCities: m,
                nearCities: v,
                provList: g,
                letter: w
              });
            case 8:
            case "end":
              return t.stop()
          }
        }), r, n)
      })))()
    },
    onLetterClick: function(t) {
      var e = t.currentTarget.dataset.title,
        i = "default" === e ? [] : this.data.allCities[e] || [];
      this.setData({
        capitalize: e,
        currentCityList: i
      })
    },
    onClear: function() {
      this.setData({
        historyCity: []
      }), (0, i.removeStorageSync)("dpCityHistory")
    },
    onCityClick: function(t) {
      var e = t.currentTarget.dataset.item,
        a = e.id,
        n = e.name,
        r = e.portName,
        o = e.portCode,
        s = this.data,
        u = s.historyCity,
        c = s.type;
      u.length >= 8 && u.pop();
      var p = u.findIndex((function(t) {
        return [n, r].includes(t.name)
      }));
      p > -1 && u.splice(p, 1), u.unshift({
        hasAirport: !0,
        id: a,
        name: n,
        portName: r,
        portCode: o
      }), (0, i.setStorageSync)("dpCityHistory", u, 12096e5);
      var d = {};
      d[c + "CityId"] = a, d[c + "CityName"] = n, d[c + "PortCode"] = o, d[c + "PortName"] = r, this.triggerEvent("select", d), this.triggerEvent("update", {
        show: !1
      }), this.setData({
        capitalize: "default",
        inputValue: "",
        siteDatas: [],
        historyCity: u
      })
    },
    onInput: function(t) {
      var e = t.detail.value;
      this.setData({
        inputValue: e
      }), this.fuzzySearch(e)
    },
    onClearInput: function() {
      this.setData({
        inputValue: "",
        siteDatas: []
      })
    },
    fuzzySearch: function(t) {
      function e(t, e) {
        return (t || "").toLowerCase().startsWith(e.toLowerCase())
      }

      function i(t, e, i) {
        i.push({
          type: e,
          id: t.id,
          name: t.name,
          pinyin: t.pinyin,
          distance: t.distance,
          airports: t.airports
        })
      }
      if (t) {
        for (var a = t.toLowerCase(), n = [], r = this.data, o = r.allCities, s = r.provList, u = Object.keys(o), c = 0; c < u.length; c++)
          for (var p = o[u[c]], d = 0; d < p.length; d++) {
            var l = p[d];
            if (l.name.startsWith(t) || e(l.pinyin, a)) i(l, "city", n);
            else if (l.airports)
              for (var h = 0; h < l.airports.length; h++) {
                var f = l.airports[h];
                if (e(f.portName, a) || e(f.portCode, a)) {
                  i(l, "airport", n);
                  break
                }
              }
          }
        if (0 === n.length) {
          var m = s.find((function(i) {
            return i.name.startsWith(t) || e(i.pinyin, a)
          }));
          if (m)
            for (var y = m.id, v = 0; v < u.length; v++)
              for (var C = o[u[v]], g = 0; g < C.length; g++) C[g].pid === y && i(C[g], "city", n)
        }
        n.sort((function(t, e) {
          return (t.distance || 0) - (e.distance || 0)
        })), this.setData({
          siteDatas: n
        })
      } else this.setData({
        siteDatas: []
      })
    },
    onAirportClick: function(t) {
      var e = t.currentTarget.dataset.item,
        i = t.currentTarget.dataset.sub,
        a = Object.assign({}, e, i);
      this.onCityClick({
        currentTarget: {
          dataset: {
            item: a
          }
        }
      })
    }
  }
}));