require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/typeof");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function a(e) {
  if (Array.isArray(e)) {
    for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
    return a
  }
  return Array.from(e)
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function i(n, r) {
        try {
          var o = t[n](r),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}

function n(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}
var r, o, s = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  c = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  d = require("../../../../util/request.js"),
  l = require("../../../../../iflight/common/js/trace.js"),
  u = t(require("../scripts/passenger.js")),
  h = t(require("../../../../../../util/regenerator-runtime.js")),
  g = require("../../../../util/iPage.js"),
  f = require("../scripts/api.js"),
  p = require("../../../../components/business/script/api.js"),
  m = require("../scripts/utils.js"),
  v = require("../scripts/passportScanner"),
  y = require("../scripts/idScanner"),
  C = getApp(),
  w = {
    add: "新增乘机人",
    edit: "编辑乘机人"
  },
  N = ["20005", "20006", "20010", "20011"],
  b = "_iflight_passenger_savepreorder";
g({
  data: (r = {
    navbarTitle: "",
    memberId: 0,
    openId: "",
    unionId: "",
    prepage: "",
    skyline: "",
    actionFrom: "",
    passengerId: "",
    startUpScanType: 0,
    source: null,
    passenger: {},
    wkInfo: {
      pageUrl: "page/flightcommon/async/pages/passenger/edit/edit",
      projectId: "2",
      projectName: "国际机票",
      rootPageCode: "",
      rootPageName: "book2",
      subPageCode: "1_101",
      subPageName: "",
      traceId: "",
      actionName: "",
      actionCode: "",
      extra: ""
    },
    transferPySwitch: !1,
    transferName: !1,
    uncommonSwitch: !1,
    birthdayStart: "",
    birthdayEnd: "",
    certActiveTimeStart: "",
    certActiveTimeEnd: "",
    focusCertType: 0,
    focusName: "",
    autoFocus: "",
    mobileHolder: "(选填)请输入手机号码",
    isShowConfirm: !1,
    showCertType: !1,
    isShowNational: !1,
    isPassInited: !1,
    phoneticShow: !1,
    certSwitcher: {
      show: !1,
      type: "switch",
      before: {}
    },
    isEnglishMingModified: !1,
    scanInfo: null,
    isShowIdScan: !1,
    isShowScanGuide: !1,
    isShowScanSheet: !1,
    isShowScanSwitcher: !1,
    isShowPreOrderBar: !1,
    isShowPreOrderSheet: !1,
    recommendCertType: 0,
    dialog: {
      show: !1,
      title: "温馨提示",
      content: "",
      confirmText: "",
      cancelText: "",
      iconType: "close",
      confirm: function() {},
      cancel: function() {},
      complete: function() {}
    },
    timeStartAnchor: null,
    nameMatchedPinyinArr: [],
    showCertQueryDesc: !1,
    certActiveMap: m.certActiveMap
  }, n(r, "isShowScanSheet", !1), n(r, "isShowCertQueryDesc", !1), n(r, "frequentSwitcherChecked", !1), n(r, "frequentConfig", null), n(r, "frequent", {
    no: "",
    error: ""
  }), n(r, "isShowFrequentDesc", !1), n(r, "storageLinkerExtAttr", null), n(r, "originalFrequentNo", ""), r),
  onLoad: (o = i(h.default.mark((function e(t) {
    var a, i, n, r, o, s, c, d, l, u;
    return h.default.wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, this.initOptions(t);
        case 2:
          return this.initWkInfo(), e.next = 5, this.queryConfiguration();
        case 5:
          return e.next = 7, this.initPassenger();
        case 7:
          2 == (a = this.data.startUpScanType) ? this.passportScanClick() : 1 == a && this.idScanClick(), this.initNameErrDialogFixed(), i = this.initPreOrderBar(!0), this.setData({
            timeStartAnchor: wx.tcDate()
          }), n = this.data || {}, r = n.wkInfo, o = n.prepage, s = n.actionFrom, c = n.passenger, d = {
            list: "乘机人列表页",
            book2: "BOOK2"
          }, r && c && (l = "页面来源:[" + d[o] + "]^事件来源:[" + s + "]^常旅ID:[" + c.id + "]^出生日期:[" + (c.birthday || "无") + "]^性别:[" + c.sex + "]^国籍:[" + c.nationality + "]^手机号码:[" + (c.overSeasMobilephone || "无") + "]", l += c.birthday ? "^乘机人类型:[" + (m.LINKER_TYPE_MAP[c.linkerType] || "未知") + "]" : "^乘机人类型:[未知]", u = c.linkerName, c.englishXin && c.englishMing && (u += " " + c.englishXin + "/" + c.englishMing), l += "^姓名:[" + u + "]", c.listNos && c.listNos.length && c.listNos.forEach((function(e, t) {
            l += "^证件类型" + (t + 1) + ":[" + (e.certName || e.certType) + "]^证件号码" + (t + 1) + ":[" + e.certNo + "]"
          })), l += "^是否可无证件:[" + (i ? "是" : "否") + "]", m.wuKongEvent(r, {
            actionName: "乘机人编辑页加载",
            actionCode: r.subPageCode + "_3",
            extra: l
          }));
        case 15:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e) {
    return o.apply(this, arguments)
  }),
  onHide: function() {
    var e = this.data || {},
      t = e.wkInfo,
      a = e.source;
    if (t && a) {
      (0, l.repBaseEvent)({
        tt: {
          OW: 0,
          RT: 1,
          MULTI: 2
        } [a.travelType] || 2,
        pageCode: t.rootPageCode,
        actionCode: "onHide",
        extra: t.subPageName
      })
    }
  },
  onUnload: function() {
    var e = this.data || {},
      t = e.wkInfo,
      a = e.timeStartAnchor,
      i = 0;
    a && (i = wx.tcDate().diff(a, "seconds")), t && m.wuKongEvent(t, {
      actionName: "页面停留时长",
      actionCode: t.subPageCode + "_1",
      extra: "时长(s):[" + i + "]"
    })
  },
  initOptions: function(e) {
    var t = this;
    return new Promise((function(a) {
      var i = e || {},
        n = i.prepage,
        r = void 0 === n ? "" : n,
        o = i.skyline,
        s = void 0 === o ? "" : o,
        c = i.actionFrom,
        d = void 0 === c ? "" : c,
        l = i.passengerId,
        u = void 0 === l ? "" : l,
        h = i.recommendCertType,
        g = void 0 === h ? 0 : h,
        f = i.startUpScanType,
        p = wx.tcUtil.get(C.iflightGlobalData, "new_passConfig", {}),
        m = u ? "edit" : "add",
        v = wx.tcUtil.getUser(),
        y = wx.tcUtil.get(C.iflightGlobalData, "new_originalPassengers", []),
        N = y && y.length && y.find((function(e) {
          return e.id == u
        })) || null,
        b = !0,
        S = "";
      if (N) {
        if (p && p.airCardConf && "CX" == p.airCardConf.airCode && N && N.linkerExtAttr && N.linkerExtAttr.airMember && N.linkerExtAttr.airMember.length) {
          var x = N.linkerExtAttr.airMember.find((function(e) {
            return e.airCode == p.airCardConf.airCode
          }));
          x && (t.handleFrequentValue(x.cardNo || ""), b = x.opened, S = x.cardNo)
        }
      } else if (m = "add", p && p.airCardConf && "CX" == p.airCardConf.airCode) {
        var D = Object.assign({}, {
          linkerId: u,
          airMember: [{
            airCode: p.airCardConf.airCode,
            cardNo: S,
            opened: b
          }]
        });
        t.setData({
          storageLinkerExtAttr: D
        })
      }
      var T = p && p.airCertTypeConfig || null;
      if (T) {
        var k = [],
          P = {};
        T.disableTypes && T.disableTypes.length && T.disableTypes.forEach((function(e) {
          k.push(+e.certType)
        })), T.availableTypes && T.availableTypes.length && T.availableTypes.forEach((function(e) {
          P[+e.certType] = {
            lengthLimit: e.lengthLimit,
            needNationality: e.needNationality
          }
        })), p.certLimitConfig = Object.assign({}, {
          disable: k,
          available: P
        })
      }
      t.setData({
        source: p,
        memberId: v.memberId || 0,
        openId: v.openId || "",
        unionId: v.unionId || "",
        sectoken: C.globalData.TCsectoken || "",
        navbarTitle: w[m],
        type: m,
        prepage: r,
        skyline: s,
        actionFrom: d,
        passengerId: u,
        recommendCertType: g,
        birthdayStart: wx.tcDate().subtract(120, "year").format("YYYY-MM-DD"),
        birthdayEnd: wx.tcDate().format("YYYY-MM-DD"),
        certActiveTimeStart: wx.tcDate().add(1, "day").format("YYYY-MM-DD"),
        certActiveTimeEnd: wx.tcDate().add(50, "year").format("YYYY-MM-DD"),
        certActiveTimeDefault: wx.tcDate().add(184, "day").format("YYYY-MM-DD"),
        startUpScanType: f,
        frequentSwitcherChecked: b,
        originalFrequentNo: S
      }), a()
    }))
  },
  initWkInfo: function() {
    var e = this.data || {},
      t = e.source,
      a = e.wkInfo,
      i = e.type;
    if (t) {
      Object.assign(a, {
        rootPageCode: t.travelType + "3",
        subPageName: {
          OW: "单程",
          RT: "往返",
          MULTI: "多程",
          OJMULTI: "缺程",
          ISUNION: "联程"
        } [t.travelType] + "Book2_组件-乘机人" + ("add" == i ? "新增" : "编辑") + "页",
        traceId: t.traceId
      }), this.setData({
        wkInfo: a
      })
    }
  },
  queryConfiguration: function() {
    var e = this;
    return new Promise((function(t) {
      if (!(e.data || {}).source) return t();
      (0, d.request)({
        url: p.passengerSwitchQuery,
        data: {
          key: ["passengerUncommonSwitch", "PolyphoneStatus", "PassengerPassportScan", "intPassengerCardConf"]
        },
        method: "POST",
        success: function(a) {
          var i = !1,
            n = !1,
            r = null;
          a && a.data && (n = a.data.PolyphoneStatus && a.data.PolyphoneStatus.show, i = a.data.passengerUncommonSwitch && a.data.passengerUncommonSwitch.show, r = a.data.intPassengerCardConf), e.setData({
            transferPySwitch: n,
            uncommonSwitch: i,
            frequentConfig: r
          }), t()
        },
        fail: function() {
          t()
        }
      })
    }))
  },
  showScanSwitcher: function() {
    var e = (this.data || {}).source;
    ["ISUNION", "OJMULTI", "MULTI"].indexOf(e.travelType) > -1 && 0 == e.scope ? this.setData({
      isShowScanSwitcher: !0,
      focusName: ""
    }) : this.passportScanClick()
  },
  closeScanSwitcher: function() {
    this.setData({
      isShowScanSwitcher: !1
    })
  },
  triggerScan: function(e) {
    var t = e.currentTarget.dataset.type,
      a = (this.data || {}).wkInfo;
    1 == t ? (this.idScanClick(), a && m.wuKongEvent(a, {
      actionName: "点击证件扫描",
      actionCode: a.subPageCode + "_20",
      extra: "状态:[点击]^证件类型:[身份证]"
    })) : 2 == t && (this.passportScanClick(), a && m.wuKongEvent(a, {
      actionName: "点击证件扫描",
      actionCode: a.subPageCode + "_20",
      extra: "状态:[点击]^证件类型:[护照]"
    })), this.closeScanSwitcher()
  },
  idScanClick: function() {
    var e = this;
    return i(h.default.mark((function t() {
      var a, i, n, r;
      return h.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return a = e.data || {}, i = a.wkInfo, n = a.source, t.next = 3, wx.tcCommon.showPrivacyAuthorization(1);
          case 3:
            (r = t.sent) && r.agree && y.show((function(t) {
              if (t) {
                if (t.openSetting) return wx.navigateBack({
                  delta: 1
                }), void wx.openSetting();
                e.setData({
                  scanInfo: t,
                  isShowScanSheet: !0
                }), m.wuKongEvent(i, {
                  actionName: "身份证识别成功",
                  actionCode: i.subPageCode + "_19",
                  extra: "弹窗提示"
                })
              }
            }), "traceId=" + (n && n.traceId || "")), m.wuKongEvent(i, {
              actionName: "身份证扫描点击",
              actionCode: i.subPageCode + "_18",
              extra: "操作:点击按钮"
            });
          case 6:
          case "end":
            return t.stop()
        }
      }), t, e)
    })))()
  },
  passportScanClick: function() {
    var e = this;
    return i(h.default.mark((function t() {
      var a, i, n, r;
      return h.default.wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return a = e.data || {}, i = a.wkInfo, n = a.source, e.setData({
              focusName: ""
            }), t.next = 4, wx.tcCommon.showPrivacyAuthorization(1);
          case 4:
            (r = t.sent) && r.agree && v.show((function(t) {
              return t ? t.openSetting ? void wx.openSetting() : void e.setData({
                scanInfo: t,
                isShowScanSheet: !0
              }) : void 0
            }), "type=" + e.data.type + "&actionFrom=" + e.data.actionFrom + "}"), i && n && m.wuKongEvent(i, {
              actionName: "护照识别入口点击",
              actionCode: i.subPageCode + "_27",
              extra: "traceid:[" + n.traceId + "]"
            });
          case 7:
          case "end":
            return t.stop()
        }
      }), t, e)
    })))()
  },
  closeScanSheet: function() {
    this.setData({
      isShowScanSheet: !1
    })
  },
  cancelScanSheet: function() {
    this.closeScanSheet();
    var e = this.data || {},
      t = e.wkInfo,
      a = e.source,
      i = e.scanInfo;
    t && a && i && m.wuKongEvent(t, {
      actionName: "重新扫描点击",
      actionCode: t.subPageCode + "_29",
      extra: "traceid:[" + a.traceId + "]^扫描类型:[" + (1 == i.scanType ? "身份证" : "护照") + "]^RequestId:[" + (i.RequestId || "") + "]^Country:[" + (i.Country || "") + "]^Nationality:[" + (i.Nationality || "") + "]^Name:[" + (i.Name || "") + "]^FamilyName:[" + (i.FamilyName || "") + "]^FirstName:[" + (i.FirstName || "") + "]^BirthDate:[" + (i.BirthDate || "") + "]^Sex:[" + (i.Sex || "") + "]^CardNo:[" + (i.CardNo || "") + "]^PassportNo:[" + (i.PassportNo || "") + "]^ExpiryDate:[" + (i.ExpiryDate || "") + "]"
    })
  },
  confirmScanSheet: function() {
    var e = this.data || {},
      t = e.wkInfo,
      a = e.source,
      i = e.passenger,
      n = e.scanInfo;
    this.closeScanSheet(), this.checkedNation({
      detail: {
        name: "中国",
        code: "CN"
      }
    }), n.Name && this.blurInput({
      currentTarget: {
        dataset: {
          key: "linkerName",
          certType: n.scanType
        }
      },
      detail: {
        value: n.Name
      }
    }), 2 == n.scanType && (n.FirstName && this.blurInput({
      currentTarget: {
        dataset: {
          key: "englishMing",
          certType: 2
        }
      },
      detail: {
        value: n.FirstName
      }
    }), n.FamilyName && this.blurInput({
      currentTarget: {
        dataset: {
          key: "englishXin",
          certType: 2
        }
      },
      detail: {
        value: n.FamilyName
      }
    }), n.BirthDate && this.bindBirthdayChange({
      detail: {
        value: n.BirthDate
      }
    }), [0, 1].includes(n.Sex) && this.chooseSex({
      currentTarget: {
        dataset: {
          value: n.Sex
        }
      }
    }));
    var r = n.CardNo || n.PassportNo;
    if (r) {
      var o = (i || {}).currentListNos,
        s = [],
        c = {
          certName: 2 == n.scanType ? "护照" : "身份证",
          certNo: r,
          certType: n.scanType,
          certActiveTime: n.ExpiryDate || ""
        };
      if (o && o.length) {
        var d = !1,
          l = !0,
          u = !1,
          h = void 0;
        try {
          for (var g, f = o[Symbol.iterator](); !(l = (g = f.next()).done); l = !0) {
            var p = g.value;
            p.certType != c.certType ? s.push(p) : (d = !0, s.push(c))
          }
        } catch (e) {
          u = !0, h = e
        } finally {
          try {
            !l && f.return && f.return()
          } finally {
            if (u) throw h
          }
        }
        d || s.unshift(c)
      }
      i.currentListNos = [].concat(s), i._validCanSave(), this.setData({
        passenger: i
      }), this.initPreOrderBar()
    }
    t && a && m.wuKongEvent(t, {
      actionName: "信息确认点击",
      actionCode: t.subPageCode + "_28",
      extra: "traceid:[" + a.traceId + "]^扫描类型:[" + (1 == n.scanType ? "身份证" : "护照") + "]^RequestId:[" + (n.RequestId || "") + "]^Country:[" + (n.Country || "") + "]^Nationality:[" + (n.Nationality || "") + "]^Name:[" + (n.Name || "") + "]^FamilyName:[" + (n.FamilyName || "") + "]^FirstName:[" + (n.FirstName || "") + "]^BirthDate:[" + (n.BirthDate || "") + "]^Sex:[" + (n.Sex || "") + "]^CardNo:[" + (n.CardNo || "") + "]^PassportNo:[" + (n.PassportNo || "") + "]^ExpiryDate:[" + (n.ExpiryDate || "") + "]"
    })
  },
  initNameErrDialogFixed: function() {
    var e = this;
    if ("edit" == this.data.type) {
      var t = (this.data || {}).passenger;
      ["linkerName", "englishXin", "englishMing"].forEach((function(a) {
        e.nameErrDialogFixed({
          passenger: t,
          key: a
        })
      })), t._validCanSave(), this.setData({
        passenger: t
      })
    }
  },
  nameErrDialogFixed: function(e) {
    var t = this,
      a = e.passenger,
      i = e.key,
      n = this.data || {},
      r = n.source,
      o = n.wkInfo,
      s = n.memberId,
      c = a.error[i];
    if (c)
      if (c.fixed) var d = setTimeout((function() {
        c.hide = !0, a.error[i] = c, "linkerName" == i && a._validLinkerName(), "englishXin" == i && a._validEnglishXin(), "englishMing" == i && a._validEnglishMing(), a._validCanSave();
        var e = setTimeout((function() {
          t.setData({
            passenger: a
          }), clearTimeout(e)
        }), 300);
        clearTimeout(d)
      }), 2e3);
      else "linkerName" == i && a.uncommonSwitch && a.uncommonTag && "dialog" === c.type && (this.dialogShow({
        show: !0,
        title: "信息确认",
        content: c.text,
        confirmText: "确定",
        cancelText: "",
        iconType: "close",
        confirm: function() {
          a.linkerName = a.linkerName.replace(/[^\u4e00-\u9fa5].*$/g, ""), setTimeout((function() {
            t.setData({
              autoFocus: i
            })
          }))
        },
        cancel: function() {}
      }), r && a && o && m.wuKongEvent(o, {
        actionName: "弹窗曝光",
        actionCode: o.subPageCode + "_14",
        extra: "会员ID:[" + s + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^性别:[" + a.sex + "]^生日:[" + a.birthday + "]^国籍:[" + a.nationality + "]^当前证件列表:[" + JSON.stringify(a.currentListNos) + "]^手机号:[" + a.overSeasMobilephone + "]^弹窗内容:[" + c.text + "]^操作:[确定]"
      }))
  },
  initPassenger: function() {
    var e = this,
      t = this.data || {},
      a = t.source,
      i = t.type,
      n = t.passengerId,
      r = t.uncommonSwitch,
      o = t.wkInfo,
      s = wx.tcUtil.get(C.iflightGlobalData, "new_originalPassengers", []).find((function(e) {
        return e.id == n
      })) || {};
    s = this.rebuildNeedToBeEditedPass(s);
    var d = c({
      source: a,
      wkInfo: o,
      type: i,
      uncommonSwitch: r,
      uncommonTag: !!(s.tags && s.tags.length && s.tags.indexOf(4) > -1)
    }, s);
    return new Promise((function(t) {
      var a = new u.default(d) || null;
      e.setData({
        passenger: a,
        isPassInited: !0
      }), e.updateMobileHolder(), t()
    }))
  },
  rebuildNeedToBeEditedPass: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = this.data || {},
      a = t.source,
      i = a || {},
      n = i.flyDate,
      r = i.arriveCode;
    return e.listNos && e.listNos.length && (e.listNos.forEach((function(t) {
      t.certNo = t.certNo && t.certNo.toUpperCase() || "", t.certType = +t.certType, t.certName = m.CERT_NAME_MAP[t.certType] || "", t = m.certActiveTimeExpiredHandle({
        source: a,
        cert: t,
        pass: e
      }), m.isIDCard(t.certNo) && m.certIdType.indexOf(t.certType) > -1 && (e.birthday || (e.birthday = m.distillBirth(t.certNo) || ""), "0" !== e.sex && "1" !== e.sex && (e.sex = m.distillSex(t.certNo)))
    })), e.listNos = m.sortCertis(e.listNos)), e.less14 = !1, e.over90 = !1, e.age = -1, e.birthday ? (e.linkerType = m.getPassengerType(n, e.birthday, e.linkerType), n && (e.age = wx.tcDate(n).diff(e.birthday, "year"), e.less14 = wx.tcDate(n).diff(e.birthday, "day") < 14, e.over90 = e.age >= 90)) : e.linkerType = {
      0: 1,
      1: 2,
      2: 3
    } [e.linkerType] || 1, e.mobileAreaCode = "+86", e.mobileAreaCountry = "中国", e.overSeasMobilephone = e.mobile, e.englishXin = e.englishXin && e.englishXin.toUpperCase() || "", e.englishMing = e.englishMing && e.englishMing.toUpperCase() || "", e.isArriveTibet = r && m.isArriveTibet(r) || !1, e.showTransferPinyin = !(e.nationalCode && "CN" != e.nationalCode), e
  },
  updateMobileHolder: function() {
    var e = this.data || {},
      t = e.source,
      a = e.passenger;
    if (t && a) {
      var i = t.flyDate && a.birthday && wx.tcDate(t.flyDate).diff(a.birthday, "year") || -1,
        n = Object.assign({}, a, {
          age: i
        }),
        r = "(选填)请输入手机号码";
      m.isMobileLimit(n, t) && (r = "(必填)请输入手机号码"), this.setData({
        mobileHolder: r
      })
    }
  },
  navigateBackNavbar: function() {
    this.navigateBack();
    var e = (this.data || {}).wkInfo;
    e && m.wuKongEvent(e, {
      actionName: "点击返回按钮",
      actionCode: e.subPageCode + "_2",
      extra: ""
    })
  },
  navigateBack: function() {
    wx.navigateBack({
      delta: 1
    })
  },
  checkedNation: function(e) {
    var t = this;
    return i(h.default.mark((function a() {
      var i, n, r, o, s, c, d, l, u, g, f, p, v, y, C, w;
      return h.default.wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (i = e.detail, n = i.name, r = i.code, o = t.data || {}, s = o.passenger, c = o.transferName, d = o.wkInfo, l = o.source, Object.assign(s, {
                nationalCode: r,
                nationality: n
              }), "CN" != r) {
              a.next = 7;
              break
            }
            s.isChineseNameRequired = !0, a.next = 38;
            break;
          case 7:
            if (u = !1, !s.currentListNos || !s.currentListNos.length) {
              a.next = 36;
              break
            }
            g = !0, f = !1, p = void 0, a.prev = 12, v = s.currentListNos[Symbol.iterator]();
          case 14:
            if (g = (y = v.next()).done) {
              a.next = 22;
              break
            }
            if (C = y.value, !m.certLinkerNameMap[C.certType]) {
              a.next = 19;
              break
            }
            return u = !0, a.abrupt("break", 22);
          case 19:
            g = !0, a.next = 14;
            break;
          case 22:
            a.next = 28;
            break;
          case 24:
            a.prev = 24, a.t0 = a.catch(12), f = !0, p = a.t0;
          case 28:
            a.prev = 28, a.prev = 29, !g && v.return && v.return();
          case 31:
            if (a.prev = 31, !f) {
              a.next = 34;
              break
            }
            throw p;
          case 34:
            return a.finish(31);
          case 35:
            return a.finish(28);
          case 36:
            s.isChineseNameRequired = u, s.linkerName && (s.linkerName = "", s.error.linkerName = null, c && (s.englishXin = "", s.error.englishXin = null, s.englishMing = "", s.error.englishMing = null), w = "您已切换国籍，请确保姓（Surname）、名（Given name）与证件中的姓名一致", t.dialogShow({
              show: !0,
              title: "温馨提示",
              content: w,
              confirmText: "知道了",
              cancelText: "",
              iconType: "close",
              confirm: function() {},
              cancel: function() {}
            }), l && d && m.wuKongEvent(d, {
              actionName: "弹窗曝光",
              actionCode: d.subPageCode + "_14",
              extra: "起抵三字码:[" + l.departCode + "-" + l.arriveCode + "]^起抵时间:[" + l.flyDate + "-" + l.landDate + "]^会员ID:[" + t.data.memberId + "]^常旅ID:[" + s.id + "]^英文姓名:[" + s.englishXin + "/" + s.englishMing + "]^性别:[" + s.sex + "]^生日:[" + s.birthday + "]^国籍:[" + s.nationality + "]^勾选证件类型:[" + s.certName + "]^勾选证件号码:[" + s.certNo + "]^勾选证件有效期:[" + s.certActiveTime + "]^手机号:[" + s.overSeasMobilephone + "]^弹窗内容:[" + w + "]^操作:[知道了]"
            }));
          case 38:
            s._validNation(), s._validCanSave(), t.setData({
              passenger: s
            }), d && m.wuKongEvent(d, {
              actionName: "国籍选择",
              actionCode: d.subPageCode + "_4",
              extra: "国籍:[" + s.nationality + "]"
            });
          case 42:
          case "end":
            return a.stop()
        }
      }), a, t, [
        [12, 24, 28, 36],
        [29, , 31, 35]
      ])
    })))()
  },
  chooseNation: function() {
    this.setData({
      isShowNational: !0,
      focusName: ""
    }), wx.hideKeyboard()
  },
  closeNation: function() {
    this.setData({
      isShowNational: !1
    })
  },
  focusInput: function(e) {
    var t = this,
      a = e.currentTarget.dataset,
      i = a.key,
      n = a.certType,
      r = (e.detail.value || "").toUpperCase(),
      o = (this.data || {}).passenger;
    "englishXin" == i && (o.englishXin = r, this.setData({
      "passenger.englishXin": r
    })), "englishMing" == i && (o.englishMing = r, this.setData({
      "passenger.englishMing": r
    })), "mobile" == i && (r = r.replace(/\s+/g, ""), o.displayMobile = o.overSeasMobilephone || "", this.setData({
      "passenger.displayMobile": o.overSeasMobilephone || ""
    }));
    var s = setTimeout((function() {
      t.setData({
        focusName: i,
        focusCertType: n || 0
      }), clearTimeout(s)
    }), 80)
  },
  inputValue: function(e) {
    var t = e.currentTarget.dataset,
      a = t.key,
      i = t.certType,
      r = (e.detail.value || "").toUpperCase(),
      o = (this.data || {}).passenger;
    if ("linkerName" == a && (r = r.replace(/\s+/g, ""), o.linkerName = r, this.setData({
        "passenger.linkerName": r
      })), "englishXin" == a && (r = r.replace(/\s+/g, ""), o.englishXin = r, this.setData({
        "passenger.englishXin": r
      })), "englishMing" == a) {
      var s = !1;
      o.englishMing != r && (s = !0), o.englishMing = r, this.setData({
        "passenger.englishMing": r,
        isEnglishMingModified: s
      })
    }
    if ("certNo" == a && (r = r.replace(/\s+/g, ""), o.currentListNos && o.currentListNos.length && o.currentListNos.forEach((function(e) {
        e.certType == i && (e.certNo = r, r || (e.certNoError = null))
      })), this.setData(n({}, "passenger.currentListNos", o.currentListNos))), "mobile" == a) {
      var c = r = r.replace(/\s+/g, "");
      "+86" == o.mobileAreaCode && (c = r.substr(0, 11)), o.displayMobile = c, this.setData({
        "passenger.displayMobile": c
      })
    }
    r || "certNo" != a && (o.error[a] = null, this.setData(n({}, "passenger.error." + a, null)))
  },
  blurInput: function(e) {
    var t = this,
      a = e.currentTarget.dataset || {},
      i = a.key,
      n = a.certType,
      r = (e.detail.value || "").toUpperCase(),
      o = this.data || {},
      s = o.wkInfo,
      c = o.passenger,
      d = o.source;
    if (this.setData({
        autoFocus: ""
      }), "linkerName" == i && (r = r.replace(/\s+/g, ""), c[i] = r, c._validLinkerName(), s && m.wuKongEvent(s, {
        actionName: "中文名填写",
        actionCode: s.subPageCode + "_5",
        extra: "中文姓名:[" + r + "]"
      }), this.nameErrDialogFixed({
        key: i,
        passenger: c
      })), ["englishXin", "englishMing"].includes(i)) {
      if ("englishXin" == i && (r = r.replace(/\s+/g, ""), c[i] = r, c._validEnglishXin(), s && m.wuKongEvent(s, {
          actionName: "英文姓填写",
          actionCode: s.subPageCode + "_9",
          extra: "英文姓:[" + r + "]"
        })), "englishMing" == i) {
        if ((r = r.trim()) && r.includes(" ")) {
          var l = r.split(" ");
          l.filter((function(e) {
            return "" == e
          })).length && (r = l.filter((function(e) {
            return "" != e
          })).join(" ")), this.data.isEnglishMingModified && r && wx.showToast({
            title: "您的英文名超过1个单词，请确保与证件一致",
            duration: 3e3,
            icon: "none"
          })
        }
        c[i] = r, c._validEnglishMing(), this.setData({
          isEnglishMingModified: !1
        }), s && m.wuKongEvent(s, {
          actionName: "英文名填写",
          actionCode: s.subPageCode + "_10",
          extra: "英文名:[" + r + "]"
        })
      }
      this.setData({
        transferName: !1
      }), this.nameErrDialogFixed({
        key: i,
        passenger: c
      })
    }
    if ("mobile" == i && (r = r.replace(/\s+/g, ""), c[i] = r, "+86" == c.mobileAreaCode && (r = r.substr(0, 11)), c.overSeasMobilephone = r, c._validMobile(), s && c && d && m.wuKongEvent(s, {
        actionName: "手机号填写",
        actionCode: s.subPageCode + "_21",
        extra: "航司:[" + (d.uAirConfig && d.uAirConfig.airCode || "无") + "]^手机号:[" + c.mobileAreaCountry + c.mobileAreaCode + "," + r + "]"
      })), "certNo" == i && n) {
      r = r.replace(/\s+/g, ""), c[i] = r;
      var u = [],
        h = (c || {}).currentListNos;
      h && h.length && h.forEach((function(e) {
        e.certType == n && (e.certNo = r), u.push(e)
      })), c.currentListNos = [].concat(u), c._validListNosCertNoError(n), s && m.wuKongEvent(s, {
        actionName: "证件号填写",
        actionCode: s.subPageCode + "_16",
        extra: "证件号码:[" + r + "]"
      })
    }
    c._validCanSave(), this.setData({
      passenger: c
    });
    var g = setTimeout((function() {
      t.data.focusName == i && (t.setData({
        focusName: "",
        focusCertType: 0
      }), wx.hideKeyboard()), clearTimeout(g)
    }), 30)
  },
  focusFrequent: function(e) {
    var t = (e.detail.value || "").replace(/\s+/g, "");
    this.setData({
      "frequent.no": t
    })
  },
  inputFrequent: function(e) {
    var t = (e.detail.value || "").replace(/\s+/g, "");
    this.setData({
      "frequent.no": t
    })
  },
  blurFrequent: function(e) {
    var t = (e.detail.value || "").replace(/\s+/g, "");
    this.handleFrequentValue(t)
  },
  handleFrequentValue: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
      t = /^[A-Za-z0-9]{8,12}$/,
      a = "";
    t.test(e) ? e = e.length > 8 ? e.substring(0, 4) + " " + e.substring(4, 8) + " " + e.substring(8) : e.substring(0, 4) + " " + e.substring(4, 8) : a = "仅支持8-12位数字或者字母，不支持特殊字符以及空格";
    var i = this.data || {},
      n = i.storageLinkerExtAttr,
      r = i.source,
      o = i.passengerId;
    !a && r && r.airCardConf && "CX" == r.airCardConf.airCode && (n && n.airMember && n.airMember.length ? n.airMember.forEach((function(t) {
      t.airCode == r.airCardConf.airCode && (t.cardNo = e.replace(/\s+/g, ""))
    })) : n = Object.assign({}, {
      linkerId: o,
      airMember: [{
        airCode: r.airCardConf.airCode,
        cardNo: e.replace(/\s+/g, ""),
        opened: !0
      }]
    })), this.setData({
      "frequent.error": a,
      "frequent.no": e,
      storageLinkerExtAttr: n
    })
  },
  clear: function(e) {
    var t = this,
      a = setTimeout((function() {
        var i = e.currentTarget.dataset || {},
          n = i.key,
          r = i.certType,
          o = t.data || {},
          s = o.passenger,
          c = o.transferName;
        if ("certNo" == n) {
          var d = [],
            l = (s || {}).currentListNos;
          r && l && l.length && (l.forEach((function(e) {
            e.certType == r && (e.certNo = "", e.certNoError = null), d.push(e)
          })), s.currentListNos = [].concat(d))
        } else "mobile" == n ? (s.displayMobile = "", s.overSeasMobilephone = "") : s[n] = "", s.error[n] = null;
        s._validCanSave(), ("englishXin" == n || "englishMing" == n) && (c = !1), t.setData({
          passenger: s,
          focusName: "",
          focusCertType: 0,
          transferName: c
        }), clearTimeout(a)
      }), 100)
  },
  bindCertDateChange: function(e) {
    var t = e.detail.value || {},
      i = (e.currentTarget.dataset || {}).type,
      n = this.data || {},
      r = n.passenger,
      o = n.wkInfo,
      s = r.currentListNos;
    if (s && s.length) {
      var c = !0,
        d = !1,
        l = void 0;
      try {
        for (var u, h = s[Symbol.iterator](); !(c = (u = h.next()).done); c = !0) {
          var g = u.value;
          if (g.certType == i) {
            g.certActiveTime = t;
            break
          }
        }
      } catch (e) {
        d = !0, l = e
      } finally {
        try {
          !c && h.return && h.return()
        } finally {
          if (d) throw l
        }
      }
      r.currentListNos = [].concat(a(s)), r._validListNosCertActiveTimeError(i), r._validCanSave(), this.setData({
        passenger: r,
        focusName: ""
      }), o && m.wuKongEvent(o, {
        actionName: "证件有效期选择",
        actionCode: o.subPageCode + "_17",
        extra: "证件号码:[" + t + "]"
      })
    }
  },
  updatePhonetic: function(e) {
    var t = (this.data || {}).passenger;
    Object.assign(t, c({}, e.detail)), e.detail.englishXin && t._validEnglishXin(), e.detail.englishMing && t._validEnglishMing(), t._validCanSave(), this.setData({
      passenger: t,
      transferName: !0
    })
  },
  editSurname: function() {
    this.setData({
      autoFocus: "englishXin"
    })
  },
  initPreOrderBar: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
      t = this.data || {},
      a = t.source,
      i = t.recommendCertType,
      n = t.passenger,
      r = n || {},
      o = r.currentListNos,
      s = !1,
      c = !1;
    if (o && o.length) {
      var d = a && a.landDate || wx.tcDate();
      s = !!o.find((function(e) {
        return e.certNo && e.certActiveTime && wx.tcDate(e.certActiveTime).diff(d, "day") > 0 && e.certType == i
      }))
    }
    var l = !(!(a && a.preOrderInfo && a.preOrderInfo.isPreOrder) || o && o.length && s);
    if (e) {
      var u = wx.tcfw.getStorageSync(b),
        h = [];
      u && u.length && (u.forEach((function(e) {
        e.time && (wx.tcDate().isSame(e.time, "day") && (h.push(e), e.id == n.id && l && (c = !0)))
      })), wx.tcfw.setStorageSync(b, h))
    }
    return n.preOrderSwitcherState = c, this.setData({
      isShowPreOrderBar: l,
      "passenger.preOrderSwitcherState": c
    }), l
  },
  preOrderSwitch: function() {
    var e = this.data || {},
      t = e.wkInfo,
      a = e.passenger;
    a.preOrderSwitcherState = !a.preOrderSwitcherState, this.setData({
      "passenger.preOrderSwitcherState": a.preOrderSwitcherState,
      focusName: ""
    }), wx.hideKeyboard(), t && m.wuKongEvent(t, {
      actionName: "预订单开关",
      actionCode: t.subPageCode + "_13",
      extra: "操作:[" + (a.preOrderSwitcherState ? "打开" : "关闭") + "]"
    })
  },
  showPreOrderSheet: function() {
    var e = (this.data || {}).wkInfo;
    this.setData({
      isShowPreOrderSheet: !0,
      focusName: ""
    }), wx.hideKeyboard(), e && m.wuKongEvent(e, {
      actionName: "打开预订单规则弹窗",
      actionCode: e.subPageCode + "_13",
      extra: ""
    })
  },
  closePreOrderSheet: function() {
    var e = (this.data || {}).wkInfo;
    this.setData({
      isShowPreOrderSheet: !1
    }), e && m.wuKongEvent(e, {
      actionName: "关闭预订单规则弹窗",
      actionCode: e.subPageCode + "_13",
      extra: ""
    })
  },
  toggleNameDesc: function() {
    var e = this.data || {},
      t = e.wkInfo,
      a = e.source;
    t && m.wuKongEvent(t, {
      actionName: "姓名填写规则",
      actionCode: t.subPageCode + "_3",
      extra: "操作:点击查看"
    });
    var i = "https://wx.17u.cn/flightnami/travelTips/passengers";
    a && 0 == a.scope && (i += "?scope=0"), wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(i)
    })
  },
  showCertQueryDesc: function() {
    this.setData({
      isShowCertQueryDesc: !0,
      focusName: ""
    }), wx.hideKeyboard();
    var e = (this.data || {}).wkInfo;
    e && m.wuKongEvent(e, {
      actionName: "证件查询入口曝光",
      actionCode: e.subPageCode + "_30",
      extra: "traceId:[" + e.traceId + "]"
    })
  },
  closeCertQueryDesc: function() {
    this.setData({
      isShowCertQueryDesc: !1
    })
  },
  confirmCertQueryDesc: function() {
    wx.navigateToMiniProgram({
      appId: "wx4743d5c5f530d265",
      success: function(e) {},
      fail: function(e) {
        console.log(e)
      }
    });
    var e = (this.data || {}).wkInfo;
    e && m.wuKongEvent(e, {
      actionName: "证件查询入口点击",
      actionCode: e.subPageCode + "_31",
      extra: "traceId:[" + e.traceId + "]"
    })
  },
  togglePhonetic: function() {
    var e = this.selectComponent("#phonetic");
    e && e.transferPinyin(), this.setData({
      focusName: ""
    })
  },
  bindBirthdayChange: function(e) {
    var t = e.detail.value,
      a = this.data || {},
      i = a.passenger,
      n = a.wkInfo;
    i.birthday = t, i._validBirthday(), i._validCanSave(), this.setData({
      passenger: i,
      focusName: ""
    }), wx.hideKeyboard(), this.updateMobileHolder(), n && m.wuKongEvent(n, {
      actionName: "出生日期填写",
      actionCode: n.subPageCode + "_12",
      extra: "出生日期:[" + t + "]"
    })
  },
  chooseSex: function(e) {
    var t = e.currentTarget.dataset.value,
      a = this.data || {},
      i = a.passenger,
      n = a.wkInfo;
    i.sex = "" + t, i._validSex(), i._validCanSave(), this.setData({
      passenger: i,
      focusName: ""
    }), wx.hideKeyboard(), n && m.wuKongEvent(n, {
      actionName: "性别选择",
      actionCode: n.subPageCode + "_11",
      extra: "性别:[" + (1 == t ? "男" : "女") + "]"
    })
  },
  dialogShow: function(e) {
    var t = this;
    Object.assign(e, {
      complete: function() {
        t.dialogClose()
      }
    }), this.setData({
      dialog: e
    })
  },
  dialogClose: function() {
    this.setData({
      "dialog.show": !1
    })
  },
  dialogCallback: function(e) {
    var t = e.currentTarget.dataset.action,
      a = this.data.dialog;
    switch (t) {
      case "confirm":
        a.confirm && a.confirm();
        break;
      case "cancel":
        a.cancel && a.cancel()
    }
    a.complete && a.complete()
  },
  deleteCert: function(e) {
    var t = this,
      a = e.currentTarget.dataset,
      i = a.type,
      n = a.no,
      r = a.time,
      o = a.name,
      s = (this.data || {}).passenger,
      c = s.currentListNos,
      d = [];
    if (s && c && c.length) {
      var l = function() {
        c.forEach((function(e) {
          e.certType != i && d.push(e)
        })), s.currentListNos = d && d.length && [].concat(d) || c, s._validCanSave(), t.setData({
          passenger: s,
          focusName: ""
        }), wx.hideKeyboard(), t.initPreOrderBar()
      };
      n || r ? wx.showModal({
        title: "确认删除「" + o + "」？",
        content: "",
        confirmText: "确认删除",
        cancelText: "再想想",
        confirmColor: "#06C584",
        cancelColor: "#666",
        success: function(e) {
          e.cancel || e.confirm && l()
        }
      }) : l()
    }
  },
  switchCert: function(e) {
    var t = this,
      a = e.currentTarget.dataset || {},
      i = a.type,
      n = a.no,
      r = a.time,
      o = a.name,
      s = function() {
        t.setData({
          certSwitcher: {
            show: !0,
            type: "switch",
            before: {
              certType: i,
              certNo: n,
              certActiveTime: r,
              certName: o
            }
          },
          focusName: ""
        }), wx.hideKeyboard()
      };
    n || r ? wx.showModal({
      title: "温馨提示",
      content: "切换证件类型原证件信息不会保存，确认切换？",
      confirmText: "确认切换",
      cancelText: "添加证件",
      confirmColor: "#06C584",
      cancelColor: "#666",
      success: function(e) {
        e.cancel ? t.addAnotherCert() : e.confirm && s()
      }
    }) : s()
  },
  addAnotherCert: function() {
    this.setData({
      certSwitcher: {
        show: !0,
        type: "add",
        before: {}
      },
      focusName: ""
    }), wx.hideKeyboard()
  },
  closeCertSwitcher: function() {
    this.setData({
      "certSwitcher.show": !1
    })
  },
  getCheckedCert: function(e) {
    var t = e && e.detail || {},
      a = t.certNo,
      i = t.certActiveTime,
      n = t.certType,
      r = t.certName;
    this.setCurrentCert({
      certNo: a,
      certActiveTime: i,
      certType: n,
      certName: r
    });
    var o = (this.data || {}).wkInfo;
    o && m.wuKongEvent(o, {
      actionName: "证件类型选择",
      actionCode: o.subPageCode + "_15",
      extra: "证件类型:[" + r + "]"
    })
  },
  setCurrentCert: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = this.data || {},
      a = t.passenger,
      i = t.certSwitcher,
      n = a || {},
      r = n.currentListNos,
      o = [];
    if (r && r.length) {
      var s = !1,
        c = !0,
        d = !1,
        l = void 0;
      try {
        for (var u, h = r[Symbol.iterator](); !(c = (u = h.next()).done); c = !0) {
          var g = u.value;
          g.certType == e.certType && (s = !0), "switch" == i.type && i.before && i.before.certType == g.certType ? o.push(e) : o.push(g)
        }
      } catch (e) {
        d = !0, l = e
      } finally {
        try {
          !c && h.return && h.return()
        } finally {
          if (d) throw l
        }
      }
      s || "add" != i.type || o.push(e)
    }
    if (o.length) {
      a.isChineseNameRequired = !1;
      var f = !0,
        p = !1,
        v = void 0;
      try {
        for (var y, C = o[Symbol.iterator](); !(f = (y = C.next()).done); f = !0) {
          var w = y.value;
          if (m.certLinkerNameMap[w.certType]) {
            a.isChineseNameRequired = !0;
            break
          }
        }
      } catch (e) {
        p = !0, v = e
      } finally {
        try {
          !f && C.return && C.return()
        } finally {
          if (p) throw v
        }
      }
    }
    a.currentListNos = [].concat(o), a._validCanSave(), this.setData({
      passenger: a
    }), this.initPreOrderBar()
  },
  bottomButtonDelete: function() {
    var e = this,
      t = this.data || {},
      a = t.wkInfo,
      i = t.source,
      n = t.passenger,
      r = t.memberId,
      o = "确定要删除该乘机人吗？";
    this.dialogShow({
      show: !0,
      title: "温馨提示",
      content: o,
      confirmText: "确定",
      cancelText: "取消",
      iconType: "close",
      confirm: function() {
        e.deletePassenger(), i && n && a && m.wuKongEvent(a, {
          actionName: "弹窗曝光",
          actionCode: a.subPageCode + "_14",
          extra: "起抵三字码:[" + i.departCode + "-" + i.arriveCode + "]^起抵时间:[" + i.flyDate + "-" + i.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + n.id + "]^中文姓名:[" + n.linkerName + "]^英文姓名:[" + n.englishXin + "/" + n.englishMing + "]^性别:[" + n.sex + "]^生日:[" + n.birthday + "]^国籍:[" + n.nationality + "]^证件:[" + JSON.stringify(n.currentListNos) + "]^手机号:[" + n.overSeasMobilephone + "]^弹窗内容:[" + o + "]^操作:[确定]"
        })
      },
      cancel: function() {
        i && n && a && m.wuKongEvent(a, {
          actionName: "弹窗曝光",
          actionCode: a.subPageCode + "_14",
          extra: "起抵三字码:[" + i.departCode + "-" + i.arriveCode + "]^起抵时间:[" + i.flyDate + "-" + i.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + n.id + "]^中文姓名:[" + n.linkerName + "]^英文姓名:[" + n.englishXin + "/" + n.englishMing + "]^性别:[" + n.sex + "]^生日:[" + n.birthday + "]^国籍:[" + n.nationality + "]^证件:[" + JSON.stringify(n.currentListNos) + "]^手机号:[" + n.overSeasMobilephone + "]^弹窗内容:[" + o + "]^操作:[取消]"
        })
      }
    })
  },
  toPassList: function() {
    var e = this.data || {},
      t = e.source,
      a = e.prepage,
      i = e.skyline;
    if ("book2" == a) {
      var n = "/page/iflight/views/passenger/list/index";
      "1" == i && (n = "/page/iflight/bookSkyline/pages/" + (t && 0 == t.scope ? "passInland" : "passenger") + "/list/index"), wx.redirectTo({
        url: n
      })
    } else this.navigateBack()
  },
  deletePassenger: function() {
    var e = this,
      t = this.data || {},
      a = t.passenger,
      i = t.memberId,
      n = t.unionId,
      r = t.wkInfo,
      o = wx.tcUtil.get(C.iflightGlobalData, "new_originalPassengers", []),
      s = function() {
        o && o.length > 1 ? e.toPassList() : e.navigateBack()
      };
    if (a.id && a.id.indexOf("fake_") > -1) return this.updateStorageRemove(), wx.hideLoading(), s(), void(a && r && m.wuKongEvent(r, {
      actionName: "删除乘机人",
      actionCode: r.subPageCode + "_24",
      extra: "会员ID:[" + i + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^假保存:[是]^接口删除成功:[无]"
    }));
    var c = {
      id: a.id,
      memberId: i,
      unionId: n,
      channel: 852
    };
    wx.showLoading({
      title: "删除中...",
      mask: !0
    }), (0, d.request)({
      url: f.deleteContact,
      data: c,
      method: "POST",
      success: function() {
        wx.hideLoading(), e.updateStorageRemove(), s(), a && r && m.wuKongEvent(r, {
          actionName: "删除乘机人",
          actionCode: r.subPageCode + "_24",
          extra: "会员ID:[" + i + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^假保存:[否]^接口删除成功:[是]"
        })
      },
      fail: function() {
        wx.hideLoading(), e.updateStorageRemove(), s(), a && r && m.wuKongEvent(r, {
          actionName: "删除乘机人",
          actionCode: r.subPageCode + "_24",
          extra: "会员ID:[" + i + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^假保存:[否]^接口删除成功:[否]"
        })
      }
    })
  },
  updateStorageRemove: function() {
    var e = (this.data || {}).passenger,
      t = wx.tcUtil.get(C.iflightGlobalData, "new_originalPassengers", []);
    t.length && (t = t.filter((function(t) {
      return e.id != t.id
    })), wx.tcUtil.set(C.iflightGlobalData, "new_originalPassengers", t)), wx.tcUtil.set(C.iflightGlobalData, "new_passengerForm", {
      type: "delete",
      passenger: e
    })
  },
  bottomButtonSure: function() {
    var e = this.data || {},
      t = e.passenger,
      a = e.source,
      i = e.frequent,
      n = e.frequentSwitcherChecked,
      r = e.isShowPreOrderBar;
    if (t) {
      if (!t.canSave) {
        if (!m.isPreOrderState({
            pass: t,
            source: a
          })) {
          if (t._validNation(), this.setData({
              passenger: t
            }), t.error) {
            if (t.error.nation) return;
            if (t._validLinkerName(), this.setData({
                passenger: t
              }), t.error.linkerName) return;
            if (t._validEnglishXin(), this.setData({
                passenger: t
              }), t.error.englishXin) return;
            if (t._validEnglishMing(), this.setData({
                passenger: t
              }), t.error.englishMing) return;
            if (t._validBirthday(), this.setData({
                passenger: t
              }), t.error.birthday) return;
            if (t._validSex(), this.setData({
                passenger: t
              }), t.error.sex) return;
            if (t.preOrderSwitcherState) t._validMobile(), this.setData({
              passenger: t
            });
            else {
              t._initListNosError(), this.setData({
                passenger: t
              });
              var o = wx.tcUtil.get(t, "currentListNos", []),
                s = !1,
                c = !0,
                d = !1,
                l = void 0;
              try {
                for (var u, h = o[Symbol.iterator](); !(c = (u = h.next()).done); c = !0) {
                  var g = u.value;
                  if (g.certNoError || g.certActiveTimeError) {
                    s = !0;
                    break
                  }
                }
              } catch (e) {
                d = !0, l = e
              } finally {
                try {
                  !c && h.return && h.return()
                } finally {
                  if (d) throw l
                }
              }
              if (s) return;
              t._validMobile(), this.setData({
                passenger: t
              })
            }
            if (t.error.mobile) return
          }
          return
        }
        t.error && (t.error.linkerName = null, t.error.englishMing = null, t.error.englishXin = null, this.setData({
          passenger: t
        }))
      }
      this.validePassNameComLength() && this.validChkAbleRulesPrompt() && (!r && n && i.error || this.absolutlySure())
    }
  },
  validePassNameComLength: function() {
    var e = this,
      t = this.data || {},
      a = t.wkInfo,
      i = t.source,
      n = t.passenger,
      r = t.memberId,
      o = function(t) {
        var o = t.key,
          s = t.value,
          c = t.autoFocus,
          d = n._validNameComLengthByKey(o, s);
        return !d || (e.dialogShow({
          show: !0,
          title: "温馨提示",
          content: d,
          confirmText: "去修改",
          cancelText: "确认无误",
          iconType: "close",
          confirm: function() {
            e.setData({
              autoFocus: c
            }), i && n && a && m.wuKongEvent(a, {
              actionName: "弹窗曝光",
              actionCode: a.subPageCode + "_14",
              extra: "起抵三字码:[" + i.departCode + "-" + i.arriveCode + "]^起抵时间:[" + i.flyDate + "-" + i.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + n.id + "]^中文姓名:[" + n.linkerName + "]^英文姓名:[" + n.englishXin + "/" + n.englishMing + "]^性别:[" + n.sex + "]^生日:[" + n.birthday + "]^国籍:[" + n.nationality + "]^证件:[" + JSON.stringify(n.currentListNos) + "]^手机号:[" + n.overSeasMobilephone + "]^弹窗内容:[" + d + "]^操作:[去修改]"
            })
          },
          cancel: function() {
            e.validChkAbleRulesPrompt() && e.absolutlySure(), i && n && a && m.wuKongEvent(a, {
              actionName: "弹窗曝光",
              actionCode: a.subPageCode + "_14",
              extra: "起抵三字码:[" + i.departCode + "-" + i.arriveCode + "]^起抵时间:[" + i.flyDate + "-" + i.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + n.id + "]^中文姓名:[" + n.linkerName + "]^英文姓名:[" + n.englishXin + "/" + n.englishMing + "]^性别:[" + n.sex + "]^生日:[" + n.birthday + "]^国籍:[" + n.nationality + "]^证件:[" + JSON.stringify(n.currentListNos) + "]^手机号:[" + n.overSeasMobilephone + "]^弹窗内容:[" + d + "]^操作:[确认无误]"
            })
          }
        }), !1)
      },
      s = n._getPassengerName(n);
    return !(s.linkerName && !o({
      key: "linkerName",
      value: s.linkerName,
      autoFocus: "linkerName"
    })) && (!(s.englishXin && !o({
      key: "englishXin",
      value: s.englishXin,
      autoFocus: "englishXin"
    })) && (!(s.englishMing && !o({
      key: "englishMing",
      value: s.englishMing,
      autoFocus: "englishMing"
    })) && !(s.englishXin && s.englishMing && !o({
      key: "englishName",
      value: s.englishXin + s.englishMing,
      autoFocus: "englishXin"
    }))))
  },
  validChkAbleRulesPrompt: function() {
    var e = this,
      t = this.data || {},
      a = t.passenger,
      i = t.wkInfo,
      n = t.source,
      r = t.memberId,
      o = a._getPassengerName(a);
    if (o.linkerName) {
      var s = a._validRulesConcretename(o.linkerName, !0);
      if (s) return this.dialogShow({
        show: !0,
        title: "温馨提示",
        content: s,
        confirmText: "去修改",
        cancelText: "确认无误",
        iconType: "close",
        confirm: function() {
          e.setData({
            autoFocus: "linkerName"
          }), n && a && i && m.wuKongEvent(i, {
            actionName: "弹窗曝光",
            actionCode: i.subPageCode + "_14",
            extra: "起抵三字码:[" + n.departCode + "-" + n.arriveCode + "]^起抵时间:[" + n.flyDate + "-" + n.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^性别:[" + a.sex + "]^生日:[" + a.birthday + "]^国籍:[" + a.nationality + "]^证件:[" + JSON.stringify(a.currentListNos) + "]^手机号:[" + a.overSeasMobilephone + "]^弹窗内容:[" + s + "]^操作:[去修改]"
          })
        },
        cancel: function() {
          e.absolutlySure(), n && a && i && m.wuKongEvent(i, {
            actionName: "弹窗曝光",
            actionCode: i.subPageCode + "_14",
            extra: "起抵三字码:[" + n.departCode + "-" + n.arriveCode + "]^起抵时间:[" + n.flyDate + "-" + n.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^性别:[" + a.sex + "]^生日:[" + a.birthday + "]^国籍:[" + a.nationality + "]^证件:[" + JSON.stringify(a.currentListNos) + "]^手机号:[" + a.overSeasMobilephone + "]^弹窗内容:[" + s + "]^操作:[确认无误]"
          })
        }
      }), !1
    }
    return !0
  },
  valideNameMatchPinyin: function() {
    var e = this,
      t = this.data || {},
      a = t.passenger,
      i = t.wkInfo,
      n = t.nameMatchedPinyinArr,
      r = {
        pinyin: a.englishXin + a.englishMing,
        cname: a.linkerName
      };
    if (n && n.length) {
      if (n.find((function(e) {
          return e.pinyin == r.pinyin && e.cname == r.cname
        }))) return void this.validatePassenger();
      n.push(r)
    } else n = JSON.parse(JSON.stringify([r]));
    this.setData({
      nameMatchedPinyinArr: n
    }), (0, d.request)({
      url: p.nameMatchPinyin,
      data: r,
      method: "GET",
      success: function(t) {
        if (t.data && 200 == t.data.code && t.data.data && t.data.data.success) e.validatePassenger();
        else {
          e.dialogShow({
            show: !0,
            title: "温馨提示",
            content: "中文姓名和拼音不匹配，请检查",
            confirmText: "去修改",
            cancelText: "确认无误",
            iconType: "close",
            confirm: function() {
              a && i && m.wuKongEvent(i, {
                actionName: "中英文不一致弹窗",
                actionCode: i.subPageCode + "_8",
                extra: "中文名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^操作:[去修改]"
              })
            },
            cancel: function() {
              var t = setTimeout((function() {
                e.validatePassenger(), clearTimeout(t)
              }), 100);
              a && i && m.wuKongEvent(i, {
                actionName: "中英文不一致弹窗",
                actionCode: i.subPageCode + "_8",
                extra: "中文名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]^操作:[确认无误]"
              })
            }
          })
        }
      }
    })
  },
  validateIdBirthdayAndSex: function() {
    var e = this,
      t = this.data || {},
      i = t.passenger,
      n = t.wkInfo,
      r = t.source,
      o = t.type,
      s = i || {},
      c = s.birthday,
      d = s.sex,
      l = s.currentListNos,
      u = s.listNos,
      h = ["ISUNION", "OJMULTI", "MULTI"].indexOf(r.travelType) > -1,
      g = [].concat(a(h ? l : u)),
      f = !1,
      p = !1,
      v = {
        1: {
          birthday: "",
          sex: ""
        },
        12: {
          birthday: "",
          sex: ""
        },
        17: {
          birthday: "",
          sex: ""
        },
        18: {
          birthday: "",
          sex: ""
        }
      };
    if (g && g.length && g.forEach((function(e) {
        m.certIdType.indexOf(e.certType) > -1 && (f = !0, 1 == e.certType && (p = !0), m.isIDCard(e.certNo) && (v[e.certType].birthday = m.distillBirth(e.certNo) || "", v[e.certType].sex = m.distillSex(e.certNo) || ""))
      })), h) {
      if (f) {
        var y = v[1].birthday && c != v[1].birthday ? "身份证" : v[12].birthday && c != v[12].birthday ? "户口簿" : v[17].birthday && c != v[17].birthday ? "港澳居民居住证" : v[18].birthday && c != v[18].birthday ? "台湾居民居住证" : "";
        if (y) {
          var C = "您的出生日期与" + y + "不一致，请修改信息，以免影响您的出行";
          return this.dialogShow({
            show: !0,
            title: "温馨提示",
            content: C,
            confirmText: "去修改",
            cancelText: "",
            iconType: "close",
            confirm: function() {
              n && m.wuKongEvent(n, {
                actionName: "生日不一致弹窗点击",
                actionCode: n.subPageCode + "_32",
                extra: "提示信息:[" + C + "]^操作:[去修改]"
              })
            },
            cancel: function() {}
          }), !1
        }
        var w = v[1].sex && d !== v[1].sex ? "身份证" : v[12].sex && d !== v[12].sex ? "户口簿" : v[17].sex && d !== v[17].sex ? "港澳居民居住证" : v[18].sex && d !== v[18].sex ? "台湾居民居住证" : "";
        if (w) {
          var N = "您的性别与" + w + "不一致，请修改信息，以免影响您的出行";
          return this.dialogShow({
            show: !0,
            title: "温馨提示",
            content: N,
            confirmText: "去修改",
            cancelText: "",
            iconType: "close",
            confirm: function() {
              n && m.wuKongEvent(n, {
                actionName: "性别不一致弹窗点击",
                actionCode: n.subPageCode + "_22",
                extra: "提示信息:[" + N + "]^操作:[去修改]"
              })
            },
            cancel: function() {}
          }), !1
        }
      }
    } else if ("edit" == o && (i.deleteIdentity = !1, this.setData({
        "passenger.deleteIdentity": !1
      }), p)) {
      if (!i.originalBirthday || c != i.originalBirthday) {
        var b = "您的出生日期与身份证不一致，确定要更新为" + (c = c && wx.tcDate(c).format("YYYY年MM月DD日")) + "并删除历史输入的身份证号吗？";
        return this.dialogShow({
          show: !0,
          title: "温馨提示",
          content: b,
          confirmText: "更新并删除",
          cancelText: "再想想",
          iconType: "close",
          confirm: function() {
            i.deleteIdentity = !0, e.setData({
              isShowConfirm: !0,
              "passenger.deleteIdentity": !0
            }), n && m.wuKongEvent(n, {
              actionName: "删除身份证弹窗点击",
              actionCode: n.subPageCode + "_13",
              extra: "提示信息:[" + b + "]^操作:[更新并删除]"
            })
          },
          cancel: function() {
            n && m.wuKongEvent(n, {
              actionName: "删除身份证弹窗点击",
              actionCode: n.subPageCode + "_13",
              extra: "提示信息:[" + b + "]^操作:[再想想]"
            })
          }
        }), !1
      }
      if (![0, 1, "1", "0"].includes(i.originalSex) || d != i.originalSex) {
        var S = "您的性别与身份证不一致，确定要更新为" + (d = 1 == d ? "男" : "女") + "性并删除历史输入的身份证号吗？";
        return this.dialogShow({
          show: !0,
          title: "温馨提示",
          content: S,
          confirmText: "更新并删除",
          cancelText: "再想想",
          iconType: "close",
          confirm: function() {
            i.deleteIdentity = !0, e.setData({
              isShowConfirm: !0,
              "passenger.deleteIdentity": !0
            }), n && m.wuKongEvent(n, {
              actionName: "删除身份证弹窗点击",
              actionCode: n.subPageCode + "_13",
              extra: "提示信息:[" + S + "]^操作:[更新并删除]"
            })
          },
          cancel: function() {
            n && m.wuKongEvent(n, {
              actionName: "删除身份证弹窗点击",
              actionCode: n.subPageCode + "_13",
              extra: "提示信息:[" + S + "]^操作:[再想想]"
            })
          }
        }), !1
      }
    }
    return !0
  },
  validatePassenger: function() {
    var e = this,
      t = this.data || {},
      a = t.source,
      i = t.passenger,
      n = t.wkInfo,
      r = t.memberId;
    n && m.wuKongEvent(n, {
      actionName: "触发validatePassenger最终校验",
      actionCode: n.subPageCode + "_28",
      extra: JSON.stringify(i)
    });
    var o = "",
      s = this.validateRepeatCert();
    return s && s.repeatCert ? (o = "此" + s.repeatCert.certName + "号码和" + (s.linkerName || s.englishXin + "/" + s.englishMing) + "的" + s.repeatCert.certName + "号码重复，请检查", void this.dialogShow({
      show: !0,
      title: "温馨提示",
      content: o,
      confirmText: "前去查看",
      cancelText: "返回修改",
      iconType: "close",
      confirm: function() {
        e.toPassList(), a && i && n && m.wuKongEvent(n, {
          actionName: "弹窗曝光",
          actionCode: n.subPageCode + "_14",
          extra: "起抵三字码:[" + a.departCode + "-" + a.arriveCode + "]^起抵时间:[" + a.flyDate + "-" + a.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + i.id + "]^中文姓名:[" + i.linkerName + "]^英文姓名:[" + i.englishXin + "/" + i.englishMing + "]^性别:[" + i.sex + "]^生日:[" + i.birthday + "]^国籍:[" + i.nationality + "]^证件:[" + JSON.stringify(i.currentListNos) + "]^手机号:[" + i.overSeasMobilephone + "]^弹窗内容:[" + o + "]^操作:[前去查看]"
        })
      },
      cancel: function() {
        a && i && n && m.wuKongEvent(n, {
          actionName: "弹窗曝光",
          actionCode: n.subPageCode + "_14",
          extra: "起抵三字码:[" + a.departCode + "-" + a.arriveCode + "]^起抵时间:[" + a.flyDate + "-" + a.landDate + "]^会员ID:[" + r + "]^常旅ID:[" + i.id + "]^中文姓名:[" + i.linkerName + "]^英文姓名:[" + i.englishXin + "/" + i.englishMing + "]^性别:[" + i.sex + "]^生日:[" + i.birthday + "]^国籍:[" + i.nationality + "]^证件:[" + JSON.stringify(i.currentListNos) + "]^手机号:[" + i.overSeasMobilephone + "]^弹窗内容:[" + o + "]^操作:[前去查看]"
        })
      }
    })) : void(this.validateIdBirthdayAndSex() && this.setData({
      isShowConfirm: !0
    }))
  },
  validateRepeatCert: function() {
    var e = this.data.passenger || {},
      t = e.currentListNos,
      a = e.id,
      i = wx.tcUtil.get(C.iflightGlobalData, "new_originalPassengers", []);
    if (!(t && t.length && i && i.length)) return null;
    var n = !0,
      r = !1,
      o = void 0;
    try {
      for (var d, l = function() {
          var e = d.value,
            t = !0,
            n = !1,
            r = void 0;
          try {
            for (var o, s = i[Symbol.iterator](); !(t = (o = s.next()).done); t = !0) {
              var l = o.value;
              l.listNos = l.listNos || [];
              var u = e && a != l.id && l.listNos.find((function(t) {
                return t.certType == e.certType && t.certNo && e.certNo && t.certNo == e.certNo
              }));
              if (u) return u.certName || (u.certName = m.CERT_NAME_MAP[u.certType]), {
                v: c({}, l, {
                  repeatCert: u
                })
              }
            }
          } catch (e) {
            n = !0, r = e
          } finally {
            try {
              !t && s.return && s.return()
            } finally {
              if (n) throw r
            }
          }
        }, u = t[Symbol.iterator](); !(n = (d = u.next()).done); n = !0) {
        var h = l();
        if ("object" === (void 0 === h ? "undefined" : s(h))) return h.v
      }
    } catch (e) {
      r = !0, o = e
    } finally {
      try {
        !n && u.return && u.return()
      } finally {
        if (r) throw o
      }
    }
    return null
  },
  absolutlySure: function() {
    var e = this,
      t = this.data || {},
      a = t.memberId,
      i = t.passenger,
      n = t.wkInfo,
      r = t.source,
      o = t.mobileHolder,
      s = t.isShowPreOrderBar;
    if (i.canSave || m.isPreOrderState({
        pass: i,
        source: r
      })) {
      var c = (i || {}).currentListNos,
        d = [],
        l = "中文姓名:[" + i.linkerName + "]^英文姓名:[" + i.englishXin + "/" + i.englishMing + "]";
      if (c && c.length && c.forEach((function(e, t) {
          d.push("证件类型" + (t + 1) + ":[" + e.certName + "]"), d.push("证件号码" + (t + 1) + ":[" + e.certNo + "]"), d.push("证件有效期" + (t + 1) + ":[" + e.certActiveTime + "]")
        })), m.wuKongEvent(n, {
          actionName: "保存乘机人",
          actionCode: n.subPageCode + "_23",
          extra: "会员ID:[" + a + "]^" + l + "^性别:[" + i.sex + "]^生日:[" + i.birthday + "]^国籍:[" + (i.nationality || "无") + "]^" + d.join("^") + "^手机:[" + ("(必填)请输入手机号码" != o ? "选填" : "必填") + "," + i.overSeasMobilephone + "]^假保存:[" + (i.id && i.id.indexOf("fake_") > -1 ? "是" : "否") + "]^无证件:[" + (s ? "是" : "否") + "]"
        }), i.showTransferPinyin && i.linkerName && i.englishMing && i.englishXin) return void this.valideNameMatchPinyin();
      var u = setTimeout((function() {
        e.validatePassenger(), clearTimeout(u)
      }), 100)
    }
  },
  closeConfirm: function() {
    this.setData({
      isShowConfirm: !1
    })
  },
  confirmSave: function() {
    "add" == (this.data || {}).type ? this.addPassenger() : this.modifyPassenger()
  },
  collectParams: function() {
    var e = this.data || {},
      t = e.passenger,
      a = e.memberId,
      i = e.unionId,
      n = e.openId,
      r = e.source,
      o = e.scanInfo,
      s = e.isShowPreOrderBar,
      d = e.frequent,
      l = e.frequentSwitcherChecked,
      u = e.originalFrequentNo,
      h = {
        traceId: r && r.traceId || "",
        memberId: a,
        unionId: i,
        openId: n,
        products: 12,
        platformId: 2,
        channel: 852,
        setPersonal: 0,
        scope: 1
      };
    if (t) {
      Object.assign(h, {
        mobile: t.overSeasMobilephone || "",
        nationality: t.nationality || "",
        nationalCode: t.nationalCode || ""
      });
      var g = t._filterListNos();
      t.deleteIdentity && (g.hideList = g.hideList.filter((function(e) {
        return e && 1 != e.certType
      })));
      var f = [];
      (f = m.isPreOrderState({
        pass: t,
        source: r
      }) ? g.hideList : g.listNos.concat(g.hideList)) && f.length && f.forEach((function(e) {
        e.certActiveTime = e.certActiveTime ? wx.tcDate(e.certActiveTime).format("YYYY-MM-DD") : null
      })), Object.assign(h, c({}, g), {
        listNos: f,
        linkerType: g.age < 2 ? 2 : g.age < 12 ? 1 : 0
      }), delete h.age, delete h.hideList, "edit" == t.type && (h.id = t.id, h.upDel = 1), Object.assign(h, c({}, t._getPassengerName())), h.linkerName ? h.nameRarelyWord = !!t.uncommonTag : h.nameRarelyWord = !1, o && 1 == o.scanType && (o.Folk && (h.nation = o.Folk), o.Address && (h.cardAddress = o.Address))
    }
    return !s && d && r && r.airCardConf && "CX" == r.airCardConf.airCode && (h.linkerExtAttr = {
      airMember: [{
        airCode: r.airCardConf.airCode,
        cardNo: l ? d.no.replace(/\s+/g, "") || "" : u,
        opened: l
      }]
    }), h
  },
  addPassenger: function() {
    var e = this;
    wx.showLoading({
      title: "保存中...",
      mask: !0
    });
    var t = (this.data || {}).passenger,
      a = this.collectParams();
    (0, d.request)({
      url: p.addContact,
      data: a,
      method: "POST",
      success: function(a) {
        wx.hideLoading();
        var i = a && a.data && a.data.data,
          n = i && i.errorCode,
          r = i && i.data;
        return !r && N.indexOf(n) > -1 ? void e.apiRepeatErrorModal() : (e.updateStorage({
          passenger: t,
          type: "add",
          apiPassenger: r
        }), void e.toPassList())
      },
      fail: function() {
        wx.hideLoading(), e.updateStorage({
          passenger: t,
          type: "add"
        }), e.toPassList()
      }
    })
  },
  modifyPassenger: function() {
    var e = this;
    wx.showLoading({
      title: "保存中...",
      mask: !0
    });
    var t = (this.data || {}).passenger;
    if (t.id.indexOf("fake_") > -1) return this.updateStorage({
      passenger: t,
      type: "edit"
    }), wx.hideLoading(), void this.toPassList();
    var a = this.collectParams();
    (0, d.request)({
      url: p.updateContact,
      data: a,
      method: "POST",
      success: function(a) {
        wx.hideLoading();
        var i = a && a.data && a.data.data,
          n = i && i.errorCode,
          r = i && i.data;
        return !r && N.indexOf(n) > -1 ? void e.apiRepeatErrorModal() : (e.updateStorage({
          passenger: t,
          type: "edit",
          apiPassenger: r
        }), void e.toPassList())
      },
      fail: function() {
        wx.hideLoading(), e.updateStorage({
          passenger: t,
          type: "edit"
        }), e.toPassList()
      }
    })
  },
  apiRepeatErrorModal: function() {
    wx.showToast({
      title: "您输入的乘机人信息重复，请检查",
      duration: 2e3,
      icon: "none"
    })
  },
  updateStorage: function(e) {
    var t = e.passenger,
      i = e.type,
      n = void 0 === i ? "add" : i,
      r = e.apiPassenger,
      o = void 0 === r ? null : r,
      s = o;
    o || ((s = t).tags && s.tags.length ? s.nameRarelyWord && s.tags.push(4) : s.tags = s.nameRarelyWord ? [4] : [], s.mobile = s.overSeasMobilephone, s.listNos = s.currentListNos && s.currentListNos.length && [].concat(a(s.currentListNos)) || [], delete s.traceId, delete s.memberId, delete s.unionId, delete s.openId), s.isReliable = 1, s.certIndex = -1, s.isModified = !0, s.setPersonal = t.setPersonal, 1 == s.personal && (s.setPersonal = 1);
    var c = wx.tcUtil.get(C.iflightGlobalData, "new_originalPassengers", []),
      d = this.data || {},
      l = d.storageLinkerExtAttr,
      u = d.source,
      h = d.isShowPreOrderBar,
      g = d.frequent,
      f = d.frequentSwitcherChecked,
      p = d.originalFrequentNo;
    if ("add" === n) {
      o || (s.id = "fake_" + Math.random().toString(36).substr(2)), !h && l && u && u.airCardConf && "CX" == u.airCardConf.airCode && (l.linkerId = s.id, l.airMember && l.airMember.length && l.airMember.forEach((function(e) {
        e.airCode == u.airCardConf.airCode && (e.cardNo = f ? g && g.no.replace(/\s+/g, "") || "" : p, e.opened = f)
      })), s.linkerExtAttr = l);
      var m = !1;
      c && c.length && c.forEach((function(e) {
        e.id == s.id && (Object.assign(e, s), e.linkerName == s.linkerName && (m = !0))
      })), m || c.unshift(s)
    } else "edit" == n && c && c.length && c.forEach((function(e) {
      e.id === s.id && (!h && l && u && u.airCardConf && "CX" == u.airCardConf.airCode && (l.airMember && l.airMember.length && l.airMember.forEach((function(e) {
        e.airCode == u.airCardConf.airCode && (e.cardNo = f ? g && g.no.replace(/\s+/g, "") || "" : p, e.opened = f)
      })), s.linkerExtAttr = l), Object.assign(e, s))
    }));
    wx.tcUtil.set(C.iflightGlobalData, "new_originalPassengers", c), wx.tcUtil.set(C.iflightGlobalData, "new_passengerForm", {
      type: "save",
      passenger: s
    });
    var v = (t || {}).preOrderSwitcherState,
      y = wx.tcfw.getStorageSync(b) || [];
    s.id && (v ? y.push({
      id: s.id,
      time: wx.tcDate().toString()
    }) : y = y.filter((function(e) {
      return e.id != s.id
    })), wx.tcfw.setStorageSync(b, y))
  },
  switchFrequent: function() {
    this.setData({
      frequentSwitcherChecked: !this.data.frequentSwitcherChecked
    })
  },
  showFrequentDesc: function() {
    this.setData({
      isShowFrequentDesc: !0
    })
  },
  closeFrequentDesc: function() {
    this.setData({
      isShowFrequentDesc: !1
    })
  }
});