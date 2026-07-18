var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function a(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}

function i(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}

function r(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function i(r, o) {
        try {
          var n = e[r](o),
            s = n.value
        } catch (t) {
          return void a(t)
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
var o = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  n = require("../../../utils/proxy"),
  s = e(require("../../../utils/navigation")),
  c = e(require("../../../utils/config")),
  u = e(require("../../../utils/api")),
  l = require("../../../stores/index"),
  h = require("./utils"),
  d = require("../../../utils/scroll"),
  p = e(require("../../../utils/System")),
  f = e(require("../../../utils/util")),
  g = require("../../../utils/index"),
  v = require("../../../track/eventTrack"),
  y = e(require("../../../utils/track")),
  b = e(require("./networkRecover")),
  m = (wx.tn.regeneratorRuntime, require("../../../utils/page"));
(0, n.$Page)({
  options: {
    pureDataPattern: /^_/
  },
  data: {
    headerSticky: !1,
    isShowListRightCross: !1,
    crossInterestInfo: {},
    backToTopVisible: !1,
    videoAutoPlay: !1,
    tabResources: [],
    safeAreaBottom: 0,
    activeTab: 0,
    bodyHeight: 0,
    showKey: 0,
    tabScrollIntoView: [],
    pageVisible: !0,
    cityCardSticky: !1,
    cityCard: null,
    _preventStickyChange: !1,
    _scrollTop: [],
    _showBackToTopCeitical: 1e3,
    _windowHeight: 0,
    _pxRate: 1,
    _stayTimeTrackId: 100584
  },
  _preventStickyTimeout: null,
  onLoad: function(e) {
    var a = this;
    return r(t().mark((function i() {
      var r, o;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return r = (0, l.getListStore)(), a.storeBindings = (0, l.createStoreBindings)(a, {
              store: r,
              fields: {
                cityName: "cityName",
                inited: "inited",
                searchCompleted: "searchCompleted",
                jumpBk3Flag: "jumpBk3Flag",
                hasFaceCouponPop: "hasFaceCouponPop",
                tabList: function() {
                  return r.tabDataList.map((function(t) {
                    return {
                      pageFinished: !!t && t.pageFinished,
                      requestStatus: t ? t.requestStatus : 0
                    }
                  }))
                },
                notice: function() {
                  return r.tabAllInfo && r.tabAllInfo.notice || ""
                },
                cityId: function() {
                  var t = r.cityId || "";
                  return t && t !== this.data.cityId && (this.getSceneryListRightCross(), this.fetchCityCardInfo()), t
                },
                topErrorStatus: function() {
                  var t = r.activeTab,
                    e = r.tabDataList,
                    a = r.tabAllInfo,
                    i = r.inited,
                    o = e[t],
                    n = this.data[t];
                  return !i || a && a.tabInfoList && !(a.tabInfoList.length < 2) || !o || !o.inited || 0 === o.requestStatus || n && n.length ? 0 : o.requestStatus
                },
                _storeActiveTab: function() {
                  var t = r.activeTab;
                  return t !== this.data.activeTab && this.onActiveTabChange(t), t
                }
              }
            }), b.default.start({
              getCityName: h.getCityName,
              reSearch: h.reSearch,
              listStore: r
            }), t.prev = 3, t.next = 6, r.getResidentCity();
          case 6:
            t.next = 11;
            break;
          case 8:
            t.prev = 8, t.t0 = t.catch(3), console.log("list getResidentCity error", t.t0);
          case 11:
            (0, h.initPageParams)(e, a.fetchCityCardInfo), r.setPageScrollTopFn = a.setPageScrollTop, r.setTabResourcesFn = a.setTabResources, getApp().wlGlobalData.isSupportWebp = f.default.getWebpSupport(), o = e.orgpagename || "", getCurrentPages().length > 1 && !o && (o = m.getlastPageUrlWithArgs()), y.default.page.call(a, {
              orgpagename: o,
              innerRefid: e.refid || e.wxrefid || "",
              immediately: !0
            }), v.EventTrack.initConfig().finally((function() {
              v.EventTrack.track(100613)
            }));
          case 20:
          case "end":
            return t.stop()
        }
      }), i, a, [
        [3, 8]
      ])
    })))()
  },
  onShow: function() {
    this.data.jumpBk3Flag && (0, l.getListStore)().setBackListFlag(!0), this.data.pageVisible || (this.fetchCityCardInfo(), this.getSceneryListRightCross()), this.setData({
      showKey: Date.now(),
      pageVisible: !0
    })
  },
  onHide: function() {
    this.setData({
      pageVisible: !1
    })
  },
  onReady: function() {
    var t = this;
    wx.getNetworkType({
      success: function(e) {
        "wifi" === e.networkType && t.setData({
          videoAutoPlay: !0
        })
      }
    });
    var e = p.default.getInfo(),
      a = 1;
    if (e) {
      a = e.windowWidth / 750;
      var i = e.windowWidth / 750 * 40;
      if (e.safeArea && e.safeArea.bottom) {
        var r = e.windowHeight - e.safeArea.bottom;
        r > i && (i = r)
      }
      this.setData({
        _showBackToTopCeitical: e.windowHeight,
        _windowHeight: e.windowHeight,
        _pxRate: a,
        safeAreaBottom: i
      }, (function() {
        t.updateBodyHeight()
      }))
    }
  },
  onUnload: function() {
    b.default.stop(), this.storeBindings && this.storeBindings.destroyStoreBindings()
  },
  onShareAppMessage: function() {
    var t = (0, l.getListStore)(),
      e = t.cityId,
      a = t.cityName,
      i = t.keyword,
      r = o({}, s.default.getOptions(), {
        cityId: e,
        keyword: i
      });
    return {
      title: "超多" + a + "的热门景点，我们一起去玩吧～",
      path: "/page/top/pages/scenery/list/list?" + wx.tcUtil.JsonToQuery(r)
    }
  },
  onPageScroll: wx.tcUtil.throttle((function(t) {
    var e, a = this.data,
      r = a.activeTab,
      o = a.headerSticky,
      n = a.backToTopVisible,
      s = a._preventStickyChange,
      c = a._scrollTop,
      u = a._showBackToTopCeitical,
      l = a._pxRate;
    if (t && t.detail) {
      var h = t.detail.scrollTop,
        d = c[r],
        p = h > u;
      if (p && !n && v.EventTrack.track(100635), this.setData((i(e = {}, "_scrollTop[" + r + "]", h), i(e, "cityCardSticky[" + r + "]", h > 200 * l), i(e, "backToTopVisible", p), e)), !s)(o || !(d > h)) && this.setData({
        headerSticky: h > 0
      })
    }
  }), 200, {
    trailing: !0
  }),
  onPageScrollToUpper: function() {
    this.setData({
      backToTopVisible: !1
    }), this.data._preventStickyChange || this.setData({
      headerSticky: !1
    })
  },
  onPageScrollToLower: function() {
    this.data.inited && (0, l.getListStore)().nextPage()
  },
  setPageScrollTop: function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
      e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
      a = this,
      r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      n = this.data,
      s = n.headerSticky,
      c = n.activeTab,
      u = n.tabList;
    null === o && (o = c), 0 === t && r ? this.setData({
      headerSticky: !1
    }) : e && (this.setData({
      _preventStickyChange: !0
    }), 0 === t && s && (t = 1));
    var l = 1 === t ? "tab_content_holder_sticky_" : "tab_content_holder_";
    if (r) {
      var h = [];
      u.forEach((function(t, e) {
        h.push("" + l + e)
      })), this.setData({
        tabScrollIntoView: h
      }, (function() {
        a.setData({
          tabScrollIntoView: []
        })
      }))
    } else this.setData(i({}, "tabScrollIntoView[" + o + "]", "" + l + o), (function() {
      a.setData({
        tabScrollIntoView: []
      })
    }));
    this._preventStickyTimeout && clearTimeout(this._preventStickyTimeout), this._preventStickyTimeout = setTimeout((function() {
      a.setData({
        _preventStickyChange: !1
      }), a._preventStickyTimeout = null
    }), 1e3)
  },
  backToTop: function() {
    var e = this;
    return r(t().mark((function a() {
      var i;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, (0, d.findLastVisibleBottomNode)("#list_content_" + e.data.activeTab + " >>> .list-card");
          case 3:
            i = t.sent, e.setPageScrollTop(0), v.EventTrack.track(100636, i), t.next = 11;
            break;
          case 8:
            t.prev = 8, t.t0 = t.catch(0), e.setPageScrollTop(0);
          case 11:
          case "end":
            return t.stop()
        }
      }), a, e, [
        [0, 8]
      ])
    })))()
  },
  getSceneryListRightCross: function() {
    var e = this;
    return r(t().mark((function i() {
      var r, o, n, h, d, p, f, g, y, b, m, T, S, w, k, C, I;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return r = (0, l.getListStore)(), o = r.cityId, n = r.cityName, h = r.locationInfo, d = r.user, p = {
              unionId: d && d.unionId || "",
              openId: d && d.openId || "",
              userLocationCityId: h && h.cityId || "",
              userLocationCityName: h && h.cityName || "",
              userSelectCityId: o,
              userSelectCityName: n,
              platId: c.default.platId,
              showTrafficCouponList: !0,
              newEdition: !0,
              apiVersion: "1.0.2",
              searchChannel: s.default.getOptions().channelOrigin ? 1 : 0
            }, t.prev = 2, t.next = 5, u.default.getSceneryListRightCross({
              params: p
            });
          case 5:
            f = t.sent, g = !1, f && 200 == f.code && f.data ? (y = f.data, b = y.sceneryCouponList, m = y.headCrossDiscount, T = void 0 === m ? [] : m, S = y.hasBlackWhale95Discount, w = void 0 === S ? 0 : S, k = y.cityCard, C = k && 1 === k.ifActivity, (b && b.length > 0 || C) && (g = !0, I = [], C && I.push(1 === k.activityType ? "畅游卡" : "超省卡"), 1 === w && I.push("黑鲸会员95折"), I.push.apply(I, a(T.map((function(t) {
              return (t.amount ? "¥" + t.amount : "") + t.title
            })))), v.EventTrack.track(100618, {
              content: I.filter(Boolean).join("&")
            })), e.setData({
              crossInterestInfo: y,
              isShowListRightCross: g
            })) : e.setData({
              isShowListRightCross: g,
              crossInterestInfo: {}
            }), t.next = 13;
            break;
          case 10:
            t.prev = 10, t.t0 = t.catch(2), console.log("getSceneryListRightCross error", t.t0);
          case 13:
          case "end":
            return t.stop()
        }
      }), i, e, [
        [2, 10]
      ])
    })))()
  },
  setTabResources: function(t, e, a) {
    var r = this.pickCardInfo(a, t),
      o = this.data.tabResources[t] || [],
      n = 1 === e ? r : o.concat(r);
    this.setData(i({}, "tabResources[" + t + "]", n))
  },
  pickCardInfo: function(t, e) {
    if (!t) return [];
    var a = {},
      i = (0, l.getListStore)();
    if (i.abTestResult) {
      a.hotAndPassengerflow = i.abTestResult["20260127_WX_HotAndPassengerflow"], a.hotTopic = i.abTestResult["20260513_hot_message"];
      var r = i.abTestResult["20260331_WX_BK2xiaoweiba"];
      r && (a["20260331_WX_BK2xiaoweiba"] = r)
    }
    return t.map((function(t) {
      var i = t.benefitsAvailableInfos,
        r = t.detailUrl,
        o = t.atmosphereInfo,
        n = t.bizType,
        s = t.cityId,
        c = t.cityName,
        u = t.comment,
        l = t.commentCount,
        h = t.commentCountDesc,
        d = t.commentScore,
        p = t.commentSummary,
        f = t.globalIndex,
        v = t.herdAtmosphere,
        y = t.hotnessScore,
        b = t.hotnessScoreText,
        m = t.isFree,
        T = t.labelList,
        S = t.locationList,
        w = t.modelScore,
        k = t.navBarIdList,
        C = t.promotionLabelList,
        I = t.rankInfoShow,
        L = t.resourceHeadImage,
        _ = t.resourceId,
        D = t.resourceName,
        x = t.resourceSubName,
        P = t.enName,
        A = t.resourceVideo,
        R = t.resourceVideo360,
        B = t.searchTag,
        N = t.showPrice,
        V = t.showPriceDesc,
        q = t.star,
        H = t.topOrder,
        O = t.gLat,
        F = t.gLon,
        j = t.hotelBusinessList,
        U = t.holidayNotice,
        E = t.hotTopic;
      return {
        abResult: a,
        benefitsAvailableInfos: i,
        detailUrl: r,
        atmosphereInfo: o,
        bizType: n,
        cityId: s,
        cityName: c,
        comment: u,
        commentCount: l,
        commentCountDesc: h,
        commentScore: d,
        commentSummary: p,
        globalIndex: f,
        herdAtmosphere: v,
        hotnessScore: y,
        hotnessScoreText: b,
        isFree: m,
        labelList: T,
        locationList: S,
        modelScore: w,
        navBarIdList: k,
        promotionLabelList: C,
        rankInfoShow: I,
        resourceHeadImage: (0, g.newSetImageSize)(L, "400x600"),
        resourceId: _,
        resourceName: D,
        resourceSubName: x,
        enName: P,
        resourceVideo: A,
        resourceVideo360: R,
        searchTag: B,
        showPrice: N,
        showPriceDesc: V,
        star: q,
        topOrder: H,
        gLat: O,
        gLon: F,
        hotelBusinessList: j,
        hotTopic: E,
        holidayNotice: U,
        isHidden: !!(N && N.showDesc || V),
        __key: _ + "_" + n + "_" + e
      }
    }))
  },
  navigateBack: function() {
    v.EventTrack.track(100585), this.selectComponent("#listDetainmentPopComponent").openDetainmentPop() || s.default.back({
      delta: 1
    })
  },
  refreshPageData: function() {
    (0, l.getListStore)().resetPageData()
  },
  setActiveTab: function(t) {
    var e = this,
      a = t.detail.index;
    this.onActiveTabChange(a, (function() {
      var t = (0, l.getListStore)();
      e.data.activeTab !== t.activeTab && t.setActiveTab(a)
    }))
  },
  onActiveTabChange: function(t, e) {
    var a = this.data,
      i = a._scrollTop,
      r = a._showBackToTopCeitical;
    this.setData({
      activeTab: t,
      backToTopVisible: i[t] > r
    }, (function() {
      e && e()
    }))
  },
  updateBodyHeight: function() {
    var e = this;
    return r(t().mark((function a() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            wx.nextTick((function() {
              var t = e.data,
                a = t._windowHeight,
                i = t._pxRate;
              a && (0, d.getNodeRect)(e, ".list-header").then((function(t) {
                t && t.height && e.setData({
                  bodyHeight: a - t.height + 166 * i
                })
              }))
            }));
          case 1:
          case "end":
            return t.stop()
        }
      }), a, e)
    })))()
  },
  refreshData: function() {
    this.getSceneryListRightCross(), this.setPageScrollTop(0, !1, !0);
    var t = (0, l.getListStore)(),
      e = t.tabAllInfo,
      a = t.tabDataList;
    a && a.length && e && e.tabInfoList && e.tabInfoList.forEach((function(e, i) {
      2 !== e.tabId && a[i] && t.search({
        page: 1,
        tabIndex: i,
        clearTabData: !1
      })
    }))
  },
  fetchCityCardInfo: function() {
    var e = this;
    return r(t().mark((function a() {
      var i, r, o, n, c, h;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return i = (0, l.getListStore)(), r = i.cityId, o = i.user, n = e.data.cityCard, t.prev = 2, t.next = 5, u.default.getCityCardInfo({
              params: {
                cityId: r,
                unionId: o ? o.unionId : "",
                searchChannel: s.default.getOptions().channelOrigin ? 1 : 0,
                pageType: "list"
              }
            });
          case 5:
            c = t.sent, (h = c ? c.Body : null) && 0 === h.whetherHasOrder && h.jumpUrl ? getApp().wlGlobalData.jumpCityCardUrl = h.jumpUrl : getApp().wlGlobalData.jumpCityCardUrl = void 0, n && 0 === n.whetherHasOrder && h && 1 === h.whetherHasOrder && e.refreshData(), e.setData({
              cityCard: h && 1 === h.showStatus ? h : null
            }), t.next = 15;
            break;
          case 12:
            t.prev = 12, t.t0 = t.catch(2), console.error("test 获取畅游卡信息失败:", t.t0);
          case 15:
          case "end":
            return t.stop()
        }
      }), a, e, [
        [2, 12]
      ])
    })))()
  }
});