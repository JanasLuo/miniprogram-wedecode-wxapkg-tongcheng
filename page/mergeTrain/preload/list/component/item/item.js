require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function a(r, n) {
        try {
          var s = e[r](n),
            o = s.value
        } catch (t) {
          return void i(t)
        }
        return s.done ? void t(o) : Promise.resolve(o).then((function(t) {
          a("next", t)
        }), (function(t) {
          a("throw", t)
        }))
      }("next")
    }))
  }
}

function a(t, e, i) {
  return e in t ? Object.defineProperty(t, e, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = i, t
}
var r, n, s = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (t[a] = i[a])
    }
    return t
  },
  o = require("../../../../../mergeTraincommon/new/script/masterFlow.js"),
  c = require("../../../../../mergeTraincommon/new/store/store"),
  u = e(require("../../../../../mergeTraincommon/new/script/utils")),
  l = require("../../../../../mergeTraincommon/new/script/enum"),
  h = e(require("../../../../../mergeTraincommon/new/script/reqService.js")),
  d = require("../../../../../mergeTraincommon/new/script/api.js"),
  m = require("../../../common/privacyAuth.js"),
  p = e(require("../../behaviors/hackSplitList.js")),
  f = require("../../collect"),
  g = getApp(),
  T = "../../../../../../util/",
  y = (require(T + "regenerator-runtime.js"), require(T + "util.js")),
  k = require(T + "md5.js"),
  D = require("../../../../../mergeTraincommon/script/tUtil.js"),
  C = require(T + "common.js"),
  v = require("../../searchPageApi"),
  S = (a(r = {}, f.CollectScene.SaleReminder, 2), a(r, f.CollectScene.TicketAvailable, 1), a(r, f.CollectScene.TicketMonitor, 0), r);
Component(function(t) {
  for (var e in t.properties) t.properties[e].observer && function() {
    var i = t.properties[e].observer;
    t.properties[e].observer = "train" == e ? function() {
      for (var t = arguments.length, e = Array(t), a = 0; t > a; a++) e[a] = arguments[a];
      i.apply(this, e), e && e[0] && e[0].fmcity && this._awaitFnList && this._awaitFnList.length && (this._awaitFnList.map((function(t) {
        return t && t()
      })), this._awaitFnList = [])
    } : function() {
      for (var t = this, e = arguments.length, a = Array(e), r = 0; e > r; r++) a[r] = arguments[r];
      this._train && this.data.train && this._train.tIndex === this.data.train.tIndex ? i.apply(this, a) : (this._awaitFnList || (this._awaitFnList = []), this._awaitFnList.push((function() {
        i.apply(t, a)
      })))
    }
  }();
  return t
}({
  behaviors: [p.default],
  properties: {
    listType: {
      type: String,
      value: ""
    },
    hotToplistLen: {
      type: Number,
      value: 0
    },
    listUIAB: {
      type: Boolean,
      value: !1
    },
    isWorkTime: {
      type: Boolean,
      value: !1
    },
    serverTime: {
      type: String,
      value: y.format(new Date, "yyyy-MM-dd hh:mm:ss")
    },
    listName: String,
    train: {
      type: Object,
      value: {},
      observer: function(t, e) {
        t && t.fmcity && (this._train = this._getTrain(), this._initData(this._train))
      }
    },
    listInfo: {
      type: Object,
      value: {
        fromDate: ""
      }
    },
    index: {
      type: Number,
      value: 0
    },
    queryDate: {
      type: Number,
      value: (new Date).getTime()
    },
    urlOptions: {
      type: Object,
      value: {}
    },
    nearCityUrlOptions: {
      type: Object,
      value: null
    },
    needToDetail: {
      type: Boolean,
      value: !1
    },
    studentTicketType: {
      type: Number,
      value: 0
    },
    isStuFromIndex: {
      type: Boolean,
      value: !1
    },
    nearTime: {
      type: [String, Number],
      value: ""
    },
    lastSelectedTrain: {
      type: String,
      value: ""
    },
    hasGetHxPlan: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        if (t) {
          var i = (this.data.trainFilter || {}).ticketFilter || [],
            r = v.getHxPlanData(this.data.listInfo.pageId, this._train.trainno + "|" + this._train.fmcity + "|" + this._train.tocity);
          if (r) {
            var n = r.upData || null,
              o = r.downData || null,
              c = r.tags || [],
              u = {},
              l = {},
              h = 0,
              d = null;
            c.length && c.map((function(t) {
              if (t.tagCode && t.tagDisplay) {
                var e = (t.extInfo || {}).seats || 0;
                e = e >= 20 ? "有票" : 0 >= e ? "" : e, u[t.tagCode] = "(" + t.tagDisplay + ") " + e, l[t.tagCode] = t.tagDisplay, h++
              }
              if (t.extInfo && t.extInfo.highlights && t.extInfo.desc && t.tagCode) {
                var r = i.some((function(e) {
                  return e.cn === t.tagCode
                }));
                d = r ? a({}, t.tagCode, s({}, t.extInfo)) : null
              }
            })), this._hxTag = l, this.setData({
              hxTagLen: h,
              hxTag: u,
              hxUpData: n,
              hxDownData: o,
              hxTagBtmTip: d,
              hxItemMixCount: (n || []).length + (o || []).length
            }), this.setHxPoint("hx-zhidalist-zuoxi-duomai-show")
          }
        }
      }
    },
    isNewUI: {
      type: Boolean,
      value: !1
    },
    isCareMode: {
      type: Boolean,
      value: !1
    },
    nightObj: {
      type: Object,
      value: {}
    },
    hasGetPreRate: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        var e = "";
        t && (e = (v.getTmpData("preRate_" + this.data.listInfo.pageId) || {})[this._train.uniqueId] || "");
        e != this.data.preGrabRate && this.setData({
          preGrabRate: e
        })
      }
    },
    trainXminiPrice: {
      type: Number,
      value: 0
    },
    trainXbackMoney: {
      type: Number,
      value: 0
    },
    trainXtype: String,
    hasGetMarketingData: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        if (t) try {
          var e = v.getMarketingData(this.data.listInfo.pageId, this._train.uniqueId),
            i = v.getTmpData(v.getTmpKey("cashBack", this.data.listInfo.pageId)),
            a = this.data,
            r = a.isStuFromIndex,
            n = a.trainFilter,
            s = n.ticketFilter || [],
            o = this.getMergedDiscountInfo({
              discountInfo: e,
              cashBackInfo: i,
              trainFilter: n,
              ticketFilter: s
            });
          if (!o) return;
          var c = o.seatClassCode ? s.find((function(t) {
            return t.seatClassCode == o.seatClassCode
          })) : null;
          if (!c && !o.hasCashBackFromList) return;
          var u = !1,
            h = c ? c.price : n.minPrice;
          if (c && r && c.stuPrice && (u = !0, h = c.stuPrice), c && Number.isNaN(h)) return;
          var d = this.getDisplayDiscountInfo({
            discountInfo: o,
            ticketPrice: h,
            hasMatchedTicket: !!c
          });
          if (!d) return;
          var m = d.discountDetails,
            p = d.discountPrice,
            f = new Set(m.map((function(t) {
              return t.discountType
            }))),
            T = this._train;
          if (D.pushEvent("book1-yh-show", {
              type: T.tType,
              from: T.fmcity,
              to: T.tocity,
              depDateTime: T.StartDateTime,
              arrDateTime: T.ToDateTime,
              runtime: T.usedtimeps,
              trainCode: T.trainno,
              seat: c ? c.cn : "",
              price: h,
              youhuiTag: p,
              isLichengActivity: f.has(l.DiscountType.Mileage),
              youhuiList: m
            }), !g.globalData.train.marketingConfig) return;
          var y = m.map((function(t) {
            return {
              discountPrice: t.discountPrice,
              discountType: t.discountType,
              useType: t.useType
            }
          }));
          this.setData({
            marketingData: {
              discountTypesSet: f,
              discountDetails: m,
              discountList: y,
              discountPrice: p,
              hasCashBackFromList: d.hasCashBackFromList,
              ticketPrice: h,
              stuFlag: u,
              tag: this.getMarketingTag(d)
            }
          })
        } catch (t) {
          this.setData({
            marketingData: null
          })
        }
      }
    },
    hxListMixStyleType: {
      type: String,
      value: ""
    },
    hxListMixStyle: {
      type: Number,
      value: 1
    },
    vipMileage: {
      type: Object,
      value: null
    },
    shareCheckStatus: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        t || (this.data.trainFilter._checkedFlag = !1, this.setData({
          trainFilter: this.data.trainFilter
        }))
      }
    },
    shareMaxLength: {
      type: Number,
      value: 10
    },
    shareCheckedList: {
      type: Array,
      value: [],
      observer: function(t) {
        t && this.data.shareCheckStatus && (t.includes(this._train.uniqueId) || this.data.trainFilter._checkedFlag) && (this.data.trainFilter._checkedFlag = t.includes(this._train.uniqueId), this.setData({
          trainFilter: this.data.trainFilter
        }))
      }
    },
    blockMixSFC: Boolean,
    collectChangeData: {
      value: Object,
      observer: function(t) {
        if (t) try {
          if (t.publisher == this.id) return;
          var e = [t.depStationCode, t.arrStationCode, t.trainNo].join("_"),
            i = this._train;
          if (e != [i.depStationCode, i.arrStationCode, i.trainno].join("_")) return;
          var a = f.collectService.isTrainCollected(i.depStationCode, i.arrStationCode, i.fmtime, i.totime, i.trainno, i.depDate);
          this.setData({
            "collectState.collected": a
          })
        } catch (t) {}
      }
    },
    hxMixDiscountTags: {
      type: Object,
      value: {}
    },
    grabFitRule: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    HKDepartureDesc: "",
    trainFilter: {
      usedtime: "--",
      domnotetime: "",
      minPrice: 0,
      minPriceStu: 0,
      ticketFilter: [],
      trainType: "",
      less1hours: !1,
      showseat: !1,
      _checkedFlag: !1,
      _showShareTag: !1
    },
    hxTag: {},
    hxTagLen: 0,
    hxUpData: null,
    hxDownData: null,
    showHxPlane: !1,
    trainListGrabTxt: "",
    marketingData: null,
    preGrabRate: "",
    isShowBtmTip: !1,
    collectState: {
      show: !1,
      collected: !1,
      loading: !1,
      iconUrl: "",
      iconCheckedUrl: ""
    },
    noGrab: !1
  },
  created: function() {
    if (!this.trainTypeForStudent) {
      var t = D.getStuCfg(D.formatDate(this.data.queryDate, "yyyy-MM-dd"));
      this.trainTypeForStudent = t.seatNameArr
    }
    this.newTicketstatus = [], this._schemeType = "", this._hxTag = {}, this.destroyed = !1
  },
  detached: function() {
    this.destroyed = !0
  },
  methods: {
    setHxPoint: function(t) {
      if (this.data.hasGetHxPlan) {
        var e = [],
          i = {
            "换座": "changeseat",
            "多买": "buymore"
          };
        for (var a in this._hxTag) a && e.push({
          seatinfo: a,
          moreseat: i[this._hxTag[a]]
        });
        if (e.length) {
          var r = this._train || {},
            n = {
              dptloc: r.fmcity,
              arrloc: r.tocity,
              endtime: r.ToDateTime,
              startime: r.StartDateTime,
              trainno: r.trainno,
              usedtimeps: r.usedtimeps,
              seatlist: e
            };
          D.pushEvent(t, n)
        }
      }
    },
    _getCurrentPageArgs: function(t) {
      return this.data.nearCityUrlOptions ? this.data.nearCityUrlOptions[t] : D.getCurrentPageArgs(t)
    },
    _getTrain: function() {
      return this.data.train && null != this.data.train.tIndex && v.getItemData(this.data.listInfo.pageId, this.data.listName, this.data.train.tIndex) || {}
    },
    lessThanTime: function(t) {
      var e = this.data.listInfo.fromDate + " " + this._train.fmtime;
      return new Date(e.replace(/-/g, "/")).getTime() - new Date(this.data.serverTime.replace(/-/g, "/")).getTime() < 60 * t * 1e3
    },
    getFitTime: function() {
      if ("" == this.data.nearTime) return !1;
      var t = this.data.listInfo.fromDate + " " + this._train.fmtime,
        e = y.format(new Date, "yyyy-MM-dd hh:mm:ss");
      return D.getDateTime(t) - D.getDateTime(e) <= 60 * this.data.nearTime * 60 * 1e3
    },
    getMinDiscount: function(t) {
      var e = "",
        i = t ? Object.keys(t).map((function(e) {
          return t[e]
        })) : [];
      return i.length && (e = 1 == i.length ? (i[0] || {}).discount : (i.find((function(t) {
        return t && 2 == t.seatCode
      })) || {}).discount), e
    },
    getMergedDiscountInfo: function(t) {
      var e = t.discountInfo,
        i = t.cashBackInfo,
        a = (t.trainFilter, t.ticketFilter, e && Array.isArray(e.discountDetails) ? e.discountDetails : []),
        r = i && Array.isArray(i.discountDetails) ? i.discountDetails : [];
      if (!a.length && !r.length) return null;
      var n = Number(e && e.discountPrice) || 0,
        o = Number(i && i.discountPrice) || 0,
        c = r.length > 0,
        u = !a.length && c,
        l = e || {};
      return l.seatClassCode || c ? s({}, l, {
        discountDetails: a.concat(r),
        discountPrice: n + o,
        marketingDiscountPrice: n,
        cashBackDiscountPrice: o,
        hasCashBackFromList: c,
        hasOnlyCashBack: u
      }) : null
    },
    getDisplayDiscountInfo: function(t) {
      var e = t.discountInfo,
        i = t.ticketPrice,
        a = t.hasMatchedTicket,
        r = e.marketingDiscountPrice || 0;
      if (!r || a && i > r) return e;
      if (!e.hasCashBackFromList) return null;
      var n = e.discountDetails.filter((function(t) {
        return t.discountType == l.DiscountType.CashBack
      }));
      return n.length ? s({}, e, {
        discountDetails: n,
        discountPrice: e.cashBackDiscountPrice || 0,
        hasOnlyCashBack: !0
      }) : null
    },
    getMarketingTag: function(t) {
      var e = t.discountPrice;
      return t.hasOnlyCashBack ? "返现约¥" + e : t.hasCashBackFromList ? "可省约¥" + e : "可优惠¥" + e
    },
    _initData: function(t) {
      var e = this,
        i = this.data.trainFilter;
      if (t.usedtimeps) {
        var a, r, n = Math.floor(t.usedtimeps / 60),
          s = t.usedtimeps % 60;
        a = n ? n + "时" : "", r = s ? s + "分" : "", i.usedtime = a + r
      } else i.usedtime = "--";
      (2 == t.SaleFlag || 3 == t.SaleFlag) && (i.domnotetime = t.note);
      var o = null,
        c = [],
        u = [];
      if (t.ticketstatus && t.ticketstatus.length > 0 && (t.ticketstatus.forEach((function(t) {
          t.price && (o ? t.price < o.price && (o = t) : o = t), t.stuPrice && 0 != t.stuPrice && c.push(t.stuPrice), t.num > 0 && (!i.maxPrice || t.price > i.maxPrice) && (i.maxPrice = t.price)
        })), (u = [].concat(t.ticketstatus)).sort((function(t, e) {
          return "W" == t.seatClassCode ? 1 : "W" == e.seatClassCode ? -1 : parseFloat(t.price) - parseFloat(e.price)
        })), o = o || {}, i.minPrice = o.price || 0, i.minPriceNum = o.num || 0, i.minDiscount = "", !this.data.isCareMode && !this.data.isStuFromIndex && o.seatPrices && g.globalData.train.showSeatsDiscount && (i.minDiscount = this.getMinDiscount(o.seatPrices)), "A" == g.globalData.train.newStudentPrice && (i.minPriceStu = c.length ? Math.min.apply(Math, c) : 0), i.ticketFilter = u), i.trainType = t._trainType, i.showseat = !1, 1 == i.trainType && this.lessThanTime(60) && (i.less1hours = !0), i.less10Mintues = 1 == i.trainType && this.lessThanTime(10), i._showPreBookType = t._showPreBookType, i._preStuV2Type = !1, t._showPreBookType) {
        var l = (g.globalData.train || {}).wxstudentV2;
        if (i._preStuV2Type = this.data.isStuFromIndex && !!l, i._preCashInTag = "提前兑现", i._preCashInTagClass = this.data.isStuFromIndex ? "" : "tag-bold", t.SaleDatetime) {
          var h = y.addDay(-1, t.SaleDatetime, "M月d日").day || "";
          i._preStuV2Type ? i._preCashInTip = "学生专享，现在预约" + h + "提前兑现" : i._preCashInTip = (this.data.isStuFromIndex ? "学生" : "春运") + "专享，现在预约可享" + h + "提前放票"
        }
      }
      i._preFillSwitch = t.preFillSwitch, "hotTop" != this.data.listType && (i._showShareTag = t.showShareTag || !1), i.ticketFilter.forEach((function(t) {
        -1 == e.trainTypeForStudent.indexOf(t.cn) ? t._disabledStudent = !0 : t._disabledStudent = !1
      })), t.depCountryCode && t.arrCountryCode && ("CHN" == t.depCountryCode && "CHN" != t.arrCountryCode ? (i.depTimeTag = "北京时间", i.arrTimeTag = "当地时间") : "CHN" != t.depCountryCode && "CHN" == t.arrCountryCode && (i.depTimeTag = "当地时间", i.arrTimeTag = "北京时间")), i.freeLightSpeed = g.globalData.train.freeLightSpeed, i.isOlderSeatAB = g.globalData.train.isOlderSeatAB;
      var d = {
        noGrab: g.globalData.train.noGrab,
        trainFilter: i,
        showHxPlane: !!this.data.isCareMode,
        trainListGrabTxt: g.globalData.train.trainListGrabTxt || "暂无余票，建议抢票"
      };
      if (g.globalData.train.noGrab && 5 == this.data.trainFilter.trainType && (d.trainListGrabTxt = "车次暂无余票"), f.collectService.showCollect(t)) {
        var m = f.collectService.isTrainCollected(t.depStationCode, t.arrStationCode, t.fmtime, t.totime, t.trainno, t.depDate),
          p = this.data.collectState;
        p.show = !0, p.collected = m, Object.assign(p, f.collectService.getCollectIconConfig()), d.collectState = p
      }
      this.setData(d), this.handleHKDepartureTime()
    },
    handleHKDepartureTime: function() {
      var t = g.globalData.train || {},
        e = t.HKDepartureTimeSwitch,
        i = t.HKDepartureTime;
      if (e && i) {
        var a = this.data,
          r = a.trainFilter,
          n = a.needToDetail;
        if (!(r || {}).showseat && n) {
          var s = ["香港", "香港西九龙"],
            o = this._train || {},
            c = o.fmcity,
            u = o.tocity,
            l = o.StartDateTime;
          if (s.indexOf(c) > -1 || s.indexOf(u) > -1) {
            var h = l,
              d = D.getServerDate().getTime(),
              m = i;
            if (!h || !d || !m) return;
            h = y.parseDate(h).getTime();
            var p;
            p = (m = s.indexOf(c) > -1 ? 60 * m.HKFromTime * 1e3 : 60 * m.HKToTime * 1e3) >= h - d ? "距离发车时间不足" + m / 60 / 1e3 + "分钟，已停止网络售票" : "", this.setData({
              HKDepartureDesc: p
            })
          }
        }
      }
    },
    isJumpLocked: function() {
      return g.globalData.train.jumpLocked
    },
    setJumpLock: function(t) {
      var e = this;
      g.globalData.train.jumpLocked = t || !1, this.lockTimer && clearTimeout(this.lockTimer), t && (this.lockTimer = setTimeout((function() {
        e.setJumpLock(!1)
      }), 3e3))
    },
    isCanClick: function() {
      var t = g.globalData.train._listRenderTime || 0;
      return Date.now() - t >= 1e3
    },
    setVistedItem: function() {
      var t = this._train.uniqueId + this._train.ToDateTime;
      t != this.data.lastSelectedTrain && this.triggerEvent("setSelectedItem", t)
    },
    checkTrainDate: function() {
      var t = this._train.StartDateTime,
        e = D.formatDate(this.data.queryDate, "yyyy-MM-dd");
      return (!t || e != t.split(" ")[0]) && (D.pushEvent("errorcclbcxdate", {
        StartDateTime: t || "",
        queryDate: e
      }), this.triggerEvent("onListRefresh"), !0)
    },
    getCommonTrackVal: function() {
      var t = this;
      try {
        var e = this._train,
          i = this.data.listInfo.fromDate + " " + e.fmtime + ":00",
          r = this.data.trainFilter,
          n = this.data.marketingData || {},
          s = n.discountList,
          o = n.discountTypesSet,
          c = n.tag,
          u = this.data.nearCityUrlOptions || this.data.urlOptions,
          h = u.BeginType,
          d = u.ArrType,
          m = u.fromcity,
          p = u.tocity,
          f = u.fromCityId,
          g = u.toCityId,
          T = this.data.trainXminiPrice,
          y = {
            startcityid: f,
            endcityid: g,
            startstationcode: e.depStationCode,
            endstationcode: e.arrStationCode,
            id: k.md5(e.fmcity + "_" + e.trainno + "_" + e.tocity),
            fmstation: e.fmcity,
            fmcity: this._getCurrentPageArgs("fromCityName"),
            tostation: e.tocity,
            tocity: this._getCurrentPageArgs("toCityName"),
            usedtime: e.usedtimeps,
            trainno: e.trainno,
            fmtime: i,
            totime: e.ToDateTime,
            seats: JSON.stringify(this.data.trainFilter.ticketFilter.map((function(t) {
              return a({}, t.cn, t.num)
            }))),
            price: JSON.stringify(this.data.trainFilter.ticketFilter.map((function(t) {
              return a({}, t.cn, t.price)
            }))),
            scene: "h1",
            isNearDepart: this._train.SaleFlags.indexOf("102") > -1,
            search_startcity: m + (9 == h ? "站" : ""),
            search_endcity: p + (9 == d ? "站" : ""),
            tongcheng: this.data.listInfo.isSameCitySearch ? 1 : 0,
            yiqiding: 1 == r.trainType && 0 != T && r.minPrice >= T,
            crossType: this.data.trainXtype,
            youhuiTag: c || null,
            youhuiList: s,
            isLichen: o && o.has(l.DiscountType.Mileage) || !1,
            isYouhuiquan: o && o.has(l.DiscountType.Coupon) || !1,
            isLichengActivity: o && o.has(l.DiscountType.VipMileage) || !1,
            isShengqian: o && o.has(l.DiscountType.CashBack) || !1,
            isStudentTicket: this.data.isStuFromIndex ? "1" : "0",
            newPriceStu: r && r.minPriceStu,
            scene1: r._showPreBookType ? this.data.isStuFromIndex ? "student" : "worker" : ""
          };
        return this.data.trainFilter.minDiscount && (y.priceDiscount = JSON.stringify(this.data.trainFilter.ticketFilter.map((function(e) {
          return a({}, e.cn, t.getMinDiscount(e.seatPrices) || 10)
        })))), y
      } catch (t) {
        return {}
      }
    },
    trainItemClickFn: (n = i(t().mark((function e() {
      var i, a, r, n, s, u, l, h, d, p = this;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!this.data.shareCheckStatus) {
              t.next = 8;
              break
            }
            if (this.data.trainFilter._checkedFlag || !(this.data.shareCheckedList.length >= this.data.shareMaxLength)) {
              t.next = 4;
              break
            }
            return wx.showToast({
              title: "最多可选" + this.data.shareMaxLength + "个车次分享好友哦～",
              icon: "none",
              mask: !0
            }), t.abrupt("return");
          case 4:
            return this.data.trainFilter._checkedFlag = !this.data.trainFilter._checkedFlag, this.setData({
              trainFilter: this.data.trainFilter
            }), this.triggerEvent("itemCheckedFlagChange", {
              checkedFlag: this.data.trainFilter._checkedFlag,
              trainId: this._train.uniqueId,
              minDiscount: this.data.trainFilter.minDiscount
            }), t.abrupt("return");
          case 8:
            if (!g.globalData.train.noGrab) {
              t.next = 15;
              break
            }
            if (3 != this.data.trainFilter.trainType) {
              t.next = 12;
              break
            }
            return D.showToast("车次暂未开售，可开售后预订"), t.abrupt("return");
          case 12:
            if (5 != this.data.trainFilter.trainType) {
              t.next = 15;
              break
            }
            return D.showToast("该车次已无票，请选择其他方案"), t.abrupt("return");
          case 15:
            if (this.skipHkNear || !this.data.HKDepartureDesc || !this._train) {
              t.next = 19;
              break
            }
            return this.skipHkNear = !0, this.triggerEvent("HKNearRecommend", {
              train: this._train,
              cancelFn: function() {
                p.skipHkNear = !1
              }
            }), t.abrupt("return");
          case 19:
            if (D.pushEvent("traincard-click"), !this.checkTrainDate()) {
              t.next = 22;
              break
            }
            return t.abrupt("return");
          case 22:
            return t.next = 24, (0, m.showPrivacyAuthorization)();
          case 24:
            if (t.sent) {
              t.next = 27;
              break
            }
            return t.abrupt("return");
          case 27:
            if (this.isCanClick()) {
              t.next = 29;
              break
            }
            return t.abrupt("return");
          case 29:
            if (!this.isJumpLocked()) {
              t.next = 31;
              break
            }
            return t.abrupt("return");
          case 31:
            if (!(this._train.SaleFlags.indexOf("102") > -1) || this.hasClickKnowBtn) {
              t.next = 36;
              break
            }
            return this.hasClickKnowBtn = !0, D.pushEvent("ljfcwxtsdjwzdl-click"), this.trainItemClickFn(), t.abrupt("return");
          case 36:
            if (this.hasClickKnowBtn = !1, !(this._train.SaleFlags.indexOf("100") > -1)) {
              t.next = 43;
              break
            }
            if (!this.lessThanTime(10)) {
              t.next = 41;
              break
            }
            return wx.showToast({
              title: "因临近发车时间无法抢票，请选择其他出行方案",
              icon: "none",
              mask: !0
            }), t.abrupt("return");
          case 41:
            t.next = 46;
            break;
          case 43:
            if (!(this._train.SaleFlags.indexOf("100") > -1 && this.getFitTime())) {
              t.next = 46;
              break
            }
            return wx.showToast({
              title: "因临近发车时间无法抢票，请选择其他出行方案",
              icon: "none",
              mask: !0
            }), t.abrupt("return");
          case 46:
            if (this.setJumpLock(!0), i = 6 == this.data.trainFilter.trainType || 7 == this.data.trainFilter.trainType, this.data.trainFilter.showseat || i) {
              t.next = 60;
              break
            }
            return t.next = 51, (0, o.getTrainDetail)({
              tIndex: this._train.tIndex,
              trainId: this._train.uniqueId
            }, !0);
          case 51:
            if ((a = t.sent) && a.id) {
              t.next = 57;
              break
            }
            return r = this.data.listInfo.fromDate + " " + this._train.fmtime, new Date(r.replace(/-/g, "/")).getTime() - D.getServerDate().getTime() < 42e4 ? D.showToast(D.miniAppTipsData.list.endBuyTip) : D.showToast("网络连接不稳定，请稍候"), D.pushEvent("trains_near_departure_interceptor_show", {
              content: D.miniAppTipsData.list.endBuyTip,
              scene: "车次列表"
            }), t.abrupt("return");
          case 57:
            this._schemeType = 0, this.newTicketstatus = a.trainAvs, this.setVistedItem();
          case 60:
            if (n = this._train, s = this.data.listInfo.fromDate + " " + n.fmtime + ":00", u = void 0, u = "--" == n.fmtime && "--" == n.totime ? {
                fmcity: n.fmcity,
                tocity: n.tocity,
                trainno: n.trainno,
                scene: "h1"
              } : {
                startDateTime: s,
                ToDateTime: n.ToDateTime,
                fmcity: n.fmcity,
                tocity: n.tocity,
                trainno: n.trainno,
                scene: "h1"
              }, l = this.data.trainFilter, this.data.needToDetail ? this.setHxPoint("hx-zhidalist-zuoxi-duomai-click") : this.setJumpLock(!1), this.data.train._tagInfo.commute && D.pushEvent("commuteRecommend_click", {
                date: n.depDate,
                trainno: n.trainno,
                depStation: n.fmcity,
                arrStatio: n.tocity
              }), h = this.getCommonTrackVal(), 1 != l.trainType) {
              t.next = 78;
              break
            }
            D.pushEvent("checiliebiao-dianjicheci-keyuding", JSON.stringify(h)), this.data.listType && (h.tag = this.data.train._tagInfo._tag || "", h.sort = this.data.index, h.trace_id = c.trainStore.getStore("tTraceId"), h.planId = n.uniqueId, d = ["1", "O"], h.ticketNum = ((this.data.train.ticketstatus || []).filter((function(t) {
              return d.includes(t.seatClassCode)
            }))[0] || {}).num || 0, D.pushEvent("trainRecommend-click", h)), D.pushEvent("trainseat-show"), l.ticketFilter.filter((function(t) {
              return "1" == t.seatClassCode && +t.num > 0 || "O" == t.seatClassCode && +t.num > 0
            })), this.goDetailOrOpenSeat(), t.next = 112;
            break;
          case 78:
            if (-1 == [2, 3].indexOf(l.trainType)) {
              t.next = 87;
              break
            }
            if (D.pushEvent("traincard-click-appointmentgrab", h), !this.data.needToDetail) {
              t.next = 83;
              break
            }
            return this.jumpToTrainDetail(), t.abrupt("return");
          case 83:
            this.linkjump("预约"), D.pushEvent("checiliebiao-dianjicheci-yuyueqiangpiao", u), t.next = 112;
            break;
          case 87:
            if (5 != l.trainType) {
              t.next = 96;
              break
            }
            if (D.pushEvent("traincard-click-grab", h), !this.data.needToDetail) {
              t.next = 92;
              break
            }
            return this.jumpToTrainDetail(), t.abrupt("return");
          case 92:
            this.linkjump("去抢票"), D.pushEvent("checiliebiao-dianjicheci-keqiangpiao", u), t.next = 112;
            break;
          case 96:
            if (8 != l.trainType) {
              t.next = 102;
              break
            }
            this.setJumpLock(!1), this.linkjump("上车补票"), D.pushEvent("checiliebiao-dianjicheci-shangchebupiao", u), t.next = 112;
            break;
          case 102:
            if (4 != l.trainType) {
              t.next = 109;
              break
            }
            if (!this.data.needToDetail) {
              t.next = 106;
              break
            }
            return this.jumpToTrainDetail(), t.abrupt("return");
          case 106:
            this.linkjump("预约"), t.next = 112;
            break;
          case 109:
            return this.setJumpLock(!1), D.pushEvent("checiliebiao-dianjicheci-bukeyuding", u), t.abrupt("return");
          case 112:
          case "end":
            return t.stop()
        }
      }), e, this)
    }))), function() {
      return n.apply(this, arguments)
    }),
    openVerticalSeats: function() {
      this.data.trainFilter.showseat ? (this.setData({
        "trainFilter.showseat": !1
      }), g.globalData.train.showSeatItemEntity = null) : (this.resetShow(), this.setData({
        "trainFilter.showseat": !0
      }, (function() {})), g.globalData.train.showSeatItemEntity = this)
    },
    resetShow: function() {
      var t = g.globalData.train.showSeatItemEntity;
      t && t.data.trainFilter.showseat && t.setData({
        "trainFilter.showseat": !1
      })
    },
    seatItemClickFn: function(t) {
      var e = this;
      if (!this.checkTrainDate() && this.isCanClick()) {
        C.saveFormid(t.detail.formId, "", "", "");
        var i = this.data.trainFilter,
          a = i.ticketFilter[t.currentTarget.dataset.index],
          r = this._train,
          n = this.data.listInfo.fromDate + " " + r.fmtime + ":00" + "_" + r.ToDateTime + "_" + r.fmcity + "_" + r.tocity + "_" + r.trainno + "_" + a.cn + "_" + a.price + "_" + a.num;
        1 == i.trainType && this.checkSeatForStudent(a, (function() {
          a.num > 0 || "" === a.num ? e.jumpSolution(a) : i.less1hours ? (e.linkjump("上车补票", a), D.pushEvent("checiliebiao-zhankai-shangchebupiao", n)) : (e.jumpSolution(a), D.pushEvent("checiliebiao-zhankai-qiangpiao", n)), D.pushEvent("trainseat-click")
        }))
      }
    },
    checkSeatForStudent: function(t, e) {
      return this.data.isStuFromIndex && -1 == this.trainTypeForStudent.indexOf(t.cn) ? void D.showConfirm(D.miniAppTipsData.list.seatNotSptStuTip, "确定", "#00C777", "取消", (function(t) {
        t && e && e()
      }), "温馨提示", "#666") : void e()
    },
    linkjump: function(t, e) {
      wx.showLoading({
        title: "加载中...",
        mask: !0
      });
      var i = this,
        r = this._train,
        n = e || this.data.trainFilter.ticketFilter[0],
        s = this.data.listInfo.fromDate + " " + r.fmtime,
        o = new Date(s.replace(/-/g, "/"));
      if ("预订" == t) {
        var u = "";
        i.data.urlOptions.h && (u = i.data.urlOptions.h);
        var l = [];
        this.data.trainFilter.ticketFilter.forEach((function(t) {
          l.push({
            name: t.cn,
            num: parseInt(t.num),
            price: t.price,
            downPrice: t.downPrice,
            midPrice: t.midPrice,
            upPrice: t.upPrice,
            isorder: t.isOrder,
            state: t.state,
            _ticketStatus: parseInt(t.num)
          })
        })), h.default.apiGet(d.apiList.getWorkTime).then((function(t) {
          t && D.getCurrTime((function(e) {
            if (t.IsWorkTime)
              if (e.getTime() < o.getTime()) {
                "0" == n.price && D.pushEvent("checiliebiao-youyupiaowujiage-clikckyuding");
                var a = i.book2UrlAssembled({
                  train: r,
                  seat: n,
                  h: u
                });
                wx.navigateTo({
                  url: a
                })
              } else wx.hideLoading(), wx.showModal({
                content: D.miniAppTipsData.list.trainStratTip,
                showCancel: !1,
                confirmText: D.miniAppTipsData.btn.iKnowBtnText
              });
            else if (r.CanSale) {
              y.format(o, "yyyy-MM-dd hh:mm"), "0" == n.price && D.pushEvent("checiliebiao-youyupiaowujiage-clikckyuding");
              var s = i.book2UrlAssembled({
                train: r,
                seat: n,
                h: u
              });
              wx.navigateTo({
                url: s + "&scene=h1"
              })
            } else wx.hideLoading(), wx.showModal({
              content: D.miniAppTipsData.list.nightBookTip,
              showCancel: !1,
              confirmText: D.miniAppTipsData.btn.iKnowBtnText
            })
          }))
        }))
      } else if ("抢票" == t || "去抢票" == t || "预约" == t || "暂售" == t) {
        c.trainStore.getStore(r.uniqueId + "_trainDetail") && h.default.apiGet(d.apiList.getWorkTime).then((function(s) {
          s && D.getCurrTime((function(c) {
            var u = 2;
            "预约" == t && (u = 1), n.houBuSeatFlag && (u = 3);
            var l = (e || i.data.trainFilter.ticketFilter[0]).seatClassCode,
              h = (i.data.urlOptions || {}).stu,
              d = "/page/mergeTrain/skyline/grab/book/book?trainId=" + r.uniqueId + "&seatClassCode=" + l + "&grabType=" + u + "&student=" + (h ? "1" : "") + "&qsGrab=" + ("预约" == t ? "1" : "");
            if (i._getCurrentPageArgs("wxrefid") && (d += "&outRefid=" + i._getCurrentPageArgs("wxrefid")), s.IsWorkTime)
              if ((o.getTime() - c.getTime()) / 1e3 / 3600 >= 1) {
                var m = i.data.listInfo.fromDate + " " + r.fmtime + ":00",
                  p = {
                    "方案id": k.md5(r.fmcity + "_" + r.trainno + "_" + r.tocity),
                    "出发站": r.fmcity,
                    "出发城市": i._getCurrentPageArgs("fromCityName"),
                    "到达站": r.tocity,
                    "到达城市": i._getCurrentPageArgs("toCityName"),
                    "方案时长/分钟": r.usedtimeps,
                    "车次": r.trainno,
                    "出发时间点": m,
                    "到达时间点": r.ToDateTime,
                    "票量": JSON.stringify([a({}, n.cn, n.num)]),
                    "票价": JSON.stringify([a({}, n.cn, n.price)]),
                    "行为": "抢票"
                  };
                D.pushEvent("checiliebiao-newqiangpiao", JSON.stringify(p)), wx.hideLoading(), i.triggerEvent("grabIntercept", {
                  url: d
                })
              } else wx.hideLoading(), wx.showModal({
                content: D.miniAppTipsData.list.grabTimeTip,
                showCancel: !1,
                confirmText: D.miniAppTipsData.btn.iKnowBtnText
              });
            else {
              var f = y.format(c, "yyyyMMdd"),
                g = y.format(c, "hhmm"),
                T = y.format(o, "yyyyMMdd"),
                C = y.format(o, "hhmm");
              T == f && g > 2300 && C > 2300 && 2400 > C || T == f && 500 > C || T - f == 1 && g > 2300 && 500 > C ? (wx.hideLoading(), wx.showModal({
                content: D.miniAppTipsData.list.nightGrabBookTip,
                showCancel: !1,
                confirmText: D.miniAppTipsData.btn.iKnowBtnText
              })) : (wx.hideLoading(), i.triggerEvent("grabIntercept", {
                url: d
              }))
            }
          }))
        }))
      } else "上车补票" == t && i.jumpSCBP(e)
    },
    book2UrlAssembled: function(t) {
      var e = this._getCurrentPageArgs("wxrefid") || "",
        i = this._getCurrentPageArgs("wxrefid") || this._getCurrentPageArgs("outRefid") || "";
      "1" == this._getCurrentPageArgs("h") && (e = "639125707"), this.data.urlOptions.isDishonestLimit && (e = this.data.urlOptions.refid);
      var a = this.data.train._tagInfo,
        r = a._tag,
        n = a.commute;
      r && (e = i = n ? "1694368071" : "1770659677");
      var s = encodeURIComponent,
        o = t.train,
        c = o.uniqueId,
        u = o.depStationCode,
        l = o.arrStationCode,
        h = o.fmcity,
        d = o.tocity,
        m = o.trainno,
        p = o.fmtime,
        f = o.StartDateTime,
        g = o.totime,
        T = o.ToDateTime,
        y = o.tType,
        k = o.TrainLongNo,
        D = o.PayByPoint,
        C = o.usedtimeps,
        v = t.seat,
        S = v.seatClassCode,
        b = v.price,
        x = v.num;
      t.h || (t.h = "1");
      var w = "?refid=" + e + "&trainId=" + c + "&seatClassCode=" + S + "&fromCityCode=" + u + "&toCityCode=" + l + "&buyTicketType=2&fromCity=" + s(h) + "&toCity=" + s(d) + "&trainNo=" + m + "&seatType=&arrTime=" + g + "&dateTime=" + f + "&newPrice=" + b + "&trainType=" + y + "&ticketsNum=" + x + "&toTime=" + T + "&newPriceStu=&trainLongNo=" + k + "&runtime=" + C + "&outRefid=" + i + "&downPrice=&upPrice=&stayTime=" + p + "&payByPoint=" + D + "&h=" + t.h + "&scene=h1&dzkpType=";
      return "/page/mergeTrain/webapp/bookFirst/bookFirst" + (w = this.setParamsWhenStudent(w, t.seat))
    },
    setParamsWhenStudent: function(t, e) {
      var i = this.data;
      return i.isStuFromIndex ? -1 == this.trainTypeForStudent.indexOf(e.cn) ? t + "&stu=3" : 1 == i.studentTicketType ? t + "&stu=1" : t + "&stu=2" : t + "&stu=0"
    },
    showPriceDetail: function(t) {
      var e = this,
        i = t.currentTarget.dataset.seat,
        a = this.data.trainFilter ? this.data.trainFilter.ticketFilter : [];
      if (a.forEach((function(t, i) {
          var r = e.newTicketstatus.find((function(e) {
            return e.seatClassName === t.cn
          }));
          r && (a[i].downPrice = r.downPrice, a[i].midPrice = r.midPrice, a[i].upPrice = r.upPrice)
        })), a) {
        var r = {},
          n = 0,
          s = !0,
          o = !1,
          c = void 0;
        try {
          for (var u, l = a[Symbol.iterator](); !(s = (u = l.next()).done); s = !0) {
            var h = u.value;
            if (i == h.cn) {
              r = h, n = 1;
              break
            }
            n = 0, r = a[t.currentTarget.dataset.index]
          }
        } catch (t) {
          o = !0, c = t
        } finally {
          try {
            !s && l.return && l.return()
          } finally {
            if (o) throw c
          }
        }
        r.isPrivate = n, r.midPrice = r.midPrice, this.triggerEvent("showPricePage", r)
      }
    },
    jumpSCBP: function(t) {
      var e = this._train,
        i = this.data.listInfo.fromDate + " " + e.fmtime,
        a = new Date(i.replace(/-/g, "/"));
      h.default.apiGet(d.apiList.getWorkTime).then((function(t) {
        t && D.getCurrTime((function(e) {
          t.IsWorkTime ? e.getTime() < a.getTime() ? wx.showToast({
            title: "因临近发车时间无法抢票，请选择其他出行方案",
            icon: "none",
            mask: !0
          }) : (wx.hideLoading(), wx.showModal({
            content: D.miniAppTipsData.list.trainStratTip,
            showCancel: !1,
            confirmText: D.miniAppTipsData.btn.iKnowBtnText
          })) : D.showToast("距发车时间太近，无法抢票")
        }))
      }))
    },
    goGrabTogetherBook: function(e) {
      var a = this;
      return i(t().mark((function i() {
        var r, n, s, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return D.showLoading(), r = a.jumpToTrainDetail(!0, !0), n = function(t) {
                var e = "";
                for (var i in t) e += "&" + i + "=" + t[i];
                return e.slice(1)
              }, t.next = 5, (0, o.getTrainDetail)({
                trainCode: e.trainNo,
                trainNo: e.trainLongNo || "",
                depDate: D.formatDate(a.data.queryDate, "yyyy-MM-dd"),
                depStation: e.fromStation,
                arrStation: e.toStation,
                abTest: "A",
                tmpVersion: 2,
                buyMoreFlag: !0,
                onlyTrain: !0
              });
            case 5:
              s = t.sent, D.hideLoading(), s && s.id && (r.refid = "1769442676", r.preGrabDuoMai = 1, c = {
                From: e.fromStation,
                MiddleStation: e.middleStation,
                To: e.toStation,
                TrainNo: e.trainNo,
                flag: e.flag,
                isPreSale: e.isPreSale,
                isPreSaleOpen: e.isPreSale,
                saleDateTime: e.saleDateTime,
                formatSaleDateTime: e.formatSaleDateTime,
                payMoreMoney: e.payMoreMoney,
                diffSequence: e.diffSequence,
                trainInfo: s,
                refid: r.refid
              }, g.globalData.train.preGrabDuoMai = c), wx.navigateTo({
                url: "/page/mergeTrain/detail/detail?" + n(r)
              });
            case 9:
            case "end":
              return t.stop()
          }
        }), i, a)
      })))()
    },
    buyMorePlan: function(e) {
      var a = this;
      return i(t().mark((function i() {
        var r, n, s, c, l, h;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!a.checkTrainDate()) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              return t.next = 4, (0, m.showPrivacyAuthorization)();
            case 4:
              if (t.sent) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              if (r = "1601950929", !(n = e.detail) || !n.isPreSale) {
                t.next = 14;
                break
              }
              if (n.isPreSaleOpen) {
                t.next = 13;
                break
              }
              return a.goGrabTogetherBook(n), t.abrupt("return");
            case 13:
              r = "1769437894";
            case 14:
              return D.showLoading(), t.next = 17, (0, o.getTrainDetail)({
                tIndex: a._train.tIndex,
                trainId: a._train.uniqueId,
                buyMoreFlag: !0,
                onlyTrain: !0
              });
            case 17:
              if (s = t.sent, D.hideLoading(), s && s.id) {
                t.next = 23;
                break
              }
              return D.showToast(D.miniAppTipsData.list.endBuyTip), D.pushEvent("trains_near_departure_interceptor_show", {
                content: D.miniAppTipsData.list.endBuyTip,
                scene: "车次列表"
              }), t.abrupt("return");
            case 23:
              c = s.sign || "", l = a.jumpToTrainDetail(!0), h = {
                originTrainSign: c,
                Content: "建议您多买" + n.diffSequence + "站，购买@" + n.fromStation + "-" + n.toStation + "，在@" + n.middleStation + (2 == n.flag ? "下" : "上") + "车",
                TagList: ["原直达车次"],
                TimeContent: "多买" + n.diffSequence + "站",
                TimeContentInt: n.runTimeSpan,
                totalUsedTime: u.default.tTimeFormat(n.runTimeSpan),
                CrossDay: n.crossDay,
                From: n.fromStation,
                FromTime: n.fromTime,
                MiddleStation: n.middleStation,
                MiddleStationTime: n.middleTime,
                PayUponArrivalType: "3" == n.flag ? 2 : 3,
                Price: parseFloat(n.price) + "",
                Title: n.trainNo + "多买几站",
                To: n.toStation,
                ToTime: n.toTime,
                TrainNo: n.trainNo,
                itemId: n.itemId,
                Type: 3,
                flag: n.flag,
                FromDateTime: n.FromDateTime,
                fromDateTimeStr: n.FromDateTime,
                MiddleStationTimeStr: n.MiddleStationTimeStr,
                ToDateTime: n.ToDateTime,
                fromCity: n.fromCity,
                fromCityId: n.fromCityId,
                toCity: n.toCity,
                toCityId: n.toCityId,
                itemIdWithDate: n.itemIdWithDate,
                diffSequence: n.diffSequence,
                buyMoreSeat: n.buyMoreSeat,
                tickets: n.tickets,
                dmRefid: r,
                afterDiffSequence: n.afterDiffSequence,
                beforeDiffSequence: n.beforeDiffSequence,
                maxFromStation: n.maxFromStation,
                maxFromStationCode: n.maxFromStationCode,
                maxFromTime: n.maxFromTime,
                recommendedSeatInfo: n.recommendedSeatInfo
              }, g.globalData.train.duomaiOrderData = {
                duomaiItem: h
              }, wx.navigateTo({
                url: l + "&dmRefid=" + r + "&isDuomai=1&delt=1"
              });
            case 28:
            case "end":
              return t.stop()
          }
        }), i, a)
      })))()
    },
    jumpToTrainDetail: function(t, e) {
      var i = this,
        a = this._train;
      this.newTicketstatus && this.newTicketstatus.length > 0 && a.ticketstatus.forEach((function(t, e) {
        var r = i.newTicketstatus.find((function(e) {
          return e.seatClassName === t.cn
        }));
        r && (a.ticketstatus[e].downPrice = r.downPrice, a.ticketstatus[e].midPrice = r.midPrice, a.ticketstatus[e].upPrice = r.upPrice)
      }));
      var r = encodeURIComponent,
        n = this.data.listInfo.fromDate + " " + this._train.fmtime,
        s = y.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
        o = this.data.isWorkTime,
        c = r(this.data.serverTime),
        u = this._getCurrentPageArgs("h"),
        l = this._getCurrentPageArgs("fromCityName"),
        h = this._getCurrentPageArgs("toCityName"),
        d = this._getCurrentPageArgs("fromSource"),
        m = this._getCurrentPageArgs("wxrefid") || "",
        p = this._getCurrentPageArgs("wxrefid") || this._getCurrentPageArgs("outRefid") || "",
        f = this.data.train._tagInfo,
        g = f._tag,
        T = f.commute;
      g && (m = p = T ? "1694368071" : "1770659677");
      var k = this.data.nearCityUrlOptions || this.data.urlOptions,
        D = a.PayByPoint,
        C = {
          trainId: a.uniqueId,
          h: u,
          isWorkTime: o,
          serverTime: c,
          fromDateTime: n,
          queryDate: s,
          refid: m,
          fromSource: d,
          BeginType: k.BeginType,
          BeginId: k.BeginId,
          ArrType: k.ArrType,
          ArrId: k.ArrId,
          ArrBizType: k.ArrBizType,
          BeginBizType: k.BeginBizType,
          fromCityName: l,
          toCityName: h,
          fromCityId: k.fromCityId || "",
          toCityId: k.toCityId || "",
          schemeType: this._schemeType,
          stu: k.stu || "",
          outRefid: p,
          payByPoint: D
        };
      t && (C = Object.assign(C, {
        fromCity: r(a.fmcity),
        toCity: r(a.tocity),
        trainNo: a.trainno,
        trainLongNo: a.TrainLongNo
      })), k.isDishonestLimit && (C.refid = k.refid, C.isDishonestLimit = 1), C.isWorkTime || (C.nightListToDetail = 1, C.nightObj = JSON.stringify(this.data.nightObj)), this.data.vipMileage && this.data.vipMileage.code && (C.vipMilePromoCode = this.data.vipMileage.code, C.vipMilePromoSource = this.data.vipMileage.source || "");
      var v = function(t) {
        var e = "";
        for (var i in t) e += "&" + i + "=" + t[i];
        return e.slice(1)
      }(C);
      return t ? e ? C : "/page/mergeTrain/detail/detail?" + v : void wx.navigateTo({
        url: "/page/mergeTrain/detail/detail?" + v
      })
    },
    jumpSolution: function(t) {
      var e = this,
        i = {
          0: function() {
            t.num > 0 ? e.linkjump("预订", t) : e.linkjump("抢票", t)
          },
          1: function() {
            t.innerRefid = "587677126", e.linkjump("抢票", t)
          }
        };
      ! function(t) {
        return i[t]
      }(t.grabOrderType || 0)()
    },
    hxPlaneTap: function() {
      this.checkTrainDate() || (this.setData({
        showHxPlane: !this.data.showHxPlane
      }), this.data.showHxPlane && (this.triggerEvent("hxDownEvent"), D.PEVT(15748, "hx-zhidalist-duomai-show", {
        from: this.data.listInfo.fromCity,
        to: this.data.listInfo.toCity,
        duomaitype: D.shortObj(this.data.hxDownData, "0.flag", "")
      })))
    },
    goDetailOrOpenSeat: function() {
      this.data.needToDetail ? this.jumpToTrainDetail() : this.openVerticalSeats()
    },
    showMarketingPop: function() {
      var t = this,
        e = this.data.marketingData,
        i = e.stuFlag,
        a = e.ticketPrice,
        r = e.discountPrice,
        n = e.discountDetails,
        s = e.hasCashBackFromList,
        o = {},
        c = 0;
      n.forEach((function(t) {
        var e = o[t.discountType] || {
            discountPrice: 0,
            details: [],
            isListCashBack: !1
          },
          i = Number(t.discountPrice) || 0;
        e.discountPrice += i, e.details.push(t), s && t.discountType == l.DiscountType.CashBack ? e.isListCashBack = !0 : c += i, o[t.discountType] = e
      }));
      var u = Number(a) - c,
        h = this.getCommonTrackVal();
      this.triggerEvent("showMarketingPop", {
        stuFlag: i,
        ticketPrice: a,
        discountPrice: r,
        discountGroups: o,
        finalPrice: +u.toFixed(2),
        callback: function() {
          t.trainItemClickFn(), D.pushEvent("lby-lichengTagtk-click", JSON.stringify(h))
        }
      }), D.pushEvent("lby-lichengTagtk-show", JSON.stringify(h))
    },
    btmTipLoaded: function() {
      this.setData({
        isShowBtmTip: !0
      })
    },
    toggleCollect: function(e) {
      var a = this;
      return i(t().mark((function e() {
        var i, r, n, s, o, c, u, h;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i = a.data, r = i.collectState, n = i.trainFilter, !r.loading) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return r.loading = !0, a.setData({
                collectState: r
              }), s = a._train, o = f.CollectScene.SaleReminder, s.SaleFlag == l.LimiterSaleState.Normal && (c = n.ticketFilter[0] || {}, o = c.num > 0 ? f.CollectScene.TicketMonitor : f.CollectScene.TicketAvailable), u = r.collected ? a.cancelCollect() : a.addCollect(o), t.next = 11, u;
            case 11:
              h = t.sent, setTimeout((function() {
                r.loading = !1
              }), 1e3), h && (D.pushEvent(r.collected ? "listCollectTrain-cancel" : "listCollectTrain-add", {
                type: S[o],
                seatinfo: (n.ticketFilter || []).map((function(t) {
                  return t.cn + "-" + t.num
                })).join("|")
              }), r.collected = !r.collected, a.collectChangeCallback(r.collected)), a.setData({
                collectState: r
              });
            case 15:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    cancelCollect: function() {
      var e = this;
      return i(t().mark((function i() {
        var a, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = e._train, t.next = 3, f.collectService.deleteCollect(null, a.depStationCode, a.arrStationCode, a.fmtime, a.totime, a.trainno, a.depDate);
            case 3:
              if (!t.sent) {
                t.next = 8;
                break
              }
              return r = D.getGlobalTrainData("showShopCart"), wx.showToast({
                title: r ? "已取消加购车次" : "已取消关注",
                icon: "none",
                mask: !1
              }), t.abrupt("return", !0);
            case 8:
              return wx.showToast({
                title: "请稍后重试",
                icon: "none",
                mask: !1
              }), t.abrupt("return", !1);
            case 10:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    addCollect: function(e) {
      var a = this;
      return i(t().mark((function i() {
        var r, n, s, o, c, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = a.data.trainFilter, n = a._train, s = {}, t.next = 5, f.collectService.addCollect({
                scene: e,
                intelligentTrainFlag: n.SeatFlag.includes(l.TRAIN_FLAG.ZNDCZ) ? 1 : 0,
                saleTime: n.SaleDatetime,
                canChooseBerth: n.containSelectableBerth ? 1 : 0,
                canRedeem: "Y" == n.PayByPoint ? 1 : 0,
                departTime: n.fmtime,
                trainCode: n.trainno,
                runtime: n.usedtimeps,
                arriveTime: n.totime,
                arriveStationCode: n.arrStationCode,
                departStationCode: n.depStationCode,
                arriveStation: n.tocity,
                departStation: n.fmcity,
                departDate: n.depDate,
                seatClass: r.ticketFilter[0].seatClassCode
              }, s);
            case 5:
              if (o = t.sent, c = D.getGlobalTrainData("showShopCart"), o) {
                t.next = 10;
                break
              }
              return wx.showToast({
                title: (c ? "" : "关注失败，") + "请稍后重试",
                icon: "none",
                mask: !1
              }), t.abrupt("return", !1);
            case 10:
              if (u = function() {
                  return c ? void 0 : e == f.CollectScene.SaleReminder ? (wx.showToast({
                    title: "已关注，车次开售前将通知您",
                    icon: "none",
                    mask: !1
                  }), !0) : void wx.showToast({
                    title: "已关注，余票变动时将实时通知您",
                    icon: "none",
                    mask: !1
                  })
                }, !D.getGlobalTrainData("collectMonitorBook")) {
                t.next = 14;
                break
              }
              return setTimeout((function() {
                a.triggerEvent("showCollectBookPop", {
                  train: n,
                  seatData: r.ticketFilter[0],
                  scene: e,
                  resData: s,
                  callback: function(t) {
                    !t && u()
                  }
                })
              }), 0), t.abrupt("return", !0);
            case 14:
              return u(), t.abrupt("return", !0);
            case 16:
            case "end":
              return t.stop()
          }
        }), i, a)
      })))()
    },
    collectChangeCallback: function(t) {
      var e = this._train;
      this.triggerEvent("collectChangeCallback", {
        publisher: this.id,
        trainNo: e.trainno,
        depStationCode: e.depStationCode,
        arrStationCode: e.arrStationCode,
        collected: t
      })
    }
  }
}));