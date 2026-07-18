require("../../../../../../@babel/runtime/helpers/Arrayincludes"), require("../../../../../../@babel/runtime/helpers/Objectvalues");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}

function a(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function i(n, o) {
        try {
          var r = t[n](o),
            s = r.value
        } catch (e) {
          return void a(e)
        }
        return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}
var n, o, r, s = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var a = [],
        i = !0,
        n = !1,
        o = void 0;
      try {
        for (var r, s = e[Symbol.iterator](); !(i = (r = s.next()).done) && (a.push(r.value), !t || a.length !== t); i = !0);
      } catch (e) {
        n = !0, o = e
      } finally {
        try {
          !i && s.return && s.return()
        } finally {
          if (n) throw o
        }
      }
      return a
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  l = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  c = require("../../../common/js/util"),
  f = require("../../../common/js/trackEvent"),
  h = require("../../../common/js/api/common"),
  d = require("../../../common/js/shelf"),
  u = require("../../../common/js/math"),
  p = require("../../../../../mergeTraincommon/new/script/enum"),
  T = require("../../../../../mergeTraincommon/new/store/store"),
  m = require("../../../../../../util/config"),
  g = ((o = m) && o.__esModule, require("../../../common/js/workTime.js")),
  S = require("../../book1_5Store.js"),
  C = require("../../../../../mergeTraincommon/script/user.js"),
  y = require("../../../../../mergeTraincommon/script/tUtil"),
  k = {
    "12306split": "分开预订",
    "12306splitToCombine": "一键预订",
    "12306youxiang": "一键预订",
    fast: "极速预订",
    normal: "普通预订"
  };
Component({
  properties: (n = {
    BackLoginConfig: Number,
    transferType: String,
    saleFlag: Number,
    trafficInfos: {
      type: Array,
      value: [],
      observer: function(e) {
        var t = this,
          a = null,
          i = null;
        e.map((function(e) {
          e.seatList.filter((function(e) {
            return 3 === e.flag
          })).length && (a = e), e.seatList.filter((function(e) {
            return 2 === e.flag
          })).length && (i = e), t.setData({
            buyAheadSegmentInfo: a,
            buyAfterSegmentInfo: i
          })
        })), this.validateFromTime(), this.buildSplitPrebookCard()
      }
    },
    isWorkTime: Boolean,
    spanTime: Number,
    seating: {
      type: Object,
      value: {},
      observer: (r = i(e().mark((function t(i) {
        var n, o, r, s, c, h, d, u, p, T, m, g, S, C, y, k, x, P, v, b, w, I, X, D, H, A, N, B, E, L, _, W, z, j = this;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              o = (n = i || {}).firstSeat, r = n.secondSeat, s = n.thirdSeat, c = n.isSingleChannel, h = void 0 === c || c, n.yuyueCount, this.data.isSingleChannel = h, d = o && 4 == o.flag || r && 4 == r.flag, u = 0, p = [], d && (u = o && 4 == o.flag ? 1 : 2, (p = (p = 1 == u ? o.sameTrainPlanInfo : r.sameTrainPlanInfo) || []).length < 2 && (d = !1, u = 0)), T = this.data || {}, m = T.trafficInfos, g = void 0 === m ? [] : m, S = T.HkTrain12306Switch, C = T.fourthTrainAB, y = T.isTTAndAllSameTrain, k = "A" === C && y && i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P21"], x = o.sameTrain, P = [], v = [], ("TT" === this.data.transferType || "TTT" === this.data.transferType) && (P = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P12"] || i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P25"] || P || [], v = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P15"], k && (P = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P21"])), this.data.saleFlag > 0 && (P = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P9"]), g.some((function(e) {
                return e.hktrain
              })) && S && (b = P.filter((function(e) {
                return ["0y12306fkyd", "5y12306yjyd"].indexOf((e.extendInfo || {}).huiXingMutexCode) < 0
              })), P = b.length ? b : P), w = g && g.map((function(e, t) {
                return {
                  seating: 0 == t ? o : 1 == t ? r : s
                }
              })), this.handleTrafficType = {
                trafficType: (0, f.getTrafficType)(w, "TTT" === this.data.transferType ? "TTT" : "TT")
              }, I = [], X = {
                totalPrice: i && i.totalPrice,
                channelTT12306ShowShelfList: v,
                isSametrainAdd: d,
                isTTAndAllSameTrain: y,
                sameTrainChannelShelf: I
              }, P.some((function(e) {
                return "HX-WECHAT-CX-HX-CCXQ-P25" == e.shelfCode
              })) && (P = P.sort(this.sortByPriority)), (D = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P29"] && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P29"] || []).length && (D.forEach((function(e) {
                e.isGrab = !0
              })), P = [].concat(a(P), a(D))), H = P && P.map((function(e, t) {
                var a = j.handleShelfData(e, t, X);
                return j.setNewShelfData(a, i.totalPrice)
              })) || [], A = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W2"] && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W2"][0] || {}, N = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W3"] && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W3"][0] || {}, B = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W4"] && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W4"][0] || {}, E = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W14"] && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W14"][0] || {}, L = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P28"] && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-P28"][0] || {}, v = v && v.map((function(e, t) {
                return j.handleShelfData(e, t, X)
              })), (0 == I.length && H.length || v && v.length) && (d && !x && (v = I), I = H), H && H.length && P.filter((function(e) {
                return "youxiangExchange" == e.identificationCode
              })).length && this.trackNewShelfSeat("show", P, "HX-WECHAT-CX-HX-CCXQ-P25", "wx-wisdom-HXP15HG-show"), _ = i.shelfInfo && i.shelfInfo["HX-WECHAT-CX-HX-CCXQ-W22"] || [], (W = H.find((function(e) {
                return "0y12306fkyd" == e.identificationCode && "HX-WECHAT-CX-HX-CCXQ-P25" == e.shelfCode
              }))) && L && L.shelfCode && (z = L.configTextList) && (W.xgData = l({}, z, {
                showXGSell: !1
              }), this.trackNewShelfSeat("show", [L], "HX-WECHAT-CX-HX-CCXQ-P28", "wx-wisdom-HXP15HG-show")), this.isHKTT(), this.setData({
                isSingleChannel: h,
                channelShowShelf: H,
                channelTT12306ShowShelfList: v,
                xgShelf: L,
                splitPopShelf: A,
                combinePopShelf: N,
                specialPopShelf: B,
                isSametrainAdd: d,
                sameTrainPlanInfo: p,
                sameTrainType: u,
                isSameTrain: x,
                noVerify12306PopShelf: E,
                sameTrainChannelShelf: I,
                rtData: _
              }), this.validateFromTime(), this.getDiscountData(!0), this.buildSplitPrebookCard();
            case 39:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), function(e) {
        return r.apply(this, arguments)
      })
    },
    refId: String,
    outRefid: {
      type: String,
      value: ""
    },
    planCode: String,
    HkTrain12306Switch: Boolean,
    threeTrain12306: Boolean,
    showTicktGuidePop: Boolean,
    showGuidePopAfter: {
      type: Boolean,
      observer: function(e) {
        e && this.data.noVerify12306PopShelf && this.data.noVerify12306PopShelf.shelfCode ? (console.log("w14 " + JSON.stringify(this.data.noVerify12306PopShelf)), this.pushEventShowNotVerifyPop(), this.selectComponent("#cancelMaxKpTemp").init()) : this.goBook2()
      }
    },
    fourthTrainAB: {
      type: String,
      value: "Z"
    },
    hxGrabDeskAB: {
      type: Boolean,
      value: !1,
      observer: function() {
        this.buildSplitPrebookCard()
      }
    },
    isTTAndAllSameTrain: {
      type: Boolean,
      value: !1
    },
    originSeatData: {
      type: Object,
      value: {}
    },
    noBianjieEntranceAB: {
      type: Boolean,
      value: !1
    },
    noBianjieEntranceYejianAB: {
      type: Boolean,
      value: !1
    },
    workTimeMsg: {
      type: Object,
      value: {},
      observer: function(e) {
        this.validateFromTime()
      }
    },
    hxMixDiscountTags: {
      type: Array,
      observer: function() {
        this.getDiscountData()
      }
    },
    youhuiPriceComplianceAB: {
      type: Boolean,
      value: !1
    },
    hxB15TTGrab: {
      type: Boolean,
      value: !1
    },
    grabSegmentIndex: {
      type: Number,
      value: 0
    },
    youhuiPriceLayerAB: {
      type: Boolean,
      value: !1
    },
    youhuiPriceUIAB: {
      type: Boolean,
      value: !1
    },
    discountTagsLoaded: {
      type: Boolean,
      value: !1
    }
  }, t(n, "youhuiPriceLayerAB", {
    type: Boolean,
    value: !1
  }), t(n, "youhuiPriceUIAB", {
    type: Boolean,
    value: !1
  }), t(n, "discountTagsLoaded", {
    type: Boolean,
    value: !1
  }), t(n, "hxB15TTGrab", {
    type: Boolean,
    value: !1
  }), t(n, "isSingleChannel", {
    type: Boolean,
    value: !0
  }), t(n, "grabSegmentIndex", {
    type: Number,
    value: 0
  }), n),
  data: {
    currentShelf: {},
    isSingleChannel: !0,
    currentShelfIndex: 0,
    addValPopShelf: [],
    splitVisible: !1,
    mergeVisible: !1,
    specialVisible: !1,
    iconName: "T12306",
    sameTrainPlanInfo: [],
    sameTrainType: 0,
    bookTypeEm: {
      "0y12306fkyd": "12306split",
      "5y12306yjyd": "12306youxiang",
      "15dzkpbjsydzxxzy": "fast",
      "10yptydzxxzy": "normal",
      "12306ydyyq": "prebook",
      separatelycombined: "12306split",
      oneclickreservationfourtrips: "12306youxiang",
      youxiangExchange: "fast"
    },
    xgShelf: {},
    splitPopShelf: [],
    combinePopShelf: [],
    noVerify12306PopShelf: {},
    channelId: "",
    isSametrainAdd: !1,
    isSameTrain: !1,
    currentChannelData: {},
    buyAheadSegmentInfo: {},
    buyAfterSegmentInfo: {},
    trackParams: {},
    isHKTrain: !1,
    sameTrainChannelShelf: [],
    threeShelfPopShow: "_default",
    isLoginStatus: C.getTrainLogged() && C.getTrainUser(),
    rtData: [],
    seatChannelIconType: {
      T12306: "12306",
      Avoidlanding1: "fast",
      "E-ticket1": "normal",
      "discounts-12306": "12306_discount"
    },
    channelTT12306Shelf: null,
    splitPrebookExpand: !1,
    splitPrebookCard: null
  },
  methods: {
    buildSplitPrebookCard: function() {
      var e = this,
        t = this.data,
        a = t.hxGrabDeskAB,
        i = t.trafficInfos,
        n = void 0 === i ? [] : i,
        o = t.seating,
        r = void 0 === o ? {} : o;
      if (!(a && 2 === n.length && n.some((function(e) {
          return e.isYuYue
        })))) return this.data.splitPrebookCard && this.setData({
        splitPrebookCard: null
      }), void(this.__splitPrebookShowTracked = !1);
      var s = [r.firstSeat, r.secondSeat, r.thirdSeat],
        l = {
          price: r.totalPrice,
          legs: n.map((function(t, a) {
            var i = e.formatSaleTime(t.saleDateTime),
              n = s[a] || {},
              o = t.fromStation,
              r = t.toStation;
            if (!t.isYuYue) {
              var l = n.maxToStation;
              l && 3 == n.flag && (o = l), l && 2 == n.flag && (r = l)
            }
            return {
              index: a + 1,
              fromStation: o,
              toStation: r,
              saleTimeText: i,
              isYuYue: t.isYuYue,
              descText: t.isYuYue ? i + "起售，预约抢票，开售自动抢" : "12306 购票，需登录 12306 账号",
              btnText: t.isYuYue ? "预约" : "订"
            }
          }))
        };
      this.setData({
        splitPrebookCard: l
      }), this.__splitPrebookShowTracked || (this.__splitPrebookShowTracked = !0, this.trackSplitPrebook("appointmentGrabGuide-show", "引导分开预订直达假通道-曝光"))
    },
    trackSplitPrebook: function(e, t) {
      y.pushEvent(e, {}, t)
    },
    formatSaleTime: function(e) {
      if (!e) return "";
      var t = String(e).split(" "),
        a = s(t, 2),
        i = a[0],
        n = a[1],
        o = void 0 === n ? "" : n,
        r = i.split("-"),
        l = s(r, 3),
        c = l[1],
        f = l[2];
      return Number(c) + "月" + Number(f) + "日" + o.slice(0, 5)
    },
    toggleSplitPrebook: function() {
      var e = !this.data.splitPrebookExpand;
      this.setData({
        splitPrebookExpand: e
      }), e && this.trackSplitPrebook("appointmentGrabGuide-expand", "引导分开预订直达假通道-点击展开")
    },
    onClickSplitPrebookLeg: function(e) {
      var t = e.currentTarget.dataset.index,
        a = (this.data.splitPrebookCard && this.data.splitPrebookCard.legs || [])[t];
      a && (a.isYuYue || this.trackSplitPrebook("appointmentGrabGuide-book", "引导分开预订直达假通道-点击直达预订"), this.isLogin() ? this.dispatchSplitPrebookLeg(a) : (this.__splitPrebookWaitLogin = a, this.goSplitPrebookLogin()))
    },
    dispatchSplitPrebookLeg: function(e) {
      e.isYuYue ? this.goSplitPrebookGrab(e) : this.goSplitPrebookBook(e)
    },
    goSplitPrebookLogin: function() {
      var e = this.data,
        t = e.refId,
        a = e.planCode,
        i = e.transferType;
      wx.navigateTo({
        url: "/page/mergeTrain/12306/login/login?refId=" + (t || "") + "&planCode=" + (a || "") + "&transferType=" + (i || "") + "&trafficType=" + (i || "") + "&bookType=&tdName=&hxFrom=hx&from=hxBook15&multiFlag="
      })
    },
    goSplitPrebookBook: function(e) {
      var t = encodeURIComponent,
        a = this.data,
        i = a.refId,
        n = a.trafficInfos,
        o = void 0 === n ? [] : n,
        r = a.seating,
        s = void 0 === r ? {} : r,
        l = e.index - 1,
        c = o[l] || {},
        f = [s.firstSeat, s.secondSeat, s.thirdSeat][l] || {},
        h = Number(f.flag),
        d = 2 === h || 3 === h,
        u = (c.fromDateTime || "").slice(0, 16),
        p = (c.toDateTime || "").slice(0, 16),
        T = c.trainDate || u.split(" ")[0],
        m = c.fromTime || u.split(" ")[1] || "",
        g = c.toTime || p.split(" ")[1] || "",
        S = c.fromStation || "",
        C = c.toStation || "",
        k = c.fromStationCode || "",
        x = c.toStationCode || "",
        P = u,
        v = p;
      3 === h ? (S = f.maxToStation || S, k = f.maxToStationCode || k, f.departureStartTime && (P = T + " " + f.departureStartTime)) : 2 === h && (C = f.maxToStation || C, x = f.maxToStationCode || x, f.arrivalEndTime && (v = T + " " + f.arrivalEndTime));
      var b = v.split(" ")[1] || "",
        w = {
          trainId: c.trainId || "",
          seatClassCode: f.seatClassCode || "",
          fromCity: t(S),
          toCity: t(C),
          fromCityCode: k,
          toCityCode: x,
          trainNo: c.trainCode || c.trafficNo || "",
          seatType: t(f.seatName || ""),
          arrTime: b,
          dateTime: t(P),
          runtime: c.runTimeSpan || "",
          newPrice: f.price > 0 ? f.price : 0,
          downPrice: f.downPrice || "",
          upPrice: "",
          ticketsNum: null != f.seats ? f.seats : "",
          toTime: t(v),
          queryDate: T,
          refid: i || "",
          outRefid: "1693517480",
          trainLongNo: c.trainCode || "",
          newPriceStu: f.stuPrice || ""
        },
        I = getApp();
      I.globalData = I.globalData || {}, I.globalData.train = I.globalData.train || {}, I.globalData.train.duomaiOrderData = d ? {
        duomaiItem: this.buildSplitPrebookDuomaiItem(h, c, f, {
          fromStation: S,
          toStation: C,
          depDateTime: P,
          arrDateTime: v,
          oriFromTime: m,
          oriToTime: g
        })
      } : void 0, wx.navigateTo({
        url: "/page/mergeTrain/webapp/bookFirst/bookFirst" + y.toUrlArgs(w)
      })
    },
    buildSplitPrebookDuomaiItem: function(e, t, a, i) {
      var n = t.trainCode || t.trafficNo || "",
        o = a.diffSequence || "",
        r = 2 === e ? t.toStation || "" : t.fromStation || "",
        s = 2 === e ? i.oriToTime : i.oriFromTime;
      return {
        Type: 3,
        flag: e,
        diffSequence: o,
        itemId: "",
        originTrainSign: "",
        TrainNo: n,
        Title: n + "多买几站",
        TagList: ["原直达车次"],
        TimeContent: "多买" + o + "站",
        TimeContentInt: t.runTimeSpan || "",
        Price: (null != a.price ? a.price : "") + "",
        PayUponArrivalType: 3 === e ? 2 : 3,
        CrossDay: t.day || 0,
        From: i.fromStation,
        FromTime: i.depDateTime.split(" ")[1] || "",
        FromDateTime: i.depDateTime,
        To: i.toStation,
        ToTime: i.arrDateTime.split(" ")[1] || "",
        ToDateTime: i.arrDateTime,
        MiddleStation: r,
        MiddleStationTime: s,
        Content: "建议您多买" + o + "站，购买@" + i.fromStation + "-" + i.toStation + "@，在@" + r + "@" + (2 === e ? "下" : "上") + "车",
        payMoreMoney: a.payMoreMoney || ""
      }
    },
    goSplitPrebookGrab: function(e) {
      var t = this.data,
        a = t.refId,
        i = t.trafficInfos,
        n = void 0 === i ? [] : i,
        o = t.seating,
        r = void 0 === o ? {} : o,
        s = e.index - 1,
        l = n[s] || {},
        c = [r.firstSeat, r.secondSeat, r.thirdSeat][s] || {},
        f = l.trainId || "";
      f || console.warn("[splitPrebook] 抢票缺少 trainId，请确认行程上的 12306 车次ID字段", l);
      var h = "/page/mergeTrain/skyline/grab/book/book";
      h += y.toUrlArgs({
        trainId: f,
        seatClassCode: c.seatClassCode || "",
        student: 0,
        grabType: 3,
        refid: a || ""
      }), h += "&outRefid=1693517480", wx.navigateTo({
        url: h
      })
    },
    sortByPriority: function(e, t) {
      return ("number" == typeof e.priority ? e.priority : 0) - ("number" == typeof t.priority ? t.priority : 0)
    },
    handleShelfData: function(e, t, a) {
      var i = a || {},
        n = i.totalPrice,
        o = i.channelTT12306ShowShelfList,
        r = i.isSametrainAdd,
        s = i.isTTAndAllSameTrain,
        c = i.sameTrainChannelShelf,
        h = e || {},
        d = h.configTextList,
        u = h.salePrice,
        p = h.saleReduce,
        T = h.extendInfo,
        m = h.shelfCode,
        g = h.productName,
        S = T || {},
        C = S.huiXingMutexCode,
        k = S.attach12306,
        x = d || {},
        P = x.salePointSummary,
        v = x.productServiceDesTags;
      u = p > 0 ? u + 1 * p : u;
      var b, w = P && P.replace("{ticketPrice}", "%¥" + n + "%").replace("{salePrice}", "%¥" + u + "%"),
        I = w && w.split("%"),
        X = (T.configTextList || {}).salePointSummaryRich,
        D = o && o.length && k && this.isLogin();
      b = (u && u.length || 0) + (g && g.length || 0), k && (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306yuding-show", "12306通道-曝光", e, this.seatCommonParams({
        position: t + 1
      }));
      var H = "",
        A = [];
      X && X.length && X.map((function(e) {
        e.text && A.push(e.text.replace(e.highLight, '<span class="light-txt">' + e.highLight + "</span>"))
      })), A.length && (H = A.join(","));
      var N = v && v.replace(/\@(.*?)\@/g, (function(e, t) {
        return r ? 3 * t : 2 * t
      }));
      d.productServiceDesTagsArr = N && N.split("|"), "0y12306fkyd" == C ? (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306fenkai-show", "12306分开预订通道曝光", e, l({}, this.handleTrafficType)) : "5y12306yjyd" == C ? (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306hebing-show", "12306一键预订通道曝光", e, l({}, this.handleTrafficType)) : "15dzkpbjsydzxxzy" == C ? (0, f.setTrackPoint)("wx-zuoxixuanzenew-jisuyuding-show", "极速预订曝光", e, this.seatCommonParams(l({
        position: t + 1
      }, this.handleTrafficType))) : "10yptydzxxzy" == C ? (0, f.setTrackPoint)("wx-zuoxixuanzenew-putongyuding-show", "普通预订曝光", e, this.seatCommonParams(l({
        position: t + 1
      }, this.handleTrafficType))) : "12306ydyyq" == C && (0, f.setTrackPoint)("qq-12306yuding-show", "12306预订-曝光", e);
      var B = y.shortObj(e, "extendInfo.configTextList.productTag3"),
        E = l({
          productTag3: B,
          salePointSummaryArr: I,
          salePointSummaryRichArr: H,
          showTTList: D,
          configTextList: d,
          showReduceStyle: !1,
          huiXingMutexCode: C,
          textLength: b,
          isTTAndAllSameTrain: s,
          isSametrainAdd: r,
          shelfPostion: t + 1,
          unitPrice: d.unitPrice || ""
        }, e),
        L = this.data.threeTrain12306 ? ["0y12306fkyd", "5y12306yjyd"] : ["0y12306fkyd"];
      return L.push("15dzkpbjsydzxxzy"), L.indexOf(C) > -1 && "HX-WECHAT-CX-HX-CCXQ-P12" !== m && c.push(E), E
    },
    getDiscountData: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        a = this.data.channelShowShelf || [],
        i = this.data.hxMixDiscountTags;
      if (a.length && i)
        if (a.forEach((function(e) {
            if ("0y12306fkyd" !== (e.extendInfo || {}).identificationCode)
              for (var t = 0; t < i.length; t++) {
                if ((a = i[t]).channel && a.channel.indexOf("3") > -1) return void(e._hxMixDiscountTag = a)
              } else
                for (t = 0; t < i.length; t++) {
                  var a;
                  if ((a = i[t]).channel && a.channel.indexOf("2") > -1) return void(e._hxMixDiscountTag = a)
                }
          })), a.forEach((function(t) {
            var a = t._hxMixDiscountTag,
              i = t.realSaleReduce,
              n = a && a.maxDiscountAmount ? a.maxDiscountAmount : 0,
              o = (0, u.add)(i || 0, n || 0);
            t._allDiscoutPrice = o, t._hadReduceAndAmount = !!i && !!n, e.data.youhuiPriceUIAB && (t._justOneNewTag = !!e.data.youhuiPriceLayerAB || (!!i && !n || !i && !!n))
          })), this.setData({
            channelShowShelf: a
          }), this.data.saleFlag > 0) this.trackNewShelfSeat("show", a, "HX-WECHAT-CX-HX-CCXQ-P9", "wx-wisdom-product-show");
        else if (t) {
        var n = this.data.isSingleChannel ? "HX-WECHAT-CX-HX-CCXQ-P25" : "HX-WECHAT-CX-HX-CCXQ-P29",
          o = a.filter((function(e) {
            return e.shelfCode === n
          }));
        o && o.length && this.trackNewShelfSeat("show", o, n, "wx-wisdom-product-show")
      }
    },
    setNewShelfData: function(e, t) {
      var a = e || {},
        i = a.saleReduce,
        n = void 0 === i ? 0 : i,
        o = a.configTextList,
        r = a.isTTAndAllSameTrain,
        s = a.isSametrainAdd,
        c = a.extendInfo,
        f = o || {},
        h = f.recommendTag,
        d = void 0 === h ? "" : h,
        p = f.sellingPoints,
        T = void 0 === p ? [] : p,
        m = f.packageBenefits,
        g = void 0 === m ? [] : m,
        C = this.data.seating.thirdSeat,
        y = Number(n) || 0,
        k = Number(t),
        x = c && c.ancillarySubsidy,
        P = Number((x || {}).totalSubsidyAmount) || 0,
        v = k,
        b = 0;
      if ((y > 0 || P > 0) && t) {
        var w = 2;
        r ? w = 4 : (s || C) && (w = 3), b = (0, u.multiply)(y, w), P > 0 && (b += (0, u.multiply)(P, w)), 0 > (v = (0, u.subtract)(k, b)) && (v = 0)
      }
      var I = 0,
        X = (c && c.subSkuInfos || []).some((function(e) {
          return "9520" === e.cateCode
        }));
      if (X) {
        var D = c.rights && c.rights[0] && c.rights[0].rightsDeduction,
          H = c.discountAncillaryProducts || "";
        if (D && H) H.split(",").includes(e.skuCode) && e.salePrice && (I = (0, u.multiply)(e.salePrice, (0, u.subtract)(1, D)))
      }
      if (!X) {
        var A = (0, S.getB15Data)("monthCard");
        if (A && A.extendInfo) {
          var N = A.extendInfo.rights && A.extendInfo.rights[0] && A.extendInfo.rights[0].rightsDeduction,
            B = A.extendInfo.discountAncillaryProducts || "";
          if (N && B) B.split(",").includes(e.skuCode) && e.salePrice && (I = (0, u.multiply)(e.salePrice, (0, u.subtract)(1, N)))
        }
      }
      var E = e.salePrice,
        L = e.salePriceAndSaleReduce,
        _ = I > 0 && E ? Math.max(0, (0, u.subtract)(E, I)) : E,
        W = I > 0 && L ? Math.max(0, (0, u.subtract)(L, I)) : L,
        z = I > 0 ? T.map((function(e) {
          return l({}, e, {
            t: (e.t || "").replace("@savingAmount", I)
          })
        })) : T;
      return l({}, e, {
        recommendTag: d,
        realTotalPrice: v,
        realSaleReduce: b,
        sellingPoints: z,
        packageBenefits: g,
        _totalPrice: t,
        _monthCardDiscount: I,
        _displaySalePrice: _,
        _displaySalePriceAndSaleReduce: W
      })
    },
    isHKTT: function() {
      var e = (this.data.trafficInfos || []).some((function(e) {
          return e.hktrain
        })),
        t = "TT" === this.data.transferType;
      this.setData({
        isHKTrain: t && e
      })
    },
    isLogin: function() {
      return C.getTrainLogged() && C.getTrainUser()
    },
    cancel: function(e) {
      var t = e.currentTarget.dataset,
        a = t.type,
        i = t.channeltype,
        n = "12306split" === a,
        o = this.data,
        r = o.specialPopShelf,
        s = o.splitPopShelf,
        c = o.combinePopShelf,
        h = (o.channelShowShelf, {});
      n ? (h = "special" == i ? r : s, "special" == i ? (0, f.setTrackPoint)("wx-zuoxixuanzespecialtc-click", "特殊场景弹窗点击", h, l({
        refId: "560635722",
        orderType: 0
      }, this.handleTrafficType)) : (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306fenkaitc-click", "12306分开预订弹窗点击", h, l({
        login12306: this.isLogin() ? 1 : 0,
        orderType: 0
      }, this.handleTrafficType))) : (h = "special" == i ? r : c, "special" == i && (0, f.setTrackPoint)("wx-zuoxixuanzespecialtc-click", "特殊场景弹窗点击", h, l({
        refId: "560635722",
        orderType: 0
      }, this.handleTrafficType)), (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306hebingtc-click", "12306一键预订弹窗点击", h, l({
        orderType: 0
      }, this.handleTrafficType))), h && h.shelfCode && this.trackNewShelfSeat("cancel", [h], h.shelfCode), this.setData({
        splitVisible: !1,
        mergeVisible: !1,
        specialVisible: !1
      }), this.isLogin() ? this.goBook2() : this.toLogin()
    },
    confirm: function(e) {
      var t = e.currentTarget.dataset,
        a = t.type,
        i = t.channeltype,
        n = "12306split" === a,
        o = this.data,
        r = o.currentChannelData,
        s = o.specialPopShelf,
        c = o.splitPopShelf,
        h = o.combinePopShelf,
        d = (o.channelShowShelf, {});
      n ? (d = "special" == i ? s : c, "special" == i ? (0, f.setTrackPoint)("wx-zuoxixuanzespecialtc-click", "特殊场景弹窗点击", d, l({
        refId: "560635722",
        orderType: 1
      }, this.handleTrafficType)) : (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306fenkaitc-click", "12306分开预订弹窗点击", d, {
        login12306: this.isLogin() ? 1 : 0,
        orderType: 1
      })) : (d = "special" == i ? s : h, "special" == i && (0, f.setTrackPoint)("wx-zuoxixuanzespecialtc-click", "特殊场景弹窗点击", d, l({
        refId: "560635722",
        orderType: 1
      }, this.handleTrafficType)), (0, f.setTrackPoint)("wx-zuoxixuanzenew-12306hebingtc-click", "12306一键预订弹窗点击", d, {
        orderType: 1
      })), r.channelShelf = d, r.type = n ? "12306splitToCombine" : a, d && d.shelfCode && this.trackNewShelfSeat("click", [d], d.shelfCode), this.setData({
        splitVisible: !1,
        mergeVisible: !1,
        specialVisible: !1,
        currentChannelData: r
      }), !this.isLogin() && n && ((r.channelShelf || {}).extendInfo || {}).attach12306 ? this.toLogin() : this.goBook2()
    },
    noVerify12306Confirm: function() {
      var e = this.data,
        t = e.noVerify12306PopShelf,
        a = e.currentChannelData;
      a.channelShelf = t, a.type = "12306youxiang", a.productName = t.productName, this.setData({
        currentChannelData: a
      }), t && t.shelfCode && this.trackNewShelfSeat("click", [t], t.shelfCode), this.goBook2()
    },
    noVerify12306Cancel: function() {
      var e = this.data.noVerify12306PopShelf;
      e && e.shelfCode && this.trackNewShelfSeat("cancel", [e], e.shelfCode), y.removeStorage("train.selectPassengerListNew_TC"), y.removeStorage("train.selectPassengerListNew_WX_Friends"), this.goBook2()
    },
    popOrderBook: function() {
      var t = this;
      return i(e().mark((function a() {
        var i, n, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!(i = t.data.currentShelf) || !i.extendInfo) {
                e.next = 6;
                break
              }
              return n = y.shortObj(i, "extendInfo.huiXingMutexCode", ""), o = {
                currentTarget: {
                  dataset: {
                    type: t.data.bookTypeEm[n] || "",
                    seating: t.data.seating,
                    id: t.data.currentShelfIndex || 0,
                    product: i.productName,
                    attach12306: i.extendInfo.attach12306,
                    currentshelf: i,
                    si: !0
                  }
                }
              }, e.next = 6, t.bookType(o);
            case 6:
            case "end":
              return e.stop()
          }
        }), a, t)
      })))()
    },
    closePop: function() {
      var e = this.selectComponent("#newShelfPop");
      e && e.hide(), this.skuDescHx && this.skuDescHx.closePop()
    },
    addSellSku: function(e) {
      var t = e.currentTarget.dataset,
        a = t.channelshelf,
        i = t.pop,
        n = t.index,
        o = this.data.xgShelf;
      this.data.currentShelf = l({}, a, {
        addXgShelf: o
      }), i ? (this.checkXGDetail(o, n), this.trackNewShelfSeat("detail-click", [o], o.shelfCode, "", {
        btnTapFrom: "i"
      }), this.trackNewShelfSeat("show", [o], o.shelfCode, "", {
        btnTapFrom: "pop"
      })) : (this.popOrderBook(), this.trackNewShelfSeat("click", [o], o.shelfCode, "", {
        btnTapFrom: "add"
      }))
    },
    checkXGDetail: function(e, t) {
      var a = this;
      if ("9532" == e.categoryType) {
        var i = this.selectComponent("#xgShellPop"),
          n = [{
            txt: (e.extendInfo || {}).configTextList.rightButtonText,
            style: "font-size: 32rpx;height: 80rpx;line-height: 80rpx;border-radius: 40rpx;background: #06C584;",
            fn: function() {
              a.popOrderBook(), a.trackNewShelfSeat("click", [e], e.shelfCode, "", {
                btnTapFrom: "pop"
              })
            }
          }];
        i.setConfig({
          isCardLayout: !0,
          whiteCross: !1,
          barStyle: "background: #B2B2B2;",
          boxStyle: "background: #EFEFF4;overflow: visible;",
          altHold: !1,
          showTouchBar: !1,
          closeFn: function() {
            a.trackNewShelfSeat("cancel", [e], e.shelfCode, "", {
              btnTapFrom: "pop"
            })
          },
          buttons: n
        }, 1)
      } else this.showV3Explain({
        currentTarget: {
          dataset: {
            shelf: this.data.currentShelf,
            id: t
          }
        }
      })
    },
    handleXGShell: function() {
      var e = this.data.channelShowShelf,
        a = e.findIndex((function(e) {
          return "HX-WECHAT-CX-HX-CCXQ-P25" == e.shelfCode && "0y12306fkyd" == e.identificationCode
        }));
      e[a].xgData && (e[a].xgData.showXGSell || this.trackNewShelfSeat("show", [this.data.xgShelf], "HX-WECHAT-CX-HX-CCXQ-P28", "wx-wisdom-product-show"), this.setData(t({}, "channelShowShelf[" + a + "].xgData.showXGSell", !e[a].xgData.showXGSell))), this.trackNewShelfSeat("click", [this.data.xgShelf], "HX-WECHAT-CX-HX-CCXQ-P28", "wx-wisdom-product-click", {
        btnTapFrom: "channel"
      })
    },
    bookType: function(t) {
      var a = this;
      return i(e().mark((function i() {
        var n, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a.closePop(), n = t.currentTarget.dataset.currentshelf, o = void 0 === n ? {} : n, !a.data.hxB15TTGrab || !o.isGrab) {
                e.next = 5;
                break
              }
              return y.showAlertMsg({
                title: "温馨提示",
                msg: "当前方案第" + (a.data.grabSegmentIndex ? "二" : "一") + "程为抢票，如未抢票成功，已出票行程发生退改，需承担相应手续费",
                btnText: "知道了"
              }, (function() {
                a.bookTypeNext(t)
              })), e.abrupt("return");
            case 5:
              a.bookTypeNext(t);
            case 6:
            case "end":
              return e.stop()
          }
        }), i, a)
      })))()
    },
    bookTypeNext: function(t) {
      var a = this;
      return i(e().mark((function i() {
        var n, o, r, s, l, c, f, h, d, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              y.removeStorage("hx_cache_kyfw_shelf"), n = t.currentTarget.dataset, o = n.currentshelf, r = void 0 === o ? {} : o, s = n.si, l = void 0 !== s && s, c = n.cs, f = void 0 !== c && c, h = n.touch, d = void 0 === h ? "" : h, t.currentTarget.dataset.isttandallsametrain = a.data.isTTAndAllSameTrain && "A" === a.data.fourthTrainAB, a.handleNewBookType(t.currentTarget.dataset), "xg" == d ? a.trackNewShelfSeat("click", [a.data.xgShelf], "HX-WECHAT-CX-HX-CCXQ-P28", "", {
                btnTapFrom: "no"
              }) : (u = "wx-wisdom-product-click", l ? u = "wx-wisdom-detailbook-click" : f && (u = "wx-wisdom-HXP15HG-book-click"), a.trackNewShelfSeat("click", [r], r.shelfCode, u), r.isGrab && y.pushEvent("wx-zuoxixuanzenew-HG-click", {
                skucode: r.skuCode
              }, "click"));
            case 5:
            case "end":
              return e.stop()
          }
        }), i, a)
      })))()
    },
    optBtnTap: function(e) {
      var t = this,
        a = e.detail,
        i = a.is12306,
        n = a.shelfInfo,
        o = void 0 === n ? {} : n,
        r = this.data.rtData,
        s = void 0 === r ? [] : r,
        c = this.selectComponent("#routeTransferPop");
      return c && c.hide(), this.trackNewShelfSeat("click", [o], (s[0] || {}).shelfCode), i ? this.toLogin() : void this.setData({
        currentChannelData: l({}, this.data.currentChannelData, {
          channelShelf: o,
          product: o.productName,
          type: o.extendInfo.huiXingMutexCode || ""
        })
      }, (function() {
        t.goBook2()
      }))
    },
    optBtnCancelClick: function(e) {
      var t = this.data.rtData,
        a = void 0 === t ? [] : t;
      this.trackNewShelfSeat("cancel", a, (a[0] || {}).shelfCode)
    },
    goBook2: function(e) {
      var t = this.data,
        a = t.currentChannelData,
        i = t.seating,
        n = void 0 === i ? {} : i,
        o = (t.trafficInfos, this.data.channelShowShelf || []),
        r = a.type,
        s = a.channelShelf,
        c = void 0 === s ? {} : s,
        f = "有票+有票";
      "prebook" == r && (f = "预约+预约");
      var h = 0;
      if (o.map((function(e, t) {
          return "12306split" == r ? void(h = 0) : "12306youxiang" == r ? void(h = 1) : void(e.productName == c.productName && (h = t))
        })), o[h]) {
        var d = n.firstSeat,
          u = void 0 === d ? {} : d,
          p = n.secondSeat,
          T = void 0 === p ? {} : p,
          m = n.thirdSeat,
          g = void 0 === m ? {} : m,
          S = c.skuCode,
          C = c.spuCode,
          k = c.categoryType,
          x = c.shelfCode,
          P = c.salePrice,
          v = c.productName,
          b = (c.extendInfo, [u.price, T.price, g.price]);
        u.sameTrainPlanInfo && u.sameTrainPlanInfo.length > 1 ? b = [u.sameTrainPlanInfo[0].price, u.sameTrainPlanInfo[1].price, T.price] : T.sameTrainPlanInfo && T.sameTrainPlanInfo.length > 1 && (b = [u.price, T.sameTrainPlanInfo[0].price, T.sameTrainPlanInfo[1].price]);
        var w = Number(P) * Number(b.length),
          I = this.commonTrack;
        y.pushEvent("wx-zuoxixuanzenew-zuizhongtd-click", l({}, this.getTrackParams(), {
          tdTotalPrice: w,
          tdPrice: P,
          ticketPriceList: b,
          index: h + 1,
          tdName: v,
          mode: f,
          skucode: S,
          spucode: C,
          categoryType: k,
          shelfcode: x,
          ticketPrice: n.totalPrice
        }, I))
      }
      a._originSeatData = this.data.originSeatData || {}, this.triggerEvent("next", a, {
        bubbles: !0,
        composed: !0
      })
    },
    toLogin: function() {
      var e = this.data.currentChannelData;
      this.triggerEvent("toLogin", e, {
        bubbles: !0,
        composed: !0
      })
    },
    getTrackParams: function() {
      var e = this.data || {},
        t = e.refId,
        a = e.planCode,
        i = e.seating,
        n = e.trafficInfos,
        o = i || {},
        r = o.firstSeat,
        s = o.secondSeat,
        l = o.thirdSeat,
        c = o.dtotalPrice,
        h = o.totalPrice,
        d = (n || []).map((function(e, t) {
          return 0 == t ? e.seating = r : 1 == t ? e.seating = s : 2 == t && (e.seating = l), e
        }));
      return {
        trafficType: (0, f.getTrafficType)(d, "TTT" === this.data.transferType ? "TTT" : "TT"),
        seats: "TTT" === this.data.transferType ? [r.seatName, s.seatName, l.seatName] : [r.seatName, s.seatName],
        price: c || h,
        planCode: a,
        refId: t,
        sameTraffic: this.data.isSameTrain
      }
    },
    trackTTSeat: function(e, t, a, i, n) {
      var o = i.shelfInfo[t],
        r = [],
        s = l({}, a, {
          tdName: "12306预订",
          refId: "1018957433",
          modelType: 1,
          tdlist: r
        });
      e && e.indexOf("click") && (s.ztdName = k[n] || n), o && Object.values(o).forEach((function(e, t) {
        r.push({
          index: t,
          tdName: e.skuCode,
          ztdName: e.productName,
          tdprice: e.salePrice
        })
      })), (0, f.setTrackPoint)(e, "座席模块-子通道", {}, s)
    },
    newbookType: function(e) {
      this.bookType(e.detail)
    },
    seatCommonParams: function(e) {
      try {
        var t = this.data,
          a = t.transferType,
          i = t.trafficInfos,
          n = void 0 === i ? [] : i,
          o = t.seating,
          r = n[0] || {},
          s = n[1] || {},
          f = n[2] || {},
          h = r.fromDateTime.replace(/-/g, "/"),
          d = s.toDateTime.replace(/-/g, "/"),
          u = f.toDateTime ? f.toDateTime.replace(/-/g, "/") : "",
          p = o.firstSeat || {},
          T = o.secondSeat || {},
          m = o.thirdSeat || {};
        return l({
          trafficType: a,
          dptloc: r.fromCity,
          arrloc: "TTT" == a ? f.toCity : s.toCity,
          startime: r.fromDateTime,
          endtime: "TTT" == a ? f.toDateTime : s.toDateTime,
          trainno: n.map((function(e, t) {
            return "train" + (t + 1) + "-" + e.trafficNo
          })),
          usedtimeps: "TTT" == a ? (0, c.timeDiff)(h, u) : (0, c.timeDiff)(h, d),
          isLogin: !!this.isLogin(),
          seatinfo: "TTT" == a ? ["train1-" + p.seatName + "-" + p.price + "-" + p.seats, "train2-" + T.seatName + "-" + T.price + "-" + T.seats, "train3-" + m.seatName + "-" + m.price + "-" + m.seats] : ["train1-" + p.seatName + "-" + p.price + "-" + p.seats, "train2-" + T.seatName + "-" + T.price + "-" + T.seats],
          uuid: (0, c.uuid)(),
          unionId: y.getStorage("tongcheng.unionid") || ""
        }, e)
      } catch (e) {
        return {}
      }
    },
    showRTPop: function() {
      var e = this.data.rtData,
        t = void 0 === e ? [] : e,
        a = this.selectComponent("#routeTransferPop");
      return !!a && (t.every((function(e) {
        return "10yptydzxxzy" != (e.extendInfo || {}).huiXingMutexCode
      })) ? (this.toLogin(), !0) : (this.isRtShowed = !0, a.show(), this.trackNewShelfSeat("show", t, (t[0] || {}).shelfCode), !0))
    },
    shouldSkipLogin: function(e, t) {
      return 3 === e || !(2 !== e || !t || !t.identificationCode || ["0y12306fkyd", "separatelycombined", "12306ydyyq"].includes(t.identificationCode))
    },
    isNeedVerify: function(e) {
      var t = this.data.transferType;
      if ("TT" !== t && "TTT" !== t) return !1;
      var a = this.shouldSkipLogin(this.data.BackLoginConfig, e),
        i = y.getStorage("hx_detail_12306channel_verify_data"),
        n = C.getTrainLogged();
      return (this.data.noBianjieEntranceAB || !a) && i && !n
    },
    handleNewBookType: function(e) {
      var t = this,
        a = e || {},
        i = a.type,
        n = a.seating,
        o = a.product,
        r = a.tag,
        s = a.attach12306,
        h = a.currentshelf,
        d = void 0 === h ? {} : h,
        u = a.isttandallsametrain,
        p = this.data,
        m = p.rtData,
        g = void 0 === m ? [] : m,
        S = p.trafficInfos,
        C = d || {},
        y = C.shelfCode,
        k = C.extendInfo,
        x = C.categoryType,
        P = C.spuCode,
        v = C.skuCode,
        b = C.productName;
      this.commonTrack = {
        skuDetail: [{
          channelCode: k && k.huiXingMutexCode,
          b15_shelf_code: y,
          categoryType: x,
          spuCode: P,
          b15_sku_code: v,
          skuName: b,
          segmentType: (0, f.getSegmentType)(S, n)
        }],
        loginDetail: (0, c.getLoginDetailTrack)()
      }, T.trainStore.setStore("commonTrack", l({}, this.commonTrack));
      ! function a() {
        if (t.setData({
            currentChannelData: {
              channelShelf: d,
              type: i,
              seating: n,
              productName: o,
              tag: r || "",
              isttandallsametrain: u
            }
          }), !t.handleNewPreFn(a, e)) {
          if (s) {
            if (t.isNeedVerify(d) && !getApp().globalData._hxGoToVerify) return t.goBook2();
            if (!t.isLogin()) {
              if (g.length && !t.isRtShowed && !u && "12306split" == i && t.showRTPop()) return;
              return t.toLogin()
            }
          }
          t.goBook2()
        }
      }()
    },
    validateFromTime: function() {
      var e = this.data.isWorkTime,
        t = this.data.transferType;
      if (("TT" === t || "TTT" === t) && this.data.noBianjieEntranceYejianAB && !e) {
        var a = this.data.trafficInfos || [];
        if (a.length) {
          var i = a[0].fromDateTime;
          if (i) {
            var n = (this.data.workTimeMsg || {}).beginSellTime || "";
            if (n) {
              var o = this.data.channelShowShelf || [];
              if (o.length) {
                var r = (0, g.diffWorkTime)(i, n, 30);
                o.forEach((function(e) {
                  e._disable = y.shortObj(e, "extendInfo.attach12306") && !r
                })), this.setData({
                  channelShowShelf: o
                })
              }
            }
          }
        }
      }
    },
    handleNewPreFn: function(e, t) {
      var a = this.data,
        i = a.specialPopShelf,
        n = a.spanTime,
        o = a.saleFlag,
        r = a.isWorkTime,
        s = a.isSametrainAdd,
        l = a.showTicktGuidePop,
        f = a.noVerify12306PopShelf,
        h = t || {},
        d = h.product,
        u = h.isttandallsametrain,
        p = h.attach12306,
        T = h.currentshelf;
      if (this.data.noBianjieEntranceYejianAB) {
        if (p && 0 == o && !r && T && T._disable) return this.triggerEvent("nightAlert", {}, {
          bubbles: !0,
          composed: !0
        }), !0
      } else if (p && 0 == o && !r) return (0, c.toast)("夜间12306系统维护，暂无法购票");
      if (p && 0 == o && l && !s && this.isLogin() && !u && f && f.shelfCode) return this.pushEventShowNotVerifyPop(), this.selectComponent("#cancelMaxKpTemp").init(), !0;
      var m = this.data.isSameTrain;
      return p && 30 > n && n > 0 && (!u && !m) && i && i.shelfCode ? (this.trackNewShelfSeat("show", [i], i.shelfCode), this._specialPopFrom = d, this.setData({
        specialVisible: !0
      }), !0) : void 0
    },
    trackNewShelfSeat: function(e, t, a) {
      var i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        n = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      try {
        var o = this.data,
          r = o.trafficInfos,
          s = o.seating,
          c = o.transferType,
          h = t,
          u = "",
          p = "",
          T = h.map((function(e, t) {
            return u = e.requestId, p = e.traceId, {
              position: e.shelfPostion || t + 1,
              skuCode: e.skuCode,
              spuCode: e.spuCode,
              salePrice: e.salePrice,
              categoryType: e.categoryType,
              youhuiTag: e._hxMixDiscountTag && e._hxMixDiscountTag.maxDiscountAmount ? "可优惠" + e._hxMixDiscountTag.maxDiscountAmount + "元" : null
            }
          }));
        if (r && r.length) {
          var m = s.firstSeat || {},
            g = s.secondSeat || {},
            S = r[0] && (0, d.handleNewShelfTripEventData)(r[0], m),
            C = r[1] && (0, d.handleNewShelfTripEventData)(r[1], g),
            k = (0, f.getSegmentType)(r, s),
            x = l({
              tripSegments: [S, C],
              itemList: T,
              requestId: u,
              traceId: p,
              tdID: t && t.map((function(e) {
                return e.productName
              })) || [],
              segmentType: k
            }, n);
          if ("TTT" == c) {
            var P = s.thirdSeat || {},
              v = r[2] && (0, d.handleNewShelfTripEventData)(r[2], P);
            x.tripSegments = [S, C, v]
          }
          var b = s.firstSeat,
            w = s.secondSeat,
            I = s.thirdSeat;
          if (((b.sameTrainPlanInfo && b.sameTrainPlanInfo.length || w.sameTrainPlanInfo && w.sameTrainPlanInfo.length) && "TT" == c || I) && "HX-WECHAT-CX-HX-CCXQ-P25" == a && ["show", "click"].includes(e)) {
            var X = b.sameTrainPlanInfo && b.sameTrainPlanInfo.length ? b.sameTrainPlanInfo.map((function(e) {
                return e.price
              })) : [b.price],
              D = w.sameTrainPlanInfo && w.sameTrainPlanInfo.length ? w.sameTrainPlanInfo.map((function(e) {
                return e.price
              })) : [w.price],
              H = I && I.price ? [I.price] : [],
              A = [].concat(X, D, H);
            x.allTicketInfo = A.map((function(e) {
              return {
                ticketPrice: e + ""
              }
            }))
          }
          if (h && h.length) {
            var N = [];
            h.forEach((function(e) {
              N.push({
                channelCode: e.extendInfo && e.extendInfo.huiXingMutexCode,
                b15_shelf_code: e.shelfCode,
                categoryType: e.categoryType,
                spuCode: e.spuCode,
                b15_sku_code: e.skuCode,
                skuName: e.productName,
                segmentType: k
              })
            })), x.skuDetail = N
          }
          if ("HX-WECHAT-CX-HX-CCXQ-P28" == a) {
            var B = y.shortObj(this.data.xgShelf, "extendInfo.configTextList", {}),
              E = B.priceBottomButton,
              L = B.selectBottomButton;
            x.button = E + "," + L
          }
          getApp().globalData._hxBk1MaxDiscountAmount && (x.B1youhuiTag = "可优惠" + getApp().globalData._hxBk1MaxDiscountAmount + "元");
          var _ = "wx-wisdom-" + ("detail-click" === e ? "" : "product-") + e;
          y.pushEvent(i || _, x, a, "wisdomDetailPage")
        }
      } catch (e) {}
    },
    pushAddValChannelEvent: function(e) {
      var t = e.detail,
        a = (void 0 === t ? {} : t).value || {};
      this.trackNewShelfSeat("detail-click", [a], a.shelfCode)
    },
    pushEventShowNotVerifyPop: function() {
      var e = this.data.noVerify12306PopShelf;
      e && e.shelfCode && this.trackNewShelfSeat && this.trackNewShelfSeat("show", [e], e.shelfCode)
    },
    showV3Explain: function(e) {
      var t = e.currentTarget.dataset,
        a = t.shelf,
        i = t.id,
        n = void 0 === i ? 0 : i,
        o = t.custom,
        r = t.action,
        s = a.addXgShelf || a,
        l = wx.tcUtil.get(s, "extendInfo.configTextList") || {},
        c = l.packageBenefits,
        f = void 0 === c ? [] : c,
        h = l.headSalePoint,
        d = l.productPicture,
        u = l.productDetail,
        T = s.extendInfo || {};
      o || !f.length && !u || (this.data.currentShelf = a, this.setData({
        currentShelf: a,
        currentShelfIndex: n
      }), Object.assign(T, {
        productName: s.productName,
        salePrice: s.salePrice,
        marketPrice: s.marketPrice,
        productDetail: u
      }), f.length ? T.configTextList.equityInfoList = f.map((function(e, t) {
        var a = e.code || "",
          i = e.saleDetail;
        return a && a.includes(p.shelfEnum.insurance) && "@compensateClause" == e.saleDetail && (i = p.shelfEnum.insurance), {
          equityDetail: i,
          equityName: e.name,
          equityOrder: t + 1,
          equityPhoto: e.picture,
          equityPhoto2: e.picture,
          equitySalePoint: e.saleInfo,
          equitySummray: e.summary
        }
      })) : Object.assign(T.configTextList, {
        salePoint: h,
        productPhoto: d
      }), this.skuDescHx = this.selectComponent("#skuDescHxSP"), this.skuDescHx && (this.skuDescHx.init({
        productName: s.productName,
        extendInfo: T,
        categoryType: s.categoryType,
        isV3: !0
      }), this.skuDescHx.show()), r && this.trackNewShelfSeat("click", this.data.channelShowShelf, "HX-WECHAT-CX-HX-CCXQ-P25", r))
    },
    changeShelf: function(t) {
      var a = this;
      return i(e().mark((function n() {
        var o, r, s, c, f;
        return e().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              return o = a.data.seating, r = t.currentTarget.dataset.item, s = {
                businessScope: 70,
                reqSource: 2,
                shelfType: "1",
                saleState: "0",
                shelfCodes: [r.shelfCode],
                tripSegments: a.getRouteInfo(o),
                isSKU: !0
              }, c = C.getTrainLogged() && C.getTrainUser() ? "1" : 0, s.paramExt = {
                login12306: c,
                skuPrices: [(r.salePrice || "").toString()],
                mutex: r.mutexCode,
                topSkuCodes: [r.skuCode]
              }, f = [], n.next = 8, (0, h.getShelfInfo)(s).then(function() {
                var t = i(e().mark((function t(i) {
                  var n, o, r;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        200 === i.code && i.data && i.data.shelfDetails && i.data.shelfDetails.length > 0 ? (n = i.data.shelfDetails || [], o = i.data.uuid || "", r = i.data.traceId || T.trainStore.getStore("tTraceId") || "", n.forEach((function(e) {
                          e && e.productCategories && e.productCategories.map((function(t) {
                            t.products.map((function(t) {
                              var i = (t || {}).extendInfo || {},
                                n = i.configTextList,
                                s = i.saleReduce,
                                c = i.identificationCode,
                                h = i.salePriceAndSaleReduce;
                              n.sp = a.splitArray(n.sellingPoints || []);
                              var d = l({
                                shelfCode: e.shelfCode,
                                configTextList: n,
                                saleReduce: s,
                                identificationCode: c,
                                salePriceAndSaleReduce: h
                              }, t, {
                                requestId: o,
                                traceId: r
                              });
                              f.push(d)
                            }))
                          }))
                        })), a.setData({
                          addValPopShelf: f
                        }, (function() {
                          a.selectComponent("#newShelfPop").setConfig({
                            zIndex: 98
                          }).show()
                        }))) : a.setData({
                          addValPopShelf: []
                        });
                      case 1:
                      case "end":
                        return e.stop()
                    }
                  }), t, a)
                })));
                return function(e) {
                  return t.apply(this, arguments)
                }
              }());
            case 8:
              a.trackNewShelfSeat("click", a.data.channelShowShelf, "HX-WECHAT-CX-HX-CCXQ-P25", "wx-wisdom-HXP15HG-click");
            case 9:
            case "end":
              return n.stop()
          }
        }), n, a)
      })))()
    },
    splitArray: function(e) {
      var t = e.length,
        a = Math.ceil(t / 2);
      return [e.slice(0, a), e.slice(a)]
    },
    getRouteInfo: function(e) {
      var t = this.data,
        i = t.trafficInfos,
        n = t.threeTrain12306,
        o = t.transferType,
        r = t.isTTAndAllSameTrain,
        s = (i || []).map((function(t, a) {
          return {
            segmentIndex: a + 1,
            segmentType: 1,
            tripIndex: a + 1,
            tripType: "T" == t.routeType ? 4 : 1,
            depStationCode: t.fromStationCode,
            depStationName: t.fromStation,
            depTime: t.fromDateTime,
            arrStationCode: t.toStationCode,
            arrStationName: t.toStation,
            arrTime: t.toDateTime,
            carryNo: t.trafficNo,
            runtime: t.runTimeSpan,
            segmentExt: {
              trainNo: t.trafficNo || "",
              trainType: t.trainClass || ""
            },
            cabins: [{
              cabinClass: 0 === a ? e.firstSeat.seatClassCode : 2 === a ? e.thirdSeat.seatClassCode : e.secondSeat.seatClassCode,
              cabinPrices: [{
                cabinCode: 0 === a ? e.firstSeat.seatCode : 2 === a ? e.thirdSeat.seatCode : e.secondSeat.seatCode,
                seats: 0 === a ? e.firstSeat.seats : 2 === a ? e.thirdSeat.seats : e.secondSeat.seats,
                price: 0 === a ? e.firstSeat.price : 2 === a ? e.thirdSeat.price : e.secondSeat.price
              }]
            }]
          }
        }));
      if (("TT" == o || "TTT" == o) && (n || r)) {
        var l = [],
          c = 0;
        if (4 == e.firstSeat.flag && e.firstSeat.sameTrainPlanInfo && 2 == e.firstSeat.sameTrainPlanInfo.length && 4 == e.secondSeat.flag && e.secondSeat.sameTrainPlanInfo && 2 == e.secondSeat.sameTrainPlanInfo.length ? c = 3 : 4 == e.firstSeat.flag && e.firstSeat.sameTrainPlanInfo && 2 == e.firstSeat.sameTrainPlanInfo.length ? c = 1 : 4 == e.secondSeat.flag && e.secondSeat.sameTrainPlanInfo && 2 == e.secondSeat.sameTrainPlanInfo.length && (c = 2), c > 0) {
          var f = 1 == c ? e.firstSeat.sameTrainPlanInfo : e.secondSeat.sameTrainPlanInfo;
          3 === c && (f = [].concat(a(e.firstSeat.sameTrainPlanInfo), a(e.secondSeat.sameTrainPlanInfo)));
          var h = f.map((function(e, t) {
            return {
              segmentIndex: 1 == c || 3 === c ? t + 1 : t + 1 + 1,
              segmentType: 1,
              tripIndex: 1 == c || 3 === c ? t + 1 : t + 1 + 1,
              tripType: 4,
              depStationCode: e.fromStationCode,
              depStationName: e.fromStation,
              depTime: e.fromDate + " " + e.fromTime + ":00",
              arrStationCode: e.toStationCode,
              arrStationName: e.toStation,
              arrTime: e.toDate + " " + e.toTime + ":00",
              carryNo: 3 === c ? 0 === t || 1 === t ? i[0].trafficNo : i[1].trafficNo : 1 == c ? i[0].trafficNo : i[1].trafficNo,
              runtime: e.runTime,
              segmentExt: {
                trainNo: 1 == c ? i[0].trafficNo : i[1].trafficNo || "",
                trainType: 1 == c ? i[0].trainClass : i[1].trainClass || ""
              },
              cabins: [{
                cabinClass: e.seatClassCode,
                cabinPrices: [{
                  cabinCode: e.seatCode,
                  seats: e.seats,
                  price: e.price
                }]
              }]
            }
          }));
          3 === c ? l = h : 1 == c ? ((l = h).push(s[1]), l[2].segmentIndex = 3, l[2].tripIndex = 3) : l = [s[0], h[0], h[1]], s = l
        }
      }
      return s
    },
    showDiscountGuide: function(e) {
      var t = this,
        a = y.shortObj(e, "currentTarget.dataset.currentshelf._totalPrice"),
        i = y.shortObj(e, "currentTarget.dataset.currentshelf.realSaleReduce"),
        n = y.shortObj(e, "currentTarget.dataset.discount");
      n && (n.originTicketPrice = a, n.ticketPrice = a, n.discountedPrice = i, this.triggerEvent("showDiscountGuide", {
        callBack: function() {
          return t.handleNewBookType(e.currentTarget.dataset)
        },
        discountData: n
      }, {
        bubbles: !0,
        composed: !0
      }))
    }
  },
  pageLifetimes: {
    show: function() {
      if (this.__splitPrebookWaitLogin) {
        var e = this.__splitPrebookWaitLogin;
        this.__splitPrebookWaitLogin = null, this.isLogin() && this.dispatchSplitPrebookLeg(e)
      }
    }
  }
});