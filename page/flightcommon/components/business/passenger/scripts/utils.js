function e(e) {
  if (Array.isArray(e)) {
    for (var t = 0, i = Array(e.length); t < e.length; t++) i[t] = e[t];
    return i
  }
  return Array.from(e)
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var i = [],
        r = !0,
        n = !1,
        a = void 0;
      try {
        for (var s, o = e[Symbol.iterator](); !(r = (s = o.next()).done) && (i.push(s.value), !t || i.length !== t); r = !0);
      } catch (e) {
        n = !0, a = e
      } finally {
        try {
          !r && o.return && o.return()
        } finally {
          if (n) throw a
        }
      }
      return i
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  i = require("../../../../wk/index.js").WuKongJS,
  r = {
    1: 2,
    2: 6,
    3: 9,
    4: 5,
    5: 7,
    6: 8
  },
  n = {
    1: "身份证",
    2: "护照",
    4: "军人证",
    5: "回乡证",
    6: "港澳通行证",
    7: "台胞证",
    8: "其他",
    9: "台湾通行证",
    11: "出生证明",
    12: "户口簿",
    13: "外国人永久居留身份证",
    17: "港澳居民居住证",
    18: "台湾居民居住证"
  },
  a = {
    ENABLED_MAP: r,
    ENABLED_NOTE_MAP: {
      1: "passportNote",
      2: "hkmoNote",
      3: "twNote",
      4: "hrpNote",
      5: "twResidentNote"
    },
    ENABLED_REVERT_MAP: {
      2: 1,
      6: 2,
      9: 3,
      5: 4,
      7: 5,
      8: 6
    },
    CERT_NAME_MAP: n,
    POLITICAL_CORRECTNESS_MAP: {
      "台湾": "中国台湾",
      "港澳": "中国港澳",
      "香港": "中国香港",
      "澳门": "中国澳门",
      "大陆": "中国大陆"
    },
    certActiveMap: {
      2: "护照",
      5: "回乡证",
      7: "台胞证",
      13: "外国人永久居留身份证",
      17: "港澳居民居住证",
      18: "台湾居民居住证"
    },
    certEnglishMap: {
      2: "护照",
      5: "回乡证",
      7: "台胞证",
      11: "出生证明",
      12: "户口簿",
      13: "外国人永久居留身份证"
    },
    certNationMap: {
      2: "护照",
      5: "回乡证",
      7: "台胞证",
      8: "其他",
      11: "出生证明",
      12: "户口簿",
      13: "外国人永久居留身份证"
    },
    certIdType: [1, 12, 17, 18],
    converseTransfer: {
      CN: "大陆",
      TW: "台湾",
      HK: "港澳",
      MO: "港澳",
      "": "其他",
      ID: "印度尼西亚"
    },
    wuKongEvent: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          projectId: "1",
          projectName: "国内机票",
          rootPageName: "book2",
          rootPageCode: "3",
          subPageCode: "3_37",
          subPageName: "组件-book2乘机人",
          traceId: "",
          pageUrl: "",
          actionName: "",
          actionCode: "",
          extra: ""
        },
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      i && i.sendEvent2 && i.sendEvent2(Object.assign({}, e, t))
    },
    getNationalZhCnByCode: function(e) {
      var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (!e) return "";
      var i = this.converseTransfer[e] || "其他";
      return t ? encodeURIComponent(i) : i
    },
    getPassengerType: function(e, t, i) {
      if (!e || !t) return [1, 2].indexOf(+i) > -1 ? +i + 1 : 1;
      var r = wx.tcDate(e).diff(t, "year");
      return r >= 12 ? 1 : r >= 2 ? 2 : 3
    },
    inlandCertEnum: {
      1: 1,
      12: 2,
      2: 3,
      7: 4,
      5: 5,
      11: 6,
      13: 7,
      17: 8,
      18: 9,
      8: 10
    },
    interCertEnum: {
      2: 1,
      6: 2,
      9: 3,
      7: 4,
      5: 5
    },
    sortCertis: function(e, t) {
      var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      if (!e || !e.length) return [];
      var s = 0 == n ? this.inlandCertEnum : this.interCertEnum;
      if (a && a.length && i) {
        var o = !0,
          l = !1,
          c = void 0;
        try {
          for (var h, u = a[Symbol.iterator](); !(o = (h = u.next()).done); o = !0) {
            var d = h.value;
            if (d.nationality == this.getNationalZhCnByCode(i, !1)) {
              var f = d.certificates.split("/");
              f && f.length && (s = {}, f.forEach((function(e, t) {
                s[r[e]] = t + 1
              })))
            }
          }
        } catch (e) {
          l = !0, c = e
        } finally {
          try {
            !o && u.return && u.return()
          } finally {
            if (l) throw c
          }
        }
      }
      return e.sort((function(e, i) {
        var r = s[e.certType] || 100,
          n = s[i.certType] || 100;
        return e.recommend && (r = 0), i.recommend && (n = 0), 1 == t && (("户口簿" === e.certName || "出生证明" === e.certName) && (r = 100), ("户口簿" === i.certName || "出生证明" === i.certName) && (n = 100)), 2 == t && ("出生证明" === e.certName && (r = 100), "出生证明" === i.certName && (n = 100)), r - n
      }))
    },
    validNameChkRules: function(e, t) {
      if (t && e && e.concretename && e.concretename.length && e.prompt)
        for (var i = e.concretename, r = 0, n = i.length; n > r; r++)
          if (t.indexOf(i[r]) > -1) return e.prompt;
      return ""
    },
    validNameComLengthByKey: function(e, t) {
      return e && e.comlength && t.length > e.comlength ? e.comprompt : ""
    },
    getNameLimitRules: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = {},
        i = e.limitRules || [];
      return i.forEach((function(e) {
        t[e.nametype] = e
      })), t
    },
    getNameLimitRulesTips: function(e, t) {
      if (e) {
        var i = t.length;
        if (e.minlength > 0 && i < e.minlength || e.maxlength > 0 && i > e.maxlength) return "信息有误，请点击补充"
      }
      return ""
    },
    disableNonMatchCert: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        i = t.passenger,
        r = t.source,
        a = void 0 === r ? null : r,
        s = t.flyDate,
        o = void 0 === s ? "" : s,
        l = t.scope,
        c = void 0 === l ? 0 : l,
        h = t.flightType,
        u = t.landDate,
        d = t.airlineCodeList,
        f = void 0 === d ? [] : d,
        m = t.travelType,
        g = t.enabledCert,
        N = void 0 === g ? null : g,
        v = t.limitRules,
        y = void 0 === v ? {} : v,
        p = t.chkUnableRules,
        b = void 0 === p ? {} : p,
        C = t.uncommonSwitch,
        T = void 0 !== C && C,
        x = t.certLimitConfig,
        A = void 0 === x ? null : x,
        w = t.certActiveMap,
        M = void 0 === w ? this.certActiveMap : w,
        L = t.certEnglishMap,
        D = void 0 === L ? this.certEnglishMap : L,
        I = t.certNationMap,
        S = void 0 === I ? this.certNationMap : I,
        E = 0;
      a && (o = a.flyDate, c = a.scope, h = a.flightType, u = a.landDate, f = a.airlineCodeList, m = a.travelType, E = a.rs), i.birthday && (i.linkerType = this.getPassengerType(o, i.birthday, i.linkerType), o && (i.age = wx.tcDate(o).diff(i.birthday, "year"), i.less14 = wx.tcDate(o).diff(i.birthday, "day") < 14, i.over90 = i.age >= 90));
      var O = i.listNos;
      if (i.hasIdCard = !1, i.idCard = null, O && O.length) {
        var k = [],
          P = [1, 12, 11, 2, 5, 7, 8, 13, 17, 18],
          B = A && A.disable && A.disable.length,
          R = [],
          $ = [],
          j = A && !!A.available,
          Z = /^[a-zA-Z0-9]{5,15}$/,
          _ = /^[a-zA-Z0-9]{15,18}$/;
        if (B) {
          var X = P.filter((function(e) {
            return -1 == A.disable.indexOf(e)
          }));
          (P = [].concat(e(X))).forEach((function(e) {
            k.push(n[e])
          })), A.disable.forEach((function(e) {
            n[e] && R.push(n[e])
          }))
        } else k = ["身份证", "户口簿", "出生证明", "护照", "台胞证", "回乡证", "外国人永久居留身份证", "港澳居民居住证", "台湾居民居住证", "其他"];
        var z = !0,
          F = !1,
          U = void 0;
        try {
          for (var G, H = O[Symbol.iterator](); !(z = (G = H.next()).done); z = !0) {
            var K = G.value;
            if (!K.certName && K.certType && (K.certName = n[K.certType]), K.usable = !0, K.notAccessCert = "", K.wrongCert = "", K.noCertNo = "", K.recommend = !1, K.certExpired = 0, this.isIDCard(K.certNo) && ["身份证", "户口簿"].includes(K.certName) && (this.distillBirth(K.certNo) && "Invalid Date" != new Date(this.distillBirth(K.certNo).replace(/-/g, "/")) && (i.birthday = this.distillBirth(K.certNo)), "0" !== i.sex && "1" !== i.sex && (i.sex = this.distillSex(K.certNo)), "身份证" == K.certName && (i.hasIdCard = !0, i.idCard = K.certNo)), i.birthday && (i.linkerType = this.getPassengerType(o, i.birthday, i.linkerType), o && (i.age = wx.tcDate(o).diff(i.birthday, "year"), i.less14 = wx.tcDate(o).diff(i.birthday, "day") < 14, i.over90 = i.age >= 90)), K.certName && !K.certNo && (K.usable = !1, K.noCertNo = "请补充" + K.certName + "号码"), /^[A-Za-z0-9]+$/g.test(K.certNo) || (K.usable = !1, K.wrongCert = "当前证件号不可含有特殊字符，请检查"), i.age >= 16 && ("户口簿" == K.certName || "出生证明" == K.certName) && (K.usable = !1, K.notAccessCert = "已满16周岁不能使用户口簿和出生证明"), 2 == i.linkerType && "出生证明" == K.certName && (K.usable = !1, K.notAccessCert = "已满2周岁的儿童不能使用出生证明"), 0 == c) {
              if (K.domesticCertEnglish = !1, K.domesticCertNation = !1, K.recommend = 1 == K.certType, -1 == k.indexOf(K.certName) && (K.usable = !1, K.notAccessCert = "当前证件无法使用", B && R.length && (K.notAccessCert = "当前航司不可使用" + R.join("、"))), ("身份证" != K.certName && "户口簿" != K.certName || this.isIDCard(K.certNo)) && ("港澳居民居住证" != K.certName || this.isIDCard(K.certNo) && ("81" == K.certNo.substr(0, 2) || "82" == K.certNo.substr(0, 2))) && ("台湾居民居住证" != K.certName || this.isIDCard(K.certNo) && "83" == K.certNo.substr(0, 2)) || (K.usable = !1, K.wrongCert = "证件号码有误，请检查"), j) {
                var J = A.available,
                  W = "" + K.certNo;
                if ($ = Object.keys(J).map((function(e) {
                    return n[+e]
                  })), J[K.certType]) {
                  var q = J[K.certType];
                  q && (q.start && W.length < q.start || q.end && W.length > q.end) && (K.usable = !1, K.wrongCert = "证件号码有误，请检查")
                }
              }
              if (!Z.test(K.certNo)) {
                var Y = ["护照", "台胞证", "回乡证", "出生证明"];
                Y.indexOf(K.certName) > -1 && $.length && -1 == $.indexOf(K.certName) && (K.usable = !1, K.wrongCert = "证件号码有误，请检查")
              }
              if ("外国人永久居留身份证" == K.certName)
                if (!this.isChinaGreenCard(K.certNo) || $.length && -1 == $.indexOf("外国人永久居留身份证")) K.usable = !1, K.wrongCert = "证件号码有误，请检查";
                else if (2 == this.isChinaGreenCard(K.certNo)) {
                var Q = this.distillBirth(K.certNo);
                i.birthday != Q && (K.usable = !1, K.wrongCert = "您填写的出生日期和证件号里的不一致，请检查并修改")
              }
              "其他" == K.certName && (!_.test(K.certNo) || this.isIDCard(K.certNo) || $.length && -1 == $.indexOf("其他")) && (K.usable = !1, K.wrongCert = "证件号码有误，请检查"), 3 == i.linkerType && f && f.length && this.isContains9C(f) && "户口簿" != K.certName && (K.usable = !1, K.notAccessCert = "该航班婴儿只支持“户口薄”证件类型购票"), 6 != h && 8 != h || 1 == K.certType || 2 == K.certType || (K.usable = !1, K.notAccessCert = "该产品仅支持身份证及护照"), M && M[K.certType] && (!K.certActiveTime || wx.tcDate(K.certActiveTime).diff(u, "day") <= 0) && (K.usable = !1, K.certExpired = K.certActiveTime ? 2 : 1), !D || !D[K.certType] || i.englishXin && i.englishMing || (K.usable = !1, K.domesticCertEnglish = !0), !S || !S[K.certType] || i.nationalCode && i.nationality || (K.usable = !1, K.domesticCertNation = !0), 3 == E && 8 == K.certType && (K.usable = !1, K.notAccessCert = "本资源不支持“其他”类型证件下单")
            }
          }
        } catch (e) {
          F = !0, U = e
        } finally {
          try {
            !z && H.return && H.return()
          } finally {
            if (F) throw U
          }
        }
      }
      i.listNos = this.sortCertis(O, i.linkerType, i.nationalCode, c, N), i.canSwitchList = i.listNos && i.listNos.filter((function(e) {
        return e.usable
      }));
      var V = i.canSwitchList && i.canSwitchList[0];
      if (V) {
        var ee = -1 == i.certIndex && !i.canSwitchList.some((function(e) {
          return e.certNo == i.certNo
        }));
        i = this.letCertInPass({
          pass: i,
          cert: V,
          isOverwrite: ee
        })
      } else if (i.listNos && i.listNos.length) {
        var te = i.listNos && i.listNos[0],
          ie = !1;
        i = this.letCertInPass({
          pass: i,
          cert: te,
          isOverwrite: ie
        })
      }
      if (i.insufficient = !(i.listNos && i.listNos.length && i.certNo && i.certType && i.birthday && ("0" === i.sex || "1" === i.sex) && i.canSwitchList && i.canSwitchList.length && (0 == c || i.nationalCode && i.nationality && i.englishXin && i.englishMing) && (i.linkerName || i.englishXin && i.englishMing)), i.isBabyInMulti = 3 == i.linkerType && ("MULTI" == m || "OJMULTI" == m || 7 == h), i.englishXin && i.englishMing) {
        var re = i.englishXin,
          ne = i.englishMing;
        if (i.englishNameNote = "", this.validateEnglishName(re + ne)) {
          if (y.englishXin ? i.englishNameNote = this.getNameLimitRulesTips(y.englishXin, re) : re.length < 2 ? i.englishNameNote = "英文姓不可少于2个字母，请检查，如有疑问，请联系客服电话95711" : i.englishNameNote = "", i.englishNameNote || y.englishMing && (i.englishNameNote = this.getNameLimitRulesTips(y.englishMing, ne)), !i.englishNameNote) {
            var ae = re.length + ne.length;
            y.englishName ? i.englishNameNote = this.getNameLimitRulesTips(y.englishName, re + ne) : i.englishNameNote = ae > 26 ? "姓名超出长度限制，请您拨打客服电话（95711）预订" : ""
          }
        } else i.englishNameNote = "英文姓名有误，请检查"
      }
      if (i.linkerName) {
        var se = T ? i.tags : null;
        y && (i.chineseNameNote = this.validateChineseName(y.linkerName, i.linkerName, se)), b && (i.chineseNameNote2 = this.validNameChkRules(b, i.linkerName))
      } else i.chineseNameNote = "", i.chineseNameNote2 = "";
      return i.mobileNote = "", i.mobile && !this.isChineseMainlandMobile(i.mobile) && (i.mobileNote = "手机号码有误，请检查"), i
    },
    letCertInPass: function(e) {
      var t = e.pass,
        i = void 0 === t ? null : t,
        r = e.cert,
        n = void 0 === r ? null : r,
        a = e.isOverwrite;
      return i && n && (void 0 !== a && a ? (i.certNo = n.certNo.toUpperCase(), i.certType = n.certType, i.certName = n.certName, i.certActiveTime = n.certActiveTime) : (i.certNo || (i.certNo = n.certNo.toUpperCase()), i.certType || (i.certType = n.certType), i.certName || (i.certName = n.certName), i.certActiveTime || (i.certActiveTime = n.certActiveTime))), i
    },
    isChinaGreenCard: function(e) {
      if (e) {
        if (/^([a-zA-Z0-9]{15})$/.test(e)) return 1;
        if (/^9[a-zA-Z0-9]{17}$/.test(e)) {
          var t = this.distillBirth(e);
          if (t && "Invalid Date" != new Date(t.replace(/-/g, "/"))) return 2
        }
      }
      return 0
    },
    isIDCard: function(e) {
      var t = 0,
        i = "";
      if (!/^\d{17}(\d|x)$/i.test(e)) return !1;
      if ("Invalid Date" == new Date(this.distillBirth(e).replace(/-/g, "/"))) return !1;
      if (i = e.replace(/x$/i, "a"), null == {
          11: "北京",
          12: "天津",
          13: "河北",
          14: "山西",
          15: "内蒙古",
          21: "辽宁",
          22: "吉林",
          23: "黑龙江",
          31: "上海",
          32: "江苏",
          33: "浙江",
          34: "安徽",
          35: "福建",
          36: "江西",
          37: "山东",
          41: "河南",
          42: "湖北",
          43: "湖南",
          44: "广东",
          45: "广西",
          46: "海南",
          50: "重庆",
          51: "四川",
          52: "贵州",
          53: "云南",
          54: "西藏",
          61: "陕西",
          62: "甘肃",
          63: "青海",
          64: "宁夏",
          65: "新疆",
          71: "台湾",
          83: "台湾",
          81: "香港",
          82: "澳门",
          91: "国外"
        } [parseInt(i.substr(0, 2))]) return !1;
      for (var r = 17; r >= 0; r--) t += Math.pow(2, r) % 11 * parseInt(i.charAt(17 - r), 11);
      return t % 11 == 1
    },
    isChineseMainlandMobile: function(e) {
      return /^1[3,4,5,6,7,8,9]\d{9}$/.test(e)
    },
    distillBirth: function(e) {
      return e.substr(6, 4) + "-" + e.substr(10, 2) + "-" + e.substr(12, 2)
    },
    distillSex: function(e) {
      return e.substr(16, 1) % 2 == 0 ? 0 : 1
    },
    validateChineseName: function(e, t, i) {
      if (i && i.length && i.indexOf(4) > -1) {
        if (/[^\u3400-\u9FFFa-zA-Z]/g.test(t) || !/^[\u4e00-\u9fa5]*[a-z]+$/gi.test(t)) return "中文姓名有误，请检查"
      } else if (/[^\u3400-\u9FFF]/g.test(t)) return "中文姓名有误，请检查";
      var r = t.length;
      return e ? e.minlength > 0 && r < e.minlength || e.maxlength > 0 && r > e.maxlength ? "信息有误，请点击补充" : "" : 2 > r || r > 14 ? "中文姓名有误，请检查" : ""
    },
    validateEnglishName: function(e) {
      return /^[A-Za-z]+$/g.test(e)
    },
    isShowText: function(e, t, i) {
      return (e.age || wx.tcDate(t).diff(e.birthday, "year")) >= i
    },
    isShowTips: function(e, t, i, r, n) {
      return e.certIndex > -1 && this.tipTxt(e, t, i, r, n)
    },
    tipTxt: function(e, t, i, r, n) {
      var a = "";
      return this.isShowText(e, t, i) && r && n && (a = n), a
    },
    isContains9C: function(e) {
      return e && e.indexOf("9C") > -1
    },
    is9CAndOther: function(e, t) {
      return this.isContains9C(t) && 8 == e.certType
    },
    toGeneralJourney: function(e) {
      var t = ["不限制", "身份证", "护照", "军官证", "回乡证", "港澳通行证", "台胞证", "出生证明", "户口簿", "港澳居民居住证", "台湾居民居住证", "外国人永久居留身份证", "其他"],
        i = [],
        r = !0,
        n = !1,
        a = void 0;
      try {
        for (var s, o = e[Symbol.iterator](); !(r = (s = o.next()).done); r = !0) {
          var l = s.value;
          i.push(t[l])
        }
      } catch (e) {
        n = !0, a = e
      } finally {
        try {
          !r && o.return && o.return()
        } finally {
          if (n) throw a
        }
      }
      return {
        newList: i,
        newTypeList: t
      }
    },
    findChoosedIndex: function(e, t) {
      for (var i = 0; i < e.length; i++)
        if (e[i].certType == t.certType && e[i].certNo == t.certNo) return i;
      return -1
    },
    isArriveTibet: function(e) {
      var t = ["LXA", "LZY", "BPX", "RKZ", "NGQ"];
      return Array.isArray(e) ? e.some((function(e) {
        return t.indexOf(e) > -1
      })) : t.indexOf(e) > -1
    },
    findCertByNoAndType: function(e) {
      var i = null;
      if (e && e.listNos && e.listNos.length) {
        var r = !0,
          n = !1,
          a = void 0;
        try {
          for (var s, o = e.listNos.entries()[Symbol.iterator](); !(r = (s = o.next()).done); r = !0) {
            var l = t(s.value, 2),
              c = (l[0], l[1]);
            if (c.certType == e.certType) {
              i = Object.assign({}, c);
              break
            }
          }
        } catch (e) {
          n = !0, a = e
        } finally {
          try {
            !r && o.return && o.return()
          } finally {
            if (n) throw a
          }
        }
      }
      return i
    },
    isShowInterStu: function(e, t) {
      return t && 0 != t.scope && t.isInterStu && !this.isPassDisable(e, t) && e && e.englishMing && e.englishXin && e.id && -1 == e.id.indexOf("fake_") && e.listNos && e.listNos.length && !e.isInterStu
    },
    isPassDisable: function(e, t) {
      var i = this.findCertByNoAndType(e);
      return !!(!i || !i.usable || e.insufficient || e.less14 || e.isBabyInMulti || e.chineseNameNote || e.englishNameNote || e.chineseNameNote2 || e.mobileNote || t && 0 == t.scope && this.is9CAndOther(i, t.airlineCodeList) || this.isDisableAge(e, t.flyDate, t.agedLimited, t.agedIsCanSelect) || t && !t.agedIsCanSelect && t.agedPrompt && this.isShowText(e, t.flyDate, t.agedLimited) || this.isShowTips(e, t.flyDate, t.agedLimited, t.agedIsCanSelect, t.agedPrompt) || e.dishonest)
    },
    isDisableAge: function(e, t, i, r) {
      return this.isShowText(e, t, i) && 0 == r
    },
    isAgeType: function(e) {
      var t = e.certName,
        i = e.certNo,
        r = e.birthday,
        n = e.flyDate,
        a = e.scope,
        s = e.adultAge,
        o = 0 == a ? s || 18 : 16;
      "身份证" == t && (r = this.distillBirth(i));
      var l = wx.tcDate(n).diff(r, "year");
      return l >= o ? "AA" : l >= 12 ? "A" : l >= 5 ? "BB" : l >= 2 ? "B" : "C"
    },
    checkBirthLegal: function(e) {
      var t = e.split("-"),
        i = +t[0],
        r = +t[1],
        n = +t[2],
        a = !0;
      return /^\d{4}$/i.test(i) ? (i > (new Date).getFullYear() || 1900 >= i || r > 12 || 1 > r || n > 31 || 1 > n) && (a = !1) : a = !1, a
    },
    ageTipsHandler: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "、",
        i = [],
        r = {
          1: "男性",
          2: "女性"
        },
        n = !0,
        a = !1,
        s = void 0;
      try {
        for (var o, l = e[Symbol.iterator](); !(n = (o = l.next()).done); n = !0) {
          var c = o.value,
            h = +c.Gender ? r[+c.Gender] : "";
          c.Min && c.Max ? c.Min == c.Max ? i.push(c.Min + "周岁" + h) : i.push(c.Min + "-" + c.Max + "周岁" + h) : c.Min ? i.push(c.Min + "周岁以上" + h) : i.push(c.Max + "周岁以下" + h)
        }
      } catch (e) {
        a = !0, s = e
      } finally {
        try {
          !n && l.return && l.return()
        } finally {
          if (a) throw s
        }
      }
      return i.join(t)
    },
    birthTipsHandler: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "、",
        i = [];
      return e.forEach((function(e) {
        if (e.Min && e.Max) {
          var t = wx.tcDate(e.Min),
            r = wx.tcDate(e.Max);
          e.Min == e.Max ? i.push("等于" + t.year() + "年" + (t.month() + 1) + "月" + t.date() + "日") : i.push("在" + t.year() + "年" + (t.month() + 1) + "月" + t.date() + "日到" + r.year() + "年" + (r.month() + 1) + "月" + r.date() + "日之间")
        } else if (e.Min) {
          var n = wx.tcDate(e.Min);
          i.push("在" + n.year() + "年" + (n.month() + 1) + "月" + n.date() + "日之后")
        } else {
          var a = wx.tcDate(e.Max);
          i.push("在" + a.year() + "年" + (a.month() + 1) + "月" + a.date() + "日之前")
        }
      })), i.join(t)
    },
    distinguishPass: function() {
      var t = this,
        i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        r = arguments[1],
        n = {
          all: [],
          enable: [],
          disable: [],
          history: [],
          often: [],
          self: null
        },
        a = [].concat(e(i));
      return a && a.length && a.forEach((function(e) {
        t.isPassDisable(e, r) ? (e.certIndex = -1, n.disable.push(e)) : (e.personal ? n.self = e : n.often.push(e), n.enable.push(e))
      })), n.all = [].concat(e(n.often), e(n.history), e(n.disable)), n.self && (n.all = [].concat(e(new Set([n.self].concat(e(n.often), e(n.history), e(n.disable)))))), n
    },
    passNumToStr: function(e) {
      var t = [];
      return e[1] > 0 && t.push(e[1] + "成人"), e[2] > 0 && t.push(e[2] + "儿童"), e[3] > 0 && t.push(e[3] + "婴儿"), t.join("+")
    },
    initSwitchList: function(e) {
      var t = [];
      if (e.listNos && e.listNos.length) {
        var i = !0,
          r = !1,
          n = void 0;
        try {
          for (var a, s = e.listNos[Symbol.iterator](); !(i = (a = s.next()).done); i = !0) {
            var o = a.value;
            o.usable && t.push({
              certType: o.certType,
              certName: o.certName,
              name: o.certName,
              certNo: o.certNo,
              recommend: o.recommend,
              certActiveTime: o.certActiveTime
            })
          }
        } catch (e) {
          r = !0, n = e
        } finally {
          try {
            !i && s.return && s.return()
          } finally {
            if (r) throw n
          }
        }
      }
      return e.canSwitchList = [].concat(t), e
    },
    validScopeCert: function(e) {
      var t = e.scope,
        i = void 0 === t ? 0 : t,
        r = e.certType,
        n = void 0 === r ? -1 : r,
        a = e.travelType,
        s = void 0 === a ? "" : a,
        o = e.disable,
        l = void 0 === o ? null : o,
        c = [1, 2, 7, 5, 13, 17, 18, 12, 11, 8];
      if (0 == i) {
        var h = [].concat(c);
        if (l && l.length && (h = c.filter((function(e) {
            return -1 == l.indexOf(e)
          }))), h.indexOf(+n) > -1) return !0
      } else {
        if ("OJMULTI" == s && 2 == n) return !0;
        if ([2, 6, 8, 9, 7, 5].indexOf(+n) > -1) return !0
      }
      return !1
    },
    isIndonesiaOtherCert: function(t) {
      var i = t.source,
        r = void 0 === i ? null : i,
        n = t.nationalCode,
        a = void 0 === n ? "" : n,
        s = t.certName,
        o = void 0 === s ? "" : s,
        l = t.certActiveTime,
        c = void 0 === l ? "" : l;
      if (!r) return !1;
      var h = r && r.transfer && [].concat(e(new Set(r.transfer))) || null;
      return !("其他" != o || "ID" != a || "ID" != r.origNationCode || "ID" != r.destNationCode || "OW" != r.travelType && "RT" != r.travelType || h && h.length && (1 != h.length || "ID" != h[0]) || c && !(wx.tcDate(c).diff(r.landDate, "day") > 0))
    },
    isHomecomingCert: function(e) {
      return /^[H|M]{1}([0-9]{8}|[0-9]{10})$/.test(e)
    },
    isMobileLimit: function(e, t) {
      var i = t || {},
        r = i.marketing,
        n = i.uAirConfig,
        a = i.airFirstRide;
      return !(!e || !t || e.mobile || !(1 == e.certType && (r && r.mobileLimit && e.age >= r.mobileLimit.limitAgeStart && e.age <= r.mobileLimit.limitAgeEnd && r.mobileLimit.orderLimit || n && n.needMobile && e.age >= n.limitAgeStart && e.age <= n.limitAgeEnd) || a && a.limitConfig && a.limitConfig.orderMobile && r && r.mobileLimit && e.age >= r.mobileLimit.limitAgeStart && e.age <= r.mobileLimit.limitAgeEnd))
    },
    handleMobileLimitProp: function(e) {
      var t = null,
        i = e || {},
        r = i.scope,
        n = i.marketing,
        a = i.uAirConfig;
      return e && (a && a.needMobile || 0 == r && n && n.mobileLimit && n.mobileLimit.orderLimit) && (t = {
        toastTipText: 0 == r ? a && a.toastTipText || n && n.mobileLimit && n.mobileLimit.toastTipText || "" : "根据航司规定，需补充乘机人手机号"
      }), t
    }
  };
module.exports = a;