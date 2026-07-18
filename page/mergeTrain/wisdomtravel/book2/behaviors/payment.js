require("../../../../../@babel/runtime/helpers/Arrayincludes");
var a = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(a) {
  return function() {
    var e = a.apply(this, arguments);
    return new Promise((function(a, t) {
      return function i(r, n) {
        try {
          var o = e[r](n),
            s = o.value
        } catch (a) {
          return void t(a)
        }
        return o.done ? void a(s) : Promise.resolve(s).then((function(a) {
          i("next", a)
        }), (function(a) {
          i("throw", a)
        }))
      }("next")
    }))
  }
}

function t() {
  var a = function() {
      var a = new Date;
      return a.getFullYear() + "-" + String(a.getMonth() + 1).padStart(2, "0") + "-" + String(a.getDate()).padStart(2, "0")
    }(),
    e = y.getStorage(P) || {};
  return e.day !== a ? {
    day: a,
    shown: !1,
    dismissed: !1
  } : e
}
var i, r = Object.assign || function(a) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (a[i] = t[i])
    }
    return a
  },
  n = require("../../common/js/pay"),
  o = require("../../common/js/api/common"),
  s = (require("../../common/js/workTime"), require("../../common/js/util")),
  c = require("../../common/js/config"),
  h = require("../../common/js/http/tool"),
  u = require("../../common/js/api/index"),
  d = require("../../common/js/storage"),
  l = (i = d) && i.__esModule ? i : {
    default: i
  },
  p = require("../../common/js/bookOrder"),
  y = require("../../../../mergeTraincommon/script/tUtil"),
  f = getApp(),
  P = "payGuide_daily_v1";
module.exports = Behavior({
  methods: {
    getAllChannelPaySwitch: function() {
      var t = this;
      return e(a().mark((function e() {
        var i, r, n;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, (0, o.getUnionConfig)({
                keys: ["20231115_hxzhifuliucheng_huohuolianyun_switch", "20231115_hxzhifuliucheng_12306split_switch", "20231115_hxzhifuliucheng_dianzikepiao_switch", "20231115_hxzhifuliucheng_qiangpiaoAndqiangpiao_switch", "20231115_hxzhifuliucheng_youpiaoAndqiangpiao_switch", "20231115_hxzhifuliucheng_dianzipiaoAnddianzikepiao_switch", "20231115_hxzhifuliucheng_tripPassSplit_switch", "20231115_hxzhifuliucheng_tripPassCombine_switch", "20231115_hxzhifuliucheng_tripdianzikepiao_switch"]
              });
            case 2:
              i = a.sent, r = y.shortObj(i, "data.iTrainSwitch", {}), t.setData({
                paymentSwitch: r
              }), n = y.getStorage("tongcheng.unionid") || "", l.default.set("HX_TTChannelsPaymentSwitch_" + n, r);
            case 7:
            case "end":
              return a.stop()
          }
        }), e, t)
      })))()
    },
    getPayAB: function(a) {
      if (!a) return !1;
      if (!a.orderType) return !1;
      var e = {
          1: "20231115_hxzhifuliucheng_huohuolianyun_switch",
          5: "20231115_hxzhifuliucheng_12306split_switch",
          6: "20231115_hxzhifuliucheng_dianzikepiao_switch",
          7: "20231115_hxzhifuliucheng_qiangpiaoAndqiangpiao_switch",
          8: "20231115_hxzhifuliucheng_youpiaoAndqiangpiao_switch",
          9: "20231115_hxzhifuliucheng_dianzipiaoAnddianzikepiao_switch",
          12: "20231115_hxzhifuliucheng_tripPassSplit_switch",
          13: "20231115_hxzhifuliucheng_tripPassCombine_switch",
          14: "20231115_hxzhifuliucheng_tripdianzikepiao_switch"
        },
        t = y.getStorage("tongcheng.unionid") || "",
        i = l.default.get("HX_TTChannelsPaymentSwitch_" + t) || {},
        r = a.orderType;
      return !!e[r] && (!!r && !!i[e[r]])
    },
    getOrderTypeName: function(a) {
      a = a || {};
      var e = this.data.bookTdType,
        t = a.orderType;
      return t ? 14 == t ? "fast" == e ? "三程极速预订" : "三程普通预订" : {
        1: "火火联运",
        5: "12306分开下单",
        6: "两程电子客票",
        7: "抢票+抢票",
        8: "有票+抢票",
        9: "电子票+电子客票",
        12: "三程火车分开下单",
        13: "三程火车一键下单"
      } [t] : void 0
    },
    getPayPageType: function(a) {
      return {
        1: "payPage",
        5: "payPage",
        6: "payPage",
        7: "orderDetail",
        8: "orderDetail",
        9: "payPage",
        12: "orderDetail",
        13: "orderDetail",
        14: "orderDetail"
      } [(a = a || {}).orderType]
    },
    getEvtVal: function(a, e, t, i) {
      var n = this.data,
        o = n.planInfo,
        s = n.refId,
        c = n.planCode,
        h = this.getOrderTypeName(a);
      return r({}, i = i || {}, {
        trafficType: o.trafficType,
        refId: s,
        planCode: c,
        fromCity: o.fromCity,
        toCity: o.toCity,
        fromDate: o.fromDateTime.split(" ")[0],
        orderType: h,
        page: e || "Book2",
        state: t || ""
      })
    },
    getPayOrderDetail: function(t) {
      var i = this;
      return e(a().mark((function e() {
        var n, o;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return a.next = 2, (0, u.getOrderDetail)({
                orderSerialNo: t
              });
            case 2:
              n = a.sent, (0, s.checkIsSuccess)(n) && (o = r({}, n.data), i.setData({
                paymentOrderDetail: o
              }));
            case 4:
            case "end":
              return a.stop()
          }
        }), e, i)
      })))()
    },
    execWechatPay: function(t, i, r, c) {
      var h = this;
      return e(a().mark((function e() {
        var u, d, l, p, f, P, g, m, k, T, b;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return u = h.data.paymentOrderDetail, d = u.orderSerialNo, l = u.amount, p = l, wx.showLoading({
                mask: !0
              }), h.setData({
                paymenPproductType: t
              }), a.next = 6, (0, n.handleBeforePay)({
                serialId: d,
                amount: p,
                orderType: 40,
                payMethod: 1,
                isSale: i
              });
            case 6:
              if (f = a.sent, wx.hideLoading(), !f.isPay) {
                a.next = 15;
                break
              }
              return (0, s.toast)(f.message), a.next = 12, (0, o.handleTempData)({
                handleType: 3,
                soleKey: "hasPayFlag-" + d,
                handleData: JSON.stringify({
                  hasPay: !0
                })
              });
            case 12:
              h.skipPayOrderDetail(), a.next = 42;
              break;
            case 15:
              if (!f.isSuccess) {
                a.next = 41;
                break
              }
              return a.next = 18, (0, n.wechatPay)(f.payToken);
            case 18:
              P = a.sent;
              try {
                g = h.getEvtVal(h.data.paymentOrderDetail, r, P && "fail" !== P.status ? "调用成功" : "调用失败", c), y.pushEvent("hxwx-new-zffc-show", g)
              } catch (a) {}
              if (!P.isSuccess) {
                a.next = 26;
                break
              }
              return a.next = 23, (0, o.handleTempData)({
                handleType: 3,
                soleKey: "hasPayFlag-" + d,
                handleData: JSON.stringify({
                  hasPay: !0
                })
              });
            case 23:
              h.skipPayOrderDetail(), a.next = 39;
              break;
            case 26:
              if ("fail" !== P.status) {
                a.next = 31;
                break
              }
              h.getPayOrderDetail(), (0, s.toast)("支付失败"), a.next = 39;
              break;
            case 31:
              if ("cancel" !== P.status) {
                a.next = 39;
                break
              }
              if ((0, s.toast)("支付取消"), "orderDetail" !== h.getPayPageType(h.data.paymentOrderDetail)) {
                a.next = 38;
                break
              }
              h.skipPayOrderDetail(), a.next = 39;
              break;
            case 38:
              return a.abrupt("return", !0);
            case 39:
              a.next = 42;
              break;
            case 41:
              "error" === f.status ? (h.getPayOrderDetail(), (0, s.toast)(f.message)) : (h.getPayOrderDetail(), m = f.promptConfig, k = m.title, T = m.content, (b = m.buttonList).sort((function(a, e) {
                return a.index - e.index
              })), h.setData({
                isShowPayPrompt: !0,
                payPrompt: {
                  title: k,
                  message: T,
                  buttonList: b,
                  mainText: b.length ? b[0].buttonText : "知道了",
                  otherText: b.length > 1 ? b[1].buttonText : ""
                }
              }));
            case 42:
            case "end":
              return a.stop()
          }
        }), e, h)
      })))()
    },
    skipPayOrderDetail: function() {
      var a = this.data.paymenPproductType,
        e = "sid=" + ((this.data.paymentOrderDetail || {}).orderSerialNo || "") + "&productType=" + a,
        t = c.apiHost + "/smarttravel/wxmp/#/orderdetail?" + e,
        i = c.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&isSocket=smarttravel&src=' + encodeURIComponent((0, h.handleDomainMap)(t));
      console.log("this.data.isDetailgaiban", this.data.isDetailgaiban), this.data.isDetailgaiban && (i = c.homeWebViewPath + '?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#ffffff"}&isSocket=smarttravel&src=' + encodeURIComponent((0, h.handleDomainMap)(t))), wx.redirectTo({
        url: i,
        success: function() {
          f.globalData.hxOrderBack = !0
        },
        fail: function() {
          (0, s.toast)("页面跳转失败")
        }
      })
    },
    handleClickPayPrompt: function(a) {
      this.setData({
        isShowPayPrompt: !1
      }), this.skipPayOrderDetail()
    },
    checkNoPasswordPayChannel: function() {
      try {
        var a = this.data || {},
          e = a.transferType,
          t = a.multiFlag,
          i = this.data.hXmianmiAB || "Z",
          r = ["B", "C", "E", "F"].includes(i) ? "noPassPayConfigV2" : "";
        if (!r) return !1;
        var n = y.shortObj(getApp(), "globalData.hx_commonConfig_cache." + r);
        if (!n) return !1;
        var o = n["TT" === e && t ? "TTT" : e];
        if (!o) return !1;
        var s = "0y12306fkyd" === this.data.channelCode,
          c = this.getShelfAll(),
          h = (0, p.getIsEticketStatus)(c),
          u = s ? "split" : "merge",
          d = h ? "dzkp" : "dzp";
        return y.shortObj(o, s ? u : u + "." + d)
      } catch (a) {
        return !1
      }
    },
    checkNoPasswordPayChannelByDetail: function(a) {
      try {
        if (!a) return !1;
        var e = this.data.hXmianmiAB || "Z",
          t = ["B", "C", "E", "F"].includes(e) ? "noPassPayConfigV2" : "";
        if (!t) return !1;
        var i = y.shortObj(getApp(), "globalData.hx_commonConfig_cache." + t);
        if (!i) return !1;
        var r = {
            "0y12306fkyd": "12306split",
            "5y12306yjyd": "12306youxiang",
            "10yptydzxxzy": "normal",
            "15dzkpbjsydzxxzy": "fast"
          } [this.data.channelCode],
          n = a.orderType,
          o = "12306split" === r,
          s = 6 === n || 9 === n || 14 === n,
          c = i[12 === n || 13 === n || 14 === n ? "TTT" : "TT"];
        if (!c) return !1;
        var h = o ? "split" : "merge",
          u = s ? "dzkp" : "dzp";
        return y.shortObj(c, o ? h : h + "." + u)
      } catch (a) {
        return !1
      }
    },
    queryNoPasswordPayEligibility: function() {
      var t = this;
      return e(a().mark((function e() {
        var i, r, n, s, c, h, u, d, l, f, P, g, m, k, T, b, _, w, v;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (a.prev = 0, i = t.data.isNightOrder, r = t.data || {}, n = r.transferType, s = r.bookType, c = r.planInfo, h = r.isTTAndAllSameTrain, u = r.is12306Split, d = r.multiFlag, l = r.fourthTrainAB, f = y.shortObj(c, "isT_TG", !1), P = y.shortObj(c, "isHxYuYue", !1), g = !("TT" !== n && "TTT" !== n || "prebook" === s || f || P || h), m = t.checkNoPasswordPayChannel(), !i && g) {
                a.next = 10;
                break
              }
              return t.trackByNoPassPayConfig(i, g, m), a.abrupt("return");
            case 10:
              return k = h && "A" === l, T = (0, p.getProductType)({
                transferType: n,
                is12306Split: u,
                multiFlag: d,
                bookType: s,
                isMultiSameTrain: k
              }), a.next = 14, (0, o.getPayAuthorize)({
                orderType: T
              });
            case 14:
              b = a.sent, _ = y.shortObj(b, "data.contractStatus", 0), w = y.shortObj(b, "data.directDebit", !1), v = 3 === _, t.setData({
                noPasswordPayEligible: v,
                comDirectDebit: w
              }), t.trackByNoPassPayConfig(i, g, m), a.next = 24;
              break;
            case 22:
              a.prev = 22, a.t0 = a.catch(0);
            case 24:
            case "end":
              return a.stop()
          }
        }), e, t, [
          [0, 22]
        ])
      })))()
    },
    checkNoPasswordPay: function() {
      var a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "book2";
      try {
        var t = this.data || {},
          i = t.noPasswordPayEligible;
        if (t.comDirectDebit, !a) return;
        var r = this.data.hXmianmiAB || "Z",
          n = ["B", "C", "E", "F"].includes(r),
          o = !!["B", "C", "E", "F"].includes(r),
          s = "beforePay" === e ? this.checkNoPasswordPayChannelByDetail(this.data.orderInfo) : this.checkNoPasswordPayChannel(),
          c = a && 2e3 >= a,
          h = !1;
        if ("book2" === e) {
          var u = this.data || {},
            d = u.transferType,
            l = u.is12306Split,
            y = u.multiFlag,
            f = u.bookType,
            P = u.isMultiSameTrain,
            g = this.getShelfAll(),
            m = (0, p.getIsEticketStatus)(g),
            k = (0, p.getProductType)({
              transferType: d,
              is12306Split: l,
              multiFlag: y,
              bookType: f,
              isMultiSameTrain: P
            });
          h = 12 === k || m && 13 === k
        }
        if ("book2_5" === e) {
          var T = this.data.planInfo.trafficType,
            b = this.data.channelCode;
          h = ("TT" === T || "T_T" === T) && "0y12306fkyd" === b
        }
        if ("beforePay" === e) {
          var _ = this.data.orderInfo || {},
            w = _.orderType;
          h = 1 === w || 6 === w || 9 === w || 13 === w
        }
        var v = c && i && s && n && h && o;
        this.setData({
          showPaymentWays: v
        }), v || this.setData({
          useNoPassPay: !1
        }), this._noPassPayPageForTrack = e, v && this.trackByNoPassPayShow(), v && this.trackByNoPassPaySwitch("HXmianmizhifu-button-show")
      } catch (a) {}
    },
    changeNoPassPayChecked: function(t) {
      var i = this;
      return e(a().mark((function e() {
        var r, n, o, s;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              r = y.shortObj(t, "detail.noPassPayChecked", !1), n = y.shortObj(t, "detail.trackByClick", !1), o = y.shortObj(t, "detail.init", !1), s = y.shortObj(t, "detail.lastChecked", null), i.setData({
                useNoPassPay: r
              }), o && i.setData({
                noPassPayLastChecked: s
              }), n && i.trackByNoPassPaySwitch("HXmianmizhifu-button-click");
            case 7:
            case "end":
              return a.stop()
          }
        }), e, i)
      })))()
    },
    showNoPasswordPayGuidePopup: function(a, e) {
      var i = this,
        n = this.selectComponent("#payGuidePopup");
      if (!n) return !1;
      if (this._payGuidePoping) return !1;
      if ("1" !== y.getStorage("hx_book2_noPassPayChecked") && !this.data.useNoPassPay) {
        var o = t();
        if (o && !o.dismissed && !o.shown) return function(a) {
          var e = r({}, t(), a);
          y.setStorage(P, e)
        }({
          shown: !0
        }), n.show(), this._payGuideCallback = function() {
          "beforePay" === e ? i.onSubmit(a) : i.handleSubmit(a)
        }, this.trackByNoPassPaySwitch("HXmianmizhifu-tk-show"), !0
      }
      return !1
    },
    handleNoPasswordPayGuidePopupCommit: function() {
      var a = this.selectComponent("#payGuidePopup");
      a && (y.setStorage("hx_book2_noPassPayChecked", "1"), this.setData({
        useNoPassPay: !0
      }), this._payGuidePoping = !0, this._payGuideCallback && this._payGuideCallback(), a.hide(), this.trackByNoPassPaySwitch("HXmianmizhifu-tk-ljkq-click"))
    },
    handleNoPasswordPayGuidePopupCancel: function() {
      var a = this.selectComponent("#payGuidePopup");
      a && (y.setStorage("hx_book2_noPassPayChecked", "0"), this._payGuidePoping = !0, this._payGuideCallback && this._payGuideCallback(), a.hide(), this.trackByNoPassPaySwitch("HXmianmizhifu-tk-zbkq-click"))
    },
    payDirectDebit: function(t) {
      var i = this;
      return e(a().mark((function e() {
        var r, n, s, c;
        return a().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              if (r = i.data || {}, n = r.orderInfo) {
                a.next = 3;
                break
              }
              return a.abrupt("return");
            case 3:
              if (s = n.orderSerialNo) {
                a.next = 6;
                break
              }
              return a.abrupt("return");
            case 6:
              return c = {
                orderSerialNo: s,
                payAmount: t
              }, a.next = 9, (0, o.payDirectDebit)(c);
            case 9:
              return a.abrupt("return", a.sent);
            case 10:
            case "end":
              return a.stop()
          }
        }), e, i)
      })))()
    },
    getEvtTrafficType: function() {
      var a = this.data.planInfo,
        e = void 0 === a ? {} : a,
        t = y.shortObj(this.data, "planInfo.trafficType", "");
      return this.data.isTTAndAllSameTrain && (t = "TT_TT"), e.tcDuomaiInfo && e.tcDuomaiInfo.buyMoreCity && (t = 1 == e.tcDuomaiInfo.buyMoreSegment ? "T+_T" : "T_T+"), e.isT_TG && (t = "T_TG"), t
    },
    trackByNoPassPayConfig: function(a, e, t) {
      try {
        var i = this.data.channelCode,
          r = this.getEvtTrafficType(),
          n = {
            kaitongmianmi: !!this.data.noPasswordPayEligible,
            chuanglv: !!this.data.comDirectDebit,
            "12306worktime": !a,
            pingleipeizhi: !!t,
            channelCode: i,
            trafficType: r
          };
        y.pushEvent("isMianmi", n, "", "填写页")
      } catch (a) {}
    },
    trackByNoPassPayShow: function() {
      try {
        var a = this._noPassPayPageForTrack,
          e = this.data.channelCode,
          t = this.getEvtTrafficType(),
          i = y.getStorage("hx_book2_noPassPayChecked"),
          r = "1" === i ? "免密支付" : "0" === i ? "微信支付" : null,
          n = {
            ab: y.shortObj(getApp(), "globalData.hx_abAndSwitch_cache.iTrainSwitch.20260323_HXmianmi", "Z"),
            page: "book2" === a ? "B2" : "book2_5" === a ? "B25" : "B3",
            channelCode: e,
            trafficType: t,
            lastRecord: r,
            defaultRecord: null === r ? "微信支付" : null
          },
          o = "book2" === a ? "填写页" : "book2_5" === a ? "增值页" : "支付页";
        y.pushEvent("HXzhifufangshi-show", n, "", o)
      } catch (a) {}
    },
    trackByNoPassPaySwitch: function(a) {
      try {
        var e = this._noPassPayPageForTrack,
          t = {
            page: "book2" === e ? "B2" : "book2_5" === e ? "B25" : "B3",
            channelCode: this.data.channelCode,
            trafficType: this.getEvtTrafficType()
          },
          i = "book2" === e ? "填写页" : "book2_5" === e ? "增值页" : "支付页";
        y.pushEvent(a, t, "", i)
      } catch (a) {}
    },
    trackByNoPassPayFinalOption: function() {
      try {
        var a = this._noPassPayPageForTrack,
          e = this.data.channelCode,
          t = this.getEvtTrafficType(),
          i = this.data.noPassPayLastChecked,
          r = "1" === i ? "免密支付" : "0" === i ? "微信支付" : null,
          n = {
            page: "book2" === a ? "B2" : "book2_5" === a ? "B25" : "B3",
            channelCode: e,
            trafficType: t,
            lastRecord: r,
            defaultRecord: null === r ? "微信支付" : null,
            choose: this.data.useNoPassPay ? "免密支付" : "微信支付"
          },
          o = "book2" === a ? "填写页" : "book2_5" === a ? "增值页" : "支付页";
        y.pushEvent("HXzhifufangshi-choose", n, "", o)
      } catch (a) {}
    }
  }
});