var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = (t(require("../../../../../../util/regenerator-runtime")), require("../../instance/instance")),
  o = require("../../util/helper"),
  a = require("../../behavior/cardBehavior");
Component({
  behaviors: [a],
  data: {
    isShowjdRecomm: !1,
    headerTop: getApp().globalData.totalNavHeightNew,
    isShowFlightRecomm: !1,
    flightList: [],
    moreLink: "",
    swipSize: "",
    currentSwiper: "",
    isShowicons: !0,
    isTripPlan: !1,
    hasTpLs: !1,
    feedsShowTit: !1,
    feedsUpdate: !1,
    isToGzhb: !1,
    navToolsInAB: ""
  },
  ready: function() {},
  attached: function() {
    var t = this;
    (0, n.setEmptyIns)(this), setTimeout((function() {
      t._exposureEvent("空态页曝光", "^空态页曝光^", "行程助手", "行程空态页面")
    }), 200), this.getHotelRecomd(), this.fetchflightrecommends()
  },
  methods: {
    getTripPlanAB: function(t) {
      this.setData({
        isTripPlan: t || !1
      }), t && this.track("智能规划助手曝光", "^曝光^")
    },
    onNavToolsAB: function(t) {
      this.setData({
        navToolsInAB: t || "Z"
      })
    },
    getTpLs: function(t) {
      this.setData({
        hasTpLs: t
      })
    },
    openTripPlan: function() {
      (0, n.getRootIns)().showTripPlanModal(), this.track("智能规划助手点击", "^点击^按钮:开始规划^"), this.track("智能规划助手曝光", "^开始规划弹屏曝光^")
    },
    toTripPlanLs: function(t) {
      (0, n.getRootIns)().goTripPlanList(t), this.track("智能规划助手点击", "^点击^按钮:查看我的行程^")
    },
    get12306: function(t) {
      "A" != this.data.navToolsInAB && this.track("导入12306曝光", "^入口曝光^")
    },
    onIptOrder: function(t) {
      (0, n.getRootIns)().onIptOrder(t)
    },
    showIcon: function(t) {
      var e = this,
        i = (t || {}).detail,
        n = void 0 === i ? {} : i,
        o = n.show,
        a = n.ls;
      this.setData({
        isShowicons: o
      }), o && a && a.length && setTimeout((function() {
        a.forEach((function(t) {
          e._exposureEvent("金刚位曝光", "^曝光^".concat(t.OperTitle, "^实验号:").concat(t.ABTestKey, "^实验组:").concat(t.ABVersion, "^"), "行程助手", "行程空态页面")
        }))
      }), 200)
    },
    tapIcon: function(t) {
      var e = (t || {}).detail,
        i = (void 0 === e ? {} : e).entry || {},
        n = i.OperTitle,
        o = void 0 === n ? "" : n,
        a = i.ABTestKey,
        s = i.ABVersion;
      "关注航班" == o && this.setData({
        isToGzhb: !0
      }), this._subEventHandle("金刚位点击", "^点击^".concat(o, "^实验号:").concat(a, "^实验组:").concat(s, "^"), "行程助手", "行程空态页面")
    },
    swiperChange: function(t) {
      this.setData({
        currentSwiper: t.detail.current
      })
    },
    feedsInitOk: function(t) {
      var e = wx.tcUtil.get(t, "detail.isInit", !1);
      this.setData({
        feedsShowTit: e
      })
    },
    getHotelRecomd: function() {
      var t = this;
      (0, o._fetchData)("", "/mytourcross/blankpage/arriveCity", "GET").then((function(e) {
        if (e && e.type > 0) {
          if (e.optimalCouponAmount && e.hotelList && e.hotelList.length) {
            var i = e.hotelList.length;
            e.hotelList.length = i > 5 ? 5 : i, e.hotelList.forEach((function(t) {
              t.couponAmount = e.optimalCouponAmount
            }))
          }
          if (3 == e.type && e.hotelList && 0 == e.hotelList.length && (e.type = 2), 3 != e.type || !e.hotelList || !e.hotelList.length || e.hotAreaList && e.hotAreaList.length || e.searchButton && e.searchButton.title || (e.type = 1), e.type > 1) {
            var n = {
              iconUri: "https://pavo.elongstatic.com/i/ori/1tEhVzP4F7W.jpg",
              bgImageUri: "https://pavo.elongstatic.com/i/ori/1tEhVgYJx5K.jpg",
              mainTitle: "一起订更省！酒店6折起，住1晚可返10元",
              mainTitleFontColor: "#FF673E"
            };
            e.bannerInfo ? (e.bannerInfo.mainTitle && (e.bannerInfo.iconUri || (e.bannerInfo.iconUri = n.iconUri), e.bannerInfo.mainTitleFontColor || (e.bannerInfo.mainTitleFontColor = n.mainTitleFontColor)), e.bannerInfo.bgImageUri || (e.bannerInfo.bgImageUri = n.bgImageUri)) : e.bannerInfo = n
          }
          if (e.hotAreaList) {
            var o = e.hotAreaList.length;
            o > 0 ? (e.hotAreaList.length = o > 2 ? 2 : o, e.budgetHotel && e.budgetHotel.title && (e.budgetHotel.type = "map", e.hotAreaList.push(e.budgetHotel))) : e.hotAreaList = []
          }
          var a = function(e) {
            e && e.forEach((function(e) {
              e && t.track("酒店浏览历史曝光", "^".concat(e.title, "^").concat(e.nightsDesc, "^"))
            }))
          };
          if (1 == e.type && (e.hotelList && e.hotelList.length ? a(e.hotelList) : e = null), 2 == e.type)
            if (e.searchHotel || e.hotAreaList && e.hotAreaList.length) {
              var s = e.searchHotel;
              s && t.track("行程推荐酒店曝光", "^".concat(s.title, "^").concat(s.nightsDesc, "^"))
            } else e = null;
          3 == e.type && (e.hotelList && e.hotelList.length || e.hotAreaList && e.hotAreaList.length ? a(e.hotelList) : e = null), e ? (t.track("酒店推荐区曝光", "^曝光^"), t.track("行程推荐曝光", "^国内酒店空态页曝光^")) : t.track("行程推荐无结果", "^无结果原因:数据不全导致^"), t.setData({
            isShowjdRecomm: !!e,
            ctRc: e
          })
        } else t.setData({
          isShowjdRecomm: !1,
          ctRc: null
        }), e && 0 == e.type ? t.track("行程推荐无结果", "^无结果原因:营销/红岸接口返回 type=0^") : t.track("行程推荐无结果", "^无结果原因:营销/红岸接口返回空^")
      })).catch((function(e) {
        t.setData({
          isShowjdRecomm: !1,
          ctRc: null
        }), t.track("行程推荐无结果", "^无结果原因:营销/红岸接口调用报错^")
      }))
    },
    jumpRecHtl: function(t) {
      var e = (t || {}).currentTarget,
        i = (void 0 === e ? {} : e).dataset,
        n = void 0 === i ? {} : i,
        a = n.htl,
        s = n.typ;
      a && a.linkUrl && (0, o.handleWxJump)(a.linkUrl), a && ("his" == s && this.track("酒店浏览历史点击", "^".concat(a.title, "^").concat(a.nightsDesc, "^")), "cty" == s && this.track("行程推荐酒店点击", "^".concat(a.title, "^").concat(a.nightsDesc, "^")))
    },
    jumpBns: function(t) {
      var e = (t || {}).currentTarget,
        i = (void 0 === e ? {} : e).dataset,
        n = (void 0 === i ? {} : i).bns;
      n && n.linkUrl && this.openUrl({
        jumpUrl: n.linkUrl
      }), n && ("map" == n.type ? this.track("地图点击", "") : this.track("行程推荐商圈点击", "^".concat(n.title, "^")))
    },
    jumpMore: function(t) {
      var e = (t || {}).currentTarget,
        i = (void 0 === e ? {} : e).dataset,
        n = (void 0 === i ? {} : i).more;
      n && n.linkUrl && this.openUrl({
        jumpUrl: n.linkUrl
      }), n && this.track("行程推荐搜索bar点击", "^".concat(n.title, "^"))
    },
    fetchflightrecommends: function() {
      var t = this;
      return i(e().mark((function i() {
        var n, a, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, (0, o._fetchData)("", "/mytourapi/mytrip/blankflight");
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              if (n = e.t0, a = (n || {}).recommendList, (s = void 0 === a ? [] : a) && s.length) {
                e.next = 12;
                break
              }
              return e.abrupt("return");
            case 12:
              t.processData(n), t._exposureEvent("特价机票曝光", "^".concat(s[0].origCityName, "^"), "行程助手", "行程空态页面"), e.next = 17;
              break;
            case 15:
              e.prev = 15, e.t1 = e.catch(0);
            case 17:
            case "end":
              return e.stop()
          }
        }), i, null, [
          [0, 15]
        ])
      })))()
    },
    processData: function(t) {
      var e = t.moreLink,
        i = t.recommendList,
        n = i.length,
        o = n > 0;
      if (this.setData({
          isShowFlightRecomm: o
        }), 1 == n || 2 == n || 3 == n ? this.setData({
          swipSize: 1
        }) : 4 == n || 5 == n ? this.setData({
          swipSize: 2
        }) : n >= 6 && this.setData({
          swipSize: 3
        }), 3 == n) i = [
        [i[0], i[1]],
        [i[2]]
      ];
      else if (5 == n) {
        for (var a = [], s = 0; s < n; s += 4) a.push(i.slice(s, s + 4));
        i = a
      } else if (n >= 6) {
        for (var r = [], c = 0; c < n; c += 6) r.push(i.slice(c, c + 6));
        i = r
      } else i = [i];
      i && i.length && i.forEach((function(t) {
        t && t.length && t.forEach((function(t) {
          t && t.origCityName && t.origCityName.length > 3 && (t.origCityName = t.origCityName.substring(0, 2) + "…")
        }))
      })), this.setData({
        flightList: i,
        moreLink: e
      })
    },
    tapFlightRecommend: function(t) {
      var e = t.currentTarget.dataset.item,
        i = e.jumpUrl,
        n = e.destCityName,
        o = e.discount,
        a = e.origCityName,
        s = e.week;
      this._subEventHandle("特价机票点击", "^".concat(a, "^").concat(n, "^").concat(o, "^").concat(s, "^"), "行程助手", "行程空态页面"), i && this.openUrl({
        jumpUrl: i
      })
    },
    tapCheckMore: function() {
      this._subEventHandle("机票查看更多点击", "^^", "行程助手", "行程空态页面"), this.data.moreLink && this.openUrl({
        jumpUrl: this.data.moreLink
      })
    },
    onTabChange: function(t) {},
    onPageScroll: function(t) {},
    onPullDownRefresh: function() {
      var t = this;
      this.setData({
        feedsUpdate: !0
      }, (function() {
        setTimeout((function() {
          t.setData({
            feedsUpdate: !1
          })
        }), 300)
      }))
    },
    onPageShow: function(t) {
      this.setData({
        entryTime: (new Date).getTime()
      }), t && 1 == t.tab && this.data.isToGzhb && (this.setData({
        isToGzhb: !1
      }), (0, n.getRootIns)().refreshList())
    },
    sendCardCount: function() {
      this._exposureEvent("卡片数量", "^cardnumber^0^0^", "行程助手", "行程助手首页焕新")
    },
    onPageHide: function(t) {},
    _exposureEvent: function() {
      this.exposureEventList = this.exposureEventList || [];
      var t = Array.prototype.slice.call(arguments);
      this.allowExposure || void 0 === this.allowExposure ? this._subEventHandle.apply(this, t) : this.exposureEventList && this.exposureEventList.push(t)
    },
    _actionExposureEvent: function(t) {
      var e = this,
        i = (t = t || {}).allowExposure;
      this.allowExposure = i, i && (this.exposureEventList && this.exposureEventList.forEach((function(t) {
        e._subEventHandle.apply(e, t)
      })), this.exposureEventList = null)
    },
    track: function(t, e) {
      this._exposureEvent(t, e, "行程助手", "行程空态页面")
    }
  }
});