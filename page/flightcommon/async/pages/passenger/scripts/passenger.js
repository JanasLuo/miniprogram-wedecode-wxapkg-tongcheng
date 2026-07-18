require("../../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = Object.assign || function(e) {
    for (var i = 1; i < arguments.length; i++) {
      var t = arguments[i];
      for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r])
    }
    return e
  },
  i = function() {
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
  t = require("./errEnum.js"),
  r = require("./utils"),
  n = {
    certType: 2,
    certName: "护照",
    certNo: "",
    certActiveTime: null
  },
  s = {
    certType: 1,
    certName: "身份证",
    certNo: "",
    certActiveTime: null
  },
  a = ["MULTI", "OJMULTI", "ISUNION"],
  l = [2, 5, 6, 7, 8, 9],
  o = [1, 2, 5, 6, 7, 8, 9, 11, 12, 13, 17, 18],
  h = [].concat(l),
  u = function() {
    function u(e) {
      var i = e.source,
        t = void 0 === i ? {} : i,
        r = e.wkInfo,
        n = void 0 === r ? {} : r,
        s = e.type,
        c = void 0 === s ? "add" : s,
        v = e.id,
        d = void 0 === v ? "" : v,
        f = e.sex,
        g = void 0 === f ? -1 : f,
        m = e.birthday,
        y = void 0 === m ? "" : m,
        N = e.age,
        p = void 0 === N ? null : N,
        x = e.linkerType,
        C = void 0 === x ? 1 : x,
        b = e.tags,
        k = void 0 === b ? [] : b,
        T = e.isArriveTibet,
        _ = void 0 !== T && T,
        M = e.showTransferPinyin,
        A = void 0 !== M && M,
        E = e.mobile,
        L = void 0 === E ? "" : E,
        w = e.overSeasMobilephone,
        O = void 0 === w ? "" : w,
        S = e.mobileAreaCountry,
        X = void 0 === S ? "中国" : S,
        R = e.mobileAreaCode,
        D = void 0 === R ? "+86" : R,
        F = e.nationality,
        I = void 0 === F ? "" : F,
        K = e.nationalCode,
        $ = void 0 === K ? "" : K,
        P = e.uncommonSwitch,
        Z = void 0 !== P && P,
        z = e.uncommonTag,
        H = void 0 !== z && z,
        q = e.linkerName,
        j = void 0 === q ? "" : q,
        B = e.englishXin,
        U = void 0 === B ? "" : B,
        J = e.englishMing,
        G = void 0 === J ? "" : J,
        W = e.listNos,
        Q = void 0 === W ? [] : W;
      (function(e, i) {
        if (!(e instanceof i)) throw new TypeError("Cannot call a class as a function")
      })(this, u), this.preOrderSwitcherState = !1, this._initCount = 0, this.source = t || {}, this.wkInfo = n || {}, this.type = c, this.nationality = I || "", this.nationalCode = $ || "", $ && I || (this.nationalCode = "", this.nationality = ""), this.id = d || "", this.sex = g, this.originalSex = g || "", this.birthday = y || "", this.originalBirthday = y || "", this.age = p || -1, this.linkerType = C || 1, this.tags = k || [], this.mobile = L || "", this.overSeasMobilephone = O || "", this.mobileAreaCountry = X || "", this.mobileAreaCode = D || "", this.displayMobile = "", this._substrChinaMobile();
      var V = {};
      (t && t.passNameConfig && t.passNameConfig.limitRules || []).forEach((function(e) {
        V[e.nametype] = e
      })), this.limitRules = V, this.linkerName = j || "", this.englishXin = U || "", this.englishMing = G || "", this.uncommonSwitch = Z, this.uncommonTag = H, h = t && a.indexOf(t.travelType) > -1 ? [].concat(o) : [].concat(l), this.listNos = JSON.parse(JSON.stringify(Q)) || [], this.originalListNos = JSON.parse(JSON.stringify(Q)) || [], this.deleteIdentity = !1, this.isChineseNameRequired = "CN" == $, this.currentListNos = [], this._initCurrentListNos(), this.isArriveTibet = _, this.showTransferPinyin = A, this.error = {
        linkerName: null,
        englishXin: null,
        englishMing: null,
        birthday: null,
        sex: null,
        mobile: null,
        nation: null
      }, this.canSave = !1, this._initError(), this._validCanSave(), this._initCount += 1
    }
    return i(u, [{
      key: "_substrChinaMobile",
      value: function() {
        var e = this.overSeasMobilephone,
          i = e || "";
        "+86" == this.mobileAreaCode && e && (i = e.substring(0, 3) + " " + e.substring(3, 7) + " " + e.substring(7)), this.displayMobile = i
      }
    }, {
      key: "_initCurrentListNos",
      value: function() {
        var i = [],
          t = (this.source || {}).scope;
        this.listNos && this.listNos.length && this.listNos.forEach((function(t) {
          h.indexOf(t.certType) > -1 && i.push(e({}, t))
        })), i.length || (0 == t ? i.push(e({}, s)) : i.push(e({}, n)));
        var a = !0,
          l = !1,
          o = void 0;
        try {
          for (var u, c = i[Symbol.iterator](); !(a = (u = c.next()).done); a = !0) {
            var v = u.value;
            if (r.certLinkerNameMap[v.certType]) {
              this.isChineseNameRequired = !0;
              break
            }
          }
        } catch (e) {
          l = !0, o = e
        } finally {
          try {
            !a && c.return && c.return()
          } finally {
            if (l) throw o
          }
        }
        this.currentListNos = [].concat(i)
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
        this._validNation(), this._validLinkerName(), this._validEnglishXin(), this._validEnglishMing(), this._validBirthday(), this._validSex(), this._initListNosError(), this._validMobile()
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
          t = e.currentListNos,
          n = e.birthday,
          s = e.sex,
          l = e.overSeasMobilephone,
          o = e.isChineseNameRequired,
          h = e.linkerName,
          u = e.englishXin,
          c = e.englishMing,
          v = e.nationalCode,
          d = e.nationality;
        return !(!i || !t || !t.length || t.find((function(e) {
          return !e.certNo || r.certActiveMap[e.certType] && (!e.certActiveTime || wx.tcDate(e.certActiveTime).diff(i.landDate, "day") <= 0)
        })) || !n || -1 == [0, 1].indexOf(+s) || !l && r.isMobileLimit(this, i) || i && a.indexOf(i.travelType) > -1 && o && !h || !u || !c || !v || !d)
      }
    }, {
      key: "_validError",
      value: function() {
        var e = ["nation", "englishXin", "englishMing", "birthday", "sex", "mobile"],
          i = (this || {}).source;
        i && a.indexOf(i.travelType) > -1 && this.isChineseNameRequired && e.push("linkerName");
        var t = !0,
          n = [],
          s = [],
          l = !0,
          o = !1,
          h = void 0;
        try {
          for (var u, c = e[Symbol.iterator](); !(l = (u = c.next()).done); l = !0) {
            var v = u.value,
              d = this.error[v];
            d && d.text && "weak" != d.type && (t = !1, n.push(d.text))
          }
        } catch (e) {
          o = !0, h = e
        } finally {
          try {
            !l && c.return && c.return()
          } finally {
            if (o) throw h
          }
        }
        var f = this.currentListNos;
        if (f && f.length) {
          var g = !0,
            m = !1,
            y = void 0;
          try {
            for (var N, p = f[Symbol.iterator](); !(g = (N = p.next()).done); g = !0) {
              var x = N.value;
              x.certNoError && x.certNoError.text && "weak" != x.certNoError.type && (t = !1, s.push(x.certNoError.text)), x.certActiveTimeError && x.certActiveTimeError.text && "weak" != x.certActiveTimeError.type && (t = !1, s.push(x.certActiveTimeError.text))
            }
          } catch (e) {
            m = !0, y = e
          } finally {
            try {
              !g && p.return && p.return()
            } finally {
              if (m) throw y
            }
          }
        }
        return this.wkInfo && !t && (n && n.length && r.wuKongEvent(this.wkInfo, {
          actionName: "个人信息提示",
          actionCode: this.wkInfo.subPageCode + "_14",
          extra: "提示信息:[" + n.join(",") + "]"
        }), s && s.length && r.wuKongEvent(this.wkInfo, {
          actionName: "证件信息提示",
          actionCode: this.wkInfo.subPageCode + "_18",
          extra: "提示信息:[" + s.join(",") + "]"
        })), t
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
          o = this.limitRules && this.limitRules[i];
        if (o) {
          var h = [],
            u = null;
          if (o.minlength && (h.push(o.minprompt), r.length < o.minlength && (u = {
              text: o.minprompt
            })), o.maxlength && (h.push(o.maxprompt), r.length > o.maxlength && (u = {
              text: o.maxprompt
            })), u) return this.error[s] = u, {
            rule: o,
            isErr: !0
          };
          if (l) {
            var c = this.error[l];
            c && h.indexOf(c.text) > -1 && (this.error[l] = null)
          }
        }
        return this.error[s] = null, {
          rule: o,
          isErr: !1
        }
      }
    }, {
      key: "_validNation",
      value: function() {
        return this.showTransferPinyin = !this.nationalCode || "CN" == this.nationalCode, this.nationalCode && this.nationality ? (this.currentListNos && this.currentListNos.length && this.currentListNos.find((function(e) {
          return e.certNo
        })) && this._validListNosCertNoError(), this.error.nation = null) : this._initCount ? this.error.nation = {
          text: "请选择国籍"
        } : this.error.nation = null
      }
    }, {
      key: "_validLinkerName",
      value: function() {
        var e = this.linkerName,
          i = (this || {}).source;
        if (!e) return i && a.indexOf(i.travelType) > -1 && this.isChineseNameRequired && this._initCount ? this.error.linkerName = {
          text: "请输入中文名"
        } : this.error.linkerName = null;
        if (!this._validLinkerNameUncommonAndSpecialChar(e)) {
          var t = this._validRulesConcretename(e, !1);
          if (t) return this.linkerName = "", this.error.linkerName = {
            text: t
          };
          var r = this._validNameRuleLength({
              limitKey: "linkerName",
              value: e
            }),
            n = r.rule;
          if (!r.isErr) {
            if (!n) {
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
        if (this.uncommonSwitch)
          if (this.uncommonTag) {
            var i = /[^\u3400-\u9FFFa-zA-Z]/g;
            if (i.test(e)) return this.linkerName = e.replace(i, ""), this.error.linkerName = {
              text: t[10001],
              fixed: !0
            };
            if (/^[\u4e00-\u9fa5]+$/g.test(e)) this.uncommonTag = !1;
            else if (!/^[\u4e00-\u9fa5]*[a-z]+$/gi.test(e)) return this.error.linkerName = {
              text: t[10005],
              type: "dialog"
            }
          } else {
            var r = /[^\u3400-\u9FFF]/g;
            if (r.test(e)) return this.linkerName = e.replace(r, ""), this.error.linkerName = {
              text: t[10001],
              fixed: !0
            };
            if (/[^\u4e00-\u9fa5]/g.test(e)) return this.uncommonTag = !0, this.error.linkerName = {
              text: t[10005],
              type: "dialog"
            }
          }
        else {
          var n = /[^\u3400-\u9FFF]/g;
          if (n.test(e)) return this.linkerName = e.replace(n, ""), this.error.linkerName = {
            text: t[10001],
            fixed: !0
          }
        }
      }
    }, {
      key: "_validEnglishXin",
      value: function() {
        var e = this.englishXin;
        if (!e) return !this._initCount || this.preOrderSwitcherState && "CN" == this.nationalCode && this.linkerName ? this.error.englishXin = null : this.error.englishXin = {
          text: "请输入英文姓"
        };
        if (!/^[a-zA-Z]+$/.test(e)) return this.englishXin = e.replace(/[^a-zA-Z]/g, ""), this.error.englishXin = {
          text: "英文姓中不需特殊字符，已为您自动清除",
          fixed: !0
        };
        var i = this._validNameRuleLength({
            limitKey: "englishXin",
            value: e
          }),
          r = i.rule;
        if (!i.isErr) {
          if (!r && e.length > 26) return this.error.englishXin = {
            text: t[20006]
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
              text: t[20006]
            } : (this.error.englishMing && [t[20006], t[20005]].indexOf(this.error.englishMing.text) > -1 && (this.error.englishMing = null), this.error.englishXin = null)
          }
        }
      }
    }, {
      key: "_validEnglishMing",
      value: function() {
        var e = this.englishMing;
        if (!e) return !this._initCount || this.preOrderSwitcherState && "CN" == this.nationalCode && this.linkerName && !this.englishXin ? this.error.englishMing = null : this.error.englishMing = {
          text: "请输入英文名"
        };
        if (!/^[a-zA-Z\s]+$/.test(e)) return this.englishMing = e.replace(/[^a-zA-Z\s]/g, ""), /[^\u200B\uFEFF\u200C\u200D]/g.test(e) && (this.englishMing = e.replace(/[^\u200B\uFEFF\u200C\u200D]/g, "")), this.error.englishMing = {
          text: "英文名中不需特殊字符，已为您自动清除",
          fixed: !0
        };
        var i = this._validNameRuleLength({
            limitKey: "englishMing",
            value: e
          }),
          r = i.rule;
        if (!i.isErr) {
          if (!r && e.length > 26) return this.error.englishMing = {
            text: t[20006]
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
              text: t[20006]
            } : (this.error.englishXin && [t[20006], t[20005]].indexOf(this.error.englishXin.text) > -1 && (this.error.englishXin = null), this.error.englishMing = null)
          }
        }
      }
    }, {
      key: "_initListNosError",
      value: function() {
        var e = this;
        this.currentListNos.forEach((function(i) {
          var t = i || {},
            r = t.certType,
            n = t.certNo,
            s = t.certActiveTime;
          i.certNoError = e._validCertNo({
            certType: r,
            certNo: n
          }), i.certActiveTimeError = e._valideCertActiveTime({
            certActiveTime: s,
            cert: i
          })
        }))
      }
    }, {
      key: "_validListNosCertNoError",
      value: function(e) {
        var i = this;
        this.currentListNos.forEach((function(t) {
          var r = t || {},
            n = r.certType,
            s = r.certNo;
          e ? e == n && (t.certNoError = i._validCertNo({
            certType: n,
            certNo: s
          })) : t.certNoError = i._validCertNo({
            certType: n,
            certNo: s
          })
        }))
      }
    }, {
      key: "_validListNosCertActiveTimeError",
      value: function(e) {
        var i = this;
        this.currentListNos.forEach((function(t) {
          var r = t || {},
            n = r.certActiveTime,
            s = r.certType;
          e ? e == s && (t.certActiveTimeError = i._valideCertActiveTime({
            certActiveTime: n,
            cert: t
          })) : t.certActiveTimeError = i._valideCertActiveTime({
            certActiveTime: n,
            cert: t
          })
        }))
      }
    }, {
      key: "_validCertNo",
      value: function(e) {
        var i = e.certNo,
          n = e.certType,
          s = "";
        if (!i) return this._initCount ? {
          text: "请填写证件号码"
        } : null;
        var a = this.source || {};
        n = +n;
        var l = a && a.certLimitConfig;
        if (l && l.available) {
          var o = l.available;
          if (o[n]) {
            var u = o[n].lengthLimit;
            if (u && (u.start && i.length < u.start || u.end && i.length > u.end)) return {
              text: "证件号码长度不满足要求，请检查"
            }
          }
        }
        if (h.indexOf(n) > -1) {
          if (5 == n && !r.isHomecomingCert(i)) {
            var c = i.substring(1);
            if (-1 == [9, 11].indexOf(i.length)) return "回乡证号码长度为9位或11位", /^\d+$/.test(c) || "，第2-11位为数字", -1 == ["M", "H"].indexOf(i[0]) && "，首字母为H或M", {
              text: "回乡证号码长度为9位或11位，字母H或M+数字，请检查"
            };
            if (!/^\d+$/.test(c)) return "回乡证第2-11位为数字", -1 == ["M", "H"].indexOf(i[0]) && "，首字母为H或M", {
              text: "回乡证号码长度为9位或11位，字母H或M+数字，请检查"
            };
            if (-1 == ["M", "H"].indexOf(i[0])) return "回乡证首字母为H或M", {
              text: "回乡证号码长度为9位或11位，字母H或M+数字，请检查"
            }
          }
          var v = this._handlePassportFirstCharErr({
            certNo: i,
            certType: n
          });
          if (v) return {
            text: v
          };
          var d = r.certIdType;
          if (d.indexOf(n) > -1) {
            if ([17, 18].indexOf(n) > -1) {
              var f = /^8[12]/;
              if (18 == n && (f = /^83/), !f.test(i)) return {
                text: t[50001]
              }
            }
            if (d.indexOf(n) > -1 && !r.isIDCard(i)) return {
              text: t[50001]
            };
            if ([1, 12].indexOf(n) > -1 && /^8[123]|^9/.test(i)) return {
              text: "证件号非" + (1 == n ? "身份证" : "户口簿") + "号码，请修改证件号或证件类型"
            };
            this.error && (this.error.birthday = null)
          } else if (13 == n) {
            if (!r.isChinaGreenCard(i)) return {
              text: t[50001]
            };
            if (2 == r.isChinaGreenCard(i)) {
              var g = r.distillBirth(i) || "";
              this.birthday != g ? this.error.birthday = {
                text: "出生日期和证件号里的不一致，请检查并修改"
              } : this.error.birthday && "出生日期和证件号里的不一致，请检查并修改" == this.error.birthday.text && (this.error.birthday = {
                text: ""
              })
            }
          } else {
            var m = /^[A-Za-z0-9]{5,15}$/;
            if (8 == n) {
              if (m = /^[A-Za-z0-9]{5,18}$/, r.isIDCard(i)) return {
                text: "证件号码符合身份证规范，请更换证件类型为身份证或检查证件号码"
              }
            } else 2 == n && "CN" == this.nationalCode ? (m = /^[a-zA-Z]{2}\d{7}$|^[a-zA-Z]\d{8}$/, s = "中国大陆护照号长度为9位，前1-2位为英文字母，后7-8位为数字，请检查") : 6 == n ? (m = /^[A-Z]{2}\d{7}$|^[A-Z]\d{8}$/, s = "港澳通行证号码长度为9位，前1-2位为英文字母，后7-8位为数字，请检查") : 9 == n ? (m = /^[A-Z]\d{8}$/, s = "台湾通行证号码长度为9位，首英文字母+8位数字，请检查") : 7 == n && (m = /^\d{8}$/, s = "台胞证号码为8位数字，请检查");
            if (!m.test(i)) return {
              text: s || t[50001]
            }
          }
        }
        return null
      }
    }, {
      key: "_handlePassportFirstCharErr",
      value: function(e) {
        var i = e.certNo,
          r = e.certType,
          n = "",
          s = this.source || {},
          a = s.marketing,
          l = s.nationCertCharRule,
          o = this.nationalCode,
          h = o && l && l[o] || [];
        if (i && 2 == r && h && h.length && a && a.productCode) {
          var u = i.charAt(0),
            c = !0,
            v = !1,
            d = void 0;
          try {
            for (var f, g = h[Symbol.iterator](); !(c = (f = g.next()).done); c = !0) {
              var m = f.value;
              m.productCode && m.productCode.length && m.char && m.char.length && m.productCode.includes(a.productCode) && m.char.includes(u) && (n = t[50001])
            }
          } catch (e) {
            v = !0, d = e
          } finally {
            try {
              !c && g.return && g.return()
            } finally {
              if (v) throw d
            }
          }
        }
        return n
      }
    }, {
      key: "_valideCertActiveTime",
      value: function(e) {
        var i = e.certActiveTime,
          t = e.cert;
        if (!t || !r.certActiveMap[t.certType]) return null;
        if (!i) return this._initCount ? {
          text: "请选择证件有效期"
        } : null;
        var n = this.source,
          s = n && n.landDate || wx.tcDate();
        return 0 >= wx.tcDate(i).diff(s, "day") ? {
          text: "证件有效期过期，请检查"
        } : null
      }
    }, {
      key: "_validBirthday",
      value: function() {
        if (!this.birthday) return this._initCount ? this.error.birthday = {
          text: "请选择出生日期"
        } : this.error.birthday = null;
        var e = (this.source || {}).flyDate;
        return this.linkerType = r.getPassengerType(e, this.birthday, this.linkerType), e && (this.age = wx.tcDate(e).diff(this.birthday, "year"), this.less14 = wx.tcDate(e).diff(this.birthday, "day") < 14, this.over90 = this.age >= 90), this.error.birthday = null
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
        var e = this.overSeasMobilephone;
        if (!e) return r.isMobileLimit(this, this.source) && this._initCount ? this.error.mobile = {
          text: "航司规定，乘机人需提供手机号码"
        } : this.error.mobile = null;
        if ("+86" == this.mobileAreaCode) {
          if (!r.isChineseMainlandMobile(e)) return this.error.mobile = {
            text: "手机号格式有误"
          }
        } else if (!r.isOverSeasMobile(e)) return this.error.mobile = {
          text: "手机号格式有误"
        };
        return this._substrChinaMobile(), this.error.mobile = null
      }
    }, {
      key: "_getPassengerName",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this,
          i = {},
          t = e.error || {},
          r = this || {},
          n = r.source;
        return (e.showTransferPinyin || n && a.indexOf(n.travelType) > -1 && e.isChineseNameRequired || "edit" == e.type && (!t.linkerName || !t.linkerName.text)) && (i.linkerName = e.linkerName || ""), i.englishXin = e.englishXin || "", i.englishMing = e.englishMing || "", "edit" == e.type && (t.linkerName && t.linkerName.text && (i.linkerName = ""), (!e.englishXin || !e.englishMing || t.englishXin && t.englishXin.text || t.englishMing && t.englishMing.text) && (i.englishXin = "", i.englishMing = "")), i
      }
    }, {
      key: "_filterListNos",
      value: function() {
        var e = this.source,
          i = this._getSubmitListNos(),
          t = i.list,
          r = i.hideList,
          n = this || {},
          s = n.birthday,
          a = n.sex,
          l = e && e.flyDate && s && wx.tcDate(e.flyDate).diff(s, "year") || -1;
        return {
          listNos: t = this._sortListNosEdit(t),
          hideList: r,
          sex: +a,
          birthday: s,
          age: l
        }
      }
    }, {
      key: "_sortListNosEdit",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          i = r.interCertEnum;
        return e.sort((function(e, t) {
          return i[e.certType] - i[t.certType]
        }))
      }
    }, {
      key: "_getSubmitListNos",
      value: function() {
        var e = this.currentListNos,
          i = this.source,
          t = [];
        if (e && e.length)
          for (var n = 0; n < e.length; n++) {
            var s = e[n],
              a = s || {},
              l = a.certType,
              o = a.certNo,
              u = a.certActiveTime,
              c = a.certName;
            if (o && (!r.certActiveMap[l] || u && !(wx.tcDate(u).diff(i.landDate, "day") <= 0)))
              if (!this._validCertNo({
                  certType: l,
                  certNo: o
                })) {
                var v = this._valideCertActiveTime({
                  certActiveTime: u,
                  cert: s
                });
                v && "weak" !== v.type || (u && wx.tcDate(u).diff(new Date, "millisecond") <= 0 && (u = null), t.push({
                  certType: l,
                  certNo: o,
                  certActiveTime: u,
                  certName: c
                }))
              }
          }
        var d = this.originalListNos || [],
          f = [];
        if (d.length)
          for (var g = function(e) {
              var i = d[e] || {},
                r = i.certType,
                n = i.certNo,
                s = i.certActiveTime,
                a = i.certName;
              return n ? t.find((function(e) {
                return e.certType == r
              })) || h.find((function(e) {
                return e == r
              })) ? "continue" : (s && wx.tcDate(s).diff(new Date, "millisecond") <= 0 && (s = null), void f.push({
                certType: r,
                certNo: n,
                certActiveTime: s,
                certName: a
              })) : "continue"
            }, m = 0; m < d.length; m++) g(m);
        return {
          list: t,
          hideList: f
        }
      }
    }]), u
  }();
exports.default = u;