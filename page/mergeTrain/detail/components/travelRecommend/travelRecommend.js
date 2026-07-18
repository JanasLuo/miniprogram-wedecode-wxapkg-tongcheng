require("../../../../../@babel/runtime/helpers/Objectvalues"), require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function n(r, i) {
        try {
          var o = t[r](i),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var a, n, r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  i = require("./behaviors/newTravelPlans.js"),
  o = (a = i) && a.__esModule ? a : {
    default: a
  },
  s = require("../../../../mergeTraincommon/script/tUtil"),
  p = require("../../../../mergeTraincommon/script/user.js"),
  d = getApp();
Component({
  behaviors: [o.default],
  properties: {
    extData: {
      type: Object,
      value: {}
    },
    fromMiniSource: {
      type: String,
      value: ""
    },
    loveCare: {
      type: Boolean,
      value: !1
    },
    train: {
      type: Object,
      value: {}
    },
    queryDate: {
      type: String,
      value: ""
    },
    tdInfo: {
      type: Object,
      value: {}
    },
    planInfo: {
      type: Object,
      value: {}
    },
    showSeatsConfig: {
      type: Boolean,
      value: !1,
      observer: (n = t(e().mark((function t(a) {
        var n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, this.getGrabTitleAb();
            case 2:
              a ? this.getNewTravelPlan() : this.clearData(), n = s.shortObj(d.globalData.hx_commonConfig_cache, "grabPreRateConfig", []), this.setData({
                heguiAbTest: !!(d.globalData || {}).train.grabMatchRule,
                grabPreRateConfig: n
              });
            case 5:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), function(e) {
        return n.apply(this, arguments)
      })
    },
    revCurrSeat: {
      type: Object,
      value: null,
      observer: function() {
        var a = t(e().mark((function t(a, n) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.getGrabTitleAb();
              case 2:
                (a && n && ("sameTrain" == a._type && "sameTrain" !== n._type || "sameTrain" !== a._type && "sameTrain" == n._type) || a && "sameTrain" !== a._type) && this.getNewTravelPlan();
              case 3:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e, t) {
          return a.apply(this, arguments)
        }
      }()
    },
    hasSameTrainItem: {
      type: Boolean,
      value: !1
    },
    isStu: Boolean,
    revision4: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    heguiAbTest: !1,
    travelPlans: [],
    travelPopPlans: [],
    bdBtnConfig: {
      leftBtn: "",
      rightBtn: ""
    },
    directGrabIndex: -1,
    isHasTicket: !1,
    currSeat: {},
    hxCouponPrice: 0,
    airLogo: "https://m.elongstatic.com/flight/configmng/prod/airline/logo/",
    grabTitle: "抢票成功率",
    grabAB: !1
  },
  methods: {
    clearData: function() {
      this._popupTravelPlans = [], this._currentPopupPlan = null, this.setData({
        travelPlans: [],
        travelPopPlans: [],
        bdBtnConfig: {
          leftBtn: "",
          rightBtn: ""
        },
        directGrabIndex: -1,
        isHasTicket: !1,
        currSeat: {},
        hxCouponPrice: 0
      })
    },
    setTrackPointByFlight: function(e, t) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        n = r({
          transferPlanId: e.transferPlanId,
          planid: e.transferPlanId,
          rankindex: e.__position,
          position: e.__position,
          crossrequestid: e.crossrequestid,
          itemId: e.itemId,
          transferType: e.transferType,
          fromcityid: e.fromCityId || "",
          fromcity: e.fromCity || "",
          tocityid: e.toCityId || "",
          tocity: e.toCity || "",
          startdate: e.fromDate || "",
          ticketScene: this.ticketScene || 0,
          requestid: this.requestIdForPoint || ""
        }, a);
      s.pushEvent(t, n)
    },
    setItemPoint: function(e, t) {
      try {
        var a = e.__isTop || e._refid,
          n = {
            code: "010035",
            plancode: a ? "010035" : "011035",
            position: a ? 0 : e.__position,
            model: a ? "banner" : "bottom",
            refid: "",
            similarityScore: e.formulaScore,
            requestid: this.requestIdForPoint || "",
            sceneid: a ? "002001" : "002002",
            crossrequestid: e.crossrequestid || "",
            fromcityid: e.fromCityId || "",
            fromcity: e.fromCity || "",
            tocityid: e.toCityId || "",
            tocity: e.toCity || "",
            startdate: e.fromDate || "",
            planid: e.transferPlanId,
            traceid: e._traceId || this.planTraceId,
            ticketScene: this.ticketScene || 0,
            transferPlanId: e.transferPlanId,
            transferType: e.transferType,
            rankindex: e.__position
          },
          r = "";
        if ((1 == e.Type || "sameTrainPlan" === e.combinationType) && (n.refid = "560635552", n.sceneType = e.sceneType || "", r = "wx-wupaiofanganxqdb-tongchejiexu-" + t), (2 == e.Type || "transfersResponse" === e.combinationType) && (n.refid = "560635560", r = "wx-wupaiofanganxqdb-zhongzhuan-" + t, "transfersResponse" === e.combinationType && e.transferType.indexOf("F") > -1 && (r = "hx-xqydb-wupiaofangan-" + t), 1 == this.ticketScene && (r = "hx-xqydb-youpiaofangan-" + t)), ([3, 4].includes(e.Type) && 1 == e.PayUponArrivalType || "BuyLessTicket" === e.combinationType) && (n.refid = "560635540", r = "wx-wupaiofanganxqdb-bupiao-" + t), 3 == e.Type && 1 != e.PayUponArrivalType || "goTrainBuyTicket" === e.combinationType) {
          var i = e.tickets,
            o = (i = i || {}).recommendedSeat;
          o = o || {};
          n.duomaitype = {
            3: "向前多买",
            2: "向后多买",
            5: "前后多买"
          } [o.flag] || "", n.refid = "560635549", r = "wx-wupaiofanganxqdb-duomai-" + t
        }
        this.data.hxMixDiscountTags && this.data.hxMixDiscountTags[e.transferPlanId] && this.data.hxMixDiscountTags[e.transferPlanId].maxDiscountAmount && (n.youhuiTag = "可优惠" + this.data.hxMixDiscountTags[e.transferPlanId].maxDiscountAmount + "元"), this.setSeatAndTabInfo(n, e), s.pushEvent(r, JSON.stringify(n))
      } catch (e) {}
    },
    handleAllDataEvent: function(e) {
      var t = this,
        a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      try {
        var n = function(e) {
            return 1 == e.Type || "sameTrainPlan" === e.combinationType ? "560635552" : 2 == e.Type || "transfersResponse" === e.combinationType ? "560635560" : [3, 4].includes(e.Type) && 1 == e.PayUponArrivalType || "BuyLessTicket" === e.combinationType ? "560635540" : 3 == e.Type && 1 != e.PayUponArrivalType || "goTrainBuyTicket" === e.combinationType ? "560635549" : void 0
          },
          r = function(e) {
            var a = e.__isTop || e._refid,
              r = a ? 0 : e.__position,
              i = a ? "banner" : "bottom",
              o = a ? "002001" : "002002",
              s = a ? 0 : e.__position;
            return {
              code: "010035",
              plancode: a ? "010035" : "011035",
              position: r,
              model: i,
              refid: n(e),
              similarityScore: e.formulaScore,
              sceneid: o,
              crossrequestid: e.crossrequestid || "",
              fromcityid: e.fromCityId || "",
              fromcity: e.fromCity || "",
              tocityid: e.toCityId || "",
              tocity: e.toCity || "",
              startdate: e.fromDate || "",
              rankindex: s,
              planid: e.transferPlanId,
              traceid: e._traceId || t.planTraceId,
              requestid: e.requestid
            }
          },
          i = [];
        a.forEach((function(e) {
          e.isBd ? i.push(t.getBdEventData1(1, e)) : i.push(r(e))
        }));
        var o = this.data.tdInfo || {},
          p = o.depStationName,
          d = o.arrStationName,
          c = o.depDate,
          l = {
            from: p,
            to: d,
            fromDate: c,
            union_id: s.getStorage("tongcheng.unionid"),
            list: i
          };
        this.setSeatAndTabInfo(l), console.log(l, "arr"), s.pushEvent(1 == e ? "wx-wupiaoxiangqingyebannerlist-show" : "wx-wupiaoxiangqingyebannerlist-click", l)
      } catch (e) {}
    },
    setSeatAndTabInfo: function(e, t) {
      try {
        var a = wx.tcUtil.get(this.data, "tdInfo.trainAvs", []);
        e.seatinfo = a.map((function(e) {
          return e.seatClassName + "-" + e.price + "-" + e.num
        })).join("|");
        var n = wx.tcUtil.get(this.data, "revCurrSeat", {});
        if ("sameTrain" == n._type) {
          var r = wx.tcUtil.get(this.data, "planInfo.combinationPlans", [])[0] || {},
            i = r.segmentList || [],
            o = i.sort((function(e, t) {
              return e.leftTicketNum - t.leftTicketNum
            }))[0].leftTicketNum;
          3 == r.tripNum ? e.tabinfo = r.relateSeatName + "(换座)-" + r.totalPrice + "-" + o : e.tabinfo = i[0].seatName + "换" + i[1].seatName + "-" + r.totalPrice + "-" + o
        } else e.tabinfo = n.name + "-" + n.price + "-" + n.seats;
        if (t) {
          var s = t.combinationType || "",
            p = t.segmentList || [],
            d = t.totalPrice || 0,
            c = p.map((function(e) {
              return e.seatName
            })).join("+"),
            l = p.map((function(e) {
              return e.tickets && e.tickets.recommendedSeat && e.tickets.recommendedSeat.seats
            })).sort((function(e, t) {
              return e - t
            }))[0];
          if ("goTrainBuyTicket" == s) {
            var u = t.tickets,
              f = (u = u || {}).recommendedSeat;
            l = (f = f || {}).seats || 0
          }
          "F" == t.transferType && (l = (p[0] || {}).leftTicketNum || 0), e.planinfo = s + "-" + c + "+" + d + "-" + l
        }
      } catch (e) {}
    },
    timeFormat: function(e) {
      var t = 0,
        a = 0;
      return e >= 60 ? (t = parseInt(e / 60), a = e % 60) : a = e, (t > 0 ? t + "时" : "") + (a > 0 ? a + "分" : "")
    },
    goToSmartNew: function(e, t) {
      this.goToSmart(e, t)
    },
    goToSmart: function(e, t) {
      this.goToBook15(e, t)
    },
    setPoint: function(e, t) {
      var a = t._type,
        n = this.data.tdInfo,
        r = n.depDate,
        i = (n.depTime, n.arrStationName),
        o = n.depStationName,
        p = this.planExtendInfo || {},
        d = p.depStation,
        c = p.arrStation,
        l = (t || {}).baseScheduleInfo;
      l = l || {};
      var u = {
        fromcityid: "sfc" == a ? (t.freeRidePlan || {}).startCityId : (d || {}).cityId,
        fromcity: "sfc" == a ? (t.freeRidePlan || {}).startCityName : l.departure,
        tocityid: "sfc" == a ? (t.freeRidePlan || {}).endCityId : (c || {}).cityId,
        tocity: "sfc" == a ? (t.freeRidePlan || {}).endCityName : l.destination,
        startdate: "sfc" == a ? r : l.dptDate,
        position: t._index,
        depStationName: "sfc" == a ? "" : l.dptStation,
        arrStationName: "sfc" == a ? "" : l.arrStation,
        trainArrStationName: i,
        trainDepStationName: o,
        type: "sfc" == a ? "顺风车直接交叉" : "汽车票直接交叉",
        crossrequestid: this.planTraceId || ""
      };
      s.pushEvent(e, u)
    },
    showPop: function(a, n, r) {
      var i = this;
      return t(e().mark((function t() {
        var o, p, d, c, l, u, f, m, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!i._showPopLoading) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return i._showPopLoading = !0, e.next = 5, i.getGrabTitleAb();
            case 5:
              return i._popupTravelPlans = [], i._currentPopupPlan = null, o = i.data.travelPopPlans || [], e.next = 10, i.getPopPlan(a);
            case 10:
              if (p = e.sent, Array.isArray(p) && (i._popupTravelPlans = p, o = p), i._showPopLoading = !1, d = (r || {}).freeLightSpeed, c = o[0], !i.hasPopUp && c) {
                e.next = 18;
                break
              }
              return n && n(), e.abrupt("return");
            case 18:
              if (i._currentPopupPlan = c, i.setData({
                  currSeat: a,
                  freeLightSpeed: d
                }), l = i.selectComponent("#noticketSolution"), u = i.selectComponent("#bdpOtherPlanPop"), f = i.selectComponent("#bdpPlans"), !c.isBd) {
                e.next = 34;
                break
              }
              if (i.bdPopTemp = i.selectComponent("#bdPop"), i.bdPopTemp) {
                e.next = 28;
                break
              }
              return n && n(), e.abrupt("return");
            case 28:
              i.bdPopTemp.setConfig({
                showCloseBtn: !0,
                isCardLayout: !0,
                whiteCross: !0,
                safeAreaStyle: "background: #fff;",
                barStyle: "background: #fff;"
              }), "train" == c._type ? (i.setData({
                bdBtnConfig: {
                  leftBtn: c.curPlan.txtConfig.leftButton,
                  rightBtn: c.curPlan.txtConfig.rightButton
                },
                directGrabIndex: a._index
              }), f && f.showPop(c.curPlan, c.bdTrainInfo), s.pushEvent("styleThreeRevealGrap_show", i.getBdEventData(c, "1769438910"))) : (u && u.showPop(c, i.data.tdInfo), "CROSS" != c.showType && s.pushEvent("Traindetail-popbaodi-show", i.getBdEventData1(!1, c)), ["bus", "sfc"].indexOf(c._type) > -1 && "CROSS" == c.showType && i.setPoint("hx-xqypop-wupiaofangan-zjjx-show", c)), i.bdPopTemp.show(), i.popGrabFn = n, e.next = 40;
              break;
            case 34:
              if (m = c.grabRate || .2, h = c, l) {
                e.next = 39;
                break
              }
              return n && n(), e.abrupt("return");
            case 39:
              l.init(h, (function(e) {
                n && n(1768008813)
              }), {
                seat: a,
                queryDateF: i.data.queryDate,
                isHasTicket: i.data.isHasTicket,
                rate: m,
                train: i.data.train,
                travelRecommend: i,
                freeLightSpeed: d
              });
            case 40:
              i.hasPopUp = !0;
            case 41:
            case "end":
              return e.stop()
          }
        }), t, i)
      })))()
    },
    bdJump: function() {
      var e = this.data.currSeat.code,
        t = (this._popupTravelPlans && this._popupTravelPlans.length ? this._popupTravelPlans : this.data.travelPopPlans || []).find((function(t) {
          return t.seatClassCode == e
        })) || this._currentPopupPlan;
      t && this.handleBdJump(t, 0)
    },
    goTobdJump: function(e) {
      var t = e.currentTarget.dataset,
        a = t.index,
        n = (t.type, this.data.travelPlans)[a];
      this.handleBdJump(n, 1), this.handleAllDataEvent(0, [n])
    },
    seatBtnTap: function() {
      var e = this.data.currSeat || {},
        t = this._popupTravelPlans && this._popupTravelPlans.length ? this._popupTravelPlans : this.data.travelPopPlans || [],
        a = e.code,
        n = t.find((function(e) {
          return e.seatClassCode == a
        })) || this._currentPopupPlan;
      n && "CROSS" != n.showType && s.pushEvent("Traindetail-popbaodi-grabclick", this.getBdEventData1(!1, n)), this.popGrabFn && this.popGrabFn(), this.bdPopTemp && this.bdPopTemp.hide()
    },
    handleBdJump: function(e, t, a, n) {
      if (e)
        if (this.bdPopTemp && this.bdPopTemp.hide(), "TT" == e._type) {
          var i = e && e.transferItem && e.transferItem.transferPlanId || "",
            o = s.shortObj(e, "transferItem.redirectUrl") + "&seatClass=" + e.defaultSeat.seatClassCode + "&refId=" + (t ? "1769444564" : "1769437860") + "&detailTraceId=" + e._traceId + "&planId=" + i + "&showNotice=" + (a ? 1 : 0);
          wx.navigateTo({
            url: '/page/home/webview/webview?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(o)
          }), "CROSS" != e._type && s.pushEvent(t ? "Traindetail-pagebaodi-click" : "Traindetail-popbaodi-baodiclick", this.getBdEventData1(t ? 1 : 0, e))
        } else {
          if (["bus", "sfc"].indexOf(e._type) > -1 && "CROSS" == e.showType) {
            this.setPoint("hx-xqydb-wupiaofangan-zjjx-click", e), this.setPoint("hx-xqypop-wupiaofangan-zjjx-click", e);
            var p, d = "sfc" == e._type ? (e.freeRidePlan || {}).pageUrl : e.url;
            return p = d && 0 == d.indexOf("/page") ? d : "/page/home/webview/webview?src=" + encodeURIComponent(d), void wx.navigateTo({
              url: p
            })
          }
          if ("train" != e._type && "CROSS" != e._type) s.pushEvent(t ? "Traindetail-pagebaodi-click" : "Traindetail-popbaodi-baodiclick", this.getBdEventData1(t ? 1 : 0, e));
          else {
            var c = t ? "1769443496" : "1769438910";
            s.pushEvent(t ? "styleOneRevealGrap_click" : "styleThreeRevealGrap_click", this.getBdEventData(e, c))
          }
          "train" == e._type && (this.trainMap = function(e, t, a) {
            return t in e ? Object.defineProperty(e, t, {
              value: a,
              enumerable: !0,
              configurable: !0,
              writable: !0
            }) : e[t] = a, e
          }({}, e.bdTrainInfo.id, e.bdTrainInfo));
          var l = !t && this._popupTravelPlans && this._popupTravelPlans.length ? this._popupTravelPlans : this.data.travelPopPlans || [];
          this.triggerEvent("jumpToBd", {
            plan: e,
            isBanner: t,
            isChannel: n,
            trainMap: r({}, this.trainMap),
            travelPlans: (this.data.travelPlans || []).filter((function(e) {
              return e.isBd
            })),
            travelPopPlans: l.filter((function(e) {
              return e.isBd
            })),
            travelChannelPlans: (this.data.travelChannelPlans || []).filter((function(e) {
              return e.isBd
            }))
          })
        }
    },
    getBdEventData: function(e, t) {
      for (var a = this.data.tdInfo, n = (e || {}).bdTrainInfo, r = (a || {}).trainAvs, i = void 0 === r ? [] : r, o = e || {}, s = o.curPlan, d = o._traceId, c = function() {
          var e = i[l],
            t = e.seatPrices,
            n = void 0 === t ? {} : t,
            r = e.price,
            o = e.num;
          i[l].seatClassCode == s.grabSeatCode && (Object.values(n).forEach((function(e) {
            e.price > r && (r = e.price)
          })), a.grapPrice = r, a.grabSeatsnum = o)
        }, l = 0; i.length > l; l++) c();
      return {
        login12306: p.getTrainLogged() ? 1 : 0,
        baoDiType: s.type,
        fromStation: n.depStationName,
        toStation: n.arrStationName,
        trainNo: n.trainCode,
        planCode: "",
        fromDate: n.depDate,
        baoDiTodate: n.arrDate,
        baoDiRuntime: n.runTime,
        baoDiSeat: s.seatName,
        baoDiPrice: n.exPrice,
        grabSeat: s.grabSeatName,
        grapTrainno: a.trainCode,
        grapSeatsnum: a.grabSeatsnum,
        grapFromdatetime: a.depDate + " " + a.depTime,
        grapTodatetime: a.arrTime,
        grapRuntime: a.runTime,
        grapTo: a.arrStationName,
        grapFrom: a.depStationName,
        grapPrice: a.grapPrice,
        transferPlanId: s.relatedTrainId,
        refid: t,
        traceid: d
      }
    },
    getBdEventData1: function(e, t) {
      var a = this.data.tdInfo,
        n = {};
      if ("bus" == t._type) {
        var r = t.baseScheduleInfo,
          i = t.otherScheduleInfo;
        n = {
          type: "B",
          from: r.dptStation,
          planid: r.scheduleId,
          to: r.arrStation,
          depDateTime: r.dptDate + " " + r.dptTime,
          arrDateTime: r.arvDateTime || "",
          runtime: i.runTime || "",
          coachNo: r.coachNo,
          price: r.ticketPrice
        }
      } else if ("sfc" == t._type) {
        var o = t.freeRidePlan;
        n = {
          type: "S",
          from: o.startCityName,
          to: o.endCityName,
          depDateTime: a._depDateTime,
          price: o.price,
          runtime: o.offTime,
          planid: o.planId
        }
      } else if ("TT" == t._type) {
        var s = t.transferItem || {},
          p = s.transferDtos,
          d = s.totalPrice,
          c = s.totalTime,
          l = s.transferPlanId,
          u = s.itemId,
          f = [];
        (p = p || []).map((function(e) {
          e && f.push({
            from: e.fromStation,
            to: e.toStation,
            depDateTime: e.trainDate + " " + e.fromTime,
            runtime: e.runTimeSpan
          })
        })), n = {
          type: "H",
          transferPlanId: l,
          transferDtos: f,
          price: d,
          runtime: c,
          itemId: u
        }
      } else if ("train" == t._type) {
        var m = t.curPlan;
        n = {
          planid: (void 0 === m ? {} : m).relatedTrainId
        }
      }
      var h = t.defaultSeat.seatClassName,
        T = t.defaultSeat.price,
        y = {
          traceid: t._traceId,
          rankindex: t.position,
          requestid: t.requestid,
          grabInfo: {
            type: "T",
            from: a.depStationName,
            to: a.arrStationName,
            depDateTime: a._depDateTime,
            trainCode: a.trainCode,
            arrDateTime: a._arrDateTime,
            runtime: a.runTimeMin,
            seat: h,
            price: T
          },
          plan: n
        };
      if (this.setSeatAndTabInfo(y), "train" == t._type) {
        var v = t.bdTrainInfo || {};
        y.planinfo = "bdTrain-" + v.seatName + "-" + v.exPrice + "-21"
      } else if ("bus" == t._type) {
        var b = t.baseScheduleInfo,
          g = void 0 === b ? {} : b;
        y.planinfo = "bdBus-" + g.dptStation + "-" + g.arrStation + "-" + g.ticketPrice + "-21"
      }
      return y
    }
  }
});