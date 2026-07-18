var t = require("../../../../../util/request"),
  e = require("../../scripts/api"),
  a = "abcdefghjklmnprstwxyz".toUpperCase().split("");
a.unshift("热门"), Component({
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
    letterList: a,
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
        var o = 68 + e[0].height + 64,
          n = a - (68 + e[0].height + i);
        t.setData({
          rightBoxStyle: "top:" + o + "px",
          rightBoxTop: o,
          nationalBoxStyle: "height:" + n + "px"
        })
      }))
    },
    getRectPromise: function(t) {
      var e = t.query,
        a = t.selector,
        i = t.defaultRect;
      return new Promise((function(t, o) {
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
      var t = wx.tcfw.getStorageSync("_flight_passenger_inter_national_code_list");
      t && t.time && (wx.tcDate() - wx.tcDate(t.time)) / 864e5 <= 1 && t.list && t.list.length >= 2 ? (this.setData({
        nationalList: t.list
      }), this.setLetterToggle("A")) : this.getNationalList()
    },
    getNationalList: function() {
      var a = this;
      (0, t.request)({
        url: e.queryiFlightNationalCode,
        method: "GET",
        success: function(t) {
          if (t && t.data && t.data.data && t.data.data.length) {
            var e = t.data.data,
              i = void 0,
              o = void 0,
              n = [],
              s = [],
              c = void 0;
            for (c = 0; c < e.length; c++) void 0 === n[o = (i = e[c]).py.charCodeAt(0) - 65] && (n[o] = []), n[o].push({
              code: i.code,
              en: i.enm,
              name: i.nm
            });
            for (c = 65; 91 > c; c++) n[c - 65] && s.push({
              title: String.fromCharCode(c),
              open: !1,
              value: n[c - 65]
            });
            a.setData({
              nationalList: s
            }), wx.tcfw.setStorageSync("_flight_passenger_inter_national_code_list", {
              list: s,
              time: wx.tcDate()
            })
          }
          a.setLetterToggle("A")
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
            o = new RegExp("^" + t + ".*", "i"),
            n = [];
          /^[\u4e00-\u9fa5]+$/gm.test(t) ? i.forEach((function(t) {
            (t.value || []).forEach((function(t) {
              o.test(t.name.trim()) && n.push(Object.assign({}, t))
            }))
          })) : /^[A-Z]+$/gi.test(t) ? i.forEach((function(t) {
            (t.value || []).forEach((function(t) {
              o.test(t.code) && n.push(Object.assign({}, t))
            }))
          })) : n = [], e.setData({
            searchList: n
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
        o = a.name;
      e.forEach((function(t) {
        t.checked = t.code == i
      })), this.setData({
        hotList: e
      }), i && this.checkNational(i, o)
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
        o = a.swipeInfo,
        n = a.rightBoxTop,
        s = a.topDistance,
        c = a.customHeight,
        r = a.letterList;
      o || this.getRectPromise({
        query: this.createSelectorQuery(),
        selector: "#right-box",
        defaultRect: {
          height: 394
        }
      }).then((function(t) {
        o = {
          height: t.height,
          top: n
        }, e.setData({
          swipeInfo: o
        })
      }));
      var h = (t.changedTouches || [])[0] || (t.touches || [])[0];
      if (h && o) {
        var l = h.pageY - (o.top + s + c),
          u = o.height;
        l = 0 > l ? 0 : l > u ? u : l;
        var g = Math.floor(l / (u / r.length)),
          f = r[g] || "",
          d = 0 == g ? "letter_rm" : "letter_" + f;
        f && (0 == g ? i.forEach((function(t) {
          t.open = !1
        })) : i.forEach((function(t) {
          t.open = t.title === f
        })), "touchstart" == t.type && this.setData({
          swipeFlag: !0,
          swipeLetter: f
        }), "touchmove" == t.type && this.setData({
          swipeLetter: f,
          nationalList: i
        }), "touchend" == t.type && this.setData({
          swipeFlag: !1,
          swipeLetter: f,
          nationalList: i
        }), this.setData({
          scrollLetter: d
        }))
      }
    }
  }
});