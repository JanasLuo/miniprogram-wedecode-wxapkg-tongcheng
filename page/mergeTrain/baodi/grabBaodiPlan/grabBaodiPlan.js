require("../../../../@babel/runtime/helpers/Objectvalues"), require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function a(e) {
  if (e && e.__esModule) return e;
  var t = {};
  if (null != e)
    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && (t[a] = e[a]);
  return t.default = e, t
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(i, n) {
        try {
          var o = t[i](n),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  n = function() {
    function e(e, t) {
      for (var a = 0; a < t.length; a++) {
        var r = t[a];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, a, r) {
      return a && e(t.prototype, a), r && e(t, r), t
    }
  }(),
  o = require("../../../mergeTraincommon/new/script/base"),
  s = require("../../../mergeTraincommon/new/script/tPage"),
  c = require("./utils/index"),
  u = a(require("./utils/advanceUtil")),
  h = a(require("./utils/trainUtil")),
  p = a(require("./utils/optionUtil")),
  d = a(require("./utils/priceDetailUtil")),
  g = require("./grabInitData"),
  l = require("./../../../mergeTraincommon/new/model/passenger/index.js"),
  f = require("../../../mergeTraincommon/script/user.js"),
  b = (require("../../../../util/regenerator-runtime.js"), getApp()),
  m = function(a) {
    function s(a) {
      ! function(e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
      }(this, s);
      var n = function(e, a) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !a || "object" != t(a) && "function" != typeof a ? e : a
      }(this, (s.__proto__ || Object.getPrototypeOf(s)).call(this, a));
      return n.data = i({}, g.grabNewInitData, {
        newAgreement: !1,
        agreeGroup: "",
        navbar: i({}, n.navbar, {
          title: "填写订单"
        }),
        toInit: !1,
        grabAdvanceChecked: {},
        manualCheckGuarantee: !1,
        baseGrabRate: .4989,
        showDetail: !1,
        submitTip: "",
        loadingDone: !1,
        hasGoInsService: !1,
        kpMoreConfig: {
          open: !1,
          maxNum: 5,
          num: 5
        },
        advanceList: [],
        footerButton: [],
        grabRateLevel: "",
        grabFitRule: c.tUtil.getGlobalTrainData("grabFitRule"),
        hiddenReduceTemp: c.tUtil.getGlobalTrainData("DisplayCouponAndMiles")
      }), n.onLoad = function(e) {
        this.clearPassengers(), this.initPage(e), this.getPageConfig(), f.getTrainLogged() || c.userUtil.getTrainLoggedWithAutologin("grabGuarantee")
      }, n.getPageConfig = r(e().mark((function t() {
        var a, r, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = ["heguigouxuanluoji"], e.next = 3, this.apiPost(this.tApi.configuration, {
                keys: a,
                raw: !0
              });
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              r = e.t0, i = wx.tcUtil.get(r, "iTrainSwitch.heguigouxuanluoji", "Z"), this.setData({
                newAgreement: ["A", "C"].includes(i),
                agreeGroup: i
              });
            case 9:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), n.goOpenSpeed = function() {
        var e = this.data.grabFitRule ? "提升帮抢等级" : "提升抢票速度";
        this.speedPacketPop = this.selectComponent("#speedPacketPop"), this.speedPacketPop && this.speedPacketPop.setConfig({
          title: e,
          closeTouch: !0,
          closeFn: function() {}
        }), this.advanceBoxId = this.selectComponent("#advanceBoxId"), this.advanceBoxId.initSlider(), this.speedPacketPop.showPopMasker()
      }, n.backClick = function() {
        wx.navigateBack()
      }, n.clearPassengers = function() {
        if (!this.options.soleKey || 1 == this.options.isBook) try {
          var e = c.userUtil.getTrainUser();
          if (e && e.username) l.passStore.getCheckedHandler(e.username).removeItems((function(e) {
            return e.pType == l.PassTypes.children || e.buyType == l.PassTypes.children
          }))
        } catch (e) {}
      }, n.initPlanData = function() {
        var t = r(e().mark((function t(a) {
          var r, i, n, o, s = this;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return e.next = 2, this.getHandleTmpData(a);
              case 2:
                (r = e.sent) && r.trainMap && r.guaranteeSchemaPlan && (i = r.trainMap, n = r.guaranteeSchemaPlan, i.showDate = c.tUtil.formatDate(c.tUtil.getDateTime(i.depDate), "MM月dd日"), n.showDate = c.tUtil.formatDate(c.tUtil.getDateTime(n.baseScheduleInfo.dptDate), "MM月dd日"), n._name1 = "汽车", (o = r.passengerList || []).map((function(e) {
                  e.showCardNo = s.getShowCardNo(e.creditNo)
                })), this.setData({
                  isGrabing: !0,
                  grabInfo: i,
                  grabSeatInfo: {
                    seatClassName: i.seatClassName,
                    itemPrice: i.seatPrice
                  },
                  contactData: {
                    phoneNum: i.contactPhone
                  },
                  guaranteeInfo: n,
                  passengerList: o,
                  outRefid: a.outRefid,
                  gRefid: a._refid || ""
                }), this.getBusServiceFee(), "bus" == n._type && this.getBusCoupons(), this.getPriceDetail(), this.getGrabEndTime(), this.eventPoint());
              case 4:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), n.getHandleTmpData = function() {
        var t = r(e().mark((function t(a) {
          var r, i;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return c.tUtil.showLoading(), r = "", e.next = 4, this.apiPost(this.tApi.handleTmpData, {
                  soleKey: decodeURIComponent(a.soleKey),
                  handleType: 1
                });
              case 4:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 7;
                  break
                }
                e.t0 = {};
              case 7:
                return i = e.t0, c.tUtil.hideLoading(), i.handleData && (r = JSON.parse(i.handleData)), e.abrupt("return", r);
              case 11:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), n.dealhandleData = function(e) {
        if (e && e.trainMap && e.guaranteeSchemaPlan) {
          var t = e.guaranteeSchemaPlan;
          "bus" == t._type && (t._name = "汽车票")
        }
      }, n.initPage = function() {
        var t = r(e().mark((function t(a) {
          var r, i, n, o, s;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!a.soleKey || 1 == a.isBook) {
                  e.next = 3;
                  break
                }
                return this.initPlanData(a), e.abrupt("return");
              case 3:
                if (r = "", !a.soleKey || 1 != a.isBook) {
                  e.next = 11;
                  break
                }
                return e.next = 7, this.getHandleTmpData(a);
              case 7:
                r = e.sent, this.dealhandleData(r), e.next = 12;
                break;
              case 11:
                r = this.trainStore.getStore("xcx_train_other_bdplans");
              case 12:
                if (!(r && r.trainMap && r.guaranteeSchemaPlan)) {
                  e.next = 39;
                  break
                }
                if (r = JSON.parse(JSON.stringify(r)), i = r.trainMap, (n = JSON.parse(JSON.stringify(i.trainAvs))).forEach((function(e) {
                    e.checked = e.seatClassCode == a.seatClassCode
                  })), o = r.guaranteeSchemaPlan, i.showDate = c.tUtil.formatDate(c.tUtil.getDateTime(i.depDate), "MM月dd日"), o.showDate = c.tUtil.formatDate(c.tUtil.getDateTime(o.baseScheduleInfo.dptDate), "MM月dd日"), o._name1 = "汽车", s = 0, o.txtConfig && o.txtConfig.rate && (s = o.txtConfig.rate / 100), this.setData({
                    grabInfo: i,
                    seatClassCode: a.seatClassCode,
                    baseGrabRate: s || .4989,
                    seatChangeList: n,
                    guaranteeInfo: o,
                    student: a.student || "",
                    outRefid: a.outRefid || "",
                    gRefid: a._refid || ""
                  }), this.getConfiguration(), this.getBusServiceFee(), this.getAuthorize(), this.grabBackupTrain(), this.getGrabEndTime(), s) {
                  e.next = 32;
                  break
                }
                return e.next = 32, this.getBaseGrabRate();
              case 32:
                this.grabMinSeatPrice(), this.initGrab(), this.grabMaxSeatPrice(), this.shelfSearch(), this.getCoupons(), this.getPriceDetail(), this.eventPoint();
              case 39:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), n.getConfiguration = r(e().mark((function t() {
        var a, r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, this.apiPost(this.tApi.getConfiguration, {
                keys: ["grabAlternativeTrainMaxNum"]
              });
            case 2:
              if (e.t0 = e.sent, e.t0) {
                e.next = 5;
                break
              }
              e.t0 = {};
            case 5:
              a = e.t0, r = a.iTrainConfig || {}, this.trainMaxNumCfg = r.grabAlternativeTrainMaxNum;
            case 8:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), n.shelfSearch = r(e().mark((function t() {
        var a, r, i, n, o, s, h, p, d, g, l, f, m, v, P, y, T, C, D, S;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (1 == this.options.pageFrom) {
                e.next = 2;
                break
              }
              return e.abrupt("return");
            case 2:
              return a = this.data, a.guaranteeInfo, r = a.grabInfo, i = a.grabSeatInfo, n = ["BDQPQCP"], o = [{
                cabinClass: i.seatClassCode,
                cabinPrices: Object.values(i.seatPrices || {}).map((function(e) {
                  return {
                    cabinCode: e.seatCode,
                    seats: e.num,
                    price: e.price
                  }
                }))
              }], s = {
                businessScope: 60,
                reqSource: 31,
                tripSegments: [{
                  segmentIndex: 1,
                  depStationCode: r.depStationCode,
                  depTime: r.depDate + " " + r.depTime + ":00",
                  arrStationCode: r.arrStationCode,
                  arrTime: r.arrDate + " " + r.arrTime + ":00",
                  runtime: r.runTimeMin,
                  segmentExt: {
                    trainNo: r.trainCode,
                    trainType: r.type
                  },
                  cabins: o,
                  trainId: r.id,
                  carryNo: r.trainCode
                }],
                sceneCodes: n
              }, e.next = 8, this.apiPost(this.tApi.shelfSearch, s);
            case 8:
              h = e.sent, d = (p = h || {}).success, g = p.shelfDetails, l = this.data, f = l.passengerList, m = l.baseGrabRate, v = l.grabFitRule, P = [], y = [], T = [], C = null, d && g && g.length && (g.filter((function(e) {
                return 2 == e.shelfType
              })).map((function(e) {
                var t = (e = e || {}).productCategories || [],
                  a = e.shelfCode,
                  r = !0,
                  i = !1,
                  n = void 0;
                try {
                  for (var o, s = t[Symbol.iterator](); !(r = (o = s.next()).done); r = !0) {
                    var h = o.value,
                      p = c.tUtil.shortObj(h, "products.0");
                    if (p) {
                      var d = u.getGrabRate({
                          type: "guarantee",
                          baseRate: m,
                          rateData: {
                            passengerLen: f && f.length
                          },
                          advancePrice: p.salePrice
                        }).value,
                        g = v ? "出行" : "";
                      if (p._showText = p.salePrice > 0 ? d + "%" + g + "成功率 +￥" + p.salePrice : d + "%" + g + "成功率", b.globalData.train.grabMatchRule) {
                        var l = g + "成功率" + c.tUtil.grabRateTxt(d);
                        p._showText = p.salePrice > 0 ? l + " + ￥" + p.salePrice : l
                      }
                      p._shelfCode = a, p._footer = 1, P.push(p)
                    }
                  }
                } catch (e) {
                  i = !0, n = e
                } finally {
                  try {
                    !r && s.return && s.return()
                  } finally {
                    if (i) throw n
                  }
                }
              })), g.filter((function(e) {
                return 1 == e.shelfType
              })).map((function(e) {
                var t = (e = e || {}).productCategories || [],
                  a = !0,
                  r = !1,
                  i = void 0;
                try {
                  for (var n, o = t[Symbol.iterator](); !(a = (n = o.next()).done); a = !0) {
                    var s = n.value;
                    if ("9509" == s.categoryType) s.products.forEach((function(t) {
                      t._shelfCode = e.shelfCode, y.push(t)
                    }));
                    else if ("9049" == s.categoryType) {
                      "COMBO" == u.getCategoryType((s.products || [])[0]) && s.products.forEach((function(t) {
                        t._shelfCode = e.shelfCode, y.push(t)
                      }))
                    }
                  }
                } catch (e) {
                  r = !0, i = e
                } finally {
                  try {
                    !a && o.return && o.return()
                  } finally {
                    if (r) throw i
                  }
                }
              })), T = u.getAdvanceList({
                comboList: y
              }), C = T.find((function(e) {
                return e.checked
              }))), this.setData({
                grabAdvanceChecked: C,
                advanceList: T,
                footerButton: P
              }), 2 == P.length && (this.initFooterButton = P, D = null, S = null, P.map((function(e) {
                if (e) {
                  var t = {
                    shelfcode: e._shelfCode,
                    categoryType: e.categoryType,
                    spucode: e.spuCode,
                    skucode: e.skuCode
                  };
                  e.salePrice > 0 ? S = t : D = t
                }
              })), c.tUtil.pushEvent("book2-baodi-tijiaoorder-show", this.getBdEventData({
                FreeButton: D,
                PayButton: S
              })));
            case 15:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), n.updateFooterButton = function(e) {
        var t = this.data,
          a = t.footerButton,
          r = t.advanceList,
          i = [];
        if (2 == (a = a || []).length || 1 == a.length && a[0].checkAdvance) {
          var n = (r || []).filter((function(e) {
            return e.checked
          }))[0];
          n && n.salePrice > 0 ? (n.checkAdvance = !0, i.push(n)) : this.initFooterButton && (a = this.initFooterButton)
        }
        var o = i.length > 0 ? i : a;
        return o.map((function(t) {
          e.advancePrice = t.salePrice;
          var a = u.getGrabRate(e).value;
          if (t._showText = t.salePrice > 0 ? a + "%成功率 +￥" + t.salePrice : a + "%成功率", b.globalData.train.grabMatchRule) {
            var r = "成功率" + c.tUtil.grabRateTxt(a);
            t._showText = t.salePrice > 0 ? r + " + ￥" + t.salePrice : r
          }
        })), o
      }, n.getBaseGrabRate = r(e().mark((function t() {
        var a, r, i, n, o, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = this.data, r = a.grabInfo, i = a.seatClassCode, e.next = 3, this.apiPost(this.tApi.newGrabSuccessRate, {
                depStationCode: r.depStationCode,
                arrStationCode: r.arrStationCode,
                trainNoList: [r.trainCode],
                seatClass: i
              });
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              (n = e.t0) && n.successRateInfo && (o = n.successRateInfo, s = o[r.trainCode] || .4989, this.setData({
                baseGrabRate: s
              }), this.grabRate());
            case 8:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), n.getAuthorize = r(e().mark((function t() {
        var a, r, n, o, s, c, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = this.data.payMethodData, e.next = 3, this.apiPost(this.tApi.getPayAuthorize);
            case 3:
              if (e.t0 = e.sent, e.t0) {
                e.next = 6;
                break
              }
              e.t0 = {};
            case 6:
              r = e.t0, n = r.data, o = r.code, s = r.mainTitle, c = r.subText, 1 == o && n && n.contractStatus && (u = i({
                isShow: !0,
                canShow: !0
              }, n, {
                mainTitle: s,
                subText: c,
                checkNoSecretPay: !0
              }), this.setData({
                payMethodData: Object.assign({}, a, u)
              }), this.getPriceDetail());
            case 9:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), n.vaildAuthorize = function() {
        var t = r(e().mark((function t(a) {
          var r, i, n, o;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (r = a.detail.backCall, "error" != a.detail.type) {
                  e.next = 6;
                  break
                }
                return this.setData({
                  "payMethodData.checkNoSecretPay": !1
                }), r && r(!1), this.getPriceDetail(), e.abrupt("return");
              case 6:
                return i = this.data.payMethodData, e.next = 9, this.apiPost(this.tApi.getPayAuthorize);
              case 9:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 12;
                  break
                }
                e.t0 = {};
              case 12:
                n = e.t0, o = (o = n.data) || {}, this.setData({
                  payMethodData: Object.assign({}, i, {
                    checkNoSecretPay: 3 == o.contractStatus,
                    contractStatus: o.contractStatus,
                    contractUrl: o.contractUrl,
                    contractTime: wx.tcDate(new Date).format("YYYY-MM-DD HH:mm:ss")
                  })
                }), r && r(3 == o.contractStatus), this.getPriceDetail();
              case 18:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function(e) {
          return t.apply(this, arguments)
        }
      }(), n.getBusServiceFee = function() {
        var e = this,
          t = this.data.guaranteeInfo,
          a = t.baseScheduleInfo,
          r = t._type,
          n = t.otherScheduleInfo;
        if ("bus" == r) {
          var o = i({}, a, {
            refId: "1769442624"
          });
          this.apiPost(this.tApi.getBusServiceFee, o).then((function(t) {
            if (t && t.compressData) {
              t.salePrice = parseFloat(t.salePrice || 0);
              var a = {
                skuData: t
              };
              n && (a["guaranteeInfo.otherScheduleInfo.serviceFee"] = t.salePrice), e.setData(a), e.getPriceDetail()
            }
          }))
        }
      }, n.getBusCoupons = function() {
        var e = this,
          t = this.data.guaranteeInfo,
          a = t.baseScheduleInfo,
          r = t.otherScheduleInfo,
          i = a.ticketPrice * this.data.passengerList.length,
          n = {
            projectNo: "BUSTICKET",
            phone: (this.data.contactData || {}).phoneNum || "",
            busOrderInfo: {
              dptStationName: a.dptStation,
              arrStationName: a.arrStation,
              coachNo: a.coachNo,
              coachType: a.coachType,
              dptStationId: a.dptStationId,
              arrStationId: a.arrStationId,
              dptCityId: a.dptCityId,
              dptCityName: a.dptCityName,
              arrCityId: a.arrCityId,
              arrCityName: a.arrCityName,
              dptDateTime: a.dptDateTime,
              ticketPrice: a.ticketPrice,
              totalTicketAmount: i,
              totalServiceFee: r.serviceFee,
              ticketType: 0,
              supplierId: a.supplierId,
              supplierCode: a.supplierCode,
              skuCodes: [],
              refid: this.data.gRefid
            }
          },
          o = {
            url: this.tApi.guaranteeBusCoupons,
            params: n
          };
        this.$ajax(o).then((function(t) {
          if (t) {
            var a = t.goodsInfo || [],
              r = {
                noUse: !1,
                checked: !1,
                couponPrice: 0,
                canUse: !1
              },
              i = a.map((function(e) {
                return e.errInfo && e.errInfo.length ? (e.errMsg = e.errInfo[0].errMsg, e.canUse = !1) : e.canUse = !0, e.canUse && (r.canUse = !0), {
                  canUse: e.canUse,
                  cardCode: e.voucherCode,
                  checked: !1,
                  goodsType: e.goodsType,
                  price: parseFloat(e.price || 0),
                  useRuleSketch: e.useRuleSketch || "",
                  typeName: e.typeName || "",
                  endTime: wx.tcDate(e.endTime).format("YYYY年MM月DD日") || ""
                }
              }));
            if (i && i.length) i.findIndex((function(e) {
              return e.canUse
            })) > -1 && (r.canUse = !0);
            e.setData({
              busVouchers: i,
              busVoucherData: r
            }), e.getPriceDetail()
          }
        }))
      }, n.getCoupons = wx.tcUtil.debounce((function() {
        var e = this,
          t = this.data,
          a = t.guaranteeInfo,
          r = t.grabInfo,
          i = t.passengerList,
          n = t.contactData,
          o = t.seatClassCode,
          s = t.grabMinSeatPrice;
        if (r.trainCode) {
          if (i.length) {
            "bus" == a._type && this.getBusCoupons();
            var u = 0,
              h = i.map((function(e) {
                var t = s.price || 0;
                return u += t, {
                  passengerId: "",
                  firstName: "",
                  lastName: "",
                  fullName: e.passengerName,
                  gender: e.gender,
                  creditType: l.paerUtil.getCouponCertType(e.creditType),
                  creditNo: e.creditNo,
                  passengerType: e.passengerType,
                  birthday: e.birthday,
                  userPay: t
                }
              })),
              p = (c.userUtil.getTrainUser() || {}).username || "",
              d = {
                projectNo: "TRAIN",
                phone: "",
                trainOrderInfo: {
                  tripType: 0,
                  recType: 4,
                  userPayTotal: u || 2,
                  contactInfo: {
                    name: "",
                    phone: n.phoneNum,
                    accountType: 2,
                    accountName: p
                  },
                  passengerInfo: h,
                  growBusiness: [],
                  segmentInfo: [{
                    segmentIndex: 1,
                    trainType: r.type,
                    seatType: o,
                    trainNo: r.trainNo,
                    trainCode: r.trainCode,
                    departureCode: r.depStationCode,
                    arrivalCode: r.arrStationCode,
                    departureTime: r.depDate + " " + r.depTime + ":00",
                    arrivalTime: r.arrDate + " " + r.arrTime + ":00",
                    startStationCode: r.startStationCode,
                    endStationCode: r.endStationCode,
                    startTime: "",
                    endTime: ""
                  }]
                }
              },
              g = (getApp().globalData || {}).scene;
            d.trainOrderInfo.wxappScene = g;
            var f = {
              url: this.tApi.guaranteeCoupons,
              params: d
            };
            this.$ajax(f).then((function(t) {
              var a = (t || {}).data || {},
                r = a.success,
                i = a.goodsInfo,
                n = [],
                o = [],
                s = [],
                c = {
                  noUse: !1,
                  checked: !1,
                  couponPrice: 0,
                  canUse: !1,
                  activityNo: ""
                };
              (r && (i && i.forEach((function(e) {
                if ("TRAINVOUCHER" == e.goodsType) {
                  if (e.price = parseFloat(e.price || 0), e.errInfo && e.errInfo.length) {
                    var t = e.errInfo[0] || {};
                    e.errMsg = t.clientErrMsg || t.errMsg || "", e.canUse = !1
                  } else e.canUse = !0;
                  e.checked = !1;
                  var a = wx.tcDate(e.startTime),
                    r = wx.tcDate(e.endTime);
                  e.diffDays = r.diff(a, "day"), e.price = parseFloat(e.price), e.canUse ? o.push(e) : s.push(e)
                }
              })), n = [].concat(o, s)), n && n.length) && (n.findIndex((function(e) {
                return e.canUse
              })) > -1 && (c.canUse = !0));
              e.setData({
                trainVouchers: n,
                voucherData: c
              }), e.getPriceDetail()
            }))
          }
        }
      }), 200), n.grabBackupTrain = function() {
        var e = this,
          t = this.data.seatClassCode;
        this.setData({
          grabTrainList: []
        });
        var a = this.options.trainId,
          r = {
            url: this.tApi.grabBackupTrain,
            params: {
              trainId: a,
              seatClass: t,
              scene: 2,
              exceptTrainIds: []
            }
          };
        return new Promise((function(t, a) {
          e.$ajax(r).then((function(a) {
            var r = a || {},
              i = r.guaranteeBackupSchemas,
              n = r.trainMap;
            if (i && i.length) {
              var o = p.getOptionTrainList({
                trainSchemaList: i,
                trainMap: n,
                type: "guarantee"
              });
              e.setData({
                grabTrainList: o
              }, (function() {
                t("grabBackupTrain done")
              }))
            } else t("grabBackupTrain fail")
          }))
        }))
      }, n.getGrabEndTime = r(e().mark((function t() {
        var a, r, i, n, o, s, c, u, h;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!this.data.isGrabing) {
                e.next = 7;
                break
              }
              if (this.data.grabInfo.gmtGrabEnd && this.setData({
                  grabRealEndTime: {
                    showEndTime: wx.tcDate(this.data.grabInfo.gmtGrabEnd).format("M月D日 HH:mm")
                  }
                }), this.endTimeConfig) {
                e.next = 6;
                break
              }
              return e.next = 5, this.getEndTimeConfig();
            case 5:
              this.endTimeConfig = e.sent;
            case 6:
              return e.abrupt("return");
            case 7:
              if (this.endTimeConfig) {
                e.next = 11;
                break
              }
              return e.next = 10, this.getEndTimeConfig();
            case 10:
              this.endTimeConfig = e.sent;
            case 11:
              a = this.data, r = a.grabInfo, i = a.grabTrainList, n = a.guaranteeInfo, o = new Date(r.depDate.replace(/-/g, "/") + " " + r.depTime).getTime(), i && i.length && i.forEach((function(e) {
                if (e.checked) {
                  var t = new Date(e.depDate.replace(/-/g, "/") + " " + e.depTime).getTime();
                  t > o && (o = t)
                }
              })), s = o, 120, "bus" == n._type && (u = n.baseScheduleInfo, h = u.dptDateTime, o > h && (s = h)), c = this.endTimeConfig.busGuaranteeGrabEndTime || 120, s -= 60 * c * 1e3, this.setData({
                grabRealEndTime: {
                  minute: c,
                  showEndTime: wx.tcDate(s).format("M月D日 HH:mm"),
                  endTime: wx.tcDate(s).format("YYYY-MM-DD HH:mm")
                }
              });
            case 20:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), n.getEndTimeConfig = function() {
        return this.apiPost(this.tApi.getConfiguration, {
          key: "GuaranteeGrabEndTime"
        }).then((function(e) {
          return ((e || {}).iTrainConfig || {}).GuaranteeGrabEndTime || {}
        }))
      }, n.grabMaxSeatPrice = function() {
        var e = this.data,
          t = e.grabInfo,
          a = e.seatClassCode,
          r = e.grabTrainList,
          i = [a],
          n = p.getMaxSeatPrice({
            maxSeatClass: i,
            trainInfoList: [t],
            trainList: r
          });
        this.setData({
          grabMaxSeatPrice: n
        })
      }, n.grabMinSeatPrice = function() {
        var e = this.data,
          t = e.grabInfo,
          a = e.seatClassCode,
          r = e.grabTrainList,
          i = [a],
          n = p.getMinSeatPrice({
            maxSeatClass: i,
            trainInfoList: [t],
            trainList: r
          });
        this.setData({
          grabMinSeatPrice: n
        })
      }, n.initGrab = function() {
        this.grabRate(), this.grabSeatInfo(), this.getKpMoreConfig()
      }, n.grabRate = function() {
        var e = this.data,
          t = e.advanceList,
          a = e.passengerList,
          r = e.baseGrabRate,
          i = e.grabTrainList,
          n = void 0 === i ? [] : i,
          o = 0;
        if (n && n.length) {
          var s = n.filter((function(e) {
            return e.checked
          })) || [];
          o = s && s.length || 0
        }
        var h = {
            type: "guarantee",
            baseRate: r,
            rateData: {
              passengerLen: a && a.length,
              trainLen: o
            },
            advanceList: t
          },
          p = u.getGrabRate(h),
          d = u.getGrabRate({
            type: "guarantee",
            baseRate: r,
            rateData: {
              passengerLen: a && a.length
            },
            advanceList: t
          }),
          g = this.updateFooterButton(h),
          l = c.tUtil.grabRateTxt(p.value);
        this.setData({
          grabRate: p.value,
          backUpTrainGrabRate: d.value,
          footerButton: g,
          grabRateLevel: l
        })
      }, n.grabSeatInfo = function() {
        var e = this.data.seatChangeList.find((function(e) {
          if (e.checked) {
            var t = e.price;
            return e.seatPrices && Object.values(e.seatPrices).forEach((function(e) {
              e && e.price > t && (t = e.price)
            })), e.itemPrice = t, e
          }
        }));
        this.setData({
          grabSeatInfo: e || {}
        })
      }, n.showPayMethodModal = function() {
        this.payMethodPop = this.selectComponent("#payMethodPop"), this.payMethodPop.setConfig({
          title: "请选择支付方式"
        }).show()
      }, n.openPayTips = function() {
        var e = this.data.payMethodData,
          t = e.mainTitle,
          a = e.subText;
        if (t && a) {
          var r = this.selectComponent("#payQuestionPop");
          r && r.setConfig({
            title: t
          }).show()
        }
      }, n.checkPayMethodEv = function(e) {
        var t = e.currentTarget.dataset.type;
        this.setData({
          "payMethodData.checkNoSecretPay": "MM" == t
        }), this.payMethodPop.hide(), this.getPriceDetail()
      }, n.checkLimitAmount = function() {
        var e = this.data.priceDetail.trainTotalPrice,
          t = this.data.payMethodData;
        t.canShow && (e > t.limitAmount ? t.isShow && this.setData({
          payMethodData: Object.assign({}, t, {
            disabled: !0,
            isShow: !1,
            checkNoSecretPay: !1
          })
        }) : t.isShow || this.setData({
          payMethodData: Object.assign({}, t, {
            disabled: !1,
            isShow: !0,
            checkNoSecretPay: !0
          })
        }))
      }, n.parseMoney = function(e) {
        return "number" == typeof e && (e = Number(e.toFixed(2))), e
      }, n.getNoTrainPriceDetail = function() {
        var e = this.data,
          t = e.guaranteeInfo,
          a = e.passengerList,
          r = e.busVoucherData,
          i = {
            totalPrice: 0,
            passengerLen: a.length
          },
          n = 0;
        if ("bus" == t._type) {
          i.busVoucherData = r;
          var o = t.baseScheduleInfo,
            s = t.otherScheduleInfo,
            c = o.ticketPrice * a.length,
            u = s.serviceFee * a.length;
          a.length && r && r.couponPrice && (i.totalPrice -= r.couponPrice, n += r.couponPrice), i.totalPrice = i.totalPrice + c + u
        }
        i.voucherTotalPrice = this.parseMoney(n), i.totalPrice = this.parseMoney(i.totalPrice), this.setData({
          priceDetail: i
        })
      }, n.getPriceDetail = function() {
        if (this.data.isGrabing) this.getNoTrainPriceDetail();
        else {
          var e = this.data,
            t = e.grabInfo,
            a = e.guaranteeInfo,
            r = e.passengerList,
            i = e.advanceList,
            n = e.grabMaxSeatPrice,
            o = e.voucherData,
            s = e.busVoucherData,
            c = e.payMethodData,
            u = d.getGuaranteeDetail({
              grabInfo: t,
              guaranteeInfo: a,
              maxSeatPrice: n,
              passengerList: r,
              advanceList: i || [],
              voucherData: o
            });
          u.trainTotalPrice = this.parseMoney(u.totalPrice);
          var h = 0;
          if (!c.checkNoSecretPay && r.length && o && o.couponPrice && (h += o.couponPrice), "bus" == a._type) {
            u.busVoucherData = s;
            var p = a.baseScheduleInfo,
              g = a.otherScheduleInfo,
              l = p.ticketPrice * r.length,
              f = g.serviceFee * r.length;
            r.length && s && s.couponPrice && (u.totalPrice -= s.couponPrice, h += s.couponPrice), u.totalPrice = u.totalPrice + l + f, c.checkNoSecretPay && (u.totalPrice -= u.trainTotalPrice)
          }
          u.voucherTotalPrice = this.parseMoney(h), u.totalPrice = this.parseMoney(u.totalPrice), this.setData({
            priceDetail: u
          }), this.checkLimitAmount()
        }
      }, n.showExplain = function() {
        c.tUtil.pushEvent("book2-baodi-goupiaoinfo"), this.selectComponent("#grabGuaranteeTopTipNew").setConfig({
          isCardLayout: !0,
          buttons: [{
            txt: "我知道了"
          }]
        }).show()
      }, n.goBdTrainList = function() {
        c.tUtil.pushEvent("book2-baodi-G-beixuan", "T");
        var e = this.data,
          t = e.grabTrainList,
          a = (e.grabRate, e.backUpTrainGrabRate),
          r = e.baseGrabRate;
        c.tUtil.setStorage("train_grabGuarantee_grabTrainList", t), c.tUtil.setStorage("train_grabGuarantee_grabRate", a);
        var i = this.trainMaxNumCfg || 7;
        wx.navigateTo({
          url: "/page/mergeTrain/baodi/grabBdpTrainList/grabBdpTrainList?baseGrabRate=" + r + "&backupMaxNum=" + i
        })
      }, n.updateAdvanceList = function(e) {
        var t = this,
          a = e.detail.advanceList,
          r = a.find((function(e) {
            return e.checked
          })) || {};
        this.setData({
          advanceList: a,
          grabAdvanceChecked: r
        }, (function() {
          t.getPriceDetail(), t.grabRate()
        }))
      }, n.togglePriceDetailLayer = function(e) {
        var t = this;
        this.priceDetailPop = this.selectComponent("#priceDetailPop"), this.priceDetailPop.setConfig({
          zIndex: 99,
          showCloseBtn: !1,
          closeFn: function() {
            t.setData({
              showDetail: !1
            })
          }
        }), e.detail ? this.priceDetailPop.showPopMasker() : this.priceDetailPop.hidePopMasker()
      }, n.openVoucherLayer = function(e) {
        c.tUtil.pushEvent("book2-baodi-youhui", "T"), this.voucherPop = this.selectComponent("#voucherPop");
        this.voucherPop.setConfig({
          isCardLayout: !0,
          title: "同程优惠"
        }), this.voucherPop.showPopMasker()
      }, n.openBusVoucherLayer = function(e) {
        c.tUtil.pushEvent("book2-baodi-youhui", "B"), this.busVoucherPop = this.selectComponent("#busVoucherPop"), this.busVoucherPop.setConfig({
          isCardLayout: !0,
          title: "汽车票代金券"
        }), this.busVoucherPop.showPopMasker()
      }, n.updateBusCoupon = function(e) {
        var t = e.detail,
          a = t.noUse,
          r = t.trainVouchers;
        if (this.busVoucherPop = this.selectComponent("#busVoucherPop"), this.busVoucherPop.hidePopMasker(), r && r.length) {
          var n = {
              noUse: a,
              checked: !1,
              couponPrice: 0,
              name: "",
              code: "",
              goodsType: ""
            },
            o = r.find((function(e) {
              return e.checked
            }));
          o && Object.assign(n, {
            checked: !0,
            couponPrice: o.price,
            name: o.typeName,
            code: o.cardCode,
            goodsType: o.goodsType
          }), this.setData({
            busVoucherData: i({}, this.data.busVoucherData, n)
          }), this.getPriceDetail()
        }
      }, n.updateCoupon = function(e) {
        var t = e.detail,
          a = t.noUse,
          r = t.trainVouchers;
        if (this.voucherPop = this.selectComponent("#voucherPop"), this.voucherPop.hidePopMasker(), r && r.length) {
          var n = {
              noUse: a,
              checked: !1,
              couponPrice: 0,
              name: "",
              code: ""
            },
            o = r.find((function(e) {
              return e.checked
            }));
          o && (n.checked = !0, n.couponPrice = o.price, n.name = o.typeName, n.code = o.voucherCode), this.setData({
            voucherData: i({}, this.data.voucherData, n)
          }), this.getPriceDetail()
        }
      }, n.getPassengerParams = function() {
        var e = this.data,
          t = e.grabInfo,
          a = e.seatClassCode,
          r = h.SEAT_CLASS_CODES;
        return {
          mainDate: t.depDate,
          mainSeat: r[a],
          backDate: [],
          backSeat: []
        }
      }, n.workTime = function() {
        var e = this,
          t = {
            url: this.tApi.getWorkTime,
            type: "GET"
          };
        this.$ajax(t).then((function(t) {
          t && e.setData({
            isWorkTime: t.IsWorkTime
          })
        }))
      }, n.goPassengerListPage = function() {
        this.needGoPassengerListPage = !0
      }, n.getKpMoreConfig = function() {
        var e = this.trainStore.getStore("kpMoreConfig") || {};
        e && e.num && this.setData({
          kpMoreConfig: e
        })
      }, n.unCheckGrabTrainList = function(e) {
        var t = this,
          a = e.detail,
          r = a.trainLen;
        0 > r && (r = 0), a.unCheckList.map((function(e) {
          var a = t.data.grabTrainList.find((function(t) {
            return t.id == e
          }));
          a && (a.checked = !1)
        }));
        var i = this.data.grabRate / 100 || .4989,
          n = (100 * (i + u.calcTrain({
            baseRate: i,
            rateData: {
              trainLen: r
            }
          }))).toFixed(1);
        c.tUtil.setStorage("train_grabBackupList_grabGuarantee", !0), c.tUtil.setStorage("train_grabGuarantee_grabTrainList", this.data.grabTrainList), c.tUtil.setStorage("train_grabGuarantee_grabRate", n), this.pageOnShow()
      }, n.pageOnShow = function() {
        var e = this;
        if (c.tUtil.getStorage("train_grabBackupList_grabGuarantee")) {
          var t = c.tUtil.getStorage("train_grabGuarantee_grabTrainList"),
            a = c.tUtil.getStorage("train_grabGuarantee_grabRate");
          b.globalData.train.grabMatchRule && (this.data.grabRateLevel = c.tUtil.grabRateTxt(a.value)), c.tUtil.setStorage("train_grabBackupList_grabGuarantee", !1), this.setData({
            grabTrainList: t,
            grabRate: a,
            grabRateLevel: this.data.grabRateLevel
          }, (function() {
            e.grabMinSeatPrice(), e.grabMaxSeatPrice(), e.getCoupons(), e.getGrabEndTime(), e.grabRate()
          }))
        }
        var r = this.selectComponent("#contactmodel");
        r && (this.contactInfo = r, this.isGoSignNoSecretPay || r.refresh()), this.isGoSignNoSecretPay = !1, this.needGoPassengerListPage && (this.needGoPassengerListPage = !1, r && r.jumpList()), this.workTime()
      }, n.markGoSign = function() {
        this.isGoSignNoSecretPay = !0
      }, n.contactAttached = function() {
        this.contactInfo = this.selectComponent("#contactmodel")
      }, n.getShowCardNo = function(e) {
        if ((e = (e || "") + "").length < 5) return e;
        for (var t = "", a = e.length - 4, r = 0; a > r; r++) t += "*";
        return e.replace(/^(.{2}).*(.{2})$/, "$1" + t + "$2")
      }, n.passengerChange = function(e) {
        if (!this.options.soleKey || 1 == this.options.isBook) {
          this.contactInfo || (this.contactInfo = this.selectComponent("#contactmodel"));
          var t = e.detail,
            a = t.passengerList,
            r = t.phone,
            i = [];
          a && a.length && (i = a.map((function(e) {
            return {
              nation: e.nationality || "中国",
              nationCode: e.nationalityCode || "CN",
              gmtCreditValidate: e.certActiveTimeStr || "1900-01-01",
              creditNo: e.cardNo,
              areaCode: "86",
              linkPhone: e.contactPhone,
              birthday: e.birthday,
              passengerName: e.name,
              passengerType: e.buyType,
              publicId: e.Lid || "",
              gender: e.sex,
              showCertType: e.cardTypeCn,
              isOwner: e.IsAccountOwner,
              creditType: "" + e.cardType,
              age: e.age,
              is12306: e.is12306,
              selfAccount: e.is12306 && 1 == e.IsAccountOwner,
              checkState: "" + e.checkStatus || ""
            }
          })));
          var n = {
            passengerList: i,
            voucherData: {
              noUse: !1,
              checked: !1,
              couponPrice: 0,
              canUse: !1,
              activityNo: "",
              name: "",
              code: ""
            },
            trainVouchers: [],
            busVouchers: [],
            busVoucherData: {}
          };
          n.contactData = {
            phoneNum: r || ""
          }, this.setData(n), this.passengerLen != i.length && (this.passengerLen = i.length, this.grabRate()), this.getCoupons(), this.getPriceDetail()
        }
      }, n.getAllNeedParams = function() {
        return {
          depDate: (this.data.grabInfo || {}).depDate
        }
      }, n.goBusTip = function() {
        c.tUtil.pushEvent("book2-baodi-B-goupiaoinfo", "B");
        var e = this.data.guaranteeInfo || {};
        wx.navigateTo({
          url: "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent("https://wx.17u.cn/busfwx/wechat/ticketnotice/refundAndChange?category=BUS&tabTag=3&routeId=" + (e.planId || ""))
        })
      }, n.getBdEventData = function(e) {
        var t = this.data,
          a = t.grabSeatInfo,
          r = t.guaranteeInfo || {},
          i = t.grabInfo || {},
          n = {};
        if ("bus" == r._type) {
          var o = r.baseScheduleInfo,
            s = r.otherScheduleInfo;
          n = {
            type: "B",
            from: o.dptStation,
            to: o.arrStation,
            depDateTime: o.dptDate + " " + o.dptTime,
            arrDateTime: o.arvDateTime || "",
            runtime: s.runTime || "",
            coachNo: o.coachNo,
            price: o.ticketPrice
          }
        }
        var c = {
          traceid: r._traceId,
          grabInfo: {
            type: "T",
            from: i.depStationName,
            to: i.arrStationName,
            depDateTime: i.depDate + " " + i.depTime,
            trainCode: i.trainCode,
            isNoSecretPay: !!this.data.payMethodData.checkNoSecretPay,
            arrDateTime: i.arrDate + " " + i.arrTime,
            runtime: i.runTimeMin,
            seat: a.seatClassName,
            price: a.itemPrice
          },
          plan: n
        };
        return e && Object.assign(c, e), c
      }, n.submitPoint = function(e) {
        var t = (e.detail || {}).sku,
          a = null;
        if (t) {
          var r = {
            shelfcode: t._shelfCode,
            categoryType: t.categoryType,
            spucode: t.spuCode,
            skucode: t.skuCode
          };
          a = t.salePrice > 0 ? {
            PayButton: r
          } : {
            FreeButton: r
          }
        }
        c.tUtil.pushEvent("book2-baodi-tijiaoorder", this.getBdEventData(a))
      }, n.submitPoint1 = function(e) {
        if (1 == this.options.pageFrom) {
          var t = (e.detail || {}).orderid,
            a = this.data.guaranteeInfo || {},
            r = "";
          if ("bus" == a._type) r = (a || {}).baseScheduleInfo.scheduleId || "";
          c.tUtil.pushEvent("book2-baodi-ordersuccess", {
            traceid: a._traceId,
            planid: r,
            orderid: t,
            requestid: a.requestid || "",
            position: a.position || 0
          })
        }
      }, n.eventPoint = function() {
        c.tUtil.pushEvent("book2-baodi-pageshow", this.getBdEventData())
      }, n.jsonToQueryString = function(e) {
        return "?" + Object.keys(e).map((function(t) {
          return t + "=" + e[t]
        })).join("&")
      }, n
    }
    return function(e, a) {
      if ("function" != typeof a && null !== a) throw new TypeError("Super expression must either be null or a function, not " + t(a));
      e.prototype = Object.create(a && a.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(e, a) : e.__proto__ = a)
    }(s, (0, o.mix)(o.BasePage)), n(s, [{
      key: "onShow",
      value: function() {
        this.pageOnShow()
      }
    }, {
      key: "onReady",
      value: function() {}
    }, {
      key: "onUnload",
      value: function() {}
    }, {
      key: "onHide",
      value: function() {}
    }]), s
  }();
(0, s.tPage)(new m);