var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../@babel/runtime/helpers/Arrayincludes");
var e, a, i = require("../../../@babel/runtime/helpers/slicedToArray"),
  r = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  s = require("../../../@babel/runtime/helpers/typeof"),
  o = require("../../../@babel/runtime/helpers/objectSpread2"),
  c = (t(require("../../../util/regenerator-runtime")), require("../../home/index/store/index")),
  l = t(require("../modules/util")),
  d = require("./festivals"),
  h = getApp(),
  u = "../../../util/",
  g = require(u + "util.js"),
  D = require(u + "common.js"),
  p = require(u + "api.js"),
  f = require(u + "userInfo.js"),
  m = {},
  w = {},
  x = "",
  b = function(t, a, i, r, n) {
    D.ev("page/common/calendar/calendar", n || 2e3, i, r, e ? "微信同程入口-日历选择页-老年版" : t || "微信同程入口-首页-小程序", a)
  },
  y = null,
  v = null;
Page(o(o({
  festivals: o({
    "2025-01-28": "除夕",
    "2025-01-29": "春节",
    "2025-02-12": "元宵",
    "2025-04-04": "清明",
    "2025-05-31": "端午",
    "2025-08-29": "七夕",
    "2025-10-06": "中秋",
    "2025-10-29": "重阳",
    "2025-05-11": "母亲节",
    "2025-06-15": "父亲节"
  }, (0, d.getFestivals)()),
  holidays: ["2026-01-01", "2026-01-02", "2026-01-03", "2026-02-15", "2026-02-16", "2026-02-17", "2026-02-18", "2026-02-19", "2026-02-20", "2026-02-21", "2026-02-22", "2026-02-23", "2026-04-04", "2026-04-05", "2026-04-06", "2026-05-01", "2026-05-02", "2026-05-03", "2026-05-04", "2026-05-05", "2026-06-19", "2026-06-20", "2026-06-21", "2026-09-25", "2026-09-26", "2026-09-27", "2026-10-01", "2026-10-02", "2026-10-03", "2026-10-04", "2026-10-05", "2026-10-06", "2026-10-07"],
  workdays: ["2026-01-04", "2026-02-14", "2026-02-28", "2026-05-09", "2026-09-20", "2026-10-10"],
  data: {
    totalNavHeight: h.globalData.totalNavHeight,
    dates: [],
    lunars: {},
    showLunars: !1,
    dateGrow: 3,
    ajaxGrow: 3,
    dateExtend: !1,
    tipsMessage: !1,
    toastHidden: !0,
    toastHidden1: !0,
    headerTop: getApp().globalData.totalNavHeight,
    trainTips: {},
    showToday: !0,
    nHdays: {
      dHash: {},
      mHash: {}
    },
    showICJ: !1,
    iflightOpt: {},
    iflightChecked: !1,
    tabList: ["价格日历", "价格走势"],
    title: "选择日期",
    tabActive: 0,
    priceTrendData: [],
    showFlightTrend: "Z",
    nowSelect: "",
    abVersion: "",
    showIFlightDirect: "1"
  },
  callback: !1,
  validRangeSecondTime: function(t, e) {
    console.log(t, e);
    var a = !0;
    if (!e) return a;
    t = this.ParseString(t).getTime();
    var i = e[0] || !1,
      r = e[1] || !1;
    return i ? ((t < i.getTime() || r && t > r.getTime()) && (a = !1), a) : a
  },
  updateRangeSecondTxt: function() {
    var t = this.rangeSecondTime;
    if (t) {
      var e = t[0] || !1,
        a = t[1] || !1;
      "string" == typeof e && (t[0] = e = this.ParseString(e), e = this.formateTimeYMD(e)), "string" == typeof a && (t[1] = a = this.ParseString(a), a = this.formateTimeYMD(a)), this.updateData({
        lastEndDate2: t[1].getTime()
      }), t[1] ? this.rangeSecondText = "请选择" + e + "到" + a + "之间的日期" : this.rangeSecondText = "请选择" + e + "之后的日期"
    }
  },
  tipTimer: !1,
  showTips: function(t) {
    this.tipTimer && clearTimeout(this.tipTimer), this.updateData({
      toastHidden: !1,
      toastText: t
    });
    var e = this;
    this.tipTimer = setTimeout((function() {
      e.updateData({
        toastHidden: !0
      })
    }), 1500)
  },
  showLoading: function(t) {
    wx.showToast({
      title: "数据加载中...",
      icon: "loading",
      duration: t || 2e3
    })
  },
  setHotelEV: function(t) {
    this.data.fromHotel && D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^tab选中:".concat(["", "国内", "国际", "钟点房", "民宿"][this.data.fromHotel], "^").concat(t, "^"), "微信同程入口-日历选择页-小程序", "酒店")
  },
  clickHandlerFlight: function(t) {
    var e = t.detail;
    this.updateData({
      selectDate: e.date,
      currentDate: !1
    }), D.ev("page/common/calendar/calendar", 2e3, "国内日历选择页", "^点击^价格走势日期点选^".concat(e.date, "^"), "微信同程入口-日历选择页-小程序", "公共"), D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^项目来源:".concat(this.data.soursePath, "^").concat(e.date, "^"), "微信同程入口-日历选择页-小程序", "公共"), h.globalData.calendarParam.callback && h.globalData[h.globalData.calendarParam.callback](e), "sourchFlight" != this.options.soursePath && (h.globalData.calendarParam.goBack ? h.globalData[h.globalData.calendarParam.goBack]() : wx.navigateBack({
      delta: 1
    }))
  },
  clickHandler: function(t) {
    var e = this,
      a = t.currentTarget.dataset;
    if (a.extra) try {
      a.extra = JSON.parse(a.extra)
    } catch (t) {}
    if (a && ("{}" == JSON.stringify(a) || !0 === a.disable || "true" === a.disable)) return !1;
    if ("object" == s(this._currentDate) && this.wxData.range) {
      0 === this._currentDate.length && this.updateData({
        currentDate: !1
      });
      var i = {},
        r = [],
        n = {};
      if (1 === this._currentDate.length) {
        if (this.rangeSecondTime && !this.validRangeSecondTime(a.date, this.rangeSecondTime)) {
          var o = this.rangeSecondText;
          return h.globalData.calendarParam.rangeUnPass && (o = h.globalData[h.globalData.calendarParam.rangeUnPass](a.date) || o), void this.showTips(o)
        }
        this.ParseString(this._currentDate[0].date).getTime() > this.ParseString(a.date).getTime() ? this._currentDate[0] = a : this.ParseString(this._currentDate[0].date).getTime() != this.ParseString(a.date).getTime() || this.wxData.rangeSame ? this._currentDate.push(a) : (this._currentDate.length = 0, i.selectDate = "")
      } else 0 === this._currentDate.length && (this._currentDate.push(a), h.globalData.calendarParam.rangeFn && (this.rangeSecondTime = h.globalData[h.globalData.calendarParam.rangeFn](a), this.updateRangeSecondTxt()));
      1 === this._currentDate.length ? (i.selectDate = a.date, i.toastText1 = this.wxData.rangeTips[1], this.setHotelEV("入住时间:".concat(a.date))) : 2 === this._currentDate.length && this.setHotelEV("入住时间:".concat(this._currentDate[0].date, "^离店时间:").concat(a.date));
      for (var c = 0; c < this._currentDate.length; c++) n[this._currentDate[c].times] = c, r.push(this._currentDate[c].times);
      if (i.currentDate_ = n, 2 == r.length && (i.currentDate = r), this.updateFlightHotelCrossDate(i.selectDate), 2 === this._currentDate.length) {
        if (this.callback) return;
        var l = h.globalData[h.globalData.calendarParam.callback](this._currentDate);
        if (!1 === l || "string" == typeof l) return this._currentDate = [this._currentDate[0]], void("string" == typeof l && D.alert(l));
        setTimeout((function() {
          "searchForIt" == e.options.pageSource ? e.searchHotelCallback() : h.globalData.calendarParam.goBack ? h.globalData[h.globalData.calendarParam.goBack]() : wx.navigateBack({
            delta: 1
          })
        }), 500), this.callback = !0
      }
      return this.updateData(i), void(this.data.hotelId && i.selectDate && this.hotelPrice(i.selectDate, ""))
    }
    if (this.updateData({
        selectDate: a.date,
        currentDate: !1
      }), this.setHotelEV("入住时间:".concat(a.date)), D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^项目来源:".concat(this.data.soursePath, "^").concat(a.date, "^"), "微信同程入口-日历选择页-小程序", "公共"), "iflight" == this.data.soursePath && 3 != this.data.flightActive && !this.data.isSearchFlightMoreCity) {
      a.iflightChecked = this.data.iflightChecked;
      try {
        var d = "普通日期";
        if (!wx.tcValidate.isempty(this.data.prices)) {
          var u = this.data.prices[a.date];
          d = null != u && u.monthlowestprice ? "低价日期" : null != u && u.secondarylowprice ? "次低价日期" : "普通日期"
        }
        var g = [0, 1].includes(this.data.flightActive);
        D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^点击^项目来源:".concat(this.data.soursePath, "^").concat(g ? 1 : 2, "^日期类型:").concat(d, "^").concat(a.date, "^"), "微信同程入口-日历选择页-小程序", "公共")
      } catch (t) {}
    }
    if ("flight" != this.data.soursePath || 3 == this.data.flightActive || this.data.isSearchFlightMoreCity || D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^点击^ab:".concat(this.data.abVersion, "^单程^"), "微信同程入口-日历选择页-小程序", "机票"), h.globalData[h.globalData.calendarParam.callback](a), [0, 1, 3].includes(this.data.flightActive)) {
      var p = {
        0: "国内",
        1: "国际",
        3: "多程"
      } [this.data.flightActive];
      D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^点击^tab:".concat(p, "^").concat(0 == this.data.flightActive ? "AB:A" : ""), "微信同程入口-首页-小程序", "机票")
    }
    "sourchFlight" != this.options.soursePath && (h.globalData.calendarParam.goBack ? h.globalData[h.globalData.calendarParam.goBack]() : wx.navigateBack({
      delta: 1
    }))
  },
  updateFlightHotelCrossDate: function(t) {
    if (console.log(1111111, t), h.globalData.calendarParam.isFlightCross) {
      var e = this.data.dates,
        a = new Date(Date.now() + (wx.getStorageSync("serverTimeDiff") || 0));
      for (var i in e) {
        var r = e[i];
        for (var n in r.month) {
          var s = r.month[n];
          for (var o in s) {
            var c = s[o];
            if (c) {
              var l = new Date(s[o].date.replace(/-/g, "/")),
                d = new Date((t || "2018-01-01").replace(/-/g, "/")),
                u = l.getTime() - new Date(d).setDate(d.getDate() + 31),
                g = l.getTime() - new Date(a).setDate(a.getDate() + 90),
                D = l.getTime() - new Date(h.globalData.calendarParam.startDate.replace(/-/g, "/")).getTime();
              c.disable = !(!t && g <= 0) && (!t && g > 0 || !(u < 0 && g <= 0)), D < 0 && (c.disable = !0)
            }
          }
        }
      }
      this.setData({
        dates: e
      })
    }
  },
  onLoad: (a = n(r().mark((function t(a) {
    var i, s, o, l, d, u, p, w, x, b, y, v, T, P, S, k, A, C, _, j, M, O, B, E, I, F, H, N, L, U, q, V, G = this;
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          try {
            setTimeout((function() {
              G.setData({
                renderer: G.renderer,
                isPhoneX: wx.tcValidate.isIPhoneX()
              })
            })), this._useWorklet = "skyline" === this.renderer && !!wx.worklet, this._useWorklet && (this.customRouteContext = wx.router && wx.router.getRouteContext(this) || {}, this.scrollTop = wx.worklet.shared(0), this.startPan = wx.worklet.shared(!1))
          } catch (t) {}
          if (m = {}, i = this, s = h.globalData.calendarParam, "searchForIt" == a.pageSource && (o = wx.getStorageSync("serverTimeDiff") || 0, l = new wx.tcDate(Date.now() + o), d = [a.indate, a.outdate], u = new wx.tcDate(l.add(-1, "d").clearTime()), p = new wx.tcDate(l.clearTime()), w = l.$H < 6, x = w ? u.format() : p.format(), b = l.add(364, "d").format(), getApp().globalData.calendarParam = s = {
              callback: "calendarCallback",
              currentDate: d,
              startDate: x,
              endDate: b,
              rangeText: ["入住", "离店"],
              tipsTop: !0,
              rangeTips: ["", "请选择离店日期"],
              range: !0,
              soursePath: "hotel",
              hotelIsNight: w,
              today: new Date(Date.now() + o),
              fromHotel: 1,
              tipsMessage: w ? "今晨0-6点入住，日期请选择今天凌晨" : "入住离店时间为北京时间"
            }, h.globalData.calendarCallback = function(t) {
              if ((parseInt((t[1].times - t[0].times) / 864e5) || 1) > 30) return "如果您需要在酒店入住30天以上，请拨打客服热线400-666-1166，或修改入住时间。"
            }, this.searchHotelCallback = function() {
              var t = this._currentDate,
                e = new wx.tcDate(parseInt(t[0].times)).format(),
                a = new wx.tcDate(parseInt(t[1].times)).format();
              h.globalData.hotel.hotelStartDate = e, h.globalData.hotel.hotelEndDate = a, wx.tcfw.setStorageSync("hotel-date", e), wx.tcfw.setStorageSync("hotel-backdate", a), this.options;
              var i = Object.assign({
                if: 5000797,
                isOutLand: 0,
                pageSource: "searchForIt"
              }, this.options, {
                indate: e,
                outdate: a
              });
              wx.redirectTo({
                url: "/page/hotel/pages/inlandnew/vitalviews/newlist/index?".concat(wx.tcUtil.JsonToQuery(i))
              })
            }), "searchFlight" == a.pageSource && (y = new Date(Date.now() + (wx.getStorageSync("serverTimeDiff") || 0)), v = g.format(y, "yyyy-MM-dd"), y.setMonth(y.getMonth() + 12), y.setDate(y.getDate()), T = g.format(y, "yyyy-MM-dd"), getApp().globalData.calendarParam = s = {
              hidePrice: !1,
              startDate: v,
              currentDate: [a.bcDate, ""],
              endDate: T,
              nowSelect: a.bcDate,
              soursePath: 1 == a.tab ? "flight" : "iflight",
              tipsMessage: "出发时间为中国当地时间",
              startport: a.fromctc,
              endport: a.toctc,
              callback: "calendarCallback",
              pageSource: "searchFlight"
            }, P = this, h.globalData.calendarCallback = function(t) {
              var e = Object.assign(P.options, {
                bcDate: t.date
              });
              wx.reLaunch({
                url: "/page/home/index/index?".concat(wx.tcUtil.JsonToQuery(e))
              })
            }), "searchTrain" != a.pageSource) {
            t.next = 25;
            break
          }
          if (t.t0 = this.data.preSaleAB, t.t0) {
            t.next = 14;
            break
          }
          return t.next = 10, this.getBackendaAB("20260416_noGrab");
        case 10:
          if (t.t1 = t.sent, t.t1) {
            t.next = 13;
            break
          }
          t.t1 = "Z";
        case 13:
          this.data.preSaleAB = t.t1;
        case 14:
          return t.next = 16, this.trainCalendar();
        case 16:
          S = t.sent, k = new wx.tcDate(Date.now() + (wx.getStorageSync("serverTimeDiff") || 0)), A = k.format(), C = k.add(59, "day").format(), _ = k.add(14, "day"), wx.tcValidate.isempty(S) || (j = S.PreData || {}, S.IsPass28 ? j.preSwitch && (_ = k.add(Number(j.preDays) - 1, "day"), C = k.add(Number(j.preDays) + 44, "day").format()) : j.buyAndDeadLineSwitch && (_ = wx.tcDate(j.deadlineDate).add(1, "day"), C = wx.tcDate(j.deadlineDate).add(45, "day").format()), console.log(A, C, _)), getApp().globalData.calendarParam = s = {
            startDate: A,
            endDate: C,
            selectDate: a.fromdate,
            today: new Date(k),
            startGrab: _,
            tipsMessage: "A" == this.data.preSaleAB ? "当前预售期为30天" : "当前预售期为30天，您可提前预约抢票，开售自动抢。",
            soursePath: "train",
            callback: "calendarCallback"
          }, M = this, h.globalData.calendarCallback = function(t) {
            var e = Object.assign(M.options, {
              fromdate: t.date
            });
            if (!c.trainVm.isLock()) {
              var a = c.trainVm.getTrainOptions(e),
                i = c.trainVm.getTrainListUrl(a);
              wx.navigateTo({
                url: i
              })
            }
          };
        case 25:
          if ("searchBus" != a.pageSource) {
            t.next = 36;
            break
          }
          return t.next = 28, this.getBusSaleDay(a);
        case 28:
          O = t.sent, B = this, E = O.saleBeginDate || g.addDay(0).day, O.saleBeginDate || g.addDay(0).day, I = g.addDay(1 * (O.canSaleDay || 75) - 1 || 0, E, "yyyy-MM-dd").day, F = g.addDay((O.saleDay || 30) - 1, new Date, "yyyy-MM-dd").day, H = I.split("-"), N = O.subscribeDay > 0 ? "今天可提前预约".concat(H[1], "月").concat(H[2], "号之前的汽车票，开售后马上抢票") : O.saleDay > 0 ? "今天可购买".concat(H[1], "月").concat(H[2], "号之前的汽车票，具体以车站为准") : "暂不支持在线预订，请前往车站购票", getApp().globalData.calendarParam = s = {
            startDate: E,
            normalEndTime: F,
            endDate: I,
            selectDate: a.fromdate,
            tipsMessage: N,
            soursePath: "bus",
            callback: "calendarCallback"
          }, h.globalData.calendarCallback = function(t) {
            var e = Object.assign(B.options, {
              fromdate: t.date
            });
            wx.reLaunch({
              url: "/page/home/index/index?".concat(wx.tcUtil.JsonToQuery(e))
            })
          };
        case 36:
          s || (s = {}), this.wxData = this.data, L = g.extend({}, s, {}), U = function() {
            var t = n(r().mark((function t() {
              var a, n, s, o;
              return r().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (e = L.oldVersion, L.today = L.today || G.initializationDate(new Date), L.startDate = L.startDate || G.processUseDate(new Date(G.initializationDate(new Date).setDate(1)))[0], a = L.nowSelect || L.selectDate || (L.currentDate || [])[0] || "", G.buildRecentDay(L.today), L.endDate || ((n = G.ParseString(L.startDate)).setMonth(n.getMonth() + G.data.dateGrow), L.endDate = G.processUseDate(n)[0]), L.requestObj && (G.requestObj = L.requestObj), G.formateDate(L), L.range && L.rangeTips && L.rangeTips.length && (L.toastHidden1 = !1, L.toastText1 = L.rangeTips[0]), L.rangeTipsOne && (L.toastHidden1 = !1, L.toastText1 = L.rangeTipsOne), G.updateNormalExtendData(L.dateData), L.dateData = null, G._startDate = G.ParseString(L.startDate), G._endDate = G.ParseString(L.endDate), L.hotelIsNight && (G.yesterday = 1 * g.addDay(0, G._startDate).date), L.startDate = G.processUseDate(G.setDateToOne(G._startDate))[0], L.lastEndDate = G._endDate.getTime(), L.endDate = G.processUseDate(G.setDateToEnd(G._endDate))[0], a && (s = G.ParseString(a)) && (o = s.getMonth() - G._startDate.getMonth(), o += 13 * (s.getFullYear() - G._startDate.getFullYear()), L.dateGrow = o > G.wxData.dateGrow ? o : G.wxData.dateGrow), G.updateData(L), t.t0 = "train" == L.soursePath, !t.t0) {
                      t.next = 16;
                      break
                    }
                    if (t.t1 = G.data.preSaleAB, t.t1) {
                      t.next = 15;
                      break
                    }
                    return t.next = 11, G.getBackendaAB("20260416_noGrab");
                  case 11:
                    if (t.t2 = t.sent, t.t2) {
                      t.next = 14;
                      break
                    }
                    t.t2 = "Z";
                  case 14:
                    G.data.preSaleAB = t.t2;
                  case 15:
                    G.getTrainNotice();
                  case 16:
                    "flight" == L.soursePath ? (G.buildCalendar(), a && a.split && (i.setData({
                      scrollid: "id" + a.split("-")[0] + a.split("-")[1],
                      nowSelect: a
                    }), i.getSelectElement()), L.isBack || L.currentDate[1] || L.hidePrice || !L.isMoreTrack && G.flightPriceAB(L)) : "iflight" == L.soursePath ? (G.buildCalendar(), a && a.split && (i.setData({
                      scrollid: "id" + a.split("-")[0] + a.split("-")[1],
                      showIFlightDirect: L.showIFlightDirect || "1"
                    }), i.getSelectElement()), G.setData({
                      showICJ: !1
                    }), L.isBack || L.currentDate[1] || L.hidePrice || !L.isMoreTrack && G.iflightPrice(L)) : "ship" == L.soursePath ? (G.buildCalendar(), a && a.split && (i.setData({
                      scrollid: "id" + a.split("-")[0] + a.split("-")[1]
                    }), i.getSelectElement()), L.isBack || L.hidePrice || G.shipPrice(L)) : "scenery" == L.soursePath ? G.buildDateByAjax((function() {
                      i.buildCalendar(), a && a.split && (i.setData({
                        scrollid: "id" + a.split("-")[0] + a.split("-")[1]
                      }), i.getSelectElement())
                    })) : "hotel" == L.soursePath ? (G.buildCalendar(), a && a.split && (i.setData({
                      scrollid: "id" + a.split("-")[0] + a.split("-")[1]
                    }), i.getSelectElement()), L.hotelId && L.currentDate && L.currentDate.length && G.hotelPrice(L.currentDate[0], L.currentDate[1])) : (G.buildCalendar(), a && a.split && (G.setData({
                      scrollid: "id" + a.split("-")[0] + a.split("-")[1]
                    }), G.getSelectElement()), "train" != L.soursePath || G.data.oldVersion || (G.getLunarData(), f.getUnionid((function() {
                      G.getFurionGroup()
                    }))));
                  case 17:
                  case "end":
                    return t.stop()
                }
              }), t)
            })));
            return function() {
              return t.apply(this, arguments)
            }
          }(), q = function() {
            U(), G.getNHdays()
          }, "skyline" === this.renderer ? (this.setData({
            oldVersion: L.oldVersion,
            skylineMode: L.skylineMode,
            halfScreen: L.halfScreen
          }), setTimeout((function() {
            q()
          }), 200)) : q(), [1, 3].includes(L.flightActive) && (V = {
            0: "国内",
            1: "国际",
            3: "多程"
          } [L.flightActive], D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^曝光^tab:".concat(V, "^"), "微信同程入口-首页-小程序", "机票")), D.page("page/common/calendar/calendar?from=" + (L.soursePath || "") + "&" + wx.tcUtil.JsonToQuery(a), 2e3);
        case 41:
        case "end":
          return t.stop()
      }
    }), t, this)
  }))), function(t) {
    return a.apply(this, arguments)
  }),
  trainCalendar: function() {
    return new Promise((function(t, e) {
      c.commonVm.ajax4({
        data: {
          method: "train_presalecalendar"
        },
        success: function(e) {
          var a = wx.tcUtil.get(e, "data.Data.train_presalecalendar", {});
          console.log(a), t(a)
        },
        fail: function(e) {
          t({})
        }
      })
    }))
  },
  getBackendaAB: function(t) {
    return new Promise((function(e) {
      f.getUnionid((function(a) {
        c.commonVm.requestData({
          url: "https://wx.17u.cn/homemarketapi/tools/abtest",
          data: {
            ab: t,
            user: a
          },
          header: {
            debug: "true",
            token: "7auish1pJb8RfVZt"
          },
          method: "GET",
          canDomainDemotion: !0,
          timeout: 3e3,
          success: function(t) {
            var a = t.data,
              i = wx.tcUtil.get(a, "Data", "Z");
            e(i)
          },
          fail: function() {
            e("Z")
          }
        })
      }))
    }))
  },
  getBusSaleDay: function(t) {
    return new Promise((function(e, a) {
      g.requestData({
        url: p.busGetSaleDay,
        data: JSON.stringify({
          departure: t.fromcity || "",
          destination: t.tocity || ""
        }),
        canDomainDemotion: !0,
        method: "POST",
        success: function(t) {
          var a = wx.tcUtil.get(t, "data.body", {});
          e(a)
        },
        fail: function(t) {
          e({})
        }
      })
    }))
  },
  onReachBottom: function() {
    this.bottomEventHandle()
  },
  getSelectElement: function() {
    if (this.data.scrollid && wx.createSelectorQuery) {
      var t = this;
      wx.createSelectorQuery().select("#" + this.data.scrollid).boundingClientRect((function(e) {
        if (e && e.top) {
          e.top, t.data.totalNavHeight;
          t.data.tipsMessage && "iflight" != t.data.soursePath || e.top - 33 - t.data.totalNavHeight
        }
      })).exec()
    }
  },
  updateData: function(t) {
    var e = this;
    this.wxData = this.wxData || t, this.wxData = g.extend(this.wxData, t), this.setData(t, (function() {
      t.dates && !e.isFirst && setTimeout((function() {
        e.setData({
          scrollid_delay: e.data.scrollid
        }), e.isFirst = !0
      }), 300)
    }))
  },
  buildRecentDay: function(t) {
    t = this.ParseString(this.parseTimes(t));
    var e = new Date(t);
    e.setDate(e.getDate() + 1);
    var a = new Date(t);
    a.setDate(a.getDate() + 2), this.today = t, this.tomorrow = e, this.afterDay = a
  },
  buildCalendar: function() {
    this.requestObj ? this.buildDateList = this.buildAjaxDateMonth : this.buildDateList = this.buildDate, this.buildDateList()
  },
  extend: function(t, e) {
    for (var a in t = g.extend({}, t), e) "[object Object]" === Object.prototype.toString.call(e[a]) && t[a] && "[object Object]" === Object.prototype.toString.call(t[a]) ? t[a] = this.extend(t[a], e[a]) : t[a] = e[a];
    return t
  },
  buildAjaxDateMonth: function() {
    this.buildDate(), this.buildDateByAjax()
  },
  pipes: [],
  isLoadData: !1,
  buildDateByAjax: function(t) {
    var e = this.requestObj,
      a = this,
      i = a.lastAjaxBuildDate || a.processUseDate(a._startDate)[0] || "",
      r = this.ParseString(i);
    if (i = i.split("-"), a.showLoading(1e5), a.isLoadData) this.pipes.push(1);
    else {
      a.isLoadData = !0;
      var n = {};
      n[e.grow || "grow"] = a.data.ajaxGrow, n[e.year || "year"] = i[0], n[e.month || "month"] = i[1], g.requestData({
        url: e.url,
        canDomainDemotion: !0,
        data: g.extend({}, e.data, n),
        timeout: 8e3,
        success: function(e) {
          a.setDateExtend(e.data), r.setMonth(r.getMonth() + a.data.ajaxGrow), a.lastAjaxBuildDate = a.processUseDate(r)[0], "function" == typeof t && t()
        },
        complete: function() {
          wx.hideToast(), a.isLoadData = !1, a.lastAjaxBuildDate && a.ParseString(a.lastAjaxBuildDate).getTime() < a.ParseString(a.data.lastBuildDate).getTime() && a.buildDateByAjax()
        }
      })
    }
  },
  updateNormalExtendData: function(t) {
    if (t) try {
      for (var e in t) {
        var a = t[e];
        "object" != s(a) ? t[e] = {
          value: t[e]
        } : a.extra && "[object Object]" === Object.prototype.toString.call(a.extra) && (a.extra = JSON.stringify(a.extra)), t[e].value && (m[e] = {}, m[e].price = t[e].value.replace("￥", ""))
      }
      var i = this.wxData.dateExtend || {};
      i = this.extend(t, i), this.isEmptyObject(i) && (i = !1), this.updateData({
        dateExtend: i
      })
    } catch (t) {}
  },
  isEmptyObject: function(t) {
    var e;
    for (e in t) return !1;
    return !0
  },
  setDateExtend: function(t) {
    var e = this.requestObj.success;
    t = e && e(t) || t, this.updateNormalExtendData(t)
  },
  buildDate: function() {
    var t = [].concat(this.wxData.dates),
      e = this.wxData.lastBuildDate && this.ParseString(this.wxData.lastBuildDate),
      a = this.createDateArr(e || !1);
    t = this.extendArrWithOutSame(t, a), e || (e = this.ParseString(this.wxData.startDate)), e.setMonth(e.getMonth() + this.wxData.dateGrow);
    var i = {
      dates: t,
      lastBuildDate: this.processUseDate(e)[0]
    };
    if (this.updateData(i), "flight" == this.data.soursePath) {
      var r = i.dates.slice(0, 4);
      this.setData({
        "priceTrendData.dates": r
      })
    }
  },
  getLunarData: function() {
    var t = this,
      e = this.data.dates,
      a = {};
    e && Array.isArray(e) && wx.tcfw.requireAsync({
      path: "/page/mergeTrain/subtrain/components/calendar/js-calendar-converter.js",
      priority: 1
    }).then((function(r) {
      e.forEach((function(t) {
        t && Array.isArray(t.month) && t.month.forEach((function(t) {
          Array.isArray(t) && t.forEach((function(t) {
            if (t && t.date) {
              var e = t.date.split("-"),
                n = i(e, 3),
                s = n[0],
                o = n[1],
                c = n[2];
              a[t.date] = r.solar2lunar(s, o, c)
            }
          }))
        }))
      }));
      var n = Object.keys(a).length > 0;
      t.setData({
        lunars: a,
        showLunars: n
      })
    })).catch((function(e) {
      t.setData({
        showLunars: !1
      })
    }))
  },
  getFurionGroup: function() {
    var t = this;
    c.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/aggregator/index",
      data: {
        method: "getfurion",
        sceneId: 128562
      },
      success: function(e) {
        var a = wx.tcUtil.get(e, "data.Data.getfurion", {});
        "实验组" !== (null == a ? void 0 : a.name) && "新客实验组" !== (null == a ? void 0 : a.name) || c.commonVm.ajax4({
          url: "https://wx.17u.cn/homemarketapi/home/feconfig",
          apis: [{
            method: "feconfig",
            data: {
              ckey: "FedConfigHomeData",
              jpath: "trainChunyunTagConfig"
            }
          }],
          success: function(e) {
            var a = wx.tcUtil.get(e, "data.Data.feconfig", {});
            if (null != a && a.tag && null != a && a.startDate && null != a && a.endDate && null != a && a.saleStartDate && null != a && a.saleEndDate) {
              var i = Date.now() + (wx.getStorageSync("serverTimeDiff") || 0);
              if (wx.tcDate(i).isBefore(a.startDate) || wx.tcDate(i).isAfter(a.endDate)) return;
              for (var r = new Date(a.saleStartDate), n = new Date(a.saleEndDate), s = {}, o = new Date(r); o <= n;) {
                var c = o.getFullYear(),
                  l = o.getMonth() + 1,
                  d = o.getDate();
                s[c + "-" + (l > 9 ? l : "0" + l) + "-" + (d > 9 ? d : "0" + d)] = a.tag, o.setDate(o.getDate() + 1)
              }
              t.setData({
                trainCalendarTagObj: s
              })
            }
          }
        })
      }
    })
  },
  extendArrWithOutSame: function(t, e) {
    t = [].concat(t), e = [].concat(e);
    for (var a = [], i = 0; i < e.length; i++) a.push(e[i].headDate);
    for (i = 0; i < t.length; i++) {
      var r = a.indexOf(t[i].headDate); - 1 !== r && (t[i] = e[r], e[r] = null)
    }
    for (i = 0; i < e.length; i++) e[i] && t.push(e[i]);
    return t
  },
  bottomEventHandle: function(t) {
    var e = this.ParseString(this.wxData.lastBuildDate),
      a = this.ParseString(this.wxData.endDate);
    (!e || e.getTime() < a.getTime()) && this.buildDateList()
  },
  flightPriceAB: function(t, e) {
    var a = this,
      i = "home" == this.data.jumpPage ? "20240903_jipiao_jiagezoushi" : "20240913_jipiao_B1jiagezoushi";
    f.getAbTesting([i], (function(e) {
      var r = e[i] || "Z";
      D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^曝光^tab:国内^", "微信同程入口-首页-小程序", "机票"), a.flightPrice(t, r)
    }))
  },
  flightPrice: function(t, e) {
    var a = new Date,
      i = this,
      r = wx.tcDate(a).format(),
      n = wx.tcDate(a).add(12, "month").format(),
      s = wx.getStorageSync("xcx_home_flight_20191028") || {},
      o = s && s.cabin,
      c = {
        startport: t.startport,
        endport: t.endport,
        querybegdate: r,
        queryenddate: n,
        flat: 842
      };
    c.baseCabinType = 1 != o || this.data.oldVersion ? 1 : 2, g.requestData({
      url: "https://wx.17u.cn/homemarketapi/calendar/domesticcalendar",
      canDomainDemotion: !0,
      data: c,
      method: "POST",
      timeout: 2e4,
      success: function(t) {
        if (!((t = t.data) && t.fzpriceinfos && t.fzpriceinfos.length)) return !1;
        var a = {},
          r = {};
        t.fzpriceinfos.forEach((function(t, e) {
          a[t.flydate] = t, r[t.flydate] = {
            price: t.price,
            monthlowestprice: t.monthlowestprice
          }
        }));
        var n = "A" == e ? "" : "选择日期",
          s = t.abVersion || "Z";
        i.setData({
          prices: a,
          "priceTrendData.prices": r,
          title: n,
          showFlightTrend: e,
          abVersion: s
        }), D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^曝光^ab:".concat(s, "^单程^"), "微信同程入口-日历选择页-小程序", "机票")
      }
    })
  },
  iflightPrice: function(t, e) {
    this.setData({
      showICJ: !0,
      iflightOpt: t
    });
    var a = {
        PEK: "BJS",
        NAY: "BJS",
        XIY: "SIA",
        PVG: "SHA"
      },
      i = this;
    t.startport = a[t.startport] || t.startport, t.endport = a[t.endport] || t.endport;
    var r = t.iflightSelectInfo || {};
    console.log("=====iflightSelectInfo", r);
    var n = [],
      s = [],
      o = r.cabinLetter || "",
      l = r.selectACBArr || [];
    if (o && o.split("|").length > 1 ? n = o.split("|") : o && n.push(o), l && l.length) {
      var d = ["ADT", "CHD", "INF"];
      l.forEach((function(t, e) {
        if (t > 0) {
          var a = {
            passengerType: d[e],
            passengerCount: t
          };
          s.push(a)
        }
      }))
    }
    var h = {
      d: t.startport,
      a: t.endport,
      bd: new wx.tcDate(this._startDate).format(),
      cabinClasses: n,
      passengers: s,
      direct: this.data.iflightChecked ? "DIRECT" : "NA"
    };
    if (t.isBack) {
      var u = new Date(t.currentDate[0]);
      u = "".concat(u.getFullYear(), "-").concat(u.getMonth() + 1, "-").concat(u.getDate()).replace(/\b(\w)\b/g, "0$1");
      var g = new Date(t.currentDate[0]);
      g.setDate(g.getDate() + 89), g = "".concat(g.getFullYear(), "-").concat(g.getMonth() + 1, "-").concat(g.getDate()).replace(/\b(\w)\b/g, "0$1"), h = {
        d: t.startport,
        a: t.endport,
        bd: u,
        ed: g,
        dd: u,
        tt: t.isBack ? "RT" : "OW",
        st: t.isBack ? 2 : 1,
        cabinClasses: n,
        passengers: s
      }
    }
    c.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/Calendar/INTLCalendarV2",
      data: h,
      canDomainDemotion: !0,
      method: "POST",
      timeout: 8e3,
      success: function(t) {
        var e = t.data;
        if (!((e = (e || {}).Data) && e.RD && e.RD.length)) return !1;
        var a = {};
        e.RD.forEach((function(t) {
          t.price = "0" == t.TP ? "查价" : t.TP, t.monthlowestprice = "1" == t.ML2, t.secondarylowprice = "1" == t.PIndex, a[t.DD] = t
        })), i.setData({
          prices: a
        })
      }
    })
  },
  shipPrice: function(t, e) {
    var a = this,
      i = t.fromCity && t.toCity ? t.fromCity + "-" + t.toCity : t.cityLineId,
      r = {};
    w[i] && ("object" == s(w[i]) && "{}" != JSON.stringify(w[i]) && (r = w[i]), a.setData({
      prices: r
    })), g.requestData({
      url: "https://wx.17u.cn/shipgateway/resource/getPriceCalendar",
      data: {
        arrive: t.toCity || "",
        depart: t.fromCity || ""
      },
      method: "POST",
      canDomainDemotion: !0,
      timeout: 8e3,
      success: function(t) {
        if (!((t = t.data) && t.data && t.data.length)) return w[i] = !0, !1;
        w[i] = {}, t.data.forEach((function(t) {
          w[i][(t.date || "").split(" ")[0]] = t
        })), r = w[i], a.setData({
          prices: r
        })
      }
    })
  },
  hotelPrice: function(t, e) {
    var a = this,
      i = getApp().globalData.hotelSessionToken || "",
      r = wx.getStorageSync("tongcheng.unionid") || "",
      n = getApp().globalData.hotelOf || "100000";
    c.commonVm.ajax4({
      alone: !0,
      apis: [{
        method: "calendar_hotelcalendardays",
        data: {
          outDate: e ? wx.tcDate(e).format() : "",
          inDate: wx.tcDate(t).format(),
          hotelId: this.data.hotelId,
          hotelInfoStr: this.data.hotelInfoStr,
          isOutLandAndCity: this.data.isOutLandAndCity
        }
      }],
      header: {
        elCookie: "SessionToken=".concat(i, "; AUTH_UNIONID=").concat(r, "; outerFrom=").concat(n, "; ").concat(wx.elong_api.getAllCookie() || "")
      },
      method: "POST",
      timeout: 8e3,
      success: function(t) {
        var e = wx.tcUtil.get(t, "data.Data.calendar_hotelcalendardays.dayPrices", []);
        if (e.length) {
          var i = {};
          e.forEach((function(t, e) {
            i[t.date] = {}, t.minFlag && (i[t.date].monthlowestprice = 1);
            var r = t.isFullRoom,
              n = (a.data.excTaxPriceMode ? t.minPriceExclTax : t.minPrice) || t.minPrice || "";
            i[t.date].price = r ? "" : n, r && (i[t.date].isFull = r)
          })), a.setData({
            prices: i
          })
        }
      }
    })
  },
  createDateArr: function(t) {
    t && (t = new Date(t)), t = t || this.ParseString(this.wxData.startDate);
    var e = [],
      a = new Date(t),
      i = this._endDate;
    for (a.setMonth(a.getMonth() + this.wxData.dateGrow), a.getTime() < i.getTime() && (i = a), x = this.data.startGrab ? this.data.startGrab : 1 * (x = this.data.today) < 16118496e5 ? new Date("2021/2/12") : x.setDate(x.getDate() + 15); t <= i;) e.push(this.createMonthArr(t)), t.setMonth(t.getMonth() + 1);
    return e
  },
  createMonthArr: function(t) {
    for (var a = [], i = new Date(t), r = i.getDay(), n = [], s = this.data.cycle || [0, 1, 2, 3, 4, 5, 6]; r > 0;) n.push(""), r--;
    for ("flight" != this.data.soursePath && "iflight" != this.data.soursePath || (this.processUseDate(new Date(this.data.currentDate[0]))[0], this.processUseDate(new Date(this.data.currentDate[1]))[0]); i.getMonth() === t.getMonth();) {
      var o = {},
        c = i.getDay();
      0 !== n.length && n.length % 7 == 0 && (a.push(n), n = []);
      var l = i.getTime();
      (l < this._startDate.getTime() || l > this._endDate.getTime() || s.indexOf(c) < 0) && (o.disable = !0), o.txt = this.getRecentDay(i) || i.getDate();
      var d = this.getFestival(i),
        h = this.processUseDate(i);
      o.date = h[0], o.className = "", o.topClass = "", o.times = l, 6 != i.getDay() && 0 != i.getDay() || (o.isWeekday = !0), -1 !== this.workdays.indexOf(h[0]) && (o.topTxt = "班", o.isWeekday = !1), -1 !== this.holidays.indexOf(h[0]) && (o.topTxt = "休", o.topClass += " weekday-color", o.isWeekday = !0), d && (o.isWeekday = !0, o.festival = d, e || "flight" != this.data.soursePath && "iflight" != this.data.soursePath && "train" != this.data.soursePath ? o.topTxt = d : o.txt = d, o.topClass += " weekday-color"), "flight" != this.data.soursePath && "iflight" != this.data.soursePath || o.topTxt || 18 != o.txt || 8 != t.getMonth() && (o.isWeekday = !0, o.festival = "会员日", e ? o.topTxt = "会员日" : o.txt = "会员日", o.topClass += " weekday-color"), m[o.date] && (o.bottomTxt = 0 == m[o.date].price ? "" : "¥" + m[o.date].price, o.monthlowestprice = m[o.date].monthlowestprice), this.data.soursePath && ("train" == this.data.soursePath || "multipathTrain" == this.data.soursePath) && x <= l && l <= this._endDate.getTime() && (o.bottomTxt = "A" == this.data.preSaleAB ? "未开售" : "可预约"), this.data.soursePath && "bus" == this.data.soursePath && this.ParseString(this.data.normalEndTime).getTime() < l && l <= this._endDate.getTime() && (this.ParseString("2019-1-21").getTime() <= l && l <= this.ParseString("2019-2-19").getTime() ? o.bottomTxt = "春运" : o.bottomTxt = "可预约"), "今天" === o.txt && (o.className += o.disable ? " day-today-disable " : " day-today "), this.data.soursePath && "ship" == this.data.soursePath && l >= this._startDate.getTime() && l <= this._endDate.getTime() && (s.indexOf(c) < 0 ? o.bottomTxt = "" : m[o.date] || this.data.isBack ? o.shipmonthlowestprice = 1 : (o.bottomTxt = "", o.shipmonthlowestprice = 2)), this.wxData.dateExtend && (o.extendTxt = this.wxData.dateExtend[h[0]] || !1, o.extendTxt && o.extendTxt.monthlowestprice && (o.monthlowestprice = o.extendTxt.monthlowestprice), this.wxData.noExtendDataDisable && !o.extendTxt && (o.disable = !0)), this.yesterday && l == this.yesterday && (o.disable = !1, o.txt = "深夜");
      try {
        var u = getApp().globalData.calendarParam,
          g = (1 == u.fromHotel || 2 == u.fromHotel || 4 == u.fromHotel) && u.hotelIsNight;
        this.yesterday && l == this.yesterday && g && (o.disable = !1, o.txt = "今天凌晨"), this.today && l == new Date(this.today).getTime() && g && (o.disable = !1, o.txt = "今天中午")
      } catch (t) {
        console.log(t)
      }
      o.disable && (o.topClass = " day-top-disable"), n.push(o), i.setDate(i.getDate() + 1)
    }
    if (n.length) {
      for (var D = n.length; D < 7; D++) n.push("");
      a.push(n), n = null
    }
    return {
      month: a,
      monthValue: wx.tcDate(t).format("YYYYMM"),
      headDate: t.getFullYear() + "年" + (t.getMonth() + 1) + "月",
      headId: "id" + t.getFullYear() + (t.getMonth() + 1 > 9 ? t.getMonth() + 1 : "0" + (t.getMonth() + 1)),
      monthNum: t.getMonth() + 1
    }
  },
  processUseDate: function(t) {
    if (t) {
      var e = t.getFullYear(),
        a = t.getMonth() + 1,
        i = t.getDate();
      return [e + "-" + (a > 9 ? "" : "0") + a + "-" + (i > 9 ? "" : "0") + i, e + "-" + (a > 9 ? "" : "0") + a]
    }
  },
  formateDate: function(t) {
    if (this.convertProp(t, ["startDate", "endDate"]), t.currentDate) {
      this._currentDate = [], t.currentDate_ = {};
      for (var e = 0; e < t.currentDate.length; e++) t.currentDate[e] && "string" == typeof t.currentDate[e] ? t.currentDate[e] = this.ParseString(t.currentDate[e]).getTime() : t.currentDate[e] instanceof Date && (t.currentDate[e] = this.initializationDate(t.currentDate[e]).getTime()), t.currentDate_[t.currentDate[e]] = e;
      t.currentDate = t.currentDate.length > 1 && t.currentDate
    }
    t.selectDate ? "string" == typeof t.selectDate ? t.selectDate = this.processUseDate(this.ParseString(t.selectDate))[0] : t.selectDate instanceof Date ? t.selectDate = this.processUseDate(t.selectDate)[0] : t.selectDate = !1 : t.selectDate = !1
  },
  convertProp: function(t, e) {
    for (var a, i = 0, r = e.length; i < r; i++) t[a = e[i]] = this.parseTimes(t[a])
  },
  parseTimes: function(t) {
    return g.isNotEmptyString(t) && (t = this.ParseString(t)), t instanceof Date ? this.processUseDate(t)[0] : void 0
  },
  ParseString: function(t) {
    if (t) {
      var e, a = /(\d{4})-(\d{1,2})-(\d{1,2})(?:\s+(\d{1,2}):(\d{1,2}):(\d{1,2}))?/i,
        i = a.exec(t),
        r = null;
      return e = i && i.length && t ? i.length > 5 && i[6] ? Date.parse(t.replace(a, "$2/$3/$1 $4:$5:$6")) : Date.parse(t.replace(a, "$2/$3/$1")) : Date.parse(t), isNaN(e) || (r = new Date(e)), r
    }
  },
  initializationDate: function(t) {
    return t.setHours(0), t.setMinutes(0), t.setSeconds(0), t.setMilliseconds(0), t
  },
  setDateToOne: function(t) {
    return (t = new Date(t)).setDate(1), t
  },
  setDateToEnd: function(t) {
    return (t = new Date(t)).setDate(1), t.setMonth(t.getMonth() + 1), new Date(t.getTime() - 864e5)
  },
  getHolidays: function(t) {
    return -1 !== this.holidays.indexOf(t)
  },
  getWorkdays: function(t) {
    return -1 !== this.workdays.indexOf(t)
  },
  getRecentDay: function(t) {
    if ("iflight" != this.data.soursePath && t.getTime() === this.today.getTime() && this.data.showToday) return "今天"
  },
  formateTimeYMD: function(t) {
    return t.getFullYear() + "年" + (t.getMonth() + 1) + "月" + t.getDate() + "日"
  },
  getFestival: function(t) {
    var e = this.processUseDate(t)[0];
    return this.festivals[e] || ""
  },
  getTrainNotice: function() {
    var t = this;
    f.getUnionid((function(e) {
      c.commonVm.requestData({
        url: "https://wx.17u.cn/homemarketapi/calendar/trainCardStatusInfo",
        data: {
          unionId: e
        },
        method: "POST",
        canDomainDemotion: !0,
        timeout: 8e3,
        success: function(e) {
          var a = e.data,
            i = a = (a || {}).Data || {},
            r = i.text,
            n = void 0 === r ? "" : r,
            s = i.action,
            o = void 0 === s ? "" : s,
            c = i.label,
            l = void 0 === c ? "" : c;
          o = o.split(","), l = l.split(","), n && t.setData({
            tipsMessage: "A" == t.data.preSaleAB ? "当前预售期为15天" : n,
            trainTips: a
          }), o[0] && l[0] && (D.ev("page/common/calendar/calendar", 2e3, "公告show", "^show:".concat(o[0], "^ab:A^"), "微信同程入口-日历选择页-小程序", "火车票"), b("", o[0], l[0], "", 2016))
        }
      })
    }))
  },
  jumpNotice: function() {
    var t = this.data,
      e = t.soursePath,
      a = t.trainTips || {},
      i = a.action,
      r = void 0 === i ? "" : i,
      n = a.label,
      s = void 0 === n ? "" : n,
      o = a.link,
      c = void 0 === o ? "" : o;
    "train" == e && c && (wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(c)
    }), r = r.split(","), s = s.split(","), r[1] && s[1] && (D.ev("page/common/calendar/calendar", 2e3, "公告click", "^click:".concat(r[1], "^ab:A^"), "微信同程入口-日历选择页-小程序", "火车票"), b("", r[1], s[1], "", 2016)))
  },
  getTrainCouponLock: !1,
  getTrainCoupon: function() {
    var t = this;
    if (!this.getTrainCouponLock) {
      this.getTrainCouponLock = !0;
      var e = this.data.trainTips;
      if (!e._hasGet) {
        var a = e.action,
          i = void 0 === a ? "" : a,
          r = e.label,
          n = void 0 === r ? "" : r;
        i = i.split(","), n = n.split(","), i[1] && n[1] && b("", i[1], n[1], "", 2016), f.getUnionid((function(a, i, r, n) {
          g.requestData({
            url: "https://wx.17u.cn/xcxhomeapi/Calendar/SendTrainCoupon",
            data: {
              unionId: a,
              openId: i,
              encryopenid: wx.getStorageSync("tongcheng.encryopenid") || ""
            },
            canDomainDemotion: !0,
            method: "POST",
            header: {
              sectoken: n
            },
            success: function(a) {
              var i = a.data;
              1e3 == (i = (i || {}).Data || {}).Code && i.result && i.result.length ? (e._showDialog = !0, e._hasGet = !0, e._list = i.result, t.setData({
                trainTips: e
              })) : wx.showToast({
                icon: "none",
                title: "抱歉，领取失败，请您稍后再试"
              })
            },
            fail: function() {
              wx.showToast({
                icon: "none",
                title: "抱歉，领取失败，请您稍后再试"
              })
            },
            complete: function() {
              t.getTrainCouponLock = !1
            }
          })
        }))
      }
    }
  },
  hideTrainDialog: function() {
    this.setData({
      "trainTips._showDialog": !1
    })
  },
  handleTolower: function() {
    this.bottomEventHandle()
  }
}, l.default.methods), {}, {
  back: function(t) {
    1 == getCurrentPages().length && ("searchForIt" == this.options.pageSource ? wx.reLaunch({
      url: "/page/home/index/index?tab=3"
    }) : "searchFlight" == this.options.pageSource || "searchTrain" == this.options.pageSource || "searchBus" == this.options.pageSource ? wx.reLaunch({
      url: "/page/home/index/index?".concat(wx.tcUtil.JsonToQuery(this.options))
    }) : wx.reLaunch({
      url: "/page/home/index/index"
    }))
  },
  getNHdays: function() {
    var t = this,
      e = this.data,
      a = e.countryName,
      i = e.startDate,
      r = e.endDate,
      n = null,
      s = this.data.holidayParams || {},
      l = s.cityId,
      d = s.cityName,
      h = s.isOutLand;
    a = s.countryName || a;
    var u = null;
    if (l && d && (0 == h || 1 == h) ? (n = {
        countryName: "中国",
        ecityId: l,
        cityName: d,
        isOutLand: 0
      }, u = y = y || new Promise((function(t) {
        var e = "20260513_gnrlddjjr_wx";
        f.getAbTesting([e], (function(a) {
          var i = "A" == a[e] || "B" == a[e];
          t(i)
        }))
      }))) : a && (n = {
        countryName: a,
        isOutLand: 1
      }, u = "hotel" == this.data.soursePath ? v = v || new Promise((function(t) {
        var e = "20260513_gjrlddjjr_wx";
        f.getAbTesting([e], (function(a) {
          var i = "A" == a[e] || "B" == a[e];
          t(i)
        }))
      })) : Promise.resolve(!0)), n) {
      u.then((function(e) {
        e && c.commonVm.ajax4({
          data: o(o({
            method: "holidays"
          }, n), {}, {
            startDate: i,
            endDate: r
          }),
          complete: function(e) {
            var a = {},
              i = {};
            wx.tcUtil.get(e, "data.Data.holidays.list", []).forEach((function(t) {
              var e = t.startDate,
                r = wx.tcDate(e).format("YYYYMM"),
                n = a[e] = a[e] || [];
              n.push(t.activityName), i[r] = i[r] || {}, i[r][e] = n
            })), Object.keys(i).forEach((function(t) {
              var e = [];
              Object.keys(i[t]).forEach((function(a) {
                e.push({
                  day: a,
                  title: wx.tcDate(a).format("MM月DD日"),
                  txt: i[t][a].join(", ")
                })
              })), i[t] = e
            })), t.setData({
              nHdays: {
                dHash: a,
                mHash: i
              }
            });
            var r = Object.keys(i).join(",");
            b("微信同程入口-日历选择页-小程序", t.getEventAction(), "日历选择页", "^曝光^节假日展示月份:".concat(r, "^"))
          }
        })
      }))
    }
  },
  getEventAction: function() {
    var t = this.data.soursePath,
      e = "";
    return "hotel" == t && (e = "酒店"), "iflight" == t && (e = "机票"), e || "-"
  },
  switchFlightDirect: function(t) {
    var e = t.detail.value;
    this.setData({
      iflightChecked: e
    });
    var a = [0, 1].includes(this.data.flightActive);
    a && (h.globalData.calendarParam.iflightChecked = e), D.ev("page/common/calendar/calendar", 2e3, "日历选择页", "^点击^项目来源:".concat(this.data.soursePath, "^").concat(a ? 1 : 2, "^当前开关:").concat(e ? "关" : "开", "^切换开关:").concat(e ? "开" : "关", "^"), "微信同程入口-日历选择页-小程序", "公共"), this.data.showICJ && this.iflightPrice(this.data.iflightOpt);
    var i = {
      iflightChecked: e
    };
    h.globalData[h.globalData.calendarParam.callback](i)
  },
  changeTab: function(t) {
    var e = this,
      a = t.currentTarget.dataset.index;
    this.setData({
      tabActive: a
    }), D.ev("page/common/calendar/calendar", 2e3, "国内日历选择页", "^点击^价格走势月份快筛^tab切换前:".concat(0 == a ? "价格走势" : "价格日历", "^tab切换后:").concat(0 == a ? "价格日历" : "价格走势", "^"), "微信同程入口-日历选择页-小程序", "公共"), "skyline" == this.renderer && 0 == a && setTimeout((function() {
      e.setData({
        scrollid_delay: e.data.scrollid
      })
    }), 300)
  },
  clickTab: function() {
    wx.pageScrollTo({
      scrollTop: 1e3
    })
  }
}));