var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, o) {
        try {
          var i = t[a](o),
            s = i.value
        } catch (e) {
          return void r(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var r = [],
        n = !0,
        a = !1,
        o = void 0;
      try {
        for (var i, s = e[Symbol.iterator](); !(n = (i = s.next()).done) && (r.push(i.value), !t || r.length !== t); n = !0);
      } catch (e) {
        a = !0, o = e
      } finally {
        try {
          !n && s.return && s.return()
        } finally {
          if (a) throw o
        }
      }
      return r
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
    }
    return e
  },
  o = require("../../../../../utils/proxy"),
  i = t(require("../../../../../utils/navigation")),
  s = t(require("../../../../../utils/api")),
  c = require("../../../../../utils/index"),
  u = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, o.$Component)({
  properties: {
    sceneryId: {
      type: String,
      value: ""
    },
    sceneryName: {
      type: String,
      value: ""
    },
    unionId: {
      type: String,
      value: ""
    },
    sceneryInfo: {
      type: Object,
      value: null
    },
    openId: {
      type: String,
      value: ""
    },
    memberId: {
      type: String,
      value: ""
    },
    refId: {
      type: String,
      value: ""
    },
    from: {
      type: String,
      value: ""
    },
    couponNum: {
      type: String,
      value: ""
    },
    titleBarHeight: {
      type: Number,
      value: 0
    },
    statusBarHeight: {
      type: Number,
      value: 0
    },
    hotelCrossAbResult: {
      type: String,
      value: "Z"
    }
  },
  data: {
    nearByHeights: [],
    currentNearByHeight: "auto",
    tabList: [],
    hotHotelList: [],
    hotelPackageList: [],
    sceneryResourceList: [],
    selectedTab: "",
    nearByActiveTabIndex: 0,
    showCouponTip: !1,
    productRecommends: []
  },
  lifetimes: {},
  methods: {
    getChildrenHeights: function() {
      var e = this;
      wx.nextTick((function() {
        try {
          var t = wx.createSelectorQuery().in(e);
          ["recommendNearHotHotel", "recommendNearHotelPacket", "recommendNearScenery"].forEach((function(e) {
            t.select("#" + e).boundingClientRect()
          })), t.exec((function(t) {
            if (t) {
              var r = [];
              t.forEach((function(e) {
                e && e.height && r.push(e.height + "px")
              })), e.setData({
                nearByHeights: r,
                currentNearByHeight: r[0]
              })
            }
          }))
        } catch (e) {
          console.error("getChildHeight error:", e)
        }
      }))
    },
    switchTab: function(e) {
      var t = e.currentTarget.dataset,
        r = t.index,
        n = t.type;
      this.setData({
        selectedTab: n,
        nearByActiveTabIndex: r,
        currentNearByHeight: this.data.nearByHeights[r] || "auto"
      })
    },
    getFetchParams: function() {
      var e = this.data,
        t = e.unionId,
        r = e.openId,
        n = e.memberId,
        o = e.refId,
        s = e.sceneryInfo,
        c = e.sceneryId,
        u = i.default.getOptions(),
        l = u.of,
        d = u.ch,
        h = u.if;
      if (!s) return null;
      var y = s.cityId,
        p = s.cityName,
        m = s.sceneryName,
        f = s.lat,
        g = s.lon,
        v = getApp().wlGlobalData.residentCityId || "",
        b = {
          cla: {
            inner_channel: 48,
            sceneId: 34,
            entranceId: 31
          },
          ga: {
            city_id: y,
            city_name: p,
            city_type: 1
          },
          ua: {
            platFormType: 1,
            userId: t
          },
          pa: {
            stay_date: {
              check_in: "",
              check_out: ""
            }
          },
          eta: {
            sceneryDTO: {
              name: m,
              poiId: c,
              sceneryId: c,
              longitude: g,
              latitude: f
            }
          },
          pra: {
            page_index: 0,
            page_size: 6
          },
          openid: r,
          unionid: t
        };
      return {
        sceneryParams: {
          chooseDestId: Number(y),
          keyword: "",
          tabType: 1,
          page: 1,
          pageSize: 7,
          filters: [],
          isNeedHasUser: t ? 1 : 0,
          userInfo: {
            unionId: t,
            openId: r,
            memberId: n,
            lat: Number(f),
            lon: Number(g),
            locationCityId: Number(y),
            permanentCityId: v ? Number(v) : void 0
          },
          locationPrefix: "当前景点",
          refId: o,
          of: l,
          ch: d,
          ifValue: h,
          allFilters: 0,
          filterStat: 0,
          startSession: 0
        },
        hotHotelParams: b,
        hotelPackageParams: a({}, b, {
          cla: {
            entranceId: 28,
            inner_channel: 48,
            sceneId: 31
          },
          ha: {
            search_features: [{
              filter_id: 150,
              type_id: 1100
            }],
            service_filter_ids: [150]
          }
        })
      }
    },
    fetchRecommendations: function(t, o, i) {
      var u = this;
      return new Promise((function(l) {
        try {
          Promise.all([s.default.searchList({
            params: t
          }), s.default.getRecommendResortAreaSearch({
            params: o
          }), r(e().mark((function t() {
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return e.next = 2, new Promise((function(e) {
                    return setTimeout(e, 20)
                  }));
                case 2:
                  return e.abrupt("return", s.default.getRecommendResortAreaSearch({
                    params: i
                  }));
                case 3:
                case "end":
                  return e.stop()
              }
            }), t, u)
          })))()]).then((function(e) {
            var t = n(e, 3),
              r = t[0],
              o = t[1],
              i = t[2],
              s = [],
              d = [],
              h = [],
              y = [],
              p = !1;
            o && 200 === o.StateCode && o.Body && o.Body.result && o.Body.result.list && o.Body.result.list.length > 0 && (s = u.handleHotelData(o.Body.result.list), p = !0, y.push({
              title: "人气酒店",
              type: "hotHotelList"
            })), i && 200 === i.StateCode && i.Body && i.Body.result && i.Body.result.list && i.Body.result.list.length > 0 && (d = u.handleHotelData(i.Body.result.list), y.push({
              title: "酒店套餐",
              type: "hotelPackageList"
            })), r && 200 === r.StateCode && r.Body && r.Body.resources && r.Body.resources.length > 0 && (h = (r.Body.resources.filter((function(e) {
              return "scenery" === e.bizType && e.resourceId !== u.data.sceneryId
            })) || []).slice(0, 6), u.getProductRecommend(h, r.Body.abTestResult), h = h.map((function(e) {
              return a({}, e, {
                resourceHeadImage: (0, c.newSetImageSize)(e.resourceHeadImage, "400x600"),
                isHidden: !!(e.showPrice && e.showPrice.showDesc || e.showPriceDesc),
                __key: e.resourceId + "_" + e.bizType + "_1"
              })
            })), u.sceneryListUrl = r.Body.sceneryListUrl || "", h.length && y.push({
              title: "周边景点",
              type: "sceneryList"
            })), u.triggerEvent("setRecommendInfo", y.length), u.setData({
              tabList: y,
              hotHotelList: s,
              hotelPackageList: d,
              sceneryResourceList: h,
              selectedTab: y[0] && y[0].type || "",
              showCouponTip: p
            }), l(!0)
          }))
        } catch (e) {
          console.error("fetchRecommendations error:", e), u.triggerEvent("setRecommendInfo", 0), l(!1)
        }
      }))
    },
    init: function() {
      var t = this;
      try {
        var n = this.getFetchParams();
        if (!n) return;
        var a = n.sceneryParams,
          o = n.hotHotelParams,
          i = n.hotelPackageParams;
        wx.nextTick(r(e().mark((function r() {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, t.fetchRecommendations(a, o, i);
              case 2:
                t.getChildrenHeights();
              case 3:
              case "end":
                return e.stop()
            }
          }), r, t)
        }))))
      } catch (e) {
        this.triggerEvent("setRecommendInfo", 0), console.error("获取周边住玩数据失败", e)
      }
    },
    handleHotelData: function(e) {
      return e.map((function(e) {
        var t = e.hotelMinPrice || {
            min_price_sub_coupon_promotion_before: 0,
            min_price_sub_coupon: 0
          },
          r = t.min_price_sub_coupon_promotion_before,
          n = t.min_price_sub_coupon,
          o = r - n,
          i = t.product_labels || [],
          s = [];
        if (i.length > 0 && o > 0) {
          var c = i[0].product_label_name,
            u = i.length;
          s = [c, (u >= 2 ? u + "项" : "") + "已减" + o].filter(Boolean)
        }
        return a({}, e, {
          minPrice: r,
          price: n,
          showTagList: s
        })
      }))
    },
    openRedPacketPop: function() {
      this.triggerEvent("showhotelCouponTip"), u.EventTrack.track(100209)
    },
    getProductRecommend: function(t, n) {
      var a = this;
      return r(e().mark((function r() {
        var o, i, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!(t.length <= 0)) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              if (o = n && n["20260331_WX_BK2xiaoweiba"] || "", (i = t.filter((function(e) {
                  return "B" === o ? e.goodsTypeIds && e.goodsTypeIds.length : e.navBarIdList && e.navBarIdList.length
                })).map((function(e) {
                  var t = e.resourceId,
                    r = e.resourceName,
                    n = e.cityId,
                    a = e.cityName,
                    i = e.baiduLat,
                    s = e.baiduLon,
                    c = e.navBarIdList,
                    u = e.countryId,
                    l = e.goodsTypeIds;
                  return {
                    sceneryId: t || "",
                    name: r,
                    categoryCodeList: "B" === o ? l : c,
                    lat: i,
                    lon: s,
                    locType: "BD09",
                    cityId: n,
                    cityName: a,
                    countryId: u
                  }
                }))).length) {
                e.next = 6;
                break
              }
              return e.abrupt("return");
            case 6:
              return e.prev = 6, e.next = 9, s.default.recommendProduct({
                params: {
                  sceneryInfoList: i,
                  abTestVersionList: [{
                    expNo: "20260331_WX_BK2xiaoweiba",
                    version: o
                  }],
                  userKey: a.data.unionId
                }
              });
            case 9:
              (c = e.sent) && c.Body && c.Body.list && a.setData({
                productRecommends: c.Body.list || []
              }), e.next = 16;
              break;
            case 13:
              e.prev = 13, e.t0 = e.catch(6), console.error("get_productRecommend_error", e.t0);
            case 16:
            case "end":
              return e.stop()
          }
        }), r, a, [
          [6, 13]
        ])
      })))()
    },
    goToListPage: function() {
      var e = "";
      switch (this.data.selectedTab) {
        case "hotHotelList":
          e = this.data.hotHotelList && this.data.hotHotelList[0] && this.data.hotHotelList[0].channelJumpLinkUrl || "", u.EventTrack.track(100216, {
            tabName: "人气酒店"
          });
          break;
        case "hotelPackageList":
          e = this.data.hotelPackageList && this.data.hotelPackageList[0] && this.data.hotelPackageList[0].channelJumpLinkUrl || "", u.EventTrack.track(100216, {
            tabName: "酒店套餐"
          });
          break;
        case "sceneryList":
          var t = i.default.getNewCh("2025");
          e = this.sceneryListUrl + "&ch=" + t, u.EventTrack.track(100216, {
            tabName: "周边景点"
          });
          break;
        default:
          e = ""
      }
      e && i.default.go({
        url: e
      })
    }
  }
});