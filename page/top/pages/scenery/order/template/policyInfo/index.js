var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function a(o, r) {
        try {
          var i = t[o](r),
            s = i.value
        } catch (e) {
          return void n(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a])
    }
    return e
  },
  r = t(require("../../../../../utils/api")),
  i = require("../../../../../utils/enum"),
  s = require("../../../../../track/eventTrack"),
  c = require("../../../../../utils/proxy"),
  u = t(require("../../../../../utils/config")),
  d = t(require("../../../../../utils/eventBus")),
  l = (wx.tn.regeneratorRuntime, require("../../../../../components/choice/areaCode/store.js"));
module.exports = {
  refreshPolicyInfo: function(t) {
    var n = this;
    return a(e().mark((function a() {
      var u, d, p, f, h, m, I, g, k, y, v, w;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n.data.basicInfo && n.setData({
              pageDataLoading: !0
            }), e.prev = 1, e.next = 4, r.default.frontDeskPolicyInfo({
              params: {
                unionId: n.unionId,
                userKey: n.unionId,
                resourceId: n.sceneryId,
                shelfProductId: n.productId,
                policyId: n.policyId,
                selectTravelDay: n.data.selectDate || n.defaultDate,
                showId: n.data.showid,
                showDes: n.showname,
                fromWebWhere: n.fromWebWhere,
                needRecommend: 1,
                saleChannel: "220303",
                navBarId: n.navigationBarId
              },
              retryCount: 3
            });
          case 4:
            if (!((u = e.sent) && 200 == u.StateCode && u.Body && u.Body.basicInfo)) {
              e.next = 53;
              break
            }
            return d = u.Body.basicInfo, p = u.Body.packageInfos.map((function(e) {
              var t = e.priceInfo,
                n = t.amountAdvance,
                a = (t.minTickets, t.maxTickets);
              return o({}, e, {
                inputNum: 0,
                price: n,
                minNum: 0,
                maxNum: a,
                hasPolicyInfo: !1
              })
            })), n.shopCountdown = Array(p.length).fill(null), f = d.minTicket, h = n.data.basicInfo ? n.data.basicInfo.inputNum : f, m = n.maxLimitFn(d.priceStockDescShow > 0 ? 1 : 0, d.leftStock, d.maxTicket), d.inputNum = Math.max(f, Math.min(m, h)), d.maxNum = m, d.minNum = f, I = !1, (1 == d.precastTravelDay || d.uncertainTravelDay > 0) && (n.extraMap.isMountList && n.extraMap.showSelectPop || 23239 === d.productMode) && (I = !0), g = n.handelHotelList(d), e.next = 20, n.checkOneBookLimit(d, d.inputNum);
          case 20:
            return k = e.sent, y = d.dateLimitConfig ? [{
              content: "有效期：" + d.dateLimitConfig.dateRangeStrV2,
              maxLines: 1
            }, {
              content: "" + (d.dateLimitConfig.canUseDateStr || d.dateLimitConfig.banDateStr || "") + (d.dateLimitConfig.closedTimeDesc || ""),
              maxLines: 2
            }].filter((function(e) {
              return e.content
            })) : [], n.subscribeList.length && 1001 === d.uncertainTravelDay && (v = n.hasMatchingObject(n.subscribeList, {
              type: 2,
              resourceId: n.sceneryId,
              productId: n.productId,
              ticketId: d.policyId,
              consumerId: d.consumerId,
              travelDate: n.data.selectDate
            }), d.hasSubscribeUnpriced = v, s.EventTrack.track(100980, {
              btnText: v ? "设置成功" : "设置提醒",
              ticketType: n.handleTicketType()
            })), n.setData({
              basicInfo: d,
              tips: y,
              autoPrecastVisible: I,
              resourceHotelIncludes: g,
              packageInfos: p,
              isHasCart: p && p.length > 0,
              bookLimit: k,
              isSession: n.handleIsSession(d),
              precastChecked: 1 === d.precastChecked,
              allHideTime: 0,
              scrollId: ""
            }, (function() {
              n.updateShowInputModule(), n.calculateTextHeight(), n.locationTrackReported || (n.locationTrackReported = !0, c.locationTrackReport.trackFn((function() {
                s.EventTrack.track(100692, {
                  poicityid: d.cityId || "",
                  poicityname: d.cityName || ""
                })
              })))
            })), e.next = 26, n.initTouristsList(d);
          case 26:
            if (n.initializeBuyUserInfoList(), n.cleanAttach(), !(n.beforeSelectDate && d.policyId && n.oldPolicyId && d.policyId != n.oldPolicyId)) {
              e.next = 35;
              break
            }
            if (!n.needAgain) {
              e.next = 33;
              break
            }
            n.needAgain = !1, e.next = 35;
            break;
          case 33:
            return e.next = 35, n.getNoticeCompareInfos(d.policyId, n.oldPolicyId);
          case 35:
            if (n.getDaytripExplainRequest(), n.getAllPromotion(void 0, !0), n.data.selectDate && n.getFreeInfo(), n.isFirstLoad && (n.getOrderCommonConfig(), n.getPrivacyAuthorizationFn(), d.needEnglishName && (n.getSidNoticeFn(), n.loadNoticeInfo()), n.getPrecastDesc(), n.sendRedPackage()), n.oldPolicyId = d.policyId, n.data.isSession && 0 == n.data.sessionInfo.length && n.isFirstLoad && n.openSessionPop(), n.data.selectDate && "1" === n.needbooknote && n.isFirstLoad && n.openBookInfo({
                detail: {
                  isMain: !0,
                  index: 0,
                  id: "",
                  name: d.productExtendName
                }
              }), n.selectPriceInfo && !n.pageShow && n.pageShowTrack(), n.data.countryList && 0 != n.data.countryList.length) {
              e.next = 51;
              break
            }
            return e.next = 46, l.getList();
          case 46:
            if (e.t0 = e.sent, e.t0) {
              e.next = 49;
              break
            }
            e.t0 = [];
          case 49:
            w = e.t0, n.setData({
              countryList: w
            });
          case 51:
            e.next = 54;
            break;
          case 53:
            t && u && u.errMsg ? n.setData({
              requestStatus: i.ApiRequestStatus.FAIL
            }) : n.showNoResourceDialog();
          case 54:
            n.isFirstLoad = !1, n.beforeSelectDate = n.data.selectDate, e.next = 62;
            break;
          case 58:
            e.prev = 58, e.t1 = e.catch(1), n.setData({
              pageDataLoading: !1
            }), n.isFirstLoad = !1;
          case 62:
          case "end":
            return e.stop()
        }
      }), a, n, [
        [1, 58]
      ])
    })))()
  },
  hasMatchingObject: function(e, t) {
    var n = ["type", "resourceId", "productId", "travelDate"];
    return e.some((function(e) {
      return n.every((function(n) {
        return e[n] === t[n]
      }))
    }))
  },
  maxLimitFn: function(e, t, n) {
    return 0 === e ? n || 99 : t >= 0 && n >= 0 ? Math.min(t, n) : t >= 0 ? t : n >= 0 ? n : 99
  },
  addNumFn: function(t) {
    var n = this;
    return a(e().mark((function a() {
      var o, r, i, c, u, d, l, p, f, h, m, I;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (o = t.detail, o.curNum, r = o.isMain, i = o.index, c = o.newNum, u = o.policy, d = o.type, l = u.maxNum, p = u.priceStockDescShow, f = u.leftStock, h = u.minNum, m = c, !u.orderLimitInfo) {
              e.next = 9;
              break
            }
            return e.next = 6, n.checkOneBookLimit(u, c);
          case 6:
            e.t0 = e.sent, e.next = 10;
            break;
          case 9:
            e.t0 = "";
          case 10:
            if ((I = e.t0) ? (n.showToast(I), m = u.inputNum) : c > l && (p > 0 ? f > l ? n.showToast("最多只能购买" + l + "份") : n.showToast("库存不足，仅剩" + f + "份可订") : n.showToast("最多只能购买" + l + "份"), m = r && h > l ? u.inputNum : l), s.EventTrack.track(r ? 100428 : 100531, {
                name: u.productExtendName,
                type: "input" === d ? "输入" : "增加",
                num: m
              }), "input" === d || m != u.inputNum) {
              e.next = 15;
              break
            }
            return e.abrupt("return");
          case 15:
            n.changeNumFn(m, r, i, u.inputNum);
          case 16:
          case "end":
            return e.stop()
        }
      }), a, n)
    })))()
  },
  reduceNumFn: function(e) {
    var t = e.detail,
      n = t.curNum,
      a = void 0 === n ? 0 : n,
      o = t.isMain,
      r = t.index,
      i = t.newNum,
      c = t.policy,
      u = t.type;
    isNaN(a) && (a = 0);
    var d = c.minNum,
      l = d >= a ? d : i;
    d > ("input" === u ? a : i) && o && this.showToast("最少需要选择" + d + "份"), s.EventTrack.track(o ? 100428 : 100531, {
      name: c.productExtendName,
      type: "input" === u ? "输入" : "减少",
      num: l
    }), ("input" === u || l != c.inputNum) && this.changeNumFn(l, o, r, c.inputNum)
  },
  changeNumFn: function(t, o, r, i) {
    var s = this;
    return a(e().mark((function a() {
      var c, u, l, p, f, h, m;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (getApp().wlGlobalData.frontPromotionData = null, !o) {
              e.next = 6;
              break
            }
            s.setData({
              "basicInfo.inputNum": t
            }), t != i && s.handlePageData(r, s.data.basicInfo.policyId, t), e.next = 19;
            break;
          case 6:
            if (!(c = s.data.packageInfos[r]).hasPolicyInfo && 0 != t) {
              e.next = 12;
              break
            }
            s.setData((n(u = {}, "packageInfos[" + r + "].inputNum", t), n(u, "isAddCart", t > 0), u)), t != i && s.handlePageData(r + 1, c.frontDeskPolicyInfo.policyId, t), e.next = 19;
            break;
          case 12:
            return e.next = 14, s.shoppingPolicyInfo(c.ticketId, c.showProductId, c.outSceneShowId);
          case 14:
            if (p = e.sent) {
              e.next = 17;
              break
            }
            return e.abrupt("return");
          case 17:
            s.setData((n(l = {}, "packageInfos[" + r + "].inputNum", t), n(l, "packageInfos[" + r + "].frontDeskPolicyInfo", p), n(l, "packageInfos[" + r + "].hasPolicyInfo", !0), n(l, "isAddCart", t > 0), l)), t != i && s.handlePageData(r + 1, p.policyId, t);
          case 19:
            f = s.data, h = f.touristsList, m = f.touristsData, h && h.length > 0 || !m || !m.showInputModule || d.default.emit("updateCertVal");
          case 21:
          case "end":
            return e.stop()
        }
      }), a, s)
    })))()
  },
  handlePageData: function(e, t, n) {
    this.handlePeopleCount(e, t, n), this.getDaytripExplainRequest(), this.getAllPromotion(void 0, !0)
  },
  shoppingPolicyInfo: function(t, n, o) {
    var i = this;
    return a(e().mark((function a() {
      var s, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return s = null, i.setData({
              pageDataLoading: !0
            }), e.prev = 2, e.next = 5, r.default.frontDeskPolicyInfo({
              params: {
                userKey: i.unionId,
                unionId: i.unionId,
                resourceId: i.sceneryId,
                shelfProductId: n,
                policyId: t,
                selectTravelDay: i.data.selectDate,
                showId: o,
                showDes: i.showname,
                fromWebWhere: i.fromWebWhere,
                needRecommend: 0,
                saleChannel: "220303",
                navBarId: i.navigationBarId
              }
            });
          case 5:
            (c = e.sent) && 200 == c.StateCode && c.Body && c.Body.basicInfo && (s = c && c.Body && c.Body.basicInfo ? c.Body.basicInfo : null), i.setData({
              pageDataLoading: !1
            }), e.next = 13;
            break;
          case 10:
            e.prev = 10, e.t0 = e.catch(2), i.setData({
              pageDataLoading: !1
            });
          case 13:
            return e.abrupt("return", s);
          case 14:
          case "end":
            return e.stop()
        }
      }), a, i, [
        [2, 10]
      ])
    })))()
  },
  updateCountDownFn: function(e) {
    var t = e.detail,
      n = t.needTimeStart,
      a = t.timeMinutes,
      o = t.isMain,
      r = t.index;
    o ? this.mainCountdown = {
      needTimeStart: n,
      timeMinutes: a
    } : this.shopCountdown[r] = {
      needTimeStart: n,
      timeMinutes: a
    }
  },
  openBookInfo: function(t) {
    var o = this;
    return a(e().mark((function a() {
      var r, i, c, u, d, l, p, f, h, m;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r = null, i = t.detail, c = i.isMain, u = i.index, d = i.id, l = i.name, !c) {
              e.next = 8;
              break
            }
            return e.next = 5, o.getNewBookingNotes(o.policyId, o.productId);
          case 5:
            r = e.sent, e.next = 17;
            break;
          case 8:
            if (p = o.data.packageInfos[u], f = p.ticketId, h = p.showProductId, m = p.bookNotes) {
              e.next = 16;
              break
            }
            return e.next = 12, o.getNewBookingNotes(f, h);
          case 12:
            r = e.sent, o.setData(n({}, "packageInfos[" + u + "].bookNotes", r)), e.next = 17;
            break;
          case 16:
            r = m;
          case 17:
            s.EventTrack.track(c ? 100429 : 100532, {
              name: l
            }), o.setData({
              newBookingNotes: r,
              showBookingNotes: !0,
              scrollIntoViewId: d
            });
          case 19:
          case "end":
            return e.stop()
        }
      }), a, o)
    })))()
  },
  dateSceneOpenBookInfo: function(e) {
    var t = e.detail;
    this.setData({
      newBookingNotes: t,
      showBookingNotes: !0
    })
  },
  getNewBookingNotes: function(t, n) {
    var o = this;
    return a(e().mark((function a() {
      var i, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return i = null, e.next = 3, r.default.getNewBookingNotes({
              params: {
                resourceId: o.sceneryId,
                policyId: t,
                unionId: o.unionId,
                selectTravelDate: o.data.selectDate,
                shelfProductId: n,
                navBarId: o.navigationBarId,
                ifNewOrderLimitModel: 1
              }
            });
          case 3:
            return 200 == (s = e.sent).StateCode && s.Body && (i = s.Body), e.abrupt("return", i);
          case 6:
          case "end":
            return e.stop()
        }
      }), a, o)
    })))()
  },
  closeBookInfo: function() {
    this.setData({
      showBookingNotes: !1,
      newBookingNotes: null,
      scrollIntoViewId: ""
    })
  },
  handleMoreListShow: function() {
    return this.data.selectDate ? void this.setData({
      moreListShow: !this.data.moreListShow
    }) : void this.showToast("请选择使用日期")
  },
  getOrderCommonConfig: function() {
    var t = this;
    return a(e().mark((function n() {
      var a, o, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, r.default.getBaseConfig({
              resource: "orderPage"
            });
          case 2:
            a = e.sent, t.orderPageConfig = a && 200 == a.StateCode && a.Body || {}, a && 200 === a.StateCode && a.Body && (o = !1, a.Body.showOrderBlockOpt && (((i = a.Body.showOrderBlockOpt).showAll || i.showSIds && i.sids && i.sids.length && i.sids.indexOf(t.sceneryId.toString()) > -1) && (o = !0)), o && t.getHealthInfoFn());
          case 5:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  getPrivacyAuthorizationFn: function() {
    var t = this;
    return a(e().mark((function n() {
      var a;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, r.default.getBaseConfig({
              resource: "privacyAuthorizationSwitch"
            });
          case 2:
            (a = e.sent) && a.Body && a.Body.isOpen && wx.tcCommon && wx.tcCommon.getPrivacyAuthorization && wx.tcCommon.getPrivacyAuthorization(1).then((function(e) {
              e && t.setData({
                agreePrivacyAuthorization: e.agree
              })
            })), a && a.Body && a.Body.orderSubscribeSwitch && t.setData({
              orderSubscribeSwitch: a.Body.orderSubscribeSwitch
            });
          case 5:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  loadNoticeInfo: function() {
    var t = this;
    return a(e().mark((function n() {
      var a, o, i, s, c, d;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a = t.sceneryId, o = t.data.basicInfo, e.prev = 2, e.next = 5, r.default.getNoticeV2({
              params: {
                resourceId: a,
                cityId: o.cityId,
                pageCode: "bk4",
                platId: u.default.platId
              }
            });
          case 5:
            (i = e.sent).IsSucess && "200" == i.StateCode && (s = i.Body, (c = s.noticeItems).length > 1 ? s.noticeTipList = c.map((function(e) {
              return e.noticeTitle
            })) : 1 === c.length && (d = c[0], s.noticeTipTitle = d.noticeTitle, d.noticeContent && Array.isArray(d.noticeContent) && (s.noticeTipList = d.noticeContent.filter((function(e) {
              return e.content
            })).map((function(e) {
              return e.content
            })))), t.setData({
              commonNoticeData: s
            })), e.next = 11;
            break;
          case 9:
            e.prev = 9, e.t0 = e.catch(2);
          case 11:
          case "end":
            return e.stop()
        }
      }), n, t, [
        [2, 9]
      ])
    })))()
  }
};