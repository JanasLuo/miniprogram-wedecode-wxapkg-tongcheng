require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function r(t) {
  if (Array.isArray(t)) {
    for (var e = 0, r = Array(t.length); e < t.length; e++) r[e] = t[e];
    return r
  }
  return Array.from(t)
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function i(o, a) {
        try {
          var n = e[o](a),
            s = n.value
        } catch (t) {
          return void r(t)
        }
        return n.done ? void t(s) : Promise.resolve(s).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var o = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
    }
    return t
  },
  a = e(require("../../../../../../utils/api")),
  n = e(require("../../../../../../utils/navigation")),
  s = require("../../../../../../utils/preFetch"),
  c = e(require("./filter/index")),
  l = e(require("./sideBar/index")),
  u = e(require("./topBar/index")),
  d = e(require("./priceList/index")),
  h = require("../../../../../../track/eventTrack"),
  f = e(require("../../../../../../utils/eventBus"));
wx.tn.regeneratorRuntime;
exports.default = o({}, c.default, l.default, d.default, u.default, {
  initDetailPriceList: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    this.getPriceList(t, e, r), this.refreshPriceList(t, e)
  },
  refreshPriceList: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    getApp().wlGlobalData.refreshPrice = this.getPriceList.bind(this, t, e)
  },
  getPriceListObserverDelay: function() {
    var t = this.data,
      e = t.hotelCrossAbResult,
      r = t.hotelCouponRightsInfo,
      i = t.hotelCrossCouponType,
      o = t.cardInfoList,
      a = void 0 === o ? [] : o;
    return ("B" === e || "C" === e) && r && r.couponList && r.couponList.length && 2 === i || a.length ? 500 : 300
  },
  observePriceListSideBar: function(t) {
    var e = this,
      r = this.getPriceListObserverDelay();
    return this.priceListObserverInitTimer && (clearTimeout(this.priceListObserverInitTimer), this.priceListObserverInitTimer = null), t && t.length ? void(this.priceListObserverInitTimer = setTimeout((function() {
      e.priceListObserverInitTimer = null, e.priceListObserver && (e.priceListObserver.disconnect(), e.priceListObserver = null);
      var r = e.data.hasTopBar ? "#resource-topbar-baseline" : "#resource-filter-baseline";
      e.priceListObserver = e.createIntersectionObserver({
        observeAll: !0
      }).relativeTo(r), e.priceListObserver.observe(".resource-card", (function(r) {
        e.sideBarClickScroll || e.topNavClickScroll || r.intersectionRatio > 0 && (e.priceListObserverTimer && (clearTimeout(e.priceListObserverTimer), e.priceListObserverTimer = null), e.priceListObserverTimer = setTimeout((function() {
          var i = r.dataset.index;
          if (i !== e.data.selectedSideBarIndex)
            if (t.length > 10) {
              var o = e.createSelectorQuery();
              o.select(".side-bar-scroll").scrollOffset(), o.select(".side-bar-scroll").boundingClientRect(), o.select("#sideBar-" + i).boundingClientRect(), o.exec((function(r) {
                var o = Math.floor(r[1].height),
                  a = Math.floor(r[0].scrollHeight),
                  n = Math.floor(r[2].height),
                  s = e.data.sideBarScrollHeight;
                if (a === o);
                else {
                  var c = n * (i + 1);
                  if (c > o) {
                    var l = c - o;
                    l > e.data.sideBarScrollHeight && (s = l)
                  }
                  var u = n * (t.length - i);
                  if (u > o) u - o < e.data.sideBarScrollHeight && (s = 0)
                }
                e.setData({
                  selectedSideBarIndex: i,
                  sideBarScrollHeight: s
                })
              }))
            } else e.setData({
              selectedSideBarIndex: i
            })
        }), 100))
      }))
    }), r)) : void(this.priceListObserver && (this.priceListObserver.disconnect(), this.priceListObserver = null))
  },
  getPriceList: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      n = this,
      s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      c = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    this.priceListLoading = !0;
    var l = this.data,
      u = l.sceneryId,
      d = l.unionId,
      p = l.openId,
      L = l.rpx2px,
      g = l.refid,
      v = l.newSceneryInfo,
      b = L;
    if (!b) {
      var m = getApp().globalData;
      b = m && m.comSystemInfo && m.comSystemInfo.windowWidth ? m.comSystemInfo.windowWidth / 750 : .6
    }
    var I = {
      hotelX: {
        resourceName: this.data.newSceneryInfo.sceneryName,
        wxCardNo: wx.getStorageSync("elCardNo") || "",
        refid: g || "",
        tcityId: this.data.newSceneryInfo.cityId || "",
        cityName: this.data.newSceneryInfo.cityName || "",
        beginDate: this.data.hotHotelData.beginDate || "",
        endDate: this.data.hotHotelData.endDate || ""
      },
      resourceId: u,
      beginDate: e,
      endDate: s,
      unionId: d,
      userKey: d,
      openId: p,
      refid: g,
      apiVersion: "1.0.3"
    };
    a.default.fetchPriceList({
      params: I
    }, function() {
      var a = i(t().mark((function i(a) {
        var l, u, d, p, L, g, m, I, y, B, P, D, w, C, S, T, O, x, H;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!a || 200 !== a.StateCode || !a.Body) {
                t.next = 44;
                break
              }
              if (1001 === a.Body.needRemind && n.getSubscribeUnpricedRecord(), n.moreHotHotel = a.Body.navigationBarList && 1 === a.Body.navigationBarList.length, l = a.Body.abTestResult && "B" === a.Body.abTestResult["20260104_WXIncreasedBenefitAwar"], n.hotelCrossAbResult = a.Body.abTestResult && a.Body.abTestResult["20260413_bk3wxHotelCross"] || "Z", n.barShowSizeLimit = a.Body.barShowSizeLimit, n.allPriceListLength = a.Body.navigationBarList && a.Body.navigationBarList.length || 0, n.sideBarSubPop(n.hotelCrossAbResult), u = a.Body.navigationBarList, d = n.setCityCardStatus(u), u.forEach((function(t) {
                  n.handlePolicyCardData(t.shelfProductList, t);
                  var e = n.options.anchorId === t.navigationBarId;
                  t.isCollapse = !e && 1 === t.needCollapse
                })), n.isOuterNavExist = !(u.some((function(t) {
                  return 0 === t.outNavigationBar
                })) || v && v.themeInfoList.some((function(t) {
                  return 100701 === t.themeId
                }))), n.originalFetchList = u || [], p = n.allPriceListLength > 1, L = void 0, g = void 0, ["B", "C"].includes(n.hotelCrossAbResult) ? (L = p && n.allPriceListLength < 4, g = p && n.allPriceListLength > 3) : (L = !1, g = n.allPriceListLength >= (n.barShowSizeLimit || 2)), m = v && v.businessTimeObj && v.businessTimeObj.bookStatus ? v.businessTimeObj.bookStatus : "", I = a.Body.filterInfos || {}, ("今日已闭园" === m || "今日闭园" === m) && I.filterDays && I.filterDays.length && (I.filterDays = I.filterDays.filter((function(t) {
                  return "订今日" !== t.showName
                })), I = o({}, I, {
                  filterDays: I.filterDays
                })), n.cacheFetchPriceList = u || [], y = (u || []).map((function(t, e) {
                  return 2 > e ? t : {
                    anchorPointId: t.anchorPointId,
                    navigationBarId: t.navigationBarId,
                    navigationBarName: t.navigationBarName,
                    outNavigationBar: t.outNavigationBar
                  }
                })), B = n.renderCollapseBtnList(y), P = n.renderShowPriceList(y, B), n.setData({
                  showPriceListSkeleton: !1,
                  renderPriceList: P,
                  collapseBtnList: B,
                  hasSideBar: g,
                  hasTopBar: L,
                  countryId: a.Body.countryId || 1,
                  abTestResult: a.Body.abTestResult || {},
                  btmBarController: a.Body.btmBarController || {},
                  filterInfo: I,
                  bookDayInfo: a.Body.bookDayInfo || {},
                  filterHeight: I && (I.filterDays && I.filterDays.length || I.filterCrowds && I.filterCrowds.length || I.filterLabels && I.filterLabels.length) ? 100 * b : 0,
                  serverTimeMS: a.Body.serverTime || 0,
                  newSysDate: a.Body.newSysDate,
                  benefitsAbRes: l,
                  hotelCrossAbResult: n.hotelCrossAbResult,
                  outerPriceListInfo: {},
                  hasResourceCityCardTag: d
                }), D = a.Body.navigationBarList.filter((function(t) {
                  return 1 === t.outNavigationBar && "29904" !== t.navigationBarId && "29909" !== t.navigationBarId && !!(t.shelfProductList && t.shelfProductList.length && t.shelfProductList[0].product)
                })).map((function(t) {
                  return t.navigationBarId
                })), w = u.filter((function(t) {
                  return "29904" === t.navigationBarId
                })), C = u.filter((function(t) {
                  return "29909" === t.navigationBarId
                })), !D.length) {
                t.next = 32;
                break
              }
              return t.next = 30, Promise.all([n.getCrossHotel(w), n.getCrossHotHotel(C, u.length), n.getCrossResourceList([].concat(r(D)), a.Body.resourceName)]);
            case 30:
              t.next = 34;
              break;
            case 32:
              return t.next = 34, Promise.all([n.getCrossHotel(w), n.getCrossHotHotel(C, u.length)]);
            case 34:
              S = {
                allPriceListLoaded: !0
              }, T = P.some((function(t) {
                return 0 === t.outNavigationBar
              })), O = P[0] && "29909" === P[0].navigationBarId, x = v && v.themeInfoList.some((function(t) {
                return 100701 === t.themeId
              })), S.hotelCrossCouponType = P.length ? T || x || !O ? 1 : 2 : 0, O && 1 === P.length && P[0].shelfProductList && P[0].shelfProductList[0].hotelJumpInfo && 2 === P[0].shelfProductList[0].hotelJumpInfo.locationType && (S.hotelJumpInfo = P[0].shelfProductList[0].hotelJumpInfo), n.setData(S, (function() {
                wx.nextTick((function() {
                  n.priceListloaded || (n.priceListloaded = !0, n.getTabItemNum("PriceList")), n.renderAllPriceList(u || [])
                })), f.default.emit("openSendCouponPop")
              })), "" !== e || "" !== s || n.data.recommendTabLength || (H = n.selectComponent("#Recommend")) && H.init && H.init(), t.next = 46;
              break;
            case 44:
              n.priceListLoading = !1, n.setData({
                showPriceListSkeleton: !1
              }, (function() {
                if (!n.priceListloaded && (n.priceListloaded = !0, "" === e && "" === s && !n.data.recommendTabLength)) {
                  var t = n.selectComponent("#Recommend");
                  t && t.init && t.init()
                }
              }));
            case 46:
              c && n.originalFetchList && n.originalFetchList.length && n.originalFetchList.forEach((function(t, e) {
                h.EventTrack.track(101282, {
                  item: t,
                  index: e,
                  length: n.originalFetchList.length
                })
              }));
            case 47:
            case "end":
              return t.stop()
          }
        }), i, n)
      })));
      return function(t) {
        return a.apply(this, arguments)
      }
    }())
  },
  getCrossHotel: function(e) {
    var r = this;
    return i(t().mark((function o() {
      return t().wrap((function(o) {
        for (;;) switch (o.prev = o.next) {
          case 0:
            return o.abrupt("return", new Promise(function() {
              var o = i(t().mark((function i(o) {
                var a;
                return t().wrap((function(t) {
                  for (;;) switch (t.prev = t.next) {
                    case 0:
                      if (!(e.length && e[0].shelfProductList && e[0].shelfProductList.length && e[0].shelfProductList[0] && e[0].shelfProductList[0].product && e[0].shelfProductList[0].product.resourceHotelPolicyVoList && e[0].shelfProductList[0].product.resourceHotelPolicyVoList.length)) {
                        t.next = 4;
                        break
                      }
                      o(!0), t.next = 9;
                      break;
                    case 4:
                      if ("" === (a = e[0] && e[0].navigationBarId || "")) {
                        t.next = 8;
                        break
                      }
                      return t.next = 8, r.getCrossResourceList([a]);
                    case 8:
                      o(!0);
                    case 9:
                    case "end":
                      return t.stop()
                  }
                }), i, r)
              })));
              return function(t) {
                return o.apply(this, arguments)
              }
            }()));
          case 1:
          case "end":
            return o.stop()
        }
      }), o, r)
    })))()
  },
  getCrossHotHotel: function(e, r) {
    var o = this;
    return i(t().mark((function a() {
      return t().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return a.abrupt("return", new Promise(function() {
              var a = i(t().mark((function a(n) {
                var c, l, u, d, h;
                return t().wrap((function(a) {
                  for (;;) switch (a.prev = a.next) {
                    case 0:
                      if (e.length) {
                        a.next = 4;
                        break
                      }
                      n(!0), a.next = 21;
                      break;
                    case 4:
                      if ("" === (c = e[0] && e[0].navigationBarId || "")) {
                        a.next = 20;
                        break
                      }
                      if (l = o.isOuterNavExist && o.originalFetchList && o.originalFetchList[0] && "29909" === o.originalFetchList[0].navigationBarId, !getApp().wlGlobalData.HOTEL_CACHE_KEY_FLAG || l) {
                        a.next = 14;
                        break
                      }
                      getApp().wlGlobalData.HOTEL_CACHE_KEY_FLAG = void 0, u = void 0, d = setInterval(i(t().mark((function e() {
                        var i;
                        return t().wrap((function(t) {
                          for (;;) switch (t.prev = t.next) {
                            case 0:
                              if (i = wx.getStorageSync(s.HOTEL_CACHE_KEY), console.log("getCrossHotHotel setInterval"), !i) {
                                t.next = 18;
                                break
                              }
                              if (u = JSON.parse(i), wx.removeStorageSync(s.HOTEL_CACHE_KEY), d && clearInterval(d), h && clearTimeout(h), !(o.firstLoadHotHotel && (r || 0) > 1 && u && u.sid === o.data.sceneryId)) {
                                t.next = 14;
                                break
                              }
                              o.data.outerPriceListInfo[c] = u.data, o.setHotelFilter(u.data, {}, !0), n(!0), t.next = 17;
                              break;
                            case 14:
                              return t.next = 16, o.fetchHotHotelData(c, {}, !0);
                            case 16:
                              n(!0);
                            case 17:
                              o.firstLoadHotHotel = !1;
                            case 18:
                            case "end":
                              return t.stop()
                          }
                        }), e, o)
                      }))), 100), h = setTimeout(i(t().mark((function e() {
                        return t().wrap((function(t) {
                          for (;;) switch (t.prev = t.next) {
                            case 0:
                              return d && clearInterval(d), t.next = 3, o.fetchHotHotelData(c, {}, !0);
                            case 3:
                              n(!0), o.firstLoadHotHotel = !1;
                            case 5:
                            case "end":
                              return t.stop()
                          }
                        }), e, o)
                      }))), 2e3), a.next = 18;
                      break;
                    case 14:
                      return a.next = 16, o.fetchHotHotelData(c, {}, !0);
                    case 16:
                      n(!0), o.firstLoadHotHotel = !1;
                    case 18:
                      a.next = 21;
                      break;
                    case 20:
                      n(!0);
                    case 21:
                    case "end":
                      return a.stop()
                  }
                }), a, o)
              })));
              return function(t) {
                return a.apply(this, arguments)
              }
            }()));
          case 1:
          case "end":
            return a.stop()
        }
      }), a, o)
    })))()
  },
  fetchHotHotelData: function(e, r, s) {
    var c = this;
    return i(t().mark((function i() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.abrupt("return", new Promise((function(t) {
              var i = wx.getSystemInfoSync().windowWidth,
                l = n.default.getNewCh(2030),
                u = n.default.getIf(),
                d = n.default.getOf(),
                h = parseFloat(((c.data.renderPriceList.length > 1 ? 180 : 40) * (c.data.rpx2px || .5)).toFixed(2)),
                f = (c.data.locationData || {}).TcLocation || {},
                p = c.moreHotHotel ? {
                  pageSize: 10
                } : {},
                L = c.isOuterNavExist && c.originalFetchList && c.originalFetchList[0] && "29909" === c.originalFetchList[0].navigationBarId,
                g = o({
                  pageWidth: i - h,
                  beginDate: c.data.beginDay,
                  endDate: c.data.beginDay,
                  barIds: [e],
                  userKey: c.data.unionId,
                  deviceId: c.data.unionId,
                  resourceId: Number(c.data.sceneryId),
                  unionId: c.data.unionId,
                  openId: c.data.openId,
                  pageFrom: "scenerywxxcx",
                  refid: c.data.refid,
                  uCityId: Number(c.data.locationData.Id),
                  uLng: f.lonbd || "",
                  uLat: f.latbd || "",
                  gpsType: 3,
                  pch: l,
                  pof: d,
                  pif: u,
                  btColor: "linear-gradient(271deg, #00C180 0%, #1BC76E 99%)",
                  ondDayTravelSize: 7,
                  secToken: c.data.sectoken
                }, r, p, {
                  needVibe: L
                }),
                v = c.data.outerPriceListInfo;
              a.default.fetchCrossList({
                params: g
              }, (function(i) {
                if (i && 200 === i.StateCode && i.Body) {
                  var o = i.Body.filter((function(t) {
                    return t.barId === e
                  }));
                  if (o.length)
                    if (v[e] = o[0], c.setHotelFilter(o[0], r, s), "B" === ((o[0].abVersionList || []).find((function(t) {
                        return "20260518_bk3wxHotelCrosspart3" === t.expNo
                      })) || {}).version && c.isOuterNavExist && c.isShowMapTheme) {
                      var a = o[0].htmlList || [],
                        n = [{
                          type: "poi",
                          jumpMapUrl: (a.find((function(t) {
                            return "more" === t.type
                          })) || {}).jumpMapUrl || ""
                        }];
                      a.forEach((function(t) {
                        if ("hotel" === t.type) {
                          var e = (t.geoInfoModelList || []).find((function(t) {
                            return "gcj02" === t.coordinateType
                          })) || {};
                          n.push({
                            type: "hotel",
                            name: t.hotelName || "",
                            price: t.discountPrice || "",
                            hotelId: t.hotelId || "",
                            jumpMapUrl: t.jumpMapUrl || "",
                            lat: e.geoLatitude || "",
                            lon: e.geoLongitude || ""
                          })
                        }
                      }));
                      var l = "",
                        u = (new Date).getHours();
                      u >= 22 && 24 > u ? l = "您可在「离店时间」凌晨5点前入住，「离店时间」中午离店" : u >= 0 && 5 > u && (l = "当前已过0点，已选择今日凌晨5点前入住"), c.setData({
                        showHotelMap: !0,
                        mapHotelList: n,
                        showHotelFilterTips: !!l,
                        hotelFilterTips: l,
                        newHotelMemberInfo: o[0].hotelMemberTypeMap || {}
                      })
                    } t(!0)
                } else v[e] && v[e].htmlList && (v[e].htmlList = []), c.isOuterNavExist && c.isShowMapTheme && c.setData({
                  mapHotelList: []
                }), t(!0)
              }))
            })));
          case 1:
          case "end":
            return t.stop()
        }
      }), i, c)
    })))()
  },
  setHotelFilter: function(t, e, r) {
    var i = this.data.hotHotelData;
    if (t && t.filterInfo) {
      var a = t.filterInfo,
        n = ["sortFilter", "regions", "priceStars"],
        s = i.selectFilter || {},
        c = {};
      r && a && (Object.keys(a).filter((function(t) {
        var e = n.includes(t);
        return e && ("sortFilter" === t && a.sortFilter ? s[t] = [a.sortFilter[0]] : s[t] = []), e
      })), c = {
        "hotHotelData.lowPrice": 0,
        "hotHotelData.highPrice": 1500,
        "hotHotelData.filterInfo": a,
        "hotHotelData.selectFilter": s
      }), this.setData(o({
        "hotHotelData.traceToken": t.traceToken || "",
        "hotHotelData.paramFilerStr": e.filterList
      }, c))
    }
  },
  getCrossResourceList: function(e) {
    var r = this,
      s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    return i(t().mark((function i() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.abrupt("return", new Promise((function(t) {
              if (e.length) {
                var i = wx.getSystemInfoSync().windowWidth,
                  c = n.default.getNewCh(2030),
                  l = n.default.getIf(),
                  u = n.default.getOf(),
                  d = parseFloat(((r.data.renderPriceList.length > 1 ? 180 : 40) * (r.data.rpx2px || .5)).toFixed(2)),
                  f = (r.data.locationData || {}).TcLocation || {},
                  p = {
                    pageWidth: i - d,
                    beginDate: r.data.beginDay,
                    endDate: r.data.beginDay,
                    barIds: e,
                    userKey: r.data.unionId,
                    deviceId: r.data.unionId,
                    resourceId: Number(r.data.sceneryId),
                    unionId: r.data.unionId,
                    openId: r.data.openId,
                    pageFrom: "scenerywxxcx",
                    refid: r.data.refid,
                    uCityId: Number(r.data.locationData.Id),
                    uLng: f.lonbd || "",
                    uLat: f.latbd || "",
                    gpsType: 3,
                    pch: c,
                    pof: u,
                    pif: l,
                    btColor: "linear-gradient(271deg, #00C180 0%, #1BC76E 99%)",
                    ondDayTravelSize: 7,
                    resourceName: s
                  },
                  L = r.data.outerPriceListInfo;
                a.default.fetchCrossList({
                  params: p
                }, (function(i) {
                  if (i && 200 === i.StateCode && i.Body) {
                    var a = i.Body;
                    if (e.forEach((function(t) {
                        var e = a.filter((function(e) {
                          return e.barId === t
                        }));
                        e.length && (e[0] && e[0].dataList && e[0].dataList.length && e[0].dataList.forEach((function(t, i) {
                          if ("29909" !== t.barId && "29904" !== t.barId) {
                            var a = r.handleDaytripLabelList(t, e[0]);
                            e[0].dataList[i] = o({}, t, a)
                          }
                        })), L[t] = e[0])
                      })), a && a.length && e.includes("29915")) {
                      var n = a.find((function(t) {
                        return "29915" === t.barId
                      }));
                      n && h.EventTrack.setAbTestValue(n.mpABTestVersion)
                    }
                    t(!0)
                  } else t(!0)
                }))
              } else t(!0)
            })));
          case 1:
          case "end":
            return t.stop()
        }
      }), i, r)
    })))()
  },
  handleDaytripLabelList: function(t) {
    var e = [],
      r = [];
    return t.lineLabelList.forEach((function(t) {
      "1" === t.labelTypeId ? e.push(t) : "2" === t.labelTypeId && r.push(t)
    })), {
      firstRowLabels: e,
      secondRowLabels: r
    }
  },
  renderAllPriceList: function(t) {
    var e = this;
    this.renderingAllPriceList = !0;
    var r = this.data,
      i = r.outerPriceListInfo,
      a = r.filterCrowdIds,
      n = r.filterLabelIds,
      s = r.filterBenefitIds,
      c = r.newSceneryInfo,
      l = r.filterInfo;
    t.length && (t.forEach((function(t) {
      if (1 === t.outNavigationBar || "29904" === t.navigationBarId) {
        var r = JSON.parse(JSON.stringify(i[t.navigationBarId] || {}));
        if (Object.keys(r).length && t.shelfProductList && t.shelfProductList.length && t.shelfProductList[0] && t.shelfProductList[0].product)
          if (t.shelfProductList[0].product.crossOutResourceLoaded = !0, "29904" === t.navigationBarId) r.resourceHotelPolicyVoList ? t.shelfProductList[0].product.resourceHotelPolicyVoList = r.resourceHotelPolicyVoList : t.outNavigationBarNoData = !0;
          else if ("29915" === t.navigationBarId) r.shelfMpList && r.shelfMpList.length ? (e.handlePolicyCardData(r.shelfMpList, r), t.shelfProductList = r.shelfMpList) : t.outNavigationBarNoData = !0;
        else if (r) {
          var o = t.shelfProductList[0];
          o.product.crossOutResourceData = r, t.shelfProductList = [o]
        } else t.outNavigationBarNoData = !0;
        else t.shelfProductList && t.shelfProductList.length && t.shelfProductList[0] && t.shelfProductList[0].product && (t.outNavigationBarNoData = !0, t.shelfProductList[0].product.crossOutResourceLoaded = !0)
      }
    })), t = t.filter((function(t) {
      return 1 !== t.outNavigationBar || !t.outNavigationBarNoData
    })));
    var u = c && c.businessTimeObj && c.businessTimeObj.bookStatus ? c.businessTimeObj.bookStatus : "";
    if (("今日已闭园" === u || "今日闭园" === u) && l && l.filterDays && l.filterDays.length && (l.filterDays = l.filterDays.filter((function(t) {
        return "订今日" !== t.showName
      })), this.setData({
        filterInfo: o({}, l, {
          filterDays: l.filterDays
        })
      })), a.length || n.length || s.length) this.renderFilterAllPriceList(t);
    else {
      (t || []).forEach((function(r) {
        t.length !== e.allPriceListLength && 1 === r.needCollapse && (r.isCollapse = !1), r.shelfProductList.length ? r.shelfProductList.forEach((function(t) {
          0 === r.outNavigationBar && (t.noResource = !(t.product && t.product.mpInfoList && t.product.mpInfoList.length || t.product && t.product.resourceHotelPolicyVoList && t.product.resourceHotelPolicyVoList.length || t.product && t.product.freeTicketList && t.product.freeTicketList.length))
        })) : r.shelfProductList = [{
          classTypeName: r.navigationBarName,
          noResource: !0,
          product: {
            mpInfoList: []
          }
        }]
      }));
      var d = {},
        h = this.checkHasBar(t);
      h && (d.hasTopBar = h.hasTopBar), this.cacheAllPriceList = JSON.parse(JSON.stringify(t)), this.cacheRenderPriceList = JSON.parse(JSON.stringify(t));
      var f = this.renderCollapseBtnList(t),
        p = this.renderShowPriceList(t, f);
      this.setData(o({
        renderPriceList: p,
        collapseBtnList: f
      }, d), (function() {
        e.priceListLoading = !1, e.renderingAllPriceList = !1, wx.nextTick((function() {
          if (e.observePriceListSideBar(p), e.data.hasTopBar ? e.initTopBarObserver() : e.disconnectTopBarObserver && e.disconnectTopBarObserver(), e.options.anchorId) {
            var t = p.findIndex((function(t) {
              return t.navigationBarId === e.options.anchorId
            }));
            if (-1 !== t) {
              var r = e.data,
                i = r.hotelCrossAbResult,
                o = r.hotelCouponRightsInfo,
                a = r.hotelCrossCouponType,
                n = r.cardInfoList,
                s = ("B" === i || "C" === i) && o && o.couponList && o.couponList.length && 2 === a;
              setTimeout((function() {
                e.setSelectedNavId({
                  currentTarget: {
                    dataset: {
                      index: t,
                      item: p[t]
                    }
                  }
                })
              }), s || n.length ? 500 : 300)
            }
          }
          if (e.data.showInitDateScenePop) {
            var c = e.data.showDateSceneData,
              l = c.navigationBarId,
              u = c.productId,
              d = p.find((function(t) {
                return t.navigationBarId === l
              }));
            if (d) {
              var h = d.anchorPointId,
                f = 0,
                L = 0,
                g = null;
              if (d.shelfProductList.forEach((function(t, e) {
                  (t.product && t.product.mpInfoList ? t.product.mpInfoList : []).forEach((function(t, r) {
                    t.productId === u && (g = t, f = e, L = r)
                  }))
                })), g) {
                var v = e.selectComponent("#policyItem_" + h + "_" + f + "_" + L);
                v && v.useBookPop()
              }
            }
          }
          e.pageLoaded = !0
        }))
      }))
    }
  },
  renderFilterAllPriceList: function(t) {
    var e = this,
      r = this.data,
      i = r.filterCrowdIds,
      a = r.filterLabelIds,
      n = r.filterBenefitIds,
      s = r.filterInfo;
    if (t || (t = JSON.parse(JSON.stringify(this.cacheAllPriceList))), !(i.length || a.length || n.length)) {
      this.cacheRenderPriceList = JSON.parse(JSON.stringify(t));
      var c = this.renderCollapseBtnList(t),
        l = this.renderShowPriceList(t, c);
      return this.setData({
        renderPriceList: l,
        collapseBtnList: c
      }), void(this.priceListLoading = !1)
    }
    this.priceListLoading = !0, t.forEach((function(r) {
      if (0 === r.outNavigationBar || "29004" === r.navigationBarId && r.shelfProductList.find((function(t) {
          return t && t.product && t.product.resourceHotelPolicyVoList && t.product.resourceHotelPolicyVoList.length
        })))(r.shelfProductList || []).forEach((function(t) {
        t && t.product && t.product.mpInfoList && t.product.mpInfoList.length ? t.product.mpInfoList = t.product.mpInfoList.filter((function(t) {
          return e.isContainsFilters(a, t.filterLabelIds) && e.isContainsFilters(i, t.consumersTypes) && e.isContainsFilters(n, t.filterLabelIds)
        })) : t && t.product && t.product.resourceHotelPolicyVoList && t.product.resourceHotelPolicyVoList.length && (t.product.resourceHotelPolicyVoList = t.product.resourceHotelPolicyVoList.filter((function(t) {
          return e.isContainsFilters(a, t.filterLabelIds) && e.isContainsFilters(n, t.filterLabelIds)
        })))
      })), r.shelfProductList = (r.shelfProductList || []).filter((function(t) {
        return t && (t.styleInfo && t.styleInfo.atmosphereUrl || t.product && t.product.mpInfoList && t.product.mpInfoList.length || t.product && t.product.resourceHotelPolicyVoList && t.product.resourceHotelPolicyVoList.length)
      }));
      else if (a.length) {
        var o = (s.filterLabels || []).find((function(t) {
            return "可用优惠" === t.labelName
          })),
          c = o ? o.labelId : "";
        if ("" !== c && -1 !== a.findIndex((function(t) {
            return t === c
          })) && 1 === r.outNavigationBar && !["20994", "29009"].includes(r.navigationBarId))(r.shelfProductList || []).forEach((function(t) {
          t && t.product && t.product.crossOutResourceData && t.product.crossOutResourceData.dataList && (t.product.crossOutResourceData.dataList = t.product.crossOutResourceData.dataList.filter((function(t) {
            return t.hasCoupon
          })))
        })), (r.shelfProductList || []).filter((function(t) {
          return t && t.product && t.product.crossOutResourceData && (t.product.crossOutResourceData.dataList && t.product.crossOutResourceData.dataList.length || t.product.crossOutResourceData.htmlList && t.product.crossOutResourceData.htmlList.length)
        })).length || (r.outNavigationBarNoData = !0)
      }
      r.shelfProductList.length || (r.shelfProductList = [{
        classTypeName: r.navigationBarName,
        product: {
          mpInfoList: []
        }
      }]), r.shelfProductList.forEach((function(t) {
        0 === r.outNavigationBar || "29904" === r.navigationBarId ? t.noResource = !(t.product && t.product.mpInfoList && t.product.mpInfoList.length || t.product && t.product.resourceHotelPolicyVoList && t.product.resourceHotelPolicyVoList.length || t.product && t.product.freeTicketList && t.product.freeTicketList.length) : t.noResource = t.product && t.product.crossOutResourceLoaded && !t.product.crossOutResourceData || !(t.product.crossOutResourceData && t.product.crossOutResourceData.dataList && t.product.crossOutResourceData.dataList.length) && !(t.product.crossOutResourceData && t.product.crossOutResourceData.htmlList && t.product.crossOutResourceData.htmlList.length)
      })), t.length !== e.allPriceListLength && 1 === r.needCollapse && (r.isCollapse = !1)
    }));
    var u = {},
      d = this.checkHasBar(t);
    d && (u.hasTopBar = d.hasTopBar), this.cacheRenderPriceList = JSON.parse(JSON.stringify(t));
    var h = this.renderCollapseBtnList(t),
      f = this.renderShowPriceList(t, h);
    this.setData(o({
      renderPriceList: f,
      collapseBtnList: h
    }, u), (function() {
      e.priceListLoading = !1
    }))
  },
  isContainsFilters: function(t, e) {
    return t.every((function(t) {
      return e.map((function(t) {
        return t.toString()
      })).includes(t.toString())
    }))
  },
  getSubscribeUnpricedRecord: function() {
    var e = this;
    return i(t().mark((function r() {
      var i, o, n, s, c;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return i = e.data, o = i.sceneryId, n = i.unionId, s = {
              resourceId: o,
              userKey: n,
              type: 0
            }, t.next = 4, a.default.subscribeUnpricedRecord({
              params: s
            });
          case 4:
            (c = t.sent) && c.Body && c.Body.list && c.Body.list.length && e.setData({
              unpricedSubscribeList: c.Body.list
            });
          case 6:
          case "end":
            return t.stop()
        }
      }), r, e)
    })))()
  },
  handlePolicyCardData: function(t, e) {
    var r = this.data.windowWidth ? this.data.windowWidth : 375,
      i = this.data.rpx2px;
    if (!i) {
      var o = getApp().globalData;
      i = o && o.comSystemInfo && o.comSystemInfo.windowWidth ? o.comSystemInfo.windowWidth / 750 : .6
    }
    t.forEach((function(t) {
      if (t.product && t.product.mpInfoList && t.product.mpInfoList.length && t.product.mpInfoList.forEach((function(t) {
          var o = /[0-9]/g,
            a = /\+/g,
            n = /\./g,
            s = t.showLabels || [],
            c = (t.emotionLabels || []).map((function(t) {
              return {
                label: t,
                hignLight: !1
              }
            })),
            l = s.concat(c, {
              label: "购买须知",
              hignLight: !1
            }),
            u = Math.floor(80 * i) + Math.floor(10 * i) + Math.floor(14.9 * i) + Math.floor(22 * i),
            d = 11,
            h = 8,
            f = 11;
          (414 == r || 428 == r || 430 == r) && (d = 12, h = 8.8, f = 12.1);
          var p = 0;
          if (2 === t.amountShowType) p = Math.floor(56 * i);
          else {
            var L = void 0;
            L = "29904" === e.navigationBarId ? t.focusAmount : 1 == t.cashbackStatus && 0 !== t.focusPrice ? t.cashbackFocusPrice : t.focusPrice;
            var g = "",
              v = "";
            if ((L = String(L)).length) {
              var b = L.split("."),
                m = ((g = b[0]).match(o) || []).length,
                I = (g.match(/[1]/g) || []).length;
              p += f * (m - I) + h * I, b.length > 1 && (v = b[1], p += 5.6 * i + 12 * v.length * i)
            }
          }
          var y = r - Math.floor(126 * i) - 2 * Math.floor(10 * i) - Math.floor(20 * i) - Math.floor(24 * i),
            B = y - u - p - Math.floor(16 * i);
          t.productShowUrl && (B = y - Math.floor(172 * i) - Math.floor(16 * i));
          var P = [];
          l.forEach((function(t) {
            var e = (t.label.match(o) || []).length,
              r = (t.label.match(a) || []).length,
              s = (t.label.match(n) || []).length;
            P.push((t.label.length - e - r - s) * d + 13 * e * i + 16.5 * r * i + 5.3 * s * i + Math.floor(8 * i) + Math.floor(8 * i))
          }));
          for (var D = 1, w = 0, C = 0, S = [], T = 0; T < P.length && !(D > 2); T++) B > w && w + P[T] <= B ? w += P[T] : (D++, w = P[T]), S[D - 1] = w, C = T;
          D > 2 && (C -= 1), t.showLabelList = l.slice(0, C + 1), 1 === D && 20 > B - w && t.showLabelList.length > 2 && (t.showLabelList[t.showLabelList.length - 2].hasMr = !0);
          var O = "start";
          (t.limitConditionsDes && t.showLabelList || t.discountLabels && t.discountLabels.length || t.showLabelForList && t.showLabelForList.length) && (O = "end"), t.alignItems = O
        })), t.product && t.product.freeTicketList && t.product.freeTicketList.length) {
        var o = [];
        t.product.freeTicketList.forEach((function(t) {
          if (t && t.ticketGroupList && t.ticketGroupList.length) {
            var e = t.ticketGroupList.map((function(t) {
              return t.ticketName
            }));
            o = o.concat(e)
          }
        })), t.product.freeTicketDesc = o.join("、")
      }
    }))
  },
  checkHasBar: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      e = Array.isArray(t) ? t.length : 0,
      r = ["B", "C"].includes(this.hotelCrossAbResult);
    return !r || this.allPriceListLength > 3 ? null : 1 >= e && this.allPriceListLength > 1 ? {
      hasTopBar: !1
    } : void 0
  },
  renderShowPriceList: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
      r = JSON.parse(JSON.stringify(t));
    return r.forEach((function(t, r) {
      (t.shelfProductList || []).forEach((function(i, o) {
        (!(e[r] && e[r][o] && e[r][o].show) || e[r][o].collapsed) && (t.outNavigationBar || "29904" === t.navigationBarId ? "29904" === t.navigationBarId ? i.product.resourceHotelPolicyVoList = i.product.resourceHotelPolicyVoList.slice(0, i.product.showLength) : ["29904", "29909"].includes(t.navigationBarId) || i.product.crossOutResourceData && i.product.crossOutResourceData.dataList.length && (i.product.crossOutResourceData.dataList = i.product.crossOutResourceData.dataList.slice(0, i.product.showLength)) : i.product.mpInfoList = i.product.mpInfoList.slice(0, i.product.showLength))
      }))
    })), r
  },
  renderCollapseBtnList: function() {
    var t = this,
      e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      r = [];
    return e.forEach((function(e) {
      var i = [];
      (e.shelfProductList || []).forEach((function(r, o) {
        var a = !1;
        e.outNavigationBar || "29904" === e.navigationBarId ? "29904" === e.navigationBarId ? a = r.product.resourceHotelPolicyVoList.length > r.product.showLength : ["29904", "29909"].includes(e.navigationBarId) || r.product.crossOutResourceData && r.product.crossOutResourceData.dataList.length && (a = r.product.crossOutResourceData.dataList.length > r.product.showLength) : a = r.product.mpInfoList.length > r.product.showLength, i.push({
          index: o,
          show: a,
          collapsed: !t.data.showInitDateScenePop || t.initDataSceneData.navigationBarId !== e.navigationBarId
        })
      })), r.push(i)
    })), r
  },
  setCityCardStatus: function(t) {
    var e = !1;
    try {
      e = !!(t || []).some((function(t) {
        return 0 === t.outNavigationBar && (t.shelfProductList || []).some((function(t) {
          return (t && t.product && t.product.mpInfoList || []).some((function(t) {
            return (t.showLabelForList || []).some((function(e) {
              if (t.atmosphereTitle || t.productShowUrl) return !1;
              var r = e.extendData && e.extendData.cityCardType;
              return 1 === r || 2 === r
            }))
          }))
        }))
      }))
    } catch (t) {
      console.error("设置畅游卡状态失败", t), e = !1
    }
    return e
  }
});