require("../../../../../@babel/runtime/helpers/Arrayincludes"), require("../../../../../@babel/runtime/helpers/Objectvalues");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../../@babel/runtime/helpers/typeof");

function a(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function r(i, n) {
        try {
          var o = e[i](n),
            s = o.value
        } catch (t) {
          return void a(t)
        }
        return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
          r("next", t)
        }), (function(t) {
          r("throw", t)
        }))
      }("next")
    }))
  }
}

function r(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}

function i(t) {
  var e = (t = t || {}).selectComponent && t.selectComponent("#hhList");
  if (e) {
    var a = e.selectComponent("#copyFastScreen");
    if (a) return a
  }
  return t.selectComponent && t.selectComponent("#copyFastScreen")
}
var n, o = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        r = !0,
        i = !1,
        n = void 0;
      try {
        for (var o, s = t[Symbol.iterator](); !(r = (o = s.next()).done) && (a.push(o.value), !e || a.length !== e); r = !0);
      } catch (t) {
        i = !0, n = t
      } finally {
        try {
          !r && s.return && s.return()
        } finally {
          if (i) throw n
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  s = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  f = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  c = require("../../common/privacyAuth.js"),
  l = (require("../../../../../page/mergeTraincommon/new/script/api"), require("../../../../../page/mergeTraincommon/new/script/utils")),
  u = (n = l) && n.__esModule ? n : {
    default: n
  },
  d = "../../../../../util/",
  m = "../../../../../page/",
  h = require(d + "md5.js"),
  p = require(d + "common.js"),
  T = require("../../../../../page/mergeTraincommon/new/store/store").trainStore,
  y = require(m + "traincommon/script/tCom.js"),
  g = require(d + "userInfo.js"),
  S = require(d + "util.js"),
  D = getApp(),
  v = require(m + "mergeTraincommon/script/tUtil.js"),
  C = require(m + "traincommon/script/common.js"),
  I = decodeURIComponent,
  b = 5,
  N = require("../common/config.js"),
  x = require("../common/common.js"),
  F = x.apiUrl,
  w = require("../common/common.js"),
  k = (require(d + "regenerator-runtime.js"), N.partnerId),
  P = void 0,
  L = void 0,
  q = {},
  A = {
    T: "火车",
    F: "飞机",
    B: "汽车",
    H: "用车"
  };
wx.getSystemInfo({
  success: function(t) {
    q = t
  }
});
var O, _ = {
  1e3: "filterLeftTicket",
  1001: "filterSameTrain",
  1002: "onlySameTransfer"
};
Component({
  properties: {
    noFilter: Boolean,
    queryDate: {
      type: Number,
      value: (new Date).getTime()
    },
    requestParam: {
      type: Object,
      value: {}
    },
    needCheckDate: {
      type: String,
      value: "0"
    },
    type: {
      type: null,
      value: ""
    },
    label: {
      type: null,
      value: ""
    },
    listCacheLength: {
      type: Number,
      value: 5
    },
    refId: {
      type: null,
      observer: function(t) {
        t && this.setData({
          qid: t
        })
      }
    },
    transFilters: {
      type: Array,
      value: []
    },
    transferTime: {
      type: Array,
      value: []
    },
    isShowModule: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        t && this.initFastScreen()
      }
    },
    tabIndex: {
      type: Number,
      value: 1,
      observer: function(t, e) {
        e && t !== e && this.resetQuickFilter()
      }
    },
    fromType: {
      type: null,
      value: -1
    },
    activtyCode: {
      type: String,
      value: ""
    },
    fromSource: {
      type: null,
      value: ""
    },
    reQueryTrainListFlag: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        t && (console.log("组件收到重新刷新"), this.reQueryTran())
      }
    },
    isCareMode: {
      type: Boolean,
      value: !1
    },
    position: {
      type: String,
      value: ""
    },
    trainsInfo: {
      type: Object,
      value: {},
      observer: function(t, e) {
        t && t.tocity && t.fromcity && "top" === this.data.position && this.handleTransterTopData()
      }
    },
    listInfo: {
      type: Object,
      value: {}
    },
    showTopModule: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        this.setTransterTopShowPoint(2)
      }
    },
    urlOptions: {
      type: Object,
      value: {}
    },
    forderid: String,
    hxListMixItemIds: {
      type: Array,
      value: []
    },
    gaibanAB: {
      type: Boolean,
      value: !1
    },
    listDiscountTagAB: {
      type: String,
      value: "Z"
    },
    quickFilterAB: {
      type: String,
      value: "Z",
      observer: function(t) {
        this.initQuickFilterAB(t)
      }
    }
  },
  data: {
    qid: "379386082",
    isNewQuery: !1,
    exposureName: "exposureNew",
    maxTransferNumber: "",
    conf: {},
    filter: {
      transferCity: [],
      onlySameTransfer: !1,
      onlyHighRail: !1,
      filterLeftTicket: !1,
      filterSameTrain: !1,
      fmStations: [],
      toStations: [],
      filterStartHour: [],
      filterEndHour: [],
      transferTime: [],
      sortType: "",
      stations: [],
      fromTime: [],
      optsFlag: !1
    },
    sortTypeName: "综合排序",
    filterShow: !1,
    trainCountByHour: [],
    trSta: [],
    fStation: [],
    initLen: 0,
    isHxFixed: !1,
    maxTransfers: 30,
    userInfo: {},
    transferLoading: !1,
    hasLoading: !1,
    transfers: [],
    transferFilter: {},
    isIphoneX: wx.tcValidate.isIPhoneX(),
    abList: {},
    iconImg: {
      T: "train.png",
      F: "flight.png?v=1",
      B: "bus.png",
      A: "bus.png",
      C: "bus.png",
      D: "dbus.png"
    },
    showMore: !1,
    tipFlag: -1,
    exposurePlanList: [],
    planRequestId: "",
    reduceMonery: "",
    moreLoadingFlag: !1,
    tailValue: "抢",
    fastScreenLoaded: !1,
    unFiltersHXTopData: {},
    toStation: "",
    fromStation: "",
    hxTopQueryDate: 0,
    hxTopListNum: 3,
    hhfiltertopHeight: 0,
    currentItemId: "",
    fastFilterList: [],
    currentFilterType: [],
    tags: []
  },
  methods: {
    showFullStation: function(t) {
      var e = t.currentTarget.dataset,
        a = 2 == e.type ? this.data.transfers_nearStationPlan : this.data.transfers;
      e.item.length >= 4 && (0 == e.index ? a[e.ind].showFullName1 = !a[e.ind].showFullName1 : a[e.ind].showFullName2 = !a[e.ind].showFullName2, 2 == e.type ? this.setData({
        transfers_nearStationPlan: a
      }) : this.setData({
        transfers: a
      }))
    },
    showtip: function(t) {
      var e = this;
      if ("同车换座" == t.currentTarget.dataset.name || "同车换乘" == t.currentTarget.dataset.name) return this.ev("xcx0016", "1", "click", "huochezzfangantuijian"), void this.triggerEvent("showHxPopEvent", {
        type: "sameTrainTips"
      });
      var a = (t.currentTarget.dataset || {}).item,
        r = this.data.freePromotion,
        i = void 0 === r ? {} : r;
      return !i.stickText || "TH" != a.transferType && "HT" != a.transferType ? void(t.currentTarget.dataset.desc && (this.ev("xcx0002", "标签名称", "click", "count"), clearTimeout(P), this.setData({
        tipFlag: t.currentTarget.dataset.index
      }), P = setTimeout((function() {
        e.setData({
          tipFlag: -1
        })
      }), 3e3))) : void this.triggerEvent("showCarUserPop", f({}, i))
    },
    setCheckInfo: function(t, e) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "name";
      return t[e].filter((function(t) {
        return t.isCheck
      })).map((function(t) {
        return t[a]
      }))
    },
    confirmOptsNew: function(t) {
      var e = t.detail;
      this.setData({
        "filter.transferCity": this.setCheckInfo(e, "fTCities"),
        "filter.onlySameTransfer": e.sameStation,
        "filter.onlyHighRail": e.GDCFlag,
        "filter.filterLeftTicket": e.onlySeats,
        "filter.filterSameTrain": e.filterSameTrain,
        "filter.fmStations": this.setCheckInfo(e, "fmStations"),
        "filter.toStations": this.setCheckInfo(e, "toStations"),
        "filter.filterStartHour": e.filterStartHour,
        "filter.filterEndHour": e.filterEndHour,
        "filter.fromTime": this.setCheckInfo(e, "fromTime"),
        "filter.transferTime": this.setCheckInfo(e, "transferTime"),
        "filter.sortType": e.sortType
      }), this.getTransferData("sortFilter"), this.scrollHhTop()
    },
    syncFilterFromQuickTags: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      if (this.data.isNewQuickFilter) {
        var e = t || [],
          a = {};
        if (e.forEach((function(t) {
            var e = Number(t && t.tagType),
              r = _[e];
            r && (a["filter." + r] = !(!t || !t._selected))
          })), Object.keys(a).length && (this.setData(a), "top" !== this.data.position)) {
          var r = Object.assign({}, this.data.filter);
          e.forEach((function(t) {
            var e = Number(t && t.tagType),
              a = _[e];
            a && (r[a] = !(!t || !t._selected))
          })), D.hxListFilter = JSON.parse(JSON.stringify(r))
        }
      }
    },
    loadComponents: function() {
      this.newFilter = this.selectComponent("#newFilter")
    },
    reQueryTran: function() {
      this.resetRender(), this.getTransferData("reQueryTran")
    },
    triggerTrainEvent: function(t) {
      var e = "checiliebiaoye-lianyunfangan-",
        a = {
          3: e + "ckgd",
          2: e + "click",
          1: e + "yxcx"
        };
      if (this.transfers && this.transfers.length > 0) {
        var r = this.transfers[0];
        if (r) {
          var i = r.transferDtos[0],
            n = r.transferDtos[1],
            o = [i.fromTime, n.toTime, r.fromStation || r.fromCity, r.toStation || r.toCity, r.number, [i.ticket && i.ticket.seatName || "", n.ticket && n.ticket.seatName || ""].join(","), r.totalPrice, r.waitTime];
          this.ev("联运方案", o.join("_"), "lianyunfangan", a[t])
        }
      }
    },
    transfermoveStart: function() {
      this.triggerEvent("tchstart")
    },
    transfermoveEnd: function() {
      this.triggerEvent("tchend")
    },
    parseDate: function(t) {
      return new Date(Date.parse(t.replace(/-/g, "/")))
    },
    scrollHhTop: function() {
      var t = 2;
      11 == this.data.type && (t = 3), this.triggerEvent("setIntoView", t)
    },
    getTransferData: function(t, e) {
      var a = this,
        r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (this.isSetTransterTopShowPoint = -1, this.setData({
          fastScreenLoaded: !1
        }), this.lastQueryDate != this.data.requestParam.date)
        if (this.setData({
            currentFilterType: []
          }), this.data.isNewQuickFilter) {
          var i = (this.data.tags || []).map((function(t) {
            return Object.assign({}, t, {
              _selected: !1
            })
          }));
          this.setData({
            tags: i
          }), this.syncCopyFastScreenTags(i)
        } else this.syncFastScreen([]);
      if (-1 == ["replacePlan", "filterCity", "redoRecommendPro"].indexOf(t) && this.setData({
          transferLoading: !0
        }), !r || e) {
        var n = x.localStore.get("transferFilter");
        n && this.setData({
          filter: n
        })
      }
      if (e) {
        var o = x.localStore.get("cacheTransferData") || {};
        if (o.isOk && o.res) return void this.handleResData(o.isOk, o.res, t, e, r)
      }
      var s = this.data.requestParam;
      this.lastQueryDate = s.date;
      var f = (new Date).getTime(),
        c = this.data.filter;
      s.chooseSortParam = {
        filterTransferStation: c.transferCity,
        filterDifferentStation: c.onlySameTransfer ? 1 : 2,
        filterTrainType: c.onlyHighRail ? 1 : 0,
        filterLeftTicket: c.filterLeftTicket ? 1 : 0,
        filterSameTrain: c.filterSameTrain ? 1 : 0,
        filterStartStation: c.fmStations,
        filterEndStation: c.toStations,
        filterStartHour: c.filterStartHour,
        filterEndHour: c.filterEndHour,
        filterTransferTime: c.transferTime,
        filterStartTime: c.fromTime,
        sortType: c.sortType
      }, "top" != this.data.position && (D.hxListFilter = JSON.parse(JSON.stringify(this.data.filter))), k = 3 == this.data.type ? "HX-1" : 10 == this.data.type ? N.partnerIdBus : N.partnerId;
      var l = Object.assign(s, {
        isTicket: !0,
        partnerId: 3 == this.data.type ? "HX-1" : k,
        sign: w.sign("searchTransferPlan" + f, k),
        timestamp: f,
        refId: N.queryRefId[k],
        transferType: ["TF", "TT", "TTT", "TB", "FT", "BT", "FF", "AF", "FA", "BB", "F", "TD", "DT"],
        thirdTrainPlan: !0,
        changeNewBusUrl: !0
      });
      if (9 == this.data.type && (l.transferType = ["TT", "TTT"]), (99 == this.data.type || 11 == this.data.type) && (l.needNearStationPlan = !0), 11 == this.data.type && (l.sceneCode = "010005", l.transferType = ["TF", "TT", "TTT", "TB", "FT", "BT", "FF", "AF", "FA", "BB", "TD", "DT"]), "train_useCar" == (this.data.urlOptions || {}).storageArgKey) {
        var d = v.getStorage("train_useCar") || {},
          m = d.userCar || {},
          h = d.freePromotion || {};
        1 == d.type ? l.transferType.push("HT") : l.transferType.push("TH"), l.location = {
          address: m.startAddressDetail || m.endAddressDetail,
          shortAddress: m.startAddress || m.endAddress,
          lng: m.startLongitude || m.endLongitude,
          lat: m.startLatitude || m.endLatitude,
          type: 1 == d.type ? "FROM" : "TO"
        }, l.hitchSku = h.skuCode, this.setData({
          freePromotion: h
        })
      }
      l.abList = this.data.abList || {}, l.fromscene = D.globalData.scene || "", l.fromwallet = D.globalData.wallet || "", l.traceId = T.getStore("tTraceId") || u.default.uuid(), l.isGdc = 1 == (this.data.urlOptions || {}).onlyHighRail, l.isStu = 1 == (this.data.urlOptions || {}).stu, this.data.activtyCode && (l.activityCode = this.data.activtyCode, l.planCode = "010001"), "11" == this.data.type ? l.frontCaller = "dLineTabBottom" : "1" == this.data.fromType && (l.frontCaller = "top" == this.data.position ? "dLineTabTop" : "dLineTabBottom"), "sortFilter" === t && this.planUniqueId && (l.planUniqueId = this.planUniqueId);
      var p = Date.now();
      this.__requestComplete = !1;
      var y = this.data.isNewQuery ? "apiPost" : 3 == this.data.type ? "apiGet" : "apiPost",
        g = 3 == this.data.type ? this.data.isNewQuery ? F.train.querySimplePlanByCM : F.train.queryCustomerTransfer : this.data.isNewQuery ? F.train.querySimplePlan : F.train.queryTransfer,
        S = g.split("/") || [],
        C = S.length,
        I = 3 != this.data.type || this.data.isNewQuery ? w.setPostParam(l) : {
          param: w.setParam(l)
        };
      this.triggerEvent("setTransferListLoaded", !1), this.lastTransferReq = u.default.uuid(), this.data.forderid && (I.filterType = 1);
      var b = "dLineTabBottom" === I.frontCaller && this.getBottomAndTabCache(I, t) || !1;
      x.intelligenSearch(I, "intelligen_travel", "trainListBottom", {
        dataSign: this.lastTransferReq,
        reqMethode: y,
        reqApi: S[C - 1],
        _cacheData: b
      }).then((function(i) {
        a.triggerEvent("setTransferListLoaded", !0);
        var n = !!i,
          o = (i || {}).dataSign || "";
        (!o || o === a.lastTransferReq || b) && (1 == a.data.fromType && p && v.pushEvent("hxRequestTiming", Date.now() - p + "毫秒"), 11 == a.data.type && x.localStore.set("cacheTransferData", {
          isOk: n,
          res: i
        }), "dLineTabBottom" !== I.frontCaller || b || a.setBottomAndTabCache(I, i), a.handleLabel(i), a.handleResData(n, i, t, e, r), a.__requestComplete = !0, a.data.isNewQuickFilter ? a.syncCopyFastScreenTags(a.data.tags || []) : a.syncFastScreen(a.data.currentFilterType))
      }), {
        header: {
          "Content-Type": "application/json"
        },
        showLoading: !1
      })
    },
    getBottomAndTabCachekey: function(t) {
      var e = {
        date: (t = t || {}).date,
        openId: t.openId,
        unionId: t.unionId,
        memberId: t.memberId,
        from: t.from,
        to: t.to,
        fromDataType: t.fromDataType,
        toDataType: t.toDataType,
        fromId: t.fromId,
        toId: t.toId,
        fromStationType: t.fromStationType,
        toStationType: t.toStationType,
        frontCaller: t.frontCaller,
        isGdc: t.isGdc,
        isStu: t.isStu,
        chooseSortParam: t.chooseSortParam
      };
      return h.md5(JSON.stringify(e))
    },
    setBottomAndTabCache: function(t, e) {
      var a = this.getBottomAndTabCachekey(t),
        r = x.localStore.get("transfer_data_request_key");
      r && x.localStore.remove("transfer_data_" + r), x.localStore.set("transfer_data_request_key", a), x.localStore.set("transfer_data_" + a, e)
    },
    getBottomAndTabCache: function(t, e) {
      if ("reQueryTran" == e) {
        var a = x.localStore.get("transfer_data_request_key");
        return a && (x.localStore.remove("transfer_data_" + a), x.localStore.remove("transfer_data_request_key")), null
      }
      var r = this.getBottomAndTabCachekey(t);
      return x.localStore.get("transfer_data_" + r) || null
    },
    handleLabel: function(t) {
      if (t && t.data && t.data.result && t.data.result.transfers && t.data.result.transfers.length)
        for (var e = t.data.result.transfers, a = 0; a < e.length; a++)
          if (e[a].labelWithDesc && e[a].labelWithDesc.length && e[a].labelWithDesc[0].newTagLogic) {
            var r = e[a].labelWithDesc,
              i = r.filter((function(t) {
                return 3 != t.tagType
              }));
            i.length && (i[i.length - 1].isLast = !0);
            var n = r.filter((function(t) {
              return 3 == t.tagType
            }));
            e[a].labelWithDesc = i.concat(n)
          }
    },
    handleResData: function(t, e, a, i) {
      var n = this,
        o = this,
        f = (e || {}).dataSign || "";
      if (this.data.listCacheLength, this.setData({
          hasLoading: !0
        }), t && e.data && "0000" == e.data.code && e.data.result) {
        var c = e.data.result;
        this.planUniqueId = c.planUniqueId, "010001" == c.sceneCode && this.data.maxTransferNumber && this.setData({
          maxTransfers: this.data.maxTransferNumber || 60
        });
        var l = (v.shortObj(e, "data.result.tags", []) || []).map((function(t) {
          return t && t.extInfo && !0 === t.extInfo.defaultSelected ? Object.assign({}, t, {
            _selected: !0
          }) : t
        }));
        if (this.setData({
            maxTransfers: 999999
          }), this.setData({
            onlyThreeSegPlan: c.onlyThreeSegPlan,
            tailValue: c.tailValue || "抢",
            "requestParam.sceneCode": c.sceneCode,
            "requestParam.planCode": c.planCode,
            fastFilterList: c.typeFilterOptions || [],
            tags: l
          }), this.initQuickFilterAB(this.data.quickFilterAB), (c.typeFilterOptions || []).length) {
          var u = c.typeFilterOptions.map((function(t) {
            return {
              filterName: t.title,
              minPrice: t.minPrice,
              minTime: t.timeLabel,
              trainsNum: t.count
            }
          }));
          v.pushEvent("hx-performance-filter-show", {
            from: this.data.requestParam.from,
            to: this.data.requestParam.to,
            fromDate: this.data.requestParam.chooseDay,
            filterList: u
          })
        }
        11 == this.data.type && this.setData({
          maxTransfers: 999
        }), (-1 != [3, 4, 5, 7].indexOf(1 * this.data.type) || (c.flag || "").indexOf("redoRecommendPro") > -1) && this.setData({
          maxTransfers: 999999
        }), "top" === this.data.position && (this.setData({
          maxTransfers: this.data.hxTopListNum,
          unFiltersHXTopData: JSON.parse(JSON.stringify(e))
        }), c.transfers = this.handleFilterHXTopListData(c.transfers), this.setTransterTopShowPoint(1, c.transfers));
        var d = void 0;
        if (c.transfers) this._transferRequestId = c.requestId || "", d = c.transfers;
        else {
          var m = c.trains,
            h = c.trainsFlights,
            p = c.trainsBus;
          d = (m || []).concat(h || []).concat(p || [])
        }
        if (d && d.length < 1) return this.resetRender(), o.triggerEvent("setNoTransfer"), void o.setData({
          transferLoading: !1,
          isNoResult: !0
        });
        o.triggerEvent("setTransfer", !0);
        var T = function(t) {
          var e = function(t) {
            var e = !1,
              a = [],
              r = 0;
            t.transferDtos.map((function(t) {
              t.isYuYue && (r += 1), a.push(t.tickets || t.ticket)
            })), 1 == r && 2 == t.transferDtos.length && v.pushEvent("hx-performance-sale-show", {
              from: o.data.requestParam.from,
              to: o.data.requestParam.to,
              fromDate: o.data.requestParam.date
            }), a.map((function(t) {
              for (var a in t)(t.seats > 0 || t[a].seats > 0) && (e = !0)
            })), t.bookState = e ? "1" : "0"
          };
          if ("TT" == t.transferType || "T" == t.transferType)
            if (t.isYs) "1" == t.isYs ? t.bookState = "1"(t.transferDtos || []).map((function(t) {
              ("2" == t.saleFlag || "3" == t.saleFlag) && (t.isYuYue = !0)
            })) : e(t);
            else {
              var a = "2";
              (t.transferDtos || []).map((function(t) {
                ("2" == t.saleFlag || "3" == t.saleFlag) && (a = "1", t.isYuYue = !0)
              })), t.isYs = a, e(t)
            }
          else t.bookState = "1"
        };
        this.data.isNewQuery && d.forEach((function(t, e) {
          T(t)
        }));
        var y = 0,
          g = !1;
        if (!this.data.isNewQuery && d.forEach((function(t, e) {
            if (t.transferDtos || (t.transferDtos = t.transferTransDtos), t.labelWithDesc = t.labelWithDesc || [], t.labelWithDesc.length > 0 && (t.labelWithDesc = t.labelWithDesc.filter((function(t) {
                return "夜间出票" != t.name
              }))), "T" == t.transferType) {
              var a = "",
                r = t.transferDtos[0];
              "TDN" == t.typeCode ? a = Number(r.trainDate.slice(4, 6)) + "月" + Number(r.trainDate.slice(-2)) + "日出发 " + r.trainNo : "TSN" == t.typeCode && (a = t.fromCity && t.fromCity.slice(0, -1) + "出发 " + r.trainNo), a && t.labelWithDesc.push({
                desc: "",
                name: a,
                type: t.typeCode
              })
            }
            t.sortId = y++, T(t), "TTT" === t.transferType && (g = !0)
          })), g) {
          var S = this.data.requestParam;
          this.cLPointZZ("sanchengzhongzhuan-show", "", JSON.stringify({
            startcity: v.getCurrentPageArgs("fromCityName"),
            endcity: v.getCurrentPageArgs("toCityName"),
            startstation: S.from,
            endstation: S.to,
            startdatetime: S.date,
            plancode: S.sceneCode
          }))
        }
        if (o.setData({
            isNoResult: !1
          }), d = JSON.parse(JSON.stringify(d)), this.redoRecommend = (c.flag || "").indexOf("redoRecommend") > -1, (c.flag || "").indexOf("redoRecommendPro") > -1 && (this.redoRecommendProFlag = !0, this.redoRecommend = !1), (c.flag || "").indexOf("filterCity") > -1 && 10 != this.data.type && (d = d.filter((function(t) {
            return !t.nearStationPlan
          })).slice(0, 10), this.filterCityFlag = !0, !this.reQueryFlag)) {
          var C = parseInt(this.data.maxTransfers / 10);
          C > 100 && (C = 100), this.reQueryFlag = new Array(C).fill(!0)
        }
        this.outputCityIdList = c.outputCityIdList, a && "string" == typeof a && "replacePlan" == a ? o.transfersArr = (o.transfersArr || []).slice(0, o.replaceLength).concat(d) : !a || "string" != typeof a || "filterCity" != a && "redoRecommendPro" != a ? o.transfersArr = d : (o.transfersArr = (o.transfersArr || []).concat(d), "filterCity" == a && (this.reQueryFlag[this.reQueryFlagNum] = !1));
        var I = [],
          b = {};
        o.transfersArr.forEach((function(t, e) {
          b[t.itemId] || (I.push(t), b[t.itemId] = t)
        })), o.transfersArr = I, console.log("parseData start", f), o.parseData(f), this.source = c.source || "", o.setData({
          transferFilter: c.chooseSortParam || "",
          sceneCode: c.sceneCode || "",
          planRequestId: c.requestId || "",
          trainCountByHour: c.trainCountByHour || [11, 12, 18, 20, 22, 30, 30, 32, 38, 40, 44, 42, 40, 36, 32, 28, 22, 16, 18, 20, 24, 30, 18, 10]
        });
        var N = "1" == c.chooseFilter,
          x = ["topFilter", "init", "refresh"].includes((this.data.trainsInfo || {}).filterFrom);
        N && !x && wx.showToast({
          title: "筛选无结果，为您显示所有方案",
          icon: "none",
          mask: !0
        });
        var F = this.data.type;
        this.setData({
          filterShow: !F && "010001" === c.sceneCode || 7 == F || 11 == F || 12 == F
        });
        var w = c.fromTrainStationName || [],
          k = c.toTrainStationName || [],
          P = c.transferCitieSet || [];
        N && Object.assign(D.hxListFilter || {}, {
          transferCity: [],
          onlySameTransfer: !1,
          onlyHighRail: !1,
          filterLeftTicket: !1,
          filterSameTrain: !1,
          fmStations: [],
          toStations: [],
          filterStartHour: [],
          fromTime: [],
          filterEndHour: [],
          transferTime: []
        });
        var L = this.data.requestParam;
        if (this.isInitFilterFn()) {
          var q = [].concat(r(D.initFilterInfo.fs || []), r(w)),
            A = {},
            O = [],
            _ = !0,
            B = !1,
            R = void 0;
          try {
            for (var E, j = q[Symbol.iterator](); !(_ = (E = j.next()).done); _ = !0) {
              var H = E.value,
                z = "object" === (void 0 === H ? "undefined" : s(H)) && null !== H && (H.shortName || H.realName) || H;
              z && !A[z] && (A[z] = !0, O.push(H))
            }
          } catch (t) {
            B = !0, R = t
          } finally {
            try {
              !_ && j.return && j.return()
            } finally {
              if (B) throw R
            }
          }
          D.initFilterInfo.fs = O;
          var M = [].concat(r(D.initFilterInfo.ts || []), r(k)),
            Q = {},
            J = [],
            Y = !0,
            U = !1,
            X = void 0;
          try {
            for (var W, Z = M[Symbol.iterator](); !(Y = (W = Z.next()).done); Y = !0) {
              var G = W.value,
                V = "object" === (void 0 === G ? "undefined" : s(G)) && null !== G && (G.shortName || G.realName) || G;
              V && !Q[V] && (Q[V] = !0, J.push(G))
            }
          } catch (t) {
            U = !0, X = t
          } finally {
            try {
              !Y && Z.return && Z.return()
            } finally {
              if (U) throw X
            }
          }
          D.initFilterInfo.ts = J, D.initFilterInfo.trs = Array.from(new Set([].concat(r(D.initFilterInfo.trs || []), r(P))))
        } else D.initFilterInfo = {
          fs: w,
          ts: k,
          trs: P,
          trsTime: this.data.transferTime,
          from: L.from,
          to: L.to
        };
        var K = D.initFilterInfo,
          $ = {
            fs: K.fs,
            ts: K.ts,
            trs: K.trs,
            trsTime: K.trsTime
          };
        this.data.noFilter ? this.initCopyFilter($) : this.initNewFilter($)
      } else if (e && e.data && a && "string" == typeof a && "filterCity" == a) {
        var tt = e.data.result;
        tt && tt.outputCityIdList && tt.outputCityIdList.length > 0 && (this.outputCityIdList = tt.outputCityIdList)
      } else this.resetRender(), o.triggerEvent("setNoTransfer"), this.setData({
        isNoResult: !0
      });
      this.data.isNoResult && 5 == this.data.tabIndex && v.pushEvent("transfer-tab-noresult-show", {
        from: this.data.requestParam.from,
        to: this.data.requestParam.to,
        date: this.data.requestParam.date
      }), a && "function" == typeof a && a(t && e.data && "0000" == e.data.code && e.data.result && e.data.result.transfers ? "1" : ""), o.setData({
        transferLoading: !1,
        moreLoadingFlag: !1,
        currentItemId: ((D.globalData || {}).hxData || {}).currentItemId || ""
      }), o.hasTransfers(), 9 == this.data.type && o.triggerTrainEvent(1), this.tofilterDataProcess(), console.log("handleResData last", f), this.getDiscountTagsData().then((function() {
        var t = 1 === n.data.tabIndex && "top" === n.data.position ? n.data.transfers : n.transfers;
        n.trackShowTransfersByDiscount(t)
      }))
    },
    initCopyFilter: function(t) {
      this.triggerEvent("copyFilterInit", t || "")
    },
    initNewFilter: function(t) {
      var e = this,
        a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      this.newFilter || (this.newFilter = this.selectComponent("#newFilter")), this.newFilter ? this.newFilter.init(t) : 5 > a ? setTimeout((function() {
        e.initNewFilter(t, a + 1)
      }), 300) : console.warn("initNewFilter: 达到最大重试次数(5次)，newFilter 仍未初始化")
    },
    isInitFilterFn: function() {
      var t = D.initFilterInfo;
      if (!t) return !1;
      var e = this.data.requestParam;
      return e.from == t.from && e.to == t.to
    },
    initFastScreen: function() {
      var t = this,
        e = this.selectComponent("#fastScreen");
      if (e) {
        var a = "";
        this.data.length_transfers_nearStationPlan > 0 && (a = " >>> .nearMoreClass");
        var r = {
          tabIndex: 11 == this.data.type ? 5 : 1,
          component: e,
          innerSelector: a,
          resetTransShowNear: !0
        };
        e.setData({
          list: [],
          hasOnlyNear: this.data.hasOnlyNear
        }, (function() {
          t.triggerEvent("setScrollObserver", r)
        })), setTimeout((function() {
          t.createSelectorQuery().select("#hx-directTrainList >>> .hh-filter-list").boundingClientRect((function(e) {
            var a = (e || {}).height;
            a && (t.setData({
              hhfiltertopHeight: a
            }), t.triggerEvent("setScrollObserver", r))
          })).exec()
        }), 30)
      }
    },
    parseData: function(t) {
      var e = this,
        a = JSON.parse(JSON.stringify(this.transfersArr || [])),
        r = a.filter((function(t) {
          return t && ("1" == t.isYs || "1" == t.bookState)
        }));
      0 === r.length && (r = a), r.forEach((function(t) {
        if ("1" !== t.v_type) {
          if (!e.data.isNewQuery) {
            var a = (t.labelWithDesc || []).find((function(t) {
                return "同车换乘" === t.name
              })) || (t.newLabelWithDesc || []).find((function(t) {
                return "同车换座" === t.name
              })),
              r = a ? "经停" : "换乘";
            t.isTongCheLabel = !!a, t.waitTimeStr = r + x.formatTime(60 * t.waitTime, "时", "分"), t.totalTimeStr = (t.transferType.length > 1 ? "全程" : "") + x.formatTime(60 * t.totalTime, "时", "分"), e.cityNames = [t.fromCity, t.toCity], t.fromCity && (t.fromCity = t.fromCity.replace(/市$/, ""), t.toCity = t.toCity.replace(/市$/, ""));
            var i = t.transferDtos[0],
              n = t.transferDtos[1],
              s = t.transferDtos[2];
            i.recSeatType = t.firRecSeatType || "", i.fromTime = i.fromTime || i.flyOffTime.slice(-8, -3), i.toTime = i.toTime || i.arrivalTime.slice(-8, -3), i.addDay = x.countMToDayText(i.fromTime, i.runTimeSpan), n && (n.recSeatType = t.secRecSeatType || "", n.fromTime = n.fromTime || n.flyOffTime.slice(-8, -3), n.toTime = n.toTime || n.arrivalTime.slice(-8, -3), n.addDay = x.countMToDayText(n.fromTime, n.runTimeSpan)), s && (s.recSeatType = t.thirdRecSeatType || "", s.fromTime = s.fromTime || s.flyOffTime.slice(-8, -3), s.toTime = s.toTime || s.arrivalTime.slice(-8, -3), s.addDay = x.countMToDayText(s.fromTime, s.runTimeSpan))
          }
          var f = t.transferType;
          t.transferStation = t.transferDtos[0].toStation || t.transferDtos[0].arriveAirportShortName, t.showFullName1 = !1, "FF" == f || "F" == f || (t.isDifferentStation ? "2" != t.isDifferentStation : t.transferDtos[0].toStation == t.transferDtos[1].fromStation) && t.transferDtos[0].arriveAirportShortName == t.transferDtos[1].originAirportShortName || (t.transferStation2 = t.transferDtos[1].fromStation || t.transferDtos[1].originAirportShortName, t.showFullName2 = !1), "TTT" == f && (t.transferStation3 = t.transferDtos[1].toStation), t.sameTrainPlan && "TTT" === t.typeCode && t.transferDtos && t.transferDtos.length > 1 && (t.transferStation2 = t.transferDtos && t.transferDtos.length > 1 ? t.transferDtos[1].toStation : ""), ("TF" == f || "FF" == f) && (t.transferDtos[1].toTime = t.transferDtos[1].toTime || C.formatDate(x.replaceDate(t.transferDtos[1].arrivalTime), "hh:mm")), e.data.isNewQuery || (t.fromTime && (t.day = x.countMToDayText(t.fromTime, t.totalTime)), t.transferDtos.forEach((function(t, e) {
            t.transferType = f[e], "A" == t.transferType && (t.coachNo2 = (t.coachNo || "").replace(/\,/g, "@@"), t.coachNo = "机场大巴"), "T" === t.transferType ? t.transferTypeLabel = t.trainClass && "GDC".indexOf(t.trainClass) >= 0 ? "动车" : "普快" : t.transferTypeLabel = A[t.transferType] || "";
            var a = [];
            if (t.recSeat) a = [t.recSeat];
            else {
              var r = t.tickets || t.cabins || t.busTickets;
              if (r instanceof Array) a = r;
              else
                for (var i in r) r[i] && a.push(r[i]);
              t.recSeat || a.sort((function(t, e) {
                var a = 1 * (t.price || t.thManPrice) - 1 * (e.price || e.thManPrice);
                return 0 === a && "无座" === t.seatName && (a = 1), 0 === a && "无座" === e.seatName && (a = -1), a
              }))
            }
            if (a.length > 0) {
              t.mLp = "F" == t.transferType ? [a[0]] : a;
              var n = !0,
                s = !1,
                c = void 0;
              try {
                for (var l, u = a.entries()[Symbol.iterator](); !(n = (l = u.next()).done); n = !0) {
                  var d = o(l.value, 2),
                    m = d[0],
                    h = d[1];
                  h.roomDes && (h.brc ? h.roomStr = x.roomDesc[h.brc] : "F" === t.transferType ? function() {
                    var t = h.roomDes || "",
                      e = ["经济舱", "公务舱", "商务舱", "头等舱"].find((function(e) {
                        return t.includes(e)
                      }));
                    e && (h.roomStr = e)
                  }() : h.roomStr = h.roomDes.split("折")[1] || h.roomDes.split("折")[0]);
                  var p = h.ticketsNum || h.seats || h.ticketNum || 0;
                  if (t.recSeat) t.ticket = h;
                  else if (t.recSeatType)(t.recSeatType == h.seatName || t.recSeatType == h.seatType && "H" == t.trafficType) && (t.ticket = h);
                  else {
                    if (p > 0 || "A" === p) {
                      t.ticket = h;
                      break
                    }
                    m === a.length - 1 && (t.ticket = h)
                  }
                }
              } catch (t) {
                s = !0, c = t
              } finally {
                try {
                  !n && u.return && u.return()
                } finally {
                  if (s) throw c
                }
              }
              t.mLp = a.slice(0, 4), t.mLp && t.mLp.length > 1 && "F" == t.transferType && (t.mLp = [t.mLp[0]])
            } else t.mLp = a || [], t.ticket = {}
          })))
        }
      })), 9 == this.data.type && (r = (r || []).slice(0, 1));
      var i = r.filter((function(t) {
          return !t.nearStationPlan
        })),
        n = r.filter((function(t) {
          return t.nearStationPlan
        })),
        s = i.length,
        f = n.length;
      i = i.slice(0, this.data.maxTransfers), n = n.slice(0, this.data.maxTransfers), this.transfers = i;
      var c = this.data.isNewQuery ? this.transfers : x.getShowData(this.transfers);
      this.setData({
        showMore: (!this.data.type || 2 == this.data.type || 10 == this.data.type) && (s > this.data.maxTransfers || this.filterCityFlag && s == this.data.maxTransfers),
        transfers: c,
        transfers_nearStationPlan: this.data.isNewQuery ? n : x.getShowNearData(n),
        length_transfers_nonearStationPlan: s,
        length_transfers_nearStationPlan: f,
        initLen: this.data.initLen ? this.data.initLen : s + f,
        curPlanLen: s + f,
        hasOnlyNear: !s && f
      }, (function() {
        e.calStaticExposure(), e.data.maxTransfers > 30 && 0 == e.data.exposurePlanList.length && e.traceExposure(999999 == e.data.maxTransfers ? 4 : 3), e.initFastScreen(), e.setData({
          fastScreenLoaded: !0
        }), e.triggerEvent("setShowFilter", e.data.initLen >= 4)
      })), this.triggerEvent("setTransFilters", s)
    },
    doFastFilter: function(t) {
      var e = (t || {}).detail || {},
        a = e.item,
        r = (e.index, a.transferTypes || []);
      this.setData({
        currentFilterType: r
      }), this.syncFastScreen(r, !0), v.pushEvent("hx-performance-filter-click", {
        from: this.data.requestParam.from,
        to: this.data.requestParam.to,
        fromDate: this.data.requestParam.chooseDay,
        filterName: a.title,
        minPrice: a.minPrice,
        minTime: a.timeLabel
      }), this.scrollHhTop()
    },
    syncFastScreen: function(t, e) {
      var a = getCurrentPages(),
        r = a[a.length - 1] || {},
        n = this.selectComponent("#fastScreen"),
        o = i(r),
        s = (n && n.data.filterList || []).findIndex((function(e) {
          return (e.transferTypes || []).join(",") == t.join(",")
        }));
      n && n.setData({
        curentIndex: -1 == s ? 0 : s
      }), o && o.setData({
        curentIndex: -1 == s ? 0 : s
      }), e && (o && o.setData({
        hideCopy: !0
      }), this.clearHideCopy && clearTimeout(this.clearHideCopy), this.clearHideCopy = setTimeout((function() {
        o && o.setData({
          hideCopy: !1
        })
      }), 300)), -1 == s && this.setData({
        currentFilterType: []
      })
    },
    handleTrainParam: function(t) {
      var e = t.cabins[0] || {};
      return {
        StartStation: t.fromStationName,
        EndStation: t.toStationName,
        DepartureDate: t.trainDate,
        TrainNumber: t.trainNo,
        Seat: e.seatName,
        TakeTime: t.runTimeSpan,
        TicketNum: e.seats,
        Price: e.price,
        StartTime: t.fromTime,
        EndTime: t.toTime,
        StartStationPy: t.fromStationCode,
        EndStationPy: t.toStationCode,
        Days: t.spanDays,
        TrainType: t.trainClass,
        TransferType: t.transferType
      }
    },
    getSessionId: function() {
      return "xxxxxxxx-xxxx-xxxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(t) {
        var e = (new Date).getTime(),
          a = (e + 16 * Math.random()) % 16 | 0;
        return e = Math.floor(e / 16), ("x" === t ? a : 3 & a | 8).toString(16)
      }))
    },
    getCityJ: function(t) {
      return t.trim().replace(/市$/g, "")
    },
    getIsNoToAuth: function() {
      var t = q.brand,
        e = [];
      try {
        e = this.data.abOtherDataList["20210610-getAuthPhoneBrand"].brands
      } catch (t) {}
      return this.h5HasUserInfo && -1 == e.indexOf(t)
    },
    singleT: function(t, e) {
      var a = t.transferDtos[0],
        r = "TSN" == t.typeCode ? "1021517995" : "TDN" == t.typeCode ? "1021634546" : this.data.qid,
        i = "https://wx.17u.cn/vongfong" + ("1" === N.env ? 2 == N.stageEnv ? "test2" : "test" : "") + "/wxmp/#/oneTrainBooking?from=" + a.fromStation + "&to=" + a.toStation + "&trainNo=" + a.trainNo + "&date=" + a.trainDate + "&time=" + a.fromTime + "&refid=" + r + "&traceLabelParam=" + JSON.stringify(e) + "&source=" + this.source + "&itemid=" + t.itemId + "&tid=" + t.transferPlanId;
      i += "&queryFromStation=" + (itemInfo.firstQueryFromStation || "") + "&queryFromStation=" + (itemInfo.secondQueryFromStation || "") + "&queryToStation=" + (itemInfo.firstQueryToStation || "") + "&queryToStation=" + (itemInfo.secondQueryToStation || ""), i += "&cdatetime=" + (new Date).getTime(), i += "&fromscene=" + D.globalData.scene || "", i += "&fromwallet=" + D.globalData.wallet || "";
      var n = x.wrapLink(i, this.getIsNoToAuth());
      wx.navigateTo({
        url: n
      })
    },
    singleF: function(t) {
      var e = t.transferDtos[0],
        a = S.format(e.flyOffTime, "yyyy-MM-dd"),
        r = "/page/flight/order/views/vbook1_5/vbook1_5?tt=1&dcn=" + e.originAirportShortName + "&acn=" + e.arriveAirportShortName + "&dcc=" + t.fromFlightCityCode + "&dac=" + t.firstFromStationCode + "&acc=" + t.toFlightCityCode + "&aac=" + t.firstToStationCode + "&dd=" + a + "&fn=" + e.flightNo + "&pt=0&refid=924740652&cabin=0&fromout=1&pagefrom=TRAIN";
      this.ev("xcx0017", "飞机直达_" + t.fromCity + "_" + t.toCity + "_" + e.flyOffTime.split(" ")[0].replace(/-/g, "") + "_" + e.flightNo + "_" + e.ticket.roomDes + "_" + e.ticket.sysManTicketPrice + "_跳转", "click", "huochezzfanganchajian"), wx.navigateTo({
        url: r
      })
    },
    getCityInfo: function(t) {
      if (t) {
        if ("TB" === t.transferType || "BT" === t.transferType) return {
          fcId1: t.fromCityId,
          fcId2: t.transferCityId,
          tcId1: t.transferCityId,
          tcId2: t.toCityId
        };
        if ("TTT" === t.transferType) {
          var e = t.transferDtos || [];
          if (!e.length || e.length < 3) return;
          return {
            fcId1: e[0].fromCityId,
            fcId2: e[1].fromCityId,
            fcId3: e[2].fromCityId,
            tcId1: e[0].toCityId,
            tcId2: e[1].toCityId,
            tcId3: e[2].toCityId
          }
        }
        if (["TT", "TF", "FT"].includes(t.transferType)) {
          var a = t.transferDtos || [];
          if (!a.length || a.length < 2) return;
          return {
            fcId1: a[0].fromCityId,
            fcId2: a[0].transferCityId,
            tcId1: a[0].transferCityId,
            tcId2: a[0].toCityId
          }
        }
      }
    },
    dealJump: function(e, r) {
      var i = this;
      return a(t().mark((function n() {
        var o, s, f, c, l, u, d, m, h, p, T, y, g, S, I, N, w, k, P, L, q, A, O, _, B, R, E, j, H, z, M, Q, J, Y, U, X, W, Z, G, V, K, $, tt, et, at, rt, it, nt, ot, st, ft, ct;
        return t().wrap((function(n) {
          for (;;) switch (n.prev = n.next) {
            case 0:
              o = i, s = e.item || {}, f = s.transferPlanId, c = e.index, l = {}, (c > b || 999999 == i.data.maxTransfers) && (c -= 1), u = i.data.urlOptions || {}, u.refId, d = i.data.hxDiscountTags || {}, f && s.transferDtos && (m = s.transferDtos[0], h = s.transferDtos[1], l = {
                planid: f,
                itemId: s.itemId,
                action: "click",
                rankIndex: c,
                transferType: s.transferType,
                fromCityId: m.fromCityId || "",
                toCityId: m.toCityId || "",
                transferCityId: m.transferCityId || "",
                firstFromStationCode: m.fromStationCode || "",
                firstToStationCode: m.toStationCode || "",
                secondFromStationCode: h && h.fromStationCode || "",
                secondToStationCode: h && h.toStationCode || ""
              }, "TTT" == s.transferType && (p = s.transferDtos[2], l.secondTransferCityId = s.secondTransferCityId, l.thirdFromStationCode = p && p.fromStationCode || "", l.thirdToStationCode = p && p.toStationCode || ""), x.calLabel([l]));
              try {
                (T = JSON.parse(i.source)).planId = encodeURIComponent(f), T.itemId = encodeURIComponent((s || {}).itemId), T.rankIndex = c, T.platId = (i.data.requestParam || {}).platId, T.plansTotal = (i.transfers || {}).length, i.source = JSON.stringify(T)
              } catch (t) {}
              y = e.flag, e.index, g = "", !1, S = i.data.requestParam, I = S.sceneCode || "", N = S.planCode || "", w = F.transferUrlRoot, k = F.transferUrlNew, P = void 0, 10 == i.data.type && (P = 379385992), 11 == i.data.type && (P = 560635536), 12 == i.data.type && (P = 560635560, s && "TT" == s.transferType && (L = s.transferDtos[0], q = s.transferDtos[1], L.trainNo && L.trainNo == q.trainNo && (P = 560635552))), P && i.setData({
                qid: P
              }), s && ("1" == s.bookState && "1" != s.v_type || "1" == s.isYs) ? (A = s.transferType, O = s.resourceType, _ = void 0, B = void 0, R = void 0, E = void 0, j = void 0, H = void 0, z = void 0, M = void 0, Q = void 0, J = void 0, Y = void 0, U = void 0, X = void 0, W = void 0, Z = void 0, G = void 0, "F" !== A && "T" !== A && (_ = s.transferDtos[0], B = s.transferDtos[1], E = s.transferDtos[0], j = s.transferDtos[1], M = JSON.stringify([s.transferDtos[0].runTimeSpan, s.transferDtos[1].runTimeSpan]), Q = JSON.stringify([s.transferDtos[0].addDay, s.transferDtos[1].addDay]), J = [E.fromStation || E.originAirportShortName, E.toStation || E.arriveAirportShortName, j.fromStation || j.originAirportShortName, j.toStation || j.arriveAirportShortName], Y = [E.fromTime, E.toTime, j.fromTime, j.toTime], U = [E.fromCityId || "", E.toCityId || "", E.transferCityId || "", E.fromStationCode || "", E.toStationCode || "", j.fromStationCode || "", j.toStationCode || ""], z = [s.fromCity, s.transferCity, s.toCity], "TTT" == A && (R = s.transferDtos[2], H = s.transferDtos[2], M = JSON.stringify([s.transferDtos[0].runTimeSpan, s.transferDtos[1].runTimeSpan, s.transferDtos[2].runTimeSpan]), Q = JSON.stringify([s.transferDtos[0].addDay, s.transferDtos[1].addDay, s.transferDtos[2].addDay]), J.push(H.fromStation), J.push(H.toStation), U.push(H.fromStationCode || ""), U.push(H.toStationCode || ""), Y.push(H.fromTime), Y.push(H.toTime), z = [s.fromCity, s.transferCity, s.secondTransferCity, s.toCity]), X = [E.airCompanyCode, j.airCompanyCode], W = [E.flyOffTime, j.flyOffTime], Z = "&cities=" + z.join("&cities=") + "&refId=" + o.data.qid + "&at=" + s.totalTime + "&tt=" + s.waitTime + "&sceneCode=" + I + "&planCode=" + N + "&transferType=" + A + "&itemId=" + encodeURIComponent(s.itemId || "") + "&dataResource=" + (s.dataResource || "") + "&source=" + (o.source || "") + "&experimentInfo=" + (s.experimentInfo || "") + o.data.activtyCode + "&pl=" + J.join("&pl=") + "&ti=" + Y.join("&ti=") + "&cityCode=" + JSON.stringify(U) + "&cdatetime=" + (new Date).getTime() + "&queryFromStation=" + (s.firstQueryFromStation || "") + "&queryFromStation=" + (s.secondQueryFromStation || "") + "&queryToStation=" + (s.firstQueryToStation || "") + "&queryToStation=" + (s.secondQueryToStation || "") + "&fromscene=" + (D.globalData.scene || "") + "&subType=" + s.subType + "&fromwallet=" + (D.globalData.wallet || ""), G = "&cities=" + JSON.stringify(z) + "&refId=" + (o.data.forderid ? o.data.refId : "TF" == A || "FT" == A ? "1849820606" : o.data.qid) + "&at=" + s.totalTime + "&tt=" + s.waitTime + "&sceneCode=" + I + "&planCode=" + (o.data.forderid ? "080008" : N) + "&transferType=" + A + "&planId=" + (s.transferPlanId || "") + "&itemId=" + encodeURIComponent(s.itemId || "") + "&dataResource=" + (s.dataResource || "") + "&experimentInfo=" + (s.experimentInfo || "") + o.data.activtyCode + "&pl=" + JSON.stringify(J) + "&ti=" + JSON.stringify(Y) + "&cityCode=" + JSON.stringify(U) + "&cdatetime=" + (new Date).getTime() + "&queryFromStation=" + (s.firstQueryFromStation || "") + "&queryFromStation=" + (s.secondQueryFromStation || "") + "&queryToStation=" + (s.firstQueryToStation || "") + "&queryToStation=" + (s.secondQueryToStation || "") + "&fromscene=" + (D.globalData.scene || "") + "&fromwallet=" + (D.globalData.wallet || "") + "&addDays=" + Q + "&runTimeSpans=" + M + "&fromSource=1&crossrequestid=" + o.data.planRequestId + "@" + s.itemId + "&forderid=" + o.data.forderid + "&subType=" + s.subType + "&tfDeduce=" + !(!s.extInfo && !{}.tfDeductPrice), console.log("=======================>itemInfo", s.transferDtos[0])), V = 0, s.transferDtos.map((function(t) {
                t.isYuYue && (V += 1)
              })), 1 == V && 2 == s.transferDtos.length && v.pushEvent("hx-performance-sale-click", {
                from: i.data.requestParam.from,
                to: i.data.requestParam.to,
                fromDate: i.data.requestParam.date
              }), "TT" == A || "TTT" == A ? (K = i.data.urlOptions.outRefid, $ = i.getCityInfo(s), i.getNowSysTime(function() {
                var e = a(t().mark((function e(a) {
                  var i, n, f, c, l, u;
                  return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return i = [s.fromStation, _.toStation, _.trainDate, _.trainNo, "1" == s.isYs ? _.presellTime : "", _.fromTime, _.recSeatType], n = [B.fromStation, B.toStation, B.trainDate, B.trainNo, "1" == s.isYs ? B.presellTime : "", B.fromTime, B.recSeatType], f = [], "TTT" == A && (f = [R.fromStation, R.toStation, R.trainDate, R.trainNo, "1" == s.isYs ? R.presellTime : "", R.fromTime, R.recSeatType]), "", o.ev2("click", {
                          refid: o.data.qid
                        }, "", "wx-lbytransfertablist-click"), k + "booking1?ts1=" + i.join("&ts1=") + "&ts2=" + n.join("&ts2=") + "&eticket=" + (r && r.canNightBook ? 1 : "") + "&ts1SaleFlag=" + _.saleFlag + "&ts2SaleFlag=" + B.saleFlag + Z, c = "ts1=" + JSON.stringify(i) + "&ts2=" + JSON.stringify(n) + "&ts3=" + JSON.stringify(f) + "&eticket=" + (r && r.canNightBook ? 1 : "") + "&ts1SaleFlag=" + _.saleFlag + "&ts2SaleFlag=" + B.saleFlag + "&ts1FromStationCode=" + _.fromStationCode + "&ts1ToStationCode=" + _.toStationCode + "&ts2FromStationCode=" + B.fromStationCode + "&ts2ToStationCode=" + B.toStationCode + "&ts3SaleFlag=" + ((R || {}).saleFlag || "") + "&ts3FromStationCode=" + ((R || {}).fromStationCode || "") + "&ts3ToStationCode=" + ((R || {}).toStationCode || "") + "&fromTrainType=" + (s.sameTrainPlan ? "1" : "0") + "&combinedSeatEntrance=" + o.handleEntrace() + "&outRefid=" + K + "&relateRecallInfoList=" + JSON.stringify(s.relateRecallInfoList || []) + "&directTrain=" + o.data.listCacheLength + G, (l = d[s.transferPlanId]) && l.maxDiscountAmount && (c += "&bk1MaxDiscountAmount=" + l.maxDiscountAmount), console.log("跳转页面参数", JSON.stringify(c)), $ && (u = JSON.stringify($), c += "&cityInfo=" + encodeURIComponent(u)), wx.navigateTo({
                          url: "/page/mergeTrain/wisdomtravel/book1_5/book1_5?" + c
                        }), t.abrupt("return");
                      case 14:
                      case "end":
                        return t.stop()
                    }
                  }), e, this)
                })));
                return function(t) {
                  return e.apply(this, arguments)
                }
              }())) : (tt = i.data.urlOptions.outRefid, et = i.getCityInfo(s), i.getNowSysTime(function() {
                var e = a(t().mark((function e(a) {
                  var r, i, n, f, c, u, d, m, h;
                  return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        if (r = void 0, i = void 0, "F" != A) {
                          t.next = 3;
                          break
                        }
                        return t.abrupt("return", o.singleF(s, l));
                      case 3:
                        if ("T" != A) {
                          t.next = 5;
                          break
                        }
                        return t.abrupt("return", o.singleT(s, l));
                      case 5:
                        if (n = s.transferDtos[0], f = s.transferDtos[1], "TB" == A || "BT" == A || "TD" == A || "DT" == A ? ("TB" !== A && "TD" !== A && (_ = s.transferDtos[1], B = s.transferDtos[0]), "TB" == A || "TD" == A ? (r = [n.fromStation, n.toStation, n.trainDate, n.trainNo, "1" == s.isYs ? _.presellTime : "", _.fromTime, n.recSeatType], i = [f.fromStation, f.toStation, f.busDate, f.coachNo, f.busTickets[0].price || "", f.scheduleNo, f.scheduleId, f.runTimeSpan, f.beginPlace, f.endPlace], "TD" == A && (i = [f.fromStation, f.toStation, f.busDate, f.busTransportType, f.fromTime, f.toTime, f.runTimeSpan, f.scheduleNo, f.busTickets[0].price || "", f.busTickets[0].ticketNum, f.coachNo2])) : (r = [n.fromStation, n.toStation, n.busDate, n.coachNo, n.busTickets[0].price || "", n.scheduleNo, n.scheduleId, n.runTimeSpan, n.beginPlace, n.endPlace], i = [f.fromStation, f.toStation, f.trainDate, f.trainNo, "1" == s.isYs ? _.presellTime : "", _.fromTime, f.recSeatType], "DT" == A && (r = [n.fromStation, n.toStation, n.busDate, n.busTransportType, n.fromTime, n.toTime, n.runTimeSpan, n.scheduleNo, n.busTickets[0].price || "", n.busTickets[0].ticketNum, n.coachNo2])), g = "?refid=367347836&refId=" + o.data.qid, _.firstPassbyCar && (g += "&firstPassbyCar=1"), B.secondPassbyCar && (g += "&secondPassbyCar=1")) : "TF" == A || "FT" == A ? ("TF" !== A && (_ = s.transferDtos[1], B = s.transferDtos[0]), "TF" == A ? (r = [n.fromStation, n.toStation, n.trainDate, n.trainNo, "1" == s.isYs ? _.presellTime : "", _.fromTime, n.recSeatType], i = [f.originAirportCode, f.arriveAirportCode, f.flyOffTime.split(" ")[0].replace(/-/g, ""), f.flightNo]) : (r = [n.originAirportCode, n.arriveAirportCode, n.flyOffTime.split(" ")[0].replace(/-/g, ""), n.flightNo], i = [f.fromStation, f.toStation, f.trainDate, f.trainNo, "1" == s.isYs ? _.presellTime : "", _.fromTime, f.recSeatType]), g = "?refid=367347859&refId=" + o.data.qid) : "FF" == A ? (g = "?refId=" + o.data.qid, r = [n.originAirportCode, n.arriveAirportCode, n.flyOffTime.split(" ")[0].replace(/-/g, ""), n.flightNo], i = [f.originAirportCode, f.arriveAirportCode, f.flyOffTime.split(" ")[0].replace(/-/g, ""), f.flightNo]) : "FA" == A ? (g = "?refId=" + o.data.qid, r = [n.originAirportCode, n.arriveAirportCode, n.flyOffTime.split(" ")[0].replace(/-/g, ""), n.flightNo], i = [f.fromStation, f.toStation, f.busDate, f.busTransportType, f.fromTime, f.toTime, f.runTimeSpan, f.scheduleNo, f.busTickets[0].price || "", f.busTickets[0].ticketNum, f.coachNo2]) : "AF" == A ? (g = "?refId=" + o.data.qid, r = [n.fromStation, n.toStation, n.busDate, n.busTransportType, n.fromTime, n.toTime, n.runTimeSpan, n.scheduleNo, n.busTickets[0].price || "", n.busTickets[0].ticketNum, n.coachNo2], i = [f.originAirportCode, f.arriveAirportCode, f.flyOffTime.split(" ")[0].replace(/-/g, ""), f.flightNo]) : "BB" == A ? (g = "?cabin={}&refId=" + o.data.qid, s.transferDtos[0].firstPassbyCar && (g += "&firstPassbyCar=1"), s.transferDtos[1].secondPassbyCar && (g += "&secondPassbyCar=1"), r = [n.fromStation, n.toStation, n.busDate, n.coachNo, n.busTickets[0].price || "", n.scheduleNo, n.scheduleId, n.runTimeSpan, n.beginPlace, n.endPlace], i = [f.fromStation, f.toStation, f.busDate, f.coachNo, f.busTickets[0].price || "", f.scheduleNo, f.scheduleId, f.runTimeSpan, f.beginPlace, f.endPlace]) : "TC" == A && (r = [n.fromStation, n.toStation, Object.values(n.tickets)[0].price, n.trainDate, n.trainNo, n.fromTime, n.toTime], i = [f.fromStation, f.toStation, f.busTickets[0].price || "", f.busDate, f.coachNo, f.fromTime, f.toTime]), c = "booking1", "TC" == A ? c = "bookingti" : "BB" == A && (c = "booking2"), u = k + c + "?ts1=" + r.join("&ts1=") + "&ts2=" + i.join("&ts2=") + "&seattype=B&relateRecallInfoList=" + JSON.stringify(s.relateRecallInfoList || []) + Z, s.abusMoreInfo && (u = u + "&abusMoreInfo=" + JSON.stringify(s.abusMoreInfo)), E.saleFlag && (u = u + "&ts1SaleFlag=" + E.saleFlag), j.saleFlag && (u = u + "&ts2SaleFlag=" + j.saleFlag), s.transferDtos[0].firstPassbyCar && (u += "&firstPassbyCar=1"), s.transferDtos[1].secondPassbyCar && (u += "&secondPassbyCar=1"), d = u, "FF" != A) {
                          t.next = 22;
                          break
                        }
                        if (s.jumpToHxBook15 || !s.redirectUrl) {
                          t.next = 21;
                          break
                        }
                        return wx.navigateTo({
                          url: s.redirectUrl
                        }), t.abrupt("return");
                      case 21:
                        G = G + "&airline=" + JSON.stringify(X) + "&flyTime=" + JSON.stringify(W) + "&resourceType=" + O;
                      case 22:
                        if (("TB" == A || "BT" == A || "TF" == A || "FT" == A || "FF" == A) && (d = k + c + "?ts1=" + JSON.stringify(r) + "&ts2=" + JSON.stringify(i) + "&seattype=B&outRefid=" + tt + G), ("TB" == A || "BT" == A) && (d = d + "&busRouteId=" + (s.busRouteId || "")), et && (m = JSON.stringify(et), d += "&cityInfo=" + encodeURIComponent(m)), "TB" != A && "BT" != A && "TF" != A && "FT" != A && "FF" != A) {
                          t.next = 32;
                          break
                        }
                        if (h = d.split("?")[1], "TB" != A && "BT" != A) {
                          t.next = 30;
                          break
                        }
                        return wx.navigateTo({
                          url: "/page/mergeTrain/wisdomsky/views/tb/book15/book15?" + h
                        }), t.abrupt("return");
                      case 30:
                        return wx.navigateTo({
                          url: "/page/mergeTrain/wisdomtravel/book1_5/book1_5?" + h
                        }), t.abrupt("return");
                      case 32:
                      case "end":
                        return t.stop()
                    }
                  }), e, this)
                })));
                return function(t) {
                  return e.apply(this, arguments)
                }
              }())), 9 == i.data.type && i.triggerTrainEvent(2)) : y ? (i.hasTransfers(y), at = o.data, rt = C.signParam(at.requestParam).para, it = JSON.parse(rt), nt = it.chooseDay, ot = it.date, st = w + "transfer?refId=379385999&start=" + it.from + "&end=" + it.to + "&starttime=" + nt + "&retype=minip&planCode=" + I, st += "&fromscene=" + D.globalData.scene || "", st += "&fromwallet=" + D.globalData.wallet || "", ft = [ot.slice(0, 4), ot.slice(4, 6), ot.slice(-2)].join("-"), ct = "/page/mergeTrain/preload/wistrain/hhlist/hhlist?refId=379386084&from=" + it.from + "&to=" + it.to + "&date=" + ft + "&fromid=" + it.fromId + "&toid=" + it.toId + "&fromtype=" + it.fromDataType + "&totype=" + it.toDataType + "&frombiztype=" + it.fromStationType + "&tobiztype=" + it.toStationType + "&type=7&transFilters=" + JSON.stringify(at.transFilters) + "&transferTime=" + JSON.stringify(at.transferTime), "more" === y ? g = ct : (g = encodeURI(st + "&source=" + (o.source || "") + "&_=" + x.timeStamp(5)), g = x.wrapLink(g, o.getIsNoToAuth(), o.data.fromSource)), wx.navigateTo({
                url: g
              }), "more" == y && 9 == i.data.type && i.triggerTrainEvent(3)) : (v.showToast("车次余票不足，请选择其他推荐方案"), v.pushEvent("preload-transfer-click-nodata"));
            case 24:
            case "end":
              return n.stop()
          }
        }), n, i)
      })))()
    },
    dealJumpToTrainCar: function(t) {
      var e = t.info || {},
        a = (e.transferDtos || []).filter((function(t) {
          return "T" === t.transferType
        }))[0],
        r = this.data.urlOptions || {},
        i = r.BeginId,
        n = r.BeginType,
        o = r.ArrType,
        s = r.ArrId,
        f = r.ArrBizType,
        c = r.BeginBizType,
        l = function(t) {
          var e = "";
          for (var a in t) e += "&" + a + "=" + t[a];
          return e.slice(1)
        }({
          trainId: a.trainId,
          h: 9,
          queryDate: S.format(new Date(this.data.queryDate), "yyyy-MM-dd"),
          refid: "2000199815",
          BeginType: n,
          BeginId: i,
          ArrType: o,
          ArrId: s,
          ArrBizType: f,
          BeginBizType: c,
          fromCityName: e.fromCity,
          toCityName: e.toCity,
          stu: "",
          outRefid: "",
          fromCityId: a.fromCityId,
          toCityId: a.toCityId,
          trainNo: a.trainNo
        });
      console.log(l, "跳转用车详情页携带参数"), wx.navigateTo({
        url: "/page/mergeTrain/subtrain/detail/detail?" + l
      })
    },
    handleEntrace: function() {
      var t = this.data,
        e = t.position,
        a = t.tabIndex,
        r = "";
      switch (e) {
        case "hhlist":
          r = "queryPlanTab";
          break;
        case "top":
          r = "mixPrecisestation";
          break;
        default:
          r = "queryPlanBottom", 5 == a && (r = "queryPlanTab")
      }
      return r
    },
    getNowSysTime: function(t) {
      this.sysTimeApi ? (this.sysTimeApi.data.result.time = S.format(new Date((new Date).getTime() + this.sysTimeDif), "yyyy-MM-dd hh:mm:ss"), t && t(this.sysTimeApi)) : this.getSysTime((function(e) {
        t && t(e)
      }))
    },
    saveLog: function() {
      var t = {
        filter1: v.getStorage("tongcheng.unionid") || "",
        filter2: v.getStorage("tongcheng.memberid") || "",
        logCategory: "click",
        logModule: "FEStat",
        logSubCategory: "miniApp",
        message: JSON.stringify({
          t: 1 * new Date,
          name: "jumpChooseSeatBtn"
        })
      };
      v.apiPost(F.saveLog, {
        param: JSON.stringify(t)
      }, (function() {}), {
        showLoading: !1
      })
    },
    dealJumpNew: (O = a(t().mark((function e(a) {
      var r, i, n, o, s, f, c, l, u, d, m, h, p, T, y;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (r = (a = a || {}).index, !(i = a.flag)) {
              t.next = 23;
              break
            }
            return this.hasTransfers(i), o = "", s = (n = this).data, f = this.data.requestParam, c = F.transferUrlRoot, l = C.signParam(s.requestParam).para, u = JSON.parse(l), d = u.chooseDay, m = u.date, h = c + "transfer?refId=379385999&start=" + u.from + "&end=" + u.to + "&starttime=" + d + "&retype=minip&planCode=" + f.sceneCode || "", h += "&fromscene=" + D.globalData.scene || "", h += "&fromwallet=" + D.globalData.wallet || "", p = [m.slice(0, 4), m.slice(4, 6), m.slice(-2)].join("-"), T = "/page/mergeTrain/preload/wistrain/hhlist/hhlist?refId=379386084&from=" + u.from + "&to=" + u.to + "&date=" + p + "&fromid=" + u.fromId + "&toid=" + u.toId + "&fromtype=" + u.fromDataType + "&totype=" + u.toDataType + "&frombiztype=" + u.fromStationType + "&tobiztype=" + u.toStationType + "&type=7&transFilters=" + JSON.stringify(s.transFilters) + "&transferTime=" + JSON.stringify(s.transferTime), "more" === i ? o = T : (o = encodeURI(h + "&source=" + (n.source || "") + "&_=" + x.timeStamp(5)), o = x.wrapLink(o, n.getIsNoToAuth())), wx.navigateTo({
              url: o
            }), "more" == i && 9 == this.data.type && this.triggerTrainEvent(3), t.abrupt("return");
          case 23:
            if (9 == this.data.type && this.triggerTrainEvent(2), a.info = a.info || {}, this.clickedItem = a.info, "0" != this.clickedItem.bookState) {
              t.next = 28;
              break
            }
            return t.abrupt("return");
          case 28:
            this.replacePlan(), "TTT" == a.info.transferType && this.tttTapPoint(a.info), this.tranferClickTrace(a.info, r), (y = (y = a.info.redirectUrl || "").replace("{rankIndex}", r)) && -1 == y.indexOf("/page/") && (y = x.wrapLink(y, this.getIsNoToAuth(), "")), wx.navigateTo({
              url: y
            });
          case 35:
          case "end":
            return t.stop()
        }
      }), e, this)
    }))), function(t) {
      return O.apply(this, arguments)
    }),
    checkTrainDate: function(t) {
      if ("1" !== this.data.needCheckDate) return !1;
      var e = t.currentTarget.dataset || {};
      if ("more" === e.flag || !e.info) return !1;
      var a = v.shortObj(e, "info.transferDtos.0", {}),
        r = "";
      if (a.trainDate || a.busDate) {
        var i = a.trainDate || a.busDate;
        8 !== i.length || isNaN(i) ? i = "" : r = i.substr(0, 4) + "-" + i.substr(4, 2) + "-" + i.substr(6, 2)
      } else a.flyOffTime && (r = a.flyOffTime);
      return !!r && (v.formatDate(this.data.queryDate, "yyyy-MM-dd") != (r = v.formatDate(r, "yyyy-MM-dd")) && (v.pushEvent("errorcclbcxdate"), this.triggerEvent("onListRefresh"), !0))
    },
    forwardTo: function() {
      var e = a(t().mark((function e(a) {
        var r, i, n, o, s, l, u, d, m, h, p, T, y, g, C, I, b, N, w, k, P, L, q, A, O, _, B, R, E, j = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = this.data.listCacheLength, "top" === this.data.position && (i = this.data.trainsInfo || {}, n = i.filterInfo || {}, o = (a.currentTarget.dataset || {}).flag || "", s = (a.currentTarget.dataset || {}).info || {}, l = (a.currentTarget.dataset || {}).index || 0, u = "more" === o ? "jingquezhandian_gengduo_click" : "jingquezhandian_fangan_click", d = {
                fromcity: i.fromCityName,
                tocity: i.toCityName,
                fromid: i && i.fromCityId || "",
                toid: i && i.toCityId || "",
                startdate: S.format(new Date(i && i.queryDate), "yyyyMMdd"),
                directTrainNum: r,
                directTrain: r ? 1 : 0
              }, "jingquezhandian_fangan_click" == u && (m = this.getTransferEventData(s, 2), d = f({}, d, {
                fromstation: n.fmList || i.fromcity || "",
                tostation: n.toList || i.tocity || "",
                fromstatioidId: i.BeginId || "",
                tostationid: i.ArrId || "",
                fromdatatype: i.BeginType || "",
                todatatype: i.ArrType || ""
              }, this.topClickPVal || {}, {
                itemid: s.itemId,
                price: s.totalPrice,
                runtime: s.totalTime,
                planid: s.transferPlanId,
                position: l
              }, m)), d = Object.assign({}, d, {
                filterFrom: i.filterFrom,
                filterInfo: n
              }), v.pushEvent(u, JSON.stringify(d))), t.next = 4, (0, c.showPrivacyAuthorization)();
            case 4:
              if (t.sent) {
                t.next = 7;
                break
              }
              return t.abrupt("return");
            case 7:
              if ((h = a.currentTarget.dataset).flag || 1 != h.info.baseTransferPlanType || 1 == h.info.preGrabCount) {
                t.next = 11;
                break
              }
              return v.showToast("车次余票不足，请选择其他推荐方案"), t.abrupt("return");
            case 11:
              if ("top" !== this.data.position || "more" === h.flag) {
                t.next = 15;
                break
              }
              return (p = h.info).jumpUrl ? (T = this.data.hxDiscountTags || {}, (y = T[p.transferPlanId]) && y.maxDiscountAmount && (p.jumpUrl += "&bk1MaxDiscountAmount=" + y.maxDiscountAmount), wx.navigateTo({
                url: p.jumpUrl
              })) : (v.showToast("车次余票不足，请选择其他推荐方案"), v.pushEvent("preload-transfer-click-nodata")), t.abrupt("return");
            case 15:
              if (this.data.fromSource && this.ev2("click", this.data.fromSource, "", "hx-fromsource-item-tap"), this.isTraceStayTime = !0, this.hasClickPlan = !0, this.forwardToTime = (new Date).getTime(), (g = ((h || {}).info || {}).itemId) && (this.setData({
                  currentItemId: g
                }), (D = D || {}).globalData = D.globalData || {}, D.globalData.hxData = D.globalData.hxData || {}, D.globalData.hxData.currentItemId = g), C = "2" == h.type ? this.data.transfers_nearStationPlan : this.transfers, I = {
                  item: (C = C || [])[h.index],
                  index: h.index,
                  flag: h.flag
                }, b = I.item, !h.newlist) {
                t.next = 32;
                break
              }
              if (N = v.shortObj(h, "info.itemId"), !(0 > (w = C.findIndex((function(t) {
                  return t.itemId === N
                }))))) {
                t.next = 30;
                break
              }
              return t.abrupt("return");
            case 30:
              I = {
                item: C[w],
                index: w,
                flag: h.flag
              }, b = I.item;
            case 32:
              try {
                k = this.data.urlOptions || {}, P = k.storageArgKey, L = 1 * new Date, this.itemTapTime = L, q = this.data.hxDiscountTags || {}, A = q[b.transferPlanId], O = this.getTransferEventData(b, 3), _ = f({
                  time: L,
                  planId: b.transferPlanId || "",
                  transfer_type: (b.sameTrainPlan ? b.recallCategory : b.transferType) || "",
                  subType: b.subType || "",
                  requestid: this.data.planRequestId || "",
                  position: b.sortId,
                  item_id: b.itemId,
                  refid: "train_useCar" == P ? "2000199815" : this.data.refId,
                  near_city: b.nearStationPlan ? 1 : 0,
                  planCode: this.data.forderid ? "080008" : "",
                  union_tag: v.shortObj(b, "extInfo.tfDeductPrice.display", ""),
                  lablename: b && b.newLabelWithDesc && b.newLabelWithDesc.length && b.newLabelWithDesc.map((function(t) {
                    return t.name
                  })).join("/"),
                  labletext: b && b.newLabelWithDesc && b.newLabelWithDesc.length && b.newLabelWithDesc.map((function(t) {
                    return t.desc
                  })).join("/"),
                  directTrainNum: r,
                  directTrain: r ? 1 : 0,
                  youhuiTag: A && A.maxDiscountAmount ? "可优惠" + A.maxDiscountAmount + "元" : null,
                  union_id: v.getStorage("tongcheng.unionid")
                }, O), this.ev2("click", _, "", 2 == this.data.fromSource ? "transfertab-hx-click" : "hx-performance-item-tap")
              } catch (t) {}
              if (!(h.info && ["HT", "TH"].indexOf(h.info.transferType) > -1)) {
                t.next = 36;
                break
              }
              return this.dealJumpToTrainCar(h), t.abrupt("return");
            case 36:
              if (!this.data.isNewQuery) {
                t.next = 39;
                break
              }
              return this.dealJumpNew(h), t.abrupt("return");
            case 39:
              if (x.localStore.set("wisdomTravelInfo", I), this.clickedItem = b, this.replacePlan(), !b || "TT" !== b.transferType && "TTT" !== b.transferType || "1" != b.bookState || "1" == b.v_type) {
                t.next = 52;
                break
              }
              if (!b.canBookNightTicket) {
                t.next = 46;
                break
              }
              return this.dealJump(I, {
                canNightBook: !0
              }), t.abrupt("return");
            case 46:
              B = b.transferDtos[0], R = b.transferDtos[1], E = {
                openId: v.getStorage("tongcheng.openid"),
                transferPlanId: b.transferPlanId,
                fromPlace: b.fromStation,
                toPlace: b.toStation,
                firstTransferPlace: B.toStation,
                firstNo: B.trainNo,
                firstFromDate: x.tsDate(B.trainDate),
                firstFromTime: B.fromTime,
                firstType: "T",
                firstSeatInfo: Object.keys(B.tickets).map((function(t) {
                  var e = B.tickets[t];
                  return e && {
                    seatType: e.seatName,
                    ticketNum: e.seats,
                    price: e.price
                  }
                })),
                secondTransferPlace: R.fromStation,
                secondNo: R.trainNo,
                secondFromDate: x.tsDate(R.trainDate),
                secondFromTime: R.fromTime,
                secondType: "T",
                secondSeatInfo: Object.keys(R.tickets).map((function(t) {
                  var e = R.tickets[t];
                  return e && {
                    seatType: e.seatName,
                    ticketNum: e.seats,
                    price: e.price
                  }
                }))
              }, v.apiGet(F.checkIsCanBook, {
                param: E
              }, (function(t, e) {
                var a = !1;
                t && e.data && "0000" == e.data.code && (a = !!e.data.result), j.dealJump(I, {
                  canNightBook: a
                })
              })), t.next = 53;
              break;
            case 52:
              this.dealJump(I);
            case 53:
            case "end":
              return t.stop()
          }
        }), e, this)
      })));
      return function(t) {
        return e.apply(this, arguments)
      }
    }(),
    tfDeductInfoClick: function(t) {
      var e = (t.currentTarget.dataset || {}).info || {};
      this.triggerEvent("showTFDeductInfo", e)
    },
    tttTapPoint: function(t) {
      var e = this.data.requestParam;
      this.cLPointZZ("sanchengzhongzhuan-click", "", JSON.stringify({
        startcity: v.getCurrentPageArgs("fromCityName"),
        endcity: v.getCurrentPageArgs("toCityName"),
        startstation: e.from,
        endstation: e.to,
        date: e.date,
        startdatetime: t.fromTime,
        enddatetime: t.toTime,
        first_trainno: t.transferDtos[0].trainNo,
        first_time: t.transferDtos[0].runTimeSpan,
        second_trainno: t.transferDtos[1].trainNo,
        second_time: t.transferDtos[1].runTimeSpan,
        third_trainno: t.transferDtos[2].trainNo,
        third_time: t.transferDtos[2].runTimeSpan,
        first_parttime: t.waitTime || "",
        second_parttime: t.secondWaitTime || "",
        total_time: t.totalTime,
        plancode: e.sceneCode
      }))
    },
    forwardToCustom: function() {
      var e = a(t().mark((function e() {
        var a, r, i, n, o, s, f, l, u, d, m, p, T, y = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return v.pushEvent("lby-zxzz-module-click"), t.next = 3, (0, c.showPrivacyAuthorization)();
            case 3:
              if (t.sent) {
                t.next = 6;
                break
              }
              return t.abrupt("return");
            case 6:
              this.ev("xcx0415", "1", "click", "count"), a = C.signParam(this.data.requestParam).para, r = JSON.parse(a), i = r.fromDataType, n = r.fromId, o = r.fromStationType, s = r.toDataType, f = r.toId, l = r.toStationType, u = r.chooseDay || r.date, d = (new Date).getTime() + "", "searchTransferPlan", m = h.md5("2960ea32b48a4114e887341911e643a3"), p = "HX-1", T = h.md5(p + "searchTransferPlan" + d + m), x.wxPromise(S.requestData)({
                url: F.train.listCity,
                data: {
                  param: w.setParam({
                    from: r.from,
                    to: r.to,
                    date: u.replace(/-/g, ""),
                    refId: "560635442",
                    fromPage: "XCX",
                    partnerId: p,
                    sign: T,
                    timestamp: d,
                    planType: ["actual"],
                    transferType: ["TT"],
                    fromDataType: i,
                    fromId: n,
                    fromStationType: o,
                    toDataType: s,
                    toId: f,
                    toStationType: l
                  })
                }
              }).then((function(t) {
                var e = t.data;
                if ("0000" == e.code && ((e.result || [])[0] || {}).transferCities) {
                  var a = e.result[0].transferCities.map((function(t) {
                    return t.minTime = x.formatTime(60 * t.minTime, "时", "分"), t.minPrice = t.minPrice / 100, t
                  }));
                  y.triggerEvent("showHxPopEvent", {
                    type: "customerCities",
                    ev2: y.ev2.bind(y),
                    changeTrain: y.changeTrain.bind(y),
                    transferCities: a
                  })
                } else wx.showToast({
                  title: "暂无中转城市可选",
                  icon: "none",
                  mask: !0
                })
              }));
            case 15:
            case "end":
              return t.stop()
          }
        }), e, this)
      })));
      return function() {
        return e.apply(this, arguments)
      }
    }(),
    filterShow: function(t) {
      this.triggerEvent("setPopShow", t.detail)
    },
    changeTrain: function(e) {
      var r = this;
      return a(t().mark((function a() {
        var i, n, o, s, f, c, l, u, d, m;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              i = e.currentTarget.dataset.city.replace(/市|镇|县/g, ""), n = e.currentTarget.dataset.train || {}, o = n.fromStationCode, s = n.transStationCode, f = n.toStationCode, c = JSON.parse(C.signParam(r.data.requestParam).para), l = c.chooseDay || c.date, r.ev2("click", "-", "wxtrain", "huixingcustomcity-zzccchakan-show"), u = [{
                fromcity: c.from,
                fromstation: c.from,
                tocity: i,
                tostation: i,
                date: l,
                fromStationCode: o,
                toStationCode: s
              }, {
                fromcity: i,
                fromstation: i,
                tocity: c.to,
                tostation: c.to,
                date: l,
                fromStationCode: s,
                toStationCode: f
              }], d = F.smarttravelUrlNew, m = d + "changeTrain??refId=560635442&fromPage=customcity&list=" + JSON.stringify(u) + "&planCode=010021", m += "&fromscene=" + D.globalData.scene || "", m += "&fromwallet=" + D.globalData.wallet || "", wx.navigateTo({
                url: x.wrapLink(m, r.getIsNoToAuth())
              });
            case 12:
            case "end":
              return t.stop()
          }
        }), a, r)
      })))()
    },
    queryEnterPosition: function() {
      var t = this;
      x.wxPromise(S.requestData)({
        url: F.getTailNo,
        data: {
          param: w.setParam({
            deviceId: v.getStorage("tongcheng.unionid") || "",
            sourceId: ["planlist_optional_location", "planlist_optional_location2"],
            platId: "501"
          })
        }
      }).then((function(e) {
        if (e && "0000" == e.data.code) {
          var a = e.data.result || [];
          a && 2 == a.length && (b = 11 == t.data.type ? a[1].version : a[0].version)
        }
      }))
    },
    beforeHanldeHXToptData: function(e) {
      var r = this;
      return a(t().mark((function a() {
        var i, n, o, s, f, c, l, u, d, m, h, p, T;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i = !1, n = (e || {}).filterInfo || {}, o = n.trainType || [], s = n.onlySeats, f = n.filterSameTrain, c = n.fmList || [], l = n.toList || [], u = n.fmTimeList || [], d = [], o.length && (i = o.every((function(t) {
                return ["G", "D", "C"].includes(t)
              }))), u.length && (d = u.map((function(t) {
                return t && 2 === t.length && !isNaN(t[1]) ? t[1] / 600 : -1
              })).filter((function(t) {
                return -1 !== t
              }))), r.setData({
                fromStation: c.join(";"),
                toStation: l.join(";"),
                "filter.fmStations": c,
                "filter.toStations": l,
                "filter.onlyHighRail": i,
                "filter.filterLeftTicket": s,
                "filter.filterSameTrain": f,
                "filter.fromTime": d
              }), t.next = 14, x.reqPost("commonConfig", {
                key: ["hxTopListNumConfig"]
              });
            case 14:
              return m = t.sent, h = v.shortObj(m, "hxTopListNumConfig", {}), p = h.A, T = void 0 === p ? 3 : p, r.setData({
                hxTopListNum: T
              }), t.abrupt("return", !0);
            case 19:
            case "end":
              return t.stop()
          }
        }), a, r)
      })))()
    },
    setTransterTopShowPoint: function(t, e) {
      var a = this,
        r = this.data.trainsInfo || {},
        i = this.data.transfers || [],
        n = (r || {}).filterInfo || {},
        o = i.length,
        s = this.data.listCacheLength;
      e && (o = (i = e || []).length);
      var c = this.data.hxTopListNum,
        l = i.slice(0, c).map((function(t) {
          return t.totalPrice
        })),
        u = i.slice(0, c).map((function(t) {
          return t.totalTime
        })),
        d = Math.min.apply(null, l),
        m = Math.min.apply(null, u);
      this.data.showTopModule && -1 == this.isSetTransterTopShowPoint && o && e && (v.pushEvent("jingquezhandian_show", JSON.stringify({
        fromcity: r.fromCityName,
        tocity: r.toCityName,
        fromid: r && r.fromCityId || "",
        toid: r && r.toCityId || "",
        startdate: S.format(new Date(r && r.queryDate), "yyyyMMdd"),
        fromstation: n.fmList || r.fromcity || "",
        tostation: n.toList || r.tocity || "",
        fromstatioidId: r.BeginId || "",
        tostationid: r.ArrId || "",
        fromdatatype: r.BeginType || "",
        todatatype: r.ArrType || "",
        minprice: d,
        minruntime: m,
        list: i.slice(0, c).map((function(t, e) {
          var r = a.getTransferEventData(t, 2);
          return f({
            itemid: t.itemId,
            price: t.totalPrice,
            runtime: t.totalTime,
            planid: t.transferPlanId,
            position: e
          }, r)
        })),
        filterFrom: r.filterFrom,
        filterInfo: n,
        directTrainNum: s,
        directTrain: s ? 1 : 0
      })), this.isSetTransterTopShowPoint = t), this.topClickPVal = {
        minprice: d,
        minruntime: m
      }
    },
    handleTransterTopData: function() {
      var e = this;
      return a(t().mark((function a() {
        var r, i, n, o, s, c, l, u, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = e.data.trainsInfo || {}, t.next = 3, e.beforeHanldeHXToptData(r);
            case 3:
              return i = {
                platId: 852,
                needNearStationPlan: !0,
                transferType: ["TF", "TT", "TB", "FT", "BT", "FF", "AF", "FA", "BB"],
                from: r.fromcity,
                to: r.tocity,
                fromDataType: r && r.BeginType || "",
                toDataType: r && r.ArrType || "",
                fromId: r && r.BeginId || "",
                toId: r && r.ArrId || "",
                fromStationType: r && r.BeginBizType || "",
                toStationType: r && r.ArrBizType || "",
                date: S.format(new Date(r && r.queryDate), "yyyyMMdd"),
                chooseDay: S.format(new Date(r && r.queryDate), "yyyy-MM-dd"),
                planCode: "040071",
                relateWukongRequestId: e._hxUuId || ""
              }, n = {
                platId: "852",
                sceneName: "ACCURATE_STATION",
                date: S.format(new Date(r && r.queryDate), "yyyy-MM-dd"),
                fromCityId: r.fromCityId,
                fromCityName: r.fromCityName || ("0" == r.BeginType ? r.fromcity : ""),
                toCityId: r.toCityId,
                toCityName: r.toCityName || ("0" == r.ArrType ? r.tocity : ""),
                fromStationName: "9" == r.BeginType ? r.fromcity : "",
                fromStationCode: r.fromStationCode,
                toStationName: "9" == r.ArrType ? r.tocity : "",
                toStationCode: r.toStationCode,
                gdc: 1 == (e.data.urlOptions || {}).onlyHighRail,
                stu: 1 == (e.data.urlOptions || {}).stu,
                depType: (e.data.urlOptions || {}).BeginType || "",
                arrType: (e.data.urlOptions || {}).ArrType || ""
              }, o = r.filterInfo || {}, n.chooseSortParam = {
                trainTypes: o.trainType,
                depTimes: o.fmTimeList,
                arrTimes: o.arrTimeList,
                depStations: o.fmList,
                arrStations: o.toList,
                seatNames: o.seatTypes
              }, t.next = 9, x.reqPost("recommend/mix", n);
            case 9:
              s = t.sent, c = x.getShowDataNew(s) || [], l = [], u = c.length, d = l.length, e.triggerEvent("hasJingZhuiData", c.length), e.setData({
                showMore: u > e.data.hxTopListNum,
                transfers: c.slice(0, e.data.hxTopListNum),
                transferLoading: !1,
                transfers_nearStationPlan: l,
                length_transfers_nonearStationPlan: u,
                length_transfers_nearStationPlan: d,
                initLen: u + d,
                curPlanLen: u + d,
                hasOnlyNear: !1,
                maxTransfers: e.data.hxTopListNum,
                requestParam: i,
                fromStation: r.fromStation,
                toStation: r.toStation,
                hxTopQueryDate: r.queryDate
              }, (function() {
                if (e.calStaticExposure(), e.data.maxTransfers > 30 && 0 == e.data.exposurePlanList.length && e.traceExposure(999999 == e.data.maxTransfers ? 4 : 3), e.initFastScreen(), e.setData({
                    fastScreenLoaded: !0
                  }), e.triggerEvent("setShowFilter", e.data.initLen >= 4), e.data.transfers && e.data.transfers.length) {
                  var t = e.data,
                    a = t.transfers,
                    i = t.hxTopListNum,
                    n = t.listCacheLength,
                    o = (r || {}).filterInfo || {},
                    s = a.slice(0, i).map((function(t) {
                      return t.totalPrice
                    })),
                    c = a.slice(0, i).map((function(t) {
                      return t.totalTime
                    })),
                    l = Math.min.apply(null, s),
                    u = Math.min.apply(null, c);
                  v.pushEvent("jingquezhandian_show", JSON.stringify({
                    fromcity: r.fromCityName,
                    tocity: r.toCityName,
                    fromid: r && r.fromCityId || "",
                    toid: r && r.toCityId || "",
                    startdate: S.format(new Date(r && r.queryDate), "yyyyMMdd"),
                    fromstation: o.fmList || r.fromcity || "",
                    tostation: o.toList || r.tocity || "",
                    fromstatioidId: r.BeginId || "",
                    tostationid: r.ArrId || "",
                    fromdatatype: r.BeginType || "",
                    todatatype: r.ArrType || "",
                    minprice: l,
                    minruntime: u,
                    list: a.slice(0, i).map((function(t, a) {
                      var r = e.getTransferEventData(t, 2);
                      return f({
                        itemid: t.itemId,
                        price: t.totalPrice,
                        runtime: t.totalTime,
                        planid: t.transferPlanId,
                        position: a
                      }, r)
                    })),
                    filterFrom: r.filterFrom,
                    filterInfo: o,
                    directTrainNum: n,
                    directTrain: n ? 1 : 0
                  }))
                }
              })), e.getDiscountTagsData();
            case 18:
            case "end":
              return t.stop()
          }
        }), a, e)
      })))()
    },
    init: function() {
      var e = a(t().mark((function e(a, r, i) {
        var n = this;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              r && this.setData({
                type: 11
              }), i && (D.transferFilterDetail = null, x.localStore.set("transferFilter", "")), this.fNotInit = !0, !(this.data.conf && "B" === this.data.conf.filterFlag) && x.getWaConfig((function(t) {
                t && n.setData({
                  conf: t
                })
              })), this.loadComponents(), -1 != [7, 11].indexOf(1 * this.data.type) && D.hxListFilter && this.setData({
                filter: D.hxListFilter
              }), x.getHXAbtestNew((function(t, e) {
                t = t || {}, n.setData({
                  abList: f({}, t),
                  abOtherDataList: e
                }), n.resetRender(), n.getTransferData(a, r, i)
              })), y.onEvent("noTraceStayTime", (function() {
                n.isTraceStayTime = !1
              })), y.onEvent("reQueryTrainList", (function() {
                n.reQueryTran()
              })), this.getSysTime();
            case 10:
            case "end":
              return t.stop()
          }
        }), e, this)
      })));
      return function(t, a, r) {
        return e.apply(this, arguments)
      }
    }(),
    getSysTime: function(t) {
      var e = this;
      v.apiGet(F.getWorkTime, {}, (function(a, r) {
        a && r && r.data && r.data.data && r.data.data.time && (e.sysTimeApi = {
          data: {
            result: f({}, r.data.data)
          }
        }, e.sysTimeDif = new Date(r.data.data.time.replace(/-/g, "/")).getTime() - (new Date).getTime(), t && t(e.sysTimeApi))
      }), {
        showLoading: !1
      })
    },
    resetFilter: function() {
      this.setData({
        filter: {
          transferCity: [],
          onlySameTransfer: !1,
          onlyHighRail: !1,
          filterLeftTicket: !1,
          filterSameTrain: !1,
          fmStations: [],
          toStations: [],
          filterStartHour: [],
          filterEndHour: [],
          transferTime: [],
          sortType: "",
          stations: [],
          fromTime: [],
          optsFlag: !1
        }
      })
    },
    resetRender: function() {
      var t = this.data.requestParam;
      t.requestCount = 1, this.transfers = null, this.setData({
        transfers: null,
        transfers_nearStationPlan: null,
        length_transfers_nonearStationPlan: 0,
        length_transfers_nearStationPlan: 0,
        exposurePlanList: [],
        requestParam: t,
        curPlanLen: 0
      }), this.reQueryFlag = null
    },
    hasTransfers: function(t) {
      var e = this.transfers || [],
        a = this.data.requestParam,
        r = void 0,
        i = [],
        n = [0, 0, 0, 0, 0, 0, 0, 0],
        o = {
          TT: 1,
          TF: 2,
          TB: 3,
          FT: 4,
          BT: 5,
          FF: 6,
          FA: 7,
          AF: 8
        };
      e.forEach((function(t) {
        "jlh" == t.dataResource && i.push(t);
        var e = o[t.transferType];
        e && (n[e - 1] = 1)
      }));
      var s = [a.planCode, n.join(""), a.from, a.to, a.date, i.length > 0 ? "1" : "0", this.source || "", JSON.stringify(this.data.transferFilter), "Z", "jsonstr:" + JSON.stringify({
        plancode_scenecode: a.planCode + "_" + this.data.sceneCode,
        canBookNightTicket: e.some((function(t) {
          return t.canBookNightTicket
        })),
        sameTrainPlan: e.some((function(t) {
          return t.transferDtos && t.transferDtos[0].trainNo == (t.transferDtos[1] || {}).trainNo
        }))
      })];
      if ("dz" == t ? 2 == this.data.type ? (r = "HX-huochezzfangan-dingzhizhongzhuan", this.cLPointZZ(r, "11603")) : r = "huochezzfangandingzhi" : "more" == t ? 2 == this.data.type ? (r = "HX-huochezzfangan-gengduo", this.cLPointZZ(r, "11602")) : r = "ly0888" : r = 2 == this.data.type ? e.length > 0 ? "HX-huochezzfangantuijian" : "HX-huochezzfangantuijian-no" : 10 == this.data.type ? "qichefangantuijian" : e.length > 0 ? "huochezzfangantuijian" : "huochezzfangantuijian-no", "HX-huochezzfangantuijian" == r && this.cLPointZZ(r, "11600", s.join("_")), "huochezzfangantuijian-no" == r) {
        var f = {
          from: this.data.requestParam.from,
          to: this.data.requestParam.to,
          fromDate: this.data.requestParam.chooseDay,
          requestid: this.data.planRequestId || ""
        };
        this.ev2("click", f, "", "huochezzfangantuijian-no")
      } else this.ev("hxTrain", s.join("_"), "click", r)
    },
    stayTimeTrace: function() {
      if (this.isTraceStayTime && this.traceValue) {
        var t = (new Date).getTime() - this.forwardToTime,
          e = this.traceValue;
        e[21] = t, this.ev("ys0012", e.join("_"), "BIRecommend", "time"), 2 == this.data.type && this.cLPointZZ("time", "ys0012", e.join("_"))
      }
    },
    replacePlan: function() {
      var t = this;
      if (this.data.exposurePlanList.length > 0 && this.redoRecommend && this.hasClickPlan && this.clickedItem && this.clickedItem.transferDtos) {
        var e = this.data.requestParam;
        e.requestId = this.data.planRequestId, e.clickedItemId = this.clickedItem.itemId, e.clickedPlanLines = this.clickedItem.transferDtos.map((function(e, a) {
          return {
            trip: a + 1,
            fromCityName: 0 == a ? t.cityNames[0] : t.clickedItem.transferCity,
            toCityName: 0 == a ? t.clickedItem.transferCity : t.cityNames[1],
            date: x.tsDate(e.trainDate || e.busDate || e.flyOffTime.split(" ")[0].replace(/-/g, "")),
            trafficType: e.transferType || e.trafficType,
            fromStationName: e.fromStation,
            toStationName: e.toStation,
            fromStationCode: e.fromStationCode,
            toStationCode: e.toStationCode,
            sendTime: ""
          }
        })), this.replaceLength = this.data.exposurePlanList.length, e.itemIdList = this.data.exposurePlanList.map((function(t) {
          return t.itemId
        })), this.setData({
          requestParam: e
        }), this.hasClickPlan = !1, this.getTransferData("replacePlan")
      }
    },
    tranferClickTrace: function(t, e, a) {
      var r, i = t.transferType,
        n = ["", "TT", "TF", "TB", "FT", "BT", "FF", "FA", "AF", "BB"].indexOf(i),
        o = this.data.requestParam;
      r = a ? "ly000406" : {
        TT: "ly000401",
        TF: "ly000402",
        TB: "ly000403",
        FT: "ly000404",
        BT: "ly000405",
        FF: "ly000407",
        AF: "ly000408",
        FA: "ly000409"
      } [i];
      var s = "000000000",
        f = [o.platId, o.planCode, n ? s.slice(0, 1 * n - 1) + "1" + s.slice(1 * n, s.length) : s, o.from, t.transferCity, o.to, o.date, this.source || "", t.dataResource || "", this.transfers && this.transfers.length || 0, e, t.transferDtos[0].fromTime || t.transferDtos[0].flyOffTime.slice(-8, -3), t.waitTime, t.transferDtos[1].toTime || t.transferDtos[1].arrivalTime.slice(-8, -3), t.totalTime, t.totalPrice, "Z", t.transferPlanId, v.getStorage("tongcheng.memberid"), v.getStorage("tongcheng.unionid"), v.getStorage("tongcheng.openid"), (new Date).getTime(), "jsonstr:" + JSON.stringify({
          plancode_experimentInfo: o.planCode + "_" + t.experimentInfo,
          canBookNightTicket: t.canBookNightTicket,
          sameTrainPlan: "TT" == t.transferType && t.transferDtos[0].trainNo == t.transferDtos[1].trainNo
        })];
      this.traceValue = f, this.traceLabel = r, 2 == this.data.type ? (this.ev(r, f.join("_"), "click", "HX-huochezzfanganchajian"), this.cLPointZZ("HX-huochezzfanganchajian", "11601", f.join("_"))) : this.ev(r, f.join("_"), "click", 10 == this.data.type ? "qichefanganchajian" : "huochezzfanganchajian");
      try {
        if (this.itemTapTime) {
          var c = 1 * new Date - this.itemTapTime;
          this.ev2("click", c, "", "hx-performance-setsrc")
        }
        this.saveLog()
      } catch (t) {}
    },
    ev: function(t, e, a, r) {
      r = 3 == this.data.type ? "s" + r : r, p.ev(N.pageUrl.transferunion, 2049, t, e, a, r)
    },
    ev2: function(t, e, a, r) {
      p.ev(N.pageUrl.transferunion, 2049, t, e, a, r)
    },
    cLPointZZ: function(t, e, a) {
      v.pushEvent(t, a)
    },
    planShowRecord: function(t) {
      var e = this,
        a = 0;
      wx.getSystemInfo({
        success: function(t) {
          a = t.windowHeight
        }
      }), Promise.all([this.getDzTransferTop(), this.getFirstTrainTop()]).then((function(t) {
        if (t[1].top < a) {
          var r = a - t[1].top;
          t[0] && t[0].top < a - t[0].height && (r -= t[0].height);
          var i = parseInt(r / t[1].height);
          e.filterCityFlag && e.reQueryFlag[parseInt(i / 10)] && (parseInt(i + 10) < e.data.maxTransfers || i - 1 == e.transfersArr.length && i - 1 < e.data.maxTransfers) && (e.reQueryFlagNum = parseInt(i / 10), e.pullRequery()), e.redoRecommendProFlag && i >= e.transfersArr.length && (e.redoRecommendProFlag = !1, e.pullRequeryPro()), r % t[1].height > 30 && (i += 1), t[0] && i > b && t[0].top + 30 < a - t[0].height && (i += 1);
          var n = (e.transfersArr || []).slice(0, i),
            o = e;
          n.forEach((function(t) {
            "F" != t.transferType || t.isShow || (t.isShow = !0, o.ev("xcx0018", "1", "click", "huochezzfangantuijian"))
          })), e.traceExposure(i)
        }
      })).catch((function() {}))
    },
    pullRequeryPro: function() {
      var t = this,
        e = this.data.requestParam;
      e.requestCount = e.requestCount + 1, this.transfersArr && this.transfersArr.length > 0 && (e.itemIdList = this.transfersArr.map((function(t) {
        return t.itemId
      }))), this.setData({
        requestParam: e,
        moreLoadingFlag: !0
      }, (function() {
        t.getTransferData("redoRecommendPro")
      }))
    },
    pullRequery: function() {
      var t = this,
        e = this.data.requestParam;
      e.inputCityIdList = this.outputCityIdList, e.needNearStationPlan = !1, this.setData({
        requestParam: e,
        moreLoadingFlag: !0
      }, (function() {
        t.getTransferData("filterCity")
      }))
    },
    traceExposure: function(t) {
      var e = this,
        a = (this.transfers || []).slice(0, t);
      if ((a = a.filter((function(t) {
          return t.transferPlanId
        }))).length > this.data.exposurePlanList.length) {
        this.setData({
          exposurePlanList: a
        });
        var r = a.map((function(t, a) {
          return {
            planid: t.transferPlanId,
            itemId: t.itemId,
            action: e.data.exposureName || "exposureNew",
            transferType: t.transferType,
            rankIndex: a,
            unionId: v.getStorage("tongcheng.unionid")
          }
        }));
        a.length > 0 && x.calLabel(r)
      }
    },
    getScrollTop: function(t) {
      var e = this;
      clearTimeout(L), L = setTimeout((function() {
        e.planShowRecord(t.scrollTop)
      }), 100), "hhlist" == this.data.position && (this.newFilter || (this.newFilter = this.selectComponent("#newFilter")), this.newFilter && this.newFilter.setStatus(t, this))
    },
    getDzTransferTop: function() {
      var t = this;
      return new Promise((function(e, a) {
        try {
          wx.createSelectorQuery().in(t).select("#dz-transfer").boundingClientRect((function(t) {
            e(t && t.top ? t : {})
          })).exec()
        } catch (t) {
          a({})
        }
      }))
    },
    calStaticExposure: function() {
      var t = this;
      try {
        wx.createSelectorQuery().in(this).select("#first-transferunion-train").boundingClientRect((function(e) {
          if (e && e.top) {
            var a = wx.getSystemInfoSync().windowHeight,
              r = 0;
            e.top < a && (r = parseInt((a - e.top) / e.height) + ((a - e.top) % e.height > 10)), r > 0 && t.traceExposure(r)
          }
        })).exec()
      } catch (t) {}
    },
    getFirstTrainTop: function() {
      var t = this;
      return new Promise((function(e, a) {
        try {
          wx.createSelectorQuery().in(t).select("#first-transferunion-train").boundingClientRect((function(t) {
            t && t.top ? e(t) : a({})
          })).exec()
        } catch (t) {
          a({})
        }
      }))
    },
    filterBarMD: function(t) {
      var e = t.detail || {},
        a = e.type,
        r = this.data,
        i = this.data.requestParam;
      if (!(1 == a && r.initLen < 4)) {
        var n = 1 == a ? "lby_filterex" : 2 == a ? "lby_filterclick" : "lby_morefilterclick",
          o = {
            type: 2,
            trainsNum: r.listCacheLength,
            line: I(i.from) + "-" + I(i.to),
            date: i.chooseDay,
            time: S.format(new Date, "yyyy-MM-dd hh:mm:ss")
          };
        2 == a && (o.label = e.name), this.ev(n, o, "click", n)
      }
    },
    putCache: function() {
      var t = (getApp().globalData || {}).locationInfo || {};
      t.longitude && t.latitude && g.getUnionid((function(t, e, a, r) {
        var i = (new Date).getTime();
        i += 3e5, x.localStore.set("putCacheLast", 1, S.format(i, "yyyy-MM-dd hh:mm:ss"))
      }))
    },
    getCache: function(t) {
      t && t(!1, {
        data: {},
        result: {}
      })
    },
    reSearch: function() {
      getApp().globalData.innerRefid = "399430", wx.switchTab({
        url: "/page/home/index/index?tab=0"
      })
    },
    handleFilterHXTopListData: function(t) {
      var e = this.data.trainsInfo || {},
        a = e.fromStation,
        r = e.toStation;
      return (a || r) && t && Array.isArray(t) ? (t = t.filter((function(t) {
        return "TT" === t.transferType
      })), a && (a = a.split(";") || [], t = t.filter((function(t) {
        return a.includes(t.fromStation)
      }))), r && (r = r.split(";") || [], t = t.filter((function(t) {
        return r.includes(t.toStation)
      }))), t) : t
    },
    tofilterData: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      this.setData({
        needFilterData: t,
        noDirectCrossUnionSwitch: !0
      }), this.tofilterDataProcess()
    },
    tofilterDataProcess: function() {
      var t = this.data.needFilterData || [];
      if (!t || !t.length) return this.zxzzCustomSlice();
      var e = this.data.transfers || [];
      if (!e || !e.length) return this.zxzzCustomSlice();
      var a = (this.data.transfers || []).filter((function(e) {
          return !e.itemId || !t.some((function(t) {
            return t.itemId && t.itemId === e.itemId
          }))
        })),
        r = (this.transfers || []).filter((function(e) {
          return !e.itemId || !t.some((function(t) {
            return t.itemId && t.itemId === e.itemId
          }))
        }));
      this.transfers = r, this.setData({
        transfers: a
      }), this.zxzzCustomSlice()
    },
    zxzzCustomSlice: function() {
      var t = v.shortObj(getApp(), "globalData.hx_commonConfig_cache.hx_zxzz_config", {}),
        e = v.shortObj(t, "B.x", 15),
        a = v.shortObj(t, "B.y", 11),
        i = this.data.transfers || [],
        n = (this.transfers || []).filter((function(t) {
          return "1" !== t.v_type
        })),
        o = [].concat(r(i)).filter((function(t) {
          return "1" !== t.v_type
        }));
      if (!(o.length < a - 1) && "top" !== this.data.position) {
        var s = function(t, e) {
            return !(e = e || []).length || e.indexOf(t.transferType) > -1
          },
          f = function(t, e) {
            return e = e || [], !!(t.itemId && e.length && e.indexOf(t.itemId) > -1)
          },
          c = this.data.currentFilterType,
          l = this.data.hxListMixItemIds;
        if ([].concat(r(o)).filter((function(t) {
            return !(!s(t, c) || f(t, l))
          })).filter((function(t) {
            return "TT" === t.transferType || "TTT" === t.transferType
          })).length >= e) {
          for (var u = 0, d = {
              name: "定制中转入口",
              v_type: "1",
              bookState: "1"
            }, m = 0; m < o.length; m++) {
            if (u === a - 1) {
              o.splice(m, 0, d), n.splice(m, 0, d);
              break
            }
            var h = o[m];
            !s(h, c) || f(h, l) || (u += 1)
          }
          v.pushEvent("lby-zxzz-module-show"), this.transfers = n, this.setData({
            transfers: o
          })
        }
      }
    },
    getDiscountTagsData: function() {
      var e = this;
      return a(t().mark((function a() {
        var r, i, n, o, s, f, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r = 5 === e.data.tabIndex ? "HX_TAB_TRANSFERS" : 1 === e.data.tabIndex && "top" === e.data.position ? "HX_TOP_TRANSFERS" : 1 === e.data.tabIndex ? "HX_BOTTOM_TRANSFERS" : "") {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              if ((i = "HX_TOP_TRANSFERS" === r ? e.data.transfers : e.transfers) && i.length) {
                t.next = 6;
                break
              }
              return t.abrupt("return");
            case 6:
              if (n = i.filter((function(t) {
                  var e = ["TT", "TTT"].includes(t.transferType),
                    a = (t.transferDtos || []).every((function(t) {
                      return !t.isYuYue
                    }));
                  return e && a
                })), (o = "HX_BOTTOM_TRANSFERS" === r || "HX_TAB_TRANSFERS" === r ? e.getDiscountParams(n) : "HX_TOP_TRANSFERS" === r ? e.getTopDiscountParams(n) : []).length) {
                t.next = 10;
                break
              }
              return t.abrupt("return");
            case 10:
              return s = {
                pageId: "S_BOOK_1",
                trips: o,
                source: r,
                isNewParams: !0
              }, t.next = 13, x.getDiscountTagData(s);
            case 13:
              f = t.sent, c = v.shortObj(f, "data"), e.setData({
                hxDiscountTags: c
              });
            case 16:
            case "end":
              return t.stop()
          }
        }), a, e)
      })))()
    },
    showDiscoutGuide: function(t) {
      var e = this,
        a = v.shortObj(t, "currentTarget.dataset.info");
      if (a && a.transferPlanId && this.data.hxDiscountTags) {
        var r = this.data.hxDiscountTags[a.transferPlanId];
        if (r) {
          this.triggerEvent("showHxMarketingPop", {
            callBack: function() {
              return e.forwardTo(t)
            },
            discountData: r
          })
        }
      }
    },
    trackShowTransfersByDiscount: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      try {
        if (!e.length) return;
        var a = e.map((function(e, a) {
            if (a < t.data.maxTransfers) {
              var r = (t.data.hxDiscountTags || {})[e.transferPlanId],
                i = t.getTransferEventData(e, 3);
              return f({
                item_id: e.itemId || "",
                planid: e.transferPlanId || "",
                position: a,
                near_city: e.nearStationPlan ? 1 : 0,
                transfer_type: e.sameTrainPlan ? e.recallCategory : e.transferType,
                lablename: e && e.newLabelWithDesc && e && e.newLabelWithDesc.length && e.newLabelWithDesc.map((function(t) {
                  return t.name
                })).join("/"),
                labletext: e && e.newLabelWithDesc && e && e.newLabelWithDesc.length && e.newLabelWithDesc.map((function(t) {
                  return t.desc
                })).join("/"),
                subType: e.subType,
                union_tag: v.shortObj(e, "extInfo.tfDeductPrice.display", ""),
                youhuiTag: r && r.maxDiscountAmount ? "可优惠" + r.maxDiscountAmount + "元" : null
              }, i)
            }
          })),
          r = 2 == this.data.fromSource ? "transfertab-hx-show" : "hx-performance-item-show";
        v.pushEvent(r, JSON.stringify({
          from: this.data.requestParam.from,
          to: this.data.requestParam.to,
          fromDate: this.data.requestParam.chooseDay,
          requestid: this._transferRequestId,
          union_id: v.getStorage("tongcheng.unionid"),
          list: a,
          directTrain: this.data.listCacheLength ? 1 : 0,
          directTrainNum: this.data.listCacheLength,
          refid: "train_useCar" == (this.data.urlOptions || {}).storageArgKey ? "2000199815" : ""
        }))
      } catch (t) {}
    },
    getTransferEventData: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = arguments[1],
        a = t.transferDtos || [],
        r = a[0] || {},
        i = a[1] || {},
        n = a[2] || {},
        o = {
          fromTime: r.fromDateTime,
          toTime: n.toDateTime || i.toDateTime,
          fromCityId: t.fromCityId || "",
          toCityId: t.toCityId || "",
          trainNos: t.number || "",
          totalTime: t.totalTime,
          trainPrice: a.map((function(t) {
            return t.minPrice
          })).join(","),
          totalPrice: t.totalPrice || "",
          firstFromStationCode: r.fromStationCode || "",
          firstToStationCode: r.toStationCode || "",
          firstFromTime: r.fromDateTime || r.fromDate + r.fromTime || "",
          firstToTime: r.toDateTime || r.toDate + r.toTime || "",
          firstTransferCityId: r.toCityId,
          itemId: t.itemId || "",
          seatClass: a.map((function(t) {
            return t.recSeatType || ""
          })).join(","),
          secondFromTime: i.fromDateTime || i.fromDate + i.fromTime || "",
          secondArriveTime: i.toDateTime || i.toDate + i.toTime || "",
          secondFromStationCode: i.fromStationCode || "",
          secondToStationCode: i.toStationCode || "",
          thirdFromTime: n.fromDateTime || n.fromDate + n.fromTime || "",
          thirdArriveTime: n.toDateTime || n.toDate + n.toTime || "",
          thirdFromStationCode: n.fromStationCode || "",
          thirdToStationCode: n.toStationCode || "",
          secondTransferCityId: n.fromCityId || ""
        };
      if (3 !== e && (o.transferType = t.transferType || "", o.unionid = v.getStorage("tongcheng.unionid") || ""), 2 === e) {
        var s = {
          trainNos: a.map((function(t) {
            return t.trainNo
          })).join(","),
          trainPrice: a.map((function(t) {
            return (t.ticket || {}).price
          })).join(","),
          fromCityId: r.fromCityId || "",
          toCityId: n.toCityId || i.toCityId || ""
        };
        o = f({}, o, s)
      }
      return o
    },
    getDiscountParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      try {
        return t.map((function(t) {
          var e = t.transferDtos || [];
          if (!e.length) return null;
          if (!e.every((function(t) {
              return t.fromDate && t.toDate && t.ticket
            }))) return null;
          var a = t.sameTrainPlan && 3 === e.length ? "threeSameTrainPlan" : t.sameTrainPlan && 2 === e.length ? "sameTrainPlan" : "transfersResponse";
          return {
            id: t.transferPlanId,
            transferType: t.transferType,
            combinationType: a,
            price: t.totalPrice,
            departureCityId: t.fromCityId,
            arrivalCityId: t.toCityId,
            departureDate: wx.tcDate(t.transferDtos[0].fromDate).format("YYYY-MM-DD"),
            segments: e.map((function(t) {
              return {
                type: "TRAIN",
                departureTime: wx.tcDate(t.fromDate + " " + t.fromTime).format("YYYY-MM-DD HH:mm:ss"),
                arrivalTime: wx.tcDate(t.toDate + " " + t.toTime).format("YYYY-MM-DD HH:mm:ss"),
                departureStationCode: t.fromStationCode,
                arrivalStationCode: t.toStationCode,
                trainCode: t.trainNo,
                trainType: t.trainClass,
                seat: {
                  seatName: t.ticket.seatName,
                  num: t.ticket.seats,
                  price: Number(t.ticket.price)
                }
              }
            }))
          }
        })).filter((function(t) {
          return t
        }))
      } catch (t) {
        return []
      }
    },
    getTopDiscountParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        e = function() {
          var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          if (!t) return "";
          var e = parseInt(t.substring(0, 4), 10),
            a = parseInt(t.substring(4, 6), 10),
            r = parseInt(t.substring(6, 8), 10);
          return e + "-" + a + "-" + r
        };
      try {
        return t.map((function(t) {
          var a = t.transferDtos || [];
          if (!a.length) return null;
          if (!a.every((function(t) {
              return t.trainDate && t.ticket
            }))) return null;
          var r = t.sameTrainPlan && 3 === a.length ? "threeSameTrainPlan" : t.sameTrainPlan && 2 === a.length ? "sameTrainPlan" : "transfersResponse";
          return {
            id: t.transferPlanId,
            transferType: t.transferType,
            combinationType: r,
            price: t.totalPrice,
            departureCityId: a[0].fromCityId,
            arrivalCityId: a[a.length - 1].toCityId,
            departureDate: wx.tcDate(e(t.transferDtos[0].trainDate)).format("YYYY-MM-DD"),
            segments: a.map((function(t) {
              var a = wx.tcDate(e(t.trainDate)),
                r = t.addDay && Number(t.addDay) ? a.add(Number(t.addDay), "days") : a,
                i = a.format("YYYY-MM-DD"),
                n = r.format("YYYY-MM-DD");
              return {
                type: "TRAIN",
                departureTime: wx.tcDate(i + " " + t.fromTime).format("YYYY-MM-DD HH:mm:ss"),
                arrivalTime: wx.tcDate(n + " " + t.toTime).format("YYYY-MM-DD HH:mm:ss"),
                departureStationCode: t.fromStationCode,
                arrivalStationCode: t.toStationCode,
                trainCode: t.trainNo,
                trainType: t.trainClass,
                seat: {
                  seatName: t.ticket.seatName,
                  num: t.ticket.seats,
                  price: Number(t.ticket.price)
                }
              }
            }))
          }
        })).filter((function(t) {
          return t
        }))
      } catch (t) {
        return []
      }
    },
    initQuickFilterAB: function(t) {
      var e = this.data.tags || [];
      if (e.length) {
        var a = 5 === this.data.tabIndex ? "HX_TAB_TRANSFERS" : 1 === this.data.tabIndex && "top" === this.data.position ? "HX_TOP_TRANSFERS" : 1 === this.data.tabIndex ? "HX_BOTTOM_TRANSFERS" : "";
        if ("HX_BOTTOM_TRANSFERS" === a || "HX_TAB_TRANSFERS" === a) {
          var r = ["A", "B", "C"].includes(t);
          if (this.setData({
              isNewQuickFilter: r
            }), r) {
            var n = getCurrentPages(),
              o = n[n.length - 1] || {},
              s = this.selectComponent("#fastScreen"),
              f = i(o);
            s && s.setData({
              isNewQuickFilter: r
            }), f && f.setData({
              isNewQuickFilter: r
            }), this.syncCopyFastScreenTags(e), this.triggerEvent("onQucikFilterLoaded", {
              isNewQuickFilter: r,
              tags: e
            }), this.trackNewQuickFilterShow()
          }
        } else this.setData({
          isNewQuickFilter: !1
        })
      } else this.setData({
        isNewQuickFilter: !1
      })
    },
    onQuickFilter: function(t) {
      var e = v.shortObj(t, "detail.tags", []);
      this.doNewQuickFilter(e), this.trackNewQuickFilterClick()
    },
    doNewQuickFilter: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        e = t || [];
      this.setData({
        tags: e
      }), this.scrollHhTop(), this.syncCopyFastScreenTags(e), this.triggerEvent("onQuickFilterTagsSync", {
        tags: e
      }), this.syncFilterFromQuickTags(e)
    },
    syncCopyFastScreenTags: function(t) {
      var e = getCurrentPages(),
        a = i(e[e.length - 1] || {});
      a && a.setQuickFilterTags && a.setQuickFilterTags(t)
    },
    resetQuickFilter: function() {
      if (this.data.isNewQuickFilter && (1 === this.data.tabIndex || "top" === this.data.position)) {
        var t = getCurrentPages(),
          e = t[t.length - 1] || {},
          a = this.selectComponent("#fastScreen"),
          r = i(e);
        if (a && r) {
          var n = a.data.tags || this.data.tags || [];
          r && r.setQuickFilterTags && r.setQuickFilterTags(n)
        }
      }
    },
    onHandleQucikScrollEnd: function(t) {
      var e = v.shortObj(t, "detail.scrollLeft", 0),
        a = this.selectComponent("#fastScreen");
      a && a.setData({
        quickScrollLeft: e
      });
      var r = getCurrentPages(),
        n = i(r[r.length - 1] || {});
      n && n.setData({
        copyQuickScrollLeft: e
      })
    },
    trackNewQuickFilterShow: function() {
      try {
        if (!this.data.isNewQuickFilter) return;
        var t = this.data.tags || [],
          e = function(e) {
            return t.some((function(t) {
              return t && Number(t.tagType) === e
            }))
          },
          a = e(1e3) ? 1 : 0,
          r = e(1001) ? 1 : 0,
          i = e(1002) ? 1 : 0,
          n = {
            tickets: a,
            sametrain: r,
            samestation: i,
            traintransfer: e(1003) ? 1 : 0,
            traintoplane: e(1004) ? 1 : 0,
            traintobus: e(1005) ? 1 : 0,
            expGroup: this.data.quickFilterAB,
            available: a,
            same1: r,
            same2: i
          };
        v.pushEvent("hx-quickfilter-show", n)
      } catch (t) {}
    },
    trackNewQuickFilterClick: function() {
      try {
        if (!this.data.isNewQuickFilter) return;
        var t = this.data.tags || [],
          e = function(e) {
            return t.some((function(t) {
              return t && Number(t.tagType) === e
            }))
          },
          a = (this.data.tags || []).filter((function(t) {
            return t && t._selected
          })),
          r = function(t) {
            return a.some((function(e) {
              return e && Number(e.tagType) === t
            }))
          },
          i = {
            tickets: r(1e3) ? 1 : 0,
            sametrain: r(1001) ? 1 : 0,
            samestation: r(1002) ? 1 : 0,
            traintransfer: r(1003) ? 1 : 0,
            traintoplane: r(1004) ? 1 : 0,
            traintobus: r(1005) ? 1 : 0,
            expGroup: this.data.quickFilterAB,
            available: e(1e3) ? 1 : 0,
            same1: e(1001) ? 1 : 0,
            same2: e(1002) ? 1 : 0
          };
        v.pushEvent("hx-quickfilter-click", i)
      } catch (t) {}
    }
  },
  ready: function() {
    var t = this;
    p.page(N.pageUrl.transferunion + "?wxrefid=" + this.data.qid, 2049, v.getPrevPageUrl(), "", "", "", "", this.data.qid, "", "", "", "", ""), x.getWaConfig((function(e) {
      e && t.setData({
        maxTransferNumber: Number(e.maxTransfer) || "",
        exposureName: e.exposureName
      })
    })), !x.localStore.get("putCacheLast") && setTimeout((function() {
      t.putCache()
    }), 100), this.getCache((function(e, a) {
      var r = !1;
      try {
        r = !!(e && a.data && "0000" == a.data.code && a.data.result.value)
      } catch (t) {}
      t.ev2("click", r ? "1" : "0", "wxtrain", "h5usergetcacheresult-get"), t.h5HasUserInfo = r
    }))
  },
  created: function() {
    this.filterCityFlag = !1
  }
});