require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function i(n, s) {
        try {
          var o = t[n](s),
            a = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(a) : Promise.resolve(a).then((function(e) {
          i("next", e)
        }), (function(e) {
          i("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getStudentCertificationCheckFn = exports.certificateToPrivacy = exports.touristItemVerify = exports.handleShowCardList = exports.getBirthSex = exports.certificateVerify = exports.CertificateTypeId605 = exports.CertificateTypeId = exports.REG_SURNNAME = exports.REG_NAME = exports.REG_MOBILE = exports.REG_NUM_11 = void 0;
var r, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (e[i] = r[i])
    }
    return e
  },
  n = (r = t(e().mark((function t(r, i, n, s, o, a, u, c, l, p, f, d) {
    var h, m, y, v, g, T, b, k, A, B, M, E, V, R, D, _, O, F, j, G, $, z, q, U, Z, J, X, Y, H, K, Q, W, ee, te;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          if (h = [], m = null, y = !1, !i.hasLimitConditions || !n.length) {
            e.next = 47;
            break
          }
          v = !1, g = [], T = null, b = 0, k = n.length ? n.filter((function(e) {
            return 1 === e.certTypeId
          })) : [], A = k.length ? k[0].certTypeId : 0, B = k.length ? k[0].certNo : "", M = !0, E = !1, V = void 0, e.prev = 14, R = i.groupConfigList[Symbol.iterator]();
        case 16:
          if (M = (D = R.next()).done) {
            e.next = 32;
            break
          }
          if (_ = D.value, O = [], F = null, G = (j = _ || {}).genderConfigList, $ = void 0 === G ? [] : G, z = j.birthdayConfigList, q = void 0 === z ? [] : z, U = j.ageConfigList, Z = void 0 === U ? [] : U, J = j.areaConfigList, X = void 0 === J ? [] : J, Y = j.zodiacAllConfigList, H = void 0 === Y ? [] : Y, K = j.nameConfigList, Q = void 0 === K ? [] : K, W = j.studentValidate, ee = j.studentValidateType, te = void 0 === ee ? 2520223 : ee, 1 === A && (y = I(X, B, O, y), x(Z, B, O, p, i, f, d), w($, B, O), N(q, B, O), L(H, B, O), F = S(Q, r, O, o)), e.t0 = 0 === O.length, !e.t0) {
            e.next = 26;
            break
          }
          return e.next = 26, P(W, r, O, te, c, l);
        case 26:
          0 === O.length && (v = !0), 0 === b && (g = O, T = F), b++;
        case 29:
          M = !0, e.next = 16;
          break;
        case 32:
          e.next = 38;
          break;
        case 34:
          e.prev = 34, e.t1 = e.catch(14), E = !0, V = e.t1;
        case 38:
          e.prev = 38, e.prev = 39, !M && R.return && R.return();
        case 41:
          if (e.prev = 41, !E) {
            e.next = 44;
            break
          }
          throw V;
        case 44:
          return e.finish(41);
        case 45:
          return e.finish(38);
        case 46:
          v || (h = g, m = T);
        case 47:
          return i.showBookInfoArrow = y, s && (h && h.length && r.crowdCheckInfo ? (r.crowdCheckInfo[i.crowdType] = C(h, m, y), o && r.errorTips && !r.errorTips[6] && h[0] && 6 !== h[0].isCheckType && (r.errorTips[6] = h[0].tips || h[0].checkLimitContent)) : a.push(i.crowdType)), 0 === h.length && (u = !0), e.abrupt("return", {
            hasPassAllCrowd: u,
            fitCrowdTypelist: a,
            touristItem: r
          });
        case 51:
        case "end":
          return e.stop()
      }
    }), t, this, [
      [14, 34, 38, 46],
      [39, , 41, 45]
    ])
  }))), function(e, t, i, n, s, o, a, u, c, l, p, f) {
    return r.apply(this, arguments)
  }),
  s = function(e) {
    return e && e.__esModule ? e : {
      default: e
    }
  }(require("../../../../utils/api")),
  o = require("../../../../utils/util"),
  a = require("../../../../utils/dateTime"),
  u = (wx.tn.regeneratorRuntime, exports.REG_NUM_11 = /^1\d{10}$/, exports.REG_MOBILE = /^(\+86|0086)?\s*1[3-9]\d{9}$/),
  c = exports.REG_NAME = /^[A-Za-z\u4E00-\u9FA5·•●]{2,}$/,
  l = exports.REG_SURNNAME = /^[a-zA-Z]+$/,
  p = {
    crowdCheckInfo: {},
    limitSubContent: "",
    limitContent: "",
    needCertificateList: [],
    isCheckType: 0,
    showBookInfoArrow: !1,
    tips: "",
    nameTip: "",
    fitCrowdTypelist: [],
    certNo: "",
    certTypeId: 0,
    isStudentCrowd: !1
  },
  f = exports.CertificateTypeId = {
    1: {
      id: 1,
      name: "身份证",
      typeId: "6050201"
    },
    2: {
      id: 2,
      name: "护照",
      typeId: "6050202"
    },
    5: {
      id: 5,
      name: "回乡证",
      typeId: "6050209"
    },
    6: {
      id: 6,
      name: "港澳通行证",
      typeId: "6050204"
    },
    7: {
      id: 7,
      name: "台胞证",
      typeId: "6050203"
    },
    20: {
      id: 20,
      name: "永居证",
      typeId: "6050210"
    }
  },
  d = exports.CertificateTypeId605 = {
    6050201: {
      id: 1,
      name: "身份证"
    },
    6050202: {
      id: 2,
      name: "护照"
    },
    6050209: {
      id: 5,
      name: "回乡证"
    },
    6050204: {
      id: 6,
      name: "港澳通行证"
    },
    6050203: {
      id: 7,
      name: "台胞证"
    },
    6050210: {
      id: 20,
      name: "永居证"
    }
  },
  h = exports.certificateVerify = function(e, t) {
    var r = "";
    return 1 === e ? wx.tcValidate.isIdCard(t) || (r = "请填写正确的证件号码") : 7 === e ? t && t.length > 0 || (r = "请填写台胞证") : 2 === e ? (!/^(?!^0+$)[a-zA-Z0-9]{3,20}$/.test(t) || t.length >= 17) && (r = "护照不合法") : 5 === e ? t && t.length > 0 || (r = "请填写回乡证") : 20 === e && (/^[a-zA-Z0-9]{15}$|^[a-zA-Z0-9]{18}$/.test(t) || (r = "永居证不合法")), r
  },
  m = exports.getBirthSex = function(e) {
    var t = "",
      r = "",
      i = "",
      n = "",
      s = "";
    return 15 === (e = (0, o.trimAll)(e)).length ? (i = (t = "19" + (t = e.substring(6, 12))).substring(0, 4), n = t.substring(4, 6), s = t.substring(6, 8), t = t.substring(0, 4) + "-" + t.substring(4, 6) + "-" + t.substring(6), r = parseInt(e.substr(14, 1), 10) % 2 ? "M" : "F") : (i = (t = e.substring(6, 14)).substring(0, 4), n = t.substring(4, 6), s = t.substring(6, 8), t = t.substring(0, 4) + "-" + t.substring(4, 6) + "-" + t.substring(6), r = parseInt(e.substr(16, 1), 10) % 2 ? "M" : "F"), {
      birth: t,
      sex: r,
      years: i + "",
      months: Number(n) + "",
      day: Number(s) + ""
    }
  },
  y = exports.handleShowCardList = function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      t = arguments[1],
      r = [];
    return e.certificateType && e.certificateType.length && e.certificateType.forEach((function(e) {
      if (t.listNos.length) {
        var i = d[+e] && d[+e].id,
          n = t.listNos.find((function(e) {
            return e.certType === i
          }));
        n && r.push(n)
      }
    })), r
  },
  v = (exports.touristItemVerify = function() {
    var r = t(e().mark((function t(r) {
      var n, s, o, a, u, c, l, f, d, h, m, C, I, x, w, N, L, S, P, M, E, V, R, D, _, O, F, j, G, $, z, q, U, Z, J, X = r.policyInfo,
        Y = r.basicInfo,
        H = r.touristItem,
        K = r.selectDate,
        Q = r.isCollectAllErrors,
        W = void 0 !== Q && Q,
        ee = r.certObj,
        te = r.unionId,
        re = r.openId,
        ie = r.isTermTicket,
        ne = void 0 !== ie && ie,
        se = r.isFormItem,
        oe = void 0 !== se && se;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (s = (n = H).englishXin, o = n.englishMing, a = n.mobile, u = n.overSeasMobilephone, n.certTypeId, c = X.allCrowdConfigList, l = void 0 === c ? [] : c, f = X.needPhone, d = X.needEnglishName, h = X.phoneType, H = i({}, H, JSON.parse(JSON.stringify(p)), {
                englishName: s ? v(s, o || "") : "",
                errorTips: {}
              }, ee), m = 3 === Y.usePeriodType || ne, !oe) {
              e.next = 26;
              break
            }
            return C = [ee], e.next = 8, k(X, H, W, C, te, re, K, m);
          case 8:
            if (I = e.sent, x = I.fitCrowdTypelist, w = I.isNeedOneCheck, N = I.hasPassAllCrowd, L = I.touristItem, S = b(x, l, H = L, w, N, W), P = S.isPass, M = S.touristItem, P) {
              e.next = 17;
              break
            }
            return e.abrupt("return", M);
          case 17:
            if (!(X.orderLimitInfo && X.orderLimitInfo.travellerLimit && K)) {
              e.next = 23;
              break
            }
            return E = [{
              idCard: ee && ee.certNo || ""
            }], e.next = 21, B(X, E, Y, K, te, re);
          case 21:
            (V = e.sent) && 2 === V.failType && (H.tips = V.checkFailMsg);
          case 23:
            return e.abrupt("return", H);
          case 26:
            if (H.formValLoss = !1, H.showCardList = y(X, H), H.showName = d ? H.englishName : H.linkerName, H.showPhoneNumber = f && (3 !== h && a ? a : u && u.split(" ")[1]) || "", H.showAreaCode = f && (3 !== h && a ? "86" : H.areaCode) || "", (R = g(X, H, W)).isPass) {
              e.next = 34;
              break
            }
            return e.abrupt("return", R.touristItem);
          case 34:
            if ((D = T(X, H, W)).isPass) {
              e.next = 37;
              break
            }
            return e.abrupt("return", D.touristItem);
          case 37:
            return _ = D.needCertificateList || [], e.next = 40, k(X, H, W, _, te, re, K, m);
          case 40:
            if (O = e.sent, F = O.fitCrowdTypelist, j = O.isNeedOneCheck, G = O.hasPassAllCrowd, $ = O.touristItem, (z = b(F, l, H = $, j, G, W)).isPass) {
              e.next = 49;
              break
            }
            return e.abrupt("return", z.touristItem);
          case 49:
            if (!(!f || f && H.mobile)) {
              e.next = 58;
              break
            }
            return q = _.length ? _[0].certNo : "", e.next = 53, A({
              policyInfo: X,
              basicInfo: Y,
              touristItem: H,
              certNo: q,
              isCollectAllErrors: W,
              selectDate: K,
              unionId: te,
              openId: re
            });
          case 53:
            if (U = e.sent, Z = U.isPass, J = U.touristItem, Z) {
              e.next = 58;
              break
            }
            return e.abrupt("return", J);
          case 58:
            return H.fitCrowdTypelist = z.fitCrowdTypelist || F, e.abrupt("return", H);
          case 60:
          case "end":
            return e.stop()
        }
      }), t, void 0)
    })));
    return function(e) {
      return r.apply(this, arguments)
    }
  }(), function(e, t) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "/";
    return [e, t].filter(Boolean).join(r)
  }),
  C = function(e, t, r) {
    var i = {
      limitSubContent: e[0].checkLimitContent,
      isCheckType: e[0].isCheckType,
      tips: e[0].tips,
      nameTip: "",
      showBookInfoArrow: !1,
      studentValidateType: e[0].studentValidateType
    };
    if (e && e.length > 1)
      if (t) {
        var n = e.filter((function(e) {
          return 6 !== e.isCheckType
        }));
        n.length && (i.limitSubContent = n[0].checkLimitContent, i.isCheckType = n[0].isCheckType, i.tips = n.length > 1 ? n[0].typeName + "等不符，具体查看购买须知" : n[0].tips, r = n.length > 1), i.nameTip = t.tips
      } else r = !0, i.tips = e[0].typeName + "等不符，具体查看购买须知";
    return i.showBookInfoArrow = r, i
  },
  g = function(e, t, r) {
    var i = t.linkerName,
      n = t.mobile,
      s = t.overSeasMobilephone,
      a = t.nationalCode,
      p = t.areaCode,
      f = t.englishXin,
      d = t.englishMing,
      h = e.needName,
      m = e.needEnglishName,
      y = e.needPhone,
      v = e.phoneType;
    if (t.errorTips || (t.errorTips = {}), h) {
      var C = !1,
        g = null;
      if (i ? c.test((0, o.trimAll)(i)) || (g = "invalid", C = !0) : (g = "missing", C = !0), C) {
        if (t.limitSubContent = "missing" === g ? "信息缺失" : "信息不符", t.limitContent = "missing" === g ? "请填写出游人姓名" : "姓名除可包含·外，不可包含其他特殊字符", !r) return {
          isPass: !1,
          touristItem: t
        };
        t.errorTips[1] || (t.errorTips[1] = "missing" === g ? "请填写中文姓名" : "姓名除可包含·外，不可包含其他特殊字符", t.formValLoss = !0)
      }
    }
    if (m && !t.englishName) {
      if (t.limitSubContent = "信息缺失", t.limitContent = "请填写出游人英文姓名", !r) return {
        isPass: !1,
        touristItem: t
      };
      t.errorTips[2] || (t.errorTips[2] = "请填写英文姓", t.errorTips[3] = "请填写英文名", t.formValLoss = !0)
    }
    if (m) {
      var T = !1,
        b = null;
      if (f ? l.test(f) || (b = "invalid", T = !0) : (b = "missing", T = !0), T) {
        if (t.limitSubContent = "missing" === b ? "信息缺失" : "信息不符", t.limitContent = "missing" === b ? "请填写姓(拼音)" : "名称中不能填写特殊字符", !r) return {
          isPass: !1,
          touristItem: t
        };
        t.errorTips[2] || (t.errorTips[2] = "missing" === b ? "请填写姓(拼音)" : "名称中不能填写特殊字符", t.formValLoss = !0)
      }
    }
    if (m) {
      var k = !1,
        I = null;
      if (d ? l.test(d) || (I = "invalid", k = !0) : (I = "missing", k = !0), k) {
        if (t.limitSubContent = "missing" === I ? "信息缺失" : "信息不符", t.limitContent = "missing" === I ? "请填写名(拼音)" : "名称中不能填写特殊字符", !r) return {
          isPass: !1,
          touristItem: t
        };
        t.errorTips[3] || (t.errorTips[3] = "missing" === I ? "请填写名(拼音)" : "名称中不能填写特殊字符", t.formValLoss = !0)
      }
    }
    if (1 === e.needCountryInfo && !a) {
      if (t.limitSubContent = "信息缺失", t.limitContent = "请选择出游人国籍信息", !r) return {
        isPass: !1,
        touristItem: t
      };
      t.errorTips[4] || (t.errorTips[4] = "请选择国籍", t.formValLoss = !0)
    }
    if (y) {
      var x = "请填写正确的出游人手机号";
      if (1 === v && !n && !s || 2 === v && !n || 3 === v && !s) {
        if (t.limitSubContent = "信息缺失", t.limitContent = "请填写出游人手机号", t.formValLoss = !0, !r) return {
          isPass: !1,
          touristItem: t
        };
        t.errorTips[7] || (t.errorTips[7] = "请填写正确的手机号")
      } else {
        if ((1 === v && "86" === p || 2 === v) && n)
          if (!u.test(n)) {
            if (t.limitSubContent = "信息不符", t.limitContent = x, t.formValLoss = !0, !r) return {
              isPass: !1,
              touristItem: t
            };
            t.errorTips[7] || (t.errorTips[7] = x)
          }
      }
    }
    return {
      isPass: !0,
      touristItem: t
    }
  },
  T = function(e, t, r) {
    var i = t.listNos,
      n = void 0 === i ? [] : i,
      s = e.needIdentification,
      o = e.certificateType,
      a = [];
    if (t.errorTips || (t.errorTips = {}), s && o && o.length)
      if (n && 0 !== n.length) {
        var u = 0,
          c = !0,
          l = !1,
          p = void 0;
        try {
          for (var d, m = n[Symbol.iterator](); !(c = (d = m.next()).done); c = !0) {
            var y = d.value,
              v = f[y.certType] && f[y.certType].typeId;
            if (v && o.includes(v)) {
              var C = h(y.certType, y.certNo),
                g = {
                  certNo: y.certNo,
                  certTypeId: y.certType,
                  certNolimit: C
                };
              C ? a.push(g) : y.certType === t.certTypeId ? (a.unshift(g), u++) : (a.splice(u, 0, g), u++)
            }
          }
        } catch (e) {
          l = !0, p = e
        } finally {
          try {
            !c && m.return && m.return()
          } finally {
            if (l) throw p
          }
        }
        var T = a[0];
        if (0 === a.length) {
          if (t.limitContent = "请填写出游人相关证件", t.limitSubContent = "信息缺失", !r) return {
            isPass: !1,
            touristItem: t
          };
          t.errorTips[6] || (t.errorTips[6] = "请填写证件号码", t.formValLoss = !0)
        } else if (T.certNolimit) {
          if (t.limitContent = T.certNolimit, t.limitSubContent = "证件不符", !r) return {
            isPass: !1,
            touristItem: t
          };
          t.errorTips[6] || 6 !== t.isCheckType && (t.errorTips[6] = t.tips || t.limitContent)
        }
        t.needCertificateList = a, t.certNo = a.length ? T.certNo : "", t.certTypeId = a.length ? T.certTypeId : 0, t.certTypeName = f[t.certTypeId] && f[t.certTypeId].name
      } else {
        if (t.limitSubContent = "信息缺失", t.limitContent = "请填写出游人相关证件", !r) return {
          isPass: !1,
          touristItem: t
        };
        t.errorTips[6] || (t.errorTips[6] = "请填写证件号码", t.formValLoss = !0)
      } return {
      isPass: !0,
      needCertificateList: a,
      touristItem: t
    }
  },
  b = function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
      r = arguments[2],
      i = arguments[3],
      n = arguments[4],
      s = arguments[5];
    if (r.errorTips || (r.errorTips = {}), !i)
      if (n) e = t.map((function(e) {
        return e.crowdType
      }));
      else if (r.crowdCheckInfo) {
      var o = !0,
        a = !1,
        u = void 0;
      try {
        for (var c, l = t[Symbol.iterator](); !(o = (c = l.next()).done); o = !0) {
          var p = c.value;
          p.groupTipList && p.groupTipList.length && (r.crowdCheckInfo[p.crowdType] = C(p.groupTipList, p.groupNameTip || null, p.showBookInfoArrow || !1))
        }
      } catch (e) {
        a = !0, u = e
      } finally {
        try {
          !o && l.return && l.return()
        } finally {
          if (a) throw u
        }
      }
    }
    if (0 === e.length && t.length > 0) {
      r.limitContent = "不符合购票要求", r.limitSubContent = "信息不符";
      var f = t.length ? t[0].crowdType : "",
        d = r.crowdCheckInfo && r.crowdCheckInfo[f];
      if (d && (1 === t.length && (r.limitSubContent = d.limitSubContent), r.isCheckType = d.isCheckType, r.showBookInfoArrow = d.showBookInfoArrow, r.tips = d.tips, r.nameTip = d.nameTip, i && (r.limitContent = d.limitSubContent), r.studentValidateType = d.studentValidateType), !s) return {
        isPass: !1,
        touristItem: r
      };
      r.errorTips[6] || 6 === r.isCheckType || (r.errorTips[6] = r.tips || r.limitContent)
    }
    return {
      isPass: !0,
      touristItem: r,
      fitCrowdTypelist: e
    }
  },
  k = function() {
    var r = t(e().mark((function t(r, i, s, o, a, u, c, l) {
      var p, f, d, h, m, y, v, C, g, T, b, k, I;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            p = !0, f = r.allCrowdConfigList, d = void 0 === f ? [] : f, h = r.needAllCrowd, d.length > 1 && 1 === h && (p = !1), m = [], y = !1, v = !0, C = !1, g = void 0, e.prev = 8, T = d[Symbol.iterator]();
          case 10:
            if (v = (b = T.next()).done) {
              e.next = 21;
              break
            }
            return k = b.value, e.next = 14, n(i, k, o, p, s, m, y, a, u, r, c, l);
          case 14:
            I = e.sent, y = I.hasPassAllCrowd, m = I.fitCrowdTypelist, i = I.touristItem;
          case 18:
            v = !0, e.next = 10;
            break;
          case 21:
            e.next = 27;
            break;
          case 23:
            e.prev = 23, e.t0 = e.catch(8), C = !0, g = e.t0;
          case 27:
            e.prev = 27, e.prev = 28, !v && T.return && T.return();
          case 30:
            if (e.prev = 30, !C) {
              e.next = 33;
              break
            }
            throw g;
          case 33:
            return e.finish(30);
          case 34:
            return e.finish(27);
          case 35:
            return e.abrupt("return", {
              fitCrowdTypelist: m,
              isNeedOneCheck: p,
              hasPassAllCrowd: y,
              touristItem: i
            });
          case 36:
          case "end":
            return e.stop()
        }
      }), t, void 0, [
        [8, 23, 27, 35],
        [28, , 30, 34]
      ])
    })));
    return function(e, t, i, n, s, o, a, u) {
      return r.apply(this, arguments)
    }
  }(),
  I = function(e, t, r, i) {
    if (e.length > 0 && t) {
      var n = !0,
        s = !0,
        o = !1,
        a = void 0;
      try {
        for (var u, c = e[Symbol.iterator](); !(s = (u = c.next()).done); s = !0) {
          var l = u.value,
            p = l.canBook,
            f = l.idCardPrefixList,
            d = void 0 === f ? [] : f,
            h = !1,
            m = !0,
            y = !1,
            v = void 0;
          try {
            for (var C, g = d[Symbol.iterator](); !(m = (C = g.next()).done); m = !0) {
              var T = C.value;
              if (0 === t.indexOf(T.idPrefix)) {
                h = !0;
                break
              }
            }
          } catch (e) {
            y = !0, v = e
          } finally {
            try {
              !m && g.return && g.return()
            } finally {
              if (y) throw v
            }
          }
          if (!(n = 1 === p ? h : !h)) break
        }
      } catch (e) {
        o = !0, a = e
      } finally {
        try {
          !s && c.return && c.return()
        } finally {
          if (o) throw a
        }
      }
      n || (r.push({
        checkLimitContent: "地区不符",
        typeName: "地区",
        isCheckType: 4,
        tips: "地区不符，具体查看购买须知"
      }), i = !0)
    }
    return i
  },
  x = function(e, t, r, i, n, s, o) {
    var a = o && i.endDate ? i.endDate : s,
      u = 1 === n.dateType ? "" : a,
      c = u ? new Date(u.replace(/-/g, "/")) : new Date,
      l = "";
    if (e.length > 0 && t) {
      var p = m(t),
        f = p.years,
        d = p.months,
        h = p.day,
        y = !0;
      l = "基于身份证校验，年龄在", e.length && e.some((function(e) {
        var t = e.canBook,
          r = e.ageType,
          i = e.ageRangeList,
          n = c.getFullYear() - Number(f);
        102 === r ? Number(d) > c.getMonth() + 1 && n-- : 103 === r && (Number(d) > c.getMonth() + 1 && n--, Number(d) === c.getMonth() + 1 && Number(h) > c.getDate() && n--);
        var s = !1;
        return i.length && i.some((function(e, i) {
          var o = e.beginAge,
            a = e.beginInclude,
            u = e.endAge,
            c = e.endInclude;
          return s = 1 === a ? n >= o : n > o, l += o + "岁(" + (1 === a ? "包含" : "不包含") + ")-" + u + "岁(" + (1 === c ? "包含" : "不包含") + ")(精确到" + (101 === r ? "年" : 102 === r ? "月" : "日") + ")" + (1 === t ? "可购票" : "不可购票") + (0 === i ? "" : "且"), !(s = 1 === c ? s && u >= n : s && u > n)
        })), !(y = 1 === t ? s : !s)
      })), y || r.push({
        checkLimitContent: "年龄不符",
        typeName: "年龄",
        isCheckType: 3,
        tips: l
      })
    }
  },
  w = function(e, t, r) {
    if (e && e.length > 0 && t) {
      var i = e[0],
        n = i.canBook,
        s = i.gender,
        o = 1 === n ? s : 101 === s ? 102 : 101,
        a = m(t).sex,
        u = "基于身份证校验，" + (101 === s ? "男性" : "女性") + (1 === n ? "可购票" : "不可购票");
      (101 === o ? "M" === a : "F" === a) || r.push({
        checkLimitContent: "性别不符",
        typeName: "性别",
        isCheckType: 1,
        tips: u
      })
    }
  },
  N = function(e, t, r) {
    if (e.length > 0 && t) {
      var i = m(t),
        n = i.years,
        s = i.months,
        o = i.day,
        a = [],
        u = [];
      if (e.forEach((function(e) {
          var t = e.canBook,
            r = e.yearList,
            i = void 0 === r ? [] : r,
            c = e.monthList,
            l = void 0 === c ? [] : c,
            p = e.dayList,
            f = void 0 === p ? [] : p,
            d = "";
          if (i.length > 0) {
            var h = 1 === t ? i.includes(n) : !i.includes(n),
              m = i.join("、") + "年" + (1 === t ? "可购票" : "不可购票");
            h || (d = m), u.push({
              txt: m,
              type: 1
            })
          } else if (l.length > 0) {
            var y = 1 === t ? l.includes(s) : !l.includes(s),
              v = l.join("、") + "月" + (1 === t ? "可购票" : "不可购票");
            y || (d = v), u.push({
              txt: v,
              type: 2
            })
          } else if (f.length > 0) {
            var C = 1 === t ? f.includes(o) : !f.includes(o),
              g = f.join("、") + "日" + (1 === t ? "可购票" : "不可购票");
            C || (d = g), u.push({
              txt: g,
              type: 3
            })
          }
          "" !== d && a.push(d)
        })), a.length) {
        u.sort((function(e, t) {
          return e.type - t.type
        }));
        var c = u.map((function(e) {
          return e.txt
        })).join("且");
        r.push({
          checkLimitContent: "出生日期不符",
          typeName: "出生日期",
          isCheckType: 2,
          tips: "基于身份证校验，出生于" + c
        })
      }
    }
  },
  L = function(e, t, r) {
    if (e.length > 0 && t) {
      var i = m(t).birth,
        n = "",
        s = e.length && e.some((function(e, t) {
          var r, s = e.canBook,
            o = e.dateRangeList,
            u = void 0 === o ? [] : o,
            c = e.zodiacTypeName;
          return n += (0 === t ? "" : "且") + c + (1 === s ? "可购票" : "不可购票"), r = u.length && u.some((function(e) {
            return (0, a.isDateBetween)(i, e.beginDate, e.endDate)
          })), !(1 === s ? r : !r)
        })),
        o = "基于身份证校验，生肖是" + n;
      s && r.push({
        checkLimitContent: "生肖不符",
        typeName: "生肖",
        isCheckType: 5,
        tips: o
      })
    }
  },
  S = function(e, t, r, i) {
    var n = null;
    if (e.length > 0)
      if (t.linkerName) {
        var s = !0,
          o = "名字包含",
          a = !0,
          u = !1,
          c = void 0;
        try {
          for (var l, p = e[Symbol.iterator](); !(a = (l = p.next()).done); a = !0) {
            var f = l.value,
              d = f.canBook,
              h = f.nameList,
              m = !1;
            o += h.join("、") + (1 === d ? "可购票" : "不可购票");
            var y = !0,
              v = !1,
              C = void 0;
            try {
              for (var g, T = h[Symbol.iterator](); !(y = (g = T.next()).done); y = !0) {
                var b = g.value;
                if (t.linkerName.includes(b)) {
                  m = !0;
                  break
                }
              }
            } catch (e) {
              v = !0, C = e
            } finally {
              try {
                !y && T.return && T.return()
              } finally {
                if (v) throw C
              }
            }
            if (!(s = 1 === d ? m : !m)) break
          }
        } catch (e) {
          u = !0, c = e
        } finally {
          try {
            !a && p.return && p.return()
          } finally {
            if (u) throw c
          }
        }
        s || (r.push({
          checkLimitContent: "姓名不符",
          typeName: "姓名",
          isCheckType: 6,
          tips: o
        }), n = {
          checkLimitContent: "姓名不符",
          typeName: "姓名",
          isCheckType: 6,
          tips: o
        }, i && t.errorTips && (t.errorTips[1] = o))
      } else r.push({
        checkLimitContent: "姓名不符",
        typeName: "姓名",
        isCheckType: 6,
        tips: ""
      }), n = {
        checkLimitContent: "姓名不符",
        typeName: "姓名",
        isCheckType: 6,
        tips: ""
      }, i && t.errorTips && (t.errorTips[1] = "姓名不符");
    return n
  },
  P = function() {
    var r = t(e().mark((function t(r, i, n, s, o, a) {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (1 !== r || !i.certNo) {
              e.next = 5;
              break
            }
            return e.next = 3, M(i.linkerName || "", i.certNo, s, o, a);
          case 3:
            e.sent ? i.isStudentCrowd = !0 : n.push({
              checkLimitContent: "学信未认证",
              typeName: "学历",
              isCheckType: 7,
              tips: "",
              studentValidateType: s
            });
          case 5:
          case "end":
            return e.stop()
        }
      }), t, void 0)
    })));
    return function(e, t, i, n, s, o) {
      return r.apply(this, arguments)
    }
  }(),
  A = function() {
    var r = t(e().mark((function t(r) {
      var i, n, s, o = r.policyInfo,
        a = r.basicInfo,
        u = r.touristItem,
        c = r.certNo,
        l = r.isCollectAllErrors,
        p = r.selectDate,
        f = r.unionId,
        d = r.openId;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (o.orderLimitInfo && o.orderLimitInfo.travellerLimit && p) {
              e.next = 2;
              break
            }
            return e.abrupt("return", {
              isPass: !0,
              touristItem: u
            });
          case 2:
            return i = [{
              mobile: u.mobile || "",
              idCard: c
            }], e.next = 5, B(o, i, a, p, f, d);
          case 5:
            if (!(n = e.sent) || !n.failType) {
              e.next = 13;
              break
            }
            return u.limitContent = "超出预订次数", u.limitSubContent = "超出预订次数", u.tips = n.checkFailMsg, u.isCheckType = 1 === n.failType ? 8 : 7, l && u.errorTips && (s = 1 === n.failType ? 7 : 6, u.errorTips[s] || (u.errorTips[s] = n.checkFailMsg)), e.abrupt("return", {
              isPass: !1,
              touristItem: u
            });
          case 13:
            return e.abrupt("return", {
              isPass: !0,
              touristItem: u
            });
          case 14:
          case "end":
            return e.stop()
        }
      }), t, void 0)
    })));
    return function(e) {
      return r.apply(this, arguments)
    }
  }(),
  B = function() {
    var r = t(e().mark((function t(r, i) {
      var n, o, a, u, c, l, p, f, d, h, m, y, v, C, g, T, b, k = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        I = arguments[3],
        x = arguments[4],
        w = arguments[5];
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = r.resourceId, o = r.productName, a = r.inputNum, u = r.policyId, c = r.needAllInfo, l = r.showDate, p = 1 === c ? a : 1, f = [{
              resourceId: n,
              policyId: u,
              policyName: o,
              bookType: k.policyId === u ? 1 : 2,
              qty: Number(p),
              contactList: i || [],
              travelDate: l || ""
            }], d = {
              unionId: x,
              openId: w,
              travelDate: I || "",
              bookMobile: "",
              resourceList: f
            }, e.prev = 4, e.next = 7, s.default.bookLimitCheck({
              params: d
            });
          case 7:
            if (!((h = e.sent) && 200 === h.StateCode && h.Body && Array.isArray(h.Body) && h.Body.length > 0)) {
              e.next = 37;
              break
            }
            m = !0, y = !1, v = void 0, e.prev = 12, C = h.Body[Symbol.iterator]();
          case 14:
            if (m = (g = C.next()).done) {
              e.next = 23;
              break
            }
            if (!(T = g.value).userCheckList || !Array.isArray(T.userCheckList)) {
              e.next = 20;
              break
            }
            if (!(b = T.userCheckList.find((function(e) {
                return 0 === e.isUccess
              })))) {
              e.next = 20;
              break
            }
            return e.abrupt("return", b);
          case 20:
            m = !0, e.next = 14;
            break;
          case 23:
            e.next = 29;
            break;
          case 25:
            e.prev = 25, e.t0 = e.catch(12), y = !0, v = e.t0;
          case 29:
            e.prev = 29, e.prev = 30, !m && C.return && C.return();
          case 32:
            if (e.prev = 32, !y) {
              e.next = 35;
              break
            }
            throw v;
          case 35:
            return e.finish(32);
          case 36:
            return e.finish(29);
          case 37:
            e.next = 41;
            break;
          case 39:
            e.prev = 39, e.t1 = e.catch(4);
          case 41:
            return e.abrupt("return", null);
          case 42:
          case "end":
            return e.stop()
        }
      }), t, void 0, [
        [4, 39],
        [12, 25, 29, 37],
        [30, , 32, 36]
      ])
    })));
    return function(e, t) {
      return r.apply(this, arguments)
    }
  }(),
  M = (exports.certificateToPrivacy = function(e, t) {
    var r = e || "",
      i = r.length,
      n = "";
    if (0 === t) n = r.slice(0, 3) + "****" + r.slice(7);
    else if (1 === t) n = r.slice(0, 3) + "***********" + r.slice(14);
    else if (2 === t) {
      var s = r.split(" ") || [];
      n = s[s.length - 1].slice(0, 3) + "****" + s[s.length - 1].slice(7)
    } else if (i > 4) {
      var o = i - 4,
        a = o + 2;
      n = r.slice(0, 2) + "*".repeat(o) + r.slice(a)
    } else n = r;
    return n
  }, exports.getStudentCertificationCheckFn = function() {
    var r = t(e().mark((function t(r, i, n, o, a) {
      var u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, s.default.studentCertificationCheck({
              params: {
                CheckInfoList: [{
                  Name: r,
                  IdCard: i,
                  CertificationType: n
                }],
                unionId: o,
                openId: a
              }
            });
          case 3:
            if (!((u = e.sent) && 200 === u.StateCode && u.Body && u.Body.length > 0)) {
              e.next = 8;
              break
            }
            return e.abrupt("return", u.Body[0].checkResult);
          case 8:
            return e.abrupt("return", !1);
          case 9:
            e.next = 14;
            break;
          case 11:
            return e.prev = 11, e.t0 = e.catch(0), e.abrupt("return", !1);
          case 14:
          case "end":
            return e.stop()
        }
      }), t, void 0, [
        [0, 11]
      ])
    })));
    return function(e, t, i, n, s) {
      return r.apply(this, arguments)
    }
  }());