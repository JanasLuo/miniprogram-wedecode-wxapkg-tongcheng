require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  if (Array.isArray(t)) {
    for (var e = 0, i = Array(t.length); e < t.length; e++) i[e] = t[e];
    return i
  }
  return Array.from(t)
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function n(r, a) {
        try {
          var o = e[r](a),
            s = o.value
        } catch (t) {
          return void i(t)
        }
        return o.done ? void t(s) : Promise.resolve(s).then((function(t) {
          n("next", t)
        }), (function(t) {
          n("throw", t)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (t[n] = i[n])
    }
    return t
  },
  r = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js")),
  a = require("../../wistrain/common/common.js"),
  o = {
    TRANSFER: [11],
    FLIGHT: [2, 27, 44, 60],
    FLIGHT_FLIGHT: [31],
    VEHICLE: [3, 4, 5, 8, 10, 26, 41, 50]
  };
module.exports = Behavior({
  methods: {
    getAllCommonConfig: function() {
      var e = this;
      return i(t().mark((function i() {
        var o, s, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = ["airCompaniesAboutyanwuShow", "hxTopListNumConfig", "TransferTipsKey", "FlightCabinRefresh", "TFPlanCode", "zhongzhuanshichangbuzutishi_limitHours", "choosenoproduct_bookingnew", "threeShelfPopShow", "stationConf", "FFOrderFailConfigText", "GuideMultiPersonPurchaseConfig", "configTwoWordVerfiy", "canjunTypeConfig", "hxLeftTicketNums", "cancelReasons", "banner2busTimeLimit", "hxBusListConf", "delayTabChangeTime", "hxList_conf", "hxPredictPriceType", "crossHxConfig", "hxBook2SeatServiceConf", "logoVersion", "hx_zxzz_config", "hx_p25_addSplit_switch", "HxBK15DiscountABValue", "HxBK15DiscountComplianceABValueP24", "HxBK15DiscountComplianceABValueP25", "HxBK15DiscountLayerABValue", "HxBK15DiscountUIABValue", "grabPreRateConfig", "noPassPayConfig", "noPassPayConfigV2", "showNoTicketByLimit", "noTicketExclusive"], t.next = 3, a.getCommonConfig(o, !0);
            case 3:
              s = t.sent, getApp().globalData.hx_commonConfig_cache = n({}, s), c = r.shortObj(s, "crossHxConfig", null), e.setData({
                crossHxConfig: c
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    getAllAbAndSwitch: function() {
      var e = this;
      return i(t().mark((function i() {
        var n, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = ["newgetmoretabconfig", "newgetmoretabconfignew", "20231107_tab_preload", "newcheckbusticket", "moreschemesearchbusnew", "traintabbustest", "traintabbustest", "20240820_NewSametrain", "20241021_wuzhida_banner_list", "20250715_huoqiSkyline", "20250915_trainlistbustabaddB15", "20251026_linjinzhifei", "20250403_youhuiPrice", "20231031_DynamicPackagingText", "20250828_ddfxyhzh", "20260522_noticket_HX", "20251027_lbybanner_TT", "20260423_hxkuaishaiV1", "20260602_flight_tab_price", "20250416_SYJAB", "20250523_RecyclingCommission", "20251210_CommissionDisplayNew", "20251210_AirlineCashBackPrice", "20250520_b15jmjyyfq", "20250707_hfxj", "20251230_shengqianrenwu", "20260311_intelligentSubsidy", "20251202_B2huituiZYSX", "20260317_studentDiscount_wx"], t.next = 3, a.configuration({
                keys: n,
                raw: !0
              }, !0);
            case 3:
              r = t.sent, getApp().globalData.hx_abAndSwitch_cache = {
                page: "page/mergeTrain/preload/list/list",
                srvtime: r && r.srvtime ? r.srvtime : Date.now(),
                iTrainSwitch: r && r.iTrainSwitch && r.iTrainSwitch || {},
                keys: [].concat(n)
              }, getApp().globalData.hx_abAndSwitch_list_cache = {
                page: "page/mergeTrain/preload/list/list",
                srvtime: r && r.srvtime ? r.srvtime : Date.now(),
                iTrainSwitch: r && r.iTrainSwitch && r.iTrainSwitch || {},
                keys: [].concat(n)
              };
            case 6:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    getSplitTabListAB: function() {
      var e = this;
      return i(t().mark((function i() {
        var n, o, s, c, u, h, l, f, g;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = ["20240820_NewSametrain", "20241021_wuzhida_banner_list", "20250715_huoqiSkyline", "20250403_youhuiPrice", "20260423_hxkuaishaiV1", "20260507_gnmxyhjgc1", "20260522_noticket_HX"], t.next = 3, a.configuration({
                keys: n,
                raw: !0
              });
            case 3:
              o = t.sent, s = r.shortObj(o, "iTrainSwitch.20240820_NewSametrain", "Z"), c = r.shortObj(o, "iTrainSwitch.20241021_wuzhida_banner_list", "Z"), u = "A" == r.shortObj(o, "iTrainSwitch.20250715_huoqiSkyline", "Z"), h = r.shortObj(o, "iTrainSwitch.20250403_youhuiPrice", "Z"), l = r.shortObj(o, "iTrainSwitch.20260522_noticket_HX", "Z"), f = r.shortObj(o, "iTrainSwitch.20260423_hxkuaishaiV1", "Z"), g = "A" == r.shortObj(o, "iTrainSwitch.20260507_gnmxyhjgc1", "Z"), e.setData({
                newSametrainAB: s,
                wuzhidaBanner: c,
                huoqiSkylineAB: u,
                listDiscountTagAB: h,
                gnmxyhjgc1AB: g,
                quickFilterAB: f,
                noticketHXListAB: l
              });
            case 12:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    flightTabForSplit: function(e) {
      var n = this;
      return i(t().mark((function i() {
        var r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              r = n.selectComponent("#flightListForTab"), n.getSortAB(), r && r.flightTab(n.tabQueryDate, e);
            case 3:
            case "end":
              return t.stop()
          }
        }), i, n)
      })))()
    },
    setFlightMinPriceForTab: function(t) {},
    filterFlightListForTab: function(e) {
      var r = this;
      return i(t().mark((function e() {
        var i, a, o, s, c, u, h, l, f, g, m, p;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i = r.selectComponent("#flightListForTab")) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return t.next = 5, r.getSortAB();
            case 5:
              a = t.sent, o = r.flightFilter.goFilterData({
                isNearSort: a
              }), s = i.data, c = s.flightData, u = s.nearFlightList, h = s.ffDataList, l = r.flightFilter.data || {}, f = l.filterSort, g = l.filter, m = l.conditions, o && (o.flightData.length < 1 && o.nearFlightList.length < 1 && o.ffDataList.length < 1 ? r.flightFilter.reset() : (c = o.flightData || c, u = o.nearFlightList || u, h = o.ffDataList || h), p = {
                flightData: c,
                nearFlightList: u,
                ffDataList: h
              }, a && (p = n({}, p, {
                flightSortData: {
                  filterSort: f,
                  filter: g,
                  conditions: m
                }
              })), i.setData(p), setTimeout((function() {
                i.updateHeightRecords()
              }), 300));
            case 10:
            case "end":
              return t.stop()
          }
        }), e, r)
      })))()
    },
    busFilterForTab: function(t) {
      var e = this.selectComponent("#busFilter"),
        i = this.selectComponent("#busList");
      if (e && i) {
        var n = t.detail || {};
        n && (this.setData({
          busFilterData: n
        }), n.isFronQuick || this.chooseBusQuickFun(n), i.filterList(n.tag))
      }
    },
    showCashBackPop: function(t) {
      var e = this.selectComponent("#cashBackPop");
      e && e.show()
    },
    showSameTrainTipPop: function() {
      var t = this.selectComponent("#hxSameTrainTipPop");
      t && t.show()
    },
    crossRecMixUnique: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = t.detail || {},
        i = e.category,
        n = e.list || [];
      if (this.setData({
          hxRecMixCount: n.length,
          hxRecMixCountLoaded: !0
        }), "TRANSFER" === i && n && n.length) {
        var r = this.selectComponent("#transfer-list");
        r && r.tofilterData(n)
      }
    },
    getSortAB: function() {
      var e = this;
      return i(t().mark((function i() {
        var n, o;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!e._flightSortABDone) {
                t.next = 2;
                break
              }
              return t.abrupt("return", e.data.flightSortAB);
            case 2:
              return t.next = 4, a.getSMTConfiguration("20251020_feijitabpaixu");
            case 4:
              return n = t.sent, o = "A" === r.shortObj(n, "iTrainSwitch.20251020_feijitabpaixu", "Z"), e._flightSortABDone = !0, e.setData({
                flightSortAB: o
              }), t.abrupt("return", o);
            case 9:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    getHxPlanDiscountData: function(n) {
      var o = this;
      return i(t().mark((function i() {
        var s, c, u, h, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (n) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              if ((s = Object.keys(n).reduce((function(t, i) {
                  var r = n[i],
                    a = r.downData || [],
                    o = r.upData || [],
                    s = [].concat(e(a), e(o)).filter((function(t) {
                      return "TT" === t.type
                    }));
                  return t.concat(s)
                }), [])).length) {
                t.next = 5;
                break
              }
              return t.abrupt("return");
            case 5:
              if ((c = o.getDiscountParams(s)).length) {
                t.next = 8;
                break
              }
              return t.abrupt("return");
            case 8:
              return u = {
                pageId: "S_BOOK_1",
                trips: c,
                source: "HX_MIX_LIST",
                isNewParams: !0
              }, t.next = 11, a.getDiscountTagData(u);
            case 11:
              h = t.sent, l = r.shortObj(h, "data"), o.setData({
                hxMixDiscountTags: l
              });
            case 14:
            case "end":
              return t.stop()
          }
        }), i, o)
      })))()
    },
    showHxMarketingPop: function(t) {
      var e = this.selectComponent("#hxGuideMarketingPop"),
        i = t.detail && t.detail.callBack,
        n = t.detail && t.detail.discountData;
      e && e.show({
        callBack: i,
        discountData: n,
        from: "list"
      }), this.trackByDiscoutGuidePop(n)
    },
    trackByDiscoutGuidePop: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      try {
        r.pushEvent("lby-hx-lichengTagtk-show", {
          youhuiTag: "可优惠" + t.maxDiscountAmount + "元"
        })
      } catch (t) {}
    },
    getDiscountParams: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      try {
        return t.map((function(t) {
          var e = t.transferDtos || [];
          return e.length ? {
            id: t.transferPlanId,
            transferType: t.type,
            combinationType: "transfersResponse",
            price: t.price,
            departureCityId: e[0].fromCityId,
            arrivalCityId: e[e.length - 1].toCityId,
            departureDate: e[0].fromDate,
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
                  seatName: t.seatName,
                  num: t.seats,
                  price: Number(t.price)
                }
              }
            }))
          } : null
        })).filter((function(t) {
          return t
        }))
      } catch (t) {
        return []
      }
    },
    isListCacheLengthMatchNoTicketLimit: function(t, e) {
      var i = Number(e) || 0;
      if (!i || !t) return !1;
      var n = Number(t.min),
        r = Number(t.max);
      return !(!Number.isFinite(n) || !Number.isFinite(r)) && (!(0 >= n || n >= r || r > 1e4) && (i >= n && r >= i))
    },
    resetCrossRecInit: function() {
      this._crossRecInit = {
        banner: !1,
        noTicket: !1,
        noTicketCategory: "",
        noTicketHasData: !1,
        bannerCategories: [],
        bannerHasData: !1
      }
    },
    onCrossRecLoaded: function(t) {
      var e = t && t.detail || {},
        i = e.source;
      if (this._crossRecInit || this.resetCrossRecInit(), "banner" === i) Object.assign(this._crossRecInit, {
        banner: !0,
        bannerCategories: e.categories || [],
        bannerHasData: !!e.hasData
      });
      else {
        if ("noTicket" !== i) return;
        Object.assign(this._crossRecInit, {
          noTicket: !0,
          noTicketCategory: e.category || "",
          noTicketHasData: !!e.hasData
        })
      }
      var n = this.data.noticketHXListAB || "Z";
      if (!!r.shortObj(getApp(), "globalData.hx_commonConfig_cache.noTicketExclusive." + n, !1)) {
        var a = this._crossRecInit || {};
        if (a.banner && a.noTicket) {
          var s = !1;
          if (this.data.canShowNoTicketRec && a.noTicketHasData) {
            var c = o[a.noTicketCategory];
            s = !!(c && c.length && a.bannerCategories.length && a.bannerCategories.some((function(t) {
              return c.includes(Number(t))
            })))
          }
          this.setData({
            hideCrossRecHX: s
          })
        }
      } else this.data.hideCrossRecHX && this.setData({
        hideCrossRecHX: !1
      })
    },
    canShowNoTicketByLimit: function() {
      var t = this.data.isAllNoTicket,
        e = this.data.noticketHXListAB || "Z",
        i = ["B", "C", "D"].includes(e),
        n = r.shortObj(getApp(), "globalData.hx_commonConfig_cache.showNoTicketByLimit." + e),
        a = this.data,
        o = a.listCacheLength,
        s = a.placeholder,
        c = void 0 === s ? [] : s,
        u = this.isListCacheLengthMatchNoTicketLimit(n, o),
        h = i && u && !c.length && o && t;
      this.setData({
        canShowNoTicketRec: h
      }), t && r.pushEvent("lbynoTicket")
    },
    onQuickFilter: function(t) {
      var e = this.selectComponent(5 == this.data.tabIndex ? "#tab-transfer-list" : "#transfer-list");
      if (e) {
        var i = r.shortObj(t, "detail.tags");
        Array.isArray(i) && e.doNewQuickFilter(i)
      }
    },
    onHandleQucikScrollEnd: function(t) {
      var e = this.selectComponent(5 == this.data.tabIndex ? "#tab-transfer-list" : "#transfer-list");
      e && e.onHandleQucikScrollEnd(t)
    },
    onQuickFilterTagsSync: function(t) {
      var e = r.shortObj(t, "detail.tags", []);
      this.setData({
        tagsForFilterNew: (e || []).map((function(t) {
          return Object.assign({}, t)
        }))
      })
    },
    onQucikFilterLoaded: function(t) {
      var e = r.shortObj(t, "detail.isNewQuickFilter"),
        i = r.shortObj(t, "detail.tags", []);
      this.setData({
        isNewQuickFilterForFilterNew: e,
        tagsForFilterNew: i
      })
    },
    getBusTabFeatureList: function(t) {
      if (!t) return null;
      var e = t.busFeature;
      return e ? {
        lineType: e.lineType,
        orderTransRate: e.orderTransRate,
        orderTransRateLevel: e.orderTransRateLevel,
        uv: e.uv,
        uvLevel: e.uvLevel,
        scheduleCount: e.scheduleCount,
        scheduleCountLevel: e.scheduleCountLevel,
        arpu: e.arpu,
        price: e.price,
        avgPrice: e.avgPrice,
        minRuntTime: e.minRunTime
      } : null
    }
  }
});