require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function a(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function s(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function s(r, i) {
        try {
          var n = t[r](i),
            o = n.value
        } catch (e) {
          return void a(e)
        }
        return n.done ? void e(o) : Promise.resolve(o).then((function(e) {
          s("next", e)
        }), (function(e) {
          s("throw", e)
        }))
      }("next")
    }))
  }
}

function i() {
  return [f.passport, f.foreignPassport, f.foreignerReside]
}
var n, o = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  c = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var s in a) Object.prototype.hasOwnProperty.call(a, s) && (e[s] = a[s])
    }
    return e
  },
  d = a(require("../../../mergeTraincommon/new/script/reqService.js")),
  u = require("../../../mergeTraincommon/new/script/api.js"),
  p = (require("./../../../mergeTraincommon/new/script/shuntSet.js"), require("./../../../mergeTraincommon/new/model/passenger/index.js")),
  l = a(require("../pUtil")),
  h = require("../common/np"),
  f = h.AsSelfCertTypes,
  g = h.operatTypes,
  m = require("./../../../traincommon/script/common.js"),
  y = require("../../../../util/util.js"),
  C = require("../../../mergeTraincommon/script/tUtil.js"),
  T = require("../../../traincommon/script/validator.js"),
  v = require("../../../mergeTraincommon/script/user.js"),
  w = require("../../../traincommon/script/tCom.js"),
  x = require("../../../train/public/smart.js"),
  P = (require("../../../../util/regenerator-runtime.js"), require("../../../mergeTraincommon/script/codeVerify")),
  b = require("../../../../util/common.js"),
  k = getApp(),
  D = "11",
  N = "14",
  S = "36";
Page({
  data: {
    isPassportCert: !1,
    isUnIdCardChinaPassport: !1,
    lockedCountry: !1,
    CrossCtryTypes: p.CrossCtryTypes,
    noVerifyAb: !1,
    ckUtil: h.checkStatus,
    ptUtil: h.passTypes,
    passType: h.passTypes.toArray(),
    selectedPassType: null,
    sexType: h.sexTypes.toArray(),
    selectedSexType: null,
    selfCertTypes: h.selfCertTypes.toArray(),
    realCertIds: [],
    selfCertIds: [],
    realSelfMap: [],
    isLogin: !1,
    shownList: {
      enname: !1,
      bdate: !1,
      bcountry: !1
    },
    etStyle: {
      enName: !1,
      bDate: !1,
      bCountry: !1
    },
    hasIdcard: !1,
    hasIdcard1th: !1,
    hasPassport: !1,
    hasGatxz: !1,
    hasTwtxz: !1,
    hasFjlz: !1,
    hasGatjzz: !1,
    bornDateAlias: "",
    bornDate: "",
    sbornDate: "1900-01-01",
    ebornDate: y.format(new Date((new Date).getTime() - 864e5), "yyyy-MM-dd"),
    name: "",
    nameTips: "",
    countryTips: "",
    certNoTips: "",
    enXing: "",
    enMing: "",
    isIphx: wx.tcValidate.isIPhoneX(),
    addLock: !1,
    isShowCTTM: !1,
    cttmConfirm: {
      cancelText: "返回修改",
      confirmText: "确认无误",
      slotTitle: !0,
      slotMsg: !0
    },
    nameAutoFocus: !1,
    isShowNoCN: !1,
    noCNConfirm: {
      lang: "中文",
      cancelText: "暂不修改",
      confirmText: "去修改",
      cancelStyle: "color:#333",
      slotTitle: !0,
      slotMsg: !0
    },
    isShowCNP: !1,
    childPolicyConfirm: {
      cancelText: "购买儿童票",
      confirmText: "购买成人票",
      slotTitle: !0,
      title: "温馨提示",
      slotMsg: !0
    },
    passList: [],
    idCard: null,
    idCard1th: null,
    passport: null,
    twtxz: null,
    gatxz: null,
    fjlz: "",
    gatjzz: "",
    operat: "1",
    showCertDiscern: !1,
    currentCardInfo: null,
    certId: "",
    certText: "",
    passenger: null,
    isShowSearchComp: !1,
    searchResultList: [],
    searchType: "",
    ctyName: "",
    ctyId: "",
    linkerId: "",
    lockEdit: !1,
    lockTcEdit: !1,
    certChangeLock: !1,
    phone: "",
    newPhone: "",
    email: "",
    phoneAndEmailConfig: {
      mobileShow: !1,
      content: ""
    },
    passPortChina: !1,
    phoneFocus: !1,
    emailFocus: !1,
    hideSubmit: !1,
    newETStyle: !1,
    backEditAni: null,
    countryEditAni: null,
    letIdCardGo: !1,
    isPerfect: !1,
    cardOverTime: !1,
    namePlaceholderText: "",
    invitationStatus: !1,
    from: "",
    showTrain: {},
    currCardType: "",
    hx: {
      flag: !1,
      isTrainPlane: !1,
      isTrainBus: !1,
      isTrainTrain: !1,
      isSupportChild: !1,
      isSupportStu: !1,
      isSupportCJ: !1,
      minNum: 1,
      ageLimit: null,
      isCanUsePassport: !1,
      isCanUseGangAoPass: !1,
      trainInfo2: {
        trainType: "",
        seatName: "",
        trainAvs: [],
        fromDate: "",
        fromTime: "",
        trainCode: ""
      },
      isFTAutho: !1
    },
    certTypeShortNames: h.certTypeShortNames,
    chooseCertType: !1,
    topNotice: "",
    showValidPassPort: !1,
    passportForceIntercept: !1,
    loveCare: k.globalData.train.isCareMode,
    crossCountryType: 0,
    infoExtract: {
      switch: !1,
      show: !1,
      text: "",
      showClear: !1,
      placeholder: "粘贴乘客信息，系统会自动识别帮您填入\r\n举例：张三，313233199010101234，18500001234"
    },
    loginAddUpperLimit: C.getPassNumLimitCfgSync().addUpperLimit,
    popCurrentName: "",
    childNewPolicy: !1,
    childNewPolicyForce: !1,
    childNewPolicyCurrent: 1,
    textareaStyle: ""
  },
  certListData: [],
  studentData: null,
  countryLists: [],
  onLoad: function(e) {
    var t = this;
    this.initHx(e), l.default.initHxData(this.data.hx);
    var a = this.data.hx;
    if ("invitation" == e.from) {
      this.inVitationFriendOrder = getApp().globalData.inVitationFriendOrder;
      var s = this.inVitationFriendOrder,
        r = s.trainData,
        i = s.train,
        n = r || {},
        o = s.seat || {};
      this.setData({
        showTrain: {
          fromDate: (n.fromDate || "").split(" ")[0],
          fromTime: n.fromTime,
          toTime: n.toTime,
          trainNo: n.trainNo,
          fromName: n.fromName,
          toName: n.toName,
          seatPrice: o.price,
          seatName: o.cn,
          crossDay: (i || {}).CrossDay
        }
      })
    }
    h.requestPassengerCompleteAB((function(e) {
      t.setData({
        phoneAndEmailConfig: e
      })
    })), this.getCommonGetConfigHKAndMacao();
    var c = C.getPassMobileNoVerifyAb();
    if (this.setData({
        noVerifyAb: c,
        crossCountryType: e.crossCountryType ? +e.crossCountryType : 0,
        chooseCertType: 1 == e.chooseCertType,
        from: e.from || "",
        isLogin: 1 == e.isLogin,
        operat: e.operat || "1",
        userName: e.userName || "",
        ownerPhone: e.ownerPhone || "",
        isGrab: "1" == e.isGrab,
        addSelf: "1" == e.isAddSelf,
        newETStyle: 1 != e.isLogin && "2" == e.operat,
        letIdCardGo: 1 == e.letIdCardGo,
        cardOverTime: 1 == e.cardOverTime,
        isPerfect: 1 == e.isPerfect
      }), "appendChild" === e.from && (this.setData({
        passType: this.data.passType.filter((function(e) {
          return 2 == e.id
        })) || this.data.passType,
        newPhone: e.phone || "",
        phone: e.phone || "",
        ownerPassnger: e.ownerPassnger || ""
      }), e._userKey && C.postH5TempData({
        userKey: e._userKey,
        data: "1"
      })), "1" == this.data.operat && h.isShowCertDiscern((function(e) {
        e && (t.setData({
          showCertDiscern: !0
        }), C.pushEvent("paizhaoshibie-show", t.data.isLogin ? "1" : "0"), t.pushHxEvt("bjy-paizhaoshibie-show"))
      })), this.getComponents(), 1 == this.data.crossCountryType && this.data.isLogin && (this.setData({
        passType: this.data.passType.filter((function(e) {
          return 1 == e.id || 2 == e.id
        }))
      }), e.certid = "5"), "1" === this.data.operat && (this.initSelectedPassType(e.ptype), this.initCertList(e.certid)), "2" === this.data.operat) {
      wx.setNavigationBarTitle({
        title: "编辑乘客"
      });
      var d = "string" == typeof e.passenger ? JSON.parse(e.passenger) : {};
      this.smoothDiffFrom12306(d, (function(e) {
        t.setData({
          passenger: e
        }), t.initPassInfo(), t.immediatelyVerif()
      }))
    }
    if (this.certPop.init(this.data.isLogin), a.isTrainPlane) {
      var u = "当前行程仅支持使用身份证" + (a.isCanUsePassport ? "或护照" : "") + "购票";
      this.certPop.revise({
        tips: u
      })
    }
    C.getMiniAppTipsData(), this.getChildNewPolicy(), this.data.isLogin || C.pushEvent("n-dg-xinzengchanglvye-show", "1" === this.data.operat ? "新增" : "编辑"), w.onCurrPageEvent("hideSubmitEvent", (function(e) {
      t.setData({
        hideSubmit: e
      })
    })), 1 == e.gangaoCountryInvalid && this.goBackEdit("countryEditAni"), b.page(C.getCurrPageUrl() + "?wxrefid=" + e.wxrefid, 2016, C.getPrevPageUrl(), "", "", "", "", "", "", "", "", "", ""), this.addNewCertTypesEvt("trainAddPassenger-show")
  },
  addNewCertTypesEvt: function(e, t) {
    var a = this.data,
      s = a.name,
      r = a.isLogin,
      i = a.realCertIds,
      n = a.selectedPassType,
      o = {
        Passenger: s,
        "12306是否登录": r ? "是" : "否",
        source: (i || [])[0] || "",
        Passengertype: (n || {}).id
      };
    t && Object.assign(o, t), C.pushEvent(e, o)
  },
  onReady: function() {
    this.data.chooseCertType && this.addOtherCert()
  },
  infoExtractTextChange: function(e) {
    var t = e.type,
      a = e.detail,
      s = (void 0 === a ? {} : a).value,
      r = void 0 === s ? "" : s,
      i = {
        "infoExtract.text": r,
        "infoExtract.showClear": "input" === t && !!r
      };
    this.setData(i)
  },
  infoExtractTextBlur: function() {
    this.setData({
      "infoExtract.showClear": !1
    })
  },
  infoExtractTextFocus: function() {
    var e = this.data.infoExtract;
    this.setData({
      "infoExtract.showClear": !!e.text
    })
  },
  clearInfoExtractText: function() {
    var t = this;
    return r(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, t.sleepX(1);
          case 2:
            t.setData({
              "infoExtract.text": "",
              "infoExtract.showClear": !1
            });
          case 3:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  getClipboardData: function() {
    var t = this;
    return r(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return C.pushEvent("PrivacyAuthorization"), e.abrupt("return", new Promise((function(e) {
              wx.tcCommon.showPrivacyAuthorization().then((function(t) {
                t.agree ? (C.pushEvent("PrivacyAuthorization-Agree"), wx.getClipboardData({
                  success: function(t) {
                    e(t.data)
                  },
                  fail: function(t) {
                    console.error(t), e(null)
                  }
                })) : (C.pushEvent("PrivacyAuthorization-Disagree"), e(null))
              }))
            })));
          case 2:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  infoExtractTap: function() {
    var t = this;
    return r(e().mark((function a() {
      var s, r, i, n, o, c, p;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (s = t.data.infoExtract.text || "") {
              e.next = 9;
              break
            }
            return e.next = 4, t.getClipboardData();
          case 4:
            if (s = e.sent) {
              e.next = 8;
              break
            }
            return C.showToast("未粘贴到有效内容"), e.abrupt("return");
          case 8:
            t.setData({
              "infoExtract.text": s
            });
          case 9:
            return C.showLoading("识别中..."), e.next = 12, d.default.apiPost(u.apiList.passExtractForMiniProgram, {
              text: s
            });
          case 12:
            if (e.t0 = e.sent, e.t0) {
              e.next = 15;
              break
            }
            e.t0 = {};
          case 15:
            for (c in r = e.t0, C.hideLoading(), i = [], n = {
                cName: {
                  text: "姓名",
                  fn: function(e) {
                    t.setData({
                      name: e
                    })
                  }
                },
                certNo: {
                  text: "证件号",
                  fn: function(e) {
                    if ("1" == r.certType) {
                      var a = [{
                        real: (t.data.isLogin ? h.kyCertTypes : h.tcCertTypes).idCard,
                        isFormatIdCertNo: !0,
                        certNo: e,
                        vpdate: "",
                        isDefault: 1
                      }];
                      t.certLists.fillCertInfo(a)
                    }
                  }
                },
                mobile: {
                  text: "手机号",
                  fn: function(e) {
                    t.setData({
                      phone: e,
                      newPhone: e
                    })
                  }
                }
              }, o = Object.keys(n), r) o.indexOf(c) > -1 && r[c] && ((p = n[c]).fn(r[c]), i.push(p));
            if (0 !== i.length) {
              e.next = 24;
              break
            }
            return C.showToast("识别失败"), e.abrupt("return");
          case 24:
            C.showToast(1 === i.length ? "已自动填入" + i[0].text : "已自动填入信息");
          case 25:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  initHx: function(e) {
    if (e.hx) {
      var t = (e.operat, this.data.passType),
        a = this.data.hx;
      try {
        var s = decodeURIComponent(e.hx);
        Object.assign(a, JSON.parse(s))
      } catch (e) {
        return void console.error(e)
      }
      var r = "";
      if (a.isTrainPlane || a.isTrainBus) {
        if (a.isTrainPlane) {
          var i = [];
          i.push(a.isCanUsePassport ? "仅支持身份证/护照" : "仅支持身份证"), i.push(a.isSupportChild ? "婴儿不支持买票" : "婴童不支持买票"), i.push("不支持买学生票"), r = "·" + i.join(" ·")
        } else r = "不支持购买儿童票、学生票";
        var n = [];
        a.isSupportCJ || n.push(h.passTypes.cj), a.isSupportStu || n.push(h.passTypes.student), a.isSupportChild || n.push(h.passTypes.children);
        for (var o = t.length - 1; o >= 0; o--) {
          var c = t[o];
          n.indexOf(c.id) > -1 && t.splice(o, 1)
        }
      }
      var d = {
        hx: a,
        topNotice: r,
        passType: t
      };
      this.setData(d)
    }
  },
  onShow: function() {
    this.unifiedVerifySuccessCallBack(), C.getH5PostData("allPassVerified") && (C.setStorage("train_getkyfwlist_type", 1), C.setStorage("train.import12306.record", "import_by_OtherPage"), wx.navigateBack())
  },
  focusInputBlur: function(e) {
    var t = {
        hideSubmit: !1
      },
      a = e.currentTarget.dataset || {};
    a.focusProp && (t[a.focusProp] = !1), this.setData(t)
  },
  getComponents: function() {
    this.certLists = this.selectComponent("#certLists"), this.certPop = this.selectComponent("#certPop"), this.usernameMask = this.selectComponent("#usernameMask"), this.tcPickerBornDate = this.selectComponent("#tcPickerBornDate")
  },
  nameChange: function(e) {
    var t = e.detail.value;
    (f.isPassport(this.data.certId) || f.gangAoPass == this.data.certId) && t && (t = t.toUpperCase()), this.setData({
      name: t
    }), this.immediatelyVerif()
  },
  nameBlur: function(e) {
    var t = e.detail.value;
    this.setData({
      namePlaceholderText: "",
      name: t
    })
  },
  nameFocus: function() {
    this.isCheckChinese() && this.setData({
      namePlaceholderText: "请使用简体中文（举例:王小明）"
    })
  },
  isCheckChinese: function() {
    var e = this.data.realCertIds || [],
      t = this.data.isLogin ? [h.kyCertTypes.gangAoPass, h.kyCertTypes.taiwanPass] : [h.tcCertTypes.gangAoPass, h.tcCertTypes.taiwanPass];
    return e.findIndex((function(e) {
      return t.findIndex((function(t) {
        return t == e
      })) >= 0
    })) >= 0
  },
  getSimplifiedChinese: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return C.showLoading(), e.next = 3, d.default.apiGet(u.apiList.checkComplexChinese, {
              word: t
            });
          case 3:
            return r = e.sent, C.hideLoading(), e.abrupt("return", r && r.simplifiedChinese);
          case 6:
          case "end":
            return e.stop()
        }
      }), s, a)
    })))()
  },
  showModifyNamePop: function() {
    var t = this;
    return r(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return t.wxModal = t.selectComponent("#wxModal"), e.abrupt("return", t.wxModal && new Promise((function(e) {
              t.wxModal.show({
                title: {
                  text: "温馨提示",
                  icon: "https://file.40017.cn/trainwechat/miniapp/travel-conflict-tips.png"
                },
                isSlot: !1,
                content: "经检测，发现您输入的乘客姓名中含中文（繁体），继续操作可能会导致后续购票失败，是否需要为您转为中文（简体）？",
                contentStyle: "color:#999;",
                button: [{
                  style: "color:#333;",
                  text: "暂不更改",
                  fn: function() {
                    e(!1)
                  }
                }, {
                  style: "font-weight:bold; color:#00C777;",
                  text: "立即更改",
                  fn: function() {
                    e(!0)
                  }
                }]
              })
            })));
          case 2:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  enXingChange: function(e) {
    var t = e.detail.value;
    this.setData({
      enXing: t
    })
  },
  enXingBlur: function(e) {
    var t = e.detail.value;
    this.setData({
      enXing: t
    })
  },
  enMingChange: function(e) {
    var t = e.detail.value;
    this.setData({
      enMing: t
    })
  },
  enMingBlur: function(e) {
    var t = e.detail.value;
    this.setData({
      enMing: t
    })
  },
  initPassInfo: function() {
    var t = this;
    return r(e().mark((function a() {
      var s, r, i, n, o, c, d, u, l, m, y, T, v, w, x;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (s = t.data, r = t.data.hx, i = s.passenger, n = i.certList || [], o = [], c = [], n.forEach((function(e) {
                e.certType == i.DefaultCertType ? o.unshift(Number(e.certType).toString()) : o.push(Number(e.certType).toString()), c.push({
                  real: e.certType,
                  certNo: e.certNo,
                  vpdate: 1 == t.options.cardOverTime ? "" : e.certActiveTime,
                  isDefault: e.isDefault || 0
                })
              })), (r.isTrainPlane || r.isTrainBus) && ((d = t.data.passType).find((function(e) {
                return e.id == i.passengerType
              })) || (u = h.passTypes.toArray(), (l = u.find((function(e) {
                return e.id == i.passengerType
              }))) && d.push(l), t.setData({
                passType: d
              }))), t.initSelectedPassType(i.passengerType), i.passengerType === s.ptUtil.student && (o = [(s.isLogin ? h.kyCertTypes : h.tcCertTypes).idCard]), t.updateCertIds(o), t.originalCertsInfo = JSON.parse(JSON.stringify(c)), t.certLists.fillCertInfo(c), t.setData({
                name: i.passengerName,
                linkerId: i.passengerId || "",
                Email: i.email || "",
                PostalCode: i.postalCode || "",
                Address: i.address || "",
                PhoneNo: i.phoneNo || "",
                MobileNo: i.mobile || "",
                lockEdit: s.isLogin && i.status == s.ckUtil.passCheck,
                lockTcEdit: !s.isLogin && !t.data.isPerfect,
                phone: i.mobile || i.Mobile || "",
                newPhone: s.isLogin && i.status != s.ckUtil.passCheck || !s.isLogin && t.data.isPerfect ? i.mobile || i.Mobile || "" : t.setDesensitization(i.mobile || i.Mobile || "", 3, -4),
                email: i.email || "",
                mobileStatus: i.mobileStatus
              }), -1 == C.getPassMobStatus(t.data.mobileStatus, s.isLogin) && (s.isLogin || (C.pushEvent("dgcl-bianjiyexiayibu-show", JSON.stringify({
                isGrab: s.isGrab ? "1" : "0"
              })), t.pushHxEvt("bjy-dgcl-bianjiyexiayibu-show"))), t.data.addLock || (m = s.sexType.find((function(e) {
                return e.id == i.sex
              })) || {}, t.setData({
                selectedSexType: m
              })), s.shownList.enname && t.setData({
                enXing: i.surname,
                enMing: i.givenName
              }), t.setData({
                bornDateAlias: i.bornDate
              }), s.shownList.bdate && t.setData({
                bornDate: i.bornDate
              }), y = s.selfCertIds, T = n.find((function(e) {
                return e.certType == p.CertTypes.gangAoPass
              })) || {}, v = t.checkSameElInDiffArray(y, t.getBcountryList(y, T.certNo)), w = y[0] == f.gangAoPass, !s.shownList.bcountry && !v) {
              e.next = 34;
              break
            }
            return e.next = 26, t.getAllCountry();
          case 26:
            if (x = e.sent, s.hasPassport && h.isChina(i.nationality || i.countryCode) ? s.passPortChina = !0 : s.passPortChina = !1, s.isLogin && s.operat === g.edit || w || i.nationality || i.countryCode || (i.nationalityName = ""), i.nationality && !i.nationalityName && (x || []).forEach((function(e) {
                (e.code || e.id) == i.nationality && (i.nationalityName = e.value)
              })), w && !i.nationality && (t.setData({
                countryTips: "请选择国家/地区"
              }), setTimeout((function() {
                t.selectCountry()
              }), 1e3)), !y || y[0] != f.passport && !w || !t.data.ctyId || !p.paerUtil.isChinaCode(t.data.ctyId)) {
              e.next = 33;
              break
            }
            return e.abrupt("return");
          case 33:
            t.setData({
              ctyName: i.nationalityName,
              ctyId: i.nationality || i.countryCode,
              passPortChina: s.passPortChina
            });
          case 34:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  smoothDiffFrom12306: function(e, t) {
    if (this.data.isLogin) {
      var a = e.certExpiryDate && -1 == e.certExpiryDate.indexOf("1900") ? e.certExpiryDate : "";
      e.certList = [{
        certType: e.cardType,
        certNo: e.cardNo,
        certActiveTime: a
      }], e.sex = "M" === e.sex ? "1" : "2", e.bornDate = e.bornDate ? y.format(e.bornDate, "yyyy-MM-dd") : "", e.canEditCertActiveTime = (p.CertTypes.isPassport(e.cardType) || e.cardType == p.CertTypes.gangAoPass) && !a, e.cardType == p.CertTypes.foreignerReside && (e.canEditCertActiveTime = !0, e.canEditBornDate = !0);
      var s = !a || y.parseDate(a).getTime() <= C.getDateOnly(d.default.getServerDate()).getTime();
      e.status == h.checkStatus.passCheck && s && (e.canEditCertActiveTime = !0), t && t(e)
    } else t && t(e)
  },
  initSelectedPassType: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
      t = this.data.passType.find((function(t) {
        return t.id == e
      })) || {};
    this.setSelectedPassType(t)
  },
  toggleSelectedPassType: function(e) {
    var t = this.data,
      a = e.currentTarget.dataset,
      s = this.data.passType.find((function(e) {
        return e.id == a.index
      })) || {};
    this.addNewCertTypesEvt("trainPassenger-type-click");
    var r = this.data.selectedPassType;
    !r || r.id === s.id || s.id !== t.ptUtil.student && s.id !== t.ptUtil.cj || this.toggleToStudentFromOther(), !r || r.id === s.id || r.id !== t.ptUtil.student && r.id !== t.ptUtil.cj || this.toggleToOtherFromStudent(), this.setSelectedPassType(s)
  },
  toggleToStudentFromOther: function() {
    this.realCertIdsBackUp = this.data.realCertIds;
    var e = (this.data.isLogin ? h.kyCertTypes : h.tcCertTypes).idCard;
    this.updateCertIds([e])
  },
  toggleToOtherFromStudent: function() {
    this.realCertIdsBackUp && this.updateCertIds(this.realCertIdsBackUp)
  },
  toggleSelectedSexType: function(e) {
    if (!this.data.addLock && !this.data.lockEdit) {
      var t = e.currentTarget.dataset,
        a = this.data.sexType.find((function(e) {
          return e.id == t.index
        })) || {};
      this.setData({
        selectedSexType: a
      })
    }
  },
  addOtherCert: function() {
    if (!this.data.certChangeLock && !this.data.lockEdit) {
      this.certPop && this.certPop.show(-1, null, this.data.unselectedRealCertIds);
      var e = this.data,
        t = e.isLogin,
        a = e.hx;
      if (this.certPop && (a.isTrainPlane || a.isTrainBus)) {
        var s = [t ? h.kyCertTypes.idCard : h.tcCertTypes.idCard];
        a.isCanUsePassport && (s.push(p.CertTypes.passport), s.push(p.CertTypes.foreignPassport)), a.isCanUseGangAoPass && s.push(t ? h.kyCertTypes.gangAoPass : h.tcCertTypes.gangAoPass);
        var r = this.data.unselectedRealCertIds.filter((function(e) {
          return -1 === s.findIndex((function(t) {
            return t == e
          }))
        }));
        this.certPop.revise({
          disabledIds: r
        })
      }
    }
  },
  showUsernameMask: function() {
    this.usernameMask && this.usernameMask.setConfig({
      title: "姓名填写说明"
    }).show(), this.data.isLogin || C.pushEvent("n-dg-xinzengchanglvye-xingmingxiaoi-click")
  },
  certChange: function(e) {
    var t = e.detail.certId;
    this.data.isLogin || "1" == this.data.operat ? this.coverCertIds(t) : "2" == this.data.operat && this.addCertIds(t), this.addNewCertTypesEvt("trainLicense-type-click")
  },
  addCertIds: function(e) {
    e || (e = h.tcCertTypes.idCard), e = "number" == typeof e ? e.toString() : e;
    var t = this.data.realCertIds;
    this.data.newETStyle && (t = this.removeTemporaryCertId(t)), t.unshift(e), t = [].concat(function(e) {
      if (Array.isArray(e)) {
        for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
        return a
      }
      return Array.from(e)
    }(new Set(t))), this.updateCertIds(t)
  },
  removeTemporaryCertId: function(e) {
    for (var t = (this.originalCertsInfo || []).map((function(e) {
        return Number(e.real).toString()
      })), a = -1, s = 0, r = e.length; r > s; s++) {
      if (-1 === t.indexOf(e[s])) {
        a = s;
        break
      }
    }
    return a > -1 && e.splice(a, 1), e
  },
  coverCertIds: function(e) {
    if (e || (e = this.data.isLogin ? h.kyCertTypes.idCard : h.tcCertTypes.idCard), e = "number" == typeof e ? e.toString() : e, !this.data.realCertIds.some((function(t) {
        return t === e
      }))) {
      var t = this.data.selfCertIds[0];
      this.updateCertIds([e]), this.certLists.resetCertInfoForDel(t)
    }
  },
  updateCertIds: function(e) {
    var t = this.data,
      a = t.isLogin ? h.kyToSelfCertMap : h.tcToSelfCertMap,
      s = [],
      r = [],
      i = !0,
      n = !1,
      o = void 0;
    try {
      for (var d, u = e[Symbol.iterator](); !(i = (d = u.next()).done); i = !0) {
        var l = d.value;
        a[l] && (s.push(a[l]), r.push({
          real: l,
          self: a[l]
        }))
      }
    } catch (e) {
      n = !0, o = e
    } finally {
      try {
        !i && u.return && u.return()
      } finally {
        if (n) throw o
      }
    }
    this.updateShownInput(s);
    var g = t.selfCertTypes.find((function(e) {
        return e.id === s[0]
      })) || {},
      m = g.id,
      y = f.isPassport(m),
      C = m == f.passport,
      T = {
        lockedCountry: C
      };
    C ? Object.assign(T, this.getCountryData({
      text: "中国China",
      code: p.PassConsts.chinaCode
    }, !0)) : this.data.ctyId && p.paerUtil.isChinaCode(this.data.ctyId) && (y || m == f.foreignerReside) && Object.assign(T, this.getCountryData({
      text: "",
      code: ""
    }, !1)), this.setData(c({
      realCertIds: e,
      selfCertIds: s,
      realSelfMap: r
    }, T, {
      isPassportCert: y,
      isUnIdCardChinaPassport: m != f.idCard && m != f.passport,
      certId: g.id,
      certText: g.text || "",
      unselectedRealCertIds: this.getUnselectedCertIds(e)
    })), this.immediatelyVerif()
  },
  immediatelyVerif: function() {
    var e, t = this,
      a = {
        nameTips: "",
        countryTips: "",
        certNoTips: ""
      },
      r = this.data,
      i = r.certId,
      n = r.ctyId,
      o = r.name,
      c = r.passenger,
      d = r.ckUtil,
      u = (k.globalData.train || {}).ConcatOptimize,
      p = (c || {}).status == d.passCheck;
    this.certLists && (this.certListData = this.certLists.getCertListData());
    var l = function() {
        u && o && !p && !T.isSimpleChinese(o) && (a.nameTips = "乘客姓名仅支持填写简体中文，请修改")
      },
      h = function() {
        !u || !o || p || T.isSimpleChinese(o) || T.isEnglishName(o) || (a.nameTips = "乘客姓名仅支持填写中文格式，请修改")
      },
      g = (s(e = {}, f.gangAoPass, (function() {
        var e = t.checkGangAoPassName();
        e.useNewRule && !e.isOk && (a.nameTips = T.isForeignGangAoPassPrefix(e.cert.certNo) ? "乘客姓名请填写英文" : "乘客姓名请填写简体中文"), a.countryTips = n ? "" : "请选择国家/地区"
      })), s(e, f.foreignPassport, (function() {
        u && o && !p && !T.isEnglishName(o) && (a.nameTips = "乘客姓名仅支持填写英文，请修改")
      })), s(e, f.gangAoLiveCert, h), s(e, f.taiwanLiveCert, h), s(e, f.passport, l), s(e, f.taiwanPass, l), e)[i];
    g && g();
    var m = this.certListData.find((function(e) {
      return e.id == i
    }));
    m && (a.certNoTips = this.getCertNoTips(i, m.certNo || "")), this.setData(a)
  },
  getCertNoTips: function(e, t) {
    var a;
    if (this.data.isLogin) return "";
    var r = (s(a = {}, f.passport, (function(e) {
      return T.isChainPassport(e)
    })), s(a, f.foreignPassport, (function(e) {
      return T.isPassport(e)
    })), s(a, f.gangAoPass, (function(e) {
      return T.isHVPS(e)
    })), s(a, f.taiwanPass, (function(e) {
      return T.isMTP(e)
    })), s(a, f.foreignerReside, (function(e) {
      return T.isFJLZ(e)
    })), s(a, f.gangAoTaiReside, (function(e) {
      return T.GATJZZ(e)
    })), s(a, f.gangAoLiveCert, (function(e) {
      return T.GAJZZ(e)
    })), s(a, f.taiwanLiveCert, (function(e) {
      return T.TWJZZ(e)
    })), a)[e];
    return r && !r(t) ? "请按正确格式输入证件号" : ""
  },
  updateShownInput: function(e) {
    var t = this.checkSameElInDiffArray(e, [f.foreignerReside]),
      a = this.checkSameElInDiffArray(e, [f.passport, f.foreignPassport, f.gangAoPass, f.taiwanPass, f.foreignerReside]),
      s = this.checkSameElInDiffArray(e, i()),
      r = this.checkSameElInDiffArray(e, [f.idCard]),
      n = this.checkSameElInDiffArray(e, [f.idCard1th]),
      o = this.checkSameElInDiffArray(e, [f.passport, f.foreignPassport]),
      c = this.checkSameElInDiffArray(e, [f.gangAoPass]),
      d = this.checkSameElInDiffArray(e, [f.taiwanPass]),
      u = this.checkSameElInDiffArray(e, [f.foreignerReside]),
      p = this.checkSameElInDiffArray(e, [f.gangAoTaiReside, f.gangAoLiveCert, f.taiwanLiveCert]);
    if (this.data.newETStyle) {
      var l = [e[0]],
        h = this.checkSameElInDiffArray(l, [f.foreignerReside]),
        g = this.checkSameElInDiffArray(l, [f.passport, f.foreignPassport, f.gangAoPass, f.taiwanPass, f.foreignerReside]),
        m = this.checkSameElInDiffArray(l, i());
      this.setData({
        etStyle: {
          enName: h,
          bDate: g,
          bCountry: m
        }
      })
    }
    this.setData({
      "shownList.enname": t && !this.data.isLogin,
      "shownList.bdate": a,
      "shownList.bcountry": s,
      hasIdcard: r,
      hasIdcard1th: n,
      hasPassport: o,
      hasGatxz: c,
      hasTwtxz: d,
      hasFjlz: u,
      hasGatjzz: p
    })
  },
  checkSameElInDiffArray: function(e, t) {
    return e.some((function(e) {
      return t.findIndex((function(t) {
        return e === t
      })) > -1
    }))
  },
  bornDateChange: function(e) {
    var t = e.detail.value;
    this.setData({
      bornDate: t
    })
  },
  getBcountryList: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
      a = i();
    if (e[0] == f.gangAoPass && t) {
      a.push(f.gangAoPass);
      var s = {
        lockedCountry: !0,
        countryTips: ""
      };
      T.isForeignGangAoPassPrefix(t) ? (s.lockedCountry = !1, s.countryTips = "请选择国家/地区", Object.assign(s, this.getCountryData({
        text: "",
        code: ""
      }, !1))) : Object.assign(s, this.getCountryData({
        text: "中国China",
        code: p.PassConsts.chinaCode
      }, !0)), this.setData(s)
    }
    return a
  },
  handleNationSelect: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var r, i, n, o, c, d;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            r = a.data, i = r.selfCertIds, n = t.detail.certNo || "", o = a.checkSameElInDiffArray(i, a.getBcountryList(i, n)), r.newETStyle && (c = [i[0]], d = a.checkSameElInDiffArray(c, a.getBcountryList(i, n)), a.setData({
              "etStyle.bCountry": d
            })), a.setData({
              "shownList.bcountry": o
            }), a.immediatelyVerif();
          case 7:
          case "end":
            return e.stop()
        }
      }), s, a)
    })))()
  },
  idCardNoCorrect: function(e) {
    var t = e.detail.certNo,
      a = Number(t.slice(16, 17)) % 2 ? 1 : 2,
      s = this.data.sexType.find((function(e) {
        return e.id == a
      })) || {},
      r = t.slice(6, 10) + "-" + t.slice(10, 12) + "-" + t.slice(12, 14);
    this.setData({
      selectedSexType: s,
      bornDate: r,
      addLock: !0
    })
  },
  idCardNoError: function() {
    this.setData({
      addLock: !1
    })
  },
  sleepX: function() {
    var t = this;
    return r(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.abrupt("return", x.sleep(200));
          case 1:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  submit: function(t) {
    var a = this;
    return r(e().mark((function r() {
      var i, n, o, c, d, u, l, h, g, m, y, v, w;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!a._submitLocked) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            if (a._submitLocked = !0, setTimeout((function() {
                return a._submitLocked = !1
              }), 1e3), a.submitFlag = t, !a.lockSubmitBtn) {
              e.next = 7;
              break
            }
            return e.abrupt("return");
          case 7:
            if (i = a.data, n = a.data.hx, i.name && (i.name = p.paerUtil.convertDot(i.name)), a.setData({
                name: i.name.trim()
              }), o = a.validateCommPassInfo(), -1 == C.getPassMobStatus(i.mobileStatus, i.isLogin) && (i.isLogin || (C.pushEvent("dgcl-bianjiyexiayibu-click", JSON.stringify({
                isGrab: i.isGrab ? "1" : "0"
              })), a.pushHxEvt("bjy-dgcl-bianjiyexiayibu-click"))), !o.pass) {
              e.next = 102;
              break
            }
            if (!f.isPassport(i.certId) || !i.ctyId || p.paerUtil.isChinaCode(i.ctyId) || !/[\u4e00-\u9fa5]+/g.test(T.replaceRareChar(i.name))) {
              e.next = 19;
              break
            }
            return c = {
              "noCNConfirm.lang": "中文",
              isShowNoCN: !0
            }, (k.globalData.train || {}).ConcatOptimize && Object.assign(c, {
              "noCNConfirm.cancelText": "",
              "noCNConfirm.confirmText": "立即修改"
            }), a.setData(c), e.abrupt("return");
          case 19:
            if (!(f.isPassport(i.certId) && i.ctyId && p.paerUtil.isChinaCode(i.ctyId)) || /^[\u4e00-\u9fa5]+[\·]?[\u4e00-\u9fa5]+$/g.test(T.replaceRareChar(i.name))) {
              e.next = 26;
              break
            }
            if (d = (a.certListData || [])[0] || {}, u = f.isPassport(d.id), l = /(^H\d{8}$)|(^(?:H|K)J\d{7}$)|(^K\d{8}$)|(^M(?:B|A)\d{7}$)/.test(d.certNo), u && l) {
              e.next = 26;
              break
            }
            return a.setData({
              "noCNConfirm.lang": "英文",
              isShowNoCN: !0
            }), e.abrupt("return");
          case 26:
            if (!f.isPassport(i.certId) && i.certId != f.foreignerReside || i.isLogin || !i.ctyId || p.paerUtil.isChinaCode(i.ctyId) || (i.certId == f.foreignerReside && a.setData({
                name: i.name && i.name.toUpperCase(),
                enXing: i.enXing && i.enXing.toUpperCase(),
                enMing: i.enMing && i.enMing.toUpperCase()
              }), f.isPassport(i.certId) && a.setData({
                name: i.name && i.name.toUpperCase()
              })), h = [f.passport, f.taiwanPass].indexOf(String(i.certId)) > -1 && !T.isSimpleChinese(i.name), g = [f.gangAoLiveCert, f.taiwanLiveCert].indexOf(String(i.certId)) > -1 && !(T.isSimpleChinese(i.name) || T.isEnglishName(i.name)), !((k.globalData.train || {}).ConcatOptimize && (h || g))) {
              e.next = 33;
              break
            }
            return wx.showModal({
              content: "乘客姓名请输入简体中文",
              showCancel: !1,
              confirmText: "立即修改",
              confirmColor: "#00C777"
            }), e.abrupt("return");
          case 33:
            if (!a.isCheckChinese()) {
              e.next = 48;
              break
            }
            return e.next = 36, a.getSimplifiedChinese(a.data.name);
          case 36:
            if (!(m = e.sent)) {
              e.next = 48;
              break
            }
            return e.next = 40, a.showModifyNamePop();
          case 40:
            if (!e.sent) {
              e.next = 45;
              break
            }
            a.modifyName2SimplifiedChinese = !0, a.setData({
              name: m
            }), e.next = 46;
            break;
          case 45:
            a.modifyName2SimplifiedChinese = !1;
          case 46:
            return e.next = 48, a.sleepX();
          case 48:
            if (!n.isTrainPlane) {
              e.next = 76;
              break
            }
            if (y = a.getAge(), i.selectedPassType.id !== i.ptUtil.children) {
              e.next = 62;
              break
            }
            if (!(2 > y)) {
              e.next = 54;
              break
            }
            return C.showAlert("[" + i.name + "]不足2周岁，儿童票仅支持2周岁(含)-12周岁(不含)乘客购买。"), e.abrupt("return");
          case 54:
            if (!(y >= 12)) {
              e.next = 60;
              break
            }
            return e.next = 57, a.trainPlaneSwitch2Adult(y);
          case 57:
            if (e.sent) {
              e.next = 60;
              break
            }
            return e.abrupt("return");
          case 60:
            e.next = 74;
            break;
          case 62:
            if (i.selectedPassType.id !== i.ptUtil.adult) {
              e.next = 74;
              break
            }
            if (!(y >= 2 && 12 > y)) {
              e.next = 71;
              break
            }
            return e.next = 66, a.trainPlaneSwitch2Child();
          case 66:
            if (e.sent) {
              e.next = 69;
              break
            }
            return e.abrupt("return");
          case 69:
            e.next = 74;
            break;
          case 71:
            if (!(2 > y)) {
              e.next = 74;
              break
            }
            return C.showAlert("[" + i.name + "]不足2周岁，当前所选行程暂不支持婴儿购票。"), e.abrupt("return");
          case 74:
            e.next = 83;
            break;
          case 76:
            if (!n.isTrainBus) {
              e.next = 79;
              break
            }
            e.next = 83;
            break;
          case 79:
            if (i.childNewPolicy || !a.isLessThan16()) {
              e.next = 83;
              break
            }
            if (i.selectedPassType.id !== i.ptUtil.adult) {
              e.next = 83;
              break
            }
            return a.switchAdultToChild(), e.abrupt("return");
          case 83:
            if (i.isLogin) {
              e.next = 98;
              break
            }
            return e.next = 86, a.checkPassport();
          case 86:
            if (!e.sent) {
              e.next = 98;
              break
            }
            return e.next = 90, a.getUnionIdAbTest("PassportForceIntercept");
          case 90:
            if (e.t0 = e.sent, e.t0) {
              e.next = 93;
              break
            }
            e.t0 = {};
          case 93:
            return v = e.t0, w = v.PassportForceIntercept, a.setData({
              passportForceIntercept: !!w,
              showValidPassPort: !0
            }), a.showConfirmTwoTimesMsg(), e.abrupt("return");
          case 98:
            a.setData({
              showValidPassPort: !1
            }), a.showConfirmTwoTimesMsg(), e.next = 103;
            break;
          case 102:
            C.showAlert(o.msg, (function() {
              var e;
              o.focusProp && a.setData((s(e = {}, o.focusProp, !0), s(e, "hideSubmit", !0), e));
              i.certId == f.gangAoPass && o.errCode == N && a.selectCountry()
            }));
          case 103:
            i.isLogin && C.pushEvent("n-zg-changlvbianjiye-wancheng-click", i.certText + "-" + i.selectedPassType.text), i.isLogin || (C.pushEvent("n-dg-xinzengchanglvye-wancheng-click", i.certText + "-" + i.selectedPassType.text), i.selectedPassType.id === i.ptUtil.student && C.pushEvent("n-dg-xinzengchanglvye-xueshengpiao-wancheng")), C.pushEvent("addpassenger-click", {
              isHx: (n || {}).flag,
              from: "appendChild"
            }), a.addNewCertTypesEvt("trainAddPassengerComplete-click");
          case 107:
          case "end":
            return e.stop()
        }
      }), r, a)
    })))()
  },
  getUnionIdAbTest: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var r, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              keyNames: t
            }, e.next = 3, d.default.apiGet(u.apiList.getUnionIdAbTest, r);
          case 3:
            return i = e.sent, e.abrupt("return", i);
          case 5:
          case "end":
            return e.stop()
        }
      }), s, a)
    })))()
  },
  checkGangAoPassName: function() {
    var e = {
        useNewRule: !1,
        isOk: !1,
        cert: null,
        countryTips: ""
      },
      t = this.data;
    if (t.isLogin && t.operat === g.edit && (t.passenger || {}).status == t.ckUtil.passCheck) return e;
    if (t.certId == f.gangAoPass) {
      var a = this.certListData.find((function(e) {
        return e.id == f.gangAoPass
      }));
      e.cert = a, a && a.certNo && (e.useNewRule = !0, e.isOk = T.isLegalGangAoPassName(t.name, a.certNo))
    }
    return e
  },
  validateCommPassInfo: function() {
    var e = this.data;
    this.certListData = this.certLists.getCertListData();
    var t = this.certListData.find((function(e) {
        return e.id === f.foreignerReside
      })),
      a = this.checkGangAoPassName();
    if (0 === e.name.length) return {
      pass: !1,
      msg: C.miniAppTipsData.passenger.noNameTip,
      errCode: "10"
    };
    if (e.name.length < 2) return {
      pass: !1,
      msg: C.miniAppTipsData.passenger.nameLengthTip,
      errCode: D
    };
    if (a.useNewRule) {
      if (!a.isOk) {
        var s = T.isForeignGangAoPassPrefix(a.cert.certNo) ? "乘客姓名请填写英文" : "乘客姓名请填写简体中文";
        return C.pushEvent("gatxzxmjy-bj-show", {
          name: e.name
        }), {
          pass: !1,
          msg: s,
          errCode: D
        }
      }
    } else if (this.certListData.find((function(e) {
        return f.isPassport(e.id) || e.id == f.foreignerReside
      }))) {
      if (!T.isFJLZName(e.name) && !T.isTravelName(e.name)) return {
        pass: !1,
        msg: C.miniAppTipsData.passenger.specialNameTip,
        errCode: "11"
      }
    } else if (!T.isTravelName(e.name) && (!t && e.isLogin || !e.isLogin)) return {
      pass: !1,
      msg: C.miniAppTipsData.passenger.specialNameTip,
      errCode: "11"
    };
    if (e.shownList.enname && "外国人永久居留身份证" == e.certText && (!e.enXing || !e.enMing)) return {
      pass: !1,
      msg: "请输入英文姓和英文名",
      errCode: "29"
    };
    if (!e.selectedSexType || !e.selectedSexType.id) return {
      pass: !1,
      msg: "请选择性别",
      errCode: "12"
    };
    if (e.shownList.bdate && !e.bornDate) return {
      pass: !1,
      msg: "请选择出生年月日",
      errCode: "13"
    };
    if (e.shownList.bcountry && ((!e.isLogin || e.operat !== g.edit) && (e.certId == f.foreignerReside || f.isPassport(e.certId)) || e.certId == f.gangAoPass) && !e.ctyId) return {
      pass: !1,
      msg: "请选择国家/地区",
      errCode: N
    };
    var r = this.validateAdultOrChild();
    if (!r.pass) return e.isLogin || C.pushEvent("n-dg-newchanglv-heyanbutongguo", r.msg), r;
    var i = e.phone,
      n = e.email;
    if (this.data.phoneAndEmailConfig.mobileShow && ([e.hasIdcard, e.hasIdcard1th, e.hasFjlz, e.hasGatjzz, e.passPortChina, 0 === i.length && 0 === n.length].indexOf(!0) > -1 && 0 === i.length)) return {
      focusProp: "phoneFocus",
      pass: !1,
      msg: !e.hasIdcard && !e.hasIdcard1th && !e.hasFjlz && !e.hasGatjzz && (!e.passPortChina || e.passPortChina && !f.isPassport(e.certId)) ? "请填写手机号或邮箱" : C.miniAppTipsData.trainBook.noPhoneNumberTip,
      errCode: ""
    };
    if (i.length > 0 && !/^\d{3}\*{4}\d{4}$/.test(i)) {
      if (!T.isMobile(i)) return {
        focusProp: "phoneFocus",
        pass: !1,
        msg: C.miniAppTipsData.trainBook.phoneNotRightTip,
        errCode: ""
      };
      if ("13000000016" === i) return {
        focusProp: "phoneFocus",
        pass: !1,
        msg: C.miniAppTipsData.trainBook.checkPhoneTip,
        errCode: ""
      }
    }
    if (n.length > 0)
      if (e.hasIdcard || e.hasIdcard1th || e.hasFjlz || e.hasGatjzz || e.passPortChina && (!e.passPortChina || f.isPassport(e.certId))) this.setData({
        email: ""
      });
      else if (e.isLogin ? !T.is12306Email(n) : !T.isEmail(n)) return {
      pass: !1,
      msg: "请输入有效的电子邮箱",
      errCode: ""
    };
    if (e.selectedPassType.id === e.ptUtil.student) {
      var o = this.validateStudent();
      if (!o.pas) return e.isLogin || C.pushEvent("n-dg-newchanglv-heyanbutongguo", o.msg), o
    }
    return {
      pass: !0
    }
  },
  isCardEnhanced: function(e) {
    return this.data.isLogin && "2" === this.data.operat ? !!/^\d{4}\*{1,}\d{2}X$/i.test(e) || (T.isIdCard(e) || /^\d{4}\*{1,}\d{3}$/.test(e)) : T.isIdCard(e)
  },
  validateAdultOrChild: function() {
    var e = this.data;
    this.certListData = this.certLists.getCertListData();
    var t = this.certListData.find((function(e) {
      return "1" === e.id
    }));
    if (t && "身份证" == e.certText) {
      if (!this.isCardEnhanced(t.certNo)) return {
        certFocusProp: {
          id: "1",
          prop: "certNoFocus"
        },
        pass: !1,
        msg: "请输入有效的身份证号码",
        errCode: "15"
      };
      this.setData({
        idCard: t
      })
    }
    var a = this.certListData.find((function(e) {
      return "7" === e.id
    }));
    if (a) {
      if (!T.isIdCard(a.certNo, !0)) return {
        pass: !1,
        msg: "请输入有效的一代身份证号码",
        errCode: "30"
      };
      this.setData({
        idCard1th: a
      })
    }
    var s = this.certListData.find((function(e) {
        return f.isPassport(e.id)
      })),
      r = function(e) {
        return (k.globalData.train || {}).ConcatOptimize && h.isBeforeNow(e)
      };
    if (s && f.isPassport(e.certId)) {
      if (this.data.isLogin && this.data.operat === g.edit && this.data.lockEdit);
      else if (!T.isChainPassport(s.certNo)) return {
        pass: !1,
        msg: "请输入有效的护照号码",
        errCode: "16"
      };
      if (!s.vpdate || s.vpdate.indexOf("1900") > -1) return {
        pass: !1,
        msg: "请选择护照有效期",
        errCode: "31"
      };
      if (r(s.vpdate)) return {
        pass: !1,
        msg: "证件已过有效期，请更改",
        errCode: S
      };
      if (this.expiryDateError({
          expiryDate: s.vpdate
        }) && e.certId == f.passport) return {
        pass: !1,
        msg: "当前用户证件有效期不符，请确认",
        errCode: S
      };
      this.setData({
        passport: s
      })
    }
    var i = this.certListData.find((function(e) {
      return "4" === e.id
    }));
    if (i && e.certId == f.taiwanPass) {
      if (!(e.isLogin && e.lockEdit && e.operat == g.edit && e.passenger.status == e.ckUtil.passCheck) && !T.isMTP(i.certNo)) return {
        pass: !1,
        msg: "请输入有效的台湾居民往来大陆通行证号码",
        errCode: "17"
      };
      if ((!e.isLogin || "2" !== e.operat) && (!i.vpdate || i.vpdate.indexOf("1900") > -1)) return {
        pass: !1,
        msg: "请选择台湾居民往来大陆通行证有效期",
        errCode: "18"
      };
      if (r(i.vpdate)) return {
        pass: !1,
        msg: "证件已过有效期，请更改",
        errCode: S
      };
      this.setData({
        twtxz: i
      })
    }
    var n = this.certListData.find((function(e) {
      return e.id === f.gangAoPass
    }));
    if (n && e.certId == f.gangAoPass) {
      if (this.data.isLogin && this.data.operat === g.edit && this.data.lockEdit);
      else if (!T.isHVPS(n.certNo)) return {
        pass: !1,
        msg: "请输入有效的港澳居民往来大陆通行证号码",
        errCode: "19"
      };
      if (!n.vpdate || n.vpdate.indexOf("1900") > -1) return {
        pass: !1,
        msg: "请选择港澳居民往来大陆通行证有效期",
        errCode: "20"
      };
      if (r(n.vpdate)) return {
        pass: !1,
        msg: "证件已过有效期，请更改",
        errCode: S
      };
      var o = T.isForeignGangAoPassPrefix(n.certNo) ? 5 : null;
      if (this.expiryDateError({
          validYears: o,
          expiryDate: n.vpdate
        })) return {
        pass: !1,
        msg: "当前用户证件有效期不符，请确认",
        errCode: S
      };
      this.setData({
        gatxz: n
      })
    }
    var c = this.certListData.find((function(e) {
      return e.id === f.foreignerReside
    }));
    if (c && e.certId == f.foreignerReside) {
      if (this.data.lockEdit && this.data.isLogin && this.data.operat === g.edit);
      else if (!T.isFJLZ(c.certNo)) return {
        pass: !1,
        msg: "请输入有效的外国人永久居留身份证号码",
        errCode: "21"
      };
      if (e.isLogin && !T.isFJLZName(e.name)) return {
        pass: !1,
        msg: "姓名只能包含英文及空格",
        errCode: "32"
      };
      if ((!e.isLogin || "2" !== e.operat) && (!c.vpdate || c.vpdate.indexOf("1900") > -1)) return {
        pass: !1,
        msg: "请选择外国人永久居留身份证有效期",
        errCode: "22"
      };
      if (r(c.vpdate)) return {
        pass: !1,
        msg: "证件已过有效期，请更改",
        errCode: S
      };
      this.setData({
        fjlz: c
      })
    }
    var d = this.certListData.find((function(e) {
      return f.isGangAoTaiLiveCert(e.id)
    }));
    if (d && f.isGangAoTaiLiveCert(e.certId)) {
      var u = function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "23";
        return {
          pass: !1,
          msg: "请输入有效的" + f[e.certId] + "号码",
          errCode: t
        }
      };
      if (f.gangAoLiveCert == e.certId) {
        if (!this.data.isLogin && !T.GAJZZ(d.certNo)) return u()
      } else if (e.isLogin) {
        if (!T.GATJZZ(d.certNo)) return u()
      } else if (!/^8[123]/i.test(d.certNo) || !T.isIdCard(d.certNo)) return u();
      this.setData({
        gatjzz: d
      })
    }
    return {
      pass: !0
    }
  },
  validateStudent: function() {
    return {
      pass: !0
    }
  },
  isLessThan16: function() {
    var e = void 0;
    try {
      e = Number(this.data.bornDate.slice(0, 4))
    } catch (e) {
      return !1
    }
    return (new Date).getFullYear() - e < 16
  },
  getAge: function() {
    var e = this.data.bornDate;
    if (!e) return 0;
    var t = Number(e.slice(0, 4));
    return (new Date).getFullYear() - t
  },
  switchAdultToChild: function() {
    var t, a = this,
      s = this.data;
    C.hideLoading(), C.showConfirm(C.miniAppTipsData.passenger.checkChildTypeTip, "改为儿童", "#00C777", "不修改了", (t = r(e().mark((function t(r) {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r && (i = a.data.passType.find((function(e) {
              return e.id === s.ptUtil.children
            })), a.setSelectedPassType(i)), e.next = 3, a.sleepX();
          case 3:
            C.showLoading(), a.showConfirmTwoTimesMsg();
          case 5:
          case "end":
            return e.stop()
        }
      }), t, a)
    }))), function(e) {
      return t.apply(this, arguments)
    }))
  },
  trainPlaneSwitch2Adult: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var i;
      return e().wrap((function(s) {
        for (;;) switch (s.prev = s.next) {
          case 0:
            return i = a.data, C.hideLoading(), s.abrupt("return", new Promise((function(s) {
              14 >= t ? (a.setData({
                popCurrentName: i.name
              }), a.statusPop = a.selectComponent("#statusPop"), a.statusPop && a.statusPop.show(), s(!1)) : C.showConfirm("[" + i.name + "]大于12周岁，儿童票仅支持2周岁(含)-12周岁(不含)乘客购买，建议转为成人票全价购票。", "买成人票", "", "暂不添加", function() {
                var t = r(e().mark((function t(r) {
                  var n;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (!r) {
                          e.next = 6;
                          break
                        }
                        return n = a.data.passType.find((function(e) {
                          return e.id === i.ptUtil.adult
                        })), a.setSelectedPassType(n), e.next = 5, a.sleepX();
                      case 5:
                        C.showLoading();
                      case 6:
                        s(r);
                      case 7:
                      case "end":
                        return e.stop()
                    }
                  }), t, a)
                })));
                return function(e) {
                  return t.apply(this, arguments)
                }
              }()), a.pushHxEvt("ckbjxzy-tjetljtc-show")
            })));
          case 3:
          case "end":
            return s.stop()
        }
      }), s, a)
    })))()
  },
  closeStatusPop: function() {
    this.statusPop && this.statusPop.hide()
  },
  pushHxEvt: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    l.default.addHxEvt(e, Object.assign({
      isLogin: this.data.isLogin
    }, t || {}))
  },
  trainPlaneSwitch2Child: function() {
    var t = this;
    return r(e().mark((function a() {
      var s;
      return e().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (s = t.data, C.hideLoading(), s.hx.isSupportChild) {
              a.next = 7;
              break
            }
            return a.abrupt("return", new Promise((function(a) {
              wx.showModal({
                content: "[" + s.name + "]为儿童，当前所选行程暂不支持儿童购票，若需为儿童购票，可更换支持的航班/座席",
                showCancel: !1,
                confirmText: "我知道了",
                confirmColor: "#00C777",
                success: function() {
                  var s = r(e().mark((function s() {
                    return e().wrap((function(e) {
                      for (;;) switch (e.prev = e.next) {
                        case 0:
                          a(!1);
                        case 1:
                        case "end":
                          return e.stop()
                      }
                    }), s, t)
                  })));
                  return function() {
                    return s.apply(this, arguments)
                  }
                }()
              }), t.pushHxEvt("ckbjxzy-tjetljtc-show")
            })));
          case 7:
            return a.abrupt("return", new Promise((function(a) {
              C.showConfirm("系统检测到您当前乘客为儿童，建议您改为儿童。", "改为儿童", "", "暂不添加", function() {
                var i = r(e().mark((function r(i) {
                  var n;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        if (!i) {
                          e.next = 6;
                          break
                        }
                        return n = t.data.passType.find((function(e) {
                          return e.id === s.ptUtil.children
                        })), t.setSelectedPassType(n), e.next = 5, t.sleepX();
                      case 5:
                        C.showLoading();
                      case 6:
                        a(i);
                      case 7:
                      case "end":
                        return e.stop()
                    }
                  }), r, t)
                })));
                return function(e) {
                  return i.apply(this, arguments)
                }
              }())
            })));
          case 8:
          case "end":
            return a.stop()
        }
      }), a, t)
    })))()
  },
  getTruthDate: function() {
    var e = "";
    if (this.options.depDate) e = this.options.depDate;
    else if (this.options.trainInfo) try {
      var t = JSON.parse(decodeURIComponent(this.options.trainInfo)),
        a = t.depDate,
        s = void 0 === a ? "" : a;
      e = s || ((t || {}).fromDate ? t.fromDate : y.format(new Date, "yyyy-MM-dd"))
    } catch (t) {
      e = y.format(new Date, "yyyy-MM-dd")
    } else e = y.format(new Date, "yyyy-MM-dd");
    return e
  },
  showConfirmChildPop: function() {
    var t = this,
      a = this.data,
      s = a.hx,
      i = a.bornDate,
      n = a.bornDateAlias,
      o = a.childNewPolicy,
      c = a.childNewPolicyForce;
    if (s.flag && !s.isTrainTrain && !s.isTrainPlane || !o || a.selectedPassType.id !== a.ptUtil.adult && a.selectedPassType.id !== a.ptUtil.children) return !1;
    var d = i || n;
    try {
      Number(d.slice(0, 4))
    } catch (e) {
      return !1
    }
    var u = {
        cancelText: "购买儿童票",
        confirmText: "购买成人票",
        slotTitle: !0,
        title: "温馨提示",
        slotMsg: !0
      },
      p = d && this.checkAge(d.replace(/-/g, ""), y.format(y.parseDate(this.getTruthDate()), "yyyy-MM-dd")),
      l = "number" == typeof p ? p : -1;
    if (0 > l) return !1;
    if (c) {
      if (a.selectedPassType.id === a.ptUtil.adult) {
        if (14 > l) return u.cancelText = "返回修改", u.confirmText = "购买儿童票", this.setData({
          childPolicyConfirm: u,
          isShowCNP: !0
        }), !0
      } else if (a.selectedPassType.id === a.ptUtil.children) {
        if ("appendChild" === a.from) return l >= 6 && (wx.showModal({
          title: "温馨提示",
          content: "铁路局规定：仅能免费携带6周岁以下的儿童乘车。",
          showCancel: !1,
          confirmText: "我知道了",
          confirmColor: "#00C777",
          success: function() {
            var a = r(e().mark((function a() {
              return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                  case "end":
                    return e.stop()
                }
              }), a, t)
            })));
            return function() {
              return a.apply(this, arguments)
            }
          }()
        }), !0);
        if (l >= 14) return u.cancelText = "返回修改", u.confirmText = "购买成人票", this.setData({
          childPolicyConfirm: u,
          isShowCNP: !0
        }), !0
      }
    } else if (a.selectedPassType.id === a.ptUtil.adult) {
      if (14 > l) return u.cancelText = "购买成人票", u.confirmText = "购买儿童票", this.setData({
        childPolicyConfirm: u,
        childNewPolicyCurrent: 1,
        isShowCNP: !0
      }), !0
    } else if (a.selectedPassType.id === a.ptUtil.children && l >= 14) return u.cancelText = "购买儿童票", u.confirmText = "购买成人票", this.setData({
      childPolicyConfirm: u,
      childNewPolicyCurrent: 2,
      isShowCNP: !0
    }), this.addNewChildEvt("childnotallowednotice-show"), !0
  },
  compareCardNo: function(e, t) {
    return e.indexOf("*") > -1 || t.indexOf("*") > -1 ? "" + e.slice(0, 4) + e.slice(e.length - 3, e.length) == "" + t.slice(0, 4) + t.slice(t.length - 3, t.length) : e == t
  },
  check12306SamePassenger: function(e) {
    var t = e[0];
    if ("1" != this.data.operat || !this.data.isLogin || !t || "身份证" != t.ctitle) return !1;
    var a = p.passStore.getAllHandler(this.data.userName).get();
    if (!a.length) return !1;
    for (var s = !1, r = 0; r < a.length; r++) {
      var i = a[r];
      if ("1" == i.cardType && !i.isTc && i.passengerName == this.data.name && this.compareCardNo(i.cardNo, t._certNo)) {
        var n = this.selectComponent("#wxModal");
        n && n.show({
          type: "B",
          title: "温馨提示",
          content: "您的乘客列表已有同名乘客[" + this.data.name + "]，如需修改，请直接编辑该联系人",
          button: [{
            text: "知道了",
            fn: function() {}
          }]
        }), s = !0;
        break
      }
    }
    return s
  },
  showConfirmTwoTimesMsg: function() {
    C.hideLoading();
    var e = [],
      t = function(e) {
        return e.replace(/(\d{0,6})\s*(\d{0,8})\s*(\d{0,3}[0-9xX]?)/g, "$1 $2 $3").trim()
      };
    if (this.certListData.forEach((function(a) {
        a.certNo && e.push({
          isPassportCert: f.isPassport(a.id),
          id: a.id,
          realId: a.realId,
          ctitle: a.cliTitle.text,
          _certNo: a.certNo,
          certNo: 1 === parseInt(a.id) ? t(a.certNo) : a.certNo
        })
      })), !this.check12306SamePassenger(e))
      if (this.setData({
          passList: e
        }), this.data.passportForceIntercept && this.data.showValidPassPort ? this.setData({
          "cttmConfirm.cancelText": "我知道了",
          "cttmConfirm.confirmText": "返回修改"
        }) : this.setData({
          "cttmConfirm.cancelText": "返回修改",
          "cttmConfirm.confirmText": "确认无误"
        }), "1" != this.data.addSelf && this.checkTwiceShowConfirm()) this.setData({
        isShowCTTM: !0
      });
      else {
        if (this.data.showValidPassPort) return void this.setData({
          isShowCTTM: !0
        });
        this.addOrEditPassenger()
      }
  },
  checkTwiceShowConfirm: function() {
    var e = this,
      t = this.data;
    if ("1" == t.operat) return !0;
    if (t.passenger.passengerName != t.name) return !0;
    if (this.originalCertsInfo.map((function(e) {
        return e.real
      })).sort().join("") != this.certListData.map((function(e) {
        return e.realId
      })).sort().join("")) return !0;
    var a = function() {
      for (var t = e.originalCertsInfo.map((function(e) {
          return e.real
        })), a = !1, s = function(s, r) {
          var i = e.originalCertsInfo.find((function(e) {
              return e.real == t[s]
            })),
            n = e.certListData.find((function(e) {
              return e.realId == t[s]
            }));
          return i.certNo != n.certNo ? (a = !0, "break") : void 0
        }, r = 0, i = t.length; i > r; r++) {
        if ("break" === s(r)) break
      }
      return {
        v: a
      }
    }();
    return "object" === (void 0 === a ? "undefined" : o(a)) ? a.v : void 0
  },
  goBackEditCN: function() {
    this.setData({
      isShowNoCN: !1
    })
  },
  editNameCN: function() {
    this.setData({
      isShowNoCN: !1,
      nameAutoFocus: !0
    })
  },
  goBackEditClick: function() {
    return this.data.passportForceIntercept && this.data.showValidPassPort ? void this.setData({
      isShowCTTM: !1
    }) : void this.goBackEdit()
  },
  goBackEdit: function(e) {
    var t = this;
    this.setData({
      isShowCTTM: !1
    }), wx.nextTick((function() {
      var a = "white",
        r = "#fedddd",
        i = wx.createAnimation({
          duration: 300,
          timingFunction: "ease"
        });
      i.backgroundColor(r).step().backgroundColor(a).step().backgroundColor(r).step().backgroundColor(a).step();
      var n = i.export();
      t.setData(s({}, e || "backEditAni", n)), setTimeout((function() {
        t.setData(s({}, e || "backEditAni", ""))
      }), 1200), !e && t.certLists.setBackEditAni(n)
    }))
  },
  addOrEditPassenger: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var r, i, n, o, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!a.data.passportForceIntercept || !a.data.showValidPassPort) {
              e.next = 3;
              break
            }
            return a.goBackEdit(), e.abrupt("return");
          case 3:
            if (a.setData({
                isShowCTTM: !1
              }), r = "1" === a.data.operat, i = a.data.isLogin, n = i ? "addkyfwLinker" : "addtcLinker", o = i ? "updatekyfwLinker" : "updatetcLinker", c = r ? n : o, i) {
              e.next = 15;
              break
            }
            return e.next = 12, a.isPhoneEmailSame(!1);
          case 12:
            if (!e.sent) {
              e.next = 15;
              break
            }
            return e.abrupt("return");
          case 15:
            if (!a.data.childNewPolicy || a.data.isShowCNP) {
              e.next = 19;
              break
            }
            if (!a.showConfirmChildPop()) {
              e.next = 19;
              break
            }
            return e.abrupt("return");
          case 19:
            a[c]("string" == typeof t ? t : ""), C.setStorage("addOrEditPassengerComplete", "complete"), a.data.childNewPolicy && a.data.isShowCNP && a.setData({
              isShowCNP: !1
            });
          case 22:
          case "end":
            return e.stop()
        }
      }), s, a)
    })))()
  },
  confirmFunction: function() {
    var e = this.data,
      t = e.childNewPolicyCurrent,
      a = e.childNewPolicyForce,
      s = e.childPolicyConfirm,
      r = "";
    a ? "购买儿童票" === s.confirmText ? r = "children" : "购买成人票" === s.confirmText && (r = "adult") : 1 == t ? (r = "children", this.addNewChildEvt("adultnotallowednotice-child")) : 2 == t && (r = "adult", this.addNewChildEvt("childnotallowednotice-adult")), this.addOrEditPassenger(r)
  },
  cancelFunction: function() {
    var e = this.data,
      t = e.childNewPolicyCurrent,
      a = e.childNewPolicyForce;
    if (e.childPolicyConfirm, a) this.goBackEdit(), this.setData({
      isShowCNP: !1
    });
    else {
      var s = "";
      1 == t ? s = "adult" : 2 == t && (s = "children", this.addNewChildEvt("childnotallowednotice-child")), this.addOrEditPassenger(s)
    }
  },
  getIs18to70: function() {
    var e = this.checkAge(this.data.bornDate.replace(/-/g, ""), y.format(new Date, "yyyy-MM-dd"));
    return void 0 !== e && (e > 18 && 70 > e)
  },
  addkyfwLinker: function(e) {
    var t = this;
    C.showLoading();
    var a = this.data,
      s = this.certListData[0],
      r = {
        name: a.name,
        type: e ? a.ptUtil[e] : a.selectedPassType.id,
        cardType: s.realId,
        cardNo: s.certNo,
        expiryDate: s.vpdate || "",
        OperationTypeId: "1",
        country: a.ctyId || "CN",
        bornDate: a.bornDate || "",
        sex: "1" === a.selectedSexType.id ? "M" : "F",
        username: a.userName,
        email: a.email,
        postcode: "",
        Address: "",
        telephone: "",
        mobile: a.phone,
        StuInfo: null
      };
    a.selectedPassType.id === a.ptUtil.student && (r.StuInfo = this.getStudentInfoModel()), (a.hasPassport || a.hasGatxz) && (r.countryName = a.ctyName, a.hasGatxz && (r.name = r.name.toUpperCase(), r.cardNo = r.cardNo.toUpperCase())), a.hasGatxz && !a.shownList.bcountry && (r.country = p.PassConsts.chinaCode, delete r.countryName), d.default.tRequest({
      url: u.apiList.passengerAdd,
      params: r
    }).then((function(s) {
      var r = function() {
        C.showToast((s || {}).message || "添加常旅失败"), t.pushHxEvt("ckbjxzy-tjetljtc-show")
      };
      if (s) {
        var i = s.code;
        if (s.success && s.passenger && "-1" != C.getPassMobStatus(s.passenger.mobileStatus)) return C.hideLoading(), C.setStorage("train_getkyfwlist_type", 1), t.initSelectedPassType(e ? a.ptUtil[e] : a.selectedPassType.id), void t.handleCallbackCode1100(s);
        if ("LY0513000131" == i) return t.initSelectedPassType(e ? a.ptUtil[e] : a.selectedPassType.id), void t.showDeleteList();
        if (C.hideLoading(), "LY0513000901" == i) return void t.handleCallbackCode1210();
        if (s.success && s.passenger && "-1" == C.getPassMobStatus(s.passenger.mobileStatus)) return void setTimeout((function() {
          t.verifyPhoneAndEmail(s.passenger)
        }), 2e3);
        if ("LY0513000137" == i) return void wx.showModal({
          title: "手机号码重复",
          content: s.message,
          showCancel: !1,
          confirmText: "好的",
          success: function(e) {
            e.confirm ? t.emptyPhone() : e.cancel
          }
        });
        var n = void 0;
        switch (i) {
          case "1315":
            n = a.name + "的身份信息未通过核验，根据12306官网最新条款，请持本人和" + a.name + "的身份证原件（未成年人可持户口本），到火车站或代售点完成身份核验，通过后即可在网上办理购票。";
            break;
          case "LY0513000138":
            n = "添加失败，系统暂不支持虚拟手机号，请更换其他手机号";
            break;
          case "LY0513000133":
            n = C.miniAppTipsData.passenger.addSameTip
        }
        if (n) return void C.showAlert(n, (function() {
          "1315" == i && t.addKyfwSuccess(s)
        }));
        if (["LY0513000907", "LY0513000908", "LY0513000900", "LY0513000135"].indexOf(i) > -1) {
          var o = function() {
            t.verifySuccessCallback = function() {
              C.showToast("安全认证成功，正在为您新增乘客", (function() {
                t.addkyfwLinker()
              }))
            }, t.handleVerifyCode({
              code: i,
              config: JSON.stringify({
                combo: 1,
                kp: 1,
                guideType: "1218LY0513000907" == i ? 1 : 2,
                comboSort: 1,
                eleSort: 2
              }),
              guideType: "LY0513000907" == i ? 1 : 2,
              verifyType: 8,
              handleSceneFlag: "4fs8u3jfd0p9",
              hideFaceVerify: !1
            })
          };
          return "LY0513000135" == i ? void P.getGuideContactInfoConfig((function(e) {
            e ? o() : r()
          })) : void o()
        }
        r()
      }
      C.hideLoading(), r()
    }))
  },
  handleCallbackCode1210: function() {
    C.showToast("12306账号对应的密码错误，请重新登录"), v.logoutTrainUser();
    var e = setTimeout((function() {
      clearTimeout(e), wx.navigateBack(), w.triggerCurrPageEvent("reLogin")
    }), 1500)
  },
  handleCallbackCode1100: function(e) {
    var t = this.data.hx,
      a = this.modifyName2SimplifiedChinese ? "添加成功，乘客姓名已为您转为中文简体" : "添加成功";
    this.addKyfwSuccess(e, a), C.pushEvent("addpassenger-success", {
      isHx: (t || {}).flag,
      from: "appendChild"
    })
  },
  addKyfwSuccess: function(t) {
    var a = this,
      s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    return r(e().mark((function r() {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if ("appendChild" != a.data.from && a.updateSelectedPassForAdd(a.get12306PassCacheModel({
                type: "add",
                checkStatus: (t.Data || {}).status
              })), e.t0 = t, !e.t0) {
              e.next = 6;
              break
            }
            return e.next = 5, a.foreignPassportVerify(t.passenger);
          case 5:
            e.t0 = e.sent;
          case 6:
            if (!e.t0) {
              e.next = 8;
              break
            }
            return e.abrupt("return");
          case 8:
            s && C.showToast(s), i = setTimeout((function() {
              clearTimeout(i), wx.navigateBack()
            }), 2e3);
          case 10:
          case "end":
            return e.stop()
        }
      }), r, a)
    })))()
  },
  updatekyfwLinker: function(t) {
    var a = this,
      s = this.data,
      i = this.certListData[0];
    if (null != s.selectedPassType.id) {
      var n = {
        oldName: s.passenger.passengerName,
        oldType: s.passenger.passengerType,
        oldCardNo: s.passenger.cardNo,
        oldCardType: s.passenger.cardType,
        name: s.name,
        type: t ? s.ptUtil[t] : s.selectedPassType.id,
        cardType: i.realId,
        cardNo: i.certNo,
        expiryDate: i.vpdate || "",
        country: s.ctyId || "CN",
        bornDate: s.bornDate || "",
        sex: "1" === s.selectedSexType.id ? "M" : "F",
        username: s.userName,
        email: s.email,
        mobile: s.phone,
        passengerType: s.selectedPassType.id,
        guid: s.passenger.passengerId,
        status: s.passenger.status
      };
      s.hasGatxz && (n.countryName = s.ctyName, n.name = n.name.toUpperCase(), n.cardNo = n.cardNo.toUpperCase()), s.hasGatxz && !s.shownList.bcountry && (n.country = p.PassConsts.chinaCode, delete n.countryName);
      var o = u.apiList.passengerModify;
      s.passenger.isOwner && (o = u.apiList.accountModify), C.showLoading(), d.default.tRequest({
        url: o,
        params: n
      }).then(function() {
        var i = r(e().mark((function r(i) {
          var n, o, d;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (C.hideLoading(), !i.success) {
                  e.next = 31;
                  break
                }
                if (a.initSelectedPassType(t ? s.ptUtil[t] : s.selectedPassType.id), !s.passenger.isOwner) {
                  e.next = 14;
                  break
                }
                return C.setStorage("train_getkyfwlist_type", 1), a.updateSelectedPassForEdit(a.get12306PassCacheModel({
                  type: "edit"
                }), "12306"), e.next = 8, a.foreignPassportVerify(i.passenger);
              case 8:
                if (!e.sent) {
                  e.next = 10;
                  break
                }
                return e.abrupt("return");
              case 10:
                C.showToast(a.modifyName2SimplifiedChinese ? "修改成功，乘客姓名已为您转为中文简体" : "修改成功"), n = setTimeout((function() {
                  clearTimeout(n), wx.navigateBack()
                }), 2e3), e.next = 29;
                break;
              case 14:
                if (!(i.passenger.type == h.passTypes.children) && "-1" == C.getPassMobStatus(i.passenger.mobileStatus) && i.passenger.mobile) {
                  e.next = 28;
                  break
                }
                return C.setStorage("train_getkyfwlist_type", 1), a.updateSelectedPassForEdit(a.get12306PassCacheModel({
                  type: "edit"
                }), "12306"), e.next = 20, a.foreignPassportVerify(i.passenger);
              case 20:
                if (!e.sent) {
                  e.next = 22;
                  break
                }
                return e.abrupt("return");
              case 22:
                o = a.modifyName2SimplifiedChinese ? "修改成功，乘客姓名已为您转为中文简体" : "修改成功", "goVerify" == a.submitFlag && (o = "核验成功"), C.showToast(o), d = setTimeout((function() {
                  clearTimeout(d), wx.navigateBack()
                }), 2e3), e.next = 29;
                break;
              case 28:
                setTimeout((function() {
                  a.verifyPhoneAndEmail(i.passenger)
                }), 100);
              case 29:
                e.next = 41;
                break;
              case 31:
                if (!(["LY0513000907", "LY0513000908", "LY0513000900", "LY0513000135"].indexOf(i.code) > -1)) {
                  e.next = 40;
                  break
                }
                if ("LY0513000135" != i.code) {
                  e.next = 37;
                  break
                }
                return P.getGuideContactInfoConfig((function(e) {
                  e ? c(i) : C.showToast((i || {}).message || "更新12306常旅失败")
                })), e.abrupt("return");
              case 37:
                c(i);
              case 38:
                e.next = 41;
                break;
              case 40:
                "LY0513000901" == i.code ? a.handleCallbackCode1210() : "LY0513000137" == i.code ? wx.showModal({
                  title: "手机号码重复",
                  content: i.message,
                  showCancel: !1,
                  confirmText: "好的",
                  success: function(e) {
                    e.confirm ? a.emptyPhone() : e.cancel
                  }
                }) : C.showToast((i || {}).message || "更新12306常旅失败");
              case 41:
              case "end":
                return e.stop()
            }
          }), r, a)
        })));
        return function(e) {
          return i.apply(this, arguments)
        }
      }());
      var c = function(e) {
        var t = e.code;
        a.verifySuccessCallback = function() {
          C.showToast("安全认证成功，正在为您更新乘客", (function() {
            a.updatekyfwLinker()
          }))
        }, a.handleVerifyCode({
          code: t,
          config: JSON.stringify({
            combo: 1,
            kp: 1,
            guideType: "LY0513000135" == t ? 1 : 2,
            comboSort: 1,
            eleSort: 2
          }),
          guideType: "LY0513000135" == t ? 1 : 2,
          verifyType: 10,
          handleSceneFlag: "4sk394mgt9tk",
          hideFaceVerify: e.hideFaceVerify
        })
      }
    } else C.showToast("请选择乘客类型")
  },
  updatetcLinker: function(e) {
    var t = this,
      a = this.data,
      s = {
        id: a.linkerId,
        mobileStatus: a.mobileStatus,
        linkerType: e ? a.ptUtil[e] : a.selectedPassType.id,
        linkerName: a.name,
        birthday: a.bornDate,
        sex: a.selectedSexType.id,
        IsDefault: 0,
        PlatformId: 2,
        DefaultCertType: h.tcCertTypes.idCard,
        listNos: [],
        email: a.email,
        Phone: "",
        mobile: a.phone,
        englishMing: "",
        englishXin: "",
        nationality: "",
        nationalCode: ""
      };
    a.hasFjlz && (s.englishMing = a.enMing, s.englishXin = a.enXing), (a.hasPassport || a.hasFjlz || a.hasGatxz) && (s.nationality = a.ctyName, s.nationalCode = a.ctyId, a.hasGatxz && (s.linkerName = s.linkerName.toUpperCase())), a.hasGatxz && !a.shownList.bcountry && (s.nationality = p.PassConsts.chinaCode, delete s.nationalCode);
    for (var r, i = 0, n = this.certListData.length; n > i; i++) s.listNos.push(this.createLinkerNoList(this.certListData[i]));
    s.listNos = this.setDefaultToLinkerNoList("edit", s.listNos), r = s.listNos, C.showLoading(), d.default.tRequest({
      url: u.apiList.tcPassengerUpdate,
      params: s
    }).then((function(s) {
      if (C.hideLoading(), s.success && "-1" != s.data.mobileStatus) {
        C.showToast(t.modifyName2SimplifiedChinese ? "修改成功，乘客姓名已为您转为中文简体" : "修改成功"), t.initSelectedPassType(e ? a.ptUtil[e] : a.selectedPassType.id), t.updateSelectedPassForEdit(t.getTcPassCacheModel(r, "edit"), "tc");
        var i = setTimeout((function() {
          clearTimeout(i), wx.navigateBack()
        }), 2e3)
      } else C.showToast((s || {}).message || "更新同程常旅失败")
    }))
  },
  addtcLinker: function(e) {
    var t = this,
      a = this.data,
      s = {
        linkerType: e ? a.ptUtil[e] : a.selectedPassType.id,
        linkerName: a.name,
        birthday: a.bornDate,
        sex: a.selectedSexType.id,
        IsDefault: 0,
        PlatformId: 2,
        DefaultCertType: h.tcCertTypes.idCard,
        listNos: [],
        email: a.email,
        Phone: "",
        mobile: a.phone
      };
    a.hasFjlz && (s.englishMing = a.enMing, s.englishXin = a.enXing), (a.hasPassport || a.hasFjlz || a.hasGatxz) && (s.nationality = a.ctyName, s.nationalCode = a.ctyId, a.hasGatxz && (s.linkerName = s.linkerName.toUpperCase())), a.hasGatxz && !a.shownList.bcountry && (s.nationality = p.PassConsts.chinaCode, delete s.nationalCode);
    for (var r, i = 0, n = this.certListData.length; n > i; i++) s.listNos.push(this.createLinkerNoList(this.certListData[i]));
    s.listNos = this.setDefaultToLinkerNoList("add", s.listNos), r = s.listNos, C.showLoading(), d.default.tRequest({
      url: u.apiList.tcPassengerAdd,
      params: s
    }).then((function(s) {
      if (C.hideLoading(), s && s.success) {
        C.showToast(t.modifyName2SimplifiedChinese ? "添加成功，乘客姓名已为您转为中文简体" : "添加成功"), t.setData({
          linkerId: s.data.id
        }), t.initSelectedPassType(e ? a.ptUtil[e] : a.selectedPassType.id), t.updateSelectedPassForAdd(t.getTcPassCacheModel(r, "add"));
        var i = function() {
          setTimeout((function() {
            wx.navigateBack()
          }), 2e3)
        };
        if ("1" == t.data.addSelf) {
          C.showConfirm("账号本人不可修改，设置后可享便捷订票、定制服务。", "确认设置", "", "暂不设置", (function(e) {
            e ? (t.lockSubmitBtn = !0, t.setTcLinkerToBeSelf(i)) : (t.lockSubmitBtn = !0, i(), C.pushEvent("shezhibenren-zanbushezhi"))
          }), "设置【" + a.name + "】为账号本人", "#333")
        } else i()
      } else C.showToast((s || {}).message || "添加同程常旅失败"), t.pushHxEvt("ckbjxzy-tjetljtc-show")
    }))
  },
  foreignPassportVerify: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var i, n, o, c, l;
      return e().wrap((function(s) {
        for (;;) switch (s.prev = s.next) {
          case 0:
            if ((t || {}).cardType == p.CertTypes.foreignPassport) {
              s.next = 2;
              break
            }
            return s.abrupt("return", !1);
          case 2:
            i = t, C.showLoading(), n = {
              accountName: a.data.userName,
              page: "xcx-passengerAddOrEdit",
              name: i.name,
              country: i.country || "",
              bornDate: i.bornDate,
              verifyType: p.PassVerifyStatusTypes.foreignPassport,
              expiryDate: i.expiryDate,
              cardNo: i.cardNo,
              sex: i.sex,
              cardType: i.cardType,
              type: i.type,
              tag: ""
            }, o = {
              isBreak: !1
            }, c = function() {
              var t = r(e().mark((function t() {
                var s, r, i, c;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return e.next = 2, d.default.tRequest({
                        url: u.apiList.passengerVerifyStatus,
                        params: {
                          username: n.accountName,
                          name: n.name,
                          bornDate: n.bornDate,
                          expiryDate: n.expiryDate,
                          cardNo: n.cardNo,
                          sex: n.sex,
                          cardType: n.cardType,
                          type: n.type
                        }
                      });
                    case 2:
                      if (((s = e.sent) || {}).success) {
                        e.next = 5;
                        break
                      }
                      return e.abrupt("return", !1);
                    case 5:
                      if (s.status != p.PassengerVerifyStatus.verifyFail) {
                        e.next = 15;
                        break
                      }
                      return C.hideLoading(), e.next = 9, new Promise((function(e) {
                        a.selectComponent("#wxModal").show({
                          type: "B",
                          title: "温馨提示",
                          isSlot: !1,
                          content: "您填写的信息未通过在线身份核验，请您再次确认所填写的信息是否与证件原件完全一致。如确认所填信息与原件信息完全一致，您可以通过上传证件照片的方式完成身份核验。或持乘车人有效证件到车站售票窗口办理核验",
                          contentStyle: "color:#666;",
                          button: [{
                            type: "cancel",
                            style: "color:#666; font-size:32rpx;",
                            text: "检查信息",
                            fn: function() {
                              e(!1)
                            }
                          }, {
                            style: "font-weight:bold; color:#fff; font-size:32rpx;",
                            text: "上传照片核验",
                            fn: function() {
                              e(!0)
                            }
                          }]
                        })
                      }));
                    case 9:
                      return r = e.sent, n.tag = r ? "upload" : "", i = u.webList.wxPrefix + "foreignPassport" + m.jsonToQueryString(n), c = '/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(i), wx.redirectTo({
                        url: c
                      }), e.abrupt("return", !0);
                    case 15:
                      return o.isBreak = !0, e.abrupt("return", !1);
                    case 17:
                    case "end":
                      return e.stop()
                  }
                }), t, a)
              })));
              return function() {
                return t.apply(this, arguments)
              }
            }(), C.showLoading(), l = 0;
          case 9:
            if (!(3 > l)) {
              s.next = 22;
              break
            }
            return s.next = 12, c();
          case 12:
            if (!s.sent) {
              s.next = 15;
              break
            }
            return a.addNewCertTypesEvt("trainAddPassengerVerify", {
              verify: !0
            }), s.abrupt("return", !0);
          case 15:
            if (!o.isBreak) {
              s.next = 17;
              break
            }
            return s.abrupt("break", 22);
          case 17:
            return s.next = 19, x.sleep(1e3);
          case 19:
            l++, s.next = 9;
            break;
          case 22:
            return C.hideLoading(), a.addNewCertTypesEvt("trainAddPassengerVerify", {
              verify: !1
            }), s.abrupt("return", !1);
          case 25:
          case "end":
            return s.stop()
        }
      }), s, a)
    })))()
  },
  deletePassenger: function(e) {
    var t = this;
    this.data.isLogin && this.data.passenger.isOwner ? C.showToast("因12306限制，不支持删除账号所属人") : C.showConfirm("确认删除该乘客吗？", "确定", "", "取消", (function(e) {
      e ? (t.data.isLogin || (t.delTcPass(), C.pushEvent("n-dg-bianjichengke-shanchuchengketanchuang-queding")), t.data.isLogin && t.delKyfwPass()) : t.data.isLogin || C.pushEvent("n-dg-bianjichengke-shanchuchengketanchuang-quxiao")
    })), this.data.isLogin || C.pushEvent("n-dg-bianjichengke-shanchuchengke")
  },
  delTcPass: function() {
    var e = this;
    C.showLoading(), d.default.tRequest({
      url: u.apiList.tcPassengerDelete,
      params: {
        id: this.data.linkerId
      }
    }).then((function(t) {
      if (C.hideLoading(), t.success) {
        C.showToast("删除成功"), C.setStorage("addOrEditPassengerComplete", "complete"), e.updateSelectedPassForDel({
          linkerId: e.data.linkerId
        }, "tc");
        var a = setTimeout((function() {
          clearTimeout(a), wx.navigateBack()
        }), 2e3)
      } else C.showToast((t || {}).message || "删除失败")
    }))
  },
  delKyfwPass: function(e) {
    var t = this,
      a = {},
      s = e && e.fromSource;
    this.certListData = this.certLists.getCertListData();
    var r = this.data,
      i = this.certListData[0];
    if ("deleteModal" == s) {
      var n = e.passengerName,
        o = e.cardType,
        c = e.cardNo,
        p = e.passengerId,
        l = e.passengerType,
        h = e.nationality,
        f = e.sex;
      a = {
        username: this.data.userName,
        name: n,
        cardType: o,
        type: l,
        cardNo: c,
        guid: p,
        country: h || "CN",
        sex: f
      }
    } else a = {
      username: r.userName,
      name: r.name,
      cardType: i.realId,
      type: r.selectedPassType.id,
      cardNo: i.certNo,
      guid: r.linkerId,
      country: r.ctyId || "CN",
      sex: "1" === r.selectedSexType.id ? "M" : "F"
    };
    C.showLoading(), d.default.tRequest({
      url: u.apiList.passengerDelete,
      params: a
    }).then((function(e) {
      if (C.hideLoading(), e.success) {
        if ("deleteModal" == s) return void t.deletePopSuccess();
        C.showToast("删除成功"), C.setStorage("train_getkyfwlist_type", 1), C.setStorage("train.import12306.record", "import_by_OtherPage"), t.updateSelectedPassForDel({
          linkerId: a.guid,
          nationalityCode: a.country,
          name: r.name,
          certNo: i.certNo,
          certType: i.realId
        }, "12306");
        var n = setTimeout((function() {
          clearTimeout(n), wx.navigateBack()
        }), 2e3)
      } else if (["LY0513000907", "LY0513000908", "LY0513000900", "LY0513000135"].indexOf(e.code) > -1) {
        var o = function() {
          t.verifySuccessCallback = function() {
            C.showToast("安全认证成功，正在为您删除乘客", (function() {
              t.delKyfwPass()
            }))
          }, t.handleVerifyCode({
            code: e.code,
            config: JSON.stringify({
              combo: 1,
              kp: 1,
              guideType: "LY0513000907" == e.code ? 1 : 2,
              comboSort: 1,
              eleSort: 2
            }),
            guideType: "LY0513000907" == e.code ? 1 : 2,
            verifyType: 9,
            handleSceneFlag: "j6io32u8ows0",
            hideFaceVerify: e.hideFaceVerify
          })
        };
        "LY0513000135" == e.code ? P.getGuideContactInfoConfig((function(t) {
          t ? o() : C.showToast((e || {}).message || "删除12306常旅失败")
        })) : o()
      } else C.showToast((e || {}).message || "删除12306常旅失败")
    }))
  },
  createLinkerNoList: function(e) {
    return {
      certType: e.realId,
      certNo: e.realId == p.CertTypes.gangAoPass ? e.certNo.toUpperCase() : e.certNo,
      certActiveTime: e.vpdate || "1900-01-01",
      isDefault: e.isDefault
    }
  },
  initCertList: function(e) {
    this.data.isLogin ? this.coverCertIds(e) : this.addCertIds(e)
  },
  selectCountry: function(e) {
    var t = this.data.selfCertIds,
      a = [f.gangAoPass, f.foreignerReside, f.foreignPassport];
    wx.navigateTo({
      url: "../choosePage/choosePage?type=country" + (a.includes(t[0]) ? "&excludeId=" + p.PassConsts.chinaCode : "")
    })
  },
  updateSelectedPassForDel: function(e, t) {
    var a = this.data.userName || "TC",
      s = "12306" === t,
      r = {
        is12306: s,
        Lid: e.linkerId,
        name: e.name,
        cardNo: s ? e.certNo : null,
        cardType: e.certType,
        nationalityCode: e.nationalityCode
      };
    p.passStore.getCheckedHandler(a).removeSingleItem((function(e) {
      return p.paerUtil.findIdx(e, r, {
        allowTcLid: !0
      })
    })) && this.options.trainInfo && C.isTogetherIng(JSON.parse(decodeURIComponent(this.options.trainInfo)), e, "DEL")
  },
  updateSelectedPassForAdd: function(e) {
    var t = this.data.userName || "TC";
    e.is12306 || (t = "TC");
    var a = p.passStore.getCheckedHandler(t),
      s = a.get(),
      r = s.filter((function(e) {
        return e.isChecked
      }));
    r && r.length < 5 && (e.is12306 && 3 == e.pType && (e.buyType = 3), this.data.hx && this.data.hx.isFTAutho && (wx.setStorage({
      key: "_flight_passenger_autoSelectPid",
      data: e
    }), s.push(e), a.set(s)), this.options.trainInfo && decodeURIComponent(this.options.trainInfo) && C.isTogetherIng(JSON.parse(decodeURIComponent(this.options.trainInfo)), e, "ADD"))
  },
  updateSelectedPassForEdit: function(e, t) {
    var a = this.data.userName || "TC",
      s = function(t) {
        return t.removeItems((function(t) {
          return p.paerUtil.isMatch(t, e, {
            allowTcLid: !0
          })
        }))
      };
    s(p.passStore.getCheckedHandler(a)), this.data.isLogin || s(p.passStore.getTcCheckedCopyHandler()), this.options.trainInfo && decodeURIComponent(this.options.trainInfo) && C.isTogetherIng(JSON.parse(decodeURIComponent(decodeURIComponent(this.options.trainInfo))), e, "UPDATE")
  },
  getTcPassCacheModel: function(e, t) {
    var a = this.data,
      s = this.studentData || {},
      r = this.getTcOtherArgs(e, a.linkerId, t),
      i = r.cardType,
      n = r.cardNo,
      o = r.isChecked,
      c = r.showStatus,
      d = r.checkStatus,
      u = r.IsAccountOwner,
      p = r.certActiveTimeStr;
    return {
      name: a.name,
      pType: a.selectedPassType.id,
      Lid: a.linkerId,
      birthday: a.bornDate || "",
      sex: a.selectedSexType.id,
      nationality: a.ctyName || "",
      nationalityCode: a.ctyId || "",
      studentNo: s.stuNo || "",
      enterYear: s.enterSY || "",
      schoolSystem: s.academicYM || "",
      preFromStationName: s.schoolAddress || "",
      preFromStationCode: s.schoolAddressCode || "",
      preToStationName: s.homeAddress || "",
      preToStationCode: s.homeAddressCode || "",
      provinceCode: s.schoolProvCode || "",
      provinceName: s.schoolProvName || "",
      schoolName: s.schoolName || "",
      schoolCode: s.schoolCode || "",
      is12306: !1,
      isImport12306Passenger: !1,
      importFromAccountName: "",
      hasFullStuInfo: !0,
      LinkerNoList: e,
      certActiveTimeStr: p,
      cardType: i,
      cardNo: n,
      showStatus: c,
      checkStatus: d,
      isChecked: o,
      IsAccountOwner: u
    }
  },
  get12306PassCacheModel: function(e) {
    var t = void 0;
    "add" === e.type && (t = {
      checkStatus: e.checkStatus,
      isChecked: "0" == e.checkStatus || "-1" == e.checkStatus ? 0 : 1,
      showStatus: ""
    }), "edit" === e.type && (t = {
      checkStatus: "",
      showStatus: ""
    });
    var a = this.data,
      s = this.certListData[0],
      r = this.studentData || {};
    return Object.assign(t, {
      name: a.name,
      cardNo: s.certNo,
      cardTypeCn: a.certText,
      cardType: s.realId,
      sex: a.selectedSexType.id,
      pType: a.selectedPassType.id,
      birthday: a.bornDate || "",
      nationality: a.ctyName || "",
      nationalityCode: a.ctyId || "",
      certActiveTimeStr: s.vpdate || "",
      provinceCode: r.schoolProvCode || "",
      provinceName: r.schoolProvName || "",
      schoolCode: r.schoolCode || "",
      schoolName: r.schoolName || "",
      studentNo: r.stuNo || "",
      schoolSystem: r.academicYM || "",
      enterYear: r.enterSY || "",
      preFromStationName: r.schoolAddress || "",
      preFromStationCode: r.schoolAddressCode || "",
      preToStationName: r.homeAddress || "",
      preToStationCode: r.homeAddressCode || "",
      is12306: !0,
      Lid: "edit" === e.type ? a.linkerId : ""
    })
  },
  getStudentInfoModel: function() {
    var e = this.studentData || {};
    return {
      enter_year: e.enterSY,
      preference_to_station_name: e.homeAddress,
      preference_to_station_code: e.homeAddressCode,
      preference_from_station_name: e.schoolAddress,
      preference_from_station_code: e.schoolAddressCode,
      province_name: e.schoolProvName,
      province_code: e.schoolProvCode,
      school_name: e.schoolName,
      school_code: e.schoolCode,
      school_system: e.academicYM,
      student_no: e.stuNo,
      school_class: e.schoolClass,
      department: e.department
    }
  },
  getTcOtherArgs: function(e, t, a) {
    var s = p.passStore.getCheckedHandler(p.PassConsts.tCKey).get().find((function(e) {
        return e.Lid == t
      })) || {},
      r = e.findIndex((function(e) {
        return 1 == e.isDefault
      }));
    if (r = r > -1 ? r : 0, "edit" === a) {
      var i = e.find((function(e) {
        return e.certType == s.cardType
      }));
      return i || (i = e[r]), {
        isChecked: s.isChecked,
        showStatus: s.showStatus,
        checkStatus: s.checkStatus,
        IsAccountOwner: s.IsAccountOwner,
        cardType: i.certType,
        cardNo: i.certNo,
        certActiveTimeStr: i.certActiveTime
      }
    }
    return "add" === a ? {
      isChecked: 1,
      showStatus: "",
      checkStatus: "",
      IsAccountOwner: "",
      cardType: e[r].certType,
      cardNo: e[r].certNo,
      certActiveTimeStr: e[r].certActiveTime
    } : void 0
  },
  checkCameraAuth: function() {
    var e = this;
    C.pushEvent("PrivacyAuthorization"), C.pushEvent("trainAddIDtype", {
      login: this.data.isLogin
    }), wx.tcCommon.showPrivacyAuthorization().then((function(t) {
      if (t.agree) {
        if (C.pushEvent("PrivacyAuthorization-Agree"), e.checkingCameraAuth) return;
        e.checkingCameraAuth = !0, setTimeout((function() {
          e.checkingCameraAuth = !1
        }), 2e3), h.checkCameraAuth((function(t) {
          if (t) {
            var a = "/page/mergeTrain/newpassenger/certDiscern/certDiscern?isLogin=" + (e.data.isLogin ? "1" : "0");
            a += "1" == e.data.addSelf ? "&addSelf=1" : "", a += "&crossCountryType=" + e.data.crossCountryType, wx.navigateTo({
              url: a
            })
          }
        }))
      } else C.pushEvent("PrivacyAuthorization-Disagree")
    }))
  },
  fillCertInfo: function(e) {
    if (e) {
      var t = [e.name, e.idNo, e.type],
        a = t[0],
        s = void 0 === a ? "" : a,
        r = t[1],
        i = void 0 === r ? "" : r,
        n = t[2];
      this.setData({
        name: s
      });
      var o = {
        1: p.CertTypes.idCard,
        2: p.CertTypes.passport
      } [n] || "";
      this.tryAddCertWhenDiscern(o), this.certLists.fillCertInfo([{
        real: o,
        certNo: i
      }]);
      var c = setTimeout((function() {
        clearTimeout(c), C.showToast("识别成功\r\n已为您填充身份信息")
      }), 500)
    }
  },
  tryAddCertWhenDiscern: function(e) {
    var t = this.data.realCertIds;
    t.some((function(t) {
      return t === e
    })) || (this.data.isLogin ? t = [e] : t.unshift(e), this.updateCertIds(t))
  },
  getCountryData: function(e, t) {
    return {
      ctyName: e.text,
      ctyId: e.code,
      passPortChina: t
    }
  },
  receiveChooseData: function(t, a, s) {
    var i = this;
    return r(e().mark((function r() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if ("country" !== t) {
              e.next = 8;
              break
            }
            if (wx.tcUtil.get(i.data, "selfCertIds.0") != f.gangAoPass) {
              e.next = 4;
              break
            }
            return e.next = 4, i.sleepX();
          case 4:
            i.data.hasPassport && h.isChina(a.code) ? i.data.passPortChina = !0 : i.data.passPortChina = !1, i.setData({
              countryTips: a.text ? "" : "请选择国家/地区",
              ctyName: a.text,
              ctyId: a.code,
              passPortChina: i.data.passPortChina
            }), e.next = 9;
            break;
          case 8:
            setTimeout((function() {
              w.triggerEvent("receiveChooseData", {
                type: t,
                result: a,
                tag: s
              })
            }), 400);
          case 9:
          case "end":
            return e.stop()
        }
      }), r, i)
    })))()
  },
  openTcPickerBornDate: function() {
    var e = this.data.passenger || {};
    this.data.addLock || this.data.lockEdit && !e.canEditBornDate && e.bornDate || this.tcPickerBornDate && (this.tcPickerBornDate.setConfig({
      title: "选择出生日期"
    }), this.tcPickerBornDate.open())
  },
  getUnselectedCertIds: function(e) {
    var t = Object.keys(this.data.isLogin ? h.kyToSelfCertMap : h.tcToSelfCertMap);
    if (this.data.newETStyle)
      for (var a = function(a) {
          var s = t.findIndex((function(t) {
            return t === e[a]
          }));
          return s > -1 ? (t.splice(s, 1), "break") : void 0
        }, s = 0; s < e.length; s++) {
        if ("break" === a(s)) break
      } else e.forEach((function(e) {
        var a = t.findIndex((function(t) {
          return e === t
        }));
        a > -1 && t.splice(a, 1)
      }));
    this.data.crossCountryType == p.CrossCtryTypes.laos && (t = t.filter((function(e) {
      return p.CertTypes.isPassport(e)
    })));
    var r = this.data,
      i = r.hx,
      n = r.isLogin,
      o = r.passenger;
    if (i.flag) {
      var c = [];
      if ((i.isTrainPlane || i.isTrainBus) && (c.push(n ? h.kyCertTypes.idCard : h.tcCertTypes.idCard), i.isCanUsePassport && (c.push(p.CertTypes.passport), c.push(p.CertTypes.foreignPassport)), i.isCanUseGangAoPass && c.push(n ? h.kyCertTypes.gangAoPass : h.tcCertTypes.gangAoPass), o)) {
        var d = String(o.DefaultCertType); - 1 === c.findIndex((function(e) {
          return e == d
        })) && c.push(d)
      }
      if (c.length)
        for (s = t.length - 1; s >= 0; s--) - 1 === c.indexOf(t[s]) && t.splice(s, 1)
    }
    return t
  },
  setSelectedPassType: function(e) {
    var t = !1,
      a = this.data,
      s = a.hx,
      r = a.operat,
      i = a.isLogin,
      n = a.passenger;
    if ((s.isTrainPlane || s.isTrainBus) && (!s.isCanUsePassport && !s.isCanUseGangAoPass))
      if ("2" == r && n) {
        var o = i ? h.kyCertTypes.idCard : h.tcCertTypes.idCard;
        n.DefaultCertType == o && (t = !0)
      } else t = !0;
    this.setData({
      selectedPassType: e,
      certChangeLock: e.id === this.data.ptUtil.student || e.id === this.data.ptUtil.cj || t
    }), 2 != e.id || s && s.flag || "1" != r || C.pushEvent("childrennotice-show"), 2 != e.id || s && s.flag || C.pushEvent("childnotice-show")
  },
  pushHxNewChildEvt: function(e, t) {
    this.data.childNewPolicy && l.default.addHxNewChildEvt(e, Object.assign({
      isLogin: this.data.isLogin
    }, t || {}))
  },
  addNewChildEvt: function(e) {
    var t = {
      type: (this.data.selectedPassType || {}).id,
      age: this.getAge()
    };
    C.pushEvent(e, t), this.pushHxNewChildEvt("ckbjy-" + e, t)
  },
  setDefaultToLinkerNoList: function(e, t) {
    if ("add" === e) {
      var a = t.findIndex((function(e) {
        return e.certType === h.tcCertTypes.idCard
      }));
      return a > -1 ? (t[a].isDefault = 1, t) : (t[0].isDefault = 1, t)
    }
    if ("edit" === e) return this.originalCertsInfo.map((function(e) {
      return e.real
    })).sort().join("") !== t.map((function(e) {
      return e.certType
    })).sort().join("") ? (t.forEach((function(e) {
      e.isDefault = 0
    })), t[0].isDefault = 1, t) : (1 == t.length && (t[0].isDefault = 1), t)
  },
  phoneChange: function(e) {
    var t = e.detail.value;
    this.setData({
      phone: t
    })
  },
  emailChange: function(e) {
    var t = e.detail.value;
    this.setData({
      email: t
    })
  },
  isPhoneEmailSame: function() {
    var e = this,
      t = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
    return new Promise((function(a) {
      var s = p.passStore.getAllHandler(p.PassConsts.tCKey).get();
      if (s.length > 0) {
        var r = e.data,
          i = 0;
        if (r.bornDate && (i = e.checkAge(r.bornDate.replace(/-/g, ""), y.format(new Date, "yyyy-MM-dd"))), i >= 18 && 70 >= i) {
          var n = "手机号码重复",
            o = !0,
            c = !1,
            d = void 0;
          try {
            for (var u, l = s[Symbol.iterator](); !(o = (u = l.next()).done); o = !0) {
              var h = u.value;
              if (t && "" != r.phone && r.phone == h.mobile && h.age >= 18 && h.age <= 70 && r.linkerId != h.passengerId) {
                wx.showModal({
                  title: n,
                  content: "您输入的手机号已被乘客" + h.passengerName + "使用。根据有关部门要求，请确认手机号码唯一性，重新输入其他手机号码。",
                  showCancel: !1,
                  confirmText: "好的",
                  success: function(t) {
                    t.confirm ? e.emptyPhone() : t.cancel
                  }
                }), a(!0);
                break
              }
              if ("" != r.email && r.email == h.email && r.linkerId != h.passengerId && h.age >= 18 && h.age <= 70) {
                wx.showModal({
                  title: n,
                  content: "您输入的邮箱已被乘车人" + h.passengerName + "使用,请确认乘车人邮箱唯一性。",
                  showCancel: !1,
                  confirmText: "好的",
                  success: function(e) {
                    e.confirm || e.cancel
                  }
                }), a(!0);
                break
              }
            }
          } catch (e) {
            c = !0, d = e
          } finally {
            try {
              !o && l.return && l.return()
            } finally {
              if (c) throw d
            }
          }
        }
        a(!1)
      } else a(!1)
    }))
  },
  emptyPhone: function() {
    this.setData({
      phone: "",
      phoneFocus: !0,
      newPhone: ""
    })
  },
  verifyPhoneAndEmail: function(t) {
    var a = this;
    return r(e().mark((function s() {
      var r, i, n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (t.captcha) {
              e.next = 5;
              break
            }
            return e.next = 3, a.getCaptcha(t);
          case 3:
            r = e.sent, t.captcha = r;
          case 5:
            i = {
              guid: t.passengerId || t.guid,
              type: t.passengerType || t.type,
              name: t.passengerName || t.name,
              cardNo: t.cardNo,
              cardType: t.cardType,
              sex: 1 == t.sex ? "M" : "F",
              mobile: t.mobile,
              mobileStatus: t.mobileStatus,
              bornDate: t.bornDate || "",
              expiryDate: t.certExpiryDate || t.expiryDate,
              countryName: "",
              country: t.nationality || t.country,
              status: t.status,
              captcha: t.captcha
            }, n = function() {
              C.handleTempData({
                type: 2,
                handleData: JSON.stringify({
                  plist: [i],
                  pageSource: 2,
                  userName: a.data.userName,
                  scene: "passenger"
                }),
                callFn: function(e) {
                  C.hideLoading(), wx.navigateTo({
                    url: "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&src=" + encodeURIComponent(u.webList.wxPrefix + "reserveVerify?soleKey=" + e)
                  })
                }
              })
            }, a.modifyName2SimplifiedChinese ? C.showToast("乘客姓名已为您转为中文简体", null, 2e3, n) : n();
          case 8:
          case "end":
            return e.stop()
        }
      }), s, a)
    })))()
  },
  checkAge: function(e, t) {
    var a = e.substr(0, 4),
      s = e.substr(4, 2),
      r = e.substr(6, 2),
      i = "valid";
    if (-1 != e.indexOf("-1") && (a = e.substr(0, 4), s = e.substr(5, 2), r = e.substr(8, 2)), 1 > s || s > 12 || 1 > r || r > 31 || 1 > a || "" == s || "" == r || "" == a || (4 == s || 6 == s || 9 == s || 11 == s) && r > 30 ? i = "Invalid" : 2 == s ? (r > 29 || r > 28 && !this.lyear(a)) && (i = "Invalid") : (a > 9999 || 0 > a) && (i = "Invalid"), "valid" == i) {
      var n = new Date(Date.parse(t.replace(/-/g, "/"))),
        o = n.getDate(),
        c = n.getMonth(),
        d = n.getFullYear() - a;
      return s == c + 1 && r < parseInt(o) || c >= s ? d = d : d -= 1, 0 == d && (d = d), d
    }
  },
  lyear: function(e) {
    return e % 4 == 0 && e % 100 != 0 || e % 400 == 0
  },
  setTcLinkerToBeSelf: function(e) {
    d.default.tRequest({
      url: u.apiList.tcPassengerChangePersonal,
      params: {
        id: this.data.linkerId
      }
    }).then((function(t) {
      t.success && C.showToast("设置本人成功"), e && e()
    }))
  },
  handleVerifyCode: function(e) {
    var t = [],
      a = void 0,
      s = p.passStore.getWXFriendsHandler().get(),
      r = (a = v.getTrainLogged() && v.getTrainUser() ? p.passStore.getCheckedHandler(v.getTrainUser().username).get().concat(s) : p.passStore.getCheckedHandler(p.PassConsts.tCKey).get().concat(s)).some((function(e) {
        return e.pType == h.passTypes.student && e.buyType == h.passTypes.student
      })),
      i = a.some((function(e) {
        return e.pType == h.passTypes.cj && e.buyType == h.passTypes.cj
      }));
    if (!this.data.isGrab && !r && !i && k.globalData.passengerShelfProduct) {
      var n = k.globalData.passengerShelfProduct;
      t.push({
        SalePrice: n.salePrice,
        TagText: n.productName,
        ExplainOne: n.extendInfo.configTextList.selectPointSummary,
        showTag: n.extendInfo.productServiceTags,
        BtnText: "去购票",
        isDemo: n.isDemo,
        _DownBtn: "+" + n.salePrice + "/张",
        isKp: 1
      })
    }
    var o = "";
    "LY0513000907" == e.code && (o = "mobile"), "LY0513000908" == e.code && (o = "face");
    var c = "appendChild" === this.data.from ? JSON.parse(decodeURIComponent(this.data.ownerPassnger)) : k.globalData.ownerPassnger;
    P.goCheck({
      sceneCode: "LY0513000135" == e.code ? "1333" : e.code,
      scene: "LY0513000135" == e.code && 8 == e.verifyType ? 33 : "LY0513000135" == e.code && 9 == e.verifyType ? 34 : "LY0513000135" == e.code && 10 == e.verifyType ? 35 : e.verifyType,
      flag: "tradeVerify",
      name: c.passengerName,
      cardNo: c.cardNo,
      cardType: c.cardType,
      username: this.data.userName,
      passengerId: c.passengerId,
      phone: c.mobile,
      requestId: c.requestId || "",
      category: o
    }, {
      shortChannel: 1,
      shortCode: e.code,
      shortSource: "contacts",
      handleSceneFlag: e.handleSceneFlag,
      handleData: {
        type: 3,
        username: this.data.userName,
        password: "********",
        "lake:goods-shelves-forverify": t || []
      }
    })
  },
  unifiedVerifySuccessCallBack: function() {
    var e = this,
      t = this.data.hx,
      a = C.getH5PostData("faceVerifyResult"),
      s = C.getH5PostData("goods-shelves-forverify");
    a || s && s.verifyResult ? (this.verifySuccessCallback && this.verifySuccessCallback(), this.verifySuccessCallback = null) : s && 1 == s.isKp && (s.kpRefid && (getApp().globalData.train._buyKpRefid = s.kpRefid), function() {
      var a = C.findMuchPageUrlAt(["/bookFirst/bookFirst"]);
      if (t.flag) {
        a = l.default.getHxBookPageIdx();
        var s = getCurrentPages();
        wx.navigateBack({
          delta: s.length - a - 1
        })
      } else if (a > -1) {
        var r = getCurrentPages();
        e.bookPage = a > -1 ? r[a] : "", wx.navigateBack({
          delta: r.length - a - 1
        })
      }
    }(), this.bookPage && this.bookPage.verifyNotice({
      detail: k.globalData.passengerShelfProduct
    }))
  },
  phoneInputFocus: function(e) {
    e.detail.value.indexOf("*") > -1 && this.setData({
      newPhone: "",
      phone: ""
    })
  },
  setDesensitization: function(e, t, a) {
    var s = e.length,
      r = e.substr(0, t),
      i = e.substr(a);
    return r + e.substring(t, s - Math.abs(a)).replace(/[\s\S]/gi, "*") + i
  },
  toggleInvitationTips: function() {
    var e = !this.data.invitationStatus;
    this.setData({
      invitationStatus: e
    })
  },
  getCaptcha: function(e) {
    var t = {
      name: e.passengerName || e.name,
      type: e.passengerType || e.type,
      guid: e.passengerId || e.guid,
      cardNo: e.cardNo,
      cardType: e.cardType,
      scene: 5,
      secondScene: 1,
      source: 3,
      username: this.data.userName
    };
    return d.default.tRequest({
      url: u.apiList.passengerCaptcha,
      params: t
    }).then((function(e) {
      return e.success && e.captcha ? e.captcha : void 0
    }))
  },
  checkPassport: function() {
    var t = this;
    return r(e().mark((function a() {
      var s, r, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!(s = t.certListData.find((function(e) {
                return p.CertTypes.isPassport(e.realId)
              })))) {
              e.next = 9;
              break
            }
            return r = {
              countryCode: t.data.ctyId,
              cardNo: s.certNo
            }, C.showLoading(), e.next = 6, d.default.apiPost(u.apiList.checkPassport, r);
          case 6:
            return i = e.sent, C.hideLoading(), e.abrupt("return", i && i.invalid);
          case 9:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  gotoVerifyPassenger: function(e) {
    this.submit("goVerify")
  },
  getAllCountry: function() {
    var t = this;
    return r(e().mark((function a() {
      var s, r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, d.default.apiGet(u.apiList.queryAllCountry);
          case 2:
            return s = e.sent, (r = s && s.countryInfoList || []) && r.length && (k.globalData.train.allCountry = r), e.abrupt("return", r);
          case 6:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  showDeleteList: function() {
    var e = this.selectComponent("#d12306List");
    e && e.init(this.data.userName, this.delKyfwPass)
  },
  deletePopSuccess: function() {
    var e = this,
      t = this.selectComponent("#d12306List");
    t && t.deleteSuccess(), C.showToast("删除成功，新增常旅中...", (function() {
      e.addkyfwLinker()
    }))
  },
  getChildNewPolicy: (n = r(e().mark((function t() {
    var a, s, r;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          a = this.data.hx, (s = !a.flag) || (a.isTrainTrain || a.isTrainPlane) && (s = !0), s && (r = !1, a.isTrainPlane || (r = !0), this.setData({
            childNewPolicy: !0,
            childNewPolicyForce: r
          }));
        case 4:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function() {
    return n.apply(this, arguments)
  }),
  getCommonGetConfigHKAndMacao: function() {
    d.default.apiPost(u.apiList.getConfiguration, {
      key: "HKAndMacaoCertificateNoTips",
      unionIdAB: !0
    }).then((function(e) {
      var t = (e && e.iTrainConfig || {}).HKAndMacaoCertificateNoTips;
      k.globalData.train.HKAndMacaoCertificateNoTips = t
    }))
  },
  showExplain: function() {
    var e, t = "https://file.40017.cn/trainwechat/product/img",
      a = (s(e = {}, f.gangAoPass, [{
        text: "港澳居民来往内地通行证示例（2012版）",
        url: t + "/gajmlwnd.png"
      }, {
        text: "港澳居民来往内地通行证示例（1999版）",
        url: t + "/gajmlwnd-old.png"
      }]), s(e, f.taiwanPass, [{
        text: "台湾居民来往大陆通行证示例（2015版）",
        url: t + "/twjmlwdl.png"
      }, {
        text: "台湾居民来往大陆通行证示例（2002版）",
        url: t + "/twjmlwdl-old.png"
      }]), s(e, f.foreignerReside, [{
        text: "外国人永久居留身份证示例（2017版）",
        url: t + "/wgryjjl.png"
      }]), s(e, f.gangAoTaiReside, [{
        text: "港澳台居民居住证示例",
        url: t + "/gatjmjz.png"
      }]), s(e, f.gangAoLiveCert, [{
        text: "港澳居民居住证示例",
        url: t + "/gatjmjz.png"
      }]), s(e, f.taiwanLiveCert, [{
        text: "台湾居民居住证示例",
        url: t + "/gatjmjz.png"
      }]), s(e, f.foreignPassport, [{
        text: "外国护照示例",
        url: t + "/foreign-passport2.png"
      }]), e)[this.data.certId];
    a && (this.setData({
      currentCardInfo: a
    }), this.cardTypeCasesMask = this.selectComponent("#cardTypeCases"), this.cardTypeCasesMask.setConfig({
      showTouchBar: !1,
      title: "填写示例"
    }).show())
  },
  onLineChange: function(e) {
    var t = e.detail.lineCount;
    (this.data.name || "").length <= 12 && (t = 1), this.currentLine = t;
    var a = "";
    if (t >= 2) {
      a = "height: 80rpx; overflow: hidden;"
    } else a = "";
    this.setData({
      textareaStyle: a
    })
  },
  certNoChange: function(e) {
    var t = e.detail.certNo,
      a = this.data.certId;
    this.setData({
      certNoTips: this.getCertNoTips(a, t)
    })
  },
  getAgeNumber: function() {
    var e = this.data.bornDate;
    try {
      var t = new Date(e.replace(/-/g, "/")),
        a = new Date,
        s = new Date(a.getFullYear(), t.getMonth(), t.getDate()),
        r = a.getFullYear() - t.getFullYear();
      return t.getTime() > a.getTime() ? -1 : s.getTime() < a.getTime() ? r : --r
    } catch (e) {
      return -1
    }
  },
  expiryDateError: function(e) {
    var t = e.validYears,
      a = void 0 === t ? null : t,
      s = e.expiryDate,
      r = this.getAgeNumber();
    if (!r) return !1;
    var i = y.parseDate(s);
    a || (a = r >= 18 ? 10 : 5, this.data.certId == f.passport && (a = r >= 16 ? 10 : 5));
    var n = new Date(i.getFullYear() - a, i.getMonth(), i.getDate());
    return !h.isBeforeNow(y.format(n, "yyyy-MM-dd"))
  }
});