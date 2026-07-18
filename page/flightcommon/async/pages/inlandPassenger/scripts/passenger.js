function e(e) {
  if (Array.isArray(e)) {
    for (var i = 0, t = Array(e.length); i < e.length; i++) t[i] = e[i];
    return t
  }
  return Array.from(e)
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var i = Object.assign || function(e) {
    for (var i = 1; i < arguments.length; i++) {
      var t = arguments[i];
      for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
    }
    return e
  },
  t = function() {
    function e(e, i) {
      for (var t = 0; t < i.length; t++) {
        var r = i[t];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(i, t, r) {
      return t && e(i.prototype, t), r && e(i, r), i
    }
  }(),
  r = require("./errEnum.js"),
  n = require("./utils"),
  s = {
    certType: 1,
    certName: "身份证",
    certNo: "",
    certActiveTime: null
  },
  a = [1, 2, 7, 5, 13, 17, 18, 12, 11, 8],
  l = [1, 8, 11, 12, 17, 18],
  h = function() {
    function h(e) {
      var i = e.source,
        t = void 0 === i ? {} : i,
        r = e.wkInfo,
        s = void 0 === r ? {} : r,
        a = e.type,
        l = void 0 === a ? "add" : a,
        o = e.id,
        u = void 0 === o ? "" : o,
        c = e.sex,
        d = void 0 === c ? -1 : c,
        v = e.birthday,
        f = void 0 === v ? "" : v,
        g = e.age,
        y = void 0 === g ? null : g,
        m = e.linkerType,
        p = void 0 === m ? 1 : m,
        N = e.tags,
        x = void 0 === N ? [] : N,
        C = e.personal,
        k = void 0 !== C && C,
        T = e.mobile,
        b = void 0 === T ? "" : T,
        D = e.nationality,
        _ = void 0 === D ? "" : D,
        E = e.nationalCode,
        A = void 0 === E ? "" : E,
        M = e.uncommonSwitch,
        w = void 0 !== M && M,
        F = e.uncommonTag,
        X = void 0 !== F && F,
        S = e.linkerName,
        O = void 0 === S ? "" : S,
        L = e.englishXin,
        R = void 0 === L ? "" : L,
        I = e.englishMing,
        B = void 0 === I ? "" : I,
        K = e.realName,
        j = void 0 === K ? 0 : K,
        z = e.listNos,
        q = void 0 === z ? [] : z,
        Z = e.cert,
        $ = void 0 === Z ? {} : Z,
        P = e.currentCert,
        J = void 0 === P ? {} : P,
        G = e.hasIdCard,
        U = void 0 !== G && G,
        W = e.isOnlyIdentity,
        H = void 0 !== W && W;
      (function(e, i) {
        if (!(e instanceof i)) throw new TypeError("Cannot call a class as a function")
      })(this, h), this._initCount = 0, this.source = t || {}, this.wkInfo = s || {}, this.type = l, this.nationality = _ || "", this.nationalCode = A || "", A && _ || (this.nationalCode = "", this.nationality = ""), this.id = u || "", this.sex = d, this.originalSex = d || "", this.birthday = f || "", this.originalBirthday = f || "", this.age = y || -1, this.linkerType = p || 1, this.tags = x || [], this.personal = k, this.mobile = b || "", this.displayMobile = "", this._substrChinaMobile();
      var Q = {};
      if ((t && t.passNameConfig && t.passNameConfig.limitRules || []).forEach((function(e) {
          Q[e.nametype] = e
        })), this.limitRules = Q, this.linkerName = O || "", this.englishXin = R || "", this.englishMing = B || "", this.realName = j, this.showNameSwitch = !1, this.showBirthAndSex = !1, this.showNation = !1, this.isOnlyIdentity = H, this.uncommonSwitch = w, this.uncommonTag = X, this.cert = Object.assign({}, $), this.currentCert = Object.assign({}, J), this.listNos = JSON.parse(JSON.stringify(q)) || [], this.originalListNos = JSON.parse(JSON.stringify(q)) || [], this.hasIdCard = U, this.originaIsContainId = !1, "edit" === l) {
        var V = this.originalListNos.find((function(e) {
          return 1 == e.certType
        })) || null;
        V && (this.originaIsContainId = !0, this.originalBirthday = n.distillBirth(V.certNo))
      }
      this.error = {
        linkerName: null,
        englishXin: null,
        englishMing: null,
        birthday: null,
        sex: null,
        mobile: null,
        nation: null
      }, this.canSave = !1, this.deleteIdentity = !1, this._initListNos(), this._initError(), this._validCanSave(), this._initCount += 1
    }
    return t(h, [{
      key: "_substrChinaMobile",
      value: function() {
        var e = this.mobile,
          i = e || "";
        e && (i = e.substring(0, 3) + " " + e.substring(3, 7) + " " + e.substring(7)), this.displayMobile = i
      }
    }, {
      key: "_relationCertType",
      value: function() {
        var e = this || {},
          i = e.cert,
          t = e.source,
          r = i || {},
          s = r.certType,
          a = r.certNo,
          h = r.certActiveTime,
          o = n.certIdType.indexOf(+s) > -1;
        this.showBirthAndSex = !o, a && this._validCertNoError(), h && this._validCertActiveTimeError(), o && (this.birthday = n.distillBirth(a), this.sex = n.distillSex(a), t && (this.age = wx.tcDate(t.flyDate).diff(this.birthday, "year"))), this.isChineseNameRequired = l.indexOf(i.certType) > -1, this.isEnglishNameRequired = !(!n.certEnglishMap || !n.certEnglishMap[s]), this.showNameSwitch = [8, 17, 18].indexOf(+s) > -1, this.showNation = !!n.certNationMap[s]
      }
    }, {
      key: "_initListNos",
      value: function() {
        if (this.listNos && this.listNos.length || (this.listNos = [i({}, s)]), "add" == this.type) this.cert = i({}, s);
        else if (n.isEmptyCert(this.cert))
          if (n.isEmptyCert(this.currentCert)) {
            var e = this.listNos && this.listNos[0];
            this.cert = i({}, e)
          } else this.cert = i({}, this.currentCert);
        this._relationCertType()
      }
    }, {
      key: "_validNameComLengthByKey",
      value: function(e, i) {
        var t = this.limitRules && this.limitRules[e];
        return t && t.comlength && i.length > t.comlength ? t.comprompt : ""
      }
    }, {
      key: "_validRulesConcretename",
      value: function(e, i) {
        var t = (this.source || {}).passNameConfig;
        if (t) {
          var r = i ? t.chkAbleRules : t.chkUnableRules;
          if (r && r.concretename && r.concretename.length && r.prompt)
            for (var n = r.concretename, s = 0, a = n.length; a > s; s++)
              if (e.indexOf(n[s]) > -1) return r.prompt
        }
        return ""
      }
    }, {
      key: "_initError",
      value: function() {
        this._validNation(), this._validLinkerName(), this._validEnglishXin(), this._validEnglishMing(), this._validBirthday(), this._validSex(), this._initCertError(), this._validMobile()
      }
    }, {
      key: "_validCanSave",
      value: function() {
        this.canSave = this._validAllWrite() && this._validError()
      }
    }, {
      key: "_validAllWrite",
      value: function() {
        var e = this || {},
          i = e.source,
          t = e.cert,
          r = e.listNos,
          s = e.birthday,
          a = e.sex,
          l = e.mobile,
          h = e.nationalCode,
          o = e.nationality,
          u = e.linkerName,
          c = e.englishXin,
          d = e.englishMing,
          v = e.isChineseNameRequired,
          f = e.isEnglishNameRequired,
          g = n.certNationMap;
        return !(!(t && t.certNo && r && r.length) || n.certActiveMap && n.certActiveMap[t.certType] && (!t.certActiveTime || wx.tcDate(t.certActiveTime).diff(i.landDate, "day") <= 0) || !s || -1 == [0, 1].indexOf(+a) || !l && n.isMobileLimit(this, i) || !(!g[t.certType] || h && o) || v && !u || !(!f || c && d))
      }
    }, {
      key: "_validError",
      value: function() {
        var e = ["birthday", "mobile"];
        this.isEnglishNameRequired && e.push("englishXin", "englishMing"), this.isChineseNameRequired && e.push("linkerName");
        var i = !0,
          t = [],
          r = [],
          s = !0,
          a = !1,
          l = void 0;
        try {
          for (var h, o = e[Symbol.iterator](); !(s = (h = o.next()).done); s = !0) {
            var u = h.value,
              c = this.error[u];
            c && c.text && "weak" != c.type && (i = !1, t.push(c.text))
          }
        } catch (e) {
          a = !0, l = e
        } finally {
          try {
            !s && o.return && o.return()
          } finally {
            if (a) throw l
          }
        }
        var d = this.cert;
        return d && (d.certNoError && d.certNoError.text && "weak" != d.certNoError.type && (i = !1, r.push(d.certNoError.text)), d.certActiveTimeError && d.certActiveTimeError.text && "weak" != d.certActiveTimeError.type && (i = !1, r.push(d.certActiveTimeError.text))), this.wkInfo && !i && (t && t.length && n.wuKongEvent(this.wkInfo, {
          actionName: "个人信息提示",
          actionCode: this.wkInfo.subPageCode + "_14",
          extra: "提示信息:[" + t.join(",") + "]"
        }), r && r.length && n.wuKongEvent(this.wkInfo, {
          actionName: "证件信息提示",
          actionCode: this.wkInfo.subPageCode + "_18",
          extra: "提示信息:[" + r.join(",") + "]"
        })), i
      }
    }, {
      key: "_validNameRuleLength",
      value: function(e) {
        var i = e.limitKey,
          t = e.value,
          r = void 0 === t ? "" : t,
          n = e.selfErrKey,
          s = void 0 === n ? i : n,
          a = e.partnerErrKey,
          l = void 0 === a ? "" : a,
          h = this.limitRules && this.limitRules[i];
        if (h) {
          var o = [],
            u = null;
          if (h.minlength && (o.push(h.minprompt), r.length < h.minlength && (u = {
              text: h.minprompt
            })), h.maxlength && (o.push(h.maxprompt), r.length > h.maxlength && (u = {
              text: h.maxprompt
            })), u) return this.error[s] = u, {
            rule: h,
            isErr: !0
          };
          if (l) {
            var c = this.error[l];
            c && o.indexOf(c.text) > -1 && (this.error[l] = null)
          }
        }
        return this.error[s] = null, {
          rule: h,
          isErr: !1
        }
      }
    }, {
      key: "_validNation",
      value: function() {
        if (this.showNation) {
          if (!this.nationalCode || !this.nationality) {
            if (this._initCount) {
              var e = n.certNationMap;
              return this.error.nation = {
                text: this.cert && this.cert.certType ? "使用" + e[this.cert.certType] + "时，国籍必填" : "请选择国籍"
              }
            }
            return this.error.nation = null
          }
          this.cert && this.cert.certNo && this._validCertNoError()
        } else this.cert && (this.nationalCode && this.nationality || (7 == this.cert.certType ? (this.nationalCode = "TW", this.nationality = "中国台湾") : 12 == this.cert.certType && (this.nationalCode = "CN", this.nationality = "中国")));
        return this.error.nation = null
      }
    }, {
      key: "_validLinkerName",
      value: function() {
        var e = this.linkerName;
        if (!e) return this.error.linkerName = null;
        if (!this._validLinkerNameUncommonAndSpecialChar(e)) {
          var i = this._validRulesConcretename(e, !1);
          if (i) return this.linkerName = "", this.error.linkerName = {
            text: i
          };
          var t = this._validNameRuleLength({
              limitKey: "linkerName",
              value: e
            }),
            r = t.rule;
          if (!t.isErr) {
            if (!r) {
              if (e.length < 2) return this.error.linkerName = {
                text: "中文姓名不完整，请检查"
              };
              if (e.length > 14) return this.error.linkerName = {
                text: "中文姓名不能超过14个字，请检查"
              }
            }
            return this.error.linkerName = null
          }
        }
      }
    }, {
      key: "_validLinkerNameUncommonAndSpecialChar",
      value: function(e) {
        var i = "一-鿿㐀-䶿𠀀-𪛟𪜀-𫜿𫝀-𫠟𫠠-𬺯𬺰-𮯯𰀀-𱍏豈-﫿丽-𯨟",
          t = new RegExp("^[" + i + "]+$", "u"),
          n = new RegExp("[" + i + "]", "gu"),
          s = new RegExp("[" + i + "a-zA-Z]", "gu"),
          a = function(e) {
            return (e.match(n) || []).join("")
          };
        if (this.uncommonSwitch)
          if (this.uncommonTag) {
            if (!/^(?:[A-Za-z\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]|[\uD840-\uD868\uD86A-\uD879\uD880-\uD883][\uDC00-\uDFFF]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD87A[\uDC00-\uDFEF]|\uD87E[\uDC00-\uDE1F]|\uD884[\uDC00-\uDF4F])+$/.test(e)) return this.linkerName = function(e) {
              return (e.match(s) || []).join("")
            }(e), this.error.linkerName = {
              text: r[10001],
              fixed: !0
            };
            if (/^[\u4e00-\u9fa5]+$/g.test(e)) this.uncommonTag = !1;
            else if (!/^[\u4e00-\u9fa5]*[a-z]+$/gi.test(e)) return this.error.linkerName = {
              text: r[10005],
              type: "dialog"
            }
          } else {
            if (!t.test(e)) return this.linkerName = a(e), this.error.linkerName = {
              text: r[10001],
              fixed: !0
            };
            if (/(?:[\u3400-\u4DBF\uF900-\uFAFF]|[\uD840-\uD868\uD86A-\uD879\uD880-\uD883][\uDC00-\uDFFF]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD87A[\uDC00-\uDFEF]|\uD87E[\uDC00-\uDE1F]|\uD884[\uDC00-\uDF4F])/.test(e)) return this.uncommonTag = !0, this.error.linkerName = {
              text: r[10005],
              type: "dialog"
            }
          }
        else if (!t.test(e)) return this.linkerName = a(e), this.error.linkerName = {
          text: r[10001],
          fixed: !0
        }
      }
    }, {
      key: "_validEnglishXin",
      value: function() {
        var e = this.englishXin;
        if (!e) return this.error.englishXin = null;
        if (!/^[a-zA-Z]+$/.test(e)) return this.englishXin = e.replace(/[^a-zA-Z]/g, ""), this.error.englishXin = {
          text: "英文姓中不需特殊字符，已为您自动清除",
          fixed: !0
        };
        var i = this._validNameRuleLength({
            limitKey: "englishXin",
            value: e
          }),
          t = i.rule;
        if (!i.isErr) {
          if (!t && e.length > 26) return this.error.englishXin = {
            text: r[20006]
          };
          var n = this._validNameRuleLength({
              limitKey: "englishName",
              value: this.englishMing ? e + this.englishMing : e,
              selfErrKey: "englishXin",
              partnerErrKey: "englishMing"
            }),
            s = n.rule;
          if (!n.isErr && !s) {
            var a = this.englishMing ? this.englishMing.length : 0;
            return e.length + a > 26 ? this.error.englishXin = {
              text: r[20006]
            } : (this.error.englishMing && [r[20006], r[20005]].indexOf(this.error.englishMing.text) > -1 && (this.error.englishMing = null), this.error.englishXin = null)
          }
        }
      }
    }, {
      key: "_validEnglishMing",
      value: function() {
        var e = this.englishMing;
        if (!e) return this.error.englishMing = null;
        if (!/^[a-zA-Z]+$/.test(e)) return this.englishMing = e.replace(/[^a-zA-Z]/g, ""), this.error.englishMing = {
          text: "英文名中不需特殊字符，已为您自动清除",
          fixed: !0
        };
        var i = this._validNameRuleLength({
            limitKey: "englishMing",
            value: e
          }),
          t = i.rule;
        if (!i.isErr) {
          if (!t && e.length > 26) return this.error.englishMing = {
            text: r[20006]
          };
          var n = this._validNameRuleLength({
              limitKey: "englishName",
              value: this.englishXin ? e + this.englishXin : e,
              selfErrKey: "englishMing",
              partnerErrKey: "englishXin"
            }),
            s = n.rule;
          if (!n.isErr && !s) {
            var a = this.englishXin ? this.englishXin.length : 0;
            return e.length + a > 26 ? this.error.englishMing = {
              text: r[20006]
            } : (this.error.englishXin && [r[20006], r[20005]].indexOf(this.error.englishXin.text) > -1 && (this.error.englishXin = null), this.error.englishMing = null)
          }
        }
      }
    }, {
      key: "_initCertError",
      value: function() {
        this._validCertNoError(), this._validCertActiveTimeError()
      }
    }, {
      key: "_validCertNoError",
      value: function() {
        var t = this.cert || {},
          r = t.certType,
          n = t.certNo;
        if (this.cert.certNoError = this._validCertNo({
            certType: r,
            certNo: n,
            isSetBirhdaySex: !0
          }), n) {
          var s = this.listNos.filter((function(e) {
            return e && e.certType != r
          }));
          s.unshift(i({}, this.cert)), this.listNos = [].concat(e(s))
        }
      }
    }, {
      key: "_validCertActiveTimeError",
      value: function() {
        var t = this.cert || {},
          r = t.certActiveTime,
          n = t.certType;
        if (this.cert.certActiveTimeError = this._validCertActiveTime({
            certActiveTime: r,
            certType: n
          }), r) {
          var s = this.listNos.filter((function(e) {
            return e && e.certType != n
          }));
          s.unshift(i({}, this.cert)), this.listNos = [].concat(e(s))
        }
      }
    }, {
      key: "_validCertNo",
      value: function(e) {
        var i = e.certNo,
          t = e.certType,
          s = e.isSetBirhdaySex,
          a = void 0 !== s && s;
        if (!i) return this._initCount ? {
          text: "请填写证件号码"
        } : null;
        var l = this.source || {};
        t = +t;
        var h = l && l.certLimitConfig;
        if (h && h.available) {
          var o = h.available;
          if (o[t]) {
            var u = o[t].lengthLimit;
            if (u && (u.start && i.length < u.start || u.end && i.length > u.end)) return {
              text: "证件号码长度不满足要求，请检查"
            }
          }
        }
        var c = n.certIdType;
        if (c.indexOf(t) > -1) {
          if ([17, 18].indexOf(t) > -1) {
            var d = /^8[12]/;
            if (18 == t && (d = /^83/), !d.test(i)) return {
              text: r[50001]
            }
          }
          if (c.indexOf(t) > -1 && !n.isIDCard(i)) return {
            text: r[50001]
          };
          if ([1, 12].indexOf(t) > -1 && /^8[123]|^9/.test(i)) return {
            text: "证件号非" + (1 == t ? "身份证" : "户口簿") + "号码，请修改证件号或证件类型"
          };
          var v = n.distillBirth(i),
            f = n.distillSex(i),
            g = l && l.flyDate || wx.tcDate();
          a && (this.birthday = v, this.sex = f, this.age = wx.tcDate(g).diff(v, "year"), this.linkerType = n.getPassengerType(g, v, this.linkerType)), this.error && (this.error.birthday = null)
        } else if (13 == t) {
          if (!n.isChinaGreenCard(i)) return {
            text: r[50001]
          };
          if (2 == n.isChinaGreenCard(i)) {
            var y = n.distillBirth(i) || "";
            this.birthday != y ? this.error.birthday = {
              text: "出生日期和证件号里的不一致，请检查并修改"
            } : this.error.birthday && "出生日期和证件号里的不一致，请检查并修改" == this.error.birthday.text && (this.error.birthday = {
              text: ""
            })
          }
        } else if ([2, 7, 5, 11, 8, 6, 9].indexOf(t) > -1) {
          var m = "",
            p = "";
          if (8 == t ? m = /^[A-Za-z0-9]{15,18}$/ : 2 == t && "CN" == this.nationalCode ? (m = /^[a-zA-Z]{2}\d{7}$|^[a-zA-Z]\d{8}$/, p = "中国大陆护照号长度为9位，前1-2位为英文字母，后7-8位为数字，请检查") : (m = /^[A-Za-z0-9]{5,15}$/, 6 == t ? p = "港澳通行证长度为5-15位的数字和英文字母组合，请检查" : 7 == t ? p = "台胞证长度为5-15位的数字和英文字母组合，请检查" : 9 == t && (p = "台湾通行证长度为5-15位的数字和英文字母组合，请检查")), !m.test(i)) return {
            text: p || r[50001]
          };
          if (8 == t && n.isIDCard(i)) return {
            text: "证件号码符合身份证规范，请更换证件类型为身份证或检查证件号码"
          }
        }
        return null
      }
    }, {
      key: "_validCertActiveTime",
      value: function(e) {
        var i = e.certActiveTime,
          t = e.certType,
          r = this.source,
          s = r && r.landDate || wx.tcDate();
        if (n.certActiveMap && n.certActiveMap[t]) {
          if (this._initCount && !i) return {
            text: "请选择证件有效期"
          };
          if (0 >= wx.tcDate(i).diff(s, "day")) return {
            text: "证件有效期过期，请检查"
          }
        }
        return null
      }
    }, {
      key: "_validBirthday",
      value: function() {
        var e = this.birthday;
        if (!e) return this._initCount ? this.error.birthday = {
          text: "请选择出生日期"
        } : this.error.birthday = null;
        var i = (this.source || {}).flyDate;
        this.linkerType = n.getPassengerType(i, this.birthday, this.linkerType), i && (this.age = wx.tcDate(i).diff(this.birthday, "year"));
        var t = this.cert || {},
          r = t.certType,
          s = t.certNo;
        if (s && 13 == r && 2 == n.isChinaGreenCard(s) && e != (n.distillBirth(s) || "")) return this.error.birthday = {
          text: "出生日期和证件号里的不一致，请检查并修改"
        };
        return this.error.birthday = null
      }
    }, {
      key: "_validSex",
      value: function() {
        var e = this.sex;
        return [0, 1, "1", "0"].includes(e) ? this.error.sex = null : this._initCount ? this.error.sex = {
          text: "请选择性别"
        } : this.error.sex = null
      }
    }, {
      key: "_validMobile",
      value: function() {
        var e = this.mobile;
        return e ? n.isChineseMainlandMobile(e) ? (this._substrChinaMobile(), this.error.mobile = null) : this.error.mobile = {
          text: "手机号格式有误"
        } : n.isMobileLimit(this, this.source) && this._initCount ? this.error.mobile = {
          text: "航司规定，乘机人需提供手机号码"
        } : this.error.mobile = null
      }
    }, {
      key: "_getPassengerName",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this,
          i = {},
          t = e.error || {};
        return i.linkerName = e.linkerName || "", !e.englishXin || !e.englishMing || !e.isEnglishNameRequired && ("edit" != e.type || t.englishXin && t.englishXin.text || t.englishMing && t.englishMing.text) || (i.englishXin = e.englishXin || "", i.englishMing = e.englishMing || ""), "edit" == e.type && (t.linkerName && t.linkerName.text && (i.linkerName = ""), (!e.englishXin || !e.englishMing || t.englishXin && t.englishXin.text || t.englishMing && t.englishMing.text) && (i.englishXin = "", i.englishMing = "")), i
      }
    }, {
      key: "_filterListNos",
      value: function() {
        var e = n.certIdType,
          i = this.source,
          t = this._getSubmitListNos(),
          r = t.list,
          s = t.hideList,
          a = this || {},
          l = a.birthday,
          h = a.sex,
          o = i && i.flyDate && l && wx.tcDate(i.flyDate).diff(l, "year") || -1,
          u = this.cert && +this.cert.certType,
          c = [];
        if (r.length) {
          var d = r.filter((function(i) {
            return i && e.indexOf(+i.certType) > -1
          }));
          d.length && (c = d.map((function(e) {
            var t = e || {},
              r = t.certType,
              s = t.certNo,
              a = n.distillBirth(s),
              l = n.distillSex(s),
              h = wx.tcDate(i.flyDate).diff(a, "year");
            return {
              certType: r,
              birthday: a,
              sex: l,
              age: h,
              key: "" + a + l + h
            }
          })))
        }
        if (c && c.length) {
          var v = e.indexOf(u) > -1 ? c.find((function(e) {
            return e.certType == u
          })) : c[0];
          v && (l = v.birthday, o = v.age, h = v.sex), c = c.filter((function(e) {
            return e && v && e.key === v.key
          })), r = r.filter((function(i) {
            var t = i && i.certType;
            return -1 == e.indexOf(t) || c.find((function(e) {
              return e && e.certType == t
            }))
          }))
        }
        return {
          listNos: r = this._sortListNosEdit(r),
          hideList: s,
          sex: +h,
          birthday: l,
          age: o
        }
      }
    }, {
      key: "_sortListNosEdit",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          i = n.inlandCertEnum;
        return e.sort((function(e, t) {
          return i[e.certType] - i[t.certType]
        }))
      }
    }, {
      key: "_getSubmitListNos",
      value: function() {
        var e = this.listNos,
          i = this.source,
          t = [];
        if (e && e.length)
          for (var r = 0; r < e.length; r++) {
            var s = e[r] || {},
              l = s.certType,
              h = s.certNo,
              o = s.certActiveTime,
              u = s.certName;
            if (h && (o && !(wx.tcDate(o).diff(i.landDate, "day") <= 0) || !n.certActiveMap || !n.certActiveMap[l]))
              if (!this._validCertNo({
                  certType: l,
                  certNo: h,
                  isSetBirhdaySex: !1
                })) {
                var c = this._validCertActiveTime({
                  certActiveTime: o,
                  certType: l
                });
                c && "weak" !== c.type || (o && wx.tcDate(o).diff(new Date, "millisecond") <= 0 && (o = null), t.push({
                  certType: l,
                  certNo: h,
                  certActiveTime: o,
                  certName: u
                }))
              }
          }
        var d = this.originalListNos || [],
          v = [];
        if (d.length)
          for (var f = function(e) {
              var i = d[e] || {},
                r = i.certType,
                n = i.certNo,
                s = i.certActiveTime,
                l = i.certName;
              return n ? t.find((function(e) {
                return e.certType == r
              })) || a.find((function(e) {
                return e == r
              })) ? "continue" : (s && wx.tcDate(s).diff(new Date, "millisecond") <= 0 && (s = null), void v.push({
                certType: r,
                certNo: n,
                certActiveTime: s,
                certName: l
              })) : "continue"
            }, g = 0; g < d.length; g++) f(g);
        return {
          list: t,
          hideList: v
        }
      }
    }]), h
  }();
exports.default = h;