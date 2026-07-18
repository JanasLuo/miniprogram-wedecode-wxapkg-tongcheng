var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function o(i, c) {
        try {
          var s = t[i](c),
            a = s.value
        } catch (e) {
          return void n(e)
        }
        return s.done ? void e(a) : Promise.resolve(a).then((function(e) {
          o("next", e)
        }), (function(e) {
          o("throw", e)
        }))
      }("next")
    }))
  }
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o])
    }
    return e
  },
  i = (t(require("../../../../utils/track")), t(require("../../../../utils/api.js"))),
  c = require("../../../../../../util/config"),
  s = (t(require("../../../../utils/page")), require("../../../../utils/proxy.js")),
  a = require("../../../../track/eventTrack"),
  r = t(require("../../../../utils/Tracer")),
  l = require("../../../../utils/dateTime.js"),
  d = require("../../../../utils/subscribeMessage"),
  u = require("../../../../utils/util"),
  f = require("../../../../utils/navigation").default,
  m = require("../../../../utils/config"),
  h = m.mobile,
  p = m.wchat17u,
  I = (wx.tn.regeneratorRuntime, getApp());
(0, s.$Component)({
  properties: {
    sceneTicketsData: {
      type: Object,
      value: {}
    },
    sceneryName: {
      type: String,
      value: ""
    },
    selectDate: {
      type: String,
      value: ""
    },
    sceneInfoPopVisible: {
      type: Boolean,
      value: !1
    },
    fromPage: {
      type: String,
      value: "detail"
    },
    fromAgent: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    pixelRatio: 1,
    outShowInfo: null,
    subscribeObj: null,
    visiableSkeleton: !0,
    mountInfo: {
      limitDes: ""
    },
    abResult: "",
    countryId: 1,
    productName: "",
    allConsumers: [],
    priceList: [],
    holidaySettings: {},
    selectDate: "",
    selectConsumerId: 0,
    selectedPriceInfo: null,
    bookNoticeInfos: null,
    focusAmount: "--",
    selectPricePolicy: null,
    selectDateItem: null,
    dateSceneLocation: "",
    tipsAnimation: "",
    stockType: -1,
    scrollHeight: 0,
    isMultiAttr: !1,
    isSelectedAll: !1,
    verifyVisible: !1,
    verifyContent: !1,
    selectStandByType: 0,
    sceneStandByType: 0,
    hasSelectedStandBy: !1,
    hasSelectedStandByScene: !1,
    subscribeBtnType: 0,
    showSceneList: [],
    recommendInfoList: [],
    hasRecommendDayTrip: !1,
    selectRecommendId: "",
    selectRecommendInfo: null,
    selectRecommendType: 1,
    recommendScrollLeft: null
  },
  initRecommendInfoList: [],
  loadingRecommend: !1,
  pageWidth: 0,
  rpx2px: .5,
  goPageState: !1,
  isNewSceneSelect: !1,
  scenePopOpenDate: 0,
  isMountlp: !1,
  scrollHeightInterval: null,
  cacheSelectedPolicyId: "",
  cacheSelectDate: "",
  firstLoad: !1,
  firstLoadRecommend: !1,
  noticeExposured: !1,
  verifyTimer: null,
  subscribeList: [],
  lifetimes: {
    attached: function() {
      this.getConfig(), this.scenePopOpenDate = new Date;
      var e = this.data.sceneTicketsData,
        t = e.fromType,
        n = e.selectMountSceneInfos;
      ("orderpage" === t || "editAgent" === t) && (n && n.selectSceneInfos || (this.firstLoad = !0)), this.getMountSceneTicketsPriceList(), this.initScreenData()
    }
  },
  ready: function() {
    var e = this;
    setTimeout((function() {
      var t = e.createSelectorQuery(),
        n = [".all-content", ".content-top", ".content-bottom"];
      n.forEach((function(e) {
        t.select(e).boundingClientRect()
      })), e.scrollHeightInterval && (clearInterval(e.scrollHeightInterval), e.scrollHeightInterval = null), e.scrollHeightInterval = setInterval((function() {
        t.exec((function(t) {
          if (t && t.length === n.length) {
            var o = t.filter((function(e) {
              return !(!e || !e.height)
            }));
            if (o && o.length === n.length) {
              clearInterval(e.scrollHeightInterval), e.scrollHeightInterval = null;
              var i = t[0].height - t[1].height - t[2].height;
              e.setData({
                scrollHeight: parseFloat(i.toFixed(1))
              })
            }
          }
        }))
      }), 500), setTimeout((function() {
        e.scrollHeightInterval && (clearInterval(e.scrollHeightInterval), e.scrollHeightInterval = null)
      }), 5e3)
    }), 1e3)
  },
  methods: {
    initScreenData: function() {
      var e = wx.getSystemInfoSync();
      this.pageWidth = e.windowWidth, this.rpx2px = e.windowWidth / 750, this.setData({
        isiOS: e.system.indexOf("iOS") >= 0,
        windowHeight: e.windowHeight,
        pixelRatio: e.pixelRatio,
        rpx2px: e.windowWidth / 750
      })
    },
    getConfig: function() {
      var e = this,
        t = i.default.getBaseConfig({
          resource: "detailFront"
        }),
        n = i.default.getBaseConfig({
          resource: "bookingftg"
        });
      Promise.all([t, n]).then((function(t) {
        t[0] && t[0].Body && t[0].Body.isNewSceneSelect && (e.isNewSceneSelect = !0), t[1] && t[1].Body && e.setData({
          subscribeObj: t[1].Body
        })
      }))
    },
    chooseConsumer: function(e, t) {
      var n = this,
        o = e.currentTarget.dataset.consumerid,
        i = this.data,
        c = i.selectConsumerId,
        s = i.mountInfo,
        a = i.selectDate,
        r = i.allConsumers,
        l = i.scrollHeight,
        d = i.rpx2px;
      if (c !== o) {
        var u = s.limitCondition && s.limitCondition.filter((function(e) {
            return e.crowdCategory === o
          })),
          f = "";
        if (r && 1 === r.length ? f = s.limitConditionsDes || u.length && u[0].shortDes : u.length && (u.forEach((function(e) {
            e.shortDes ? f += e.shortDes + " | " : e.des && (f += e.des + " | ")
          })), f = f.replace(/[|]\s+$/, "")), this.data.scrollHeight > 0) {
          var m = s.limitDes || "";
          "" === m && "" !== f ? this.setData({
            scrollHeight: parseFloat((l - 40 * d).toFixed(1))
          }) : "" !== m && "" === f && this.setData({
            scrollHeight: parseFloat((l + 40 * d).toFixed(1))
          })
        }
        var h = this.handleDayList(JSON.parse(JSON.stringify(s.dayList || [])), {
          selectConsumerId: o,
          selectPricePolicy: null
        }).map((function(e, t) {
          return n.renderPriceCalendarItem(e, t)
        }));
        this.setData({
          "selectedPriceInfo.selectPriceInfo": null,
          focusAmount: "--",
          selectPricePolicy: null,
          outShowInfo: null,
          selectDateItem: null,
          selectConsumerId: o,
          priceList: h,
          "mountInfo.limitDes": f,
          showSceneList: this.renderInitScene(s && s.allSceneInfos)
        }, (function() {
          t || "" === a || (t = a);
          var e = h.find((function(e) {
            return e.buildDate === t && !e.disabled
          }));
          1 !== h.length || "" !== a && e || (e = h[0]), e ? n.selectDateFn(e.buildDate) : n.setData({
            selectDate: "",
            subscribeBtnType: 0,
            selectStandByType: 0
          }), n.updateHintText()
        }))
      }
    },
    selectTipFn: function(e) {
      var t = this,
        n = this.data,
        o = n.allConsumers,
        i = n.selectConsumerId,
        c = n.selectDate,
        s = n.showSceneList,
        a = n.selectedPriceInfo,
        r = n.recommendInfoList,
        l = n.selectRecommendId,
        d = n.hasRecommendDayTrip;
      return (!e || ["date", "scene", "recommend"].includes(e)) && o.length > 1 && !i ? (this.setData({
        tipsAnimation: "consumer",
        dateSceneLocation: "consumer-location"
      }), wx.showToast({
        title: "请选择使用人群",
        icon: "none",
        duration: 2e3
      }), setTimeout((function() {
        t.setData({
          tipsAnimation: ""
        })
      }), 2e3), !1) : e && !["scene", "recommend"].includes(e) || c ? e && "recommend" !== e || a.selectPriceInfo || !s.length ? !(!e && r.length && !l) || (this.setData({
        tipsAnimation: "recommend",
        dateSceneLocation: "recommend-location"
      }), wx.showToast({
        title: "请选择" + (d ? "套餐" : ""),
        icon: "none",
        duration: 2e3
      }), setTimeout((function() {
        t.setData({
          tipsAnimation: ""
        })
      }), 2e3), !1) : (s.some((function(e, n) {
        return !e.areaSelected && (t.setData({
          dateSceneLocation: "scene-location-" + n
        }), wx.showToast({
          title: "请选择" + e.contentTypeName,
          icon: "none",
          duration: 2e3
        }), !0)
      })), !1) : (this.setData({
        tipsAnimation: "date",
        dateSceneLocation: "date-location"
      }), wx.showToast({
        title: "请选择使用日期",
        icon: "none",
        duration: 2e3
      }), setTimeout((function() {
        t.setData({
          tipsAnimation: ""
        })
      }), 2e3), !1)
    },
    selectDateFn: function(e) {
      var t = this,
        n = e && e.detail ? e.detail : e,
        o = this.data.priceList.find((function(e) {
          return e.buildDate === n
        }));
      if (o && (n != this.data.selectDate || !e.detail)) {
        if (o.disabled) {
          if (this.data.selectDate !== n) return void(o.disabledDesc && "" !== o.disabledDesc && wx.showToast({
            title: "该日期" + o.disabledDesc,
            icon: "none",
            duration: 2e3
          }));
          n = "", o = null
        }
        if (this.selectTipFn("date")) {
          var i = this.data.priceList,
            c = !1;
          if (this.data.isMultiAttr)
            if (this.data.selectPricePolicy && (i = this.refreshCalendarPrice(i, {
                selectPricePolicy: null
              }), c = !0), (this.data.mountInfo.dayList || []).find((function(e) {
                return 2 === e.precastType
              }))) {
              i = this.unSelectedResetPrecastType(i), c = !0;
              var s = (this.data.mountInfo.dayList || []).find((function(e) {
                return e.day === n
              }));
              s && s.precastType !== o.precastType && (o.precastType = s.precastType)
            } c && this.setData({
            priceList: i,
            isSelectedAll: !1
          });
          var a = 0;
          if (this.data.selectConsumerId && 2 === o.allStandByDay && o.details && o.details.length) {
            var r = o.details.find((function(e) {
              return e.consumerId === t.data.selectConsumerId
            }));
            r.outScene && 1 === r.outScene ? a = 1 : r.needScene && 1 === r.needScene && (a = 2)
          }
          var l = this.renderSubscribeBtnType(o),
            d = this.data,
            u = d.selectRecommendInfo,
            f = d.scrollHeight,
            m = d.rpx2px,
            h = u && u.jumpInfo && u.jumpInfo.reservationType;
          this.setData({
            selectDate: n,
            selectDateItem: o,
            subscribeBtnType: l,
            selectStandByType: o.allStandByDay,
            sceneStandByType: a,
            "selectedPriceInfo.selectPriceInfo": null,
            focusAmount: "--",
            selectPricePolicy: null,
            outShowInfo: null,
            recommendInfoList: o.recommendInfo ? this.data.mountInfo.allSceneInfos && this.data.mountInfo.allSceneInfos.showList && this.data.mountInfo.allSceneInfos.showList.length ? o.recommendInfo ? JSON.parse(JSON.stringify(this.initRecommendInfoList)) : [] : this.data.recommendInfoList : [],
            selectRecommendId: "",
            selectRecommendType: 1,
            selectRecommendInfo: null,
            scrollHeight: h && f > 0 ? parseFloat((f + 38 * m).toFixed(1)) : f
          }, (function() {
            "" !== n && t.getMountTicketsDetail(o, n), t.data.recommendInfoList.length > 2 && t.recommendScrollToLeft(), t.updateHintText()
          }))
        }
      }
    },
    getMountSceneTicketsPriceList: function() {
      var e = this,
        t = this.data.sceneTicketsData,
        n = void 0 === t ? {} : t,
        o = n.policyId,
        c = void 0 === o ? "" : o,
        s = n.sceneryId,
        r = void 0 === s ? "" : s,
        l = n.productId,
        d = void 0 === l ? "" : l,
        u = n.unionid,
        f = n.fromType,
        m = n.selectDate,
        h = void 0 === m ? "" : m,
        p = n.selectMountSceneInfos,
        I = void 0 === p ? {} : p,
        y = n.navigationBarId,
        g = {
          resourceId: r,
          policyId: c,
          selectDate: h,
          productId: d,
          userKey: u,
          unionId: u,
          navBarId: void 0 === y ? "" : y
        };
      i.default.mountSceneTicketsPriceList({
        params: g
      }, (function(t) {
        if (t && 200 == t.StateCode && t.Body) {
          var n = t.Body,
            o = n.allConsumers,
            i = n.dayList,
            c = void 0 === i ? [] : i,
            s = n.productName,
            r = n.holidayDesSetting,
            l = n.allSceneInfos,
            d = void 0 === l ? null : l,
            u = n.abtest,
            m = void 0 === u ? "" : u,
            p = (n.abTestResult, n.countryId),
            y = n.recommendInfoVos,
            g = void 0 === y ? [] : y,
            S = c.find((function(e) {
              return !!(e && e.details && e.details.length) && !!e.details.find((function(e) {
                return e && e.containPolicyIds && e.containPolicyIds.length > 1
              }))
            }));
          e.initRecommendInfoList = g, e.setData({
            visiableSkeleton: !1,
            isMultiAttr: !!S,
            mountInfo: t.Body,
            allConsumers: o,
            priceList: e.handleDayList(JSON.parse(JSON.stringify(c)), {
              allConsumers: o
            }).map((function(t, n) {
              return e.renderPriceCalendarItem(t, n)
            })),
            showSceneList: e.renderInitScene(d),
            productName: s,
            holidaySettings: r,
            abResult: m,
            countryId: p,
            recommendInfoList: JSON.parse(JSON.stringify(g)),
            hasRecommendDayTrip: g.some((function(e) {
              return 2 === e.typeId
            }))
          }, (function() {
            var n = "",
              i = 0;
            if ("orderpage" === f || "editAgent" === f ? (n = I.selectDate || "", (i = I.selectConsumerId || 0) || 1 !== o.length || (i = o[0].consumerId)) : (n = h, 1 === o.length && (i = o[0].consumerId)), i) {
              var c = {
                currentTarget: {
                  dataset: {
                    consumerid: i
                  }
                }
              };
              e.chooseConsumer(c, n)
            } else if ("" !== n) {
              var s = e.data.priceList.find((function(e) {
                  return e.buildDate === n
                })),
                r = e.renderSubscribeBtnType(s);
              e.setData({
                selectDate: n,
                selectDateItem: s,
                subscribeBtnType: r,
                "selectedPriceInfo.selectPriceInfo": null,
                focusAmount: "--",
                selectPricePolicy: null,
                outShowInfo: null
              })
            }
            if (e.updateHintText(), t.Body.needRemind && e.getSubscribeUnpricedRecord(), d && d.typeName || g.length) {
              var l = d.typeName;
              if (g.length) {
                var u = e.data.hasRecommendDayTrip ? "推荐套餐" : "多政策";
                l = l ? l + "/" + u : u
              }
              a.EventTrack.track(100171, {
                title: l
              })
            }
          }))
        }
      }))
    },
    getMountTicketsDetail: function(e, t) {
      var n = this,
        o = e.details.find((function(e) {
          return e.consumerId == n.data.selectConsumerId
        }));
      if (o) {
        if (this.setData({
            stockType: o.stockType
          }), 0 == o.needScene) {
          var i = e.priceList.find((function(e) {
            return e.policyId === o.policyId
          }));
          i.price = i.focusAmount;
          var c = {
              selectPriceInfo: i,
              finalPolicyId: i.policyId
            },
            s = this.data.priceList,
            r = !1;
          if (this.data.isMultiAttr || 0 == o.needScene) this.data.selectPricePolicy && i.policyId === this.data.selectPricePolicy.policyId || (s = this.refreshCalendarPrice(s, {
            selectPricePolicy: i
          }), r = !0), ((this.data.mountInfo.dayList || []).find((function(e) {
            return 2 === e.precastType
          })) || 0 == o.needScene) && (s = this.selectedChangePrecastType(s, {
            selectDate: t,
            selectedPriceInfo: c,
            showSceneList: []
          }), r = !0);
          r && this.setData({
            priceList: s,
            isSelectedAll: !(!i || !i.policyId)
          });
          var l = !1,
            d = this.data.selectDateItem.priceList;
          if (d && d.length) {
            var u = d.find((function(e) {
              return e.policyId === o.policyId
            }));
            u && 1 === u.standByTicket && (l = !0)
          }
          this.setData({
            selectDate: t,
            hasSelectedStandBy: l,
            hasSelectedStandByScene: !1,
            selectedPriceInfo: c,
            focusAmount: i.focusAmount,
            selectPricePolicy: i,
            showSceneList: []
          }), this.initRecommendInfoList.length && this.getRecommendProducts(c.finalPolicyId, {}), this.data.recommendInfoList.length || (this.getBookingNotes(), this.noticeExposured || (a.EventTrack.track(100173, {
            title: "",
            select: ""
          }), this.noticeExposured = !0))
        } else if (1 == o.needScene) {
          var f = this.data.priceList,
            m = !1;
          if (this.data.isMultiAttr) this.data.selectPricePolicy && (f = this.refreshCalendarPrice(f, {
            selectPricePolicy: null
          }), m = !0), (this.data.mountInfo.dayList || []).find((function(e) {
            return 2 === e.precastType
          })) && (f = this.unSelectedResetPrecastType(f), m = !0);
          m && this.setData({
            priceList: f,
            isSelectedAll: !1
          });
          var h = 0;
          2 === this.data.selectStandByType && (o.outScene && 1 === o.outScene ? h = 1 : o.needScene && 1 === o.needScene && (h = 2));
          var p = JSON.parse(JSON.stringify(o.sceneDetailVoList));
          p.forEach((function(e) {
            e.sceneInfos.forEach((function(t) {
              t.contentTagType = e.contentTagType, t.contentTypeId = e.contentTypeId
            }))
          })), this.setData({
            selectDate: t,
            sceneSelectType: h,
            hasSelectedStandBy: !1,
            hasSelectedStandByScene: !1,
            focusAmount: "--",
            selectPricePolicy: null,
            outShowInfo: null,
            showSceneList: p
          }), o.priceList = e.priceList, this.setSelectedPriceInfo(o)
        }
      } else this.setData({
        selectDate: t,
        showSceneList: [],
        focusAmount: "--",
        selectPricePolicy: null
      })
    },
    selectInnerShowings: function(e) {
      if (this.data.selectDate && this.data.selectConsumerId) {
        var t = e.currentTarget.dataset,
          n = t.subidx,
          o = t.idx,
          i = (t.item, t.isDefault),
          c = (new Date).getTime();
        if (!(!i && this.selectInnerShowingFlag && c - this.selectInnerShowingFlag < 500)) {
          this.selectInnerShowingFlag = c;
          var s = this.data.showSceneList,
            a = s[o].sceneInfos,
            r = a[n];
          if (a) {
            if (r.isDisable) return void wx.showToast({
              title: "与其他选项不能组合",
              icon: "none",
              duration: 2e3
            });
            if ((1 !== r.needOutShowInfo || 0 !== r.leftStockCount) && 1 !== r.grayPlacement) {
              if (r.isSelected) {
                r.isSelected = !1, s[o].areaSelected = !1;
                var l = this.data.priceList,
                  d = !1;
                if (this.data.isMultiAttr) this.data.selectPricePolicy && (l = this.refreshCalendarPrice(l, {
                  selectPricePolicy: null
                }), d = !0), (this.data.mountInfo.dayList || []).find((function(e) {
                  return 2 === e.precastType
                })) && (l = this.unSelectedResetPrecastType(l), d = !0);
                if (d && this.setData({
                    priceList: l,
                    isSelectedAll: !1
                  }), this.data.recommendInfoList && this.data.recommendInfoList.length) {
                  var u = this.data,
                    f = u.selectRecommendInfo,
                    m = u.scrollHeight,
                    h = u.rpx2px,
                    p = f && f.jumpInfo && f.jumpInfo.reservationType;
                  this.setData({
                    focusAmount: "--",
                    selectPricePolicy: null,
                    hasSelectedStandBy: !1,
                    hasSelectedStandByScene: !1,
                    recommendInfoList: this.data.selectDateItem && this.data.selectDateItem.recommendInfo ? JSON.parse(JSON.stringify(this.initRecommendInfoList)) : [],
                    selectRecommendId: "",
                    selectRecommendType: 1,
                    selectRecommendInfo: null,
                    scrollHeight: p && m > 0 ? parseFloat((m + 38 * h).toFixed(1)) : m
                  })
                } else this.setData({
                  focusAmount: "--",
                  selectPricePolicy: null,
                  hasSelectedStandBy: !1,
                  hasSelectedStandByScene: !1
                });
                "tap" === e.type && (this.cancelSelect = !0)
              } else a.forEach((function(e, t) {
                e.isSelected = !1
              })), a[n].isSelected = !0, s[o].areaSelected = !0;
              this.otherLevelInnerShowings(o, n, s), this.updateHintText()
            }
          }
        }
      } else this.selectTipFn("scene")
    },
    selectOneInnerShowings: function() {
      var e, t = this.data.showSceneList;
      (e = t && t.filter((function(e) {
        return 1 === e.sceneInfos.length && !e.sceneInfos[0].isSelected && 0 !== e.sceneInfos[0].leftStockCount && 1 !== e.sceneInfos[0].grayPlacement
      })).map((function(e) {
        return {
          ContentType: e.sceneInfos[0].contentTypeId,
          Content: e.sceneInfos[0].content,
          showId: e.sceneInfos[0].showId,
          contentTagType: e.sceneInfos[0].contentTagType
        }
      }))) && e.length && !this.cancelSelect ? this.setSelectSceneInfos(!0, e) : this.setSelectSceneInfos(), this.cancelSelect = !1
    },
    setSelectedPriceInfo: function(e) {
      var t = this,
        n = o({
          noSelectSceneInfos: [],
          selectPriceInfo: "",
          selectSceneInfos: []
        }, e);
      ("orderpage" == this.data.sceneTicketsData.fromType || "editAgent" == this.data.sceneTicketsData.fromType) && (n.selectMountSceneInfos = this.data.sceneTicketsData.selectMountSceneInfos), this.setData({
        selectedPriceInfo: n
      }), setTimeout((function() {
        t.selectOneInnerShowings()
      }), 300)
    },
    stockTip: function(e) {
      var t;
      t = e.selectSceneInfos.find((function(e) {
        return 1 === e.needOutShowInfo
      })) || null, this.setData({
        outShowInfo: t
      })
    },
    setSelectSceneInfos: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        n = arguments[1],
        o = this.data,
        i = o.sceneTicketsData,
        c = o.showSceneList,
        s = [];
      "orderpage" != i.fromType && "editAgent" != i.fromType || this.firstLoad ? t && (s = n || []) : (s = i.selectMountSceneInfos && i.selectMountSceneInfos.selectSceneInfos || [], this.firstLoad = !0);
      try {
        c.forEach((function(t, n) {
          s.forEach((function(o) {
            o && o.ContentType == t.contentTypeId && t && t.sceneInfos.forEach((function(t, i) {
              t && t.content == o.Content && e.selectInnerShowings({
                currentTarget: {
                  dataset: {
                    isDefault: !0,
                    subidx: i,
                    idx: n
                  }
                }
              })
            }))
          }))
        }))
      } catch (e) {
        r.default.putData({
          event_id: "setSelectSceneInfos",
          error_msg: JSON.stringify({
            error: e
          }),
          event_name: "traceError",
          log_level: "error"
        })
      }
    },
    otherLevelInnerShowings: function(e, t, n) {
      var o = this.data.selectedPriceInfo;
      if (n && n.length) {
        o.selectSceneInfos = [], o.noSelectSceneInfos = [], o.selectPriceInfo = "", o.finalPolicyId = 0, n.forEach((function(e, t) {
          e.sceneInfos.forEach((function(e, n) {
            e.index = t, e.isSelected ? (e.selectedIndex = t, o.selectSceneInfos.push(e)) : (e.isDisable = !1, o.noSelectSceneInfos.push(e))
          }))
        }));
        var i = o.selectSceneInfos,
          c = o.noSelectSceneInfos;
        o.noSelectSceneInfos = this.setNoSelectDisable(c, i, e, t, n)
      }
      this.getMixedPolicyId(o, n)
    },
    setNoSelectDisable: function(e, t, n, o, i) {
      for (var c = e, s = [], a = 0; a < t.length; a++) {
        s.push(t[a].policyIds);
        for (var r = 0; r < e.length; r++)
          if (this.isNewSceneSelect) {
            if (e[r].index != t[a].selectedIndex && !c[r].isDisable) {
              var l, d = t[a].policyIds;
              l = this.isMixed(d, e[r].policyIds), c[r].isDisable = !l
            }
          } else if (e[r].index != t[a].selectedIndex || 1 != t.length) {
          var u = [],
            f = !1;
          i[n].sceneInfos[o].isSelected ? (u = i[n].sceneInfos[o].policyIds, f = this.isMixed(u, e[r].policyIds)) : f = this.isMixed(t[a].policyIds, e[r].policyIds), c[r].isDisable = !f
        }
      }
      return c
    },
    isMixed: function(e, t) {
      if (e && t) {
        var n = !1,
          o = !0,
          i = !1,
          c = void 0;
        try {
          for (var s, a = e[Symbol.iterator](); !(o = (s = a.next()).done); o = !0) {
            var r = s.value;
            if (t.includes(r)) {
              n = !0;
              break
            }
          }
        } catch (e) {
          i = !0, c = e
        } finally {
          try {
            !o && a.return && a.return()
          } finally {
            if (i) throw c
          }
        }
        return n
      }
    },
    mixedArr: function(e) {
      var t = [],
        n = "";
      e.forEach((function(e) {
        t = e, e.length < t.length && (t = e)
      }));
      var o = [];
      return t.forEach((function(t) {
        var n = [];
        e.forEach((function(e) {
          e.includes(t) ? n.push(!0) : n.push(!1)
        })), n.every((function(e) {
          return 1 == e
        })) && !o.includes(t) && o.push(t)
      })), o && o.length && (n = o[0]), n
    },
    renderMixedArr: function(e) {
      return e.length ? 1 === e.length ? e[0] : e[0].filter((function(t) {
        return e.every((function(e) {
          return e.includes(t)
        }))
      })) : []
    },
    getMixedPolicyId: function(e, t) {
      var n = e.selectSceneInfos,
        o = e.priceList,
        i = [];
      if (n.length == t.length) {
        n.forEach((function(e, t) {
          i.push(e.policyIds)
        })), e.finalPolicyId = this.mixedArr(i);
        var c = !1,
          s = !1;
        if (2 === this.data.sceneStandByType) {
          var a = this.data.selectDateItem.priceList;
          if (a && a.length) {
            var r = a.find((function(t) {
              return t.policyId === e.finalPolicyId.toString()
            }));
            r && 1 === r.standByTicket && (c = !0)
          }
        } else 1 === this.data.sceneStandByType && 1 === t.length && t[0].sceneInfos.find((function(e) {
          return e.isSelected && e.standBySession
        })) && (s = !0);
        var l = o.find((function(t) {
          return t.policyId == e.finalPolicyId
        }));
        if (!this.data.isMultiAttr || this.data.selectPricePolicy && l.policyId === this.data.selectPricePolicy.policyId) this.setData({
          selectPricePolicy: l,
          hasSelectedStandBy: c,
          hasSelectedStandByScene: s,
          showSceneList: t
        });
        else {
          var d = this.refreshCalendarPrice(this.data.priceList, {
            selectPricePolicy: l
          });
          this.setData({
            selectPricePolicy: l,
            hasSelectedStandBy: c,
            hasSelectedStandByScene: s,
            priceList: d,
            isSelectedAll: !(!l || !l.policyId),
            showSceneList: t
          })
        }
        this.initRecommendInfoList.length && this.getRecommendProducts(e.finalPolicyId, e.selectSceneInfos), this.stockTip(e), this.getPriceInfo(e, t)
      } else this.setData({
        outShowInfo: null,
        showSceneList: t,
        recommendInfoList: this.data.selectDateItem && this.data.selectDateItem.recommendInfo ? JSON.parse(JSON.stringify(this.initRecommendInfoList)) : [],
        bookNoticeInfos: this.initRecommendInfoList.length ? null : this.data.bookNoticeInfos
      }), this.setSelectedPriceInfo(e)
    },
    getPriceInfo: function(e, t) {
      var n = e.finalPolicyId,
        o = [];
      o = e.priceList;
      var i = !0,
        c = !1,
        s = void 0;
      try {
        for (var r, l = o[Symbol.iterator](); !(i = (r = l.next()).done); i = !0) {
          var d = r.value;
          d.policyId == n && (e.selectPriceInfo = d, e.price = d.price)
        }
      } catch (e) {
        c = !0, s = e
      } finally {
        try {
          !i && l.return && l.return()
        } finally {
          if (c) throw s
        }
      }
      if (this.setSelectedPriceInfo(e), e.selectPriceInfo && e.selectPriceInfo.focusAmount >= 0) {
        var u = this.selectedChangePrecastType(this.data.priceList, {
          selectDate: this.data.selectDate,
          selectedPriceInfo: e,
          showSceneList: t
        });
        this.setData({
          focusAmount: e.selectPriceInfo.focusAmount,
          priceList: u
        })
      }
      if (!this.data.recommendInfoList.length && (this.getBookingNotes(), !this.noticeExposured)) {
        var f = this.data.showSceneList;
        a.EventTrack.track(100173, {
          title: f.map((function(e) {
            return e.contentTypeName
          })).join("/"),
          select: f.map((function(e) {
            return e.sceneInfos.find((function(e) {
              return e.isSelected
            }))
          })).map((function(e) {
            return e && e.content
          })).join("/")
        }), this.noticeExposured = !0
      }
    },
    getBookingNotes: function(t) {
      var o = this;
      return n(e().mark((function n() {
        var c, s, a, r, l, d, u, f, m, h, p, I, y, g, S, v;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (c = o.data, s = c.selectDate, a = c.sceneTicketsData, r = c.selectedPriceInfo, l = void 0 === r ? {} : r, d = a.sceneryId, u = a.unionid, f = a.fromType, m = a.showProductId, h = void 0 === m ? "" : m, a.productId, p = a.navigationBarId, I = void 0 === p ? "" : p, y = l.selectPriceInfo, S = (g = void 0 === y ? {} : y).policyId, t) {
                e.next = 11;
                break
              }
              if (o.cacheSelectedPolicyId !== S || o.cacheSelectDate !== s) {
                e.next = 9;
                break
              }
              return e.abrupt("return");
            case 9:
              o.cacheSelectedPolicyId = S, o.cacheSelectDate = s;
            case 11:
              v = {
                resourceId: d,
                policyId: t || S,
                unionId: u,
                selectTravelDate: s,
                from: a.from,
                refid: a.refid,
                if: a.if,
                of: a.of,
                ch: a.ch,
                saleResourceId: getApp().wlGlobalData.saleId,
                shelfProductId: h,
                navBarId: I,
                ifNewOrderLimitModel: 1
              }, 23241 === g.productMode ? (o.isMountlp = !0, o.getLBookingNotes(v, f)) : i.default.getNewBookingNotes({
                params: v
              }, (function(e) {
                if (e && "200" == e.StateCode && e.Body) {
                  e.Body.islp = !1;
                  var t = e.Body;
                  o.setData({
                    bookNoticeInfos: t
                  })
                }
              }));
            case 13:
            case "end":
              return e.stop()
          }
        }), n, o)
      })))()
    },
    getLBookingNotes: function(e, t) {
      var n = this;
      e.navBarId = this.data.sceneTicketsData.navigationBarId || "", i.default.getBookingNotesLp({
        params: e
      }, (function(e) {
        if (e && "200" == e.StateCode && e.Body) {
          e.Body.islp = !0, e.Body.fromClick = "mountScenePop";
          var t = e.Body;
          n.setData({
            bookNoticeInfos: t
          })
        }
      }))
    },
    handleBookNoice: function() {
      if (1 === this.data.selectRecommendType) {
        var e = this.data.bookNoticeInfos;
        if (e.isChangCi = !0, I.wlGlobalData && I.wlGlobalData.clickNowPriceItemBookNoticeObj) {
          var t = I.wlGlobalData.clickNowPriceItemBookNoticeObj;
          e = o({}, t, e)
        }
        this.triggerEvent("openBookinfo", e)
      } else {
        var n = this.data.selectRecommendInfo,
          i = void 0 === n ? {} : n;
        this.triggerEvent("showDaytripInfoPop", {
          productCode: i.jumpInfo && i.jumpInfo.productCode || "",
          productName: i.jumpInfo && i.jumpInfo.productName || "",
          packageCode: i.jumpInfo && i.jumpInfo.packageCode || "",
          showSupplierInfo: !(!i.jumpInfo || !i.jumpInfo.shelf)
        })
      }
      var c = this.data,
        s = c.showSceneList,
        r = c.hasRecommendDayTrip,
        l = c.selectRecommendType,
        d = c.mountInfo,
        u = void 0 === d ? {} : d;
      a.EventTrack.track(100174, {
        title: s.map((function(e) {
          return e.contentTypeName
        })).concat([r ? "推荐套餐" : "多政策"]).join("/"),
        select: s.map((function(e) {
          return e.sceneInfos.find((function(e) {
            return e.isSelected
          }))
        })).map((function(e) {
          return e && e.content
        })).concat([1 === l ? "景点门票" : "门票+讲解"]).join("/"),
        recommendInfos: u.recommendInfoVos,
        selectRecommendType: l
      })
    },
    clickClose: function(e) {
      var t = this.data,
        n = t.mountInfo,
        o = void 0 === n ? {} : n,
        i = t.selectRecommendType,
        c = t.selectDate,
        s = t.showSceneList,
        r = void 0 === s ? [] : s;
      a.EventTrack.track(100176, {
        hasSelected: !(!c && !r.find((function(e) {
          return e.sceneInfos.find((function(e) {
            return e.isSelected
          }))
        }))),
        recommendInfos: o.recommendInfoVos,
        selectRecommendType: i
      }), this.triggerEvent("closeSceneInofPop")
    },
    afterleave: function() {
      "function" == typeof this.runGoPage && (this.runGoPage(), this.runGoPage = null), this.triggerEvent("afterleave")
    },
    goPage: function() {
      var t = this;
      return n(e().mark((function n() {
        var c, s, r, l, u, m, h, I, y, g, S, v, T, D, P, b, w, k, L, R, x, C, B, N, A, M, E, j, F, O, H, U, V, J, G, q, W, _, K, Q, $, z, X, Y, Z, ee, te, ne, oe, ie, ce, se, ae, re, le, de, ue, fe, me, he, pe, Ie, ye, ge, Se;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (c = t.data, s = c.selectedPriceInfo, r = c.selectDateItem, l = c.selectStandByType, u = c.hasSelectedStandBy, m = c.selectDate, h = c.sceneTicketsData, I = c.productName, y = c.mountInfo, g = c.subscribeBtnType, S = c.showSceneList, c.selectRecommendId, v = c.selectRecommendType, T = h.unionid, D = h.sceneryId, P = I, t.selectTipFn()) {
                e.next = 5;
                break
              }
              return e.abrupt("return");
            case 5:
              if ("", b = m ? S.map((function(e) {
                  return e.contentTypeName
                })).join("/") || "" : y && y.allSceneInfos && y.allSceneInfos.typeName || "", 1 === g || 2 === g ? a.EventTrack.track(100979, o({}, h, {
                  sceneName: b,
                  subscribeBtnType: g
                })) : (w = r && 1 === r.precastType, k = !(1 !== l && !u && !S.find((function(e) {
                  return e.sceneInfos.find((function(e) {
                    return e.isSelected && e.standBySession
                  }))
                }))), L = r && 1002 === r.uncertainTravelDay, R = s && s.selectSceneInfos || null, a.EventTrack.track(100164, o({}, h, {
                  sceneName: b,
                  extraType: w ? 1 : k ? 2 : L ? 3 : 0,
                  planResource: y.planResource,
                  selectUpdateSession: R ? R.some((function(e) {
                    return 1 === e.plan
                  })) : null,
                  selectRecommendType: v
                }))), 1 !== t.data.subscribeBtnType) {
                e.next = 16;
                break
              }
              return x = t.data, C = x.sceneTicketsData, B = void 0 === C ? {} : C, N = x.selectDate, A = x.selectConsumerId, M = x.selectDateItem, E = x.selectedPriceInfo, j = B.sceneryId, F = void 0 === j ? "" : j, O = B.unionid, H = void 0 === O ? "" : O, U = B.productId, V = void 0 === U ? "" : U, J = B.openId, G = void 0 === J ? "" : J, q = E.selectPriceInfo, W = (void 0 === q ? {} : q).policyId, _ = {
                type: 1,
                resourceId: F,
                productId: V,
                ticketId: W,
                consumerId: A,
                travelDay: N,
                userKey: H,
                openId: G
              }, (0, d.subscribeUnpriced)(_, (function() {
                t.subscribeList.push({
                  type: 1,
                  resourceId: F,
                  productId: V,
                  consumerId: A,
                  travelDate: N
                });
                var e = t.renderSubscribeBtnType(M);
                t.setData({
                  subscribeBtnType: e
                }), wx.showToast({
                  title: "景区开售时将提醒您",
                  icon: "none",
                  duration: 2e3
                })
              }), t.showCustomModal.bind(t)), e.abrupt("return");
            case 16:
              if (2 !== t.data.subscribeBtnType) {
                e.next = 19;
                break
              }
              return wx.showToast({
                title: "已开启景区开售提醒",
                icon: "none",
                duration: 2e3
              }), e.abrupt("return");
            case 19:
              if (2 !== v) {
                e.next = 24;
                break
              }
              t.runGoPage = function() {
                var e = t.data,
                  n = e.selectRecommendInfo,
                  o = void 0 === n ? {} : n,
                  i = e.selectDate,
                  c = e.sceneTicketsData,
                  s = void 0 === c ? {} : c;
                if (o.jumpInfo) {
                  var a = s.unionid,
                    r = void 0 === a ? "" : a,
                    l = s.refid,
                    d = void 0 === l ? "" : l,
                    u = s.sceneryId,
                    m = void 0 === u ? "" : u,
                    h = s.fromType,
                    I = void 0 === h ? "" : h,
                    y = s.openId,
                    g = void 0 === y ? "" : y,
                    S = o.jumpInfo,
                    v = S.productCode,
                    T = S.packageCode,
                    D = S.winSkuCode,
                    P = S.winPackageCode,
                    b = S.productName,
                    w = S.singleSetMeal,
                    k = S.receiveBatchNos,
                    L = p + "/localactivity/dayTrip/order?productCode=" + v + "&packageCode=" + T + "&winSkuCode=" + D + "&winPackageCode=" + P + "&selectDate=" + i + "&wxxcxUnionId=" + r + "&wxxcxOpenId=" + g + "&ch=" + f.getNewCh(26) + "&if=SC00001914&of=" + f.getOf() + "&refid=" + d + "&workId=&saleResourceId=" + m + "&batchNos=" + (k && k.length ? k[0] : "") + "&productName=" + b;
                  w && (L += "&priceCalender=1"), "orderpage" == I ? f.redirectTo({
                    url: "/page/home/webview/webview?hideShare=1&isRdUserId=1&src=" + encodeURIComponent(L)
                  }) : f.go({
                    url: "/page/home/webview/webview?hideShare=1&isRdUserId=1&src=" + encodeURIComponent(L)
                  })
                }
              }, t.triggerEvent("closeSceneInofPop"), e.next = 56;
              break;
            case 24:
              return K = !1, Q = s.selectPriceInfo, $ = Q.policyId, z = Q.resourceId, X = {
                unionId: T,
                bookMoblie: "",
                travelDate: m,
                resourceList: [{
                  resourceId: D,
                  policyId: te || $,
                  qty: "1",
                  policyName: P,
                  bookType: 1,
                  contactList: []
                }]
              }, e.next = 29, i.default.bookLimitCheck({
                params: X
              });
            case 29:
              if (!((Y = e.sent) && "200" == Y.StateCode && Y.Body && Y.Body[0])) {
                e.next = 35;
                break
              }
              if (!Y.Body[0].checkFailType || 0 === Y.Body[0].checkFailType || "" === Y.Body[0].checkFailMsg) {
                e.next = 35;
                break
              }
              return wx.showToast({
                title: Y.Body[0].checkFailMsg,
                icon: "none",
                duration: 2e3
              }), K = !0, e.abrupt("return");
            case 35:
              if (!K) {
                e.next = 37;
                break
              }
              return e.abrupt("return");
            case 37:
              if (Z = t.data, ee = Z.selectRecommendId, te = void 0 === ee ? "" : ee, ne = Z.selectRecommendInfo, oe = void 0 === ne ? {} : ne, !(te ? oe && oe.needCheckRealTimeStock : s.selectPriceInfo.needCheckRealTimeStock)) {
                e.next = 54;
                break
              }
              return wx.showLoading({
                title: "提交中"
              }), ie = t.data.sceneTicketsData, ce = ie.showProductId, se = void 0 === ce ? "" : ce, ae = ie.productName, re = "", s && Array.isArray(s.selectSceneInfos) && s.selectSceneInfos.length > 0 && ((le = s.selectSceneInfos[0]) && le.showId && (re = le.showId)), de = t.orderMountScene(), ue = de.showname, fe = {
                policyList: [{
                  resourceId: z,
                  policyId: te || $,
                  shelfId: se,
                  ifMainPolicy: 1,
                  productName: ae,
                  sessionId: re,
                  travelDate: m,
                  attributeName: ue,
                  tickets: 1
                }]
              }, e.next = 48, i.default.policyStockCheck({
                params: fe
              });
            case 48:
              me = e.sent, wx.hideLoading(), me && "200" == me.StateCode && me.Body ? me.Body.stockCheckSuccess && me.Body.priceCheckSuccess ? t.goPageState = !0 : (t.goPageState = !1, me.Body.stockCheckSuccess ? me.Body.priceCheckSuccess || t.openVerifyDialog("该产品价格存在变更，<br>请重新选择其他日期或产品。") : t.openVerifyDialog("该产品库存不足，<br>请重新选择其他日期或产品。"), S.length && (1 === S.length ? (S[0].sceneInfos.forEach((function(e) {
                e.showId === re && (e.isDisable = !0, e.isSelected = !1, S[0].areaSelected = !1)
              })), he = t.data.priceList, pe = !1, t.data.isMultiAttr && (he = t.refreshCalendarPrice(he, {
                selectPricePolicy: null
              }), pe = !0, (t.data.mountInfo.dayList || []).find((function(e) {
                return 2 === e.precastType
              })) && (he = t.unSelectedResetPrecastType(he), pe = !0)), pe && t.setData({
                priceList: he,
                isSelectedAll: !1
              }), t.setData({
                "selectedPriceInfo.selectPriceInfo": null,
                focusAmount: "--",
                selectPricePolicy: null,
                outShowInfo: null,
                selectedPriceInfo: s
              })) : (S.forEach((function(e) {
                e.areaSelected = !1, e.sceneInfos.forEach((function(e) {
                  e.isSelected && (e.isSelected = !1)
                }))
              })), Ie = t.data.priceList, ye = !1, t.data.isMultiAttr && (Ie = t.refreshCalendarPrice(Ie, {
                selectPricePolicy: null
              }), ye = !0, (t.data.mountInfo.dayList || []).find((function(e) {
                return 2 === e.precastType
              })) && (Ie = t.unSelectedResetPrecastType(Ie), ye = !0)), ye && t.setData({
                priceList: Ie,
                isSelectedAll: !1
              }), t.setData({
                "selectedPriceInfo.selectPriceInfo": null,
                focusAmount: "--",
                selectPricePolicy: null,
                outShowInfo: null,
                selectedPriceInfo: s
              })))) : t.goPageState = !0, t.goPageState && (t.triggerEvent("closeSceneInofPop"), t.data.fromAgent ? (ge = t.afterGoPage(), wx.modelContext.getContext(t).sendFollowUpMessage(ge)) : t.runGoPage = t.afterGoPage.bind(t)), e.next = 56;
              break;
            case 54:
              t.goPageState = !0, t.goPageState && (t.triggerEvent("closeSceneInofPop"), t.data.fromAgent ? (Se = t.afterGoPage(), wx.modelContext.getContext(t).sendFollowUpMessage(Se)) : t.runGoPage = t.afterGoPage.bind(t));
            case 56:
            case "end":
              return e.stop()
          }
        }), n, t)
      })))()
    },
    afterGoPage: function() {
      var e = this.data,
        t = e.sceneTicketsData,
        n = e.selectDate,
        i = e.selectedPriceInfo,
        s = void 0 === i ? {} : i,
        a = e.bookNoticeInfos,
        r = e.selectConsumerId,
        l = e.allConsumers,
        d = e.selectRecommendId,
        m = e.selectRecommendInfo;
      if (s.selectPriceInfo) {
        var p = t.sceneryId,
          I = t.traceToken,
          y = t.from,
          g = t.specialLimitType,
          S = t.refid,
          v = t.productId,
          T = t.navigationBarId,
          D = t.multipleAttributes,
          P = t.navigationBarName,
          b = s.selectPriceInfo,
          w = void 0 === b ? {} : b,
          k = w.policyId,
          L = "",
          R = "",
          x = "/page/top/pages/scenery/order/order",
          C = (new Date, this.scenePopOpenDate, l.find((function(e) {
            return e.consumerId === r
          }))),
          B = {
            shelfId: v || "",
            policyid: d || k,
            sid: p || "",
            navigationBarId: T
          };
        if ("orderpage" == t.fromType) {
          w.price = w.saleAmount;
          var N = this.orderMountScene(),
            A = N.orderSelectSceneInfos;
          R = N.showname, L = N.showid, this.triggerEvent("submitNewPriceInfo", o({}, B, {
            selectPriceInfo: m && m.priceInfo ? o({}, m.priceInfo, {
              price: m.priceInfo && m.priceInfo.saleAmount
            }) : w,
            bookNoticeInfos: a,
            selectDate: n,
            showid: L,
            showname: R,
            selectdate: n,
            showProductId: this.data.sceneTicketsData.showProductId || "",
            fromWebWhere: this.data.sceneTicketsData.fromWebWhere || 0,
            mountProductId: v,
            titleName: this.data.mountInfo && this.data.mountInfo.titleName || "",
            sceneryName: this.data.mountInfo && this.data.mountInfo.resourceName || "",
            extraMap: o({}, A, {
              multipleAttributes: D,
              policyId: d || k,
              productId: v,
              selectConsumerId: r,
              selectRecommendId: d
            })
          }))
        } else if (2520221 == g) {
          var M = o({}, B, {
              policyId: k,
              version: c.appVersion,
              selectTravelDate: n,
              saleResourceId: getApp().wlGlobalData.saleId,
              ch: f.getNewCh(62),
              if: f.getIf(),
              of: f.getOf(),
              refid: 2000017170,
              fromtype: f.getOptions().fromtype || ""
            }),
            E = h + "scenery_1/hotelScenery?" + u.objToStringUrl(M);
          f.go({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(E) + "&isRdUserId=1"
          })
        } else {
          var j = this.data.sceneTicketsData.showProductId || "",
            F = this.data.sceneTicketsData.fromWebWhere || 0;
          if (this.isMountlp) {
            var O = o({}, B, {
                selectdate: n,
                showProductId: j,
                ch: 26,
                fromtype: f.getOptions().fromtype || "",
                from: y,
                orgpagename: "/page/top/pages/scenery/detail/detail",
                traceToken: I,
                wxrefid: S
              }),
              H = "/page/top/pages/scenery/lporder/order?" + u.objToStringUrl(O);
            this.data.bookNoticeInfos && this.data.bookNoticeInfos.lph5 && (H = this.data.bookNoticeInfos.lph5), f.go({
              url: H
            })
          } else {
            var U = this.orderMountScene(),
              V = U.showname,
              J = U.showid,
              G = U.orderSelectSceneInfos,
              q = this.data,
              W = q.selectPricePolicy,
              _ = q.selectDateItem,
              K = this.data.sceneTicketsData.productId || "";
            (W && 1 === W.precastPrice || _ && 1 === _.precastType) && "预约抢";
            var Q = o({}, B, {
              selectdate: n,
              showid: J,
              showname: encodeURIComponent(V),
              extraMap: encodeURIComponent(JSON.stringify(o({}, G, {
                multipleAttributes: D,
                policyId: d || k,
                productId: v,
                selectConsumerId: r,
                selectRecommendId: d,
                navigationBarId: T
              }))),
              showProductId: j,
              mountProductId: K,
              ch: 26,
              fromtype: f.getOptions().fromtype || "",
              from: y,
              orgpagename: "/page/top/pages/scenery/detail/detail",
              traceToken: I,
              wxrefid: S,
              fromWebWhere: F,
              titleName: this.data.mountInfo && this.data.mountInfo.titleName || "",
              sceneryName: this.data.mountInfo && this.data.mountInfo.resourceName || "",
              shelfReCommendInfo: C && C.shelfReCommendInfo || "",
              navigationBarId: T,
              navigationBarName: P,
              hasDaytrip: this.data.hasRecommendDayTrip ? 1 : void 0
            });
            if (this.data.fromAgent) {
              var $ = f.getCurrentPage(),
                z = $.route || "",
                X = o({}, $.options || {}, {
                  initDateScenePop: 1,
                  extraMap: Q.extraMap
                }),
                Y = this.data,
                Z = Y.mountInfo,
                ee = Y.bookNoticeInfos,
                te = void 0 === ee ? {} : ee,
                ne = Y.focusAmount,
                oe = Y.selectedPriceInfo,
                ie = void 0 === oe ? {} : oe,
                ce = Y.showSceneList,
                se = void 0 === ce ? [] : ce,
                ae = Z || {},
                re = ae.resourceName,
                le = void 0 === re ? "" : re,
                de = ae.productName,
                ue = void 0 === de ? "" : de,
                fe = [];
              te.refundRuleInfo && (0 == te.refundRuleInfo.refundType ? fe.push("不可退") : 1 == te.refundRuleInfo.refundType ? fe.push("随时退") : fe.push("有条件退")), te.enterVo && 2 != te.enterVo.enterType && te.enterVo.enterTypeName && fe.push(te.enterVo.enterTypeName);
              var me = ["日期"];
              se.forEach((function(e) {
                me.push(e.contentTypeName)
              }));
              var he = {
                nextUrl: x + "?" + u.objToStringUrl(Q),
                backUrl: "/" + z + "?" + u.objToStringUrl(X),
                title: le && ue ? le + "-" + ue : le || ue || "",
                selectDate: n,
                showName: V,
                labels: fe,
                price: 0 === ne && ie.selectPriceInfo && ie.selectPriceInfo.isFree ? "免费" : ne || "",
                discount: ie.selectPriceInfo && ie.selectPriceInfo.reduceAmount > 0 ? ie.selectPriceInfo.reduceAmount : void 0,
                poiId: p || "",
                poiName: le,
                navigationBarId: T,
                navigationBarName: P,
                productId: v || "",
                productName: ue,
                sceneNames: me.join("&")
              };
              return {
                content: [{
                  type: "text",
                  text: "选择" + (new Date(n).getMonth() + 1 + "月" + new Date(n).getDate() + "日") + (V || "") + "的【" + (ue || "") + "】下单"
                }, {
                  type: "api/call",
                  data: {
                    name: "confirmSceneryOrder",
                    arguments: he
                  }
                }]
              }
            }
            f.go({
              url: x + "?" + u.objToStringUrl(Q)
            })
          }
        }
      }
    },
    orderMountScene: function() {
      var e = this.data,
        t = e.selectConsumerId,
        n = e.sceneTicketsData,
        o = e.selectDate,
        i = e.selectedPriceInfo,
        c = n.productId,
        s = "",
        a = "",
        r = {
          selectSceneInfos: null,
          isMountList: !0,
          selectConsumerId: t,
          productId: c,
          selectDate: o,
          showSelectPop: !0
        };
      if (i.selectSceneInfos && i.selectSceneInfos.length) {
        var l = i.selectSceneInfos.find((function(e) {
          return 1 === e.needOutShowInfo
        }));
        s = l ? l.showId : i.selectSceneInfos[0].showId, a = i.selectSceneInfos[0].content;
        var d = JSON.parse(JSON.stringify(i)).selectSceneInfos.map((function(e) {
          return {
            ContentType: e.contentTypeId,
            contentTagType: e.contentTagType || 0,
            Content: e.content,
            showId: e.showId
          }
        }));
        r.selectSceneInfos = d, d.length > 1 && d.forEach((function(e, t) {
          1 == e.contentTagType && t > 0 && (a = a + " | " + e.Content)
        }))
      }
      return {
        showname: a,
        showid: s,
        orderSelectSceneInfos: r
      }
    },
    goTriggerEventTaskFn: function() {
      var e = this.data.sceneTicketsData.alleTaskObj;
      e && 3 == e.taskRadius && this.triggerEvent("finishTaskFront")
    },
    showBenefitsFn: function() {
      var e = this.data,
        t = e.focusAmount,
        n = e.bookNoticeInfos,
        o = e.sceneTicketsData,
        i = e.selectedPriceInfo,
        c = e.recommendInfoList,
        s = e.selectRecommendInfo,
        r = e.selectRecommendType,
        l = e.mountInfo,
        d = void 0 === l ? {} : l,
        u = o.productId,
        f = i.selectPriceInfo,
        m = (void 0 === f ? {} : f).policyId;
      if ("orderpage" != o.fromType) {
        var h = n && n.benefitsAvailableInfos.some((function(e) {
            return 2100566 == e.labelId
          })),
          p = {};
        if (c.length) {
          var I = s.promotionLabels,
            y = s.reduceAmount,
            g = s.profitStatus,
            S = s.amount,
            v = s.saleAmount,
            T = s.focusPrice,
            D = s.ticketId;
          if (2 === r) {
            var P = c.find((function(e) {
              return 1 === e.typeId && 1 === e.mainType
            }));
            if (P && s) {
              var b = [P, s];
              this.triggerEvent("showDaytripDiscountPop", {
                discountInfoList: b
              })
            }
          } else p = {
            benefitsAvailableInfos: I,
            reduceAmount: y,
            payTxt: "在线支付",
            isProfit: g,
            price: S,
            salePrice: v,
            focusPrice: T,
            hasHj: h,
            policyId: D,
            productId: u
          }, this.triggerEvent("showBenefits", p)
        } else {
          var w = i.selectPriceInfo,
            k = w.promotionLabels,
            L = w.reduceAmount,
            R = w.profitStatus,
            x = w.extendInfo,
            C = w.amount,
            B = w.price,
            N = w.saleAmount;
          p = {
            benefitsAvailableInfos: k,
            reduceAmount: L,
            payTxt: "在线支付",
            isProfit: x.isProfit || R,
            price: C,
            salePrice: N || B,
            focusPrice: t,
            hasHj: h,
            policyId: m,
            productId: u
          }, this.triggerEvent("showBenefits", p)
        }
        a.EventTrack.track(100166, {
          recommendInfos: d.recommendInfoVos,
          selectRecommendType: r,
          productId: 1 === r ? u : s && s.jumpInfo && s.jumpInfo.productCode || ""
        })
      }
    },
    openPeoplePop: function(e) {
      var t = this.data.selectConsumerId,
        n = e.currentTarget.dataset.limitconditionsdes,
        o = void 0 === n ? [] : n;
      o = o.filter((function(e) {
        return e.des || (e.des = e.shortDes), !t || e.crowdCategory === t
      })), this.triggerEvent("showPeopleIntroPop", {
        data: o
      })
    },
    updateHintText: function() {
      var e = this.data,
        t = e.sceneTicketsData,
        n = e.allConsumers,
        o = e.selectConsumerId,
        i = e.selectDate,
        c = e.mountInfo,
        s = e.showSceneList,
        a = e.recommendInfoList,
        r = e.selectRecommendId,
        l = e.hasRecommendDayTrip,
        d = t.fromType,
        u = [];
      !o && n.length > 1 && u.push("使用人群"), i || u.push("使用日期"), !o && n.length > 1 || !i ? c && c.allSceneInfos && c.allSceneInfos.typeName && u.push(c.allSceneInfos.typeName) : s.length && s.forEach((function(e) {
        !e.areaSelected && u.push(e.contentTypeName)
      })), a.length && !r && u.push(l ? "套餐" : "产品"), u.length && this.setData({
        popTips: this.setChooseHintText(u, "bookNotice" === d)
      })
    },
    setChooseHintText: function(e, t) {
      var n = "请选择",
        o = "",
        i = "";
      return t && (n = "请先选择", o = "后查看须知"), e.forEach((function(t, n) {
        0 === n ? i += t : i = n === e.length - 1 ? i + "和" + t : i + "、" + t
      })), n + i + o
    },
    handleDayList: function(e, t) {
      var n = t && void 0 !== t.allConsumers ? t.allConsumers : this.data.allConsumers,
        i = t && void 0 !== t.selectConsumerId ? t.selectConsumerId : this.data.selectConsumerId,
        c = t && void 0 !== t.selectPricePolicy ? t.selectPricePolicy : this.data.selectPricePolicy,
        s = e;
      if (i) {
        var a = n.find((function(e) {
          return e.consumerId === i && e.banDateRangeList && e.banDateRangeList.length
        }));
        a && a.banDateRangeList.forEach((function(e) {
          s = s.map((function(t) {
            return t.day === e.beginDate ? o({}, t, {
              endDate: e.endDate
            }) : (0, l.isDateBetween)(t.day, e.beginDate, e.endDate) ? o({}, t, {
              day: ""
            }) : t
          })).filter((function(e) {
            return e.day && "" !== e.day
          }))
        })), s = (s = s.find((function(e) {
          return e.saleStatusList && e.saleStatusList.length
        })) ? s.map((function(e) {
          var t = (e.saleStatusList || []).find((function(e) {
            return e.consumerId === i
          }));
          return t && 0 === t.saleStatus && (e.disabled = !0, e.disabledDesc = t.saleStatusDesc), e
        })) : s.filter((function(e) {
          return !!(!(!e || !e.details) && e.details.find((function(e) {
            return e.consumerId === i
          })))
        }))).map((function(e) {
          var t = (e.details || []).find((function(e) {
            return e.consumerId === i
          }));
          return o({}, e, {
            lowestPriceMark: t && t.lowestPriceMark ? t.lowestPriceMark : 0,
            uncertainTravelDay: t && t.uncertainTravelDay ? t.uncertainTravelDay : 0
          })
        }))
      }
      return s = s.map((function(e) {
        if (e && e.priceList && e.priceList.length) {
          if (1 === e.priceList.length && 1 === n.length) return o({}, e, {
            focusAmount: e.priceList[0] && e.priceList[0].focusAmount ? e.priceList[0].focusAmount : 0,
            isFree: e.priceList[0] && e.priceList[0].isFree ? e.priceList[0].isFree : 0
          });
          var t = "";
          if (c) t = c.policyId ? c.policyId.toString() : "";
          else {
            var s = (e && e.details ? e.details : []).find((function(e) {
              return e.consumerId === i
            }));
            t = s && s.policyId ? s.policyId.toString() : ""
          }
          var a = e.priceList.find((function(e) {
            return e && e.policyId.toString() === t
          }));
          return a ? o({}, e, {
            focusAmount: a.focusAmount || 0,
            isFree: a.isFree || 0
          }) : e
        }
        return e
      }))
    },
    renderPriceCalendarItem: function(e, t) {
      var n = this;
      if (0 === t) {
        var i = (e.saleStatusList || []).find((function(e) {
          return e.consumerId === n.data.selectConsumerId
        }));
        if (!i || 0 !== i.saleStatus) {
          var c = u.getDayDiff(e.day);
          return o({}, u.formatPriceCalendarDate(e, this.data.mountInfo.countryId || 1), {
            dayDiff: c
          })
        }
      }
      return u.formatPriceCalendarDate(e, this.data.mountInfo.countryId || 1)
    },
    unSelectedResetPrecastType: function(e) {
      return e.map((function(e) {
        return o({}, e, {
          precastType: e.cachePrecastType || e.precastType,
          allStandByDay: e.cacheAllStandByDay || e.allStandByDay || 0
        })
      }))
    },
    selectedChangePrecastType: function(e, t) {
      var n = this,
        i = t.selectedPriceInfo,
        c = t.showSceneList;
      return e.map((function(e) {
        if (i && i.selectPriceInfo && e && e.priceList && e.priceList.length) {
          if (1 === e.priceList.length && 1 === n.data.allConsumers.length) return o({}, e, {
            precastType: e.priceList[0].precastPrice,
            allStandByDay: c.length ? e.allStandByDay : e.priceList[0].standByTicket
          });
          var t = e.priceList.find((function(e) {
            return e && e.policyId.toString() === (i.finalPolicyId && i.finalPolicyId.toString())
          }));
          return t ? o({}, e, {
            precastType: t.precastPrice,
            allStandByDay: c.length ? e.allStandByDay : t.standByTicket
          }) : e
        }
        return e
      }))
    },
    refreshCalendarPrice: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return this.handleDayList(JSON.parse(JSON.stringify(t)), n).map((function(t, n) {
        return e.renderPriceCalendarItem(t, n)
      }))
    },
    closeVerifyDialog: function() {
      this.verifyTimer && (clearTimeout(this.verifyTimer), this.verifyTimer = null), this.setData({
        verifyVisible: !1,
        verifyContent: "",
        selectDate: "",
        subscribeBtnType: 0,
        selectConsumerId: 0,
        selectedPriceInfo: null,
        bookNoticeInfos: null,
        focusAmount: "--",
        selectPricePolicy: null,
        selectDateItem: null,
        selectRecommendId: "",
        selectRecommendType: 1,
        selectRecommendInfo: null
      }), this.data.recommendInfoList.length > 2 && this.recommendScrollToLeft(), this.getMountSceneTicketsPriceList()
    },
    openVerifyDialog: function(e) {
      var t = this;
      this.setData({
        verifyVisible: !0,
        verifyContent: e
      }), this.verifyTimer = setTimeout((function() {
        t.closeVerifyDialog(), t.verifyTimer = null
      }), 8e3)
    },
    handlePreview: function(e) {
      var t = e.currentTarget.dataset.item,
        n = t.showUrl;
      wx.previewImage({
        current: n,
        urls: [n],
        indicator: "default",
        loop: !1,
        success: function() {},
        fail: function() {},
        complete: function() {}
      });
      var o = this.data.sceneTicketsData,
        i = void 0 === o ? {} : o;
      a.EventTrack.track(100172, {
        title: t.contentTypeName,
        hasImage: !!t.showUrl,
        productId: i.productId,
        imgClick: !0
      })
    },
    getSubscribeUnpricedRecord: function() {
      var t = this;
      return n(e().mark((function n() {
        var o, c, s, a, r, l, d, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = t.data.sceneTicketsData, s = (c = void 0 === o ? {} : o).sceneryId, a = void 0 === s ? "" : s, r = c.unionid, l = {
                resourceId: a,
                userKey: r,
                type: 1
              }, e.next = 5, i.default.subscribeUnpricedRecord({
                params: l
              });
            case 5:
              (d = e.sent) && d.Body && d.Body.list && (t.subscribeList = d.Body.list, t.data.selectDateItem && (u = t.renderSubscribeBtnType(t.data.selectDateItem), t.setData({
                subscribeBtnType: u
              })));
            case 7:
            case "end":
              return e.stop()
          }
        }), n, t)
      })))()
    },
    renderSubscribeBtnType: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (1001 === e.uncertainTravelDay) {
        var t = this.data,
          n = t.mountInfo,
          o = void 0 === n ? {} : n,
          i = t.sceneTicketsData,
          c = void 0 === i ? {} : i,
          s = t.selectConsumerId,
          a = void 0 === s ? "" : s,
          r = c.sceneryId,
          l = void 0 === r ? "" : r,
          d = c.productId,
          u = void 0 === d ? "" : d;
        if (o.needRemind) {
          var f = this.subscribeList.find((function(t) {
            return t && t.resourceId === l && t.productId === u && t.consumerId === a && t.travelDate === e.buildDate
          }));
          return f ? 2 : 1
        }
      }
      return 0
    },
    renderInitScene: function(e) {
      if (!e) return [];
      var t = e.typeName,
        n = void 0 === t ? "" : t,
        o = e.showList,
        i = void 0 === o ? [] : o;
      return 0 === i.length ? [] : [{
        contentTypeName: n,
        sceneInfos: i.map((function(e, t) {
          return {
            content: e.name,
            recommendContent: e.recommendContent || "",
            showId: t
          }
        }))
      }]
    },
    getRecommendProducts: function(t) {
      var o = this,
        c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      return n(e().mark((function n() {
        var s, a, r, l, d, u, f, m, h, p, I, y, g, S, v, T, D, P, b, w, k, L, R, x, C;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o.loadingRecommend = !0, s = o.data, a = s.sceneTicketsData, r = void 0 === a ? {} : a, l = s.selectDate, d = s.selectDateItem, u = s.selectRecommendInfo, f = s.scrollHeight, m = s.rpx2px, h = u && u.jumpInfo && u.jumpInfo.reservationType, d.recommendInfo) {
                e.next = 6;
                break
              }
              return o.setData({
                recommendInfoList: [],
                selectRecommendId: "",
                selectRecommendInfo: null,
                selectRecommendType: 1,
                scrollHeight: h && f > 0 ? parseFloat((f + 38 * m).toFixed(1)) : f
              }), e.abrupt("return");
            case 6:
              return p = r.sceneryId, I = void 0 === p ? "" : p, y = r.unionid, g = void 0 === y ? "" : y, S = r.productId, v = {
                resourceId: I,
                productId: void 0 === S ? "" : S,
                ticketId: t,
                sessionName: c.length ? c[0].content : "",
                travelDate: l || "",
                unionId: g,
                processLogicType: "3.5",
                recommendInfoVos: o.initRecommendInfoList
              }, e.next = 10, i.default.getProductReplacePopInfos({
                params: v
              });
            case 10:
              (T = e.sent) && "200" == T.StateCode && T.Body ? (D = !1, P = !1, o.setData({
                hasRecommendDayTrip: (T.Body.recommendInfoVos || []).some((function(e) {
                  return 2 === e.typeId
                })),
                recommendInfoList: T.Body.recommendInfoVos || []
              }), o.loadingRecommend = !1, b = o.data.sceneTicketsData, w = b.fromType, k = void 0 === w ? "" : w, L = b.selectMountSceneInfos, R = void 0 === L ? {} : L, "orderpage" == k && !o.firstLoadRecommend && R.selectRecommendId ? ((x = T.Body.recommendInfoVos.find((function(e) {
                return e.ticketId === R.selectRecommendId
              }))) ? (o.setData({
                selectRecommendId: ""
              }), o.selectRecommend({
                currentTarget: {
                  dataset: {
                    item: x
                  }
                }
              }), P = !0) : D = !0, o.firstLoadRecommend = !0) : D = !0, D && (1 === (C = o.data.recommendInfoList.filter((function(e) {
                return 2 !== e.status
              }))).length && (o.setData({
                selectRecommendId: ""
              }), o.selectRecommend({
                currentTarget: {
                  dataset: {
                    item: C[0]
                  }
                }
              }), P = !0)), wx.nextTick((function() {
                P ? o.setData({
                  dateSceneLocation: "recommend-location"
                }) : (o.setData({
                  dateSceneLocation: "recommend-location",
                  selectRecommendId: "",
                  selectRecommendInfo: null,
                  selectRecommendType: 1,
                  bookNoticeInfos: null,
                  scrollHeight: h && o.data.scrollHeight > 0 ? parseFloat((o.data.scrollHeight + 38 * m).toFixed(1)) : o.data.scrollHeight
                }), o.data.recommendInfoList.length > 2 && o.recommendScrollToLeft())
              }))) : o.setData({
                recommendInfoList: [],
                selectRecommendId: "",
                selectRecommendInfo: null,
                selectRecommendType: 1,
                scrollHeight: h && o.data.scrollHeight > 0 ? parseFloat((o.data.scrollHeight + 38 * m).toFixed(1)) : o.data.scrollHeight
              });
            case 12:
            case "end":
              return e.stop()
          }
        }), n, o)
      })))()
    },
    selectRecommend: function(e) {
      if (!this.loadingRecommend && this.selectTipFn("recommend")) {
        var t = e.currentTarget.dataset.item,
          n = void 0 === t ? {} : t;
        if (2 !== n.status) {
          var o = this.data,
            i = o.selectRecommendId,
            c = void 0 === i ? "" : i,
            s = o.recommendInfoList,
            r = o.selectRecommendInfo,
            l = o.scrollHeight,
            d = o.rpx2px,
            u = o.dateSceneLocation,
            f = void 0 === u ? "" : u,
            m = r && r.jumpInfo && r.jumpInfo.reservationType;
          if (n.ticketId === c) this.setData({
            selectRecommendId: "",
            selectRecommendInfo: null,
            selectRecommendType: 1,
            bookNoticeInfos: null,
            scrollHeight: m && l > 0 ? parseFloat((l + 38 * d).toFixed(1)) : l
          }), s.length > 2 && this.recommendScrollToLeft();
          else {
            var h = n.jumpInfo && n.jumpInfo.reservationType;
            this.setData({
              selectRecommendId: n.ticketId || "",
              selectRecommendInfo: n,
              selectRecommendType: n.typeId,
              scrollHeight: l > 0 ? !m && h ? parseFloat((l - 38 * d).toFixed(1)) : m && !h ? parseFloat((l + 38 * d).toFixed(1)) : l : l,
              dateSceneLocation: m !== h ? "recommend-location" : f
            }), s.length > 2 && this.recommendScrollToCenter(n.ticketId), 1 === n.typeId && this.getBookingNotes(n.ticketId);
            var p = this.data,
              I = p.showSceneList,
              y = p.mountInfo,
              g = void 0 === y ? {} : y,
              S = p.hasRecommendDayTrip,
              v = p.selectRecommendType;
            this.noticeExposured || (a.EventTrack.track(100173, {
              title: I.map((function(e) {
                return e.contentTypeName
              })).concat([S ? "推荐套餐" : "多政策"]).join("/"),
              select: I.map((function(e) {
                return e.sceneInfos.find((function(e) {
                  return e.isSelected
                }))
              })).map((function(e) {
                return e && e.content
              })).concat([1 === v ? "景点门票" : "门票+讲解"]).join("/"),
              recommendInfos: g.recommendInfoVos,
              selectRecommendType: v
            }), this.noticeExposured = !0)
          }
          this.updateHintText();
          var T = this.data,
            D = T.hasRecommendDayTrip,
            P = T.selectRecommendType,
            b = T.sceneTicketsData.productId,
            w = void 0 === b ? "" : b;
          a.EventTrack.track(100172, {
            title: D ? "推荐套餐" : "多政策",
            click: 1 === P ? "景点门票" : "门票+讲解",
            productId: 1 === P ? w : r && r.jumpInfo && r.jumpInfo.productCode || ""
          })
        }
      }
    },
    recommendScrollToCenter: function(e) {
      var t = this,
        n = this.data.recommendInfoList.findIndex((function(t) {
          return t.ticketId === e
        })); - 1 !== n && this.createSelectorQuery().selectAll(".recommend-item").boundingClientRect((function(e) {
        if (e && e.length > n) {
          var o = e[n].left - e[0].left;
          t.setData({
            recommendScrollLeft: o - t.pageWidth / 2 + 30 * t.rpx2px + e[n].width / 2
          })
        }
      })).exec()
    },
    recommendScrollToLeft: function() {
      this.setData({
        recommendScrollLeft: 0
      })
    }
  }
});