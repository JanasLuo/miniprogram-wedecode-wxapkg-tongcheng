var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function n(i, s) {
        try {
          var r = t[i](s),
            c = r.value
        } catch (e) {
          return void a(e)
        }
        return r.done ? void e(c) : Promise.resolve(c).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  i = t(require("../../../../../utils/api")),
  s = t(require("../../../../../utils/util")),
  r = t(require("../../../../../utils/navigation")),
  c = require("../../../../../utils/enum"),
  o = require("../../../../../track/eventTrack"),
  d = (wx.tn.regeneratorRuntime, 0);
module.exports = {
  initPageFetch: function() {
    this.fetchPriceCalendarList(), (!this.data.selectDate || this.data.isSession && this.data.selectDate) && this.refreshPolicyInfo(!0)
  },
  fetchPriceCalendarList: function() {
    var t = this;
    return a(e().mark((function a() {
      var n, s, r, o, l, u, h, f, I, p, D, y, P, m, v, g, S;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, i.default.getProductPriceNew({
              params: {
                unionId: t.unionId,
                resourceId: t.sceneryId,
                productId: t.extraMap.policyId ? "" : t.productId,
                ticketId: t.policyId,
                priceId: 0,
                beginDate: "",
                endDate: "",
                months: 4,
                uid: "",
                isCheckStock: 0,
                saleChannel: "220303",
                navBarId: t.navigationBarId
              },
              retryCount: 3
            });
          case 3:
            (n = e.sent) && 200 == n.StateCode && n.Body && n.Body.list && n.Body.list.length ? (s = n.Body, r = s.list, o = s.countryId, l = s.sceneryName, u = s.titleName, h = s.goPriceType, f = s.holidayDesSetting, t.priceCalendarData = r, I = r.map((function(e, a) {
              return t.changeCalItem(e, a, o)
            })), t.defaultDate = I[0].day, p = t.data, D = p.selectDate, y = p.isSession, P = 1 === h && !y, m = !1, v = !1, D ? y || (I.some((function(e) {
              return e.day === D && 0 !== e.saleStatus
            })) || (D = ""), m = !0) : (P && (D = t.defaultDate, v = !0), y || 1 !== I.length || (D = t.defaultDate, v = !0, r[0].selectPriceInfo.ticketId !== t.policyId && (t.needAgain = !0, m = !0))), g = t.handleRecommendPriceInfoList(D), S = t.handleSelectPriceInfo(g), t.selectPriceInfo = S || t.priceCalendarData[0].selectPriceInfo, t.data.basicInfo && t.selectPriceInfo && !t.pageShow && t.pageShowTrack(), t.setData({
              priceCalendarList: I,
              sceneryName: l,
              titleName: u,
              selectDate: D,
              isTermTicket: P,
              recommendPriceInfoList: g,
              selectPriceInfo: S,
              countryId: o,
              holidayDesSetting: f
            }), m ? t.refreshPolicyInfo(!0) : (t.hasNoSelectPriceInfo || v && t.hasNoSelectDate) && t.getAllPromotion(void 0, !0)) : n && n.errMsg ? n.errMsg.includes("timeout") && 0 === d ? (d++, t.setData({
              requestStatus: c.ApiRequestStatus.TIMEOUT
            })) : t.setData({
              requestStatus: c.ApiRequestStatus.FAIL
            }) : 500 == n.StateCode && "接口超时" == n.ResultMsg ? 0 === d ? (d++, t.setData({
              requestStatus: c.ApiRequestStatus.TIMEOUT
            })) : (t.setData({
              requestStatus: c.ApiRequestStatus.DEFAULT
            }), t.showNoResourceDialog()) : t.showNoResourceDialog(), e.next = 9;
            break;
          case 7:
            e.prev = 7, e.t0 = e.catch(0);
          case 9:
          case "end":
            return e.stop()
        }
      }), a, t, [
        [0, 7]
      ])
    })))()
  },
  changeCalItem: function(e, t, a) {
    var i = e.selectPriceInfo,
      r = i.date,
      c = i.focusAmount,
      o = i.amountAdvance,
      d = i.priceStockDescShow,
      l = i.precastPrice,
      u = i.standByTicket,
      h = i.isFree,
      f = i.lowestPriceMark,
      I = void 0 === f ? 0 : f,
      p = i.uncertainTravelDay,
      D = void 0 === p ? 0 : p,
      y = e.saleStatus,
      P = void 0 === y ? 0 : y,
      m = e.saleStatusDesc,
      v = void 0 === m ? "" : m,
      g = e.day,
      S = e.endDate,
      k = 0 === P,
      w = v;
    return n({}, s.default.formatPriceCalendarDate({
      day: g,
      endDate: S,
      amountAdvance: o,
      focusAmount: c,
      priceStockDescShow: d,
      buildDate: "",
      showDate: "",
      weekend: "",
      price: null,
      precastType: l,
      allStandByDay: u,
      disabled: k,
      disabledDesc: w,
      isFree: h,
      dayDiff: 0 === t && 1 !== l ? s.default.getDayDiff(r) : "",
      lowestPriceMark: I,
      uncertainTravelDay: D
    }, a))
  },
  handleRecommendPriceInfoList: function(e) {
    var t = this.priceCalendarData.find((function(t) {
      return t.day === e
    }));
    if (!t) return [];
    var a = [];
    return t.selectPriceInfo && a.push(t.selectPriceInfo), t.recommendPriceInfo && t.recommendPriceInfo.length && a.push.apply(a, function(e) {
      if (Array.isArray(e)) {
        for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
        return a
      }
      return Array.from(e)
    }(t.recommendPriceInfo)), a
  },
  handleSelectPriceInfo: function(e) {
    var t = null;
    if (this.scenePopSelectPriceInfo) {
      var a = e[0];
      t = n({}, a, this.scenePopSelectPriceInfo, {
        amountAdvance: this.scenePopSelectPriceInfo.price,
        buildDate: this.data.selectDate,
        date: this.data.selectDate,
        ticketId: this.extraMap.policyId
      })
    } else t = e[0];
    return t && (this.policyId = t.ticketId || t.priceId), t
  },
  handleSelectDate: function(e) {
    var t = e && e.detail ? e.detail : e,
      a = this.handleRecommendPriceInfoList(t),
      i = {
        recommendPriceInfoList: a,
        selectPriceInfo: this.handleSelectPriceInfo(a),
        recommendPriceIndex: 0,
        selectDate: t
      };
    "schedule_picker" == this.data.scrollId && (i.scrollId = ""), this.setData(n({}, i)), this.refreshPolicyInfo()
  },
  togglePrecastChecked: function() {
    var e = this.data,
      t = e.basicInfo,
      a = e.precastDescInfo,
      n = e.precastChecked;
    this.setData({
      precastChecked: !n
    }), o.EventTrack.track(100404, {
      standbyType: t.uncertainTravelDay > 0 ? "未出价预约抢" : a.bookingBtnTxt,
      isChecked: n
    })
  },
  getNoticeCompareInfos: function(t, n) {
    var s = this;
    return a(e().mark((function a() {
      var r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, i.default.getNoticeCompareInfos({
              params: {
                travelDate: s.data.selectDate,
                resourceId: String(s.sceneryId),
                policyIds: [t, n]
              }
            });
          case 2:
            (r = e.sent) && r.Body && r.Body.isHasDifferent && r.Body.desInfo && (s.hasSceneModal = !0, s.showToast(r.Body.desInfo));
          case 4:
          case "end":
            return e.stop()
        }
      }), a, s)
    })))()
  },
  clickSelectPriceInfo: function(e) {
    var t = e.currentTarget.dataset.index;
    if (t != this.data.recommendPriceIndex) {
      var a = this.data.recommendPriceInfoList[t];
      this.policyId = a.ticketId, this.setData({
        selectPriceInfo: a,
        recommendPriceIndex: t
      }), this.refreshPolicyInfo()
    }
  },
  openSessionPop: function() {
    return this.showDramaList.length ? void r.default.back({
      delta: 1
    }) : void this.setData({
      showDateScenePop: !0,
      showDateScenePopDelay: !0,
      sceneTicketsData: {
        fromType: "orderpage",
        sceneryId: this.sceneryId,
        policyId: this.policyId,
        productId: this.productId,
        selectDate: this.data.selectDate,
        multipleAttributes: this.queryMultipleAttributes,
        selectMountSceneInfos: this.extraMap,
        traceToken: this.traceToken,
        unionid: this.unionId,
        openId: this.openId,
        from: this.from,
        refid: this.refId,
        navigationBarId: this.navigationBarId
      }
    })
  },
  closeSceneInofPop: function() {
    this.setData({
      showDateScenePop: !1
    })
  },
  sceneAfterleave: function() {
    this.setData({
      showDateScenePopDelay: !1
    })
  },
  setDateSceneInfo: function(e) {
    var t = e.detail;
    (this.data.selectDate !== t.selectDate || this.data.showid !== t.showid || this.showname !== t.showname || this.policyId !== t.extraMap.policyId) && (this.showname = t.showname, this.policyId = t.extraMap.policyId, this.extraMap = t.extraMap, this.scenePopSelectPriceInfo = t.selectPriceInfo, this.setData({
      selectDate: t.selectDate,
      sessionInfo: this.handleSessionInfo(t.selectDate),
      selectPriceInfo: this.handleSelectPriceInfo(this.data.recommendPriceInfoList),
      showid: t.showid
    }), this.refreshPolicyInfo())
  },
  showPeopleIntroPop: function(e) {
    var t = e.detail && e.detail.data && e.detail.data.length && e.detail.data[0] || {};
    this.setData({
      textPopVisible: !0,
      textPopObj: {
        title: "使用人群说明",
        subTitle: t.title,
        content: t.des,
        btnText: "返回预订"
      }
    })
  },
  showBookTipPop: function() {
    var e = this.data,
      t = e.tips;
    if (-1 !== e.showIconIndex) {
      var a = t.map((function(e) {
        return "" + e.content
      }));
      this.setData({
        textPopVisible: !0,
        textPopObj: {
          title: "使用说明",
          subTitle: "",
          list: a
        }
      })
    }
  },
  getPrecastDesc: function() {
    var t = this;
    return a(e().mark((function a() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, i.default.getBaseConfig({
              resource: "bookingftg"
            });
          case 2:
            (n = e.sent) && 200 === n.StateCode && n.Body && t.setData({
              precastDescInfo: n.Body
            });
          case 4:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  toggleStandByChecked: function() {
    this.setData({
      "basicInfo.standByTicketWithInfo.selected": 1 === this.data.basicInfo.standByTicketWithInfo.selected ? 0 : 1
    }), o.EventTrack.track(100404, {
      standbyType: this.data.precastDescInfo.standByBtnTxt,
      isChecked: 1 === this.data.basicInfo.standByTicketWithInfo.selected
    })
  },
  calculateTextHeight: function() {
    var e = this,
      t = this.data.tips;
    if (t && t.length) {
      var a = -1,
        n = wx.createSelectorQuery();
      n.selectAll(".text-with-icon").boundingClientRect(), n.exec((function(n) {
        n && n.length && n[0].forEach((function(e, n) {
          if (e && e.height) {
            var i = e.height - 18 * (t[n].maxLines || 1) > 2;
            t[n].showEllipsis = i, i && (a = n)
          } else t[n].showEllipsis = !1
        })), e.setData({
          tips: t,
          showIconIndex: a
        })
      }))
    }
  }
};