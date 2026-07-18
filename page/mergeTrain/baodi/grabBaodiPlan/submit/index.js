require("../../../../../@babel/runtime/helpers/Objectvalues");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(n, o) {
        try {
          var i = t[n](o),
            s = i.value
        } catch (e) {
          return void a(e)
        }
        return i.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}

function a(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}
var r, n, o = require("../../../../mergeTraincommon/new/script/reqService"),
  i = (n = o) && n.__esModule ? n : {
    default: n
  },
  s = require("../../../../mergeTraincommon/new/script/api"),
  c = require("./../utils/index"),
  u = (require("../../../../../util/regenerator-runtime.js"), getApp()),
  d = 1;
Component({
  properties: (r = {
    seatClassCode: String,
    passengerList: Array,
    contactData: Object,
    payMethodData: Object,
    grabInfo: Object,
    student: String,
    grabTrainList: Array,
    guaranteeInfo: Object,
    guaranteeList: Array,
    grabRealEndTime: Object,
    voucherData: Object,
    busVoucherData: Object,
    priceDetail: Object,
    showDetail: Boolean
  }, a(r, "grabRealEndTime", Object), a(r, "outrefid", String), a(r, "gRefid", String), a(r, "isGrabing", Boolean), a(r, "footerButton", Array), a(r, "advanceList", Array), a(r, "skuData", Object), a(r, "newAgreement", Boolean), a(r, "agreeGroup", String), r),
  data: {
    isIphoneX: wx.tcValidate.isIPhoneX(),
    isShowCommitModel: !1
  },
  attached: function() {
    this.destroyed = !1
  },
  detached: function() {
    this.destroyed = !0
  },
  pageLifetimes: {
    show: function() {
      this.signBackCheck && this.signBackCheck()
    }
  },
  methods: {
    togglePriceDetailEv: function() {
      var e = this,
        t = this.data,
        a = t.passengerList,
        r = t.showDetail;
      a && a.length && this.setData({
        showDetail: !r
      }, (function() {
        e.triggerEvent("togglePriceDetailLayer", e.data.showDetail)
      }))
    },
    getAgeNumber: function(e, t) {
      try {
        var a = new Date(e.replace(/-/g, "/")),
          r = new Date(t.replace(/-/g, "/")),
          n = new Date(r.getFullYear(), a.getMonth(), a.getDate()),
          o = r.getFullYear() - a.getFullYear();
        return a.getTime() > r.getTime() ? -1 : n.getTime() < r.getTime() ? o : --o
      } catch (e) {
        return -1
      }
    },
    checkAgeDate: function(e, t) {
      var a = this;
      return e.find((function(e) {
        return a.getAgeNumber(e.birthday, t) >= 14 && "2" == e.passengerType
      })) || e.find((function(e) {
        return a.getAgeNumber(e.birthday, t) < 14 && "2" != e.passengerType
      })) ? t : ""
    },
    checkPassengersAge: function() {
      var e = this,
        t = getCurrentPages(),
        a = (t[t.length - 1] || {}).contactInfo;
      if (a && a.checkPassengersAge && !a.checkPassengersAge()) return;
      var r = this.data,
        n = r.passengerList,
        o = r.grabInfo,
        i = r.grabTrainList,
        s = o.depDate;
      if (!this.checkAgeDate(n, s)) {
        var u = [];
        i && i.length && i.forEach((function(e) {
          e.checked && u.push({
            id: e.id,
            date: e.depDate,
            showDate: c.tUtil.formatDate(e.depDate.replace(/-/g, "/"), "MM月dd日")
          })
        }));
        var d = [],
          p = [];
        return u.map((function(t) {
          e.checkAgeDate(n, t.date) && (p.push(t.id), -1 == d.indexOf(t.showDate) && d.push(t.showDate))
        })), !p.length || (this.triggerEvent("unCheckGrabTrainList", {
          unCheckList: p,
          trainLen: u.length - p.length
        }), void c.tUtil.showAlertMsg({
          title: "温馨提示",
          msg: "备选日期" + d.join("、") + "，乘客类型不满足，无法选择该日期，已为您取消选择，请分开下单。",
          btnText: "知道了"
        }, (function() {})))
      }
      c.tUtil.showAlertMsg({
        title: "温馨提示",
        msg: "抢票行程的日期，乘客类型不满足，请分开下单。",
        btnText: "知道了"
      }, (function() {}))
    },
    verify: function() {
      var e = this.data,
        t = e.passengerList,
        a = e.contactData,
        r = e.seatClassCode,
        n = e.isGrabing;
      if (t && t.length)
        if (t.find((function(e) {
            return "1" != e.creditType
          }))) c.tUtil.showToast("只支持身份证购票！");
        else {
          if (n) return !0;
          if (this.checkPassengersAge()) {
            var o = !1,
              i = !1,
              s = !1,
              u = [];
            if (t.forEach((function(e) {
                "1" == e.passengerType ? o = !0 : "2" == e.passengerType ? s = !0 : "3" == e.passengerType && (i = !0, u.push(e.passengerName))
              })), !o && s) return void wx.showToast({
              title: "儿童不能单独乘车，请您至少添加一名成人乘车人。！",
              icon: "none"
            });
            if (!a.phoneNum) return void wx.showToast({
              title: "请输入手机号码！",
              icon: "none"
            });
            if (!/^1[3456789]\d{9}$/i.test(a.phoneNum)) return void wx.showToast({
              title: "请正确输入手机号码！",
              icon: "none"
            });
            if (i) {
              var d = this.data,
                p = d.grabInfo,
                l = d.grabTrainList,
                g = [];
              g.push(p.depDate), l && l.length && l.forEach((function(e) {
                e.checked && g.push(e.depDate)
              }));
              var f = c.tUtil.getStuCfg(g),
                h = f.isMatchSeatCode(r),
                m = f.seatNameTips;
              if (!h) return void wx.showModal({
                title: "温馨提示",
                content: "[" + u.join("，") + "]为学生，学生票优惠只支持" + m + "，其他座席只能购买全价成人票",
                confirmText: "知道了",
                showCancel: !1,
                success: function(e) {}
              })
            }
            return !0
          }
        }
      else c.tUtil.showToast("添加乘客！")
    },
    passengerCertCheck: function() {
      var e = this;
      return new Promise((function(t) {
        if (e.data.passengerList.find((function(e) {
            return e.creditNo.indexOf("*") > -1
          }))) {
          var a = e.selectComponent("#setCnoMain");
          if (a && a.setCnoMainInit) {
            var r = e.data.passengerList.map((function(e) {
              return e.Lid = e.publicId, e.name = e.passengerName, e.pType = e.passengerType, e.cardNo = e.creditNo, e.cardType = e.creditType, e.IsAccountOwner = e.isOwner, e
            }));
            a.setCnoMainInit(r, {}, (function(a) {
              a && (a || []).length && e.data.passengerList.forEach((function(e) {
                var t = a.find((function(t) {
                  return t.PassengerName == e.passengerName && t.cno == e.creditNo
                }));
                t && (e.creditNo = t.CertNo)
              }));
              var r = e.selectComponent("#passengerVerify");
              r && r.init ? r.init(e.data.passengerList, "", (function(a) {
                a.length && (e.data.passengerList = a), t()
              }), "", {
                orderType: "NORMAL"
              }) : t()
            }))
          } else t()
        } else t()
      }))
    },
    noSecretPay: function(e) {
      var t = {
        appid: e.appId,
        contract_code: e.contractCode,
        contract_display_account: e.contractDisplayAccount,
        mch_id: e.mchId,
        notify_url: e.notifyUrl,
        plan_id: e.planId,
        request_serial: e.requestSerial,
        sign: e.sign,
        timestamp: 1 * e.timeStamp
      };
      wx.navigateToMiniProgram({
        appId: "wxbd687630cd02ce1d",
        path: "pages/index/index",
        extraData: t,
        success: function(t) {
          e.callback && e.callback(!0)
        },
        fail: function(t) {
          e.callback && e.callback(!1)
        }
      })
    },
    goSignNoSecretPay: function(e) {
      var t = this;
      return new Promise((function(a) {
        e.callback = function(e) {
          c.tUtil.pushEvent("book2-baodi-mianmishouquan"), e ? (t.triggerEvent("markGoSign"), t.signBackCheck = function() {
            t.signBackCheck = null, t.destroyed || (c.tUtil.showLoading("查询中..."), t.triggerEvent("vaildAuthorize", {
              backCall: function(e) {
                c.tUtil.hideLoading(), t.destroyed || a(e)
              }
            }))
          }) : t.triggerEvent("vaildAuthorize", {
            type: "error",
            backCall: function() {
              a(!1)
            }
          })
        }, t.noSecretPay(e)
      }))
    },
    submitEv: function(a) {
      var r = this;
      return t(e().mark((function t() {
        var n, o, i, s, u, p, l, g, f, h, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!r.data.isShowCommitModel) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              if (r.verify()) {
                e.next = 4;
                break
              }
              return e.abrupt("return");
            case 4:
              if (!r.data.newAgreement) {
                e.next = 12;
                break
              }
              if (r.agreementBox || (r.agreementBox = r.selectComponent("#agreementBox")), !r.agreementBox || r.agreementBox.data.isAgree) {
                e.next = 12;
                break
              }
              return e.next = 9, r.agreementBox.showPop();
            case 9:
              if (e.sent) {
                e.next = 12;
                break
              }
              return e.abrupt("return");
            case 12:
              if (n = r.data, o = n.payMethodData, i = n.guaranteeInfo, s = n.isGrabing, u = n.footerButton, p = a.currentTarget.dataset || {}, l = p.index, g = p.type, r.chooseBtnIndex = -1, f = null, "double" == g && u.length && (r.chooseBtnIndex = l || 0, f = u[r.chooseBtnIndex]), r.triggerEvent("submitPoint", {
                  sku: f
                }), "bus" != i._type) {
                e.next = 21;
                break
              }
              return e.next = 21, r.passengerCertCheck();
            case 21:
              if (!o.checkNoSecretPay) {
                e.next = 25;
                break
              }
              if (o.contractStatus != d) {
                e.next = 25;
                break
              }
              return e.next = 25, r.goSignNoSecretPay(o);
            case 25:
              if (r.setData({
                  isShowCommitModel: !0
                }), r.guaranteeBookInfo = null, "bus" != i._type) {
                e.next = 39;
                break
              }
              return e.next = 30, r.submitBusOrder();
            case 30:
              if ((h = e.sent) && h.success && h.orderSerialNo && h.amount) {
                e.next = 35;
                break
              }
              return r.setData({
                isShowCommitModel: !1
              }), c.tUtil.showToast("汽车票购票失败，请重试"), e.abrupt("return");
            case 35:
              if (r.guaranteeBookInfo = {
                  orderType: "123",
                  type: "bus",
                  outSerialNo: h.orderSerialNo,
                  totalPayAmount: parseFloat(h.amount),
                  orderTags: ["BUS_GUARANTEE_TRAIN"]
                }, !s) {
                e.next = 39;
                break
              }
              return r.guaranteeBinding(), e.abrupt("return");
            case 39:
              return r.triggerEvent("submitPoint1", {
                orderid: r.guaranteeBookInfo.outSerialNo
              }), e.next = 42, r.submitGrabOrder(r.guaranteeBookInfo);
            case 42:
              m = e.sent, r.submitGrabCallBack(m);
            case 44:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    guaranteeBinding: function() {
      var a = this;
      return t(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, i.default.apiPost(s.apiList.guaranteeBinding, {
                orderSerialNo: a.data.grabInfo.serialId,
                sourceSerialNo: a.guaranteeBookInfo.outSerialNo,
                orderTags: a.guaranteeBookInfo.orderTags,
                scene: 1,
                refId: a.data.gRefid
              });
            case 2:
              if (e.t0 = e.sent, e.t0) {
                e.next = 5;
                break
              }
              e.t0 = {};
            case 5:
              (r = e.t0) && r.success ? a.goPay({
                singlePay: !0
              }, (function() {
                a.setData({
                  isShowCommitModel: !1
                }), wx.navigateBack()
              })) : (a.setData({
                isShowCommitModel: !1
              }), c.tUtil.showToast("关联抢票订单失败", (function() {
                wx.navigateBack()
              })));
            case 7:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    },
    parseMoney: function(e) {
      return "number" == typeof e && (e = Number(e.toFixed(2))), e
    },
    goPay: function(a, r) {
      var n = this;
      return t(e().mark((function t() {
        var o, c, u, d, p, l, g, f;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o = {}, !a.singlePay) {
                e.next = 10;
                break
              }
              return e.next = 4, i.default.apiPost(s.apiList.fastPay, {
                orderType: n.guaranteeBookInfo.orderType,
                serialId: n.guaranteeBookInfo.outSerialNo,
                amount: +n.guaranteeBookInfo.totalPayAmount,
                payMethod: "1"
              });
            case 4:
              if (e.t0 = e.sent, e.t0) {
                e.next = 7;
                break
              }
              e.t0 = {};
            case 7:
              o = e.t0, e.next = 20;
              break;
            case 10:
              return c = n.data.priceDetail.trainTotalPrice, u = n.data.footerButton || [], -1 != n.chooseBtnIndex && 2 == u.length && ((d = u[n.chooseBtnIndex]) && 1 == d._footer && d.salePrice && (c += d.salePrice * n.data.passengerList.length, c = n.parseMoney(c))), p = {
                orderInfoList: [{
                  serialId: n.guaranteeBookInfo.outSerialNo,
                  orderType: n.guaranteeBookInfo.orderType,
                  amount: n.guaranteeBookInfo.totalPayAmount
                }, {
                  serialId: a.trainOrderNo,
                  orderType: "23",
                  amount: c
                }],
                payMethod: "1"
              }, e.next = 16, i.default.apiPost(s.apiList.unionPay, p);
            case 16:
              if (e.t1 = e.sent, e.t1) {
                e.next = 19;
                break
              }
              e.t1 = {};
            case 19:
              o = e.t1;
            case 20:
              l = o.data || {}, g = l.isSuccess, f = l.payToken, g && f ? wx.requestPayment({
                timeStamp: f.timeStamp,
                nonceStr: f.nonceStr,
                package: f.package,
                paySign: f.paySign,
                signType: f.signType || "MD5",
                success: function(e) {
                  r()
                },
                fail: function(e) {
                  r()
                }
              }) : r();
            case 22:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    goGrabOrderDetail: function(e) {
      var t = s.webList.h5Prefix + "grabOrderDetail?orderNo=" + e + "&subscription=1&back=1";
      wx.redirectTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(t) + '&needwrap=1&isSocket=TravelTrainH5&navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}'
      })
    },
    submitBusOrder: function() {
      var e = this.data,
        t = e.passengerList,
        a = e.contactData,
        r = e.grabInfo,
        n = e.guaranteeInfo,
        o = e.busVoucherData,
        c = e.skuData,
        u = n.baseScheduleInfo,
        d = t.map((function(e, t) {
          return {
            name: e.passengerName,
            gender: e.gender,
            cardNo: e.creditNo,
            linkPhone: a.phoneNum || e.linkPhone,
            gmtCardValidate: "",
            cardType: e.creditType,
            passengerType: 0,
            birthDay: e.birthday ? e.birthday.split(" ")[0] : "",
            passengerIndex: ++t
          }
        })),
        p = [];
      c.compressData && (p = [{
        compressData: c.compressData,
        useExtJson: "",
        quantity: t.length,
        salePrice: c.salePrice,
        categoryType: c.categoryType,
        passengerQuantities: t.map((function(e, t) {
          return {
            quantity: 1,
            passengerIndex: ++t
          }
        }))
      }]);
      var l = [];
      o.checked && o.code && (l = [{
        amount: o.couponPrice,
        categoryType: o.goodsType,
        couponNo: o.code,
        name: o.name
      }]);
      var g = {
        orderType: "NORMAL",
        bookInfo: {
          booker: {
            contactPhone: a.phoneNum || d[0].linkPhone
          },
          userDepartureTime: "",
          refId: this.data.gRefid,
          crossSourceInfo: {
            crossSourceType: "TrainGuarantee",
            crossOrderSn: r.serialId || ""
          }
        },
        passengers: d,
        busInfo: {
          busSign: u.sign,
          sequence: 1,
          depStation: {
            id: u.dptStationId,
            address: {
              code: u.dptStationId,
              address: "",
              name: u.dptStation
            }
          },
          arrStation: {
            id: u.arrStationId,
            address: {
              code: u.arrStationId,
              address: "",
              name: u.arrStation
            }
          }
        },
        ancillaries: p,
        coupons: l,
        ancillaryDiscounts: []
      };
      return i.default.apiPost(s.apiList.busBookOrder, g)
    },
    submitGrabOrder: function(a, r) {
      var n = this;
      return t(e().mark((function t() {
        var o, c, d, p, l, g;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = n.getBookParams(a), r && (o.searchInfo.skipRepeat = 1), e.next = 4, i.default.apiPost(s.apiList.grabPreBook, o);
            case 4:
              if (e.t0 = e.sent, e.t0) {
                e.next = 7;
                break
              }
              e.t0 = {};
            case 7:
              if ((c = e.t0).success) {
                e.next = 10;
                break
              }
              return e.abrupt("return", {
                bookRes: c
              });
            case 10:
              return d = u.globalData || {}, p = d.scene, l = d.wallet, o.appletAppId = 2, o.wxAppScene = p, o.wallet = l, e.next = 16, i.default.apiPost(s.apiList.grabBook, o);
            case 16:
              if (e.t1 = e.sent, e.t1) {
                e.next = 19;
                break
              }
              e.t1 = {};
            case 19:
              if ((c = e.t1).success) {
                e.next = 22;
                break
              }
              return e.abrupt("return", {
                bookRes: c
              });
            case 22:
              return e.next = 24, n.pollingOrderTrace({
                businessType: 2,
                serialNo: c.orderNo,
                userScene: "U001",
                checkNoSecretPay: !1,
                exclude: !0
              });
            case 24:
              return g = e.sent, e.abrupt("return", {
                traceRes: g,
                bookRes: c
              });
            case 26:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    submitGrabCallBack: function(e, t) {
      var a = this,
        r = e || {},
        n = r.traceRes,
        o = r.bookRes;
      if (n) {
        var i = n.resultCode;
        "0" == i ? this.goPay({
          trainOrderNo: o.orderNo,
          singlePay: this.data.payMethodData.checkNoSecretPay
        }, (function() {
          a.setData({
            isShowCommitModel: !1
          }), a.goGrabOrderDetail(o.orderNo)
        })) : (this.setData({
          isShowCommitModel: !1
        }), "100" == i ? wx.showModal({
          content: "失信人校验失败",
          showCancel: !1,
          confirmText: "重新查询",
          success: function() {
            wx.navigateBack()
          }
        }) : "101" == i && wx.showModal({
          content: "订单金额校验失败",
          showCancel: !1,
          confirmText: "重新查询",
          success: function() {
            wx.navigateBack()
          }
        }))
      } else {
        !t && ["LY0510060002", "LY0510060003", "LY0510060004", "LY0510060005", "LY0510060016", "LY0510060017", "LY0510060018", "LY0510060019"].indexOf(o.errorCode) > -1 ? this.reSubmitTrain() : (this.setData({
          isShowCommitModel: !1
        }), wx.showModal({
          content: "火车票订单与已有订单时间冲突，请重新查询",
          showCancel: !1,
          confirmText: "重新查询",
          success: function() {
            wx.navigateBack()
          }
        }))
      }
    },
    getAncillaries: function(e) {
      var t = e.passengerList,
        a = e.footerSku,
        r = e.advanceList,
        n = t.map((function(e, t) {
          return {
            creditNo: e.creditNo,
            quantity: 1,
            passengerType: "" + e.passengerType,
            creditType: e.creditType,
            passengerIndex: t
          }
        })),
        o = [];
      if (a && a.data) o.push({
        useExtJson: "",
        salePrice: a.salePrice,
        quantity: 1,
        compressData: a.data,
        passengerQuantities: n
      });
      else {
        var i = (r || []).find((function(e) {
          return e.checked
        }));
        i && i.data && o.push({
          useExtJson: "",
          salePrice: i.salePrice,
          quantity: 1,
          compressData: i.data,
          passengerQuantities: n
        })
      }
      return o
    },
    getBookParams: function(e) {
      var t = this.data,
        a = t.grabInfo,
        r = t.student,
        n = t.seatClassCode,
        o = t.grabTrainList,
        i = t.passengerList,
        s = t.contactData,
        d = t.payMethodData,
        p = t.grabRealEndTime,
        l = t.voucherData,
        g = t.advanceList,
        f = t.footerButton,
        h = (c.userUtil.getTrainUser() || {}).username || "",
        m = {
          areaCode: "86",
          email: "",
          phone: s.phoneNum,
          account: h,
          name: i[0].passengerName
        };
      c.tUtil.setStorage("train_tcPhone", s && s.phoneNum);
      var b = i.map((function(e, t) {
          return {
            passengerIndex: t,
            nation: e.nation,
            nationCode: e.nationCode,
            gmtCreditValidate: e.gmtCreditValidate,
            creditNo: e.creditNo,
            areaCode: e.areaCode || "86",
            linkPhone: e.linkPhone || s.phoneNum,
            birthday: e.birthday,
            passengerType: "" + e.passengerType,
            passengerName: e.passengerName,
            creditType: e.creditType,
            gender: e.gender,
            publicId: e.publicId,
            uniqueId: e.is12306 ? e.publicId : "",
            source: e.is12306 ? "12306" : "TC",
            checkState: e.checkState,
            selfAccount: e.selfAccount
          }
        })),
        y = "1",
        k = 0;
      a.trainAvs.forEach((function(e) {
        e.seatClassCode == n && Object.values(e.seatPrices).forEach((function(e) {
          e.price > k && (y = e.seatCode, k = e.price)
        }))
      }));
      var T = [];
      o && o.length && o.forEach((function(e) {
        e.checked && T.push({
          seatClass: e._recommendSeatClass,
          sign: e.sign
        })
      }));
      var v = p.endTime,
        x = "" + (p.minute || 120),
        w = [];
      l && l.couponPrice && w.push({
        spu: "COUPON",
        name: l.name,
        code: l.code,
        amount: l.couponPrice
      });
      var S = 1;
      d && d.checkNoSecretPay && (S = 2);
      var I = null; - 1 != this.chooseBtnIndex && f.length && (I = f[this.chooseBtnIndex]);
      var P = this.getAncillaries({
          passengerList: i,
          advanceList: g,
          footerSku: I
        }),
        C = {
          outSerialNo: e.outSerialNo,
          orderTags: e.orderTags,
          type: 2,
          paymentType: S,
          booker: m,
          passengers: b,
          activities: [],
          ancillaries: P,
          coupons: w,
          searchInfo: {
            elderlyApp: (u.globalData.train || {}).isCareMode || !1
          },
          mileage: null,
          endTime: v,
          deadlineHours: "2",
          deadlineMinutes: x,
          grabMainTrainId: a.sign,
          grabMainSeatClass: n,
          grabMainSeatCode: y,
          seatFlag: !1,
          acceptStartTime: null,
          acceptEndTime: null,
          grabDepDates: [],
          grabTrainSigns: [],
          grabSeatClasses: [],
          crossTrainIds: [],
          specify: !0,
          specifyTrains: T
        };
      return "1" == r && (C.searchInfo.stu = !0), d && d.contractTime && (C.openTime = d.contractTime), this.data.gRefid && (C.searchInfo.refId = this.data.gRefid), C
    },
    pollingOrderTrace: function(e) {
      var t = this;
      return new Promise((function(a) {
        t.pollTrace(e, a)
      }))
    },
    pollTrace: function(a, r) {
      var n = this;
      return t(e().mark((function t() {
        var o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, n.orderTrace(a);
            case 2:
              if (o = e.sent, !n.destroyed) {
                e.next = 5;
                break
              }
              return e.abrupt("return");
            case 5:
              o && o.resultCode ? r(o) : n.pollTrace(a, r);
            case 6:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    sleep: function(e) {
      return new Promise((function(t) {
        setTimeout((function() {
          t(1)
        }), e)
      }))
    },
    orderTrace: function(a) {
      var r = this;
      return t(e().mark((function t() {
        var n;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, r.sleep(500);
            case 2:
              return n = {
                serialNo: a.serialNo,
                businessType: a.businessType,
                userScene: a.userScene,
                checkNoSecretPay: a.checkNoSecretPay,
                exclude: a.exclude || !1
              }, e.abrupt("return", i.default.apiGet(s.apiList.orderTrace, n));
            case 4:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    reSubmitTrain: function() {
      var a = this;
      return t(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!a.destroyed) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return e.next = 4, a.submitGrabOrder(a.guaranteeBookInfo, !0);
            case 4:
              r = e.sent, a.submitGrabCallBack(r, !0);
            case 6:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    }
  }
});