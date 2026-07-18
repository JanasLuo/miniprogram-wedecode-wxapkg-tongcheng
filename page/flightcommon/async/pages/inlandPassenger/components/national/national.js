var t, e = require("../../../../../util/request"),
  a = require("../../../../../../../util/regenerator-runtime.js"),
  i = (t = a) && t.__esModule ? t : {
    default: t
  },
  n = require("../../scripts/api"),
  o = "abcdefghjklmnprstwxyz".toUpperCase().split("");
o.unshift("热门"), Component({
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        t && this.init()
      }
    }
  },
  data: {
    rightBoxStyle: "",
    rightBoxTop: 100,
    nationalBoxStyle: "",
    customHeight: getApp().globalData.totalNavHeightNew,
    topDistance: 44,
    hotList: [{
      code: "CN",
      name: "中国"
    }, {
      code: "TW",
      name: "中国台湾"
    }, {
      code: "HK",
      name: "中国香港"
    }, {
      code: "MO",
      name: "中国澳门"
    }, {
      code: "US",
      name: "美国"
    }, {
      code: "GB",
      name: "英国"
    }, {
      code: "JP",
      name: "日本"
    }, {
      code: "CA",
      name: "加拿大"
    }, {
      code: "FR",
      name: "法国"
    }, {
      code: "KR",
      name: "韩国"
    }, {
      code: "ID",
      name: "印度尼西亚"
    }],
    letterList: o,
    nationalList: [],
    scrollLetter: "",
    scrollTop: 0,
    searchValue: "",
    searchList: [],
    swipeFlag: !1,
    swipeLetter: "",
    swipeInfo: null,
    autoFocus: !1
  },
  methods: {
    init: function() {
      this.figureSheetFixed(), this.initNational()
    },
    toggleSheet: function() {
      this.setData({
        searchValue: ""
      }), this.triggerEvent("close")
    },
    figureSheetFixed: function() {
      var t = this,
        e = [{
          query: this.createSelectorQuery(),
          selector: "#top-box",
          defaultRect: {
            height: 42
          }
        }].map((function(e) {
          return t.getRectPromise(e)
        })),
        a = wx.getSystemInfoSync().windowHeight,
        i = this.data.topDistance;
      Promise.all(e).then((function(e) {
        var n = 68 + e[0].height + 64,
          o = a - (68 + e[0].height + i);
        t.setData({
          rightBoxStyle: "top:" + n + "px",
          rightBoxTop: n,
          nationalBoxStyle: "height:" + o + "px"
        })
      }))
    },
    getRectPromise: function(t) {
      var e = t.query,
        a = t.selector,
        i = t.defaultRect;
      return new Promise((function(t, n) {
        e.select(a).boundingClientRect((function(e) {
          return t(e = e || i)
        })).exec()
      })).then((function(t) {
        return t
      })).catch((function(t) {
        return i
      }))
    },
    initNational: function() {
      var t = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function i(n, o) {
              try {
                var r = e[n](o),
                  s = r.value
              } catch (t) {
                return void a(t)
              }
              return r.done ? void t(s) : Promise.resolve(s).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(i.default.mark((function e() {
        var a;
        return i.default.wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!((a = wx.tcfw.getStorageSync("_flight_passenger_inter_national_code_list")) && a.time && (wx.tcDate() - wx.tcDate(a.time)) / 864e5 <= 1 && a.list && a.list.length >= 2)) {
                e.next = 7;
                break
              }
              return e.next = 4, t.handleNatinalList(a.list);
            case 4:
              t.setLetterToggle("A"), e.next = 8;
              break;
            case 7:
              t.getNationalList();
            case 8:
            case "end":
              return e.stop()
          }
        }), e, t)
      })))()
    },
    handleNatinalList: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return new Promise((function(a) {
        if (e.length) {
          var i = !0,
            n = !1,
            o = void 0;
          try {
            for (var r, s = e[Symbol.iterator](); !(i = (r = s.next()).done); i = !0) {
              var c = r.value;
              if ("E" == c.title && c.value && c.value.length) {
                c.value = c.value.filter((function(t) {
                  return "XU" != t.code
                }));
                break
              }
            }
          } catch (t) {
            n = !0, o = t
          } finally {
            try {
              !i && s.return && s.return()
            } finally {
              if (n) throw o
            }
          }
        }
        t.setData({
          nationalList: e
        }), wx.tcfw.setStorageSync("_flight_passenger_inter_national_code_list", {
          list: e,
          time: wx.tcDate()
        }), a()
      }))
    },
    getNationalList: function() {
      var t = this;
      (0, e.request)({
        url: n.queryiFlightNationalCode,
        method: "GET",
        success: function(e) {
          if (e && e.data && e.data.data && e.data.data.length) {
            var a = e.data.data,
              i = void 0,
              n = void 0,
              o = [],
              r = [],
              s = void 0;
            for (s = 0; s < a.length; s++) void 0 === o[n = (i = a[s]).py.charCodeAt(0) - 65] && (o[n] = []), o[n].push({
              code: i.code,
              en: i.enm,
              name: i.nm
            });
            for (s = 65; 91 > s; s++) o[s - 65] && r.push({
              title: String.fromCharCode(s),
              open: !1,
              value: o[s - 65]
            });
            t.handleNatinalList(r)
          }
          t.setLetterToggle("A")
        }
      })
    },
    setLetterToggle: function(t) {
      var e = this.data.nationalList;
      e.forEach((function(e) {
        e.title == t ? e.open = !e.open : e.open = !1
      })), this.setData({
        nationalList: e
      })
    },
    searchClearEv: function() {
      this.setData({
        searchValue: "",
        autoFocus: !0
      })
    },
    searchFocusEv: function() {
      this.setData({
        autoFocus: !0
      })
    },
    searchInputEv: function(t) {
      var e = (t.detail.value || "").replace(/\s+/g, "");
      this.setData({
        searchValue: e,
        autoFocus: !0
      }), this.getSearchList(e.toUpperCase())
    },
    getSearchList: function(t) {
      var e = this,
        a = setTimeout((function() {
          var i = e.data.nationalList,
            n = new RegExp("^" + t + ".*", "i"),
            o = [];
          /^[\u4e00-\u9fa5]+$/gm.test(t) ? i.forEach((function(t) {
            (t.value || []).forEach((function(t) {
              n.test(t.name.trim()) && o.push(Object.assign({}, t))
            }))
          })) : /^[A-Z]+$/gi.test(t) ? i.forEach((function(t) {
            (t.value || []).forEach((function(t) {
              n.test(t.code) && o.push(Object.assign({}, t))
            }))
          })) : o = [], e.setData({
            searchList: o
          }), clearTimeout(a)
        }), 300)
    },
    searchCheckEv: function(t) {
      var e = t.currentTarget.dataset,
        a = e.code,
        i = e.name;
      a && this.checkNational(a, i)
    },
    hotCheckEv: function(t) {
      var e = this.data.hotList,
        a = t.currentTarget.dataset,
        i = a.code,
        n = a.name;
      e.forEach((function(t) {
        t.checked = t.code == i
      })), this.setData({
        hotList: e
      }), i && this.checkNational(i, n)
    },
    letterToggleEv: function(t) {
      var e = this,
        a = t.currentTarget.id,
        i = t.currentTarget.dataset.title;
      this.setLetterToggle(i), setTimeout((function() {
        e.setData({
          scrollLetter: a
        })
      }), 20)
    },
    letterCheckEv: function(t) {
      var e = t.currentTarget.dataset,
        a = e.code,
        i = e.name;
      a && this.checkNational(a, i)
    },
    checkNational: function(t, e) {
      this.triggerEvent("checkedNation", {
        name: e,
        code: t
      }), this.toggleSheet()
    },
    swipeRight: function(t) {
      var e = this,
        a = this.data,
        i = a.nationalList,
        n = a.swipeInfo,
        o = a.rightBoxTop,
        r = a.topDistance,
        s = a.customHeight,
        c = a.letterList;
      n || this.getRectPromise({
        query: this.createSelectorQuery(),
        selector: "#right-box",
        defaultRect: {
          height: 394
        }
      }).then((function(t) {
        n = {
          height: t.height,
          top: o
        }, e.setData({
          swipeInfo: n
        })
      }));
      var h = (t.changedTouches || [])[0] || (t.touches || [])[0];
      if (h && n) {
        var u = h.pageY - (n.top + r + s),
          l = n.height;
        u = 0 > u ? 0 : u > l ? l : u;
        var f = Math.floor(u / (l / c.length)),
          g = c[f] || "",
          d = 0 == f ? "letter_rm" : "letter_" + g;
        g && (0 == f ? i.forEach((function(t) {
          t.open = !1
        })) : i.forEach((function(t) {
          t.open = t.title === g
        })), "touchstart" == t.type && this.setData({
          swipeFlag: !0,
          swipeLetter: g
        }), "touchmove" == t.type && this.setData({
          swipeLetter: g,
          nationalList: i
        }), "touchend" == t.type && this.setData({
          swipeFlag: !1,
          swipeLetter: g,
          nationalList: i
        }), this.setData({
          scrollLetter: d
        }))
      }
    }
  }
});