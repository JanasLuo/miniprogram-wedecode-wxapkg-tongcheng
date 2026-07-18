var t, e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../../../../@babel/runtime/helpers/defineProperty"),
  n = require("../../../../../util/util.js"),
  c = getApp();
Component({
  properties: {
    trendData: {
      type: Object,
      value: {},
      observer: function(t, e) {
        var a;
        (null == t || null === (a = t.dates) || void 0 === a ? void 0 : a.length) > 0 && t.prices && this.initTab()
      }
    },
    selectDate: {
      type: String,
      value: ""
    },
    halfScreen: {
      type: Boolean,
      value: !1
    }
  },
  attached: function() {
    this.initData()
  },
  data: (t = {
    dateList: [],
    tabActive: 0,
    totalNavHeight: c.globalData.totalNavHeightNew,
    renderer: "",
    fixed: !1,
    scrollId: "",
    trendHeight: 0,
    currentView: {},
    totalMax: 0,
    totalMin: 0,
    progressWidth: 540,
    backTopHeight: 0,
    showBackTop: !1,
    nowSelectDate: ""
  }, r(t, "renderer", ""), r(t, "selectDateHeight", 0), r(t, "arrowDirection", "top"), r(t, "topList", []), r(t, "pageSource", ""), t),
  methods: {
    initData: function() {
      var t = this,
        e = wx.getSystemInfoSync().windowHeight - this.data.totalNavHeight - 50;
      this.setData({
        trendHeight: e
      }), wx.nextTick((function() {
        t.calcBackTop()
      }))
    },
    initTab: function() {
      var t = this;
      try {
        var e = this.data.trendData,
          a = e.dates,
          r = e.prices,
          o = this.data.selectDate,
          s = c.globalData.calendarParam.pageSource || "";
        if (s && this.setData({
            pageSource: s
          }), wx.tcValidate.isempty(r)) return;
        this.getTotalMaxMin(r);
        var d = a.map((function(e, a) {
          var c = {};
          c.title = "".concat(e.monthNum, "月最低价"), c.headDate = e.headDate, c.headId = e.headId, c.fixed = 0 == a, c.month = e.month;
          var s = e.month.map((function(e) {
            return e.map((function(e) {
              var a = i({}, e);
              if (e.date && !e.disable) {
                var s = n.format(new Date(e.date), "MM月dd日"),
                  d = !e.disable && t.dateDiff(e.date) || "周一";
                a.sDate = s, a.sTag = d, a.id = e.date.split("-")[0] + e.date.split("-")[1] + e.date.split("-")[2], a.isSelect = e.date == o, a.price = r[e.date] && r[e.date].price, a.width = t.calcPriceWidth(a.price), c.firstDate || (c.firstDate = a.id)
              }
              return a
            }))
          }));
          return c.month = s, e.month.forEach((function(e) {
            e.forEach((function(e, a) {
              if (!e.disable && e.date && r[e.date] && r[e.date].monthlowestprice && 1 == r[e.date].monthlowestprice) return c.content = "¥" + r[e.date].price, c.minPrice = r[e.date].price, c.minPriceDate || (c.minPriceDate = e.date), void(c.minPriceWidth = t.calcPriceWidth(r[e.date].price))
            }))
          })), c
        }));
        this.setData({
          dateList: d,
          renderer: this.renderer,
          currentView: d[0]
        }, (function() {
          t.initLoc()
        })), console.log("dateList", d)
      } catch (a) {
        console.log(a)
      }
    },
    initLoc: function() {
      var t = this,
        e = this.data.trendData.dates,
        a = wx.tcDate(new Date).format("YYYY-MM-DD"),
        i = this.data.selectDate || a,
        r = "";
      new Date(i).getTime() - new Date(a).getTime() <= 432e6 && (r = a), e.forEach((function(t, e) {
        var n = "";
        t.month.forEach((function(t) {
          t.forEach((function(t) {
            !t.date || t.disable || (n = t.date)
          }))
        })), new Date(n).getTime() - new Date(i).getTime() <= 432e6 && new Date(n).getTime() - new Date(i).getTime() > 0 && new Date(i).getTime() - new Date(a).getTime() > 432e6 && (r = wx.tcDate(n).add(-6, "d").format("YYYY-MM-DD"))
      })), r || (r = wx.tcDate(i).add(-3, "d").format("YYYY-MM-DD")), setTimeout((function() {
        t.setData({
          scrollId: "item-" + r.split("-")[0] + r.split("-")[1] + r.split("-")[2]
        })
      }), 500)
    },
    calcSelectDateHeight: function() {
      var t = this;
      return new Promise((function(e, a) {
        t.createSelectorQuery().select(".day-select").boundingClientRect().exec((function(t) {
          if (t && t[0] && t[0].top) {
            var a = t[0].top;
            e(a)
          }
        }))
      }))
    },
    getTotalMaxMin: function(t) {
      var e = [];
      Object.keys(t).forEach((function(a) {
        t[a].price && e.push(t[a].price)
      }));
      var a = Math.max.apply(Math, e),
        i = Math.min.apply(Math, e);
      this.setData({
        totalMax: a,
        totalMin: i
      })
    },
    calcPriceWidth: function(t) {
      try {
        if (!t) return 0;
        var e = this.data,
          a = e.totalMax,
          i = e.totalMin;
        return 136 + (t - i) / (a - i) * 300
      } catch (t) {}
    },
    rpx2px: function(t) {
      return t / (750 / wx.getSystemInfoSync().windowWidth)
    },
    changeTab: function(t) {
      var e = this,
        a = t.currentTarget.dataset.index,
        i = this.data.dateList,
        r = "tab-".concat(i[a].headId),
        n = "item-".concat(i[a].firstDate),
        c = "skyline" != this.renderer ? r : n;
      this.setData({
        tabActive: a,
        scrollId: c,
        currentView: i[a]
      }), "skyline" == this.renderer && setTimeout((function() {
        e.setData({
          tabActive: a
        })
      }), 500)
    },
    calcTabHeight: function() {
      var t = this;
      return new Promise((function(e, a) {
        for (var i = [], r = 0, n = t.data.dateList.length, c = 0; c < n; c++) {
          var o = "skyline" == t.renderer ? "top-".concat(t.data.dateList[c].headId) : "tab-".concat(t.data.dateList[c].headId);
          t.createSelectorQuery().select("#".concat(o)).boundingClientRect().exec((function(t) {
            if (r++, t && t[0] && t[0].top) {
              var a = t[0].top;
              i.push(a), r >= n && e(i)
            }
          }))
        }
      }))
    },
    setFixed: function(t) {
      var e = this.data.dateList.map((function(e, a) {
        var r = i({}, e);
        return r.fixed = a == t, r
      }));
      this.setData({
        dateList: e
      })
    },
    handleScroll: wx.tcUtil.throttle(function() {
      var t = a(e().mark((function t(a) {
        var i, r, n, c;
        return e().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, a.detail.scrollTop, t.next = 4, this.calcTabHeight();
            case 4:
              return i = t.sent, this.setData({
                topList: i
              }), 320, r = this.rpx2px(320), "skyline" == this.renderer && (r = this.data.halfScreen ? this.rpx2px(400) : this.rpx2px(300)), "skyline" != this.renderer && this.pageFixed(), t.next = 10, this.calcSelectDateHeight();
            case 10:
              n = t.sent, c = "skyline" == this.renderer && this.data.halfScreen ? n - 90 : n, n < r ? this.setData({
                arrowDirection: "bottom",
                showBackTop: !0
              }) : c > this.data.backTopHeight ? this.setData({
                arrowDirection: "top",
                showBackTop: !0
              }) : this.setData({
                showBackTop: !1
              }), t.next = 17;
              break;
            case 15:
              t.prev = 15, t.t0 = t.catch(0);
            case 17:
            case "end":
              return t.stop()
          }
        }), t, this, [
          [0, 15]
        ])
      })));
      return function(e) {
        return t.apply(this, arguments)
      }
    }(), 50, {
      leading: !0,
      trailing: !0
    }),
    calcBackTop: function() {
      var t = this,
        e = c.globalData.totalNavHeightNew;
      this.createSelectorQuery().select(".flight-price-tips").boundingClientRect().exec((function(a) {
        if (a && a[0] && a[0].top) {
          var i = a[0].top;
          "skyline" == t.renderer && t.data.halfScreen && (i = a[0].top - e), t.setData({
            backTopHeight: i
          })
        }
      }))
    },
    handleTolower: function(t) {
      console.log("tolower", t)
    },
    clickHandler: function(t) {
      this.triggerEvent("clickTrend", t.currentTarget.dataset)
    },
    backTop: function() {
      this.initLoc()
    },
    pageFixed: function() {
      var t = this.data.topList,
        e = this.rpx2px(400);
      "skyline" == this.renderer && (e = this.data.halfScreen ? this.rpx2px(444) : this.rpx2px(400));
      for (var a = 0; a < t.length; a++)
        if (a < t.length - 1 && t[a] <= e && t[a + 1] > e) {
          if (console.log("临界", a), this.data.tabActive != a) {
            var i = this.data.dateList[a];
            this.setData({
              tabActive: a,
              currentView: i
            })
          }
        } else if (a == t.length - 1 && t[a] <= e && this.data.tabActive != a) {
        var r = this.data.dateList[a];
        this.setData({
          tabActive: a,
          currentView: r
        })
      }
    },
    dragend: function(t) {
      this.pageFixed()
    },
    dateDiff: function(t, e) {
      var a, i, r, c;
      return t = n.format(t, "yyyy-MM-dd"), e = e ? n.format(e, "yyyy-MM-dd") : wx.tcDate().format("YYYY-MM-DD"), a = t.split("-"), i = new Date(a[0], a[1] - 1, a[2]), a = e.split("-"), r = new Date(a[0], a[1] - 1, a[2]), c = parseInt(Math.abs(i - r) / 1e3 / 60 / 60 / 24), i - r >= 0 ? 0 === c ? "今天" : 1 === c ? "明天" : 2 === c ? "后天" : ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][wx.tcDate(t).toDate().getDay()] : ""
    }
  }
});