require("../../../../../../@babel/runtime/helpers/Objectvalues"), require("../../../../../../@babel/runtime/helpers/Objectentries");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../@babel/runtime/helpers/typeof");

function t(e) {
  if (Array.isArray(e)) {
    for (var r = 0, t = Array(e.length); r < e.length; r++) t[r] = e[r];
    return t
  }
  return Array.from(e)
}

function n(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(o, i) {
        try {
          var a = r[o](i),
            u = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.showToast = exports.validateTouristForm = exports.formValToTouristInfo = exports.convertFormToTouristInfo = exports.baseValidateForm = exports.useTouristForm = exports.touristFormType = exports.validateField = void 0;
var o, i = "function" == typeof Symbol && "symbol" == r(Symbol.iterator) ? function(e) {
    return r(e)
  } : function(e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : r(e)
  },
  a = function(e, r) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, r) {
      var t = [],
        n = !0,
        o = !1,
        i = void 0;
      try {
        for (var a, u = e[Symbol.iterator](); !(n = (a = u.next()).done) && (t.push(a.value), !r || t.length !== r); n = !0);
      } catch (e) {
        o = !0, i = e
      } finally {
        try {
          !n && u.return && u.return()
        } finally {
          if (o) throw i
        }
      }
      return t
    }(e, r);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  u = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
    }
    return e
  },
  l = require("./tourist"),
  s = require("../../../../utils/util"),
  c = require("../../../../components/choice/areaCode/store.js"),
  p = require("../../../../components/choice/regions/store.js"),
  f = (wx.tn.regeneratorRuntime, {
    1: "请填写中文姓名",
    2: "请填写姓(拼音)",
    3: "请填写名(拼音)",
    4: "请选择国籍",
    5: "请选择证件类型",
    6: "请填写正确的证件号码",
    7: "请填写正确的手机号",
    8: "姓名除可包含·外，不可包含其他特殊字符",
    9: "名称中不能填写特殊字符"
  }),
  d = exports.validateField = function(e, r, t) {
    var n = (0, s.trimAll)(r + "");
    switch (e) {
      case 1:
        return n && "" !== n ? l.REG_NAME.test(n) ? "" : f[8] : f[1];
      case 2:
      case 3:
        return n && "" !== n ? l.REG_SURNNAME.test(n) ? "" : f[9] : f[e];
      case 4:
        return r ? "" : f[4];
      case 5:
        return void 0 === t ? f[5] : "";
      case 6:
        return n ? (0, l.certificateVerify)(t || 1, n) : f[6];
      case 7:
        return n && l.REG_MOBILE.test(n) ? "" : f[7];
      default:
        return ""
    }
  },
  y = (exports.touristFormType = {
    1: "中文姓名",
    2: "英文姓",
    3: "英文名",
    4: "国籍",
    5: "证件类型",
    6: "证件号",
    7: "手机号"
  }, exports.useTouristForm = function(r) {
    var t = r.policyInfo,
      o = void 0 === t ? {} : t,
      i = r.touristInfo,
      s = void 0 === i ? {} : i,
      f = r.type,
      d = {
        chineseName: "",
        surname: "",
        givenName: "",
        nationalityInfo: null,
        certType: null,
        certNumber: {},
        phoneNumber: null,
        phoneType: 1,
        phoneAreaNo: {
          countryCode: "86",
          nameShort: "中国大陆",
          regex: "^\\d{11}$"
        },
        errorTips: {}
      },
      y = [],
      m = u({}, d),
      h = function() {
        var r = n(e().mark((function r() {
          var t, n, i, u, d, h, v, N, T, g, I;
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (b(), o) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return");
              case 3:
                if (t = o.needEnglishName, n = o.needCountryInfo, i = o.certificateType, u = void 0 === i ? [] : i, d = o.needPhone, h = o.phoneType, m.errorTips = "add" !== f && s && s.errorTips || {}, y.push({
                    type: 1,
                    label: "中文姓名",
                    required: !0,
                    placeholder: "必填，请输入证件上的姓名",
                    valueKey: "chineseName"
                  }), m.chineseName = "add" !== f && s && s.linkerName || "", t && (y.push({
                    type: 2,
                    label: "姓（拼音）",
                    subLabel: "Surname",
                    required: !0,
                    placeholder: '必填，如:"LI"',
                    valueKey: "surname"
                  }, {
                    type: 3,
                    label: "名（拼音）",
                    subLabel: "given Name",
                    required: !0,
                    placeholder: '必填，如:"MINGMING"',
                    valueKey: "givenName"
                  }), Object.assign(m, "add" !== f ? {
                    surname: s && s.englishXin || "",
                    givenName: s && s.englishMing || ""
                  } : {
                    surname: "",
                    givenName: ""
                  })), 1 !== n) {
                  e.next = 17;
                  break
                }
                return y.push({
                  type: 4,
                  label: "国籍",
                  required: !0,
                  valueKey: "nationality"
                }), e.next = 12, p.getList();
              case 12:
                if (e.t0 = e.sent, e.t0) {
                  e.next = 15;
                  break
                }
                e.t0 = [];
              case 15:
                (v = e.t0) && v.length > 0 && ((N = v.find((function(e) {
                  return e.countryList && e.countryList.length > 0 && e.countryList.some((function(e) {
                    return "CN" === e.nationalCode
                  }))
                }))).countryList && N.countryList.length > 0 && (m.nationalityInfo = N.countryList.find((function(e) {
                  return "CN" === e.nationalCode
                })) || null));
              case 17:
                if (u && u.length > 0 && (m.certType = null, T = [], u.forEach((function(e) {
                    if (l.CertificateTypeId605[+e])
                      if (T.push({
                          name: l.CertificateTypeId605[+e].name || "",
                          id: l.CertificateTypeId605[+e].id
                        }), "edit" === f)
                        if (s.listNos && s.listNos.length > 0 && s.listNos.find((function(r) {
                            return r.certType === l.CertificateTypeId605[+e].id
                          }))) {
                          var r = s.listNos.find((function(r) {
                            return r.certType === l.CertificateTypeId605[+e].id
                          }));
                          r && (m.certNumber[l.CertificateTypeId605[+e].id] = r.certNo || ""), s && r && r.certNo && null === m.certType && (m.certType = s.certTypeId || l.CertificateTypeId605[+e].id)
                        } else m.certNumber[l.CertificateTypeId605[+e]] = "";
                    else m.certType = l.CertificateTypeId605[+u[0]].id, m.certNumber = {}
                  })), null === m.certType && (m.certType = l.CertificateTypeId605[+(u[0] || 6050201)].id), y.push({
                    type: 5,
                    label: "证件类型",
                    required: !0,
                    valueKey: "certType",
                    options: T
                  }, {
                    type: 6,
                    label: "证件号码",
                    required: !0,
                    placeholder: "必填，请输入证件号",
                    valueKey: "certNumber"
                  })), !d) {
                  e.next = 32;
                  break
                }
                return y.push({
                  type: 7,
                  label: "手机号码",
                  phoneType: h,
                  required: !0,
                  placeholder: "必填，请输入手机号",
                  valueKey: "phoneNumber"
                }), e.next = 22, c.getList();
              case 22:
                if (e.t1 = e.sent, e.t1) {
                  e.next = 25;
                  break
                }
                e.t1 = [];
              case 25:
                g = e.t1, 3 === h && (g = g.filter((function(e) {
                    return "86" !== e.countryCode
                  }))),
                  function() {
                    var e = "add" === f,
                      r = s && s.areaCode;
                    if (!e && r) {
                      var t = {
                          2: function() {
                            return {
                              showText: "+86 中国大陆",
                              countryCode: "86",
                              nameShort: "中国大陆",
                              regex: "^\\d{11}$"
                            }
                          },
                          3: function() {
                            return "86" === r ? g[0] : g.find((function(e) {
                              return e.countryCode === r
                            }))
                          },
                          default: function() {
                            return g.find((function(e) {
                              return e.countryCode === r
                            }))
                          }
                        },
                        n = void 0 !== h ? h : "default";
                      m.phoneAreaNo = (t[n] || t.default)()
                    } else m.phoneAreaNo = 1 === h || 2 === h ? {
                      showText: "+86 中国大陆",
                      countryCode: "86",
                      nameShort: "中国大陆",
                      regex: "^\\d{11}$"
                    } : g && g[0] || null
                  }(), I = {
                    edit: function(e, r) {
                      var t = [{
                        condition: 2 === e,
                        handler: function() {
                          return +(s.mobile || 0) || null
                        }
                      }, {
                        condition: 1 === e && "86" === r,
                        handler: function() {
                          return +(s.mobile || 0) || null
                        }
                      }, {
                        condition: 1 === e && "86" !== r,
                        handler: function() {
                          if (s.overSeasMobilephone) {
                            var e = s.overSeasMobilephone.split(" ") || [];
                            return +(a(e, 2)[1] || 0)
                          }
                          return null
                        }
                      }, {
                        condition: 3 === e && "86" === r,
                        handler: function() {
                          return null
                        }
                      }, {
                        condition: 3 === e && "86" !== r,
                        handler: function() {
                          if (s.overSeasMobilephone) {
                            var e = s.overSeasMobilephone.split(" ") || [];
                            return +(a(e, 2)[1] || 0)
                          }
                          return null
                        }
                      }].find((function(e) {
                        return e.condition
                      }));
                      return t && t.handler() || null
                    }
                  }, "edit" === f && (m.phoneNumber = I.edit(h || 1, s.areaCode || "86")), m.phoneType = h || 1;
              case 32:
              case "end":
                return e.stop()
            }
          }), r, void 0)
        })));
        return function() {
          return r.apply(this, arguments)
        }
      }(),
      b = function() {
        y.splice(0, y.length), "add" === f && Object.assign(m, d)
      };
    return {
      formConfig: y,
      formVal: m,
      init: h
    }
  }, exports.baseValidateForm = function(e, r) {
    var t = u({}, r.errorTips),
      n = "";
    return e.forEach((function(e) {
      var o = void 0,
        i = "";
      switch (e.type) {
        case 4:
          r.nationalityInfo && (o = r.nationalityInfo.nationality);
          break;
        case 5:
          o = r.certType;
          break;
        case 6:
          r.certType && (o = r.certNumber[r.certType]);
          break;
        case 7:
          o = r[e.valueKey], r.phoneAreaNo && 86 === r.phoneAreaNo.countryCode ? i = d(e.type, o, r.certType || 1) : r.phoneAreaNo && 86 !== r.phoneAreaNo.countryCode && !o && (i = "请输入正确的手机号");
          break;
        default:
          o = r[e.valueKey]
      }
      7 !== e.type && (i = d(e.type, o, r.certType || 1)), t[e.type] = i, i && "" === n && (n = i)
    })), r.errorTips = t, n
  }, 1),
  m = (exports.convertFormToTouristInfo = function(e, r, n) {
    var o = function(e, r) {
      return e === y && r ? {
        id: r.id,
        linkerName: r.linkerName || "",
        englishMing: r.englishMing || "",
        englishXin: r.englishXin || "",
        countryAreaCode: r.countryAreaCode || "",
        areaCode: r.areaCode || "",
        overSeasMobilephone: r.overSeasMobilephone || "",
        nationality: r.nationality || "",
        nationalCode: r.nationalCode || "",
        mobile: r.mobile || "",
        listNos: r.listNos ? [].concat(t(r.listNos)) : []
      } : {
        linkerName: "",
        mobile: "",
        listNos: []
      }
    }(e, n);
    return function(e, r) {
        r.chineseName && (e.linkerName = r.chineseName), r.surname && (e.englishXin = (0, s.trimAll)(r.surname)), r.givenName && (e.englishMing = (0, s.trimAll)(r.givenName))
      }(o, r),
      function(e, r) {
        if (r.phoneNumber) {
          var t = r.phoneAreaNo,
            n = t && t.countryCode || "86",
            o = "86" !== n;
          Object.assign(e, {
            countryAreaCode: n,
            areaCode: n,
            mobile: o ? "" : String(r.phoneNumber),
            overSeasMobilephone: o ? ("+" + n + " " + r.phoneNumber).trim() : ""
          })
        }
      }(o, r),
      function(e, r) {
        r.nationalityInfo && (e.nationality = r.nationalityInfo.nationality || "", e.nationalCode = r.nationalityInfo.nationalCode || "")
      }(o, r),
      function(e, r) {
        Object.entries(r.certNumber).forEach((function(r) {
          var n = a(r, 2),
            o = n[0],
            i = n[1];
          if (o && i) {
            var u = Number(o),
              l = e.listNos && e.listNos.find((function(e) {
                return e.certType === u
              }));
            i = (0, s.trimAll)(i), l ? l.certNo = i : e.listNos = [].concat(t(e.listNos), [{
              certType: u,
              certNo: i
            }])
          }
        }))
      }(o, r), o
  }, exports.formValToTouristInfo = function(e) {
    var r = {};
    if (e.chineseName && (r.linkerName = e.chineseName), e.surname && (r.englishXin = (0, s.trimAll)(e.surname)), e.givenName && (r.englishMing = (0, s.trimAll)(e.givenName)), e.nationalityInfo && (r.nationality = e.nationalityInfo.nationality, r.nationalCode = e.nationalityInfo.nationalCode), e.phoneNumber) {
      var t = e.phoneAreaNo && e.phoneAreaNo.countryCode || "86";
      r.countryAreaCode = t, r.areaCode = t, "86" !== t ? (r.overSeasMobilephone = "+" + t + " " + e.phoneNumber, r.mobile = "") : r.mobile = String(e.phoneNumber)
    }
    return e.certNumber && "object" === i(e.certNumber) && (r.listNos = Object.entries(e.certNumber).filter((function(e) {
      var r = a(e, 2);
      return !!(r[0], r[1])
    })).map((function(e) {
      var r = a(e, 2),
        t = r[0],
        n = r[1];
      return {
        id: "",
        idStr: "",
        linkmanId: "",
        linkmanIdStr: "",
        certType: parseInt(t, 10),
        certNo: n || "",
        certActiveTime: null,
        isDefault: -1,
        certActiveTimeStr: ""
      }
    })), r.formValLoss = !1), r
  });
exports.validateTouristForm = (o = n(e().mark((function r(t) {
  var n, o, i = t.formVal,
    a = t.basicInfo,
    u = t.policyInfo,
    s = t.selectDate,
    c = t.unionId,
    p = t.openId,
    f = t.isTermTicket;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        if ((n = m(i)).formValLoss = !1, !u) {
          e.next = 14;
          break
        }
        return e.next = 5, (0, l.touristItemVerify)({
          policyInfo: u,
          basicInfo: a,
          touristItem: n,
          selectDate: s,
          isCollectAllErrors: !0,
          unionId: c,
          openId: p,
          isTermTicket: f
        });
      case 5:
        if (!((o = e.sent).limitContent && o.errorTips && Object.keys(o.errorTips).length > 0)) {
          e.next = 11;
          break
        }
        return i.errorTips = o.errorTips, e.abrupt("return", {
          hasError: Object.values(o.errorTips)[0],
          touristItem: o,
          formVal: i
        });
      case 11:
        return e.abrupt("return", {
          hasError: "",
          touristItem: n,
          formVal: i
        });
      case 12:
        e.next = 15;
        break;
      case 14:
        return e.abrupt("return", {
          hasError: "",
          touristItem: n,
          formVal: i
        });
      case 15:
      case "end":
        return e.stop()
    }
  }), r, void 0)
}))), function(e) {
  return o.apply(this, arguments)
}), exports.showToast = function(e) {
  var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none",
    t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e3;
  wx.showToast({
    title: e,
    icon: r,
    duration: t
  })
};