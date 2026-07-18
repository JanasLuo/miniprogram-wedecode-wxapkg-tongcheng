var e = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/typeof");

function r(e, t, r) {
  return t in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function a(s, i) {
        try {
          var n = t[s](i),
            o = n.value
        } catch (e) {
          return void r(e)
        }
        return n.done ? void e(o) : Promise.resolve(o).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var s, i = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
    return t(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
  },
  n = require("../../../mergeTraincommon/new/script/reqService.js"),
  o = (s = n) && s.__esModule ? s : {
    default: s
  },
  c = require("../../../mergeTraincommon/new/script/api.js"),
  u = require("./../../../mergeTraincommon/new/model/passenger/index.js"),
  d = require("../common/np"),
  p = (require("../../../../util/util.js"), require("../../../mergeTraincommon/script/tUtil.js")),
  h = require("../../../traincommon/script/validator.js"),
  f = (require("../../../mergeTraincommon/script/user.js"), require("../../../traincommon/script/tCom.js")),
  l = d.passTypes,
  m = require("../../../train/public/smart.js"),
  g = (require("../../../traincommon/script/common.js"), require("../../../../util/regenerator-runtime.js"), {
    0: "新增",
    1: "修改",
    2: "删除",
    3: "导入"
  }),
  C = d.AsSelfCertTypes,
  v = d.operatTypes,
  y = "23",
  T = "11";
Page({
  data: {
    noVerifyAb: !1,
    ckUtil: d.checkStatus,
    ptUtil: d.passTypes,
    passType: d.passTypes.toArray(),
    sexType: d.sexTypes.toArray(),
    selfCertTypes: d.selfCertTypes.toArray(),
    realCertIds: [],
    selfCertIds: [],
    realSelfMap: [],
    isLogin: !0,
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
    name: "",
    isIphx: wx.tcValidate.isIPhoneX(),
    addLock: !1,
    isShowCTTM: !1,
    cttmConfirm: {
      cancelText: "返回修改",
      confirmText: "确认无误",
      slotTitle: !0,
      slotMsg: !0
    },
    certTypeShortNames: d.certTypeShortNames,
    passList: [],
    idCard: null,
    idCard1th: null,
    passport: null,
    twtxz: null,
    gatxz: null,
    fjlz: "",
    gatjzz: "",
    operat: "1",
    certText: "",
    passenger: null,
    certId: "",
    lockEdit: !1,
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
    letIdCardGo: !1,
    isPerfect: !1,
    cardOverTime: !1,
    namePlaceholderText: ""
  },
  certListData: [],
  passengers12306: [],
  countryLists: [],
  checkFull: function(e) {
    return "-1" != e.status && 1 == p.getPassMobStatus(e.mobileStatus) && e.cardNo && -1 == e.cardNo.indexOf("*") && e.mobile ? 1 : (e.cardNo || "").indexOf("*") > -1 ? 2 : "-1" == e.status ? 3 : "-1" == p.getPassMobStatus(e.mobileStatus) ? 4 : 1 != p.getPassMobStatus(e.mobileStatus) ? 5 : void 0
  },
  choose12306Passenger: function(e) {
    var t = e.currentTarget.dataset.item;
    if (1 == t.flag) return t.isOwner ? void p.showToast("您好，本用户已经默认成为积分受让人") : void this.updatekyfwLinker(3, t)
  },
  onUnload: function() {
    this.loopCount = 55
  },
  onLoad: function(e) {
    var t = this,
      r = p.getPassMobileNoVerifyAb();
    if (this.setData({
        noVerifyAb: r,
        operat: e.operat || "1",
        userName: e.userName || ""
      }), this.getComponents(), "1" === this.data.operat) {
      this.initCertList(e.certid);
      for (var a = u.passStore.getAllHandler(e.userName).get(), s = [], i = null, n = 0; n < a.length; n++) {
        var o = this.resetInit(a[n]);
        if (o.isOwner) i = o;
        else {
          var c = this.checkFull(o);
          o.flag = c, s.push(o)
        }
      }
      if (i) {
        var d = this.checkFull(i);
        i.flag = d, s.unshift(i)
      }
      this.setData({
        passengersShow: s
      })
    }
    if ("2" === this.data.operat) {
      wx.setNavigationBarTitle({
        title: "编辑受让人"
      });
      var h = "string" == typeof e.passenger ? JSON.parse(e.passenger) : {};
      this.setData({
        passenger: h
      }), this.initPassInfo()
    }
    this.certPop.init(!0), f.onCurrPageEvent("hideSubmitEvent", (function(e) {
      t.setData({
        hideSubmit: e
      })
    })), this.addNewCertTypesEvt("trainAddGrantee-show")
  },
  addNewCertTypesEvt: function(e, t) {
    var r = this.data,
      a = {
        Passenger: r.name,
        source: (r.realCertIds || [])[0] || ""
      };
    t && Object.assign(a, t), p.pushEvent(e, a)
  },
  resetInit: function(e) {
    var t = l,
      r = d.kyCertTypes,
      a = e;
    a.showPType = t[a.passengerType], a.pTypeClass = "p-type" + a.passengerType, a.showName = a.passengerName && a.passengerName.length > 6 ? a.passengerName.substring(0, 6) + "..." : a.passengerName, a.showCType = r[a.cardType] || "", a.cTypeClass = "_12306c-type" + a.cardType, a.showCType && a.showCType.length > 4 && (a.showCType = a.showCType.substring(0, 4) + "...");
    var s = [];
    if (a.isOwner && s.push("本人"), a.passengerType != l.adult) {
      var i = l[a.passengerType];
      ["学生", "儿童"].indexOf(i) > -1 && (i += "票"), i && s.push(i)
    }
    return a.showCardNo = this.getShowCardNo(a.cardNo), a.labels = s, a
  },
  getShowCardNo: function(e) {
    if ((e = (e || "") + "").length < 5) return e;
    for (var t = "", r = e.length - 4, a = 0; r > a; a++) t += "*";
    return e.replace(/^(.{2}).*(.{2})$/, "$1" + t + "$2")
  },
  onShow: function() {},
  focusInputBlur: function(e) {
    var t = {
        hideSubmit: !1
      },
      r = e.currentTarget.dataset || {};
    r.focusProp && (t[r.focusProp] = !1), this.setData(t)
  },
  getComponents: function() {
    this.certLists = this.selectComponent("#certLists"), this.certPop = this.selectComponent("#certPop"), this.passengersMask = this.selectComponent("#passengersMask")
  },
  nameChange: function(e) {
    var t = e.detail.value;
    this.setData({
      name: t
    })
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
      t = [d.kyCertTypes.gangAoPass, d.kyCertTypes.taiwanPass];
    return e.findIndex((function(e) {
      return t.findIndex((function(t) {
        return t == e
      })) >= 0
    })) >= 0
  },
  getSimplifiedChinese: function(t) {
    var r = this;
    return a(e().mark((function a() {
      var s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.default.apiGet(c.apiList.checkComplexChinese, {
              word: t
            });
          case 2:
            return s = e.sent, e.abrupt("return", s && s.simplifiedChinese);
          case 4:
          case "end":
            return e.stop()
        }
      }), a, r)
    })))()
  },
  showModifyNamePop: function() {
    var t = this;
    return a(e().mark((function r() {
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
      }), r, t)
    })))()
  },
  initPassInfo: function() {
    var e = this,
      t = this.data,
      r = t.passenger,
      a = [{
        CertType: r.Ctype,
        CertNo: r.Cno
      }],
      s = [],
      i = [];
    a.forEach((function(a) {
      t.newETStyle && a.CertType == r.DefaultCertType ? s.unshift(a.CertType) : s.push(a.CertType), i.push({
        real: a.CertType,
        certNo: a.CertNo,
        vpdate: 1 == e.options.cardOverTime ? "" : a.CertActiveTimeStr,
        isDefault: a.isDefault || 0
      })
    })), this.updateCertIds(s), this.originalCertsInfo = JSON.parse(JSON.stringify(i)), this.certLists.fillCertInfo(i), this.setData({
      name: r.Lname,
      phone: r.Mobile || "",
      newPhone: r.Mobile || "",
      email: r.Email || "",
      lockEdit: !0
    })
  },
  addOtherCert: function() {
    this.data.certChangeLock || this.data.lockEdit || this.certPop && this.certPop.show(this.data.realCertIds[0], null, null)
  },
  showPassengersMask: function() {
    this.passengersMask && this.passengersMask.setConfig({
      title: "请选择要导入乘客",
      boxStyle: "background:linear-gradient(180deg, #F1F4F9 100%, #FFFFFF 0%);"
    }).show()
  },
  certChange: function(e) {
    var t = e.detail.certId;
    this.coverCertIds(t), this.addNewCertTypesEvt("trainGrantee-type-click")
  },
  coverCertIds: function(e) {
    if (e || (e = d.kyCertTypes.idCard), e = "number" == typeof e ? e.toString() : e, !this.data.realCertIds.some((function(t) {
        return t === e
      }))) {
      var t = this.data.selfCertIds[0];
      this.updateCertIds([e]), this.certLists.resetCertInfoForDel(t)
    }
  },
  updateCertIds: function(e) {
    var t = this.data,
      r = d.kyToSelfCertMap,
      a = [],
      s = [],
      i = !0,
      n = !1,
      o = void 0;
    try {
      for (var c, u = e[Symbol.iterator](); !(i = (c = u.next()).done); i = !0) {
        var p = c.value;
        r[p] && (a.push(r[p]), s.push({
          real: p,
          self: r[p]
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
    this.updateShownInput(a);
    var h = t.selfCertTypes.find((function(e) {
      return e.id === a[0]
    })) || {};
    this.setData({
      realCertIds: e,
      selfCertIds: a,
      realSelfMap: s,
      certId: h.id || "",
      certText: h.text || ""
    })
  },
  updateShownInput: function(e) {
    var t = this.checkSameElInDiffArray(e, [C.idCard]),
      r = this.checkSameElInDiffArray(e, [C.idCard1th]),
      a = this.checkSameElInDiffArray(e, [C.passport, C.foreignPassport]),
      s = this.checkSameElInDiffArray(e, [C.gangAoPass]),
      i = this.checkSameElInDiffArray(e, [C.taiwanPass]),
      n = this.checkSameElInDiffArray(e, [C.foreignerReside]),
      o = this.checkSameElInDiffArray(e, [C.gangAoTaiReside, C.gangAoLiveCert, C.taiwanLiveCert]);
    if (this.data.newETStyle) {
      var c = [e[0]],
        u = this.checkSameElInDiffArray(c, [C.foreignerReside]),
        d = this.checkSameElInDiffArray(c, [C.passport, C.foreignPassport, C.gangAoPass, C.taiwanPass, C.foreignerReside]),
        p = this.checkSameElInDiffArray(c, [C.passport, C.foreignPassport, C.foreignerReside]);
      this.setData({
        etStyle: {
          enName: u,
          bDate: d,
          bCountry: p
        }
      })
    }
    this.setData({
      hasIdcard: t,
      hasIdcard1th: r,
      hasPassport: a,
      hasGatxz: s,
      hasTwtxz: i,
      hasFjlz: n,
      hasGatjzz: o
    })
  },
  checkSameElInDiffArray: function(e, t) {
    return e.some((function(e) {
      return t.findIndex((function(t) {
        return e === t
      })) > -1
    }))
  },
  idCardNoCorrect: function(e) {
    this.setData({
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
    return a(e().mark((function r() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.abrupt("return", m.sleep(200));
          case 1:
          case "end":
            return e.stop()
        }
      }), r, t)
    })))()
  },
  submit: function() {
    var t = this;
    return a(e().mark((function a() {
      var s, i, n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!t.lockSubmitBtn) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            if ((s = t.data).name && (s.name = u.paerUtil.convertDot(s.name)), t.setData({
                name: s.name.trim()
              }), !(i = t.validateCommPassInfo()).pass) {
              e.next = 25;
              break
            }
            if (!t.isCheckChinese()) {
              e.next = 22;
              break
            }
            return e.next = 10, t.getSimplifiedChinese(t.data.name);
          case 10:
            if (!(n = e.sent)) {
              e.next = 22;
              break
            }
            return e.next = 14, t.showModifyNamePop();
          case 14:
            if (!e.sent) {
              e.next = 19;
              break
            }
            t.modifyName2SimplifiedChinese = !0, t.setData({
              name: n
            }), e.next = 20;
            break;
          case 19:
            t.modifyName2SimplifiedChinese = !1;
          case 20:
            return e.next = 22, t.sleepX();
          case 22:
            t.showConfirmTwoTimesMsg(), e.next = 26;
            break;
          case 25:
            p.showAlert(i.msg, (function() {
              var e;
              i.focusProp && t.setData((r(e = {}, i.focusProp, !0), r(e, "hideSubmit", !0), e))
            }));
          case 26:
            t.addNewCertTypesEvt("trainAddGranteeComplete-click", {
              verify: i.pass
            });
          case 27:
          case "end":
            return e.stop()
        }
      }), a, t)
    })))()
  },
  validateCommPassInfo: function() {
    var e = this.data;
    this.certListData = this.certLists.getCertListData();
    var t = this.certListData.find((function(e) {
      return "5" === e.id
    }));
    if (0 === e.name.length) return {
      pass: !1,
      msg: p.miniAppTipsData.passenger.noNameTip,
      errCode: "10"
    };
    if (e.name.length < 2) return {
      pass: !1,
      msg: p.miniAppTipsData.passenger.nameLengthTip,
      errCode: T
    };
    if (this.certListData.find((function(e) {
        return C.isPassport(e.id) || e.id == C.foreignerReside
      }))) {
      if (!h.isFJLZName(e.name) && !h.isTravelName(e.name)) return {
        pass: !1,
        msg: p.miniAppTipsData.passenger.specialNameTip,
        errCode: T
      }
    } else if (!h.isTravelName(e.name) && (!t && e.isLogin || !e.isLogin)) return {
      pass: !1,
      msg: p.miniAppTipsData.passenger.specialNameTip,
      errCode: "11"
    };
    var r = this.validateAdultOrChild();
    if (!r.pass) return r;
    var a = e.phone,
      s = e.email;
    if (0 === a.length) return {
      focusProp: "phoneFocus",
      pass: !1,
      msg: "请填写手机号",
      errCode: ""
    };
    if (a.length > 0 && !/^\d{3}\*{4}\d{4}$/.test(a)) {
      if (!h.isMobile(a)) return {
        focusProp: "phoneFocus",
        pass: !1,
        msg: p.miniAppTipsData.trainBook.phoneNotRightTip,
        errCode: ""
      };
      if ("13000000016" === a) return {
        focusProp: "phoneFocus",
        pass: !1,
        msg: p.miniAppTipsData.trainBook.checkPhoneTip,
        errCode: ""
      }
    }
    if (s.length > 0)
      if (e.hasIdcard || e.hasIdcard1th || e.hasFjlz || e.hasGatjzz || e.passPortChina && C.isPassport(e.certId)) this.setData({
        email: ""
      });
      else if (!h.isEmail(s)) return {
      pass: !1,
      msg: "请输入有效的电子邮箱",
      errCode: ""
    };
    return {
      pass: !0
    }
  },
  validateAdultOrChild: function() {
    var e = this.data;
    this.certListData = this.certLists.getCertListData();
    var t = this.certListData.find((function(e) {
      return "1" === e.id
    }));
    if (t) {
      if ("2" != e.operat && !this.isCardEnhanced(t.certNo)) return {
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
    var r = this.certListData.find((function(e) {
      return "7" === e.id
    }));
    if (r) {
      if (!h.isIdCard(r.certNo, !0)) return {
        pass: !1,
        msg: "请输入有效的一代身份证号码",
        errCode: "30"
      };
      this.setData({
        idCard1th: r
      })
    }
    var a = this.certListData.find((function(e) {
      return C.isPassport(e.id)
    }));
    if (a) {
      if (e.operat != v.edit && !h.isPassport(a.certNo)) return {
        pass: !1,
        msg: "请输入有效的护照号码",
        errCode: "16"
      };
      this.setData({
        passport: a
      })
    }
    var s = this.certListData.find((function(e) {
      return "4" === e.id
    }));
    if (s) {
      if ("2" != e.operat && !h.isMTP(s.certNo)) return {
        pass: !1,
        msg: "请输入有效的台湾居民往来大陆通行证号码",
        errCode: "17"
      };
      this.setData({
        twtxz: s
      })
    }
    var i = this.certListData.find((function(e) {
      return "3" === e.id
    }));
    if (i) {
      if ("2" != e.operat && !h.isHVPS(i.certNo)) return {
        pass: !1,
        msg: "请输入有效的港澳居民往来大陆通行证号码",
        errCode: "19"
      };
      this.setData({
        gatxz: i
      })
    }
    var n = this.certListData.find((function(e) {
      return "5" === e.id
    }));
    if (n) {
      if ("2" != e.operat && !h.isFJLZ(n.certNo)) return {
        pass: !1,
        msg: "请输入有效的外国人永久居留身份证号码",
        errCode: "21"
      };
      if (e.isLogin && !h.isFJLZName(e.name)) return {
        pass: !1,
        msg: "姓名只能包含英文及空格",
        errCode: "32"
      };
      this.setData({
        fjlz: n
      })
    }
    var o = this.certListData.find((function(e) {
      return C.isGangAoTaiLiveCert(e.id)
    }));
    if (o) {
      if (e.operat != v.edit && !h.GATJZZ(o.certNo)) return {
        pass: !1,
        msg: "请输入有效的" + C[o.id] + "号码",
        errCode: y
      };
      this.setData({
        gatjzz: o
      })
    }
    return {
      pass: !0
    }
  },
  isCardEnhanced: function(e) {
    return this.data.isLogin && "2" === this.data.operat ? h.isIdCard(e) || /^\d{4}\*{1,}\d{3}$/.test(e) : h.isIdCard(e)
  },
  showConfirmTwoTimesMsg: function() {
    p.hideLoading();
    var e = [],
      t = function(e) {
        return e.replace(/(\d{0,6})\s*(\d{0,8})\s*(\d{0,3}[0-9xX]?)/g, "$1 $2 $3").trim()
      };
    this.certListData.forEach((function(r) {
      r.certNo && e.push({
        id: r.id,
        realId: r.realId,
        ctitle: r.cliTitle.text,
        certNo: 1 === parseInt(r.id) ? t(r.certNo) : r.certNo
      })
    })), this.setData({
      passList: e
    }), this.setData({
      isShowCTTM: !0
    })
  },
  checkTwiceShowConfirm: function() {
    var e = this,
      t = this.data;
    if ("1" == t.operat) return !0;
    if (t.passenger.LinkerName != t.name) return !0;
    if (this.originalCertsInfo.map((function(e) {
        return e.real
      })).sort().join("") != this.certListData.map((function(e) {
        return e.realId
      })).sort().join("")) return !0;
    var r = function() {
      for (var t = e.originalCertsInfo.map((function(e) {
          return e.real
        })), r = !1, a = function(a, s) {
          var i = e.originalCertsInfo.find((function(e) {
              return e.real == t[a]
            })),
            n = e.certListData.find((function(e) {
              return e.realId == t[a]
            }));
          return i.certNo != n.certNo ? (r = !0, "break") : void 0
        }, s = 0, i = t.length; i > s; s++) {
        if ("break" === a(s)) break
      }
      return {
        v: r
      }
    }();
    return "object" === (void 0 === r ? "undefined" : i(r)) ? r.v : void 0
  },
  goBackEdit: function() {
    var e = this;
    this.setData({
      isShowCTTM: !1
    });
    var t = "white",
      r = "#fedddd",
      a = wx.createAnimation({
        duration: 300,
        timingFunction: "ease"
      });
    a.backgroundColor(r).step().backgroundColor(t).step().backgroundColor(r).step().backgroundColor(t).step();
    var s = a.export();
    this.setData({
      backEditAni: s
    }), setTimeout((function() {
      e.setData({
        backEditAni: ""
      })
    }), 1200), this.certLists.setBackEditAni(s)
  },
  addOrEditPassenger: function() {
    var t = this;
    return a(e().mark((function r() {
      var a;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            t.setData({
              isShowCTTM: !1
            }), a = "1" === t.data.operat, t.updatekyfwLinker(a ? 0 : 1), p.setStorage("addOrEditPassengerComplete", "complete");
          case 4:
          case "end":
            return e.stop()
        }
      }), r, t)
    })))()
  },
  updatekyfwLinker: function(e, t) {
    var r = this,
      a = "";
    (0 == e || 3 == e) && (a = c.apiList.assigneeAdd), 1 == e && (a = c.apiList.assigneeModify), 2 == e && (a = c.apiList.assigneeDelete);
    var s = this.data,
      i = this.certListData[0];
    (1 == e || 2 == e) && (t = s.passenger);
    var n = {
      email: (t || {}).email || s.Email || s.email,
      type: 3 == e ? 0 : e,
      mobile: s.phone || (t || {}).mobile || s.PhoneNo,
      cardNo: (t || {}).cardNo || i.certNo,
      username: s.userName,
      cardType: (t || {}).cardType || i.realId,
      name: (t || {}).passengerName || s.name,
      transfereeId: (t || {}).transfereeId || ""
    };
    wx.showLoading({
      mask: !1
    }), o.default.tRequest({
      url: a,
      params: n
    }).then((function(t) {
      wx.hideLoading(), t.success ? (p.showToast(g[e] + "成功"), r.addKyfwSuccess(e)) : p.showToast(t.message || g[e] + "失败")
    }))
  },
  addKyfwSuccess: function() {
    var e = setTimeout((function() {
      clearTimeout(e), getApp().globalData.modifyAssigneeBack = 1, wx.navigateBack()
    }), 1e3)
  },
  deletePassenger: function(e) {
    var t = this;
    "1" == this.data.passenger.IsAccountOwner ? p.showToast("因12306限制，不支持删除账号所属人") : p.showConfirm("确认删除该乘客吗？", "确定", "", "取消", (function(e) {
      e && t.updatekyfwLinker(2)
    }))
  },
  createLinkerNoList: function(e) {
    return {
      CertType: e.realId,
      CertNo: e.certNo,
      CertActiveTimeStr: e.vpdate || "",
      isDefault: e.isDefault
    }
  },
  initCertList: function(e) {
    this.coverCertIds(e)
  },
  fillCertInfo: function(e) {
    if (e) {
      var t = [e.Name, e.IdNumber, e.type],
        r = t[0],
        a = void 0 === r ? "" : r,
        s = t[1],
        i = void 0 === s ? "" : s,
        n = t[2];
      this.setData({
        name: a
      });
      var o = {
        1: u.CertTypes.idCard,
        2: u.CertTypes.passport
      } [n] || "";
      this.tryAddCertWhenDiscern(o), this.certLists.fillCertInfo([{
        real: o,
        certNo: i
      }]);
      var c = setTimeout((function() {
        clearTimeout(c), p.showToast("识别成功\r\n已为您填充身份信息")
      }), 500)
    }
  },
  tryAddCertWhenDiscern: function(e) {
    var t = this.data.realCertIds;
    t.some((function(t) {
      return t === e
    })) || (this.data.isLogin ? t = [e] : t.unshift(e), this.updateCertIds(t))
  },
  receiveChooseData: function(e, t, r) {
    "country" === e ? (this.data.hasPassport && d.isChina(t.code) ? this.data.passPortChina = !0 : this.data.passPortChina = !1, this.setData({
      ctyName: t.text,
      ctyId: t.code,
      passPortChina: this.data.passPortChina
    })) : setTimeout((function() {
      f.triggerEvent("receiveChooseData", {
        type: e,
        result: t,
        tag: r
      })
    }), 400)
  },
  setDefaultToLinkerNoList: function(e, t) {
    if ("add" === e) {
      var r = t.findIndex((function(e) {
        return e.CertType === d.tcCertTypes.idCard
      }));
      return r > -1 ? (t[r].isDefault = 1, t) : (t[0].isDefault = 1, t)
    }
    if ("edit" === e) return this.originalCertsInfo.map((function(e) {
      return e.real
    })).sort().join("") !== t.map((function(e) {
      return e.CertType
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
  emptyPhone: function() {
    this.setData({
      phone: "",
      phoneFocus: !0
    })
  },
  phoneInputFocus: function(e) {
    e.detail.value.indexOf("*") > -1 && this.setData({
      newPhone: "",
      phone: ""
    })
  },
  emailInputFocus: function(e) {
    p.PEVT(18032, "crrclbjy-yx-click")
  },
  setDesensitization: function(e, t, r) {
    var a = e.length,
      s = e.substr(0, t),
      i = e.substr(r);
    return s + e.substring(t, a - Math.abs(r)).replace(/[\s\S]/gi, "*") + i
  }
});