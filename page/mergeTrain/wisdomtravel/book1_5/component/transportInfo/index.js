function t(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}
var e, a, i = require("../../../common/js/util"),
  n = require("../../../common/js/config"),
  r = require("../../../common/js/pages"),
  o = (a = r) && a.__esModule ? a : {
    default: a
  },
  s = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: (e = {
    dc: {
      type: Object,
      value: {}
    },
    ac: {
      type: Object,
      value: {}
    },
    ss: {
      type: Array,
      value: [],
      observer: function(t, e) {
        t && t.length > 0 && this.init()
      }
    },
    transfers: {
      type: Array,
      value: []
    },
    logoV: {
      type: String,
      value: ""
    },
    huTc: {
      type: Boolean,
      value: !1
    },
    abModel: {
      type: Object,
      value: {}
    },
    collectReqParams: {
      type: Object,
      value: {}
    },
    transferType: {
      type: String,
      value: ""
    },
    fromSource: {
      type: String,
      value: "1",
      observer: function(t) {
        "2" == t && this.setData({
          isExpand: !0
        })
      }
    },
    transferTitle: {
      type: String,
      value: ""
    },
    showCollapseBtn: {
      type: Boolean,
      value: !1
    },
    ttSeatLoad: {
      type: Boolean,
      value: !1
    },
    laosStations: {
      type: Array,
      value: []
    },
    threeSameTrainType: Number,
    fourthTrainAB: {
      type: String,
      value: "Z"
    },
    threeSameTrain: {
      type: Boolean,
      value: !1
    },
    isTTAndAllSameTrain: {
      type: Boolean,
      value: !1
    },
    ffInfoAb: Boolean,
    enjoyList: {
      type: Array,
      value: []
    },
    signs: {
      type: Object,
      value: {}
    },
    isDifferentStation: {
      type: String,
      value: ""
    },
    tcDuomaiInfo: {
      type: Object,
      value: {}
    },
    hasFlightChangeFreeRefund: Boolean,
    isFromListRecSameTrain: {
      type: Boolean,
      value: !1
    }
  }, t(e, "tcDuomaiInfo", {
    type: Object,
    value: {}
  }), t(e, "transferServiceConfig", {
    type: Object,
    value: null
  }), t(e, "enjoyTitle", {
    type: Array,
    value: []
  }), t(e, "planInfo", {
    type: Object,
    value: {}
  }), t(e, "tg_Type", {
    type: String,
    value: ""
  }), t(e, "book15NewStyle", {
    type: Boolean,
    value: !1
  }), t(e, "planCode", {
    type: String,
    value: ""
  }), t(e, "kongkongB15service", {
    type: Boolean,
    value: !1
  }), e),
  data: {
    fs: [],
    isExpand: !1
  },
  newUITrackCache: null,
  attached: function() {
    this.init()
  },
  ready: function() {},
  methods: {
    onCollapse: function() {
      this.setData({
        isExpand: !this.data.isExpand
      }), this.newUITrack("hx-b15-viewAll-click")
    },
    newUITrack: function(t) {
      if (!this.newUITrackCache) {
        var e = this.data.fs || [],
          a = {};
        if (e && e.length > 0) {
          var i = e[0],
            n = e[e.length - 1];
          a.fromcity = i.fromCity || "", a.fromcityid = i.fromCityId || i.fromCityID || "", a.tocity = n.toCity || "", a.tocityid = n.toCityId || n.toCityID || "", a.fromdate = i.fromDate ? String(i.fromDate).slice(0, 10) : i.fromDateTime ? String(i.fromDateTime).slice(0, 10) : ""
        }
        a.planCode = this.data.planCode || "", a.category = function(t) {
          if (!t || t.length < 2) return "";
          var e = function(e) {
              return t[e].seating && 3 === t[e].seating.flag
            },
            a = function(e) {
              return t[e].seating && 2 === t[e].seating.flag
            };
          if (2 === t.length) {
            var i = e(0),
              n = a(1);
            return i && n ? "buymore_same_train_buymore" : i ? "buymore_same_train" : n ? "same_train_buymore" : "same_train"
          }
          if (3 === t.length) {
            var r = e(0);
            return a(2) ? "three_same_train_buymore" : r ? "buymore_three_same_train" : "three_same_train"
          }
          return t.length >= 2 && isAllSameTrain ? 2 === t.length ? "same_train" : 3 === t.length ? "three_same_train" : "" : ""
        }(e), this.newUITrackCache = a
      }
      s.pushEvent(t, this.newUITrackCache)
    },
    onShowTransferGuide: function() {
      this.triggerEvent("show-tt-transport-info-pop", {
        fs: this.data.fs
      }), this.data.book15NewStyle && this.newUITrack("hx-b15-huanzuo-click")
    },
    init: function() {
      var t = this,
        e = this.data,
        a = e.ss;
      if (e.transfers, e.collectReqParams, "FF" == this.data.transferType && a && 2 == a.length) {
        var i = a[0].toStationShortName !== a[1].fromStationShortName,
          n = a[0].toStationShortName !== a[1].fromStationShortName || a[0].toAirportTerminal !== a[1].fromAirportTerminal;
        a.map((function(t) {
          t.diffPlace = i, t.diffPlaceDot = n
        }))
      }
      var r = a.filter((function(t) {
        return t.seating && (2 == t.seating.flag || 3 == t.seating.flag)
      }));
      this.setData({
        trainMore: r.length
      }), this.setData({
        fs: a
      }, (function() {
        a && a.length > 0 && !t.trackByShow && t.trackByTransferMap()
      }))
    },
    travelDeal: function(t) {
      for (var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = [], n = 0; n < t.length; n++) {
        var r = t[n],
          o = {
            tt: r.tst,
            dt: r.dt,
            at: r.at,
            dst: r.dst,
            ast: r.ast,
            td: r.td,
            ad: r.ad,
            type: e.g5 ? "g5" : ""
          };
        switch (o.tt) {
          case 1:
            var s = r.f;
            o = Object.assign(o, {
              fn: s.fn,
              ac: s.ac,
              an: s.an,
              icsf: s.icsf,
              obf: s.obf,
              da: s.da,
              aa: s.aa,
              sts: s.sts,
              ss: s.si,
              isOver90Day: (0, i.getFlyOffTimeIsOver90Day)(o.dt)
            }), a.push(o);
            break;
          case 2:
          case 3:
            var c = r.t;
            o = Object.assign(o, {
              dsc: c.fsc,
              asc: c.tsc,
              dsn: c.fs,
              asn: c.ts,
              tn: c.tn,
              sn: c.sn,
              car: Object.assign(r.c || {}, {
                content: r.c && r.c.price ? "间隔" + parseInt(r.c.d) / 1e3 + "公里，购买接送机换乘仅需" + r.c.td + "分钟" : "查看换乘攻略"
              })
            }), a.push(o);
            break;
          case 4:
            var f = r.b;
            o = Object.assign(o, {
              dsc: f.fsc,
              asc: f.tsc,
              dsn: f.fs,
              asn: f.ts,
              tn: f.tn,
              sn: f.sn,
              car: Object.assign(r.c || {}, {
                content: r.c && r.c.price ? "间隔" + parseInt(r.c.d) / 1e3 + "公里，购买接送机换乘仅需" + r.c.td + "分钟" : "查看换乘攻略"
              })
            }), a.push(o)
        }
      }
      return a
    },
    trainStopClick: function(t) {
      if ("2" != this.data.fromSource) {
        var e = t.target.dataset.train || (t.detail || {}).train || {},
          a = {
            fromCityCode: e.fromStationCode,
            toCityCode: e.toStationCode,
            fromCity: e.fromCity,
            toCity: e.toCity,
            trainNo: e.trainNo || e.trafficNo,
            fromDate: e.fromDateTime.split(" ")[0]
          };
        this.triggerEvent("stop-over-click-fun", {
          train: a
        })
      }
    },
    sameTrainStopClick: function(t) {
      var e = this.data,
        a = e.tcDuomaiInfo,
        i = e.fs,
        n = null;
      if ("2" != this.data.fromSource || this.data.book15NewStyle) {
        if (a && a.buyMoreSegment) {
          var r = a || {},
            o = r.flag,
            s = r.onStationCode,
            c = r.offStationCode,
            f = r.offStation,
            l = r.onStation;
          n = {
            fromCityCode: 3 == o ? s : i[0].fromStationCode,
            toCityCode: 3 == o ? i[1].toStationCode : c,
            fromCity: 3 == o ? l : i[0].fromStation,
            toCity: 3 == o ? i[1].toStation : f,
            trainNo: i[0].trainNo || i[0].trafficNo,
            fromDate: i[0].fromDateTime.split(" ")[0]
          }
        } else {
          var u = t.target.dataset.train || i,
            h = u.length;
          h && (n = {
            fromCityCode: u[0].fromCityCode,
            toCityCode: u[h - 1].toCityCode,
            fromCity: u[0].fromCity,
            toCity: u[h - 1].toCity,
            trainNo: u[0].trainNo || u[0].trafficNo,
            fromDate: u[0].fromDateTime.split(" ")[0]
          })
        }
        n && (this.triggerEvent("stop-over-click-fun", {
          train: n
        }), this.data.book15NewStyle && this.newUITrack("hx-b15-stopoverStation-click"))
      }
    },
    travelFrDeal: function(t) {
      for (var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, a = [], n = 0; n < t.length; n++) {
        var r = t[n],
          o = {
            tt: r.tst,
            dt: r.dt,
            at: r.at,
            dst: r.dst,
            ast: r.ast,
            td: r.td,
            ad: r.ad,
            type: e.g5 ? "g5" : "",
            isn: r.isn,
            dcn: r.dc && r.dc.cn,
            acn: r.ac && r.ac.cn
          },
          s = r.f;
        o = Object.assign(o, {
          fn: s.fn,
          ac: s.ac,
          an: s.an,
          icsf: s.icsf,
          obf: s.obf,
          da: s.da,
          aa: s.aa,
          sts: s.sts,
          ss: s.ss,
          si: s.si,
          isOver90Day: (0, i.getFlyOffTimeIsOver90Day)(o.dt)
        }), a.push(o)
      }
      var c = [],
        f = [],
        l = [];
      return a && a.length && (a.forEach((function(t) {
        1 === t.isn ? f.push(t) : l.push(t)
      })), c = [f, l]), c
    },
    trackByTransferMap: function() {
      var t = this,
        e = this.selectComponent("#ttTransfer"),
        a = this.data.transferType;
      wx.createSelectorQuery().in(e || this).select("#transferGuide").boundingClientRect((function(e) {
        if (e) {
          t.trackByShow = !0;
          var i = {
            trafficType: a
          };
          s.pushEvent("hxwx-new-zxxz-hcdh-show", i)
        }
      })).exec()
    },
    ffTransferClick: function(t) {
      var e = t.currentTarget.dataset,
        a = e.show,
        i = e.transfertype,
        n = e.index;
      if (a && "FF" === i && 0 === n) {
        var r = this.data.enjoyList;
        this.triggerEvent("show-enjoy-detail", {
          enjoyList: r,
          type: "enjoy"
        }, {
          bubbles: !0,
          composed: !0
        })
      }
    },
    transferClick: function() {
      if ("FF" === this.data.transferType) {
        var t = this.data.enjoyList;
        this.triggerEvent("show-enjoy-detail", {
          enjoyList: t,
          type: "tips"
        }, {
          bubbles: !0,
          composed: !0
        })
      } else this.triggerEvent("transfer-click-fun")
    },
    transferMapClick: function(t) {
      s.pushEvent("hxwx-new-zxxz-train-zzhc-click", {
        trafficGuide: "换乘导航"
      }), this.triggerEvent("transfer-map-click-fun", t)
    },
    transferTipClick: function(t) {
      s.pushEvent("hxwx-new-zxxz-train-zzhc-click", {
        trafficGuide: "换乘攻略"
      }), this.triggerEvent("transfer-tip-click-fun", t.currentTarget.dataset)
    },
    transferTipClick2: function(t) {
      s.pushEvent("hxwx-new-zxxz-train-zzhc-click", {
        trafficGuide: "换乘攻略"
      }), this.triggerEvent("transfer-tip-click-fun", t.detail)
    },
    checkStopFun: function(t) {
      if ("2" != this.data.fromSource) {
        var e = t.detail.ss,
          a = this.selectComponent("#stopPop");
        a && a.setConfig({
          title: "经停信息",
          zIndex: 110,
          closeTouch: !0,
          closeStyle: "left: 12rpx; bottom: 12rpx;",
          headStyle: "padding-top: 46rpx;"
        }).show(), this.setData({
          stopList: e
        })
      }
    },
    checkServiceFun: function(t) {
      var e = t.detail,
        a = e.dac,
        n = e.aac,
        r = e.fn,
        s = e.dt,
        c = e.casac,
        f = e.cascsa,
        l = e.meal,
        u = e.type,
        h = e.operateFlight;
      "iflight" === u ? (0, i.jumpH5PageAuth)({
        url: o.default.comfortPageiFlight,
        requestParam: {
          depPortCode: a,
          arrPortCode: n,
          flightNo: r,
          deptDate: s,
          meal: l || 0,
          auth: 1
        }
      }) : (0, i.jumpH5PageAuth)({
        url: o.default.comfortPageV2,
        requestParam: {
          dac: a,
          aac: n,
          flightNo: h && h.flightNo ? h.flightNo : r,
          saleFlightNo: r,
          date: s,
          casac: c || "",
          cascsa: f || ""
        }
      })
    },
    jumpAirportBrief: function(t) {
      var e = t.detail.apc;
      (0, i.jumpH5Page)(n.h5Host + "/flightnami/" + e)
    },
    closePopMask: function() {
      this.triggerEvent("closeTripDetails")
    },
    checkEnjoyDetail: function(t) {
      var e = ((t || {}).detail || {}).enjoyList || [];
      this.triggerEvent("show-enjoy-detail", {
        enjoyList: e,
        type: "enjoy"
      }, {
        bubbles: !0,
        composed: !0
      })
    }
  }
});