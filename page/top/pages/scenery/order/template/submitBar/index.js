var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function r(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, r) {
      return function n(a, i) {
        try {
          var o = e[a](i),
            s = o.value
        } catch (t) {
          return void r(t)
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
      var r = arguments[e];
      for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
    }
    return t
  },
  a = require("../../common/touristForm"),
  i = e(require("../../../../../utils/navigation")),
  o = e(require("../../../../../utils/api")),
  s = require("../../../../../utils/payment"),
  c = e(require("../../../../../../../page/components/subscription/subscriptionCom.js")),
  u = e(require("./submitData")),
  l = require("../../../../../track/eventTrack"),
  p = require("../../../../../utils/util"),
  f = require("../../../../../utils/config"),
  d = require("../../common/tourist"),
  h = require("../../../../../utils/subscribeMessage"),
  m = e(require("../../../../../utils/Tracer.js")),
  k = require("../../../../../../../util/md5.js"),
  b = c.default.canSubscribe(),
  v = (wx.tn.regeneratorRuntime, getApp());
module.exports = n({}, u.default, {
  calTotalPrice: function() {
    var t = this.data,
      e = t.selectDate,
      r = t.selectPriceInfo,
      n = t.basicInfo,
      a = t.packageInfos,
      i = t.showTotalPrice,
      o = t.selectDaytripExplainPrice,
      s = t.payType;
    if (e && r && n && this.promotionEnd && this.daytripExplainEnd) {
      var c = a.reduce((function(t, e) {
          var r = e.inputNum;
          if (r > 0) {
            var n = e.priceInfo,
              a = n.extendInfo,
              i = n.amount,
              o = n.amountAdvance,
              s = n.isFree,
              c = 1 === a.isProfit ? i : o;
            t.total += r * c, t.tcTotal += r * o, t.allFreeItem = t.allFreeItem && 1 !== a.isProfit && 1 === s
          }
          return t
        }), {
          total: 0,
          tcTotal: 0,
          allFreeItem: !0
        }),
        u = c.total,
        l = c.tcTotal,
        p = c.allFreeItem,
        f = r.extendInfo,
        d = r.amount,
        h = r.amountAdvance,
        m = void 0 === h ? 0 : h,
        k = r.isFree,
        b = 1 === f.isProfit ? d : m,
        v = n.inputNum * b + u,
        w = n.inputNum * m + l,
        T = this.frontPromotionData ? this.frontPromotionData.useReduceAmount : 0;
      v = parseFloat(Math.max(v - T, 0).toFixed(2)), v = T ? v : w;
      var x = 1 !== f.isProfit && 1 === k && p;
      o && (v += o, x = !1), this.data.chooseWinFreeOrder && (v += Number(this.data.winFreeOrderInfo.amount)), this.setData({
        totalPrice: v,
        savePrice: T,
        isFree: x,
        preTotalPrice: i,
        showPrice: !0,
        showTotalPrice: n.isEarlyBook && v > 0 && 1 == s ? 0 : v
      })
    }
  },
  handleSubscribeUnpriced: function() {
    var t = this,
      e = this.data.basicInfo,
      r = e.consumerId,
      a = e.policyId;
    if (e.hasSubscribeUnpriced) return this.showToast("已开启景区开售提醒", !0), void l.EventTrack.track(100981, {
      btnText: "设置成功",
      ticketType: this.handleTicketType()
    });
    var i = {
      type: 2,
      resourceId: this.sceneryId,
      productId: this.productId,
      ticketId: a,
      consumerId: r,
      travelDay: this.data.selectDate,
      userKey: this.unionId,
      unionId: this.unionId,
      openId: this.openId
    };
    (0, h.subscribeUnpriced)(i, (function() {
      t.subscribeList.push(n({}, i, {
        travelDate: t.data.selectDate
      })), t.setData({
        "basicInfo.hasSubscribeUnpriced": !0
      }), t.showToast("景区开售时将提醒您", !0)
    }), this.showCustomModal), l.EventTrack.track(100981, {
      btnText: "设置提醒",
      ticketType: this.handleTicketType()
    })
  },
  submitOrderBeforeFn: function() {
    var e = this;
    return r(t().mark((function r() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, e.submitOrderBefore();
          case 2:
          case "end":
            return t.stop()
        }
      }), r, e)
    })))()
  },
  submitOrderBefore: function() {
    var e = this;
    return r(t().mark((function r() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!e.submitIng) {
              t.next = 2;
              break
            }
            return t.abrupt("return");
          case 2:
            return e.submitIng = !0, l.EventTrack.track(100503, e.submitTrack()), t.prev = 4, t.next = 7, e.executeOrderPipeline();
          case 7:
            t.sent || (e.submitIng = !1), t.next = 15;
            break;
          case 11:
            t.prev = 11, t.t0 = t.catch(4), e.submitIng = !1, e.showToast("网络错误，请重试", !0);
          case 15:
          case "end":
            return t.stop()
        }
      }), r, e, [
        [4, 11]
      ])
    })))()
  },
  executeOrderPipeline: function() {
    var e = this;
    return r(t().mark((function r() {
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e.validatePageLoading()) {
              t.next = 2;
              break
            }
            return t.abrupt("return", !1);
          case 2:
            if (e.validateSelectDate()) {
              t.next = 4;
              break
            }
            return t.abrupt("return", !1);
          case 4:
            if (e.validatePickScene()) {
              t.next = 6;
              break
            }
            return t.abrupt("return", !1);
          case 6:
            if (e.validateInputNum()) {
              t.next = 8;
              break
            }
            return t.abrupt("return", !1);
          case 8:
            return t.next = 10, e.validateTouristsData();
          case 10:
            if (t.sent) {
              t.next = 12;
              break
            }
            return t.abrupt("return", !1);
          case 12:
            if (e.validateTouristsLimit()) {
              t.next = 14;
              break
            }
            return t.abrupt("return", !1);
          case 14:
            if (e.validateAttachedInfo()) {
              t.next = 16;
              break
            }
            return t.abrupt("return", !1);
          case 16:
            if (e.validateAdditionalInfo()) {
              t.next = 18;
              break
            }
            return t.abrupt("return", !1);
          case 18:
            if (e.validateBookLimit()) {
              t.next = 20;
              break
            }
            return t.abrupt("return", !1);
          case 20:
            if (e.setData({
                scrollId: ""
              }), e.validateMainTimeLimit()) {
              t.next = 23;
              break
            }
            return t.abrupt("return", !1);
          case 23:
            return t.next = 25, e.checkOtherTimeLimit();
          case 25:
            if (t.sent) {
              t.next = 28;
              break
            }
            return t.abrupt("return", !1);
          case 28:
            return t.next = 30, e.checkStockLimit();
          case 30:
            if (t.sent) {
              t.next = 33;
              break
            }
            return t.abrupt("return", !1);
          case 33:
            return t.next = 35, e.checkShowNotice();
          case 35:
            if (t.sent) {
              t.next = 38;
              break
            }
            return t.abrupt("return", !1);
          case 38:
            return t.next = 40, e.standByTicketNotice();
          case 40:
            if (t.sent) {
              t.next = 43;
              break
            }
            return t.abrupt("return", !1);
          case 43:
            return t.next = 45, e.checkUncertainTravelDayPop();
          case 45:
            if (t.sent) {
              t.next = 48;
              break
            }
            return t.abrupt("return", !1);
          case 48:
            return t.next = 50, e.checkShowWinFreeOrderPop();
          case 50:
            if (t.sent) {
              t.next = 53;
              break
            }
            return t.abrupt("return", !1);
          case 53:
            return t.next = 55, e.submitOrder();
          case 55:
            return t.abrupt("return", t.sent);
          case 56:
          case "end":
            return t.stop()
        }
      }), r, e)
    })))()
  },
  validatePageLoading: function() {
    var t = this.data,
      e = t.pageDataLoading,
      r = t.policyTouristsList;
    return !(e || 0 == r.length || !this.promotionEnd || !this.daytripExplainEnd) || (this.showToast("页面加载中", !0), m.default.putData({
      event_name: "loading",
      target: "页面加载中",
      extend_info: {
        msg: {
          times: Date.now() - this.enterTimes,
          pageDataLoading: e,
          promotionEnd: this.promotionEnd,
          daytripExplainEnd: this.daytripExplainEnd
        }
      }
    }), !1)
  },
  validateSelectDate: function() {
    var t = this,
      e = this.data,
      r = e.selectDate;
    return !(!e.isSession && !r) || (this.setData({
      scrollId: "schedule_picker"
    }), this.setData({
      touristErrorAnimation: ""
    }, (function() {
      t.setData({
        touristErrorAnimation: "schedule_picker"
      })
    })), this.showToast("请选择使用日期", !0), this.tipTrack(!1, "日历"), !1)
  },
  validatePickScene: function() {
    var t = this,
      e = this.data,
      r = e.sessionInfo;
    return !e.isSession || 0 != r.length || (this.setData({
      scrollId: "schedule_picker"
    }), this.setData({
      touristErrorAnimation: ""
    }, (function() {
      t.setData({
        touristErrorAnimation: "schedule_picker"
      })
    })), this.showToast("请选择场次", !0), this.tipTrack(!1, "场次"), !1)
  },
  validateInputNum: function() {
    var t = this.data.basicInfo;
    return t.inputNum > 0 ? !(t.inputNum < t.minTicket) || (this.showToast("至少需要选择" + t.minTicket + "份,当前库存仅剩" + t.leftStock + "份", !0), this.tipTrack(!1, "数量"), !1) : (this.showToast("请选择购买数量", !0), this.tipTrack(!1, "数量"), !1)
  },
  validateTouristsData: function() {
    var e = this;
    return r(t().mark((function n() {
      var o, s, c, u, l, h, m, k, b, v, w, T, x, g, y, I;
      return t().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (o = e.data, s = o.touristsData, c = o.noTouristsInfo, u = o.basicInfo, l = o.selectDate, h = o.isTermTicket, !s.showInputModule) {
              n.next = 12;
              break
            }
            return n.next = 4, (0, a.validateTouristForm)({
              formVal: c.formVal,
              basicInfo: u,
              policyInfo: u,
              selectDate: l,
              unionId: e.unionId,
              openId: e.openId,
              isTermTicket: h
            });
          case 4:
            if (m = n.sent, !(k = m.hasError)) {
              n.next = 10;
              break
            }
            return "学信未认证" === k ? (b = c.formVal, v = b.chineseName, w = void 0 === v ? "" : v, T = b.certType, x = void 0 === T ? 0 : T, g = b.certNumber, y = x && g ? (0, p.trimAll)(g[d.CertificateTypeId[x].id]) : "", I = e.mpGet(e.data, "basicInfo.allCrowdConfigList[0].groupConfigList[0].studentValidateType") || 2520223, e.setData({
              tipsPop: {
                show: !0,
                title: {
                  text: "学生身份认证",
                  color: "#333"
                },
                content: [{
                  text: "此产品需要通过学信网认证",
                  color: "#666"
                }, {
                  text: "全日制在校学生身份（" + (2520225 === I ? "不" : "") + "包含硕士、博士研究生）",
                  color: "#00B075",
                  weight: 600
                }, {
                  text: "，认证通过方可购买",
                  color: "#666"
                }],
                bgUrl: "https://file.40017.cn/img140017cnproduct/mpwl/order/tips_popup_stu.png",
                confirmButtom: "去认证",
                cancelButtom: "取消",
                submitFn: function() {
                  var n = r(t().mark((function r() {
                    var n;
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          n = f.mobile + "scenery_1/studentCertification?a=" + w + "&b=" + y + "&c=&unionid=" + e.unionId + "&sid=" + e.sceneryId + "&policyid=" + e.policyId + "&t=" + I, i.default.go({
                            url: "/page/top/pages/webview/webview?id=" + encodeURIComponent(n)
                          });
                        case 2:
                        case "end":
                          return t.stop()
                      }
                    }), r, e)
                  })));
                  return function() {
                    return n.apply(this, arguments)
                  }
                }(),
                cancelFn: function() {}
              }
            })) : (e.setData({
              touristErrorAnimation: ""
            }, (function() {
              e.setData({
                touristErrorAnimation: "order_tourists"
              })
            })), e.setData({
              scrollIntoViewOffset: e.touristErrorScrollIntoViewOffset
            }, (function() {
              e.setData({
                scrollId: "order_tourists"
              })
            })), e.showToast(k, !0)), e.tipTrack(!1, "游客信息"), n.abrupt("return", !1);
          case 10:
            n.next = 18;
            break;
          case 12:
            if (!(s.remainingPeopleCount > 0)) {
              n.next = 18;
              break
            }
            return e.setData({
              touristErrorAnimation: ""
            }, (function() {
              e.setData({
                touristErrorAnimation: "order_tourists"
              })
            })), e.setData({
              scrollIntoViewOffset: e.touristErrorScrollIntoViewOffset
            }, (function() {
              e.setData({
                scrollId: "order_tourists"
              })
            })), e.showToast("还需选择" + s.remainingPeopleCount + "位游客", !0), e.tipTrack(!1, "游客信息"), n.abrupt("return", !1);
          case 18:
            return n.abrupt("return", !0);
          case 19:
          case "end":
            return n.stop()
        }
      }), n, e)
    })))()
  },
  validateTouristsLimit: function() {
    var t = this.checkTouristsLimit();
    return !t || (this.showToast(t, !0), this.tipTrack(!0, "", "游客信息不符"), !1)
  },
  validateAttachedInfo: function() {
    var t = this,
      e = this.validateAttachedMsg();
    return !e || (this.setData({
      scrollIntoViewOffset: this.touristErrorScrollIntoViewOffset
    }, (function() {
      t.setData({
        scrollId: "order_attached"
      })
    })), this.showToast(e, !0), this.tipTrack(!1, "联系人信息"), !1)
  },
  validateAdditionalInfo: function() {
    var t = this,
      e = this.data,
      r = e.basicInfo,
      n = e.msgFillIsEmpty;
    if (1 === r.needAdditionalInfo) {
      if (n) return this.setData({
        scrollIntoViewOffset: this.touristErrorScrollIntoViewOffset
      }, (function() {
        t.setData({
          scrollId: "order_attached"
        })
      })), this.showToast("请填写附加信息", !0), this.tipTrack(!1, "附加信息"), !1;
      wx.getStorageSync("additionalInfo") && wx.setStorageSync("additionalInfo", "")
    }
    return !0
  },
  validateBookLimit: function() {
    var t = this.data.bookLimit;
    return !t || (this.showToast(t, !0), this.tipTrack(!0, "", "预订次数限制"), !1)
  },
  validateMainTimeLimit: function() {
    var t = this.checkMainTimeLimit();
    return !t || (this.showToast(t, !0), this.tipTrack(!0, "", "已过购买时间"), !1)
  },
  checkOtherTimeLimit: function() {
    var e = this;
    return r(t().mark((function n() {
      var a, i, o, s;
      return t().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (!(a = e.checkPackageTimeLimit())) {
              n.next = 6;
              break
            }
            return i = a.title, o = a.subTitle, s = a.isMore, e.tipTrack(!0, "", "已过购买时间"), l.EventTrack.track(100508), n.abrupt("return", new Promise((function(n) {
              e.setData({
                tipsPop: {
                  show: !0,
                  title: {
                    text: "已过购买时间",
                    color: "#333"
                  },
                  content: [{
                    text: i + ",您可以继续购买",
                    color: "#666"
                  }, {
                    text: "" + o,
                    color: "#00B075",
                    weight: 600
                  }, {
                    text: (s ? "等" : "") + "产品",
                    color: "#666"
                  }],
                  confirmButtom: "继续下单",
                  cancelButtom: "取消",
                  submitFn: function() {
                    var a = r(t().mark((function r() {
                      return t().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            l.EventTrack.track(100509, "点击继续支付"), n(!0);
                          case 2:
                          case "end":
                            return t.stop()
                        }
                      }), r, e)
                    })));
                    return function() {
                      return a.apply(this, arguments)
                    }
                  }(),
                  cancelFn: function() {
                    l.EventTrack.track(100509, "点击取消"), n(!1)
                  }
                }
              })
            })));
          case 6:
            return n.abrupt("return", !0);
          case 7:
          case "end":
            return n.stop()
        }
      }), n, e)
    })))()
  },
  checkStockLimit: function() {
    var e = this;
    return r(t().mark((function n() {
      var a, i, o, s, c, u;
      return t().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            return n.next = 2, e.checkAllStockLimit();
          case 2:
            if (!(a = n.sent)) {
              n.next = 16;
              break
            }
            if (!a.isMainPolicyStock) {
              n.next = 11;
              break
            }
            return i = e.mainStockLimit(a), e.showToast(i, !0), e.tipTrack(!0, "", "库存不足"), n.abrupt("return", !1);
          case 11:
            return e.packageStockLimit(a), o = a.otherPolicyPopInfo, s = o.title, c = o.subTitle, u = o.isMore, e.tipTrack(!0, "", "库存不足"), l.EventTrack.track(100505, s), n.abrupt("return", new Promise((function(n) {
              e.setData({
                tipsPop: {
                  show: !0,
                  title: {
                    text: "库存不足",
                    color: "#333"
                  },
                  content: [{
                    text: s + ",您可以继续购买",
                    color: "#666"
                  }, {
                    text: "" + c,
                    color: "#00B075",
                    weight: 600
                  }, {
                    text: (u ? "等" : "") + "产品",
                    color: "#666"
                  }],
                  confirmButtom: "继续下单",
                  cancelButtom: "取消",
                  submitFn: function() {
                    var a = r(t().mark((function r() {
                      return t().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            l.EventTrack.track(100506, {
                              name: s,
                              btn: "点击继续支付"
                            }), n(!0);
                          case 2:
                          case "end":
                            return t.stop()
                        }
                      }), r, e)
                    })));
                    return function() {
                      return a.apply(this, arguments)
                    }
                  }(),
                  cancelFn: function() {
                    l.EventTrack.track(100506, {
                      name: s,
                      btn: "点击取消"
                    }), n(!1)
                  }
                }
              })
            })));
          case 16:
            return n.abrupt("return", !0);
          case 17:
          case "end":
            return n.stop()
        }
      }), n, e)
    })))()
  },
  checkShowNotice: function() {
    var e = this;
    return r(t().mark((function r() {
      var n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!((n = e.data.commonNoticeData) && n.noticeItems && n.noticeItems.length)) {
              t.next = 4;
              break
            }
            return l.EventTrack.track(100411), t.abrupt("return", new Promise((function(t) {
              e.upDateNoticePopState(!0, t)
            })));
          case 4:
            return t.abrupt("return", !0);
          case 5:
          case "end":
            return t.stop()
        }
      }), r, e)
    })))()
  },
  upDateNoticePopState: function(e, a) {
    var i = this,
      o = this.data.commonNoticeData;
    this.setData({
      showCommonNoticePop: e,
      commonNoticeData: n({}, o, {
        submitFn: function() {
          var e = r(t().mark((function e() {
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  l.EventTrack.track(100412, "确认并提交"), a(!0);
                case 2:
                case "end":
                  return t.stop()
              }
            }), e, i)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(),
        closeFn: function() {
          l.EventTrack.track(100412, "关闭"), a(!1)
        }
      })
    })
  },
  handleNoticeAction: function(t) {
    this.setData({
      showCommonNoticePop: !1
    });
    var e = this.data.commonNoticeData;
    "submit" === t ? e.submitFn() : "close" === t && e.closeFn()
  },
  closeCommonNoticePop: function() {
    this.handleNoticeAction("close")
  },
  comfirmNoticeBtn: function() {
    this.handleNoticeAction("submit")
  },
  standByTicketNotice: function() {
    var e = this;
    return r(t().mark((function n() {
      var a, i, o, s;
      return t().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (a = e.data.basicInfo, i = a.standByTicket, o = a.standByTicketWithInfo, s = a.refundType, 1 !== i || 1 !== o.selected) {
              n.next = 3;
              break
            }
            return n.abrupt("return", new Promise((function(n) {
              e.setData({
                tipsPop: {
                  show: !0,
                  title: {
                    text: "候补抢须知",
                    color: "#333"
                  },
                  content: [{
                    text: "·抢票截止时间：" + o.endTime,
                    color: "#666"
                  }, {
                    text: "·会优先为您候补所选场次，若未候补成功会为您再次候补抢临近场次",
                    color: "#666"
                  }, {
                    text: "·若抢票失败，全额退款；抢票成功后，产品" + (0 === s ? "不可退" : 1 === s ? "随时退" : "有条件退"),
                    color: "#666"
                  }],
                  contentStyle: "display: flex;flex-direction: column;text-align: left;",
                  bgUrl: "https://file.40017.cn/img140017cnproduct/mpwl/order/tips_popup_standby.png",
                  confirmButtom: "继续下单",
                  cancelButtom: "返回修改",
                  confirmColor: "linear-gradient(89deg, #FF8935 -1%, #FA5D10 96%)",
                  submitFn: function() {
                    var a = r(t().mark((function r() {
                      return t().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            n(!0);
                          case 1:
                          case "end":
                            return t.stop()
                        }
                      }), r, e)
                    })));
                    return function() {
                      return a.apply(this, arguments)
                    }
                  }(),
                  cancelFn: function() {
                    n(!1)
                  }
                }
              })
            })));
          case 3:
            return n.abrupt("return", !0);
          case 4:
          case "end":
            return n.stop()
        }
      }), n, e)
    })))()
  },
  checkUncertainTravelDayPop: function() {
    var e = this;
    return r(t().mark((function n() {
      return t().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            if (1002 !== e.data.basicInfo.uncertainTravelDay) {
              n.next = 2;
              break
            }
            return n.abrupt("return", new Promise((function(n) {
              var a;
              e.setData({
                tipsPop: {
                  show: !0,
                  title: {
                    text: "预约抢",
                    color: "#00B075"
                  },
                  richText: {
                    text: e.data.precastDescInfo.uncertainBookHtmlTxt,
                    color: "#666"
                  },
                  bgUrl: "https://file.40017.cn/img140017cnproduct/mpwl/order/tips_popup_standby.png",
                  btnType: "text",
                  submitFn: (a = r(t().mark((function r() {
                    return t().wrap((function(t) {
                      for (;;) switch (t.prev = t.next) {
                        case 0:
                          n(!0);
                        case 1:
                        case "end":
                          return t.stop()
                      }
                    }), r, e)
                  }))), function() {
                    return a.apply(this, arguments)
                  }),
                  cancelFn: function() {
                    var a = r(t().mark((function r() {
                      return t().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            n(!0);
                          case 1:
                          case "end":
                            return t.stop()
                        }
                      }), r, e)
                    })));
                    return function() {
                      return a.apply(this, arguments)
                    }
                  }(),
                  afterleaveFn: function() {
                    var a = r(t().mark((function r() {
                      return t().wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                          case 0:
                            n(!0);
                          case 1:
                          case "end":
                            return t.stop()
                        }
                      }), r, e)
                    })));
                    return function() {
                      return a.apply(this, arguments)
                    }
                  }()
                }
              })
            })));
          case 2:
            return n.abrupt("return", !0);
          case 3:
          case "end":
            return n.stop()
        }
      }), n, e)
    })))()
  },
  checkShowWinFreeOrderPop: function() {
    var e = this;
    return r(t().mark((function r() {
      var n, a, i, o, s, c, u, f, d, h, m, k;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (n = v.wlGlobalData.trackLocation || {}, a = n.latitude, i = void 0 === a ? "" : a, o = n.longitude, s = void 0 === o ? "" : o, c = e.data, u = c.winFreeOrderInfo, f = c.chooseWinFreeOrder, d = c.basicInfo, h = c.selectDate, m = d.serverTime.substring(0, 10) == h, k = (0, p.calculateRawDistance)(i, s, d.glat, d.glon), !(u && !e.hasShowWinFreeOrder && !f && !m && i && s && k > 5)) {
              t.next = 7;
              break
            }
            return l.EventTrack.track(100918), t.abrupt("return", new Promise((function(t) {
              e.winFreeOrderPopResolve = t, e.setData({
                showWinFreeOrderPop: !0
              })
            })));
          case 7:
            return t.abrupt("return", !0);
          case 8:
          case "end":
            return t.stop()
        }
      }), r, e)
    })))()
  },
  submitOrder: function() {
    var e = this;
    return r(t().mark((function r() {
      var a, i, s, c, u;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return a = e.getSubmitData(), i = a.submitData, s = a.needaddnewcontactList, c = (0, k.md5)(JSON.stringify(i) + Date.now() + Math.random()), l.EventTrack.track(100518, e.submitTrack()), t.next = 5, e.fetchCreateOrder(n({}, i, {
              submitToken: c
            }));
          case 5:
            u = t.sent;
            try {
              s.length && s.forEach((function(t) {
                (t.id ? o.default.updateTouristPost : o.default.addTouristPost)({
                  params: n({}, t, {
                    unionId: e.unionId,
                    openId: e.openId
                  })
                })
              }))
            } catch (t) {}
            return t.abrupt("return", u);
          case 8:
          case "end":
            return t.stop()
        }
      }), r, e)
    })))()
  },
  fetchCreateOrder: function(e) {
    var n = this;
    return r(t().mark((function r() {
      var a, i, s, c, u, l, p, f, d, h, m, k, b;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return a = n.data, i = a.basicInfo, s = a.isHasCart, c = a.isAddCart, u = a.explainSelectProductIndex, l = a.explainSelectPackageIndex, p = a.daytripExplainList, wx.showLoading({
              title: "提交中...",
              mask: !0
            }), t.prev = 2, t.next = 5, o.default.createOrder({
              params: e
            });
          case 5:
            if (!((f = t.sent) && f.errMsg && f.errMsg.includes("timeout"))) {
              t.next = 17;
              break
            }
            return t.next = 9, n.queryOrderBySubmitToken(e);
          case 9:
            if (d = t.sent, wx.hideLoading(), !d) {
              t.next = 15;
              break
            }
            return t.next = 14, n.handleOrderSuccess(d, i, s, c, u, l, p);
          case 14:
            return t.abrupt("return", t.sent);
          case 15:
            return n.showToast("网络错误，请重试", !0), t.abrupt("return", !1);
          case 17:
            if (wx.hideLoading(), m = (h = f || {}).stateCode, k = h.resultMsg, b = h.body, 200 !== m || !b) {
              t.next = 23;
              break
            }
            return t.next = 22, n.handleOrderSuccess(b, i, s, c, u, l, p);
          case 22:
            return t.abrupt("return", t.sent);
          case 23:
            return n.handleOrderError(m, k), t.abrupt("return", !1);
          case 27:
            return t.prev = 27, t.t0 = t.catch(2), wx.hideLoading(), n.showToast("网络错误，请重试", !0), t.abrupt("return", !1);
          case 32:
          case "end":
            return t.stop()
        }
      }), r, n, [
        [2, 27]
      ])
    })))()
  },
  queryOrderBySubmitToken: function(e) {
    var n = this;
    return r(t().mark((function r() {
      var a, i, s, c, u, l, p, f;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return a = e.submitToken, i = e.daytripPackage, s = e.isPayLater, c = e.wxOrderVersion, t.prev = 1, t.next = 4, o.default.miniQueryBySubmitToken({
              params: {
                submitToken: a,
                isMerge: i && i.skuList && i.skuList.length > 0,
                isPayLater: s,
                wxOrderVersion: c,
                openId: n.openId,
                unionId: n.unionId
              }
            });
          case 4:
            return u = t.sent, p = (l = u || {}).stateCode, f = l.body, t.abrupt("return", 200 === p && f ? f : null);
          case 9:
            return t.prev = 9, t.t0 = t.catch(1), t.abrupt("return", null);
          case 12:
          case "end":
            return t.stop()
        }
      }), r, n, [
        [1, 9]
      ])
    })))()
  },
  handleOrderSuccess: function(e, n, a, i, o, s, c) {
    var u = this;
    return r(t().mark((function r() {
      var p, f;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (u.daytripExplainOrderSuccess = e.wanleSuccess, c && c.length && c[o] && ((p = c[o]) && p.packageList && p.packageList.length && p.packageList[s] && (f = p.packageList[s], l.EventTrack.track(100659, {
                sceneryName: n.resourceName,
                isHasCart: a,
                isAddCart: i,
                type: p.packageIconType,
                id: p.productCode,
                price: f.packageTotalPrice,
                isSuccess: e && e.wanleFailCode && e.wanleFailCode > 0 ? "否" : "是",
                failReason: e && e.wanleFailCode && e.wanleFailCode > 0 && e.wanleFailMsg || ""
              }))), setTimeout((function() {
                "function" == typeof getApp().wlGlobalData.refreshPrice && getApp().wlGlobalData.refreshPrice(), "function" == typeof getApp().wlGlobalData.refreshListRightCross && getApp().wlGlobalData.refreshListRightCross(), "function" == typeof getApp().wlGlobalData.getDetailPageRedpackageInfo && getApp().wlGlobalData.getDetailPageRedpackageInfo()
              })), !(e.wanleFailCode && e.wanleFailCode > 0)) {
              t.next = 16;
              break
            }
            return u.showToast("未能匹配到讲解产品，仍为您继续下单门票", !0), t.next = 7, new Promise((function(t) {
              return setTimeout(t, 1500)
            }));
          case 7:
            if (0 != e.payAmount || !e.serialIdList) {
              t.next = 12;
              break
            }
            return t.next = 10, u.redirectToResult("success", e, "0");
          case 10:
            t.next = 14;
            break;
          case 12:
            return t.next = 14, u.showPayPage(e);
          case 14:
            t.next = 23;
            break;
          case 16:
            if (0 != e.payAmount || !e.serialIdList) {
              t.next = 21;
              break
            }
            return t.next = 19, u.redirectToResult("success", e, "0");
          case 19:
            t.next = 23;
            break;
          case 21:
            return t.next = 23, u.showPayPage(e);
          case 23:
            return u.submitIng = !1, t.abrupt("return", !0);
          case 25:
          case "end":
            return t.stop()
        }
      }), r, u)
    })))()
  },
  handleOrderError: function(t, e) {
    var r = this;
    3052 === t ? (l.EventTrack.track(100510), this.showCustomModal({
      showCancel: !1,
      content: "抱歉，您的账号暂时无法下单，\n请明天再尝试",
      confirmText: "确定",
      confirmColor: "#333",
      success: function(t) {
        t.confirm && (l.EventTrack.track(100511), i.default.back({
          fail: function() {
            r.goDetail()
          }
        }))
      }
    })) : this.showToast(e || "下单失败了", !0)
  },
  isRedirectToOrderList: function(t) {
    var e = t.needPaySerialIdList || t.serialIdList || [],
      r = 1 == e.length && this.daytripExplainOrderSuccess;
    return e && (e.length > 1 || r)
  },
  redirectToResult: function(t, e, r) {
    var n = this;
    return new Promise((function(a) {
      var i = e.needPaySerialIdList || e.serialIdList || [],
        o = n.isRedirectToOrderList(e),
        s = "../orderDetail/orderDetail?sid=" + n.sceneryId + "&serialId=" + i[0] + "&from=&result=&orgpagename=",
        c = e && e.returnUrl ? e.returnUrl : s,
        u = e && e.successUrl ? e.successUrl : s,
        l = "success" == t ? n.orderPageConfig && n.orderPageConfig.toOrderDetailTimeout || 5e3 : 0,
        p = o ? "/page/home/ordernew/order?tab=2" : "success" !== t || n.data.fromAgent ? c : u,
        f = o ? "reLaunch" : "redirectTo";
      n.navigateOrSendAction(p, f, r || l, a)
    }))
  },
  navigateOrSendAction: function(t, e, r, n) {
    if (this.data.fromAgent) {
      var a = "查看" + this.data.sceneryName + "的订单";
      wx.modelContext.getContext(this).sendFollowUpMessage({
        content: [{
          type: "text",
          text: a
        }, {
          type: "api/call",
          data: {
            name: "generateTextLink",
            arguments: {
              url: t,
              description: a
            }
          }
        }]
      }), n()
    } else {
      var o = function() {
        i.default[e]({
          url: t,
          complete: n
        })
      };
      r > 0 ? setTimeout(o, r) : o()
    }
  },
  showPayPage: function(e) {
    var n, a = this;
    return new Promise((n = r(t().mark((function n(i) {
      var o, c;
      return t().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            o = null;
            try {
              o = JSON.parse(e.payUrl)
            } catch (t) {}
            if (o) {
              n.next = 9;
              break
            }
            return c = a.isRedirectToOrderList(e) ? "订单列表页" : "订单页", a.showToast("订单支付失败，正在为您跳转" + c, !0), n.next = 7, a.redirectToResult("fail", e, 300);
          case 7:
            return i(), n.abrupt("return");
          case 9:
            (0, s.payment)({
              timeStamp: o.timeStamp,
              nonceStr: o.nonceStr,
              package: o.package,
              signType: "MD5",
              paySign: o.paySign,
              success: function() {
                var n = r(t().mark((function r(n) {
                  return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return t.next = 2, a.redirectToResult("success", e);
                      case 2:
                        i();
                      case 3:
                      case "end":
                        return t.stop()
                    }
                  }), r, a)
                })));
                return function(t) {
                  return n.apply(this, arguments)
                }
              }(),
              fail: function() {
                var n = r(t().mark((function r(n) {
                  return t().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return t.next = 2, a.redirectToResult("fail", e);
                      case 2:
                        i();
                      case 3:
                      case "end":
                        return t.stop()
                    }
                  }), r, a)
                })));
                return function(t) {
                  return n.apply(this, arguments)
                }
              }()
            });
          case 10:
          case "end":
            return n.stop()
        }
      }), n, a)
    }))), function(t) {
      return n.apply(this, arguments)
    }))
  },
  subscribeToUnPay: function(t) {
    var e = this,
      r = [],
      n = "Ar1CRbCP9UtHQJaiSSdeoP3C1ooJb3P-a6Pjmzdpwyo";
    1 != b && !this.hasSendSubscripe && this.data.orderSubscribeSwitch && (this.data.isTermTicket || (r = 3 == b ? [n] : [n, "-2SwydJaLZD1YL1iW6Whyf5RrhkPUtvKS7ESf4xp0m8"], this.hasSendSubscripe = !0)), r.length ? (r.forEach((function(t) {})), c.default.Subscription(r, "tcwl0001", "一次性", "按钮").then((function(n) {
      for (var a = 0; a < r.length; a++) {
        var i = r[a];
        "accept" == n[i] ? "订阅" : "reject" == n[i] ? "拒绝" : "ban" == n[i] && "禁封"
      }
      e.redirectToResult("fail", t)
    })).catch((function(r) {
      e.redirectToResult("fail", t)
    }))) : this.redirectToResult("fail", t)
  },
  subscribeToPay: function(t) {
    var e = this,
      r = [];
    1 != b && !this.hasSendSubscripe && this.data.orderSubscribeSwitch && (this.data.isTermTicket || (r = ["T9Q9436YyCxAsh5yd6RO7M_NNWaCEYZb2Z6TEGpDdsA", "B0u_R5DnIVpiNIO7OzgAYT4xX621Qj_3dlm8t8Q8x08", "Oh3kjk_zramRtcPiiJuJQKzTOzh5gNSNuFOZq0kanRo"], 3 == b && (r = [r[0]]), this.hasSendSubscripe = !0)), r.length ? (r.forEach((function(t) {})), c.default.Subscription(r, "tcwl0001", "一次性", "按钮").then((function(n) {
      for (var a = 0; a < r.length; a++) {
        var i = r[a];
        "accept" == n[i] ? "订阅" : "reject" == n[i] ? "拒绝" : "ban" == n[i] && "禁封"
      }
      e.redirectToResult("success", t)
    })).catch((function(r) {
      e.redirectToResult("success", t)
    }))) : this.redirectToResult("success", t)
  },
  onPriceBreakdownPop: function() {
    if (this.data.showPriceBreakdown) this.setData({
      showPriceBreakdown: !1
    });
    else {
      this.setCategorylist(), this.setDiscountList(), this.setData({
        showPriceBreakdown: !0
      });
      var t = this.data,
        e = t.categorylist,
        r = t.discountList;
      l.EventTrack.track(100497, {
        name: e.map((function(t) {
          return t.title
        })).join("&"),
        product: e.flatMap((function(t) {
          return t.subtotal
        })).map((function(t) {
          return t.left + ":" + (t.priceType || (t.isFree ? "免费" : t.amount)) + "x" + t.count
        })).join("&"),
        discount: r.map((function(t) {
          return "" + t.left + t.right
        })).join("&")
      })
    }
  },
  submitTrack: function() {
    var t = this.data,
      e = t.basicInfo,
      r = t.isFree,
      n = t.totalPrice,
      a = t.savePrice,
      i = t.packageInfos,
      o = t.cashBackType,
      s = t.payType,
      c = t.precastDescInfo,
      u = t.precastChecked,
      l = this.frontPromotionData,
      p = e.inputNum;
    i.length && i.forEach((function(t) {
      t.inputNum > 0 && (p += t.inputNum)
    }));
    var f = [],
      d = [],
      h = l && l.showInfos && l.showInfos.mergerPromotionInfos;
    h && h.length && (d = h.filter((function(t) {
      return 1 === t.selectChoice
    })).map((function(t) {
      return t.title
    })) || []);
    var m = l && l.showInfos && l.showInfos.profitInfos;
    if (m && m.length) {
      var k = m.filter((function(t) {
        return 3 === t.selectChoice
      })).map((function(t) {
        return t.name
      })) || [];
      d = d.concat(k)
    }
    d.length && f.push("优惠券");
    var b = l && l.userAssetInfoVo && l.userAssetInfoVo.mileageUsageVo;
    b && 1 === b.selectChoice && f.push("里程");
    var v = l && l.userAssetInfoVo && l.userAssetInfoVo.blackWhale;
    return v && 1 === v.selectChoice && f.push("折上折"), {
      inputNum: e.inputNum,
      inputAllNum: p,
      cashBackType: o,
      isFree: r,
      totalPrice: n,
      savePrice: a,
      couponListStr: f.join("&") || "",
      couponTypeStr: d.join("&") || "",
      prefixAmountStr: l && l.useReduceAmount && 1 === l.maxReduceSelect ? "最大优惠" : l && l.useReduceAmount ? "优惠" : "否",
      ticketType: this.handleTicketType(),
      needAllInfo: e.needAllInfo,
      isSelectEarlyPay: e.isEarlyBook && n && n > 0 && 1 == s,
      standbyType: e.uncertainTravelDay > 0 ? "未出价预约抢" : 1 == e.precastTravelDay ? c.bookingBtnTxt : 1 === e.standByTicket ? c.standByBtnTxt : "无",
      changeShowInfo: (1 === e.precastTravelDay || e.uncertainTravelDay > 0) && u || 1 === e.standByTicket && 1 === e.standByTicketWithInfo.selected ? 1 : 0,
      planResource: e.planResource,
      plan: e.plan
    }
  },
  tipTrack: function(t, e) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
    l.EventTrack.track(100504, {
      isAll: t,
      tip: e,
      limit: r,
      ticketType: this.handleTicketType()
    })
  },
  handleToPromotions: function() {
    this.setData({
      scrollId: "promotion-info"
    }), this.closeDownPromotions(), l.EventTrack.track(100899, this.data.downPromotionsData)
  },
  closeDownPromotions: function() {
    this.data.showDownPromotions && this.setData({
      showDownPromotions: !1
    })
  },
  showCashBackPopFn: function() {
    this.data.cashBackData.rules && this.setData({
      showCashBackPop: !0
    })
  },
  setCategorylist: function() {
    var t = this.data,
      e = t.selectPriceInfo,
      r = t.basicInfo,
      n = t.packageInfos,
      a = t.selectDaytripExplainPrice,
      i = t.selectDaytripExplainTitle,
      o = t.chooseWinFreeOrder,
      s = t.winFreeOrderInfo,
      c = e.extendInfo,
      u = e.amount,
      l = e.amountAdvance,
      p = e.isFree,
      f = getApp().wlGlobalData,
      d = f.frontPromotionData && f.frontPromotionData.useReduceAmount ? f.frontPromotionData.useReduceAmount : 0,
      h = 1 === c.isProfit ? u : l,
      m = [{
        left: r.productName || "",
        priceType: 1 === c.isProfit && d > 0 ? "门市价" : "",
        isFree: 1 === p,
        amount: h || 0,
        count: r.inputNum || 0
      }].concat(function(t) {
        if (Array.isArray(t)) {
          for (var e = 0, r = Array(t.length); e < t.length; e++) r[e] = t[e];
          return r
        }
        return Array.from(t)
      }(n.filter((function(t) {
        return t.inputNum
      })).map((function(t) {
        return {
          left: t.productName,
          priceType: 1 === t.priceInfo.extendInfo.isProfit && d > 0 ? "门市价" : "",
          isFree: 1 === t.priceInfo.isFree,
          amount: 1 === t.priceInfo.extendInfo.isProfit && d > 0 ? t.priceInfo.amount : t.priceInfo.amountAdvance,
          count: t.inputNum || 0
        }
      })) || [])),
      k = m.reduce((function(t, e) {
        return t + e.count * e.amount
      }), 0),
      b = m.every((function(t) {
        return t.isFree
      }));
    b || (k = parseFloat((0 > k ? 0 : k).toFixed(2)));
    var v = [{
      title: r.resourceName,
      total: b ? "免费" : "¥" + k,
      subtotal: m
    }];
    o && v.push({
      title: "附加产品",
      total: "¥" + s.amount,
      subtotal: [{
        left: "免单券",
        amount: s.amount,
        isFree: !1,
        count: 1
      }]
    }), a > 0 && v.push({
      title: "一起订",
      total: "¥" + a,
      subtotal: [{
        left: i,
        amount: a,
        isFree: !1,
        count: 1
      }]
    }), this.setData({
      categorylist: v
    })
  },
  setDiscountList: function() {
    var t = this.data.promotionUseDescList ? this.data.promotionUseDescList.map((function(t) {
      return {
        left: t.promotionName,
        right: "-¥" + (0 === t.reduceAmount ? "?" : t.reduceAmount),
        tagContent: t.extendContent,
        subDiscount: t.subDescList.map((function(t) {
          return {
            left: t.ticketName,
            right: "-¥" + (0 === t.reducePrice ? "?" : t.reducePrice)
          }
        }))
      }
    })) : [];
    this.setData({
      discountList: t
    })
  },
  onPriceBreakdownClose: function() {
    this.setData({
      showPriceBreakdown: !1
    })
  }
});