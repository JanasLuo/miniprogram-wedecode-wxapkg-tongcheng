require("../../../../@babel/runtime/helpers/Objectvalues"), require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function o(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function o(i, n) {
        try {
          var s = t[i](n),
            r = s.value
        } catch (e) {
          return void a(e)
        }
        return s.done ? void e(r) : Promise.resolve(r).then((function(e) {
          o("next", e)
        }), (function(e) {
          o("throw", e)
        }))
      }("next")
    }))
  }
}
var n, s = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var o in a) Object.prototype.hasOwnProperty.call(a, o) && (e[o] = a[o])
    }
    return e
  },
  u = a(require("../../../mergeTraincommon/new/script/reqService")),
  l = require("../../../mergeTraincommon/new/script/api"),
  c = require("../../../mergeTraincommon/new/script/base.js"),
  d = a(require("../../../mergeTraincommon/script/tUtil.js")),
  h = require("../../../mergeTraincommon/new/store/store"),
  g = require("../../../mergeTraincommon/new/model/passenger/index"),
  f = require("./../newVerify"),
  p = require("../../../mergeTraincommon/new/script/shuntSet"),
  m = require("../../../mergeTraincommon/new/script/enum"),
  v = require("../../../mergeTraincommon/new/script/masterFlow"),
  y = require("../../../mergeTraincommon/script/user.js"),
  b = require("../../../traincommon/script/sign.js"),
  w = require("../helper.js"),
  C = 0,
  k = require("../../../traincommon/script/tCom.js"),
  x = require("../../../traincommon/script/validator.js"),
  P = (require("../../../../util/regenerator-runtime.js"), getApp()),
  T = require("../../../mergeTraincommon/script/codeVerify"),
  S = "homeLoginReduceAct",
  L = "loginActionReductionInfo",
  D = {},
  E = !1,
  N = !1;
Page({
  data: {
    isZrqp: "",
    zrqpScene: 1,
    loveCare: !1,
    navbar: {
      title: "登录12306",
      image: "/image/Back.white.svg",
      background: "#06C584",
      color: "#FFFFFF"
    },
    grabForceLogin: 0,
    showPswd: !1,
    userName: "",
    pswd: "",
    history: [],
    isIphoneX: wx.tcValidate.isIPhoneX(),
    isAgreement: !1,
    isNewXList: !1,
    userNameFocus: !1,
    passwordFocus: !1,
    isRefundLoginError: !1,
    isChangeLoginError: !1,
    isPswError: !1,
    newFreeAcc: {},
    loginFailConfig: {
      cancelText: "去注册",
      confirmText: "重新登录"
    },
    idVerify1429Config: {
      cancelText: "暂不核验",
      confirmText: "立即核验"
    },
    logined: 0,
    kp: null,
    openKp: 0,
    noVerify12306: null,
    showHistoryBottom: !0,
    isShowInvitaion: !1,
    invitaionConfig: {},
    trainData: null,
    merchant: "",
    pageNameCode: "4",
    isShowHXKP: !1,
    req12306ListFail: !1,
    loginStyle: !1,
    sceneValue: {},
    currencyShelf: null,
    crossCountryType: 0,
    hxBackShelf: null,
    hxshelfUUid: "",
    preferentialInfo: {
      show: !1,
      currReduceAmount: 0,
      nextReduceAmount: 0,
      integral: 0,
      integralAmount: 0,
      mileage: 0,
      mileageAmount: 0,
      btnTip: "",
      hasReduceAct: !1,
      reduceActCode: "",
      actTitle: "",
      actInfo: ""
    },
    unPrefInfoBtnTip: "",
    transferType: "",
    loginCarUI: !1,
    hxCarRecommandArgs: {
      ab: "Z",
      depStationCode: "",
      arrStationCode: "",
      depDate: "",
      loadUseCar: !1
    }
  },
  dataTemp: {
    timers: 0,
    serialId: ""
  },
  extPageArgs: {},
  onLoad: function(t) {
    var a = this;
    return i(e().mark((function o() {
      var i, n, s, r, c, g, f, m, v, b, C, x;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a.clearLoginActPromotions(), a.clearLoginPreferentialInfo(), i = P.globalData.train || {}, (n = i.extLoginPageArgs) ? (a.extPageArgs = n, delete i.extLoginPageArgs) : a.extPageArgs = {}, a.loadPreferentialGuid(), a._isNewUser = i.isNewUser, a._isCommuteUser = i._userFlag, e.next = 10, a.getRelationList(t);
          case 10:
            return s = e.sent, r = "", s && s.length && (r = s[0] && s[0].userName, a.setData({
              history: s || []
            })), ((getApp().globalData || {}).train || {}).hxKyfwShelf && (getApp().globalData.train.hxKyfwShelf = null), a.setLoginPoint("show"), P.globalData.train.loginPageArgs = d.default.toUrlArgs(t), e.next = 18, a.getUnionIdAbTestFun();
          case 18:
            if ("hx" == t.hxFrom && "passengerlist" != t.from && "prebook" != t.bookType && a.getBackShelf(), t.noVerify12306 && (a.noVerify12306 = JSON.parse(t.noVerify12306)), t.loginKpEvVal && (a.loginKpEvVal = JSON.parse(t.loginKpEvVal)), t.trainId && "1" != t.isHK && 1 != t.isZrqp && (c = t.trainId, 1 == t.h && (c = decodeURIComponent(t.trainId)), a.trainData = h.trainStore.getStore(c + "_trainDetail"), a.trainData && (a.getShelfSearch(), a.currencyGetShelf(a.trainData, {
                sceneCodes: ["DLFH"],
                shelfType: 3
              }))), 1 == t.isZrqp && 1 != t.hasBuyZrqp && "1" != t.isNewXList && a.getGrabSkuShelf(["12306QPCKDL"], t), g = d.default.getPrevPageUrl(), a.evValue = {
                channel: "hx" == t.hxFrom ? "慧行" : "",
                trafficType: t.trafficType,
                tdName: t.tdName,
                isNewUser: a._isNewUser,
                isCommuteUser: a._isCommuteUser,
                fromPage: g
              }, D = t, "verifyProcess" == t.from && ["1210", "1217"].indexOf(t.verifyFailCode) > -1 || d.default.setStorage(w.login_options_key, t), t.username ? a.setData({
                userName: t.username
              }) : t.historyPassengerlist ? a.setData({
                userName: ""
              }) : r && a.setData({
                userName: r
              }), !s || !s.length) {
              e.next = 59;
              break
            }
            if (d.default.pushEvent("new-12306denglu-duozhanghaoshow", a.evValue), !y.getTrainLogged() || !y.getTrainUser()) {
              e.next = 59;
              break
            }
            f = !0, m = !1, v = void 0, e.prev = 34, b = s[Symbol.iterator]();
          case 36:
            if (f = (C = b.next()).done) {
              e.next = 45;
              break
            }
            if ((x = C.value).userName != y.getTrainUser().username) {
              e.next = 42;
              break
            }
            return a.setData({
              showHistoryBottom: !1
            }), x.cur = !0, e.abrupt("break", 45);
          case 42:
            f = !0, e.next = 36;
            break;
          case 45:
            e.next = 51;
            break;
          case 47:
            e.prev = 47, e.t0 = e.catch(34), m = !0, v = e.t0;
          case 51:
            e.prev = 51, e.prev = 52, !f && b.return && b.return();
          case 54:
            if (e.prev = 54, !m) {
              e.next = 57;
              break
            }
            throw v;
          case 57:
            return e.finish(54);
          case 58:
            return e.finish(51);
          case 59:
            return a.setData({
              btnTxt: t.btnTxt || "",
              isZrqp: t.isZrqp || "",
              loveCare: (P.globalData.train || {}).isCareMode || !1,
              req12306ListFail: "1" == t.req12306ListFail,
              isPswError: t.isPswError || !1,
              isNewXList: "1" == t.isNewXList,
              discount: t.discount || 0,
              ref: t.ref,
              from: t.from,
              transferType: t.transferType,
              hxFrom: t.hxFrom,
              isShowHXKP: !(1 == t.hideKP || "1" != t.req12306ListFail && "1" == t.historyPassengerlist || "hx" != t.hxFrom || "true" == t.multiFlag || "12306split" == t.bookType && t.routeIndex > 1),
              trafficType: t.trafficType || "",
              tdName: t.tdName || "",
              hxBookType: t.bookType,
              grabForceLogin: t.grabForceLogin || 0,
              noVerify12306: a.noVerify12306,
              crossCountryType: t.crossCountryType ? +t.crossCountryType : 0
            }), d.default.getMiniAppTipsData(), a.agreementCheckbox = a.selectComponent("#agreementCheckbox"), d.default.pageEvent(), a.data.history.length && d.default.pushEvent("wx-std12306denlguduozhanghao-show", a.evValue), k.onCurrPageEvent("showLoginFail", (function() {
              a.setData({
                showLoginFail: !0
              }), d.default.pushEvent("denglushoujihaoweiheyantishi-show", a.evValue)
            })), k.onCurrPageEvent("showPassError", (function() {
              a.showPassErrorModal();
              var e = a.data.pswd || "";
              /\*/.test(e) && a.setData({
                pswd: ""
              }), d.default.pushEvent("denglumimacuowutishi-show", a.evValue)
            })), u.default.apiPost(l.apiList.getConfiguration, {
              key: "InviteFriendOrderConfig"
            }).then((function(e) {
              var t = {};
              if (e && e.iTrainConfig && e.iTrainConfig.InviteFriendOrderConfig) {
                var o = e.iTrainConfig.InviteFriendOrderConfig;
                t = {
                  btnText: o.buttonText,
                  title: o.title,
                  subTitle: o.subTitle,
                  tags: o.label || [],
                  isNewUser: a.options.isNewUser,
                  commuteUser: a.options.commuteUser
                }
              }
              a.setData({
                invitaionConfig: t
              })
            })), "1" == t.isRefundLoginError && (a.setData({
              isRefundLoginError: !0
            }), a.dataTemp.serialId = t.serialId, d.default.pushEvent("tpsb319-yindao-show", a.evValue)), "1" == t.isChangeLoginError && (a.setData({
              isChangeLoginError: !0
            }), a.dataTemp.serialId = t.serialId, d.default.pushEvent("gqsb319-yindao-show", a.evValue)), ("refund" === t.ref || "change" === t.ref) && d.default.pushEvent("zgtuigai-ddxqdengluye-show", "refund" === t.ref ? "0" : "1"), "my12306" == t.from && 1 == t.exitAccount && y.logoutTrainUser(1), "my12306" == t.from && 1 == t.changePhone && t.newPhone && (P.globalData.train.autoLoginInfo = {
              account: t.login12306Account || t.newPhone,
              pwd: t.pwdFromMy12306 || "**********",
              regRequestId: "",
              fromMy12306ChangePhone: "1",
              noTrigger: !1,
              pageSource: 1
            }), "refundShare" == t.from && t.merchant && a.setData({
              merchant: t.merchant
            }), E = !1, a.getInvitationConfig(), a.passErrorAbFn(), "verifyProcess" == t.from && "1217" == t.verifyFailCode && a.forgetPswd(), a.data.isShowHXKP || ("trainDetail" == a.options.from && a.trackValue && (a.trackValue.options = a.options), d.default.pushEvent("new-12306denglu-show", a.trackValue)), e.next = 80, p.shuntSet.getAbs(["LoginPageCarAB"]);
          case 80:
            a.getConfigAb(), a.handleNewUserCarData(), a.extPageArgs.jumpRegister && a.goRegister();
          case 83:
          case "end":
            return e.stop()
        }
      }), o, a, [
        [34, 47, 51, 59],
        [52, , 54, 58]
      ])
    })))()
  },
  handleNewUserCarData: function() {
    var e = this.extPageArgs || {},
      t = e.loadUseCar,
      a = void 0 !== t && t,
      o = e.depStationCode,
      i = e.arrStationCode,
      n = e.depDate,
      s = e.useHxStationCode,
      r = e.hxDepStationCode,
      u = e.hxArrStationCode;
    if (a) {
      var l = p.shuntSet.getSyncValue("LoginPageCarAB"),
        c = ["A", "B"].includes(l);
      c && this.setData({
        loginCarUI: c,
        hxCarRecommandArgs: {
          ab: l,
          loadUseCar: !0,
          depStationCode: s ? r : o,
          arrStationCode: s ? u : i,
          depDate: n
        }
      })
    }
  },
  getInvitationConfig: function() {
    var e = P.globalData.inVitationFriendOrder,
      t = this.options || {},
      a = t.isNewUser;
    if ((1 == t.oldUserLogin || 1 == a || this.data.isNewXList && 1 != this.data.isZrqp) && e && e.tdInfo) {
      var o = !1;
      if (1 != this.data.crossCountryType) {
        o = !0;
        var i = r({}, this.evValue, this.data.sceneValue);
        Object.assign(i, this.getExtEvtValue()), d.default.PEVT(18116, "12306dly-hybgp-show", i)
      }
      this.setData({
        isShowInvitaion: o
      })
    }
  },
  getGrabSkuShelf: function(e, t) {
    var a = d.default.findMuchPageUrlAt(["/grab/book/book"]),
      o = getCurrentPages() || [],
      i = a > -1 ? o[a] : "";
    if (i && i.getTrainData) {
      var n = i.getTrainData(),
        s = n.trainData,
        r = n.grabType,
        u = n.isRecSku;
      s && 1 == u && (this.setData({
        zrqpScene: 2
      }), t.btnTxt = 1 == r ? "预约" : "抢票", this.grabBookIdx = a, this.grabBook = i, this.currencyGetShelf(s, {
        sceneCodes: e
      }))
    }
  },
  getShelfSearch: function() {
    var e = this,
      t = this.trainData,
      a = [],
      o = t.trainAvs,
      i = o;
    this.options.seatClassCode && (i = o.filter((function(t) {
      return t.seatClassCode == e.options.seatClassCode
    }))), i.forEach((function(e) {
      a.push({
        cabinClass: e.seatClassCode,
        cabinPrices: Object.values(e.seatPrices || {}).map((function(e) {
          return {
            cabinCode: e.seatCode,
            seats: e.num,
            price: e.price
          }
        }))
      })
    }));
    var n = {
      businessScope: 50,
      reqSource: 62,
      shelfType: 1,
      tripSegments: [{
        segmentIndex: 1,
        depStationCode: t.depStationCode,
        depTime: t.depDate + " " + t.depTime + ":00",
        arrStationCode: t.arrStationCode,
        arrTime: t.arrDate + " " + t.arrTime + ":00",
        runtime: t.runTimeMin,
        segmentExt: {
          trainNo: t.trainCode,
          trainType: t.type
        },
        cabins: a,
        trainId: t.id,
        carryNo: t.trainCode
      }],
      checkedProducts: this.getCheckedProducts()
    };
    u.default.tRequest({
      url: l.apiList.shelfSearch,
      params: n
    }).then((function(t) {
      if (t && t.success && t.shelfDetails && t.shelfDetails[0] && t.shelfDetails[0].productCategories && t.shelfDetails[0].productCategories[0]) {
        var a = t.shelfDetails[0].productCategories[0],
          o = a.products && a.products[0];
        o && (o._uuid = t.uuid || "", o.isDemo = e.isKpDemo || !1, o.isDemo2 = e.isKpDemo2 || !1, o.shelfCode = t.shelfDetails[0].shelfCode, P.globalData.LoginShelfProduct = o, e.setData({
          openKp: 1
        }, (function() {
          e.selectComponent("#kpTemp").init()
        })))
      }
    }))
  },
  loadPreferentialGuid: function() {
    var t = this;
    return i(e().mark((function a() {
      var n, s, r, u, l, h, g, f, p, m, v, y, b, w, C, k, x, T;
      return e().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            return n = t.extPageArgs, s = t.options || {}, r = s.fromScene, u = n.showPreferentialGuid, l = n.ticketAmount, h = n.incrementAmount, g = n.reductionAmount, f = n.depStationCode, p = n.arrStationCode, m = r === S, v = function() {
              var a = i(e().mark((function a() {
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      if (!m) {
                        e.next = 2;
                        break
                      }
                      return e.abrupt("return", !0);
                    case 2:
                      if (!(u && l > 0)) {
                        e.next = 4;
                        break
                      }
                      return e.abrupt("return", !0);
                    case 4:
                      return e.abrupt("return", !1);
                    case 5:
                    case "end":
                      return e.stop()
                  }
                }), a, t)
              })));
              return function() {
                return a.apply(this, arguments)
              }
            }(), a.next = 8, v();
          case 8:
            if (a.sent) {
              a.next = 10;
              break
            }
            return a.abrupt("return");
          case 10:
            return y = function(e) {
              var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
              return Number(e.toFixed(t || 0))
            }, b = !(h > 0), w = t.data.preferentialInfo, C = 0, g > 0 && (C += Number(g)), k = function() {
              var a = i(e().mark((function a() {
                var i, s, r, u;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return i = h > 0 ? c.tEnum.PromotionQueryScene._12306_LOGIN : c.tEnum.PromotionQueryScene.FREE_12306_LOGIN, e.next = 3, t.queryPromotionList(f, p, i);
                    case 3:
                      s = e.sent, r = s.find((function(e) {
                        return e && e.subsidyPromotionType === c.tEnum.SubsidyPromotionType.LoginSubsidy
                      })), (u = Number(wx.tcUtil.get(r, "mileageBqInfo.valuePrice") || 0)) > 0 && (C += u, w.hasReduceAct = !0, w.reduceActCode = r.code || "", r.remark && (w.actTitle = r.mileageBqInfo.labelName || "活动说明", w.actInfo = r.remark), Object.assign(r, {
                        _isBackLogin: n.isBackLogin || !1,
                        _fromScene: t.options.fromScene || "",
                        _isFreeChannel: b
                      }), t._loginActPromotions = o({}, c.tEnum.SubsidyPromotionType.LoginSubsidy, r));
                    case 7:
                    case "end":
                      return e.stop()
                  }
                }), a, t)
              })));
              return function() {
                return a.apply(this, arguments)
              }
            }(), a.next = 18, k();
          case 18:
            x = {
              ticketIntegral: 5,
              integralAmount: 20,
              incrementMileage: 10,
              mileageAmount: 20
            }, l > 0 && (w.integral = Math.floor(l * x.ticketIntegral), w.integralAmount = y(l / x.integralAmount)), h > 0 && (w.mileage = Math.floor(h * x.incrementMileage), w.mileageAmount = y(h / x.mileageAmount)), T = w.integralAmount + w.mileageAmount, C = y(C), T = y(T), w.show = T > 0, !w.show && C > 0 && (w.show = !0), w.currReduceAmount = C, w.nextReduceAmount = T, w.show && (w.btnTip = "省钱购票", C > 0 && (w.btnTip = "立减" + C + "元"), P.globalData.train.loginPreferentialInfo = w, d.default.pushEvent("12306loginPage_banner", t.getExtEvtValue())), t.setData({
              preferentialInfo: w
            });
          case 30:
          case "end":
            return a.stop()
        }
      }), a, t)
    })))()
  },
  clearLoginActPromotions: function() {
    d.default.removeStorage(L)
  },
  clearLoginPreferentialInfo: function() {
    (P.globalData.train || {}).loginPreferentialInfo && delete P.globalData.train.loginPreferentialInfo
  },
  queryPromotionList: function(t, a, o) {
    var n = this;
    return i(e().mark((function i() {
      var s, r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return t = t || "SHH", a = a || "BJP", e.next = 4, u.default.apiPost(l.apiList.queryPromotionList, {
              targetPromotions: [],
              tools: [c.tEnum.PromotionQueryTool.Tag],
              train: {
                arrStationCode: a,
                depStationCode: t
              },
              scene: o
            });
          case 4:
            return s = e.sent, r = wx.tcUtil.get(s, "promotions") || [], e.abrupt("return", r);
          case 7:
          case "end":
            return e.stop()
        }
      }), i, n)
    })))()
  },
  isNeedContinueBack: function() {
    return !this.isFirstOnShow && (!!this.extPageArgs.jumpRegister && (!this.isAlreadyBack && (this.isAlreadyBack = !0, !d.default.getGlobalTrainData("autoLoginInfo") && (!this._isH5Back && (wx.navigateBack(), !0)))))
  },
  onShow: function() {
    var t = this;
    this.isFirstOnShow = void 0 === this.isFirstOnShow, d.default.getStorage(w.login_btn_code) && this.clearLoginBtnCode(), this.regRequestId = null, setTimeout((function() {
      t.autoLogin()
    }), 80), this.getRegisterPolling(), this.goFacePolling(), this.isNeedContinueBack() || (this.data.isShowInvitaion && y.getTrainLogged() && y.getTrainUser() && this.setData({
      isShowInvitaion: !1
    }), wx.tcUtil.onUserCaptureScreen(i(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            d.default.pushEvent("denglu_jieping", "", "12306登录页截屏监控", "微信火车票");
          case 1:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))))
  },
  onHide: function() {
    wx.tcUtil.offUserCaptureScreen()
  },
  _setData: function(e) {
    d.default.setData(this, e)
  },
  fillAccount: function(e) {
    C = 3, this.setData({
      userName: e
    })
  },
  goFacePolling: function() {
    var e = this;
    if (1 != d.default.getH5PostData("faceVerifyNext")) {
      this._isH5Back = !1;
      var t = d.default.getH5PostData("faceVerifyResult"),
        a = d.default.getH5PostData("goods-shelves-forverify");
      if (t && 1 == t.verifyResult || a && 1 == a.verifyResult) {
        var o = (a || {}).newPhone1433 || "";
        a && a.hideToast || t && t.hideToast ? this.login("h5FaceBack", "", o) : d.default.showToast("安全认证成功，正在为您登录…", (function() {
          e.login("h5FaceBack", "", o)
        }))
      }
      if (a && (this._isH5Back = !0, 1 == a.isKp)) {
        if ("hx" == this.data.hxFrom) return void this.selectComponent("#hxLoginKp").buyKp("verify");
        a.kpRefid && (P.globalData.train._buyKpRefid = a.kpRefid), this.buyKp()
      }
    } else d.default.showToast("认证中，您可继续下单", (function() {
      e.login("forceSucess")
    }))
  },
  getRegisterPolling: function() {
    var e = d.default.getH5PostData("register-h5page-backdata");
    if (e && 1 == e.status) d.default.cleanH5PostData("faceVerifyResult"), d.default.cleanH5PostData("goods-shelves-forverify"), P.globalData.train || (P.globalData.train = {}), P.globalData.train.autoLoginInfo = {
      account: e.account,
      pwd: e.pwd || "**********",
      regRequestId: e.regRequestId,
      noTrigger: e.noTrigger,
      pageSource: e.pageSource
    }, getApp().globalData.wxrefid = 1693523348, D.refid = 1693523348;
    else if (e && "hx" == this.data.hxFrom && 1 == e.isKp) return void this.selectComponent("#hxLoginKp").buyKp("register")
  },
  login: function(e, t, a) {
    var i = this,
      n = "forceSucess" == e,
      s = {};
    "hx" == this.data.hxFrom ? (s.channel = "慧行", s.trafficType = this.data.trafficType || "", s.tdName = this.data.tdName || "") : s.channel = "火车票", d.default.pushEvent("12306-login-click", r({}, this.evValue, this.data.sceneValue, s, this.getExtEvtValue()));
    var u = this.options || {},
      l = this,
      c = this.data.userName,
      h = this.data.pswd;
    a && (c = a, this.setData({
      userName: c
    }));
    var g = d.default.miniAppTipsData.trainBoss.login;
    if (!c || !h) return d.default.showToast(g.completeAccountTip), c ? l.setData({
      passwordFocus: !0
    }) : l.setData({
      userNameFocus: !0
    }), void this.setLoginPoint("clickdenglu", 2);
    if (d.default.pushEvent("12306login-button-click", (this.data.isAgreement ? "勾选" : "未") + "授权"), !this.data.isAgreement) return "4" == this.data.pageNameCode && d.default.pushEvent("12306login-authorizepop-show"), this.showBubble((function(o) {
      1 == o ? (i.login(e, t, a), d.default.pushEvent("12306login-authorizepop-click")) : d.default.pushEvent("12306login-authorizepop-cancel")
    })), d.default.pushEvent("new-12306denglu-clickdenglu", "2_未勾选协议"), void this.setLoginPoint("clickdenglu", 2);
    this.data.isRefundLoginError && d.default.pushEvent("tpsb319-yindao-denglu", this.evValue), this.data.isChangeLoginError && d.default.pushEvent("gqsb319-yindao-denglu", this.evValue);
    var p = {
      type: C,
      username: c,
      password: h,
      fromRefund: "refund" === D.ref,
      fromChange: "change" === D.ref,
      isloading: !0,
      orderSerialId: this.options.serialId || "",
      pageSource: "loginPage"
    };
    this.data.isPswError && (p.type = 5), "1" == D.directFlag && (p.directFlag = 1), N && (p.username = "", p.password = "", N = !1, p.type = 6), this.data.merchant && (p.merchant = {
      disCode: this.data.merchant
    }), D.from && (p.page = D.from), this.data.kp && this.data.kp.isDemo2 && (p._kpDemo = !0), y.newtrainlogin1(p, (function(a, i, s) {
      var m = "success" == a,
        v = l.getExtEvtValue();
      if (d.default.pushEvent("new-12306denglu-request", v), m) d.default.pushEvent("12306loginPage_success", r({}, v, {
        fromScene: u.fromScene
      }));
      else {
        var y = (d.default.getStorage("train_kyfwResultNew") || {}).code || "";
        y && (v.code = y), d.default.pushEvent("12306loginPage_fail", v)
      }
      if (l.data.isNewXList && ("success" == a || "fail" == a)) {
        var b = {
          loginresult: "success" == a ? "成功" : "失败"
        };
        d.default.pushEvent("wx-std12306denlgujieguo", JSON.stringify(b))
      }
      l.autoLoginRecord && (l.autoLoginRecord = !1, d.default.pushEvent("renlianzhaohuimimashezhixinmima-success-denglu", r({}, v, {
        result: "success" == a ? "0" : "1",
        isNewUser: l._isNewUser,
        isCommuteUser: l._isCommuteUser
      }))), l.setLoginPoint("clickdenglu", "success" == a ? 0 : 1);
      var w = 2;
      switch (a) {
        case "success":
          "verifyProcess" == D.from ? (d.default.setStorage("verifyProcessLoginInfo", {
            userName: c,
            pswd: h
          }), l.loginSuccessBack(p)) : n ? l.forceSucessFn(p) : l.data.isRefundLoginError || l.data.isChangeLoginError ? l.loginSuccess(p) : l.loginSuccess(p, t), "h5FaceBack" == e && d.default.pushEvent("h5renlianrenzheng-hxcx-cg", {
            guid: l.guid
          }), "1" == D.needTrigger && k.triggerCurrPageEvent("reLoginBack");
          break;
        case "fail":
          d.default.showToast(g.tryLoginLaterTip);
          break;
        case "noMobile":
          d.default.showToast(g.notGetPhoneTip);
          break;
        case "checkMobile":
          l.showKpModal((function() {
            var e = d.default.getStorage("train_kyfwResultNew");
            if (e) {
              var t = e.mobile || "";
              if ((l.data.isNewXList || "3" == l.options.buyTicketType) && (w = 5), l.verifyComboList = [], !l.data.grabForceLogin && "refund" != D.ref && "change" != D.ref && 5 == w) {
                var a = l.data.kp;
                a && a.isDemo && (a.isKp = 1, l.verifyComboList.push(a))
              }
              var o = l.options.serialId || l.options.grabSerialId || "";
              T.goCheck({
                verifyCode: s.code,
                pcVerifyCode: l.PCstyleVerifyGetCaptchaAbTest && "trainDetail" === D.from ? s.code : "",
                type: 999,
                sceneCode: 1e3,
                scene: 1,
                scene2: "登录",
                username: c,
                phone: t,
                password: h,
                orderSerialId: o,
                supplierId: l.options.supplierId || "",
                project: "hx" == l.options.hxFrom ? 4 : 1,
                trafficType: l.options.trafficType || "",
                tdName: l.options.tdName || "",
                isKpPsDemo: (l.verifyKp || {}).isKpPsDemo || 0
              }, {
                shortChannel: 1,
                shortCode: "",
                shortSource: "login" + (l.data.isNewXList ? "_verLoop_1" : ""),
                handleSceneFlag: "3074e24e736c",
                orderSerialId: o,
                handleData: {
                  orderSerialId: o,
                  "lake:goods-shelves-forverify": "hx" == l.options.hxFrom ? [l.verifyKp] : l.verifyComboList || []
                }
              })
            } else d.default.showToast(g.getAccountFailTip)
          }));
          break;
        case "verifyId":
          var C = "0"; - 2 == i && (C = "1"), l.showIdVerify(i), d.default.pushEvent("shenfenxuheyanyindaorenlianheyan", C);
          break;
        case "newCheckMobile":
          l.showKpModal((function() {
            var e = d.default.getStorage("train_kyfwResultNew");
            if (e) {
              var t = e.mobile || "";
              if (w = {
                  refund: 3,
                  change: 4
                } [D.ref] || (l.data.isNewXList || "3" == l.options.buyTicketType ? 5 : 2), l.verifyComboList = [], !l.data.grabForceLogin && "refund" != D.ref && "change" != D.ref && 5 == w) {
                var a = l.data.kp;
                a && a.isDemo && (a.isKp = 1, l.verifyComboList.push(a))
              }
              if (f.newVerify.isGoNew(s.code)) {
                var i = "hx" == l.options.hxFrom,
                  n = new f.VerifyArgs;
                n.faceVerifyMethod = f.FaceVerifyMethods.LoginIn;
                var r = new f.HandleDataArgs;
                return r.handleSceneFlag = f.HandleSceneFlags.Login, r.handleData = o({}, f.newVerify.goodsShelfKey, i ? [l.verifyKp] : l.verifyComboList || []), l.data.preferentialInfo.show && (r.handleData.loginPrefInfo = l.data.preferentialInfo), n.handleDataArgs = r, n.evtArgs = v, n.password = h, i && (n.project = f.Projects.Hx, n.evtArgs = Object.assign(n.evtArgs || {}, {
                  trafficType: l.options.trafficType || "",
                  tdName: l.options.tdName || ""
                })), n.username = c, n.verifyCode = s.code, n.verifyScene = f.VerifyScenes.Login, n.closedFace = ["A", "B"].includes(P.globalData.train.norenlianheyan) ? 1 : 0, l.PCstyleVerifyGetCaptchaAbTest && "trainDetail" === D.from && (n.supportPC = 1), void f.newVerify.goVerify(n)
              }
              var u = l.options.serialId || l.options.grabSerialId || "",
                p = "";
              "LY0513000907" == s.code && (p = "mobile"), "LY0513000908" == s.code && (p = "face"), T.goCheck({
                verifyCode: s.code,
                pcVerifyCode: l.PCstyleVerifyGetCaptchaAbTest && "trainDetail" === D.from ? s.code : "",
                type: 666,
                verifyType: 1,
                sceneCode: "1000",
                scene: 1,
                scene2: "登录",
                username: c,
                phone: t,
                password: h,
                orderSerialId: u,
                supplierId: l.options.supplierId || "",
                category: p,
                project: "hx" == l.options.hxFrom ? 4 : 1,
                trafficType: l.options.trafficType || "",
                tdName: l.options.tdName || "",
                isKpPsDemo: (l.verifyKp || {}).isKpPsDemo || 0
              }, {
                shortChannel: 1,
                shortCode: "",
                shortSource: "login" + (l.data.isNewXList ? "_verLoop_1" : ""),
                orderSerialId: u,
                handleData: {
                  orderSerialId: u,
                  isLogin1429: !0,
                  type: 0,
                  username: c,
                  password: h,
                  "lake:goods-shelves-forverify": "hx" == l.options.hxFrom ? [l.verifyKp] : l.verifyComboList || []
                },
                handleSceneFlag: "3074e24e736c"
              })
            } else d.default.showToast(g.getAccountFailTip)
          }), s.code);
          break;
        case "logoff":
          d.default.pushEvent("denglushibaizhanghaoyizhuxiao-show", l.evValue), wx.showModal({
            title: "",
            content: "该账户已被注销，你可重新注册成为12306用户。",
            cancelText: "关闭",
            confirmText: "去注册",
            confirmColor: "#00C777",
            success: function(e) {
              e.confirm ? (l.goRegister(), d.default.pushEvent("denglushibaizhanghaoyizhuxiao-quzhuce-click", l.evValue)) : e.cancel && d.default.pushEvent("denglushibaizhanghaoyizhuxiao-guanbi-click", l.evValue)
            }
          });
          break;
        case "logoffForRefundChange":
          d.default.showAlert("账号已被注销，需持有效身份证件，至火车票线下窗口办理" + ("refund" === D.ref ? "退票" : "改签"), "知道了", "", null, "温馨提示");
          var x = ("refund" === D.ref ? "0" : "1") + "_0";
          d.default.pushEvent("zgtuigai-zhanghaoyibeizhuxiao-show", x);
          break;
        case "exception":
          if (i && "LY0513000902" == i.code) l.showPassErrorModal("lock", i.message);
          else {
            var S = (i || {}).code || "";
            S === f.VerifyCodes._1460 && l.show1460Pop(S)
          }
          break;
        case "usernameIsInvalidPhone":
          var L = function(e) {
            return d.default.pushEvent(e)
          };
          wx.showModal({
            title: "",
            showCancel: !0,
            content: "账号密码有误或未绑定账号，请核对 / 注册后重登",
            cancelText: "关闭",
            confirmText: "去注册",
            confirmColor: "#00C777",
            success: function(e) {
              e.confirm ? (l.goRegister(), L("hcp-dlsb-1230-QZC-Click")) : L("hcp-dlsb-1230-GBTTC-Click")
            }
          }), L("hcp-dlsb-1230-show");
          break;
        case "pwdEdit":
          var E = s;
          wx.showModal({
            title: "",
            content: "密码长期未修改，请重新设置密码",
            cancelText: "取消",
            confirmText: "修改密码",
            confirmColor: "#00C777",
            success: function(e) {
              if (e.confirm) {
                var t = "";
                if (E.passenger && E.passenger.cardNo) {
                  var a = E.passenger;
                  t = "&failcode1217=1217&certNo=" + a.cardNo + "&passengerName=" + a.name + "&certType=" + a.cardType
                }
                D.fromHuix = "hx" == D.hxFrom ? 1 : 0, wx.navigateTo({
                  url: "/page/mergeTrain/12306/forgetpswd/forgetpswd" + d.default.jsonToQueryString(D) + t
                })
              }
            }
          })
      }
      "success" != a && i && d.default.pushEvent("12306ddy-zddlsb", {
        reason: i.merchantCode
      })
    }), {
      scope: l,
      sign: b,
      from: "click",
      isForceSuc: n
    })
  },
  show1460Pop: function(e) {
    var t = this.data,
      a = t.kp,
      o = "hx" === t.hxFrom,
      i = o ? this.selectComponent("#hxLoginKp") : null;
    if (o && i && i.showFailPop) i.showFailPop(e);
    else {
      var n = this.selectComponent("#wxModal");
      if (n) {
        var s = wx.tcUtil.get(P, "globalData.LoginShelfProduct") || {},
          r = wx.tcUtil.get(s, "extendInfo.configTextList") || {},
          u = r.popTitle1,
          l = r.popTitle2,
          c = r.popLButton,
          h = s.productName,
          g = s.salePrice,
          f = this.selectComponent("#kpTemp"),
          p = !o && a && u && l && !!f,
          m = p ? u : "12306账号核验异常",
          v = p ? l : "抱歉，您的12306账号核验异常，暂时无法登录",
          y = (p ? c : null) || "我知道了",
          b = [{
            type: p ? "cancel" : "",
            text: y,
            fn: function() {
              d.default.pushEvent("hcp-dlsb-1460-btnClick", {
                btnText: y
              })
            }
          }];
        if (p) {
          var w = h || "便捷购票";
          b.push({
            text: w,
            sub: "+¥" + g + "/张",
            subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
            fn: function() {
              f.buyKp("tc"), d.default.pushEvent("hcp-dlsb-1460-btnClick", {
                btnText: w
              })
            }
          })
        }
        n.show({
          showCross: !0,
          type: "B",
          bgCloseFn: function() {
            d.default.pushEvent("hcp-dlsb-1460-Click")
          },
          title: m,
          content: v,
          button: b
        }), d.default.pushEvent("hcp-dlsb-1460-show")
      } else d.default.showToast("抱歉，您的12306账号核验异常，暂时无法登录")
    }
  },
  showKpModal: function(e, t) {
    var a = this,
      o = this.selectComponent("#wxModal");
    "hx" == this.options.hxFrom ? this.data.kp = this.verifyKp : this.data.kp = this.data.kp;
    var i = ["A", "B"].includes(P.globalData.train.norenlianheyan),
      n = t == m.VerifyCode[1429];
    if (this.openShowKpModal || n && i)
      if (this.data.kp) {
        d.default.PEVT(15781, "new-12306dengludlsbtc-showbjgp");
        var s = "账号需人证核验",
          r = "当前账号需人证核验，否则无法登录。您可选择人证核验或便捷购票";
        n && i && (s = "12306账号核验异常", r = "为您推荐便捷购票，购票更快速"), o && o.show({
          showCross: !0,
          type: "B",
          title: s,
          content: r,
          button: [{
            type: "cancel",
            style: "width: 208rpx; flex: none;",
            text: n && i ? "取消" : "去核验",
            fn: function() {
              n && i || e && e()
            }
          }, {
            style: this.data.kp._DownBtn ? "font-size: 32rpx;font-weight: 500;" : "",
            text: this.data.kp.TagText,
            subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
            sub: this.data.kp._DownBtn || "",
            fn: function() {
              P.globalData.train._buyKpRefid = 1768012459, d.default.PEVT(15764, "new-12306dengludlsbtc-clickbjgp"), "hx" == a.options.hxFrom ? a.selectComponent("#hxLoginKp").buyKp("verify") : a.selectComponent("#kpTemp").buyKp("tc")
            }
          }]
        })
      } else {
        if (!n || !i) return void(e && e());
        o && o.show({
          showCross: !0,
          type: "B",
          title: "12306账号核验异常",
          content: "抱歉，您的12306账号核验异常，暂时无法登录",
          button: [{
            style: "font-weight: bold;",
            text: "知道了",
            fn: function() {}
          }]
        })
      }
    else e && e()
  },
  sucSetLoc: function(e) {
    var t = {},
      a = d.default.getStorage("train_accountHistoryNew") || [];
    for (var o in a)
      if (a[o].userName == e.username) {
        t = a.splice(o, 1)[0];
        break
      } a.splice(0, 0, {
      userName: e.username,
      fullName: t.fullName || "",
      time: Date.now()
    }), d.default.setStorage("train_accountHistoryNew", a)
  },
  forceSucessFn: function(e) {
    this.sucSetLoc(e), this.setLoginBtnCode(8), wx.navigateBack()
  },
  loginSuccess: (n = i(e().mark((function t(a, o) {
    var i, n, s, c, h, f, p, m, v, b, w, C, k, x, P, T, S, L, N, F, I, A, V, B, U, K, _;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (d.default.pushEvent("12306login_succee", {
              scene: this.data.sceneValue,
              sceneType: (this.trackValue || {}).sceneType,
              channel: (this.trackValue || {}).channel || ""
            }), "helpGrab" == D.from && (i = d.default.findMuchPageUrlAt(["page/mergeTrain/webapp/h5webview/h5webview"])) > -1 && D.h5BackUrl && (n = getCurrentPages()[i]) && n.setH5Data && n.setH5Data({
              userKey: D._userKey,
              data: {
                account: a.username
              },
              backUrl: D.h5BackUrl
            }), o ? 1 == o ? this.setLoginBtnCode(13) : 2 == o ? this.setLoginBtnCode(15) : 3 == o && this.setLoginBtnCode(16) : this.setLoginBtnCode(1), this.sucSetLoc(a), ("selectUser" == D.type || "import" == D.type) && this.setSelectUserCache(a.username), s = g.passStore.getCheckedHandler(g.PassConsts.tCKey).get(), !(D.isNeedLogin && 27 == D.isNeedLogin || "2" == D.loveType || ("1" == D.isNewUser || "1" == D.commuteUser || "1" == D.bookForceLogin) && (s.length > 4 || 0 == s.length))) {
            e.next = 13;
            break
          }
          D.trainInfo = decodeURIComponent(D.trainInfo || "{}"), c = "/page/mergeTrain/webapp/newpassenger/list/list", c += d.default.jsonToQueryString(D), wx.redirectTo({
            url: c
          }), e.next = 72;
          break;
        case 13:
          if (1 != this.options.pswErrRelogin && 1 != this.options.pswErrReloginFromMy12036) {
            e.next = 17;
            break
          }
          wx.navigateBack(), e.next = 72;
          break;
        case 17:
          if ("my12306" != D.from) {
            e.next = 22;
            break
          }
          E = !0, this.goMsMy12306(a), e.next = 72;
          break;
        case 22:
          if ("refundShare" != D.from) {
            e.next = 26;
            break
          }
          d.default.showToast("登录成功"), e.next = 72;
          break;
        case 26:
          if ("contactModal" != D.from || 1 != D.h || !D.isNormal) {
            e.next = 32;
            break
          }
          h = ["/bookFirst/bookFirst"], (f = d.default.findMuchPageUrlAt(h)) > -1 ? ((p = getCurrentPages())[f].gotoPassengerListPage && p[f].gotoPassengerListPage(), wx.navigateBack({
            delta: p.length - f - 1
          })) : wx.navigateBack(), e.next = 72;
          break;
        case 32:
          if (1 != this.data.grabForceLogin) {
            e.next = 38;
            break
          }
          m = ["/grab/book/book", "/grabGuarantee/grabGuarantee", "/grabBaodiPlan/grabBaodiPlan", "/skyline/preBook/preBook", "/guaranteeBook/guaranteeBook"], (v = d.default.findMuchPageUrlAt(m)) > -1 ? ((b = getCurrentPages())[v].goPassengerListPage && b[v].goPassengerListPage(), wx.navigateBack({
            delta: b.length - v - 1
          })) : console.error("router error"), e.next = 72;
          break;
        case 38:
          if (2 != this.data.grabForceLogin && 3 != this.data.grabForceLogin) {
            e.next = 44;
            break
          }
          w = d.default.findMuchPageUrlAt("/grabOrderDetail/grabOrderDetail"), (C = getCurrentPages()[w]) && C.closeSelfBuyGuide ? C.closeSelfBuyGuide((function() {
            wx.navigateBack()
          }), r({
            grabForceLogin: this.data.grabForceLogin
          }, a)) : wx.navigateBack(), e.next = 72;
          break;
        case 44:
          if (1 != this.options.isHBMicro) {
            e.next = 66;
            break
          }
          return d.default.pushEvent("loginMember-success", "", "", "", "", !0), k = {
            username: (y.getTrainUser() || {}).username
          }, e.next = 49, u.default.apiPost(l.apiList.memberQueryStatus, k);
        case 49:
          if (!(x = e.sent) || 2 != x.status) {
            e.next = 57;
            break
          }
          return P = d.default.findMuchPageUrlAt(["/grab/book/book"]), T = getCurrentPages() || [], (S = P > -1 ? T[P] : "") && S.setMemberStatus && S.setMemberStatus(x), wx.navigateBack(), e.abrupt("return");
        case 57:
          if (!["A", "B"].includes(d.default.getGlobalTrainData("norenlianheyan"))) {
            e.next = 60;
            break
          }
          return wx.navigateBack(), e.abrupt("return");
        case 60:
          k.accountName = k.username, L = l.webList.wxPrefix + "transferPage" + d.default.jsonToQueryString(k), N = '/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#def6f3"}&src=' + encodeURIComponent(L), wx.redirectTo({
            url: N
          }), e.next = 72;
          break;
        case 66:
          wx.navigateBack(), this.bookFirst || (F = d.default.findMuchPageUrlAt(["/bookFirst/bookFirst"]), I = getCurrentPages(), this.bookFirst = F > -1 ? I[F] : ""), A = this.options, V = A.isNewUser, B = A.commuteUser, U = A.bookForceLogin, (1 == V || 1 == B || 1 == U) && s.length > 0 && s.length < 5 && this.bookFirst && this.bookFirst.tcPassAddTo12306(), "bookSecond" == this.options.from && (this.bookSecond || (K = d.default.findMuchPageUrlAt(["/bookSecond/bookSecond"]), _ = getCurrentPages(), this.bookSecond = K > -1 ? _[K] : ""), this.bookSecond && this.bookSecond.kpCancelTo12306()), ("3" == this.options.loveType || "1" == this.options.isHK) && ("3" == this.options.loveType ? this.bookFirst && this.bookFirst.loveTo12306() : this.bookFirst && this.bookFirst.HKTo12306());
        case 72:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e, t) {
    return n.apply(this, arguments)
  }),
  goMsMy12306: function(e) {
    var t = l.webList.h5My12306,
      a = getCurrentPages(),
      o = a[1] || {};
    o.setH5Data && o.setH5Data({
      data: "",
      backUrl: encodeURIComponent(t)
    }), wx.navigateBack({
      delta: a.length - 2
    })
  },
  userNameChange: function(e) {
    C = 0;
    var t = {
      userName: e.detail.value
    };
    t[e.target.dataset.forClear] = !e.detail.value, this.setData(t), d.default.pushEvent("new-12306denglu-shuruZH", this.evValue)
  },
  pswdChange: function(e) {
    C = 0;
    var t = {
      pswd: e.detail.value
    };
    t[e.target.dataset.forClear] = !e.detail.value, this.setData(t), d.default.pushEvent("new-12306denglu-shuruMM", this.evValue)
  },
  toggleShowPswd: function() {
    d.default.pushEvent("dly-ckmm-click", this.data.showPswd ? 2 : 1), this.setData({
      showPswd: !this.data.showPswd,
      pswd: this.data.pswd
    })
  },
  toggleAccount: function(e) {
    d.default.pushEvent("12306denglu-qiehuanclick", this.evValue);
    var t = e.detail.info;
    this.setData({
      pswd: ""
    }), this.fillAccount(t.userName), this.login(), this.historyMask && this.historyMask.hidePopMasker()
  },
  setSelectUserCache: function(e) {
    var t = !1;
    if (y.getTrainLogged()) {
      var a = y.getTrainUser();
      a && a.username == e && (t = !0)
    }
    d.default.setStorage(w.selected_user_key, {
      isLogin: t,
      userName: e
    })
  },
  forgetPswd: function(e) {
    this.data.openKp && (D.openKp = this.data.openKp);
    var t = d.default.shortObj(e, "currentTarget.dataset.type");
    D.forgetPswdAbFn = "forgetPswd" == e || "forgetPswd" == t ? 1 : 0, D.fromHuix = "hx" == D.hxFrom ? 1 : 0;
    var a = "/page/mergeTrain/12306/forgetpswd/forgetpswd" + d.default.jsonToQueryString(D);
    wx.navigateTo({
      url: a
    }), d.default.pushEvent("new-12306denglu-clickzhaohui", r({}, this.evValue, this.data.sceneValue, this.getExtEvtValue()))
  },
  regAccount: function() {
    var e = {},
      t = this.data.preferentialInfo;
    t.show && (e["lake:loginPrefInfo"] = t), e["lake:extEvtValue"] = this.getExtEvtValue(), this.needFillPhone && (D.phone = this.data.userName), this.data.openKp && (D.openKp = this.data.openKp), D.project = "hx" == D.hxFrom ? 4 : 1, this.setLoginPoint("zhuce");
    var a = Object.assign({}, D);
    a.trainInfo && delete a.trainInfo, T.goRegister(a, {
      handleSceneFlag: "aC2eD0sE1aC6",
      handleData: r({}, e, {
        "lake:goods-shelves-register": "hx" == D.hxFrom ? encodeURIComponent(JSON.stringify(this.registerKp || {})) : encodeURIComponent(JSON.stringify(this.data.kp || {}))
      })
    }), d.default.pushEvent("new-12306denglu-clickzhuce", r({}, this.evValue, this.data.sceneValue, this.getExtEvtValue())), this.selectComponent("#hxLoginKp") && this.selectComponent("#hxLoginKp").pushKpLoginEvent("show", 0)
  },
  toWebView: function(e) {
    var t = encodeURIComponent,
      a = "https://wx.17u.cn/hcpzt/wechat/leonidpro/verify12306/index?path=" + t(e);
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + t(a) + "&hideShare=1&needwrap=1"
    })
  },
  noLogin: function() {
    d.default.pushEvent("new-12306denglu-clickbudenglu", this.evValue), this.setLoginBtnCode(2), D.noLogin_logout && y.logoutTrainUser(), wx.navigateBack()
  },
  onShareAppMessage: function() {
    var e = c.tEnum.PageId,
      t = d.default.getShareArgs();
    return t.path = d.default.getSharePath(e.LOGIN), d.default.pushEvent("denglu_sgd_click", "分享链接:[" + t.path + "]]", "12306登录页三个点点击", "微信火车票"), t
  },
  inputFocus: function(e) {
    "hideNameClear" == e.currentTarget.dataset.forClear ? d.default.pushEvent("12306dengluye-shuruzhanghao", this.evValue) : d.default.pushEvent("12306dengluye-shurumima", this.evValue);
    var t = {};
    t[e.target.dataset.forClear] = !e.detail.value, this.setData(t)
  },
  inputBlur: function(e) {
    var t = {};
    t[e.target.dataset.forClear] = !0, this.setData(t)
  },
  clearInput: function(e) {
    var t = this,
      a = {};
    a[e.target.dataset.forProp] = "";
    var o = setTimeout((function() {
      clearTimeout(o), t.setData(a)
    }), 50)
  },
  agreementChange: function(e) {
    var t = e.detail.checked;
    this.setData({
      isAgreement: t
    }), t ? d.default.pushEvent("new-12306denglu-clickxieyi", this.evValue) : d.default.pushEvent("new-12306denglu-quxiaoxieyi", this.evValue)
  },
  showBubble: function(e) {
    this.agreementCheckbox && this.agreementCheckbox.showBubble(e)
  },
  setLoginBtnCode: function(e) {
    wx.setStorage({
      key: w.login_btn_code,
      data: e
    })
  },
  clearLoginBtnCode: function() {
    wx.removeStorage({
      key: w.login_btn_code
    })
  },
  autoLogin: function() {
    var e = P.globalData.train.autoLoginInfo;
    e && (C = 0, this.setData({
      isAgreement: !0,
      userName: e.account,
      pswd: e.pwd
    }), e.regRequestId && (C = 3, this.regRequestId = e.regRequestId), e.noTrigger && (C = 0), 1 == e.fromMy12306ChangePhone && (C = 3, N = !0), this.autoLoginRecord = !0, "verifyProcess" == D.from && "1217" == D.verifyFailCode && d.default.showToast("登录中"), this.login(null, e.pageSource), P.globalData.train.autoLoginInfo = null)
  },
  goRegister: function() {
    this.setData({
      showLoginFail: !1
    }), x.isMobile(this.data.userName) && (this.needFillPhone = !0), this.regAccount(), d.default.pushEvent("denglushoujihaoweiheyantishi-zhuce-click", this.evValue)
  },
  reLogin: function() {
    this.setData({
      showLoginFail: !1,
      userName: "",
      pswd: ""
    }), d.default.pushEvent("denglushoujihaoweiheyantishi-denglu-click", this.evValue)
  },
  closeLoginFail: function() {
    this.setData({
      showLoginFail: !1
    }), d.default.pushEvent("denglushoujihaoweiheyantishi-guanbi-click", this.evValue)
  },
  showPassErrorModal: function(e, t) {
    var a = this;
    if ("hx" == this.data.hxFrom && !this.hxShelfIsNew && "lock" != e && this.data.isShowHXKP && this.selectComponent("#hxLoginKp").showFailPop()) return;
    this._accountcount || (this._accountcount = {});
    var o = (this._accountcount[this.data.userName] || 0) + 1;
    this._accountcount[this.data.userName] = o;
    var i = this.selectComponent("#wxModal");
    if ("hx" == this.data.hxFrom && this.hxLoginFailKp && this.hxShelfIsNew || "hx" != this.data.hxFrom && this.data.kp && this.data.kp.isDemo2) {
      var n = "hx" == this.data.hxFrom ? this.hxLoginFailKp.TagText : this.data.kp.TagText;
      "hx" == this.data.hxFrom && (this.data.kp = this.hxLoginFailKp, this.selectComponent("#hxLoginKp") && this.selectComponent("#hxLoginKp").pushLoginFailEvent("wx-bjtc-show", 0));
      var s = "密码输入错误",
        r = "请重新输入或找回密码。嫌登录麻烦？您可选择" + n,
        u = "",
        l = "";
      n && n.length > 4 && (u = "-webkit-flex:none; flex:none; width:208rpx; font-size:32rpx;", l = "font-size:32rpx;");
      var c = [{
        style: u,
        type: "cancel",
        text: "找回密码",
        className: "custom-cancel",
        fn: function() {
          "hx" == a.data.hxFrom && a.selectComponent("#hxLoginKp") && a.selectComponent("#hxLoginKp").pushLoginFailEvent("wx-bjtc-clickno"), a.goForgetPass()
        }
      }, {
        style: l,
        text: n,
        className: this.data.kp._DownBtn ? "custom-confirm" : "",
        sub: this.data.kp._DownBtn || "",
        subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
        fn: function() {
          P.globalData.train._buyKpRefid = 1768025027, d.default.PEVT(15730, "new-12306denglutc-clickmdu"), "hx" == a.data.hxFrom ? a.selectComponent("#hxLoginKp").buyKp("tc", o) : a.selectComponent("#kpTemp").buyKp("tc")
        }
      }];
      "lock" == e || o > 3 ? (s = "账号已被锁定", r = "密码输入错误过多，账号已被锁定20分钟，您可稍后重试或选择" + n, c.shift()) : 3 == o && (s = "密码输入错误3次", r = "若超过4次账号将被锁定。为避免锁定，您可尝试找回密码或选择" + n), d.default.PEVT(15790, "new-12306denglutc-showmdu"), i && i.show({
        showCross: !0,
        type: "B",
        bgCloseFn: function() {
          a.passErrorCancle()
        },
        title: s,
        content: r,
        button: c
      })
    } else "lock" == e || i && i.show({
      title: "密码输入错误",
      content: "用户名或密码输入错误，超过4次您的账号将被锁定，若忘记用户名或密码，请尝试找回密码。",
      button: [{
        color: "#333",
        text: "重新输入",
        fn: function() {
          a.passErrorCancle()
        }
      }, {
        text: "找回密码",
        fn: function() {
          a.goForgetPass("forgetPswd")
        }
      }]
    })
  },
  passErrorCancle: function() {
    this.data.findPassword ? this.setData({
      showPswd: !0
    }) : this.setData({
      pswd: ""
    }), "hx" == this.data.hxFrom && this.selectComponent("#hxLoginKp") && this.selectComponent("#hxLoginKp").pushLoginFailEvent("wx-bjtc-clickno"), d.default.pushEvent("denglumimacuowutishi-zhidaole-click", this.evValue)
  },
  passErrorAbFn: function() {
    var e = this;
    u.default.apiGet(l.apiList.getUnionIdAbTest, {
      keyNames: "findPasswordUnionIdArray"
    }).then((function(t) {
      e.setData({
        findPassword: t && t.findPasswordUnionIdArray
      })
    }))
  },
  goForgetPass: function() {
    this.forgetPswd(), d.default.pushEvent("denglumimacuowutishi-zhaohuimima-click", this.evValue)
  },
  showIdVerify: function(e) {
    this.idverify || (this.idverify = this.selectComponent("#idverify")), this.idverify.init({
      verifyStatus: e,
      showNoLogin: !1
    })
  },
  historyMaskShow: function() {
    var e = this;
    y.getTrainLogged() && y.getTrainUser() && this.setData({
      logined: 1
    }), this.historyMask = this.selectComponent("#historyMask"), this.passengerAccount = this.selectComponent("#passengerAccount"), this.historyMask.setConfig({
      title: "我的12306账号",
      closeFn: function() {
        e.passengerAccount.cancel()
      }
    }), this.historyMask.showPopMasker(), d.default.pushEvent("12306denglu-qiehuanzhanghao", this.evValue)
  },
  addAccount: function() {
    this.setData({
      userName: "",
      pswd: ""
    }), this.historyMask.hidePopMasker(), d.default.pushEvent("12306denglu-tianjiazhanghao", this.evValue)
  },
  loginFail: function() {
    d.default.showToast("认证失败，请重试")
  },
  buyKp: function(e, t) {
    var a = e && e.detail && e.detail._from;
    if (t || "tc" == a || d.default.PEVT(15742, "new-12306denglu-clickmdu"), 1 != this.options.pswErrRelogin) {
      var o = P.globalData.LoginShelfProduct || {},
        i = [{
          key: "skuCode",
          value: o.skuCode
        }, {
          key: "buyTicketType",
          value: 3
        }];
      if (w.setCheckKpToBookUrl(i), v.replaceSeatPasswayShelfProduct(D.trainId, D.seatName, 3, o), this.data.isNewXList) e ? this.setLoginBtnCode(7) : this.setLoginBtnCode(6);
      else {
        if (!this.bookPage) {
          var n = d.default.findMuchPageUrlAt(["/bookFirst/bookFirst"]),
            s = getCurrentPages();
          this.bookPage = n > -1 ? s[n] : ""
        }
        "contactModal" == D.from && 1 == D.h && D.isNormal && this.bookPage && this.bookPage.gotoPassengerListPage && this.bookPage.gotoPassengerListPage(), this.bookPage && this.bookPage.verifyNotice({
          detail: o
        })
      }
      if (e) {
        var u = this.data.kp;
        if (u && (P.globalData.train.routeName = u.TagText), this.goodsPoint("wx-train-product-click", u), u && u.PopType && !t && "tc" != a) return void this.selectComponent("#kpLayer").show();
        wx.navigateBack({
          delta: 1
        }), this.loginKpEvVal = this.loginKpEvVal || {}, this.loginKpEvVal.scene = "登录";
        var l = u || {},
          c = {
            shelfCode: l.shelfCode,
            skuCode: l.skuCode,
            spuCode: l.spuCode,
            categoryType: l.categoryType
          };
        d.default.pushEvent("zg-yindaomianheyan-click", r({}, this.loginKpEvVal, this.data.sceneValue, c, this.getExtEvtValue()))
      } else wx.navigateBack({
        delta: this._isH5Back ? 1 : 2
      })
    } else {
      if (!this.bookPage) {
        var h = d.default.findMuchPageUrlAt(["/bookFirst/bookFirst"]),
          g = getCurrentPages();
        this.bookPage = h > -1 ? g[h] : "", wx.navigateBack({
          delta: g.length - h - 1
        })
      }
      this.bookPage && this.bookPage.verifyNotice({
        detail: P.globalData.LoginShelfProduct
      })
    }
  },
  goodsPoint: function(e, t) {
    if (this.trainData && t) {
      if (-1 != ["T-TC-12306PG-P1", "T-TC-12306PG-W5", "T-TC-12306PG-P4"].indexOf(t.shelfCode)) {
        var a = this.trainData,
          o = (this.options || {}).seatName,
          i = null;
        o && a.trainAvs && (i = a.trainAvs.find((function(e) {
          return e.seatClassName == o
        })));
        var n = "";
        i && (n = i.seatClassName + "-" + i.price + "-" + i.num);
        var s = {
          requestId: t._uuid,
          traceId: h.trainStore.getStore("tTraceId"),
          tripSegments: [{
            segmentIndex: 1,
            depStationName: a.depStationName,
            depStationCode: a.depStationCode,
            depTime: a.depDate + " " + a.depTime + ":00",
            arrStationName: a.arrStationName,
            arrStationCode: a.arrStationCode,
            arrTime: a.arrDate + " " + a.arrTime + ":00",
            seatInfo: n,
            trainNo: a.trainCode,
            trainType: a.type
          }],
          itemList: [{
            categoryType: t.categoryType,
            spuCode: t.spuCode,
            skuCode: t.skuCode,
            salePrice: t.SalePrice,
            position: 1,
            tdID: P.globalData.train.routeName || ""
          }]
        };
        d.default.pushEvent(e, s, t.shelfCode, "train12306LoginPage")
      }
    }
  },
  setKp: function(e) {
    this.setData({
      kp: e.detail
    }), this.loginKpEvVal = this.loginKpEvVal || {}, this.loginKpEvVal.scene = "登录";
    var t = e.detail || {},
      a = {
        shelfCode: t.shelfCode,
        skuCode: t.skuCode,
        spuCode: t.spuCode,
        categoryType: t.categoryType
      },
      o = r({}, this.loginKpEvVal, this.data.sceneValue, a);
    Object.assign(o, this.getExtEvtValue()), d.default.pushEvent("zg-yindaomianheyan-show", o), this.goodsPoint("wx-train-product-show", this.data.kp)
  },
  setHxShelf: function(e) {
    console.log("setHxShelf:", e.detail), this.hxShelfIsNew = e.detail.isNew, this.hxLoginFailKp = (e.detail.shelves || {}).loginFail, this.hxLoginFailKp && (this.hxLoginFailKp.isNew = !!e.detail.isNew), this.verifyKp = (e.detail.shelves || {}).verify, this.registerKp = (e.detail.shelves || {}).register
  },
  cancelKp: function() {
    this.selectComponent("#kpLayer").hide(), this.data.kp.IsGuidePrivateDomain && wx.navigateTo({
      url: "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&src=" + encodeURIComponent(this.data.kp.JumpUrl)
    }), d.default.pushEvent("zg-yindaomianheyan-buxuyao", this.loginKpEvVal || {})
  },
  acceptKp: function() {
    this.selectComponent("#kpLayer").hide(), this.buyKp(this.data.kp, 1), d.default.pushEvent("zg-yindaomianheyan-jixugoupiao", this.loginKpEvVal || {})
  },
  setLoginPoint: function(e, t) {
    if (this.options.grabForceLogin > 0) {
      var a = {
        scene: 1 == this.options.grabForceLogin ? "填写页" : "详情页",
        serialID: this.options.grabSerialId || ""
      };
      null != t && (a.status = t), d.default.pushEvent("qp12306dengluyindao-" + e, a)
    }
  },
  getHxCheckedProductsList: function() {
    var e = [];
    try {
      var t = d.default.findMuchPageUrlAt(["/mergeTrain/wisdomtravel/book2_5/index"]),
        a = d.default.findMuchPageUrlAt(["/mergeTrain/wisdomtravel/book2/book2"]),
        o = d.default.findMuchPageUrlAt(["/mergeTrain/wisdomtravel/book1_5/book1_5"]),
        i = getCurrentPages(),
        n = d.default.shortObj(i[t] || i[a] || i[o], "data.allAddValue", []),
        s = y.getTrainUser() || {};
      e = n && n.map((function(e) {
        var t = !!s.accountName,
          a = e.extendInfo && e.extendInfo.subSkuInfos || "";
        return {
          categoryType: e.categoryType,
          checkedSkuList: [{
            attach12306: t,
            spuCode: e.spuCode || "",
            sellPrice: e.salePrice || 0,
            skuCode: e.skuCode || "",
            subSkuInfos: JSON.stringify(a)
          }]
        }
      }))
    } catch (e) {}
    return e
  },
  getBackShelf: function() {
    var t = this;
    return i(e().mark((function a() {
      var o, i, n, s, r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if ((o = d.default.getStorage("hx_trafficInfos_LoginPage") || []).length) {
              e.next = 3;
              break
            }
            return e.abrupt("return");
          case 3:
            return i = getApp().globalData.hx_shelf_sessionId, n = (o || []).flatMap((function(e, t) {
              return e.seating && e.seating.sameTrainPlanInfo && e.seating.sameTrainPlanInfo.length ? e.seating.sameTrainPlanInfo.map((function(a, o) {
                return {
                  segmentIndex: t + 1 + o,
                  segmentType: 1,
                  tripIndex: t + 1 + o,
                  tripType: "T" == e.routeType ? 4 : 1,
                  depStationCode: a.fromStationCode,
                  depStationName: a.fromStation,
                  depTime: a.fromDate + " " + a.fromTime + ":00",
                  arrStationCode: a.toStationCode,
                  arrStationName: a.toStation,
                  arrTime: a.toDate + " " + a.toTime + ":00",
                  carryNo: e.trafficNo,
                  runtime: a.runTime,
                  segmentExt: {
                    trainNo: e.trafficNo,
                    trainType: e.routeType
                  },
                  cabins: [{
                    cabinClass: a.seatClassCode,
                    cabinPrices: [{
                      cabinCode: a.seatCode,
                      seats: a.seats,
                      price: a.price
                    }]
                  }]
                }
              })) : [{
                segmentIndex: t + 1,
                segmentType: 1,
                tripIndex: t + 1,
                tripType: "T" == e.routeType ? 4 : 1,
                depStationCode: e.fromStationCode,
                depStationName: e.fromStation,
                depTime: e.fromDateTime,
                arrStationCode: e.toStationCode,
                arrStationName: e.toStation,
                arrTime: e.toDateTime,
                carryNo: e.trafficNo,
                runtime: e.runTimeSpan,
                segmentExt: {
                  trainNo: e.trafficNo,
                  trainType: e.routeType
                },
                cabins: [{
                  cabinClass: (e.seating || {}).seatClassCode,
                  cabinPrices: [{
                    cabinCode: (e.seating || {}).seatCode,
                    seats: (e.seating || {}).seats,
                    price: (e.seating || {}).price
                  }]
                }]
              }]
            })), s = {
              businessScope: 70,
              reqSource: 62,
              shelfType: "1",
              sceneCodes: ["NORMAL"],
              saleState: "0",
              shelfCodes: ["HX-WECHAT-CX-HX-12306PG-W9"],
              tripSegments: n,
              sessionId: i,
              checkedProducts: t.getHxCheckedProductsList()
            }, e.next = 8, u.default.apiPost("https://train.17u.cn/smarttravelbff/shelfSearch", s);
          case 8:
            (r = e.sent) && r.success && r.shelfDetails && r.shelfDetails[0] && (d.default.shortObj(), t.setData({
              hxBackShelf: d.default.shortObj(r, "shelfDetails.0"),
              hxshelfUUid: r.uuid
            }));
          case 10:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  onUnload: function() {
    if (this._loginActPromotions && y.getTrainLogged()) {
      d.default.setStorage(L, this._loginActPromotions);
      var e = this.data.preferentialInfo;
      e.show && e.hasReduceAct && d.default.pushEvent("12306loginPage_banner_success", r({}, this.getExtEvtValue(), {
        liChengCode: e.reduceActCode
      }))
    } else this.clearLoginActPromotions();
    this.clearLoginPreferentialInfo(), wx.tcUtil.offUserCaptureScreen(), "my12306" != D.from || E || 1 != D.exitAccount && 1 != D.loginAccount || wx.switchTab({
      url: "/page/home/index/index"
    })
  },
  noVerify12306Confirm: function() {
    this.noVerify12306Close(1), this.setLoginBtnCode(17), wx.navigateBack({
      delta: 1
    }), d.default.pushEvent("zgxd12306dlydbjxzljyd-click")
  },
  noVerify12306Cancel: function() {
    this.noVerify12306Close(1), this.data.noVerify12306.cancel(), d.default.pushEvent("zgxd12306dlydbjxz12306gp-click")
  },
  noVerify12306Close: function(e) {
    this.selectComponent("#noverify12306Model").hide(), (e && 1 != e || !e) && d.default.pushEvent("zgxd12306dlydbjxzgbtc-click")
  },
  buyZrqp: function(e) {
    var t = e.detail;
    if (t && (P.globalData.train.routeName = t.productName), this.goodsPoint("wx-train-product-click", t), this.grabBook) {
      this.grabBook.setOutSku && this.grabBook.setOutSku(t, this.data.zrqpScene);
      var a = getCurrentPages();
      wx.navigateBack({
        delta: a.length - this.grabBookIdx - 1
      })
    } else wx.navigateBack()
  },
  zrqpExplain: function(e) {
    var t = e.detail;
    this.goodsPoint("wx-train-detail-click", t)
  },
  setZrqp: function() {
    this.setData({
      showZrqp: !0
    });
    var e = d.default.shortObj(this.data.currencyShelf, "shelfDetails.0.productCategories.0.products.0", {});
    e._uuid = (this.data.currencyShelf || {}).uuid || "", e.shelfCode = d.default.shortObj(this.data.currencyShelf, "shelfDetails.0", {}).shelfCode, e.SalePrice = e.salePrice, this.goodsPoint("wx-train-product-show", e)
  },
  getExtEvtValue: function() {
    var e = this.extPageArgs,
      t = {
        fromPage: e.fromPage,
        skuDetail: e.skuDetail
      },
      a = this.data.preferentialInfo;
    return a.show && (t.liChengBanner = a.hasReduceAct ? 1 : 0), t
  },
  addOtherPagePoint: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      a = this.getExtEvtValue();
    t && "object" === (void 0 === t ? "undefined" : s(t)) && Object.assign(a, t), d.default.pushEvent(e, a)
  },
  removePassenger: function(e) {
    e.detail.userName == this.data.userName && this.setData({
      userName: "",
      pswd: ""
    });
    var t = e.detail.history || [];
    t.length || (this.historyMask && this.historyMask.hidePopMasker(), this.setData({
      history: t
    }))
  },
  loginSuccessBack: function(e) {
    this.sucSetLoc(e), this.setLoginBtnCode(1), d.default.postH5TempData({
      userKey: this.options._userKey,
      data: "1"
    }), wx.navigateBack()
  },
  getUnionIdAbTestFun: function() {
    var t = this;
    return i(e().mark((function a() {
      var o;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return "kyfwLoginNotChecked|VerificationIdentityUnionIdAbTest|LoginFailsPopupConfig|findPwdUnionIdConfig|loginOptimizationUnionIdArray|findPwdUnionIdConfig2|PCstyleVerifyGetCaptchaAbTest", e.next = 3, u.default.apiGet(l.apiList.getUnionIdAbTest, {
              keyNames: "kyfwLoginNotChecked|VerificationIdentityUnionIdAbTest|LoginFailsPopupConfig|findPwdUnionIdConfig|loginOptimizationUnionIdArray|findPwdUnionIdConfig2|PCstyleVerifyGetCaptchaAbTest"
            });
          case 3:
            if (e.t0 = e.sent, e.t0) {
              e.next = 6;
              break
            }
            e.t0 = {};
          case 6:
            o = e.t0, t.needVerifyId = o.VerificationIdentityUnionIdAbTest ? 1 : 0, t.openShowKpModal = o.LoginFailsPopupConfig, t.isKpDemo = o.findPwdUnionIdConfig, t.isKpDemo2 = o.findPwdUnionIdConfig2, t.PCstyleVerifyGetCaptchaAbTest = o.PCstyleVerifyGetCaptchaAbTest, t.setData({
              pageNameCode: !1 === o.kyfwLoginNotChecked ? "3" : "4",
              loginStyle: o.loginOptimizationUnionIdArray
            });
          case 13:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  getRelationList: function(t) {
    var a = this;
    return i(e().mark((function o() {
      var i, n, s, r, c, d, h, g, f, p, m, v;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return i = a.options || {}, n = i.from, e.next = 3, u.default.apiPost(l.apiList.relationList);
          case 3:
            return s = e.sent, r = P.globalData.train || {}, c = r.routeName, d = r.isCareMode, h = [], g = {}, f = (s || {}).accounts, ((void 0 === f ? [] : f) || []).forEach((function(e) {
              g["" + e.username] || (h.push({
                userName: e.username
              }), g["" + e.username] = e.username)
            })), p = {
              scene: 2
            }, m = {
              scene: 2
            }, h && h.length && (m = {
              scene: 1
            }, p.scene = 1), m.isNewUser = a._isNewUser, m.isCommuteUser = a._isCommuteUser, a.setData({
              sceneValue: m
            }), Object.assign(p, a.getExtEvtValue()), "hx" == t.hxFrom ? (p.source = "慧行", p.trafficType = t.trafficType || "", p.tdName = t.tdName || "") : (p.source = "火车票", p.isNewUser = a._isNewUser, p.isCommuteUser = a._isCommuteUser), "trainDetail" == a.options.from && (p.channel = c || "", p.isCareMode = d ? 1 : 0), v = {
              trainDetail: 1,
              grabBook: 2
            }, p.sceneType = v[n] || "", a.trackValue = p, e.abrupt("return", h);
          case 22:
          case "end":
            return e.stop()
        }
      }), o, a)
    })))()
  },
  nextStep: function() {
    if (this.data.userName) {
      var e = this.options || {};
      d.default.pushEvent("12306-loginxiayibu-click", {
        fromPage: this.extPageArgs.fromPage || e.from || ""
      }), this.setData({
        showPassWd: !0,
        passwordFocus: !0
      })
    } else d.default.showToast("请输入12306账号")
  },
  hxNoticeBuy: function() {
    if ("hx" == this.options.hxFrom && "passengerlist" == this.options.from) {
      y.logoutTrainUser();
      var e = d.default.findMuchPageUrlAt(["wisdomtravel/book2/book2"]),
        t = getCurrentPages();
      this.bookPage = e > -1 ? t[e] : "", this.bookPage && this.bookPage.buyGoods()
    }
  },
  setShelfEvt: function(e) {
    var t = this,
      a = e.detail && e.detail.product,
      o = this.trackValue || {};
    this.pushShelfEvt = [], this.shelfEvtProduct = a.map((function(e) {
      e && e.productCategories && e.productCategories.map((function(e) {
        e && e.products && e.products.map((function(e) {
          var a = e || {},
            o = a.categoryType,
            i = a.skuCode,
            n = a.spuCode,
            s = a.shelfCode,
            r = a.salePrice;
          t.pushShelfEvt.push({
            categoryType: o,
            skuCode: i,
            spuCode: n,
            shelfCode: s,
            salePrice: r
          })
        }))
      }))
    })), d.default.pushEvent("new-12306denglu-show", r({}, o, {
      product: this.pushShelfEvt
    }))
  },
  currencyGetShelf: function(t) {
    var a = this,
      o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return i(e().mark((function i() {
      var n, s, r, c, d;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (o = o || {
                shelfType: void 0,
                sceneCode: void 0,
                seatName: null,
                paramExt: {}
              }, n = [], t) {
              e.next = 4;
              break
            }
            return e.abrupt("return");
          case 4:
            return s = t.trainAvs, r = s, a.options.seatClassCode && (r = s.filter((function(e) {
              return e.seatClassCode == a.options.seatClassCode
            }))), r.forEach((function(e) {
              n.push({
                cabinClass: e.seatClassCode,
                cabinPrices: Object.values(e.seatPrices || {}).map((function(e) {
                  return {
                    cabinCode: e.seatCode,
                    seats: e.num,
                    price: e.price
                  }
                }))
              })
            })), c = {
              businessScope: 50,
              reqSource: 62,
              shelfType: o.shelfType,
              sceneCodes: o.sceneCodes,
              tripSegments: [{
                segmentIndex: 1,
                depStationCode: t.depStationCode,
                depTime: t.depDate + " " + t.depTime + ":00",
                arrStationCode: t.arrStationCode,
                arrTime: t.arrDate + " " + t.arrTime + ":00",
                runtime: t.runTimeMin,
                segmentExt: {
                  trainNo: t.trainCode,
                  trainType: t.type
                },
                cabins: n,
                trainId: t.id,
                carryNo: t.trainCode
              }],
              checkedProducts: a.getCheckedProducts()
            }, e.next = 11, u.default.apiPost(l.apiList.shelfSearch, c);
          case 11:
            (d = e.sent) && d.success && d.shelfDetails && d.shelfDetails[0] && a.setData({
              currencyShelf: d
            });
          case 13:
          case "end":
            return e.stop()
        }
      }), i, a)
    })))()
  },
  showKpPop: function(e) {
    var t = this,
      a = this.selectComponent("#wxModal"),
      o = d.default.shortObj(this.data.currencyShelf, "shelfDetails.0.shelfCode", ""),
      i = d.default.shortObj(e, "extendInfo.configTextList", {}),
      n = i.popTitle || "",
      s = i.popRecommendPoint || "";
    d.default.pushEvent("zg-yindaomianheyan-wltc-show", {
      skuCode: e.skuCode || "",
      spuCode: e.spuCode || "",
      categoryType: e.categoryType || "",
      shelfcode: o
    }), e.SalePrice = e.salePrice;
    var r = [{
      type: "cancel",
      text: i.popLButton || "返回",
      className: "custom-cancel",
      fn: function() {
        t.goodsPoint("wx-train-product-cancel", e), d.default.pushEvent("zg-yindaomianheyan-wltc-click", {
          skuCode: e.skuCode || "",
          spuCode: e.spuCode || "",
          categoryType: e.categoryType || "",
          shelfcode: o,
          state: "返回"
        }), wx.navigateBack()
      }
    }, {
      text: i.popRButton || "便捷购票",
      className: "custom-confirm",
      sub: "+¥" + e.salePrice + "/人",
      subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
      fn: function() {
        var e = P.globalData.LoginShelfProduct,
          a = {};
        a.SalePrice = e.salePrice, a.TagText = e.productName, a.isDemo = e.isDemo, a.isDemo2 = e.isDemo2, a._DownBtn = "+" + e.salePrice + "/张", P.globalData.train.routeName = a.TagText, t.goodsPoint("wx-train-product-click", e), d.default.pushEvent("zg-yindaomianheyan-wltc-click", {
          skuCode: e.skuCode || "",
          spuCode: e.spuCode || "",
          categoryType: e.categoryType || "",
          shelfcode: o,
          state: "去购票"
        }), t.buyKp(a)
      }
    }];
    a && a.show({
      showCross: !0,
      type: "B",
      title: n,
      content: s,
      bgCloseFn: function() {
        t.goodsPoint("wx-train-product-cancel", e)
      },
      button: r
    }), this.goodsPoint("wx-train-product-show", e)
  },
  getToday: function() {
    var e = new Date,
      t = e.getFullYear(),
      a = e.getMonth() + 1,
      o = e.getDate();
    return t + "-" + (10 > a ? "0" + a : a) + "-" + (10 > o ? "0" + o : o)
  },
  HXgoodsPoint: function(e, t) {
    try {
      var a = this.data.hxshelfUUid,
        o = d.default.shortObj(t, "productCategories.0.products.0"),
        i = wx.getStorageSync("hx_trafficInfos_LoginPage") || [],
        n = (i[0] || {}).seating || {},
        s = (i[1] || {}).seating || {},
        r = (i[2] || {}).seating || {},
        u = w.getSegmentType(i, {
          firstSeat: n,
          secondSeat: s,
          thirdSeat: r
        }),
        l = {
          requestId: a,
          traceId: h.trainStore.getStore("tTraceId"),
          tripSegments: i.map((function(e, t) {
            return {
              segmentIndex: t + 1,
              depStationName: e.fromStation,
              depStationCode: e.fromStationCode,
              depTime: e.fromDateTime,
              arrStationName: e.toStation,
              arrStationCode: e.toStationCode,
              arrTime: e.toDateTime,
              seatInfo: (e.seating || {}).seatName + "-" + (e.seating || {}).price + "-" + (e.seating || {}).seats,
              trainNo: e.trafficNo,
              trainType: e.trainClass
            }
          })),
          itemList: [{
            categoryType: o.categoryType,
            spuCode: o.spuCode,
            skuCode: o.skuCode,
            salePrice: o.salePrice,
            position: 1
          }],
          segmentType: u
        };
      d.default.pushEvent(e, l, t.shelfCode, "wisdom12306LoginPage")
    } catch (e) {}
  },
  hxBackPop: function(e) {
    var t = this,
      a = this.data.hxBackShelf;
    d.default.setStorage("hxLoginBack-lastTriggerTime", e);
    var o = this.selectComponent("#wxModal"),
      i = d.default.shortObj(a, "productCategories.0.products.0.extendInfo.configTextList", {}),
      n = d.default.shortObj(a, "productCategories.0.products.0.salePrice", "");
    this.HXgoodsPoint("wx-wisdom-product-show", a), o && o.show({
      showCross: !0,
      type: "B",
      title: i.popTitle,
      content: i.popRecommendPoint,
      button: [{
        type: "cancel",
        text: i.popLButton,
        className: "",
        fn: function() {
          t.HXgoodsPoint("wx-wisdom-product-cancel", a), wx.navigateBack()
        }
      }, {
        style: "",
        text: i.popRButton,
        className: "",
        sub: "+¥" + n + "/人",
        subStyle: "font-size: 20rpx; font-weight: 400; display:block;",
        fn: function() {
          t.HXgoodsPoint("wx-wisdom-product-click", a), d.default.setStorage("hx_cache_kyfw_shelf", a), wx.navigateBack()
        }
      }]
    })
  },
  isObjEmpty: function(e) {
    if (null == e) return !0;
    if (Array.isArray(e) || "[object String]" === Object.prototype.toString.call(e)) return 0 === e.length;
    for (var t in e)
      if (e.hasOwnProperty(t)) return !1;
    return !0
  },
  handleGoBack: function() {
    if (d.default.pushEvent("clickback-12306login"), this._hasHandleGoBack) wx.navigateBack();
    else {
      this._hasHandleGoBack = !0;
      var e = g.paerUtil.getCheckedPassByLoginWithWXFriends(),
        t = this.data,
        a = t.hxFrom,
        o = void 0 === a ? "" : a,
        i = t.hxBackShelf,
        n = void 0 === i ? {} : i,
        s = d.default.getStorage("hxLoginBack-lastTriggerTime") || null,
        r = (new Date).toDateString();
      if ("hx" != o || this.isObjEmpty(n) || s == r) {
        var u = e.some((function(e) {
          return "3" == e.pType && "3" == e.buyType
        }));
        if (1 == this.data.isZrqp || u) wx.navigateBack();
        else if ("1" != this.options.isHK) {
          if (!(d.default.getStorage(w.login_pop_key) != this.getToday()) || !this.data.currencyShelf) return wx.navigateBack();
          var l = d.default.shortObj(this.data.currencyShelf, "shelfDetails.0.productCategories.0.products.0", {});
          l.isDemo = this.isKpDemo || !1, l.isDemo2 = this.isKpDemo2 || !1, l._uuid = (this.data.currencyShelf || {}).uuid || "", l.shelfCode = d.default.shortObj(this.data.currencyShelf, "shelfDetails.0", {}).shelfCode, P.globalData.LoginShelfProduct = l, d.default.setStorage(w.login_pop_key, this.getToday()), this.showKpPop(l)
        } else wx.navigateBack()
      } else this.hxBackPop(r)
    }
  },
  getConfigAb: function() {
    if (!P.globalData.train.norenlianheyan) {
      u.default.apiPost(l.apiList.configuration, {
        keys: ["norenlianheyan"],
        raw: !0
      }).then((function(e) {
        var t = (e && e.iTrainSwitch || {}).norenlianheyan;
        Object.assign(P.globalData.train, {
          norenlianheyan: t
        })
      }))
    }
  },
  invitationTrack: function() {
    var e = r({}, this.data.sceneValue, this.getExtEvtValue());
    d.default.PEVT(18117, "12306dly-hybgp-click", e, !0)
  },
  getCheckedProducts: function() {
    var e = [];
    if (!this.bookFirst) {
      var t = d.default.findMuchPageUrlAt(["/bookFirst/bookFirst"]),
        a = getCurrentPages();
      this.bookFirst = t > -1 ? a[t] : ""
    }
    return this.bookFirst && (e = this.bookFirst.getCheckedProductsList()), e
  }
});