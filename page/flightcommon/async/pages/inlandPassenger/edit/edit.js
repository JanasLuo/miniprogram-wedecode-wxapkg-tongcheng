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

function n(e, t, a) {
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
      return function n(i, r) {
        try {
          var o = t[i](r),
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
var r = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  s = t(require("../../../../util/iComponent")),
  c = require("../../../../util/request.js"),
  l = t(require("../scripts/passenger.js")),
  d = t(require("../../../../../../util/regenerator-runtime.js")),
  u = require("../scripts/privacyAuth.js"),
  g = require("../scripts/api.js"),
  h = require("../../../../components/business/script/api.js"),
  m = require("../scripts/utils.js"),
  p = require("../scripts/scanner.js"),
  f = getApp(),
  v = ["20005", "20006", "20010", "20011"];
(0, s.default)({
  properties: {
    source: {
      type: Object,
      value: null
    },
    options: {
      type: Object,
      value: null
    }
  },
  data: {
    wkInfo: {
      projectId: "1",
      projectName: "国内机票",
      rootPageName: "book2",
      rootPageCode: "3",
      subPageCode: "3_111",
      subPageName: "乘机人新增/编辑页",
      traceId: "",
      pageUrl: "",
      actionName: "",
      actionCode: "",
      extra: ""
    },
    needToBeEditedPass: {},
    originalPassengers: [],
    memberId: 0,
    openId: "",
    unionId: "",
    passenger: {
      error: {
        linkerName: null
      }
    },
    transferPySwitch: !1,
    uncommonSwitch: !1,
    birthdayStart: "",
    birthdayEnd: "",
    certActiveTimeStart: "",
    certActiveTimeEnd: "",
    focusName: "",
    autoFocus: "",
    isPassInited: !1,
    isOnlyIdentity: !1,
    showSetSelf: !1,
    isSettedPersonal: !1,
    setSelfQuery: !1,
    sectoken: "",
    authCode: "",
    isRealNameCheckCompleted: !0,
    showConfirm: !1,
    showCertType: !1,
    showNational: !1,
    showNameDesc: !1,
    certSwitcher: {
      show: !1,
      type: "switch",
      before: null
    },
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
    delDialog: {
      show: !1,
      content: ""
    },
    timeStartAnchor: null,
    nameMatchedPinyinArr: [],
    nameDescActiveBar: "CN",
    nameDescTitleList: [{
      id: "CN",
      title: "中文姓名"
    }, {
      id: "EN",
      title: "英文姓名"
    }, {
      id: "PS",
      title: "护照"
    }, {
      id: "HKMO",
      title: "港澳居民来往内地通行证（回乡证）"
    }, {
      id: "TW",
      title: "台湾居民来往大陆通行证（台胞证）"
    }],
    nameDescPassportType: 1,
    flightNodes: [{
      id: "CN",
      title: "中文姓名",
      subTitle: "请输入和登机所持证件一致的中文姓名",
      values: [{
        label: "姓名长度",
        content: "姓+名总长度≤16个中文。 超出时，请联系同程客服（95711）订票。"
      }, {
        label: "特殊符号",
        content: '姓名中含特殊符号"…""·"等，可不用输入。 如:“汉祖然·买买提"可输入为汉祖然买买提。'
      }, {
        label: "生僻字",
        content: "姓名含有生僻字，输入后无法识别时，请以拼音代替，且拼音之后不可再输入汉字。 例如“任㙓军”，直接输入“任kuijun”。"
      }, {
        label: "持护照登机",
        content: "若持护照登机，必须确认护照上有中文姓名。"
      }, {
        label: "港澳台相关",
        content: "中国港澳台的【护照】不支持大陆境内航班。"
      }]
    }, {
      id: "EN",
      title: "英文姓名",
      subTitle: "请输入与登机所持证件一致的英文姓名",
      values: [{
        label: "姓名长度",
        content: "姓名总长度:成人≤34个字母，儿童<23个字母，婴儿≤18个字母。若姓名过长，建议您联系同程客服（95711）订票。"
      }, {
        label: "大小写",
        content: "不区分大小写。"
      }, {
        label: "特殊符号",
        content: "姓（Sumame）中若有空格，不用输入。姓名中含特殊符号时，在名（Given name）中不输入，名（Given name）中用空格代替。例如:“jame.M-C./Black.S-A”，在姓（Surname）处填写“BLACKSA”，在（Given name）处填写“JAME M C”。"
      }, {
        label: "Middlename",
        content: 'Middle name填写在名（Given name）中，且Middle name需要填写在名（Given name）后面，不区分大小写。如“joe jerad/potter”，在姓（Surname）处填写“POTTER"，在名（Given name）处输入“JOEJERAD”。',
        img: "https://file.40017.cn/flightnew/natto/passenger/middle-name.png?v=2"
      }]
    }, {
      id: "PS",
      title: "护照",
      subTitle: "",
      values: [{
        img: "https://file.40017.cn/flightnew/xcx/passenger/new_passport.png",
        img2: "https://file.40017.cn/flightnew/xcx/passenger/old_passport.png"
      }]
    }, {
      id: "HKMO",
      title: "港澳居民来往内地通行证（回乡证）",
      subTitle: "",
      values: [{
        img: "https://file.40017.cn/flightnew/xcx/passenger/hxz.png"
      }]
    }, {
      id: "TW",
      title: "台湾居民来往大陆通行证（台胞证）",
      subTitle: "",
      values: [{
        img: "https://file.40017.cn/flightnew/xcx/passenger/tbz.png"
      }]
    }],
    whichLangChecked: "ch-name",
    certActiveMap: m.certActiveMap,
    scanInfo: null,
    isShowScanSheet: !1,
    isABShowScannerAlbum: 0,
    startUpScanType: 0
  },
  lifetimes: {
    attached: function() {},
    detached: function() {
      var e = this.data || {},
        t = e.wkInfo,
        a = e.source,
        n = e.timeStartAnchor,
        i = 0;
      n && (i = wx.tcDate().diff(n, "seconds")), t && a && m.wuKongEvent(t, {
        actionName: "页面停留时长",
        actionCode: t.subPageCode + "_9",
        extra: "时长(s):[" + i + "]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
      })
    },
    ready: function() {
      this.triggerEvent("loadComplete", {
        message: "编辑组件加载完成"
      })
    }
  },
  pageLifetimes: {
    show: function() {
      var e = this;
      wx.onAppShow && "function" == typeof wx.onAppShow && wx.onAppShow((function(t) {
        e.setData({
          authCode: t && t.referrerInfo && t.referrerInfo.extraData && t.referrerInfo.extraData.auth_code || ""
        })
      }))
    }
  },
  observers: {
    "passenger.error.linkerName": function(e) {
      var t = e && e.text || "";
      if (t) {
        var a = this.data || {},
          n = a.wkInfo,
          i = a.passenger;
        n && i && m.wuKongEvent(n, {
          actionName: "中文姓名错误提示",
          actionCode: n.subPageCode + "_19",
          extra: "中文姓名:[" + i.linkerName + "]^校验提示:[" + t + "]"
        })
      }
    }
  },
  methods: {
    init: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return i(d.default.mark((function a() {
        var n, i, r, o, s, c;
        return d.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return e.initOptions(t), e.initWkInfo(), a.next = 4, e.queryConfiguration();
            case 4:
              return a.next = 6, e.initPassenger();
            case 6:
              return a.next = 8, e.initABTest();
            case 8:
              n = e.data || {}, i = n.wkInfo, r = n.passenger, o = n.type, s = n.startUpScanType, c = n.source, [1, 2].indexOf(+s) > -1 && e.doScanClick(s), e.initNameErrDialogFixed(), e.setData({
                timeStartAnchor: wx.tcDate()
              }), i && r && c && m.wuKongEvent(i, {
                actionName: "页面加载",
                actionCode: i.subPageCode + "_1",
                extra: ("edit" == o ? "编辑" : "新增") + "^慧行空空:[" + (1 == c.project ? "是" : "否") + "]"
              });
            case 13:
            case "end":
              return a.stop()
          }
        }), a, e)
      })))()
    },
    initOptions: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        t = this.data.options || {},
        a = t.passengerId,
        n = void 0 === a ? "" : a,
        i = t.startUpScanType,
        r = t.setPersonal,
        o = t.isOnlyIdentity,
        s = void 0 !== o && o,
        c = n ? "edit" : "add",
        l = e && e.length && e.find((function(e) {
          return e.id == n
        })) || {};
      wx.tcValidate.isempty(l) && (c = "add"), l = this.rebuildNeedToBeEditedPass(l);
      var d = wx.tcUtil.getUser();
      this.setData({
        memberId: d.memberId || 0,
        openId: d.openId || "",
        unionId: d.unionId || "",
        sectoken: f.globalData.TCsectoken || "",
        originalPassengers: e,
        needToBeEditedPass: l,
        type: c,
        isOnlyIdentity: s,
        passengerId: n,
        isSettedPersonal: r,
        birthdayStart: wx.tcDate().subtract(100, "year").format("YYYY-MM-DD"),
        birthdayEnd: wx.tcDate().format("YYYY-MM-DD"),
        certActiveTimeStart: wx.tcDate().add(1, "day").format("YYYY-MM-DD"),
        certActiveTimeEnd: wx.tcDate().add(50, "year").format("YYYY-MM-DD"),
        certActiveTimeDefault: wx.tcDate().add(180, "day").format("YYYY-MM-DD"),
        startUpScanType: i
      })
    },
    initWkInfo: function() {
      var e = this.data || {},
        t = e.source,
        a = e.wkInfo,
        n = e.traceId,
        i = e.type;
      if (t) {
        var r = {
          1: "",
          2: "RT",
          3: "RT",
          4: "",
          5: "",
          6: "",
          7: ""
        };
        Object.assign(a, {
          rootPageName: (r[t.flightType] || "") + "book2",
          rootPageCode: (r[t.flightType] || "") + "3",
          subPageCode: (r[t.flightType] || "") + "3_111",
          traceId: n,
          subPageName: "组件-乘机人" + ("add" == i ? "新增" : "编辑") + "页"
        }), this.setData({
          wkInfo: a
        })
      }
    },
    initABTest: function() {
      var e = this;
      return new Promise((function(t) {
        var a = (e.data || {}).unionId;
        (0, c.request)({
          url: g.abtest,
          data: {
            id: a,
            code: "20260127_imageupload_wx",
            channel: 852
          },
          method: "POST",
          success: function(a) {
            a && a.data && a.data.data && e.setData({
              isABShowScannerAlbum: "A" === a.data.data ? 1 : 0
            }), t()
          },
          fail: function() {
            t()
          }
        })
      }))
    },
    queryConfiguration: function() {
      var e = this;
      return new Promise((function(t) {
        if (!(e.data || {}).source) return t();
        (0, c.request)({
          url: h.passengerSwitchQuery,
          data: {
            key: ["PassengerSetselfSwitch", "passengerUncommonSwitch"]
          },
          timeout: 3e3,
          method: "POST",
          success: function(a) {
            var n = !1,
              i = !1;
            a && a.data && (n = a.data.PassengerSetselfSwitch && a.data.PassengerSetselfSwitch.show, i = a.data.passengerUncommonSwitch && a.data.passengerUncommonSwitch.show), e.setData({
              setSelfQuery: n,
              uncommonSwitch: i
            }), t()
          },
          fail: function() {
            t()
          }
        })
      }))
    },
    scanClick: function() {
      this.doScanClick();
      var e = (this.data || {}).wkInfo;
      e && m.wuKongEvent(e, {
        actionName: "点击扫描证件",
        actionCode: e.subPageCode + "_2",
        extra: "航线类型:[单程]^状态:[点击]^渠道:[乘机人新增页/乘机人编辑页]"
      })
    },
    doScanClick: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
      return i(d.default.mark((function a() {
        var n, i, r, o, s;
        return d.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return n = e.data || {}, i = n.wkInfo, r = n.source, o = n.passenger, s = n.isABShowScannerAlbum, 0 == t && (t = 1, o && o.cert && 2 == o.cert.certType && (t = 2)), a.next = 4, (0, u.showPrivacyAuthorization)(1);
            case 4:
              a.sent && p.show((function(t) {
                if (t) {
                  if (t.openSetting) return wx.navigateBack({
                    delta: 1
                  }), void wx.openSetting();
                  if (e.setData({
                      scanInfo: t,
                      isShowScanSheet: !0
                    }), i && m.wuKongEvent(i, {
                      actionName: "扫描结果确认",
                      actionCode: i.subPageCode + "_27",
                      extra: "状态：曝光"
                    }), 1 == t.scanType) {
                    if (t.CardNo && e.setCurrentCert({
                        certName: "身份证",
                        certNo: t.CardNo.toUpperCase(),
                        certType: 1,
                        certActiveTime: null
                      }), t.Name) {
                      var a = e.data.passenger;
                      a.linkerName = t.Name, a._validLinkerName(), e.nameErrDialogFixed({
                        key: "linkerName",
                        passenger: a
                      }), a._validCanSave(), e.setData({
                        passenger: a
                      })
                    }
                  } else 2 == t.scanType && (e.checkedNation({
                    detail: {
                      name: "中国",
                      code: "CN"
                    }
                  }), t.FirstName && e.blurInput({
                    currentTarget: {
                      dataset: {
                        key: "englishMing",
                        certType: 2
                      }
                    },
                    detail: {
                      value: t.FirstName
                    }
                  }), t.FamilyName && e.blurInput({
                    currentTarget: {
                      dataset: {
                        key: "englishXin",
                        certType: 2
                      }
                    },
                    detail: {
                      value: t.FamilyName
                    }
                  }), t.BirthDate && e.bindBirthdayChange({
                    detail: {
                      value: t.BirthDate
                    }
                  }), [0, 1].includes(t.Sex) && e.chooseSex({
                    currentTarget: {
                      dataset: {
                        value: t.Sex
                      }
                    }
                  }), t.PassportNo && (e.setCurrentCert({
                    certName: "护照",
                    certNo: t.PassportNo.toUpperCase(),
                    certType: 2,
                    certActiveTime: t.ExpiryDate
                  }), o._validCanSave(), e.setData({
                    passenger: o
                  })))
                }
              }), "traceId=" + (r && r.traceId || "") + "&subPageName=" + (i && i.subPageName || "") + "&subPageCode=" + (i && i.subPageCode || "") + "&scanType=" + t + "&isABAlbum=" + s);
            case 6:
            case "end":
              return a.stop()
          }
        }), a, e)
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
        n = e.scanInfo;
      t && a && n && m.wuKongEvent(t, {
        actionName: "重新扫描点击",
        actionCode: t.subPageCode + "_29",
        extra: "traceid:[" + a.traceId + "]^RequestId:[" + n.RequestId + "]^Country:[" + n.Country + "]^Nationality:[" + n.Nationality + "]^Name:[" + n.Name + "]^FamilyName:[" + n.FamilyName + "]^FirstName:[" + n.FirstName + "]^BirthDate:[" + n.BirthDate + "]^Sex:[" + n.Sex + "]^PassportNo:[" + n.PassportNo + "]^ExpiryDate:[" + n.ExpiryDate + "]"
      })
    },
    confirmScanSheet: function() {
      this.closeScanSheet();
      var e = this.data || {},
        t = e.wkInfo,
        a = e.source,
        n = e.scanInfo;
      t && a && n && m.wuKongEvent(t, {
        actionName: "信息确认点击",
        actionCode: t.subPageCode + "_28",
        extra: "traceid:[" + a.traceId + "]^RequestId:[" + n.RequestId + "]^Country:[" + n.Country + "]^Nationality:[" + n.Nationality + "]^Name:[" + n.Name + "]^FamilyName:[" + n.FamilyName + "]^FirstName:[" + n.FirstName + "]^BirthDate:[" + n.BirthDate + "]^Sex:[" + n.Sex + "]^PassportNo:[" + n.PassportNo + "]^ExpiryDate:[" + n.ExpiryDate + "]"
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
        n = e.key,
        i = this.data || {},
        r = i.source,
        o = i.wkInfo,
        s = i.memberId,
        c = a.error[n];
      if (c)
        if (c.fixed) var l = setTimeout((function() {
          c.hide = !0, a.error[n] = c, "linkerName" == n && a._validLinkerName(), "englishXin" == n && a._validEnglishXin(), "englishMing" == n && a._validEnglishMing(), a._validCanSave();
          var e = setTimeout((function() {
            t.setData({
              passenger: a
            }), clearTimeout(e)
          }), 300);
          clearTimeout(l)
        }), 2e3);
        else "linkerName" == n && a.uncommonSwitch && a.uncommonTag && "dialog" === c.type && (this.dialogShow({
          show: !0,
          title: "信息确认",
          content: c.text,
          confirmText: "确定",
          cancelText: "",
          iconType: "close",
          confirm: function() {
            a.linkerName = a.linkerName.replace(/[^\u4e00-\u9fa5].*$/g, ""), setTimeout((function() {
              t.setData({
                autoFocus: n
              })
            }))
          },
          cancel: function() {}
        }), r && a && o && m.wuKongEvent(o, {
          actionName: "弹窗",
          actionCode: o.subPageCode + "_6",
          extra: "状态:[曝光]^弹窗内容:[" + c.text + "]^会员ID:[" + s + "]^常旅ID:[" + a.id + "]^中文姓名:[" + a.linkerName + "]^弹窗按钮:[确定]^操作:[确定]^慧行空空:[" + (1 == r.project ? "是" : "否")
        }))
    },
    initPassenger: function() {
      var e = this,
        t = this.data || {},
        a = t.source,
        n = t.type,
        i = t.uncommonSwitch,
        r = t.wkInfo,
        s = t.needToBeEditedPass,
        c = t.isOnlyIdentity,
        d = o({
          source: a,
          wkInfo: r,
          type: n,
          uncommonSwitch: i,
          uncommonTag: !!(s.tags && s.tags.length && s.tags.indexOf(4) > -1),
          isOnlyIdentity: c
        }, s);
      return new Promise((function(t) {
        var a = new l.default(d) || null;
        e.setData({
          passenger: a,
          isPassInited: !0
        }), e.initSetSelf(), t()
      }))
    },
    rebuildNeedToBeEditedPass: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = this.data || {},
        a = t.source,
        n = a || {},
        i = n.flyDate;
      return e.cert = {}, e.listNos && e.listNos.length && (e.listNos.forEach((function(t) {
        t.certNo = t.certNo && t.certNo.toUpperCase() || "", t.certType = +t.certType, t.certName = m.CERT_NAME_MAP[t.certType] || "", !m.isIDCard(t.certNo) || "身份证" != t.certName && "户口簿" != t.certName || (e.birthday = m.distillBirth(t.certNo) || e.birthday, "0" !== e.sex && "1" !== e.sex && (e.sex = m.distillSex(t.certNo)), "身份证" == t.certName && (e.hasIdCard = !0, e.idCard = t.certNo))
      })), e.cert = e.currentCert && !wx.tcValidate.isempty(e.currentCert) ? e.currentCert : e.listNos[0]), e.age = -1, e.birthday ? (e.linkerType = m.getPassengerType(i, e.birthday, e.linkerType), i && (e.age = wx.tcDate(i).diff(e.birthday, "year"))) : e.linkerType = {
        0: 1,
        1: 2,
        2: 3
      } [e.linkerType] || 1, e.englishXin = e.englishXin && e.englishXin.toUpperCase() || "", e.englishMing = e.englishMing && e.englishMing.toUpperCase() || "", e.personal = !!+e.personal, e
    },
    checkedNation: function(e) {
      var t = this;
      return i(d.default.mark((function a() {
        var n, i, r, o, s, c, l, u, g, h, p, f;
        return d.default.wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              n = e.detail, i = n.name, r = n.code, o = t.data || {}, s = o.passenger, c = o.wkInfo, l = o.source, Object.assign(s, {
                nationalCode: r,
                nationality: i
              }), g = (u = s || {}).englishXin, h = u.englishMing, "CN" != r && (g || h) && (p = {
                TW: "台湾",
                HK: "香港",
                MO: "澳门"
              }, "", f = "TW" == r || "HK" == r || "MO" == r ? "您的国籍为中国" + p[r] + "，请您确保中英文姓名与证件中的姓名一致" : "您的国籍为非中国大陆国籍，请您确保姓（Surname）、名（Given name）与证件中的姓名一致", t.dialogShow({
                show: !0,
                title: "温馨提示",
                content: f,
                confirmText: "知道了",
                cancelText: "",
                iconType: "close",
                confirm: function() {},
                cancel: function() {}
              }), l && c && m.wuKongEvent(c, {
                actionName: "弹窗曝光",
                actionCode: c.subPageCode + "_6",
                extra: "状态:[曝光]^弹窗内容:[" + f + "]^弹窗按钮:[知道了]^操作:[知道了]^慧行空空:[" + (1 == l.project ? "是" : "否") + "]"
              })), s._validNation(), s._validCanSave(), t.setData({
                passenger: s
              });
            case 8:
            case "end":
              return a.stop()
          }
        }), a, t)
      })))()
    },
    chooseNation: function() {
      var e = this.data || {},
        t = e.passenger;
      (e.showNational || !t.cert || 7 != t.cert.certType && 12 != t.cert.certType) && this.setData({
        showNational: !0
      })
    },
    closeNation: function() {
      this.setData({
        showNational: !1
      })
    },
    focusInput: function(e) {
      var t = this,
        a = e.currentTarget.dataset.key,
        n = (e.detail.value || "").replace(/\s+/g, "").toUpperCase(),
        i = (this.data || {}).passenger;
      "englishXin" == a && (i.englishXin = n, this.setData({
        "passenger.englishXin": n
      })), "englishMing" == a && (i.englishMing = n, this.setData({
        "passenger.englishMing": n
      })), "mobile" == a && (i.displayMobile = i.mobile || "", this.setData({
        "passenger.displayMobile": i.mobile || ""
      }));
      var r = setTimeout((function() {
        t.setData({
          focusName: a
        }), clearTimeout(r)
      }), 150)
    },
    inputValue: function(e) {
      var t = e.currentTarget.dataset,
        a = t.key,
        i = (t.certType, (e.detail.value || "").replace(/\s+/g, "").toUpperCase()),
        r = (this.data || {}).passenger;
      if ("linkerName" == a && (r.linkerName = i, this.setData({
          "passenger.linkerName": i
        })), "englishXin" == a && (r.englishXin = i, this.setData({
          "passenger.englishXin": i
        })), "englishMing" == a && (r.englishMing = i, this.setData({
          "passenger.englishMing": i
        })), "certNo" == a && (r.cert.certNo = i, i || (r.cert.certNoError = null), this.setData(n({}, "passenger.cert", r.cert))), "mobile" == a) {
        var o = i && i.substr(0, 11) || "";
        r.displayMobile = o, this.setData({
          "passenger.displayMobile": o
        })
      }
      i || "certNo" != a && (r.error[a] = null, this.setData(n({}, "passenger.error." + a, null)))
    },
    blurInput: function(e) {
      var t = this,
        a = (e.currentTarget.dataset || {}).key,
        i = (e.detail.value || "").replace(/\s+/g, "").toUpperCase(),
        r = this.data || {},
        o = r.passenger,
        s = r.source;
      if (this.setData({
          autoFocus: ""
        }), ["linkerName", "englishXin", "englishMing"].includes(a) && (o[a] = i, "linkerName" == a && o._validLinkerName(), "englishXin" == a && o._validEnglishXin(), "englishMing" == a && o._validEnglishMing(), this.nameErrDialogFixed({
          key: a,
          passenger: o
        })), "mobile" == a && (i = i.substr(0, 11), o.mobile = i, o._validMobile()), "certNo" == a && (o.cert.certNo = i, o._validCertNoError(), s && s.flyDate && o.cert && m.certIdType.includes(o.cert.certType) && o.cert.certNo)) {
        var c, l = m.distillBirth(o.cert.certNo),
          d = m.distillSex(o.cert.certNo);
        this.setData((n(c = {}, "passenger.birthday", l), n(c, "passenger.age", wx.tcDate(s.flyDate).diff(l, "year")), n(c, "passenger.sex", d), c))
      }
      o._validCanSave(), this.setData({
        passenger: o
      });
      var u = setTimeout((function() {
        t.data.focusName == a && t.setData({
          focusName: ""
        }), clearTimeout(u)
      }), 100)
    },
    clear: function(e) {
      var t = this,
        a = setTimeout((function() {
          var n = (e.currentTarget.dataset || {}).key,
            i = (t.data || {}).passenger;
          "certNo" == n ? (i.cert.certNo = "", i.cert.certNoError = null) : ("mobile" == n ? (i.displayMobile = "", i.mobile = "") : i[n] = "", i.error[n] = null), i._validCanSave(), t.setData({
            passenger: i,
            focusName: ""
          }), clearTimeout(a)
        }), 100)
    },
    bindCertDateChange: function(e) {
      var t = e.detail.value || {},
        a = (this.data || {}).passenger;
      a.cert.certActiveTime = t, a._validCertActiveTimeError(), a._validCanSave(), this.setData({
        passenger: a
      })
    },
    toggleNameDesc: function() {
      var e = this.data || {},
        t = e.wkInfo,
        a = e.showNameDesc,
        n = e.passenger,
        i = e.source,
        r = {
          2: "PS",
          5: "HKMO",
          7: "TW"
        },
        o = "CN";
      n && n.cert && n.cert.certType && r[n.cert.certType] && (o = r[n.cert.certType]), this.setData({
        showNameDesc: !a,
        nameDescActiveBar: o
      }), a && t && i && m.wuKongEvent(t, {
        actionName: "点击证件填写说明",
        actionCode: t.subPageCode + "_5",
        extra: "状态:[点击]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
      })
    },
    closeNameDesc: function() {
      this.setData({
        showNameDesc: !1
      })
    },
    switchNameDescPassport: function(e) {
      var t = e.currentTarget.dataset.value;
      this.setData({
        nameDescPassportType: t
      })
    },
    toggleTicketNotes: function() {
      wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/flightnami/childBabyTicketNotice")
      })
    },
    toggleSetPersonal: function() {
      var e = this;
      return i(d.default.mark((function t() {
        var a, n, i, r, o, s, l;
        return d.default.wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (a = e.data || {}, n = a.wkInfo, i = a.passenger, r = a.sectoken, o = a.isRealNameCheckCompleted, s = a.source, o) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              if (l = !i.personal, e.setData({
                  "passenger.personal": l
                }), !l) {
                t.next = 10;
                break
              }
              return e.setData({
                isRealNameCheckCompleted: !1
              }), t.next = 9, new Promise((function(e) {
                (0, c.request)({
                  url: h.checkRealNameInfo,
                  header: {
                    sectoken: r,
                    "content-type": "application/json"
                  },
                  method: "POST",
                  success: function(t) {
                    var a = t.data && t.data.content;
                    a && wx.navigateToMiniProgram({
                      appId: "wx88736d7d39e2eda6",
                      path: "pages/oauth/authindex",
                      extraData: a
                    }), e()
                  },
                  fail: function() {
                    e()
                  }
                })
              }));
            case 9:
              e.setData({
                isRealNameCheckCompleted: !0
              });
            case 10:
              n && s && m.wuKongEvent(n, {
                actionName: "点击设置为本人",
                actionCode: n.subPageCode + "_4",
                extra: "状态:[" + (l ? "设为本人" : "取消设为本人") + "]^慧行空空:[" + (1 == s.project ? "是" : "否") + "]"
              });
            case 11:
            case "end":
              return t.stop()
          }
        }), t, e)
      })))()
    },
    bindBirthdayChange: function(e) {
      var t = e.detail.value,
        a = this.data || {},
        n = a.passenger,
        i = a.wkInfo,
        r = a.source;
      n.birthday = t, n._validBirthday(), n._validCanSave(), this.setData({
        passenger: n
      }), i && r && m.wuKongEvent(i, {
        actionName: "出生日期填写",
        actionCode: i.subPageCode + "_12",
        extra: "出生日期:[" + t + "]^慧行空空:[" + (1 == r.project ? "是" : "否") + "]"
      })
    },
    chooseSex: function(e) {
      var t = e.currentTarget.dataset.value,
        a = this.data || {},
        n = a.passenger,
        i = a.wkInfo,
        r = a.source;
      n.sex = "" + t, n._validSex(), n._validCanSave(), this.setData({
        passenger: n
      }), i && r && m.wuKongEvent(i, {
        actionName: "性别选择",
        actionCode: i.subPageCode + "_11",
        extra: "性别:[" + (1 == t ? "男" : "女") + "]^慧行空空:[" + (1 == r.project ? "是" : "否") + "]"
      })
    },
    changeLanguage: function() {
      this.setData({
        whichLangChecked: "ch-name" == this.data.whichLangChecked ? "en-name" : "ch-name"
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
    switchCert: function(e) {
      var t = this.data || {},
        a = t.passenger;
      if (!t.isOnlyIdentity) {
        var n = a.cert || {},
          i = n.certType,
          r = n.certNo,
          o = n.certActiveTime,
          s = n.certName;
        this.setData({
          certSwitcher: {
            show: !0,
            type: "switch",
            before: {
              certType: i,
              certNo: r,
              certActiveTime: o,
              certName: s
            }
          }
        })
      }
    },
    closeCertSwitcher: function() {
      this.setData({
        "certSwitcher.show": !1
      })
    },
    getCheckedCert: function(e) {
      var t = e && e.detail || {},
        a = t.certNo,
        n = t.certActiveTime,
        i = t.certType,
        r = t.certName;
      this.setCurrentCert({
        certNo: a,
        certActiveTime: n,
        certType: i,
        certName: r
      });
      var o = this.data || {},
        s = o.wkInfo,
        c = o.source;
      s && c && m.wuKongEvent(s, {
        actionName: "证件类型选择",
        actionCode: s.subPageCode + "_15",
        extra: "证件类型:[" + r + "]^慧行空空:[" + (1 == c.project ? "是" : "否") + "]"
      })
    },
    setCurrentCert: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = this.data || {},
        a = t.passenger;
      a.cert = o({}, e), a.nationalCode && a.nationality || (7 == e.certType ? (a.fixedNationalCertType = 7, a.nationalCode = "TW", a.nationality = "中国台湾") : 12 == e.certType && (a.fixedNationalCertType = 12, a.nationalCode = "CN", a.nationality = "中国")), a.fixedNationalCertType && a.fixedNationalCertType != e.certType && (7 == e.certType ? (a.fixedNationalCertType = 7, a.nationalCode = "TW", a.nationality = "中国台湾") : 12 == e.certType ? (a.fixedNationalCertType = 12, a.nationalCode = "CN", a.nationality = "中国") : (a.fixedNationalCertType = 0, a.nationalCode = "", a.nationality = "")), a._relationCertType(), a._validCanSave(), this.setData({
        passenger: a
      }), this.initSetSelf()
    },
    initSetSelf: function() {
      var e = this.data || {},
        t = e.passenger,
        a = e.isSettedPersonal,
        n = e.setSelfQuery,
        i = e.wkInfo,
        r = e.source,
        o = t.cert,
        s = !(!o || 1 != o.certType || a || !n);
      this.setData({
        showSetSelf: s
      }), i && s && r && m.wuKongEvent(i, {
        actionName: "设置为本人入口曝光",
        actionCode: i.subPageCode + "_3",
        extra: "状态:[曝光]^慧行空空:[" + (1 == r.project ? "是" : "否") + "]"
      })
    },
    delDialogConfirm: function() {
      var e = this.data || {},
        t = e.wkInfo,
        a = e.source,
        n = e.delDialog;
      this.deletePassenger(), this.setData({
        "delDialog.show": !1
      }), t && a && m.wuKongEvent(t, {
        actionName: "弹窗",
        actionCode: t.subPageCode + "_6",
        extra: "状态:[点击]^弹窗内容:[" + n.content + "]^弹窗按钮:[暂不/确认删除]^操作:[确认删除]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
      })
    },
    delDialogCancel: function() {
      var e = this.data || {},
        t = e.wkInfo,
        a = e.delDialog,
        n = e.source;
      this.setData({
        "delDialog.show": !1
      }), t && n && m.wuKongEvent(t, {
        actionName: "弹窗",
        actionCode: t.subPageCode + "_6",
        extra: "状态:[点击]^弹窗内容:[" + a.content + "]^弹窗按钮:[暂不]^操作:[暂不]^慧行空空:[" + (1 == n.project ? "是" : "否") + "]"
      })
    },
    bottomButtonDelete: function() {
      var e = this.data || {},
        t = e.passenger,
        a = e.wkInfo,
        n = e.source,
        i = "确定删除 " + (t.linkerName || t.englishXin + " " + t.englishMing) + " 吗？";
      this.setData({
        delDialog: {
          show: !0,
          content: i
        }
      }), a && n && m.wuKongEvent(a, {
        actionName: "弹窗",
        actionCode: a.subPageCode + "_6",
        extra: "状态:[曝光]^弹窗内容:[" + i + "]^弹窗按钮:[暂不/确认删除]^慧行空空:[" + (1 == n.project ? "是" : "否") + "]"
      })
    },
    deletePassenger: function() {
      var e = this,
        t = this.data || {},
        a = t.passenger,
        n = t.memberId,
        i = t.unionId,
        r = t.wkInfo,
        o = t.source;
      if (a.id && a.id.indexOf("fake_") > -1) return this.triggerEvent("delConfirm", {
        id: a.id
      }), wx.hideLoading(), void(a && r && o && m.wuKongEvent(r, {
        actionName: "删除乘机人",
        actionCode: r.subPageCode + "_8",
        extra: "状态:[成功]^中文姓名:[" + a.linkerName + "]^英文姓:[" + a.englishXin + "]^英文名:[" + a.englishMing + "]^证件类型:[" + (a.cert && a.cert.certName) + "]^证件号:[" + (a.cert && a.cert.certNo) + "]^假保存:[是]^慧行空空:[" + (1 == o.project ? "是" : "否") + "]"
      }));
      var s = {
        id: a.id,
        memberId: n,
        unionId: i,
        channel: 852,
        scope: 0
      };
      wx.showLoading({
        title: "删除中...",
        mask: !0
      }), (0, c.request)({
        url: g.deleteContact,
        data: s,
        method: "POST",
        success: function() {
          wx.hideLoading(), e.triggerEvent("delConfirm", {
            id: a.id
          }), a && r && o && m.wuKongEvent(r, {
            actionName: "删除乘机人",
            actionCode: r.subPageCode + "_8",
            extra: "状态:[成功]^中文姓名:[" + a.linkerName + "]^英文姓:[" + a.englishXin + "]^英文名:[" + a.englishMing + "]^证件类型:[" + (a.cert && a.cert.certName) + "]^证件号:[" + (a.cert && a.cert.certNo) + "]^假保存:[否]^慧行空空:[" + (1 == o.project ? "是" : "否") + "]"
          })
        },
        fail: function() {
          wx.hideLoading(), e.triggerEvent("delConfirm", {
            id: a.id
          }), a && r && o && m.wuKongEvent(r, {
            actionName: "删除乘机人",
            actionCode: r.subPageCode + "_8",
            extra: "状态:[失败]^中文姓名:[" + a.linkerName + "]^英文姓:[" + a.englishXin + "]^英文名:[" + a.englishMing + "]^证件类型:[" + (a.cert && a.cert.certName) + "]^证件号:[" + (a.cert && a.cert.certNo) + "]^假保存:[否]^慧行空空:[" + (1 == o.project ? "是" : "否") + "]"
          })
        }
      })
    },
    bottomButtonSure: function() {
      var e = this.data || {},
        t = e.passenger,
        a = e.source,
        n = e.wkInfo;
      if (t && t.canSave) {
        if (t.cert && t.age) {
          var i = "";
          if (t.age >= 2 && 11 === t.cert.certType) return i = "年龄已满2周岁，不允许使用出生证明，建议使用身份证或户口簿", this.dialogShow({
            show: !0,
            title: "温馨提示",
            content: i,
            confirmText: "知道了",
            cancelText: "",
            iconType: "close",
            confirm: function() {
              n && a && m.wuKongEvent(n, {
                actionName: "弹窗",
                actionCode: n.subPageCode + "_6",
                extra: "状态:[点击]^弹窗内容:[" + i + "]^弹窗按钮:[知道了]^操作:[知道了]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
              })
            }
          }), void(n && a && m.wuKongEvent(n, {
            actionName: "弹窗",
            actionCode: n.subPageCode + "_6",
            extra: "状态:[曝光]^弹窗内容:[" + i + "]^弹窗按钮:[知道了]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
          }));
          if (t.age >= 16 && 12 === t.cert.certType) return i = "年龄已满16周岁，不允许使用户口薄，建议使用身份证", this.dialogShow({
            show: !0,
            title: "温馨提示",
            content: i,
            confirmText: "知道了",
            cancelText: "",
            iconType: "close",
            confirm: function() {
              n && a && m.wuKongEvent(n, {
                actionName: "弹窗",
                actionCode: n.subPageCode + "_6",
                extra: "状态:[点击]^弹窗内容:[" + i + "]^弹窗按钮:[知道了]^操作:[知道了]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
              })
            }
          }), void(n && a && m.wuKongEvent(n, {
            actionName: "弹窗",
            actionCode: n.subPageCode + "_6",
            extra: "状态:[曝光]^弹窗内容:[" + i + "]^弹窗按钮:[知道了]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
          }))
        }
        if (a && t && t.nationalCode && ["TW", "HK", "MO"].includes(t.nationalCode) && t.cert && 2 == t.cert.certType) {
          var r = "根据民航局相关规定，中国港澳台同胞预订并乘坐中国境内的航班时，须使用回乡证、入台证。请更换证件，以免影响登机";
          return this.dialogShow({
            show: !0,
            title: "温馨提示",
            content: r,
            confirmText: "知道了",
            cancelText: "",
            iconType: "close",
            confirm: function() {
              n && m.wuKongEvent(n, {
                actionName: "弹窗",
                actionCode: n.subPageCode + "_6",
                extra: "状态:[点击]^弹窗内容:[" + r + "]^弹窗按钮:[知道了]^操作:[知道了]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
              })
            }
          }), void(n && m.wuKongEvent(n, {
            actionName: "弹窗",
            actionCode: n.subPageCode + "_6",
            extra: "状态:[曝光]^弹窗内容:[" + r + "]^弹窗按钮:[知道了]^慧行空空:[" + (1 == a.project ? "是" : "否") + "]"
          }))
        }
        this.validePassNameComLength() && this.validChkAbleRulesPrompt() && this.absolutlySure()
      }
    },
    validePassNameComLength: function() {
      var e = this,
        t = this.data || {},
        a = t.wkInfo,
        n = t.source,
        i = t.passenger,
        r = function(t) {
          var r = t.key,
            o = t.value,
            s = t.autoFocus,
            c = i._validNameComLengthByKey(r, o);
          return !c || (e.dialogShow({
            show: !0,
            title: "温馨提示",
            content: c,
            confirmText: "去修改",
            cancelText: "确认无误",
            iconType: "close",
            confirm: function() {
              var t = "en-name";
              "linkerName" == r && (t = "ch-name"), e.setData({
                autoFocus: s,
                whichLangChecked: t
              }), a && n && m.wuKongEvent(a, {
                actionName: "弹窗",
                actionCode: a.subPageCode + "_6",
                extra: "状态:[点击]^弹窗内容:[" + c + "]^弹窗按钮:[确认无误/去修改]^操作:[去修改]^慧行空空:[" + (1 == n.project ? "是" : "否") + "]"
              })
            },
            cancel: function() {
              e.validChkAbleRulesPrompt() && e.absolutlySure(), a && n && m.wuKongEvent(a, {
                actionName: "弹窗",
                actionCode: a.subPageCode + "_6",
                extra: "状态:[点击]^弹窗内容:[" + c + "]^弹窗按钮:[确认无误/去修改]^操作:[确认无误]^慧行空空:[" + (1 == n.project ? "是" : "否") + "]"
              })
            }
          }), a && n && m.wuKongEvent(a, {
            actionName: "弹窗",
            actionCode: a.subPageCode + "_6",
            extra: "状态:[曝光]^弹窗内容:[" + c + "]^弹窗按钮:[确认无误/去修改]^慧行空空:[" + (1 == n.project ? "是" : "否") + "]"
          }), !1)
        },
        o = i._getPassengerName(i);
      return !(o.linkerName && !r({
        key: "linkerName",
        value: o.linkerName,
        autoFocus: "linkerName"
      })) && (!(o.englishXin && !r({
        key: "englishXin",
        value: o.englishXin,
        autoFocus: "englishXin"
      })) && (!(o.englishMing && !r({
        key: "englishMing",
        value: o.englishMing,
        autoFocus: "englishMing"
      })) && !(o.englishXin && o.englishMing && !r({
        key: "englishName",
        value: o.englishXin + o.englishMing,
        autoFocus: "englishXin"
      }))))
    },
    validChkAbleRulesPrompt: function() {
      var e = this,
        t = this.data || {},
        a = t.passenger,
        n = t.wkInfo,
        i = t.source,
        r = a._getPassengerName(a);
      if (r.linkerName) {
        var o = a._validRulesConcretename(r.linkerName, !0);
        if (o) return this.dialogShow({
          show: !0,
          title: "温馨提示",
          content: o,
          confirmText: "去修改",
          cancelText: "确认无误",
          iconType: "close",
          confirm: function() {
            e.setData({
              autoFocus: "linkerName",
              whichLangChecked: "ch-name"
            }), n && i && m.wuKongEvent(n, {
              actionName: "弹窗",
              actionCode: n.subPageCode + "_6",
              extra: "状态:[点击]^弹窗内容:[" + o + "]^弹窗按钮:[确认无误/去修改]^操作:[去修改]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
            })
          },
          cancel: function() {
            e.absolutlySure(), n && i && m.wuKongEvent(n, {
              actionName: "弹窗",
              actionCode: n.subPageCode + "_6",
              extra: "状态:[点击]^弹窗内容:[" + o + "]^弹窗按钮:[确认无误/去修改]^操作:[确认无误]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
            })
          }
        }), n && i && m.wuKongEvent(n, {
          actionName: "弹窗",
          actionCode: n.subPageCode + "_6",
          extra: "状态:[曝光]^弹窗内容:[" + o + "]^弹窗按钮:[确认无误/去修改]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
        }), !1
      }
      return !0
    },
    validateIdBirthday: function() {
      var e = this,
        t = this.data || {},
        a = t.passenger,
        n = t.wkInfo,
        i = t.source;
      a.deleteIdentity = !1, this.setData({
        "passenger.deleteIdentity": !1
      });
      var r = (a || {}).birthday;
      if (!a.originalBirthday || r != a.originalBirthday) {
        var o = "";
        if (r = r && wx.tcDate(r).format("YYYY年MM月DD日"), a.hasIdCard) return o = "您的出生日期与身份证不一致，确定要更新为" + r + "并删除历史输入的身份证号吗？", this.dialogShow({
          show: !0,
          title: "温馨提示",
          content: o,
          confirmText: "更新并删除",
          cancelText: "再想想",
          iconType: "close",
          confirm: function() {
            a.deleteIdentity = !0, e.setData({
              showConfirm: !0,
              "passenger.deleteIdentity": !0
            }), n && i && m.wuKongEvent(n, {
              actionName: "弹窗",
              actionCode: n.subPageCode + "_6",
              extra: "状态:[点击]^弹窗内容:[" + o + "]^弹窗按钮:[更新并删除/再想想]^操作:[更新并删除]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
            })
          },
          cancel: function() {
            n && i && m.wuKongEvent(n, {
              actionName: "弹窗",
              actionCode: n.subPageCode + "_6",
              extra: "状态:[点击]^弹窗内容:[" + o + "]^弹窗按钮:[更新并删除/再想想]^操作:[再想想]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
            })
          }
        }), n && i && m.wuKongEvent(n, {
          actionName: "弹窗",
          actionCode: n.subPageCode + "_6",
          extra: "状态:[曝光]^弹窗内容:[" + o + "]^弹窗按钮:[更新并删除/再想想]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
        }), !1
      }
      return !0
    },
    validateIdSex: function() {
      var e = this,
        t = this.data || {},
        a = t.passenger,
        n = t.wkInfo,
        i = t.source;
      a.deleteIdentity = !1, this.setData({
        "passenger.deleteIdentity": !1
      });
      var r = (a || {}).sex;
      if (![0, 1, "1", "0"].includes(a.originalSex) || r != a.originalSex) {
        var o = "";
        if (r = 1 == r ? "男" : "女", a.hasIdCard) return o = "您的性别与身份证不一致，确定要更新为" + r + "性并删除历史输入的身份证号吗？", this.dialogShow({
          show: !0,
          title: "温馨提示",
          content: o,
          confirmText: "更新并删除",
          cancelText: "再想想",
          iconType: "close",
          confirm: function() {
            a.deleteIdentity = !0, e.setData({
              showConfirm: !0,
              "passenger.deleteIdentity": !0
            }), n && i && m.wuKongEvent(n, {
              actionName: "弹窗",
              actionCode: n.subPageCode + "_6",
              extra: "状态:[曝光]^弹窗内容:[" + o + "]^弹窗按钮:[更新并删除/再想想]^操作:[更新并删除]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
            })
          },
          cancel: function() {
            n && i && m.wuKongEvent(n, {
              actionName: "弹窗",
              actionCode: n.subPageCode + "_6",
              extra: "状态:[曝光]^弹窗内容:[" + o + "]^弹窗按钮:[更新并删除/再想想]^操作:[再想想]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
            })
          }
        }), n && i && m.wuKongEvent(n, {
          actionName: "弹窗",
          actionCode: n.subPageCode + "_6",
          extra: "状态:[曝光]^弹窗内容:[" + o + "]^弹窗按钮:[更新并删除/再想想]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
        }), !1
      }
      return !0
    },
    validatePassenger: function() {
      var e = this.data || {},
        t = e.source,
        a = e.type,
        n = e.passenger,
        i = e.wkInfo,
        r = "",
        o = this.validateRepeatCert();
      if (o && o.repeatCert) return r = "此" + o.repeatCert.certName + "号码和" + (o.linkerName || o.englishXin + "/" + o.englishMing) + "的" + o.repeatCert.certName + "号码重复，请检查", this.dialogShow({
        show: !0,
        title: "温馨提示",
        content: r,
        confirmText: "返回修改",
        cancelText: "",
        iconType: "close",
        confirm: function() {
          t && n && i && m.wuKongEvent(i, {
            actionName: "弹窗",
            actionCode: i.subPageCode + "_6",
            extra: "状态:[点击]^弹窗内容:[" + r + "]^弹窗按钮:[返回修改]^操作:[前去查看]^慧行空空:[" + (1 == t.project ? "是" : "否") + "]"
          })
        }
      }), void(i && t && m.wuKongEvent(i, {
        actionName: "弹窗",
        actionCode: i.subPageCode + "_6",
        extra: "状态:[曝光]^弹窗内容:[" + r + "]^弹窗按钮:[返回修改]^慧行空空:[" + (1 == t.project ? "是" : "否") + "]"
      }));
      if ("edit" == a) {
        if (!this.validateIdBirthday()) return;
        if (!this.validateIdSex()) return
      }
      this.setData({
        showConfirm: !0
      })
    },
    validateRepeatCert: function() {
      var e = this.data.passenger || {},
        t = e.listNos,
        a = e.id,
        n = this.data.originalPassengers || [];
      if (!(t && t.length && n && n.length)) return null;
      var i = !0,
        s = !1,
        c = void 0;
      try {
        for (var l, d = function() {
            var e = l.value,
              t = !0,
              i = !1,
              r = void 0;
            try {
              for (var s, c = n[Symbol.iterator](); !(t = (s = c.next()).done); t = !0) {
                var d = s.value;
                d.listNos = d.listNos || [];
                var u = e && a != d.id && d.listNos.find((function(t) {
                  return t.certType == e.certType && t.certNo && e.certNo && t.certNo == e.certNo
                }));
                if (u) return u.certName || (u.certName = m.CERT_NAME_MAP[u.certType]), {
                  v: o({}, d, {
                    repeatCert: u
                  })
                }
              }
            } catch (e) {
              i = !0, r = e
            } finally {
              try {
                !t && c.return && c.return()
              } finally {
                if (i) throw r
              }
            }
          }, u = t[Symbol.iterator](); !(i = (l = u.next()).done); i = !0) {
          var g = d();
          if ("object" === (void 0 === g ? "undefined" : r(g))) return g.v
        }
      } catch (e) {
        s = !0, c = e
      } finally {
        try {
          !i && u.return && u.return()
        } finally {
          if (s) throw c
        }
      }
      return null
    },
    absolutlySure: function() {
      (this.data || {}).passenger.canSave && this.validatePassenger()
    },
    closeConfirm: function() {
      this.setData({
        showConfirm: !1
      })
    },
    confirmSave: function() {
      "add" == (this.data || {}).type ? this.addPassenger() : this.modifyPassenger()
    },
    collectParams: function() {
      var e = this.data || {},
        t = e.passenger,
        a = e.memberId,
        n = e.unionId,
        i = e.openId,
        r = e.source,
        s = e.isSettedPersonal,
        c = e.authCode,
        l = e.sectoken,
        d = e.scanInfo,
        u = 0;
      1 != t.personal || s || (u = 1);
      var g = {
        traceId: r && r.traceId || "",
        memberId: a,
        unionId: n,
        openId: i,
        products: 1,
        platformId: 2,
        channel: 852,
        setPersonal: u,
        scope: 0
      };
      if (t) {
        Object.assign(g, {
          mobile: t.mobile || "",
          nationality: t.nationality || "",
          nationalCode: t.nationalCode || ""
        });
        var h = t._filterListNos();
        t.deleteIdentity && (h.hideList = h.hideList.filter((function(e) {
          return e && 1 != e.certType
        })));
        var m = h.listNos.concat(h.hideList) || [];
        m && m.length && m.forEach((function(e) {
          e.certActiveTime = e.certActiveTime ? wx.tcDate(e.certActiveTime).format("YYYY-MM-DD") : null
        })), Object.assign(g, o({}, h), {
          listNos: m,
          linkerType: h.age < 2 ? 2 : h.age < 12 ? 1 : 0
        }), delete g.age, delete g.hideList, "edit" == t.type && (g.id = t.id, g.upDel = 1), Object.assign(g, o({}, t._getPassengerName())), g.linkerName ? g.nameRarelyWord = !!t.uncommonTag : g.nameRarelyWord = !1, u && c && l && (g.wxVerifyAuthDTO = {
          authCode: c,
          sectoken: l
        }), d && 1 == d.scanType && (d.Folk && (g.nation = d.Folk), d.Address && (g.cardAddress = d.Address))
      }
      return g
    },
    addPassenger: function() {
      var e = this;
      wx.showLoading({
        title: "保存中...",
        mask: !0
      });
      var t = this.collectParams();
      (0, c.request)({
        url: h.addContact,
        data: t,
        method: "POST",
        success: function(t) {
          wx.hideLoading();
          var a = t && t.data && t.data.data,
            n = a && a.errorCode,
            i = a && a.data;
          return !i && v.indexOf(n) > -1 ? void e.apiRepeatErrorModal() : void e.updateStorage(i)
        },
        fail: function() {
          wx.hideLoading(), e.updateStorage()
        }
      })
    },
    modifyPassenger: function() {
      var e = this;
      if (wx.showLoading({
          title: "保存中...",
          mask: !0
        }), (this.data || {}).passenger.id.indexOf("fake_") > -1) return this.updateStorage(), void wx.hideLoading();
      var t = this.collectParams();
      (0, c.request)({
        url: h.updateContact,
        data: t,
        method: "POST",
        success: function(t) {
          wx.hideLoading();
          var a = t && t.data && t.data.data,
            n = a && a.errorCode,
            i = a && a.data;
          return !i && v.indexOf(n) > -1 ? void e.apiRepeatErrorModal() : void e.updateStorage(i)
        },
        fail: function() {
          wx.hideLoading(), e.updateStorage()
        }
      })
    },
    apiRepeatErrorModal: function() {
      var e = "您输入的乘机人信息重复，请检查";
      wx.showToast({
        title: e,
        duration: 2e3,
        icon: "none"
      });
      var t = this.data || {},
        a = t.passenger,
        n = t.wkInfo,
        i = t.source,
        r = (a || {}).listNos,
        o = [],
        s = "中文姓名:[" + a.linkerName + "]^英文姓名:[" + a.englishXin + "/" + a.englishMing + "]";
      r && r.length && r.forEach((function(e, t) {
        o.push("证件类型" + (t + 1) + ":[" + e.certName + "]"), o.push("证件号码" + (t + 1) + ":[" + e.certNo + "]")
      })), n && i && m.wuKongEvent(n, {
        actionName: "保存乘机人",
        actionCode: n.subPageCode + "_7",
        extra: "状态:[失败]^" + s + "^" + o.join("^") + "^保存失败提示:[" + e + "]^是否假保存:[否]^慧行空空:[" + (1 == i.project ? "是" : "否") + "]"
      })
    },
    splitID: function(e) {
      var t = "";
      return e && (t = e.substring(0, 6) + " " + e.substring(6, 14) + " " + e.substring(14, 18)), t
    },
    privacyOriented: function(e) {
      var t = "";
      return e && (t = e.substr(0, 2) + "*".repeat(e.length - 4) + e.substr(-2)), t
    },
    updateStorage: function() {
      var e = this,
        t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
        n = this.data || {},
        i = n.isSettedPersonal,
        r = n.passenger,
        o = n.type,
        s = n.needToBeEditedPass,
        c = n.wkInfo,
        l = n.source,
        d = Object.assign({}, t);
      if (t) {
        var u = t || {},
          g = u.englishMing,
          h = u.englishXin,
          p = u.listNos,
          f = u.sex,
          v = u.linkerName;
        if (d.isReliable = 1, d.setPersonal = i, 1 == d.personal && (d.setPersonal = 1), d.sex = +f, d.linkerType = m.getPassengerType((l || {}).flyDate, d.birthday), d.full_english_name = g && h ? h + "/" + g : "", d.name = v || d.full_english_name, d.age = r.age, p && p.length) {
          p.forEach((function(t) {
            t.certNoFormatted = 1 == t.certType ? e.splitID(t.certNo) : t.certNo, t.certNoPrivacy = e.privacyOriented(t.certNo), t.isDefault = 0, t.usable = !0, r.cert && t.certType === r.cert.certType && (t.isDefault = 1), r.listNos && r.listNos.length && r.listNos.forEach((function(e) {
              e.certType == t.certType && (t.identityTags = "add" == o ? [] : e.identityTags, t.usable = "add" == o || e.usable)
            }))
          })), d.listNos = [].concat(a(p));
          var y = s.cashBack,
            N = s.checked,
            C = s.blocked;
          Object.assign(d, {
            cashBack: y,
            checked: N,
            blocked: C
          })
        }
      } else {
        (d = Object.assign({}, r)).fake = !0, "add" == o && (d.id = "fake_" + Math.random().toString(36).substr(2)), d.tags && d.tags.length ? d.nameRarelyWord && d.tags.push(4) : d.tags = d.nameRarelyWord ? [4] : [], delete d.traceId, delete d.memberId, delete d.unionId, delete d.openId;
        var w = d || {},
          b = w.englishMing,
          T = w.englishXin,
          x = w.linkerName,
          S = d.listNos;
        d.full_english_name = b && T ? T + "/" + b : "", d.name = x || d.full_english_name;
        var k = d.cert;
        if (k && (d.cert.certNoFormatted = 1 == k.certType ? this.splitID(k.certNo) : k.certNo, d.cert.certNoPrivacy = this.privacyOriented(k.certNo), d.cert.isDefault = 1), S && S.length) {
          "add" == o && (S = S.filter((function(e) {
            return e.certNo
          }))), S.forEach((function(t) {
            t.certNoFormatted = 1 == t.certType ? e.splitID(t.certNo) : t.certNo, t.certNoPrivacy = e.privacyOriented(t.certNo), t.isDefault = 0, t.usable = !0, d.cert && t.certType === d.cert.certType && (t.isDefault = 1), s.listNos && s.listNos.length && s.listNos.forEach((function(e) {
              e.certType == t.certType && (t.identityTags = "add" == o ? [] : e.identityTags, t.usable = "add" == o || e.usable)
            }))
          })), d.listNos = [].concat(a(S));
          var D = s.cashBack,
            P = s.checked,
            I = s.blocked;
          Object.assign(d, {
            cashBack: D,
            checked: P,
            blocked: I
          })
        }
      }
      if (c && l) {
        var E = d || {},
          _ = E.listNos,
          M = [],
          j = "中文姓名:[" + d.linkerName + "]^英文姓名:[" + d.englishXin + "/" + d.englishMing + "]";
        _ && _.length && _.forEach((function(e, t) {
          M.push("证件类型" + (t + 1) + ":[" + e.certName + "]"), M.push("证件号码" + (t + 1) + ":[" + e.certNo + "]")
        })), m.wuKongEvent(c, {
          actionName: "保存乘机人",
          actionCode: c.subPageCode + "_7",
          extra: "状态:[成功]^" + j + "^" + M.join("^") + "^是否假保存:[" + (d.id && d.id.indexOf("fake_") > -1 ? "是" : "否") + "]^慧行空空:[" + (1 == l.project ? "是" : "否") + "]"
        })
      }
      d = this.flightParamsFilter(d), this.triggerEvent("saveConfirm", {
        passenger: d
      })
    },
    flightParamsFilter: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      return !e || wx.tcValidate.isempty(e) ? {} : (delete e.canSave, delete e.cert, delete e.deleteIdentity, delete e.displayMobile, delete e.error, delete e.hasIdCard, delete e.isChineseNameRequired, delete e.isEnglishNameRequired, delete e.limitRules, delete e.originaIsContainId, delete e.originalBirthday, delete e.originalListNos, delete e.originalSex, delete e.realName, delete e.personal, delete e.showBirthAndSex, delete e.showNameSwitch, delete e.showNation, delete e.source, delete e.type, delete e.uncommonSwitch, delete e.uncommonTag, delete e.wkInfo, delete e._initCount, delete e.memberId, delete e.products, delete e.platformId, delete e.fromChannel, delete e.isRecentPassenger, delete e.recentPassengerName, delete e.overSeasMobilephone, delete e.mobileAreaCountry, delete e.SCFly, delete e.city2, delete e.whitelist, delete e.yinchuan, e)
    }
  }
});