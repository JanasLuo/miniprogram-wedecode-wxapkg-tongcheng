require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../../@babel/runtime/helpers/typeof");

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}

function i(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(i, n) {
        try {
          var s = t[i](n),
            o = s.value
        } catch (e) {
          return void a(e)
        }
        return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var s, o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  d = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  c = require("../../../common/js/api/index"),
  u = require("../../../common/js/bookOrder"),
  h = (require("./../../../common/js/api/common"), require("../../../common/js/book2Store.js")),
  l = a(require("../../../common/js/storage")),
  f = a(require("../../../common/js/config")),
  g = require("../../../../../mergeTraincommon/new/script/api.js"),
  p = require("../../../common/js/util"),
  m = require("./ffpassengernew/commom/scripts/util.js"),
  y = (require("../../../../../../util/regenerator-runtime.js"), require("../../../../../traincommon/script/common")),
  T = require("../../../../../mergeTraincommon/script/user.js"),
  v = require("../../../../../mergeTraincommon/script/tUtil"),
  C = require("../../../../../traincommon/script/validator.js"),
  b = require("../../../common/js/passenger"),
  x = require("../../../common/np"),
  w = require("./travelTogether");
Component({
  properties: {
    book15NewStyle: {
      type: Boolean,
      value: !1
    },
    transferType: {
      type: String,
      observer: function(e) {
        this.handleFFComponents(e)
      }
    },
    showMailInput: {
      type: Boolean,
      value: !1
    },
    bookType: String,
    isCombineBook: Boolean,
    tdName: String,
    planInfo: {
      type: Object,
      observer: function(e) {
        this.setFFPassBase()
      }
    },
    combinationSeats: {
      type: Array,
      value: []
    },
    isBackLogin: Boolean,
    isPassengerChange: Boolean,
    passengers: {
      type: Array,
      value: [],
      observer: function(e) {
        (this.data.isPassengerChange && "FF" == this.data.transferType || "FF" != this.data.transferType) && (this.adultsAndChildren(e), this.queryAirMember(e), this.setAuthoShowPoint()), ["TT", "TTT"].includes(this.data.transferType) && (this.updateSeniorDiscountPassengers(), v.pushEvent("hxwx-new-txy-ckxx-sqsj-click", {
          trafficType: this.data.planInfo.trafficType,
          refId: this.data.refId || "",
          planCode: this.data.planCode || "",
          tdName: this.data.planInfo.tdName || "",
          selectPassenger: (e || []).map((function(e) {
            return e.name
          }))
        }))
      }
    },
    multiFlag: Boolean,
    allAddValue: Array,
    tempInfos: Array,
    choosedSeatShelf: Array,
    phone: String,
    email: String,
    routes: Array,
    isSaleBabyTicket: Number,
    multiPersonPurchaseConfig: {
      type: Object
    },
    shelfMultiOrder: {
      type: Object
    },
    tfCashBackInfo: {
      type: Object
    },
    routeIndex: Number,
    airMidendConfig: {
      type: Object,
      observer: function(e) {
        console.log(e, "airMidendConfig"), this.queryAirMember(this.data.passengers), this.setAuthoShowPoint(), this.setFFPassBase()
      }
    },
    isCloseTogetherChild: {
      type: Boolean,
      value: !0
    },
    convenientStatus: String,
    passengerRule: {
      type: Object
    },
    studentAuthType: {
      type: Number,
      value: -1
    },
    filghtMemberTags: {
      type: Array,
      value: []
    },
    trielementsPassengers: {
      type: Array,
      observer: function(e) {
        this.queryAirMember(this.data.passengers)
      }
    },
    tfDeductInfo: {
      type: Object,
      value: {},
      observer: function(e) {
        console.log(e, "valvalval")
      }
    },
    showAddPassenger: {
      type: Number,
      value: -1
    },
    mailError: String,
    beancurdCubePassengers: Array,
    startLoadPassengerCom: Boolean,
    refId: String,
    planCode: String,
    bianjiePassengerPVal: Object,
    foreHideBeancurd: Boolean,
    isLaosTrain: {
      type: Boolean,
      value: !1
    },
    canjunTypeConfig: {
      type: Boolean,
      value: !1
    },
    isMultiSameTrain: {
      type: Boolean,
      value: !1
    },
    curChannelShelf: {
      type: Object,
      value: {}
    },
    noBianjieEntranceTTBoolean: {
      type: Boolean,
      value: !1
    },
    passengerAdjustSwitch: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    allAdultsPassengers: [],
    isLogin: !1,
    isNewChildPolicy: !1,
    adults: 0,
    children: 0,
    adMembers: [],
    adMemberIndex: -1,
    registerAllNum: 0,
    internalStyle: "",
    externalStyle: "padding: 0;",
    source: {},
    ffSource: {},
    showFFPassenger: !1,
    adAutoMembers: [],
    adAutoMembersChecked: !1,
    btnValid: !1,
    adRegister3Key: {
      name: "",
      certNo: "",
      phone: "",
      type: 1
    },
    adVerify3Key: {
      name: "",
      certNo: "",
      phone: "",
      certType: 1
    },
    isAuthRealname: !1,
    isRegist: !1,
    btnVerifyValid: !1,
    airlinesCode: "",
    ffComponentComplete: !1,
    travelTogegherData: {
      userCount: 0,
      isFirstUse: !1,
      isToShare: !0,
      showFirstGuide: !1,
      isNewUser: !1,
      isShared: !1,
      joinCount: 0,
      isSharedMax: 0
    },
    inputDisabled: !1,
    cashTipCollapsed: !0,
    tfDeductCollapsed: !0,
    handleInput: {
      focus: !1,
      error: ""
    },
    hasFFPassList: 0,
    kkPhoneInfo: {
      name: "",
      phone: "",
      hasReplaced: !1,
      hasClosed: !1
    },
    registerAlladMember: [],
    mailInputFocus: !1,
    seniorDiscountPassengerFlags: []
  },
  ready: function() {},
  methods: {
    updateSeniorDiscountPassengers: function() {
      var e = this.data,
        t = e.passengers,
        a = void 0 === t ? [] : t,
        r = e.planInfo,
        i = void 0 === r ? {} : r,
        n = e.transferType,
        s = i.trafficInfos || [],
        o = ((["TT", "TTT"].includes(n) ? s.find((function(e) {
          return e && e.oldFlag
        })) : null) || {}).fromDateTime || "";
      if (Array.isArray(a) && a.length && o) {
        var d = a.map((function(e) {
          if (!(1 == e.buyType || 1 == e.pType || 4 == e.pType || 4 == e.buyType) || !e.birthday) return !1;
          var t = (0, p.getAgeNumberNew)(e.birthday, o);
          return !Number.isNaN(Number(t)) && t >= 60
        }));
        this.setData({
          seniorDiscountPassengerFlags: d
        })
      } else this.setData({
        seniorDiscountPassengerFlags: []
      })
    },
    clearMailInput: function() {
      this.setData({
        email: ""
      })
    },
    handleCashTipCollapsed: function() {
      var e = this.data,
        t = e.tfCashBackInfo,
        a = e.tfDeductInfo,
        r = e.cashTipCollapsed;
      a && a.deductCode && t && t.amount ? this.setData({
        cashTipCollapsed: !r,
        tfDeductCollapsed: !r
      }) : this.handleTFDeductCollapsed()
    },
    handleTFDeductCollapsed: function() {
      var e = this.data,
        t = e.tfCashBackInfo,
        a = e.tfDeductCollapsed;
      t && t.amount || this.setData({
        tfDeductCollapsed: !a
      })
    },
    firstAddWeChatFriends: function() {
      var e = this.selectComponent("#tTogetherPop");
      e && e.hidePopMasker(), this.addWeChatFriends()
    },
    addWeChatFriends: (s = n(e().mark((function t() {
      var a, r = this;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (a = function() {
                var e = r.data.travelTogegherData;
                if (console.log("ttData", e), e.isFirstUse) {
                  w.setFirstUseFlag();
                  var t = r.selectComponent("#tTogetherPop");
                  return t && t.showPopMasker(), void r.setData({
                    "travelTogegherData.isToShare": !0,
                    "travelTogegherData.isFirstUse": !1
                  })
                }
                e.isToShare ? (e.isShared && r.setData({
                  "travelTogegherData.isToShare": !1
                }), e.isShared || r.setData({
                  "travelTogegherData.isShared": !0,
                  "travelTogegherData.isToShare": !1
                }), w.setIsToShare(!0)) : w.setIsToShare(!1);
                var a = r.data.planInfo.trafficInfos || [],
                  i = a[0] || {},
                  n = a[1] || {},
                  s = {
                    trainNo: i.trafficNo || "",
                    fromCity: r.data.planInfo.fromCity,
                    fromCityCode: i.fromStationCode,
                    toCity: r.data.planInfo.toCity,
                    toCityCode: n.toStationCode,
                    fromDateTime: i.fromDateTime,
                    fromDate: i.fromDateTime.split(" ")[0],
                    fromTime: i.fromTime,
                    seatName: i.seating.seatName,
                    seatName2: n ? n.seating.seatName : "",
                    toTime: n.toTime,
                    isHaveG: n ? -1 != i.trainClass.indexOf("G") || -1 != n.trainClass.indexOf("G") : -1 != i.trainClass.indexOf("G"),
                    toDateTime: n.toDateTime,
                    arrStationCode: i.toStationCode,
                    depStationCode: i.fromStationCode,
                    trainCode: i.trainCode
                  };
                w.setUserTrigger(!0), r.isTogetherOrdering(s, !0)
              }, !this.data.travelTogegherData.isSharedMax) {
              e.next = 5;
              break
            }
            return wx.showModal({
              title: "",
              content: "您的乘客列表已达上限，好友无法加入，如需添加，请删除不常用的联系人后继续邀请",
              showCancel: !1,
              confirmText: "知道了",
              confirmColor: "#00C777",
              success: function(e) {
                e.confirm || e.cancel
              }
            }), e.abrupt("return");
          case 5:
            a && a();
          case 6:
          case "end":
            return e.stop()
        }
      }), t, this)
    }))), function() {
      return s.apply(this, arguments)
    }),
    isTogetherOrdering: function(e) {
      var t = v.findMuchPageUrlAt(["page/mergeTrain/wisdomtravel/book2/book2"]); - 1 !== t && getCurrentPages()[t].isTogetherIng(!0)
    },
    handleFFComponents: function(e) {
      e && ("FF" === this.data.transferType ? this.setData({
        showFFPassenger: !0
      }) : this.setData({
        showFFPassenger: !1
      }))
    },
    getPassengerType: function(e, t) {
      var a = wx.tcDate(e).diff(t, "year");
      return a >= 12 ? 1 : a >= 2 ? 2 : 3
    },
    showByChildDetail: function() {
      var e = this.selectComponent("#buyChildDesp");
      e.setConfig({
        title: "儿童票购票须知详情",
        zIndex: 111
      }), e.showPopMasker()
    },
    setAuthoShowPoint: function() {
      var e = this.data,
        t = e.airMidendConfig,
        a = e.passengers;
      e.transferType, !this.isAuthoShow && t && t.needAutho && a.length && (this.isAuthoShow = !0)
    },
    init: function() {
      var t = this;
      return n(e().mark((function a() {
        var r, i, n, s, o;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              r = !(!T.getTrainLogged() || !T.getTrainUser()), i = t.data, n = i.transferType, s = i.isNewChildPolicy, i.airMidendConfig, !s && ["TF", "FT", "TT", "TTT"].indexOf(n) > -1 && t.setData({
                isNewChildPolicy: !0
              }), t.setData({
                isLogin: r
              }), v.pushEvent("hxwx-new-txy-yqhy-show", {
                trafficType: t.data.transferType
              }), setTimeout((function() {
                t.getShareJoinCount()
              }), 100), o = {}, w.isFirstUse((function(e) {
                var t = 0;
                e && (t = w.getUserCount()), o = {
                  userCount: t,
                  isFirstUse: e
                }
              })), t.setData({
                "travelTogegherData.userCount": o.userCount,
                "travelTogegherData.isFirstUse": o.isFirstUse,
                "travelTogegherData.isShared": w.isShared,
                "travelTogegherData.isToShare": !w.isShared
              });
            case 9:
            case "end":
              return e.stop()
          }
        }), a, t)
      })))()
    },
    setIsShared: function() {
      this.setData({
        "travelTogegherData.isShared": w.isShared,
        "travelTogegherData.isToShare": !w.isShared
      })
    },
    getShareJoinCount: function(t) {
      var a = this;
      return n(e().mark((function r() {
        var i, n, s, o, d, h, l, f, g, p, m, y;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = T.getTrainUser(), n = void 0, s = ["TT", "TTT"].includes(a.data.transferType), o = [], s && ((d = getApp() || {}).globalData.train = d.globalData.train || {}, n = d.globalData.train.isHxEticketsUseTcPassenger), h = !n && T.getTrainLogged() && i && i.username, console.log("accountName458", h), l = (0, u.getIsEticketStatus)(a.getShelfAll()), !h || l) {
                e.next = 16;
                break
              }
              return e.next = 11, (0, c.get12306PassengerList)({
                username: h
              });
            case 11:
              (f = e.sent) && f.data && f.data.passengerList && f.data.passengerList.length >= 15 && a.setData({
                "travelTogegherData.isSharedMax": 1
              }), o = v.getStorage("train.selectPassengerListNew_WX_Friends") || [], e.next = 17;
              break;
            case 16:
              a.setData({
                "travelTogegherData.isSharedMax": 0
              });
            case 17:
              g = "train.selectPassengerListNew_" + (h || "TC"), console.log("_selectPassengerListKey473", g), p = (v.getStorage(g) || []).concat(o), m = 0, p.forEach((function(e) {
                (1 == e.isChecked || 2 == e.isChecked) && 1 == e.passSource && 1 == e.addType && m++
              })), a.setData({
                "travelTogegherData.joinCount": m
              }), y = v.findMuchPageUrlAt(["/newpassenger/list/list"]), (t || w.isShared) && y > -1 && setTimeout((function() {
                var e = getCurrentPages()[y];
                e && e.refreshWxFriends({
                  fromWxFriendsSocket: !1,
                  fromTogethorOrderExpire: t,
                  wxJoinCount: m
                })
              }), 1);
            case 25:
            case "end":
              return e.stop()
          }
        }), r, a)
      })))()
    },
    handlePhoneInput: function(e) {
      var t = e.detail.value,
        a = this.data.handleInput.error;
      (/^1[2-9]\d{9}$/.test(t.replace(/\s*/g, "")) || "" == t) && (a = ""), t = y.formatMobile(t), this.setData({
        phone: t,
        "handleInput.error": a
      })
    },
    handleMailInput: function(e) {
      var t = e.detail.value;
      this.setData({
        email: t,
        mailError: "",
        mailInputFocus: !0
      }), this.data.showMailInput && v.pushEvent("hxwx-new-txy-ckxx-yxdj-click", {
        trafficType: this.data.transferType
      })
    },
    handleMailBlur: function() {
      var e = this;
      setTimeout((function() {
        e.setData({
          mailInputFocus: !1
        })
      }), 500)
    },
    handleMailFocus: function() {
      this.setData({
        mailInputFocus: !0
      })
    },
    adultsAndChildren: function(e) {
      var t = this,
        a = 0,
        r = 0,
        i = e.length;
      e.forEach((function(e) {
        "FF" == t.data.transferType ? 1 == e.linkerType ? a++ : 2 == e.linkerType && r++ : 1 == e.pType || 3 == e.pType && 3 != e.buyType || 4 == e.pType ? a++ : 1 != e.buyType && 2 == e.pType && r++
      })), r > 0 && this.pushNewChildEvt("bk2-childtip-show"), this.setData({
        totalNum: i,
        adults: a,
        children: r
      })
    },
    queryAirMember: function(e) {
      var t = this;
      e = e || [];
      var a = this.data,
        r = a.airMidendConfig,
        n = a.planInfo,
        s = a.tempInfos,
        o = a.transferType,
        d = a.trielementsPassengers,
        u = a.isRegist,
        h = n.trafficInfos,
        l = this;
      if (h && r && s && (!r || r.isVipPrice)) {
        var f = [],
          g = function(e) {
            var t = s.filter((function(t) {
              return ((t || {}).cabin || {}).carrier == e
            }));
            return t.length && (t[0].cabin || {}).supplierId || ""
          },
          m = function(e) {
            var t = {
                first: "",
                last: ""
              },
              a = (e = e || "").split("");
            return t.first = a[0], t.last = a.slice(1).join(""), t
          },
          y = function(e) {
            for (var t = "", a = l.data.passengers, r = 0; r < a.length; r++) a[r].name == e.name && a[r].certNo == e.certNo && (t = a[r].birthday);
            return t.split(" ")[0]
          },
          T = function(e) {
            for (var t = "", a = l.data.passengers, r = 0; r < a.length; r++) a[r].name == e.name && a[r].certNo == e.certNo && (t = a[r].mobile || e.phoneNo, "FF" !== o && (t = a[r].contactPhone || ""));
            return t
          };
        if (r.needAirMd && d && d.length && !u && 1 === r.orderPassengerLimit && (e = e.filter((function(e) {
            return d.find((function(t) {
              return t.certNo == e.certNo
            }))
          })), this.setData({
            show3keyBanBuyTip: !e.length
          }), !e.length)) return this.triggerEvent("setRegisterMembers", {
          registerMembers: [],
          synRegisterMembers: []
        }), void this.setData({
          adMembers: [],
          adMemberIndex: -1,
          registerAllNum: 0,
          registerAlladMember: []
        });
        var C = e.map((function(e) {
            return {
              name: e.name,
              certNo: e.certNo,
              certType: "FF" == o ? e.certType : (0, p.convertIdType)(e.cardType),
              phoneNo: "FF" == o ? e.mobile : e.contactPhone
            }
          })),
          b = [2];
        if (r && r.orderPassengerLimit && ([5, 6].indexOf(r.orderPassengerLimit) > -1 && (b = [1]), [3, 4].indexOf(r.orderPassengerLimit) > -1 && (b = [3])), r && 3 == r.routerType)
          for (var x = 0; x < h.length; x++) {
            var w = {
              airline: h[x].airlineCode,
              flyerList: C,
              typeList: b,
              ruleId: ((s[x] || {}).cabin || {}).fareRuleId || ""
            };
            r.airCode ? r.airCode && r.airCode == w.airline && f.push(w) : f.push(w)
          } else {
            var S = (r || {}).routerType,
              P = {
                airline: 1 == S ? h[0].airlineCode : h[1].airlineCode,
                flyerList: C,
                typeList: b,
                ruleId: (s.find((function(e) {
                  return e.routeNo == S
                })) || {}).cabin.fareRuleId || ""
              };
            r.airCode ? r.airCode == P.airline && f.push(P) : f.push(P)
          }
        r && e && e.length && f.length && (0, c.queryAirMember)({
          airMemberQueryList: f
        }).then((function(e) {
          for (var a = ((e || {}).data || {}).values || [], n = [], d = {}, c = 0; c < a.length; c++) d[a[c].airline] = !1;
          for (var u = 0, h = 0, l = 0, f = !1, p = r || {}, C = p.orderPassengerLimit, b = p.authoStatus, x = p.authoedMember, w = function(e) {
              for (var t = a[e].flyerResultList || [], r = a[e].airline || "", i = 0; i < t.length; i++)
                if (l += 1, t[i].newCustomer && (u += 1), t[i].airRealNameMember && (h += 1), b && x && x.name == t[i].name && x.certNo == t[i].certNo && (f = !0), t[i].airMember) d[r] = !0;
                else {
                  var o = t[i],
                    c = s.findIndex((function(e) {
                      return (e.cabin || {}).carrier == r && "00000" != (e.cabin || {}).fareRuleId
                    })),
                    p = {
                      airCode: r,
                      supplierId: g(r),
                      cnLastName: m(o.name).first,
                      cnFirstName: m(o.name).last,
                      idNo: o.certNo,
                      idType: o.certType,
                      mobile: T(o),
                      birthday: y(o),
                      areaType: "10080",
                      ruleId: ((s[c] || {}).cabin || {}).fareRuleId || "",
                      productSign: ((s[c] || {}).cabin || {}).opt || ""
                    };
                  n.push(p)
                }
            }, S = 0; S < a.length; S++) w(S);
          var P = !0;
          if (!1 === r.registerAll)
            for (var D in d) d[D] ? n = n.filter((function(e) {
              return e.airCode != D
            })) : P = !1;
          var N = r.registerAll ? n.length : 0;
          t.setData({
            adMembers: [],
            adMemberIndex: -1,
            registerAlladMember: []
          });
          var k = !1;
          switch (C) {
            case 5:
              if (u > 0) t.triggerEvent("setRegisterMembers", {
                registerMembers: [],
                synRegisterMembers: []
              });
              else {
                v.pushEvent("hxwx-new-txy-hsxkhyjy-show", {
                  trafficType: o,
                  orderPassengerLimit: 5
                });
                var I = "请选择非航司会员的乘客，才可享受会员价下单",
                  F = "我知道了";
                v.showAlertMsg({
                  msg: I,
                  btnText: F
                }), t.popPoint([I], [F], [F])
              }
              k = !0;
              break;
            case 6:
              if (u == l) t.triggerEvent("setRegisterMembers", {
                registerMembers: [],
                synRegisterMembers: []
              });
              else {
                v.pushEvent("hxwx-new-txy-hsxkhyjy-show", {
                  trafficType: o,
                  orderPassengerLimit: 6
                });
                var A = "请选择非航司会员的乘客，才可享受会员价下单",
                  M = "我知道了";
                v.showAlertMsg({
                  msg: A,
                  btnText: M
                }), t.popPoint([A], [M], [M])
              }
              k = !0;
              break;
            case 3:
              if (h > 0) t.triggerEvent("setRegisterMembers", {
                registerMembers: [],
                synRegisterMembers: []
              });
              else {
                v.pushEvent("hxwx-new-txy-hssmrzjy-show", {
                  trafficType: o,
                  orderPassengerLimit: 3
                });
                var L = "请选择航司实名认证会员的乘客，才可享受会员价下单",
                  E = "我知道了";
                v.showAlertMsg({
                  msg: L,
                  btnText: E
                }), t.popPoint([L], [E], [E])
              }
              k = !0;
              break;
            case 4:
              if (h == l) t.triggerEvent("setRegisterMembers", {
                registerMembers: [],
                synRegisterMembers: []
              });
              else {
                v.pushEvent("hxwx-new-txy-hssmrzjy-show", {
                  trafficType: o,
                  orderPassengerLimit: 4
                });
                var j = "请选择航司实名认证会员的乘客，才可享受会员价下单",
                  B = "我知道了";
                v.showAlertMsg({
                  msg: j,
                  btnText: B
                }), t.popPoint([j], [B], [B])
              }
              k = !0;
              break;
            case 7:
              t.airValues = [], !0 === b && x && !f ? (t.airValues = a, k = !0) : !1 === b && (k = !0)
          }
          if (!k) {
            if (P && !1 === r.registerAll) return void t.triggerEvent("setRegisterMembers", {
              registerMembers: [],
              synRegisterMembers: []
            });
            0 == r.registerAll ? (t.allSynRegisterMembers = n, t.getAdMemberList(n)) : t.setData({
              registerAlladMember: n
            });
            var O = [],
              R = [],
              V = t.data.adMembers.find((function(e) {
                return e.checked
              }));
            r.registerType > 0 ? (O = (n = n || []).map((function(e) {
              return e.idNo
            })), O = [].concat(i(new Set(O))), 0 == r.registerAll && O.length && (O = [O.find((function(e) {
              return e == V.certNo
            }))])) : (R = n, 0 == r.registerAll && n.length && (R = R.filter((function(e) {
              return e.idNo == V.certNo
            })))), t.triggerEvent("setRegisterMembers", {
              registerMembers: O,
              synRegisterMembers: R
            }), t.setData({
              registerAllNum: N
            })
          }
        }))
      }
    },
    showAuthoPop: function() {
      var e = this.data,
        t = e.airMidendConfig,
        a = (e.planInfo, e.tempInfos, e.transferType),
        r = !1,
        i = t || {},
        n = i.orderPassengerLimit,
        s = i.authoStatus,
        o = i.authoedMember;
      if (7 != n) return !0;
      var d = this.airValues || [];
      if (!d.length) return !0;
      for (var c = 0; c < d.length; c++)
        for (var u = d[c].flyerResultList || [], h = 0; h < u.length; h++) s && o && o.name == u[h].name && o.certNo == u[h].certNo && (r = !0);
      if (!0 === s && o && !r) {
        var l = "乘客需包含【" + o.name + "】，才可享受会员价下单",
          f = "我知道了";
        return v.showAlertMsg({
          msg: l,
          btnText: f
        }), this.popPoint([l], [f], [f]), v.pushEvent("hxwx-new-txy-xdckzhbr-show", {
          trafficType: a
        }), !1
      }
      return !0
    },
    getAdMemberList: function(e) {
      var t = this,
        a = this.data.passengers;
      if (["FF", "FT", "TF"].indexOf(this.data.transferType) > -1 && a.length) {
        var r = function() {
          var r = e || [],
            i = t.data.adMemberIndex;
          if (!r.length) return t.setData({
            adMembers: [],
            adMemberIndex: -1
          }), {
            v: void 0
          };
          i = 0 > i ? 0 : i;
          for (var n = [], s = function(e) {
              var t = a.findIndex((function(t) {
                return t.certNo == r[e].idNo
              }));
              if (t > -1) {
                var i = a[t];
                i.checked = !1;
                var s = n.findIndex((function(e) {
                  return e.certNo == i.certNo
                })); - 1 == s && n.push(i)
              }
            }, o = 0; o < r.length; o++) s(o);
          n.length ? n[i].checked = !0 : i = -1, t.setData({
            adMembers: n,
            adMemberIndex: i
          }), t.triggerEvent("setRegisterMembers", {
            registerMembers: [],
            synRegisterMembers: [r[i]]
          })
        }();
        if ("object" === (void 0 === r ? "undefined" : d(r))) return r.v
      }
    },
    addOrEditPassenger: function() {
      var e = this.data,
        t = e.transferType,
        a = e.convenientStatus;
      if (["TB", "BT", "TF", "FT"].indexOf(t) > -1) {
        var r = !(!T.getTrainLogged() || !T.getTrainUser());
        if (!a) return this.triggerEvent("showConvenient");
        if ("12306" === a && !r) return this.triggerEvent("handleToLogin")
      }
      this.addPassenger()
    },
    getRouteInfo: function(e) {
      var t = {},
        a = {
          F: "飞机",
          I: "飞机",
          T: "火车",
          B: "汽车"
        };
      return e.forEach((function(e, r) {
        var i = 0 === r ? "第一程" : "第二程",
          n = "F" === e.routeType || "i" === e.routeType;
        t[i + "类型"] = a[e.routeType], t[i + "行程"] = n ? e.fromStationCode + "，" + e.toStationCode : e.fromStation + "，" + e.toStation, t[i + "共享航班号"] = n && e.isCodeShareFlight && e.operateFlight && e.operateFlight.flightNo || null, t[i + "飞机经停站"] = n && e.stopCount > 0 ? e.stopAirports : null, t[i + "出发时间"] = e.fromDateTime
      })), t
    },
    addPassenger: function() {
      var t = this;
      return n(e().mark((function a() {
        var r, i, n, s, d, u, h, f, g, m, y, T, C;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("FF" !== t.data.transferType) {
                e.next = 5;
                break
              }
              v.pushEvent("hxwx-new-txy-ckxx-tjck-click", {
                trafficType: "FF"
              }), t.goFFPassenger(), e.next = 29;
              break;
            case 5:
              if (!["TI", "IT"].includes(t.data.transferType)) {
                e.next = 25;
                break
              }
              if (!t._requestPssengers) {
                e.next = 8;
                break
              }
              return e.abrupt("return");
            case 8:
              return t._requestPssengers = !0, r = (0, p.uuid)(), i = t.data.routes || [], n = i.find((function(e) {
                return "I" === e.routeType
              })), s = i.find((function(e) {
                return "T" === e.routeType
              })), d = i[0] || {}, u = d.routeType, h = n.depCountryCode, f = n.arrCountryCode, g = n.arrCityCode, m = n.depCityCode, e.next = 18, (0, c.addPassengerByH5)({
                orderSerialId: r,
                handleType: 2,
                handleData: {
                  trip: {
                    flightArrCode: g,
                    flightDepCode: m,
                    depCountryCode: h,
                    arrCountryCode: f,
                    firstDepDate: "T" === u ? d.depDate : d.depDateTimeGmt8,
                    train: {
                      depStationCode: s.fromStationCode,
                      arrStationCode: s.toStationCode,
                      depDate: s.depDate,
                      depTime: s.depTime,
                      arrDate: s.arrDate,
                      arrTime: s.arrTime,
                      seatClass: s.seating.seatClassCode,
                      trainType: s.trainClass
                    }
                  },
                  checkedList: t.data.passengers,
                  certTypeLimits: null
                }
              });
            case 18:
              y = e.sent, T = 200 === y.code && y.data && y.data.data && 200 === y.data.code, t.setData({
                TIPassengerRequestId: T ? null : r
              }), t._requestPssengers = !1, T && (v.setStorage("_iflight_passengers_id", r), t.goIFlightPassengersList(r)), e.next = 29;
              break;
            case 25:
              ["TF", "FT"].indexOf(t.data.transferType) > -1 && l.default.set("book2_trainFlight", t.data.routes), C = ["TT", "TTT"].includes(t.data.transferType), t.data.bianjiePassengerPVal && C ? v.pushEvent("hxwx-new-txy-ckxx-tjck-click", o({}, t.data.bianjiePassengerPVal, {
                isShow: !t.data.foreHideBeancurd
              })) : v.pushEvent("hxwx-new-txy-ckxx-tjck-click", {
                trafficType: t.data.planInfo.trafficType
              }), t.goFXPassenger();
            case 29:
            case "end":
              return e.stop()
          }
        }), a, t)
      })))()
    },
    addChildrenPassenger: function() {
      var e = this.data.passengers;
      v.pushEvent("hxwx-new-txy-ckxx-tjet-click", {
        trafficType: this.data.planInfo.trafficType
      });
      var t = this.data.multiPersonPurchaseConfig;
      if ("FF" == this.data.transferType) {
        if (e.length >= 9) return wx.showToast({
          title: "最多只能添加9名乘客！",
          icon: "none"
        })
      } else {
        if (["TF", "FT", "BT", "TB"].indexOf(this.data.transferType) > -1 && e.length >= t.trainOtherNum) return wx.showToast({
          title: "最多只能添加" + t.trainOtherNum + "名乘客！",
          icon: "none"
        });
        var a = (0, u.getIsEticketStatus)(this.getShelfAll(), ["9049", "9504"]) ? t.trainNumEticket : t.trainNum12306;
        if (e.length >= a) return wx.showToast({
          title: "最多只能添加" + a + "名乘客！",
          icon: "none"
        })
      }
      if (!this.data.adults) {
        var r = "请先添加成人，再使用成人证件添加儿童（免填儿童证件）",
          i = "我知道了";
        return this.popPoint([r], [i], [i]), v.showAlertMsg({
          msg: r,
          btnText: i
        })
      }
      if (1 === this.data.adults) {
        var n = 0,
          s = e.filter((function(e, t) {
            return 1 == e.pType || 1 == e.buyType ? (n = t + 1, !0) : void 0
          }));
        return e.splice(n, 0, o({}, s[0], {
          isAccChild: 1,
          buyType: "2",
          pType: "2"
        })), void this.triggerEvent("updatePassengers", e)
      }
      if (this.data.adults > 1) {
        this.childrenInfo = this.selectComponent("#childrenInfo");
        var d = [];
        return e.forEach((function(e) {
          (1 == e.buyType || 1 == e.pType) && d.push(o({}, e))
        })), this.setData({
          allAdultsPassengers: d
        }), void(this.childrenInfo && this.childrenInfo.setConfig({
          showTouchBar: !1,
          zIndex: 110
        }).show())
      }
    },
    addChildrenPassenger2: function(e) {
      for (var t = e.currentTarget.dataset.item, a = this.data.passengers, r = 0; r < a.length; r++) {
        var i = a[r];
        if (i.name === t.name && i.certNo === t.certNo) {
          a.splice(r + 1, 0, o({}, t, {
            isAccChild: 1,
            buyType: "2",
            pType: "2",
            togetherChild: !0
          }));
          break
        }
      }
      this.triggerEvent("updatePassengers", a), this.childrenInfo && this.childrenInfo.hide()
    },
    goFXPassenger: function() {
      var e, t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      this.init();
      var a = this.data,
        i = a.airMidendConfig,
        n = a.isLogin,
        s = a.planInfo,
        d = a.combinationSeats,
        c = void 0 === d ? [] : d,
        h = a.transferType,
        l = a.bookType,
        f = a.multiFlag,
        g = a.bianjiePassengerPVal,
        m = a.passengers,
        T = a.convenientStatus,
        C = a.isBackLogin,
        b = a.curChannelShelf,
        x = ["TT", "TTT"].includes(h);
      x && v.pushEvent("hxwx-new-txy-ckxx-tjck-click", o({}, g, {
        isShow: !this.data.foreHideBeancurd,
        selectPassenger: m.map((function(e) {
          return e.name
        }))
      }));
      var w = s.trafficInfos || [],
        S = w[0] || {},
        P = w[1] || {},
        D = [],
        N = [],
        k = x && w.some((function(e) {
          return e.hkTraffic
        }));
      if (c.forEach((function(e) {
          D.push({
            num: e.firstSeat.seats,
            price: e.firstSeat.price,
            seatClassCode: e.firstSeat.seatClassCode,
            seatClassName: (e.firstSeat || {}).seatName
          }), N.push({
            num: e.secondSeat.seats,
            price: e.secondSeat.price,
            seatClassCode: e.secondSeat.seatClassCode,
            seatClassName: (e.secondSeat || {}).seatName
          })
        })), S && S.seating && P && P.seating) {
        var I = {
            trainNo: S.trafficNo || "",
            fromCity: s.fromCity,
            fromCityCode: S.fromStationCode,
            toCity: s.toCity,
            toCityCode: P.toStationCode,
            fromDateTime: S.fromDateTime,
            fromDate: (S.fromDateTime || "").split(" ")[0],
            fromTime: S.fromTime,
            seatName: (S.seating || {}).seatName,
            seatName2: P ? (P.seating || {}).seatName : "",
            toTime: P.toTime,
            isHaveG: P ? -1 != S.trainClass.indexOf("G") || -1 != P.trainClass.indexOf("G") : -1 != S.trainClass.indexOf("G"),
            toDateTime: P.toDateTime,
            arrStationCode: S.toStationCode,
            depStationCode: S.fromStationCode,
            trainAvs: D,
            trainCode: S.trainCode
          },
          F = i && i.marketing && i.marketing.mobileLimit && i.marketing.mobileLimit.orderLimit,
          A = "";
        ["TB", "BT"].includes(h) && T && (A = "bjgp" == T ? "便捷购票" : "12306购票");
        var M = w.some((function(e) {
            return e && e.oldFlag
          })),
          L = {};
        if (M) {
          var E = w.find((function(e) {
              return e && e.oldFlag
            })),
            j = v.shortObj(E, "feature.trainFlag", "");
          L = {
            trainFlag: j,
            depDate: (E.fromDateTime || "").split(" ")[0]
          }
        }
        var B = (this.data.planInfo || {}).isT_TG && ["TT", "TTT"].includes(this.data.transferType),
          O = y.jsonToQueryString(o((r(e = {
            from: "",
            isGrab: !1,
            isNormal: !0,
            isShowYiQiConfig: !0,
            showKyfwStudentType: 2,
            showTCStudentType: 2,
            showStudentType: !1,
            isCanDelOrEdit12306: !0,
            isOpenMixture: !1,
            stuType: "0",
            isFitKp: !1,
            noVerifyFrom: "0",
            chooseBuyMoreKp: !1,
            fromSource: "0",
            noVerifyTicket: "",
            isFromNoVerifyTD: "0",
            buyTicketType: !x || "12306split" != l && "12306youxiang" != l ? "" : "2",
            joinCount: this.data.travelTogegherData.joinCount,
            showTab: "",
            is12306PointsOpen: 0,
            trainInfo: JSON.stringify(I),
            hxFrom: "hx",
            trafficType: s.trafficType
          }, "trafficType", s.trafficType), r(e, "transferTraffic", s.transferTraffic), r(e, "isHKTrainFlag", k ? "1" : "0"), r(e, "hx", JSON.stringify({
            hxFrom: "hx",
            checkedKp: (0, u.getIsEticketStatus)(this.getShelfAll()),
            transferType: this.data.transferType,
            trafficType: s.trafficType,
            bookType: this.data.bookType || "",
            tdName: s.tdName || "",
            _tdName: A,
            flag: !0,
            isTrainPlane: "FT" === this.data.transferType || "TF" === this.data.transferType,
            isTrainBus: "TB" === this.data.transferType || "BT" === this.data.transferType,
            isTrainTrain: x,
            isSupportChild: [0, 1].indexOf(this.data.isSaleBabyTicket) > -1,
            isSupportStu: !1,
            isSupportCJ: this.data.canjunTypeConfig,
            exit12306ToLogin: !!("TT" == h && "prebook" == l || B),
            minNum: 1,
            ageLimit: null,
            isCanUsePassport: !1,
            isCanUseGangAoPass: !1,
            trainInfo2: x && ("12306split" != l || this.data.isCombineBook) ? {
              trainType: w[1].trainClass,
              seatName: (w[1].seating || {}).seatName,
              trainAvs: N,
              fromDate: P.fromDateTime.split(" ")[0],
              fromTime: P.fromTime,
              trainCode: P.trainCode,
              arrStationCode: P.toStationCode,
              depStationCode: P.fromStationCode,
              trainNo: P.trafficNo || ""
            } : null,
            multiPersonPurchaseConfig: this.data.multiPersonPurchaseConfig,
            shelfMultiOrder: this.data.shelfMultiOrder,
            routeInfo: JSON.stringify(this.getRouteInfo(w)),
            multiFlag: f,
            routeIndex: this.data.routeIndex,
            convenientStatus: this.data.convenientStatus,
            registerMobile: F,
            threeTrainKp: f && (0, u.getIsEticketStatus)(this.getShelfAll()) ? "1" : "0"
          })), r(e, "crossCountryType", this.data.isLaosTrain ? 1 : 0), e), L));
        if (!n && C && x) {
          if (t) {
            wx.setStorageSync("hx_trafficInfos_data", w);
            var R = getApp() || {},
              V = this.data.noBianjieEntranceTTBoolean;
            return R.globalData.train.extLoginPageArgs = (0, p.setTrainLoginExtLoginPageArgs)("慧行车次详情页", b, w, V, !0), this.triggerEvent("setTempVale", {
              isBackLogin: C
            }), void wx.navigateTo({
              url: "/page/mergeTrain/12306/login/login" + O
            })
          }
          return wx.navigateTo({
            url: "/page/mergeTrain/webapp/newpassenger/list/list" + O
          }), void this.triggerEvent("setTempVale")
        }
        var K = this.data.allAddValue.length && this.data.allAddValue.filter((function(e) {
          return e.extendInfo && !1 === e.extendInfo.attach12306
        })).length;
        if (!n && x && ("12306split" == l || "12306youxiang" == l || "prebook" == l || B) && !K) return wx.setStorageSync("hx_trafficInfos_data", w), void wx.navigateTo({
          url: "/page/mergeTrain/12306/login/login" + O
        });
        if (!n && x && "12306splitToCombine" == l && !K) return void this.triggerEvent("handleToLogin");
        wx.navigateTo({
          url: "/page/mergeTrain/webapp/newpassenger/list/list" + O
        }), this.triggerEvent("setTempVale")
      }
    },
    goFXNewPassenger: function(e, t) {
      e = e || {};
      var a = ["TT", "TTT"].includes(this.data.transferType);
      x.jumpDetailPage(o({}, e, {
        isAdd: !0,
        isGrab: !1,
        hx: JSON.stringify({
          flag: !0,
          isTrainPlane: "FT" === this.data.transferType || "TF" === this.data.transferType,
          isTrainBus: "TB" === this.data.transferType || "BT" === this.data.transferType,
          isTrainTrain: a,
          isSupportChild: !1,
          isSupportStu: !1,
          isSupportCJ: this.data.canjunTypeConfig,
          minNum: 1,
          ageLimit: null,
          isCanUsePassport: !1,
          isCanUseGangAoPass: !1,
          isFTAutho: t || !1
        })
      }))
    },
    goFFPassenger: function() {
      var e = this.data.airMidendConfig,
        t = this.data.planInfo.trafficInfos,
        a = t[0],
        r = t[1],
        i = "10" == a.seating.seats ? "A" : a.seating.seats,
        n = "10" == r.seating.seats ? "A" : r.seating.seats,
        s = {
          requeryDelta: 2,
          remainVerifyChild: !0,
          scope: 0,
          agedIsCanSelect: 1,
          traceId: f.default.traceId,
          flyDate: a.fromDateTime.split(" ")[0],
          landDate: r.toDateTime.split(" ")[0],
          airlineCodeList: [a.airlineCode, r.airlineCode],
          arriveCode: [a.toCityCode, r.toCityCode],
          departCode: [a.fromCityCode, r.fromCityCode],
          ticketNumList: [i, n],
          flightType: "4",
          isbtList: [a.seating.isSaleBabyTicket, r.seating.isSaleBabyTicket]
        };
      e && e.marketing && (s.marketing = e.marketing), e && e.needAutho && (s.isAuthPersonal = !0), v.setStorage("_flight_passenger_book2Source", s), wx.navigateTo({
        url: "/page/flightcommonPages/pages/passenger/list/list"
      })
    },
    handleUpdatePassengers: function(e) {
      var t = e.detail;
      this.triggerEvent("updatePassengers", t)
    },
    handleBeanUpdatePassenger: function(e) {
      var t = e.detail,
        a = t.checked,
        r = t.item,
        i = this.data.passengers;
      if (a) {
        var n = b.convertPassengers([r], r.is12306, !1, !1, !0);
        this.triggerEvent("updatePassengers", n.concat(i))
      } else {
        var s = i.findIndex((function(e) {
          return ((e.cardNo || "").indexOf("*") > -1 || (r.cardNo || "").indexOf("*") > -1 ? (0, p.compareWithAsterisk)(e.cardNo, r.cardNo, !0) : e.cardNo === r.cardNo) && e.name == r.name && e.cardType == r.cardType && e.pType == r.pType
        }));
        i && i[s] && this.delPassenger({
          currentTarget: {
            dataset: {
              index: s,
              item: i[s],
              beancurd: !0
            }
          }
        })
      }
    },
    handleNoAdults: function(e) {
      return 2 == e.pType && (2 == e.buyType || !e.buyType)
    },
    handleNoFitAdults: function(e) {
      var t = this.data,
        a = t.routes,
        r = t.transferType,
        i = t.routeIndex,
        n = t.bookType,
        s = a[0] || {},
        o = a[1] || {},
        d = s.fromDateTime || "",
        c = o.fromDateTime || "",
        u = !1,
        h = !1,
        l = ["TT", "TTT"].includes(r);
      return e.map((function(e) {
        var t = e.birthday,
          a = -1;
        if (l)
          if ("12306split" === n) {
            var s = 1 === i ? d : c;
            a = (0, p.getAgeNumberNew)(t, s)
          } else {
            var o = (0, p.getAgeNumberNew)(t, d),
              f = (0, p.getAgeNumberNew)(t, c);
            a = Math.min(o, f)
          }
        else if ("TF" === r || "FT" == r) {
          if (1 !== i) return !1;
          var g = 1 === i ? d : c;
          a = (0, p.getAgeNumberNew)(t, g)
        }
        e.tempAge = a, a >= 18 ? u = !0 : 14 >= a && (h = !0)
      })), !(u || !h) || void 0
    },
    delPassenger: function(t) {
      var a = this;
      return n(e().mark((function r() {
        var i, n, s, d, c, u, h, l, f, g, p, m, y, C;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = t.currentTarget.dataset, n = i.item, s = i.index, d = i.beancurd, c = a.data, u = c.passengers, h = c.transferType, l = ["TT", "TTT"].includes(h), f = ["IT", "TI"].includes(h), g = [], 1 == n.buyType || 1 == n.pType || l && 3 == n.pType ? u.forEach((function(e) {
                  e.name != n.name && e.certNo != n.certNo && g.push(o({}, e))
                })) : (u.splice(s, 1), g = u), !(g.length > 0)) {
                e.next = 18;
                break
              }
              if (!(["TT", "TF", "FT", "TTT"].indexOf(h) > -1 ? a.handleNoFitAdults(g) : g.every((function(e) {
                  return a.handleNoAdults(e)
                })))) {
                e.next = 18;
                break
              }
              return e.next = 11, a.deleteLastAdultOrNot();
            case 11:
              if (!e.sent) {
                e.next = 17;
                break
              }
              return d && a.triggerEvent("updateBeancurdPassengers"), e.abrupt("return");
            case 17:
              ["TT", "TF", "FT", "TTT"].indexOf(h) > -1 ? (p = g.filter((function(e) {
                return e.tempAge < 14
              })) || [], a.triggerEvent("unselectPassengerShare", {
                delChild: p
              }), g = g.filter((function(e) {
                return e.tempAge > 14
              }))) : g = g.filter((function(e) {
                return !(2 == e.pType && (2 == e.buyType || !e.buyType))
              }));
            case 18:
              a.triggerEvent("unselectPassengerShare", n), a.triggerEvent("updatePassengers", g), "FF" === a.data.transferType ? v.setStorage("_flight_passenger_domesticbook2Passengers", g) : f ? v.setStorage("train.selectIFlightPassengerList_TC", g) : (m = T.getTrainUser(), y = T.getTrainLogged() && m && m.username || "TC", C = "train.selectPassengerList_" + y, "TC" === y && v.setStorage("train.selectPassengerListNew_TC", g), v.setStorage(C, g));
            case 21:
            case "end":
              return e.stop()
          }
        }), r, a)
      })))()
    },
    deleteLastAdultOrNot: function() {
      var t = this;
      return new Promise((function(a) {
        var r;
        v.showConfirm("未满14周岁的儿童，应当随同18周岁以上成年人旅客出行，取消选中该乘客，会同时删除相应的儿童，是否仍要删除？", "不删除", "", "删除", (r = n(e().mark((function r(i) {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                a(i);
              case 1:
              case "end":
                return e.stop()
            }
          }), r, t)
        }))), function(e) {
          return r.apply(this, arguments)
        }))
      }))
    },
    getPhoneNumber: function(e) {
      var t = this;
      wx.tcCommon.showPrivacyAuthorization().then((function(a) {
        if (console.log(a, "showPrivacyAuthorization"), a.agree) {
          v.pushEvent("PrivacyAuthorization-Agree", {});
          var r = e.detail || {};
          r.iv && r.encryptedData && v.apiPost(f.default.h5Host + "/appapi/wxextend/getextendinfo", v.getApiPara({
            iv: r.iv,
            encryptedData: r.encryptedData
          }).para, (function(e, a) {
            var r = v.getApiData(e, a, !0) || {};
            if (r.phoneNumber) {
              var i = t.data.phone || "";
              (0, p.trim)(i) == r.phoneNumber ? v.showToast("微信手机号与原手机号一致") : t.setData({
                phone: y.formatMobile(r.phoneNumber)
              })
            }
          }), {
            showLoading: !0,
            header: {
              "Content-Type": "application/json"
            }
          })
        } else v.pushEvent("PrivacyAuthorization-Disagree", {})
      })), v.pushEvent("hxwx-new-txy-ckxx-sqsj-click", {
        trafficType: this.data.planInfo.trafficType
      })
    },
    tapPhoneNumberIcon: function() {
      var e = this;
      this.setData({
        inputDisabled: !0
      }), this.tapPhoneNumberIconTimeOut && clearTimeout(this.tapPhoneNumberIconTimeOut), this.tapPhoneNumberIconTimeOut = setTimeout((function() {
        e.setData({
          inputDisabled: !1
        })
      }), 600), "FF" === this.data.transferType && v.pushEvent("hxwx-new-txy-ckxx-sqsj-click")
    },
    getShelfAll: function() {
      var e = this.data,
        t = e.allAddValue,
        a = e.choosedSeatShelf,
        r = (e.is12306Split, [].concat(i(t)));
      return a.forEach((function(e) {
        e && e.value && e.value.forEach((function(e) {
          e.skuCode && e.num > 0 && r.push(e)
        }))
      })), r
    },
    pushNewChildEvt: function(e, t) {
      var a = this.data,
        r = a.transferType,
        i = a.isLogin;
      if (a.isNewChildPolicy) {
        var n = Object.assign({
          transferType: r,
          isLogin: i ? 1 : 0
        }, t || {});
        v.pushEvent(e, n)
      }
    },
    goChildrenInfo: function() {
      var e = f.default.h5Host + "/hcpzt/vitamin/instructions/tc?type=et";
      this.data.isNewChildPolicy && (e += "&version=2");
      var t = "/page/home/webview/webview?src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: t
      }), this.pushNewChildEvt("bk2-childtip-click")
    },
    goStudentInfo: function() {
      var e = f.default.h5Host + "/hcpzt/vitamin/instructions/tc?type=xs",
        t = "/page/home/webview/webview?src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: t
      })
    },
    goElderlyInfo: function() {
      var e = f.default.h5Host + "/hcpzt/vitamin/instructions/tc?type=ln",
        t = "/page/home/webview/webview?src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: t
      })
    },
    showAdmemberList: function() {
      var e = this.data,
        t = e.transferType,
        a = (e.airMidendConfig, this.selectComponent("#adMember"));
      a && a.setConfig({
        title: "请选择会员注册人",
        zIndex: 110
      }).show(), "FF" === t && (v.pushEvent("hxwx-new-txy-ckxx-ghhy-click"), this.popPoint(["请选择会员注册人"], ["确定"], ["确定"]))
    },
    chooseAdMember: function(e) {
      for (var t = e.currentTarget.dataset, a = t.item, r = t.index, i = this.data.adMembers, n = 0; n < i.length; n++) i[n].checked = !1;
      i[r].checked = !a.checked, this.setData({
        adMembers: i
      })
    },
    computedFFPlanInfo: function(e) {
      var t = this.data,
        a = t.studentAuthType,
        r = t.tempInfos,
        i = t.planInfo,
        n = t.filghtMemberTags,
        s = t.airMidendConfig,
        o = void 0 === s ? {} : s,
        d = t.transferType,
        c = i.trafficInfos,
        u = !1,
        h = !1;
      if (!o && (o = {}), e && (h = n.length > 0, u = o.need3keyAutho || !1), Array.isArray(c)) {
        if (["TF", "FT"].indexOf(d) > -1) return void this.handleFTSource(e, u, h);
        var l = c[0],
          g = c[1],
          p = "10" == l.seating.seats ? "A" : l.seating.seats,
          m = "10" == g.seating.seats ? "A" : g.seating.seats,
          y = r.some((function(e) {
            return e.cabin && 1 == e.cabin.mrt
          })),
          T = (o.marketing || {}).mobileLimit || {},
          v = {
            project: 1,
            requeryDelta: 2,
            remainVerifyChild: !0,
            scope: 0,
            agedIsCanSelect: 1,
            traceId: f.default.traceId,
            flyDate: l.fromDateTime.split(" ")[0],
            landDate: g.toDateTime.split(" ")[0],
            airlineCodeList: [l.airlineCode, g.airlineCode],
            arriveCode: [l.toCityCode, g.toCityCode],
            departCode: [l.fromCityCode, g.fromCityCode],
            ticketNumList: [p, m],
            flightType: "4",
            isbtList: [l.seating.isSaleBabyTicket, g.seating.isSaleBabyTicket],
            marketing: {
              studentTicket: y,
              studentAuthType: a,
              mobileLimit: T
            }
          },
          C = o.registerType,
          b = null;
        0 === C ? b = "SYNC" : 0 === C && (b = "ASYNC");
        var x = {
          isAuthRealname: u,
          tripleVerification: {
            isRegist: h
          },
          uAirConfig: {
            registerType: b,
            airCode: l.airlineCode
          }
        };
        e && (v = Object.assign({}, v, x)), this.setData({
          ffSource: v,
          isAuthRealname: u,
          isRegist: h,
          ffComponentComplete: !0
        })
      }
    },
    setFFPassBase: function() {
      var e = this.data,
        t = e.transferType,
        a = e.airMidendConfig,
        r = e.planInfo;
      if ("FF" == t) {
        var i = r.trafficInfos;
        if (i && !(i && i.length < 2)) {
          var n = ((a || {}).marketing || {}).mobileLimit || {},
            s = i[0],
            o = i[1],
            d = {
              traceId: f.default.traceId,
              departCode: [s.fromCityCode, o.fromCityCode],
              arriveCode: [s.toCityCode, o.toCityCode],
              flyDate: s.fromDateTime.split(" ")[0],
              landDate: o.toDateTime.split(" ")[0],
              airlineCodeList: [s.airlineCode, o.airlineCode],
              project: 1
            };
          n && n.needMobile && (d.mobileLimit = n), (0, h.setFFPass)("source", d)
        }
      }
    },
    handleFTSource: function(e, t, a) {
      if (e) {
        var r = {
          isAuthRealname: t,
          tripleVerification: {
            isRegist: a
          }
        };
        this.setData({
          ffSource: r,
          isAuthRealname: t,
          isRegist: a
        })
      }
    },
    initFFSource: function(e) {
      this.computedFFPlanInfo(e)
    },
    syncFFPassengersNew: function(e) {
      var t = wx.tcUtil.get(e, "detail.list") || [],
        a = wx.tcUtil.get(e, "detail.isFirstLoading") || !1,
        r = wx.tcUtil.get(e, "detail.opt") || {},
        i = t.filter((function(e) {
          return e.checked && !e.disabled
        })),
        n = t.find((function(e) {
          return e.isOwner
        })) || {},
        s = i.map((function(e) {
          e.buyType = e.linkerType, e.pType = e.linkerType, e.cardNo = e.certNo, e.cardType = e.certType, e.contactEmail = e.mail, e.certNoEncryption = e.certNo.replace(/^(.{2}).*(.{2})$/, "$1**************$2"), e.contactPhone = e.mobile, e.nationalityCode = e.nationalCode, e.name = (0, m.getFFPassName)(e, e.certType);
          var t = "0" === e.sex ? "2" : e.sex;
          return Object.assign({}, e, {
            sex: t
          })
        }));
      if (a) {
        var o = wx.getStorageSync("hx_minix_phone_ff"),
          d = wx.getStorageSync("hx_minix_phone");
        this.setData({
          phone: o || y.formatMobile((n || {}).mobile || "") || d
        })
      }
      if (s && 1 == s.length) {
        var c = y.formatMobile(s[0].mobile || "");
        c && (this.setData({
          "kkPhoneInfo.name": s[0].linkerName,
          "kkPhoneInfo.phone": c
        }), this.data.phone || this.setData({
          phone: c
        }))
      }
      this.triggerEvent("updatePassengers", s), this.updateAuthoMemberPop(r, s)
    },
    updateAuthoMemberPop: function(e, t) {
      if (t = t || [], (e = e || {}).addSelf) {
        var a = e.passId;
        if (a) {
          var r = this.data.adAutoMembers,
            i = t.findIndex((function(e) {
              return e.id == a
            }));
          r = r || [];
          for (var n = 0; n < r.length; n++) r[n].checked = !1;
          var s = (0, m.clone)(t[i]);
          s && (s.checked = !0, -1 == r.findIndex((function(e) {
            return e.certNo == s.certNo || e.cardNo == s.cardNo
          })) && r.push(s), this.setData({
            adAutoMembers: r
          }))
        }
      }
    },
    clsoePhoneTips: function() {
      this.setData({
        "kkPhoneInfo.hasClosed": !0
      }), wx.setStorageSync("hx_minix_phone_ff", this.data.phone)
    },
    replacePhone: function() {
      this.setData({
        "kkPhoneInfo.hasReplaced": !0,
        phone: this.data.kkPhoneInfo.phone
      }), wx.setStorageSync("hx_minix_phone_ff", this.data.phone)
    },
    handleSubmit: function() {
      var e = this.data,
        t = e.adMembers,
        a = e.airMidendConfig,
        r = t.findIndex((function(e) {
          return e.checked
        }));
      if (0 > r) wx.showToast({
        title: "请选择会员注册人",
        icon: "none"
      });
      else {
        this.setData({
          adMemberIndex: r
        });
        var i = this.selectComponent("#adMember");
        i && i.hide();
        var n = (this.allSynRegisterMembers || []).filter((function(e) {
            return e.idNo == t[r].certNo
          })),
          s = [],
          o = [];
        n.length && (a.registerType > 0 ? s = [n[0].idNo] : o = n), this.triggerEvent("setRegisterMembers", {
          registerMembers: s,
          synRegisterMembers: o
        })
      }
    },
    showAirMemberAuthoList: function() {
      var e = this.data,
        t = e.passengers,
        a = (e.transferType, JSON.parse(JSON.stringify(t || []))),
        r = !1;
      (a = a.filter((function(e) {
        return 1 == e.cardType
      }))).forEach((function(e) {
        return e.checked = !1
      })), 1 == a.length && (a[0].checked = !0, r = !0), this.setData({
        adAutoMembers: a,
        adAutoMembersChecked: r
      });
      var i = this.selectComponent("#adMemberAutho");
      i && i.setConfig({
        title: "请选择本人认证",
        zIndex: 110
      }).show(), this.popPoint(["请选择本人认证"], ["添加本人", "立即认证"], ["添加本人", "立即认证"])
    },
    closeAirMemberAuthoPop: function() {
      var e = this.selectComponent("#adMemberAutho");
      e && e.hide()
    },
    checkRealName: function() {
      var e = this.data,
        t = e.adAutoMembers,
        a = (e.transferType, (t || []).find((function(e) {
          return e.checked
        })));
      return a ? void this.triggerEvent("checkRealName", {
        authoMember: a
      }) : void v.showToast("请选择本人信息")
    },
    addSelf: function() {
      var e = this.data.transferType;
      if (this.triggerEvent("addSelf", {}), "FF" != e) {
        var t = !(!T.getTrainLogged() || !T.getTrainUser()),
          a = T.getTrainUser() || {};
        this.goFXNewPassenger({
          isLogin: t,
          userName: a.username || "",
          ownerPhone: a.ownerPhone || ""
        }, !0)
      } else(0, m.jumpPassEdit)({
        passId: "",
        setPersonal: !0,
        isOnlyIdentity: !0,
        addSelf: !0
      })
    },
    chooseAdAuthoMember: function(e) {
      for (var t = e.currentTarget.dataset, a = t.item, r = t.index, i = this.data.adAutoMembers, n = 0; n < i.length; n++) i[n].checked = !1;
      i[r].checked = !a.checked;
      var s = i[r].checked;
      this.setData({
        adAutoMembers: i,
        adAutoMembersChecked: s
      })
    },
    showAdMember3keyPop: function(e) {
      var t = {
        name: (e = e || {}).name,
        certNo: this.formatIdCard(e.certNo),
        phone: e.phone,
        type: e.type
      };
      this.setData({
        adRegister3Key: t
      });
      var a = this.selectComponent("#adMember3key");
      a && a.setConfig({
        title: "当前会员注册失败",
        zIndex: 110
      }).show(), this.check3KeyData(), this.popPoint(["请填写注册人真实的信息再次注册，才可享会员"], ["立即注册"], ["立即注册"])
    },
    showAdMemberVerify3keyPop: function() {
      var e = this.selectComponent("#adMemberVerify3key"),
        t = this.getEventData();
      v.pushEvent("hxwx-new-txy-hszc-smrzyd-show", t), e && e.setConfig({
        title: "实名认证",
        zIndex: 110,
        closeTouch: !0,
        isDealIphoneX: !0,
        exeCloseFn: !0,
        showCloseBtn: !1,
        closeFn: function() {}
      }).show(), this.popPoint(["根据航司规定，您需实名认证后才可预订该航司的会员价机票，请先完成实名认证，或更换其他产品。"], ["更换产品", "立即认证"], ["更换产品", "立即认证"])
    },
    changeProduct: function() {
      var e = this.getEventData();
      v.pushEvent("hxwx-new-txy-hszc-smrzyd-ghcp-click", e), wx.navigateBack()
    },
    getEventData: function() {
      var e = this.data,
        t = e.transferType,
        a = e.airMidendConfig,
        r = void 0 === a ? {} : a,
        i = e.routes,
        n = e.airlinesCode;
      !n && Array.isArray(i) && (n = (i.filter((function(e) {
        return "F" == e.routeType
      })) || []).map((function(e) {
        return e.airlineCode
      })).join(";"), this.setData({
        airlinesCode: n
      }));
      return {
        trafficType: t,
        registerAll: r.registerAll,
        requestID: "",
        airCode: n
      }
    },
    adMemberVerify: function() {
      var e = this.getEventData();
      v.pushEvent("hxwx-new-txy-hszc-smrzyd-ljrz-click", e), this.verifyNow()
    },
    registerNow: function() {
      var e = this.data.adRegister3Key;
      if (this.check3KeyData(!0)) {
        var t = function(e) {
          var t = {
              first: "",
              last: ""
            },
            a = (e = e || "").split("");
          return t.first = a[0], t.last = a.slice(1).join(""), t
        };
        e.name = (0, p.trim)(e.name), e.certNo = (0, p.trim)(e.certNo), e.phone = (0, p.trim)(e.phone);
        var a = {
          type: e.type,
          mobile: e.phone,
          idNo: e.certNo,
          cnLastName: t(e.name).first,
          cnFirstName: t(e.name).last,
          birthday: function(e) {
            return e.substring(6, 10) + "-" + e.substring(10, 12) + "-" + e.substring(12, 14) + " 00:00:00"
          }(e.certNo)
        };
        wx.showLoading({
          title: "加载中",
          mask: !0
        });
        var r = this.selectComponent("#adMember3key");
        r && r.hide(), setTimeout((function() {
          wx.hideLoading()
        }), 800), this.triggerEvent("registerNow", {
          memeber: a
        })
      }
    },
    formatIdCard: function(e) {
      return (e = e || "").length > 6 && e.length < 15 ? e.replace(/(\d{6})(\d{1})/g, "$1 $2") : e.length > 14 ? e.replace(/(\d{6})(\d{8})(\d{1})/g, "$1 $2 $3") : e
    },
    nameChange: function(e) {
      var t = e.detail.value;
      this.setData({
        "adRegister3Key.name": t
      }), this.check3KeyData()
    },
    nameBlur: function(e) {
      this.check3KeyData()
    },
    nameFocus: function() {
      this.check3KeyData()
    },
    certNoFocus: function(e) {
      this.check3KeyData()
    },
    certNoBlur: function(e) {
      var t = e.detail.value;
      this.setData({
        "adRegister3Key.certNo": this.formatIdCard(t)
      }), this.check3KeyData()
    },
    certNoChange: function(e) {
      var t = e.detail.value;
      this.setData({
        "adRegister3Key.certNo": this.formatIdCard(t)
      }), this.check3KeyData()
    },
    phoneChange: function(e) {
      var t = e.detail.value;
      this.setData({
        "adRegister3Key.phone": t
      }), this.check3KeyData()
    },
    phoneInputFocus: function(e) {
      this.check3KeyData()
    },
    focusInputBlur: function(e) {
      this.check3KeyData()
    },
    check3KeyData: function(e) {
      var t = this.data.adRegister3Key,
        a = t.name,
        r = t.certNo,
        i = t.phone,
        n = !0;
      a = a || "", r = r || "", i = i || "", a = (0, p.trim)(a), r = (0, p.trim)(r), i = (0, p.trim)(i);
      var s = "";
      return C.isTravelName(a) || (n = !1, s || (s = "请填写有效姓名")), C.isIdCard(r) || (n = !1, s || (s = "请填写有效身份证号")), C.isMobile(i) || (n = !1, s || (s = "请填写有效手机号")), this.setData({
        btnValid: n
      }), e && wx.showToast({
        title: s,
        icon: "none"
      }), n
    },
    nameVerifyChange: function(e) {
      var t = e.detail.value,
        a = {};
      a[e.target.dataset.forClear] = !t, this.setData(o({
        "adVerify3Key.name": t
      }, a))
    },
    certNoVerifyChange: function(e) {
      var t = e.detail.value,
        a = {};
      a[e.target.dataset.forClear] = !t, this.setData(o({
        "adVerify3Key.certNo": y.formatIdCard(t)
      }, a))
    },
    phoneVerifyChange: function(e) {
      var t = e.detail.value,
        a = {};
      a[e.target.dataset.forClear] = !t, this.setData(o({
        "adVerify3Key.phone": y.formatMobile(t)
      }, a))
    },
    phoneVerifyFocus: function(e) {
      var t = this.data.adVerify3Key.phone,
        a = {};
      a[e.target.dataset.forClear] = !t, this.setData(o({}, a))
    },
    certNoVerifyFocus: function(e) {
      var t = this.data.adVerify3Key.certNo,
        a = {};
      a[e.target.dataset.forClear] = !t, this.setData(o({}, a))
    },
    nameVerifyFocus: function(e) {
      var t = this.data.adVerify3Key.name,
        a = {};
      a[e.target.dataset.forClear] = !t, this.setData(o({}, a))
    },
    filterChinese: function(e) {
      return (e.match(/[\u4e00-\u9fa5]/g) || []).join("")
    },
    isPureChinese: function(e) {
      return /^[\u4e00-\u9fa5]+$/.test(e)
    },
    checkVerify3KeyData: function(e, t) {
      var a = this.data.adVerify3Key,
        r = a.name,
        i = a.certNo,
        n = a.phone,
        s = !0;
      r = r || "", i = i || "", n = n || "", r = (0, p.trim)(r), i = (0, p.trim)(i), n = (0, p.trim)(n);
      var o = "";
      return 1 !== r.length || t || (s = !1, o || (o = "请填写完整的姓名")), "name" !== t || this.isPureChinese(r) || (this.setData({
        "adVerify3Key.name": this.filterChinese(r)
      }), s = !1, o || (o = "名字需为汉字，已清除其他字符")), C.isTravelName(r) || t || (s = !1, o || (o = "请填写有效姓名")), C.isIdCard(i) || "certNo" !== t && t || (s = !1, o || (o = "请填写有效身份证号")), C.isMobile(n) || "phone" !== t && t || (s = !1, o || (o = "请填写有效手机号")), this.setData({
        btnVerifyValid: s
      }), e && o && !s && wx.showToast({
        title: o,
        icon: "none"
      }), s
    },
    verifyNow: function() {
      var e = this.data.adVerify3Key;
      this.checkVerify3KeyData(!0) && (e.name = (0, p.trim)(e.name), e.certNo = (0, p.trim)(e.certNo), e.phone = (0, p.trim)(e.phone), this.triggerEvent("verifyNow", {
        memeber: e
      }))
    },
    hideVerifyPop: function() {
      var e = this.selectComponent("#adMemberVerify3key");
      e && e.hide()
    },
    showVerifyBanTip: function() {
      var e = this.data.transferType;
      ["TF", "FT", "FF"].indexOf(e) > -1 && this.showAdMemberVerify3keyPop()
    },
    realnameSucceed: function(e) {
      var t = (e.detail || {}).passenger;
      t && this.triggerEvent("realnameSucceed", {
        passenger: t
      })
    },
    focusVerifyInputBlur: function(e) {
      var t = this.data.adVerify3Key,
        a = (e.currentTarget.dataset || {}).type,
        r = {};
      r[e.target.dataset.forClear] = !0, this.checkVerify3KeyData(!0, a), this.setData(o({
        adRegister3KeyOK: t.certNo && t.name && t.phone
      }, r))
    },
    clearInput: function(e) {
      var t = this,
        a = {};
      a[e.target.dataset.forProp] = "", a[e.target.dataset.forClear] = !0, setTimeout((function() {
        t.setData(a)
      }), 50)
    },
    showCashBackPop: function(e) {
      var t = this.selectComponent("#cashBackPop");
      t && t.show()
    },
    submitAddPassenger: function(e) {
      var t = this.selectComponent("#addPassenger");
      t && t.submit(null, e)
    },
    goIFlightPassengersList: function(e) {
      var t = g.webList.wxPrefix + "intlPassenger/list?dataKey=" + e;
      console.log("url -国际", t);
      var a = "/page/home/webview/webview?needwrap=1&src=" + encodeURIComponent(t);
      wx.navigateTo({
        url: a
      })
    },
    handlePhoneFocus: function(e) {
      var t = e.detail.value;
      this.data.handleInput.error;
      /^1[2-9]\d{9}$/.test(t.replace(/\s*/g, "")), this.setData({
        "handleInput.focus": !0
      })
    },
    handlePhoneBlur: function(e) {
      var t = e.detail.value,
        a = "*请填写正确的手机号码";
      (/^1[2-9]\d{9}$/.test(t.replace(/\s*/g, "")) || "" == t) && (a = ""), this.setData({
        "handleInput.focus": !1,
        "handleInput.error": a
      })
    },
    clearPhoneInput: function() {
      this.setData({
        phone: ""
      })
    },
    ffListLoad: function(e) {
      var t = wx.tcUtil.get(e, "detail.hasPassList") || 0;
      this.setData({
        hasFFPassList: t
      })
    },
    popPoint: function(e, t, a) {
      var r = (this.data.planInfo || {}).trafficInfos;
      if (r && 2 == r.length) {
        var i = {
          code: [r[0].fromStationCode, r[0].toStationCode, r[1].fromStationCode, r[1].toStationCode],
          time: [r[0].fromDateTime, r[0].toDateTime, r[1].fromDateTime, r[1].toDateTime],
          memberId: wx.getStorageSync("tongcheng.memberid") || "",
          text: e,
          btn: t,
          action: a
        };
        v.pushEvent("hxwx-new-txy-ckxx-cjrtc-show", i)
      }
    }
  }
});