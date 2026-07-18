var e = require("../../../../wk/index").WuKongJS,
  r = require("../../common/scripts/passengerBaseUtils"),
  t = Object.assign({}, r, {
    certActiveMap: {
      2: "护照",
      5: "回乡证",
      6: "港澳通行证",
      7: "台胞证",
      8: "其他",
      9: "台湾通行证",
      13: "外国人永久居留身份证",
      17: "港澳居民居住证",
      18: "台湾居民居住证"
    },
    certEnglishMap: {
      2: "护照",
      5: "回乡证",
      6: "港澳通行证",
      7: "台胞证",
      8: "其他",
      9: "台湾通行证",
      11: "出生证明",
      12: "户口簿",
      13: "外国人永久居留身份证"
    },
    certLinkerNameMap: {
      1: "身份证",
      11: "出生证明",
      12: "户口簿",
      17: "港澳居民居住证",
      18: "台湾居民居住证"
    },
    certSexBirthMap: {
      2: "护照",
      5: "回乡证",
      6: "港澳通行证",
      7: "台胞证",
      8: "其他",
      9: "台湾通行证",
      11: "出生证明",
      13: "外国人永久居留身份证"
    },
    certNationMap: {
      2: "护照",
      5: "回乡证",
      6: "港澳通行证",
      7: "台胞证",
      8: "其他",
      9: "台湾通行证",
      11: "出生证明",
      12: "户口簿",
      13: "外国人永久居留身份证"
    },
    wuKongEvent: function() {
      var r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          projectId: "2",
          projectName: "国际机票",
          rootPageCode: "",
          rootPageName: "book2",
          subPageCode: "1_101",
          subPageName: "",
          traceId: "",
          pageUrl: "",
          actionName: "",
          actionCode: "",
          extra: ""
        },
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      e && e.sendEvent2 && e.sendEvent2(Object.assign({}, r, t))
    },
    getPassengerType: function(e, r, t) {
      if (!e || !r) return [1, 2].indexOf(+t) > -1 ? +t + 1 : 1;
      var n = wx.tcDate(e).diff(r, "year");
      return n >= 12 ? 1 : n >= 2 ? 2 : 3
    },
    interCertEnum: {
      2: 1,
      6: 2,
      9: 3,
      7: 4,
      5: 5
    },
    sortCertis: function(e) {
      if (!e || !e.length) return [];
      var r = this.interCertEnum;
      return e.sort((function(e, t) {
        var n = r[e.certType] || 100,
          i = r[t.certType] || 100;
        return e.recommend && (n = 0), t.recommend && (i = 0), n - i
      }))
    },
    validNameComLengthByKey: function(e, r) {
      return e && e.comlength && r.length > e.comlength ? e.comprompt : ""
    },
    certActiveTimeExpiredHandle: function(e) {
      var r = e.source,
        t = void 0 === r ? null : r,
        n = e.pass,
        i = void 0 === n ? null : n,
        a = e.cert,
        o = void 0 === a ? null : a;
      if (o && t && i) {
        var c = t.landDate;
        if (o.certActiveTime && c && (o.remainingMonth = wx.tcDate(o.certActiveTime).diff(c, "month"), o.remainingDay = wx.tcDate(o.certActiveTime).diff(c, "day")), o.certExpired = 0, o.certExpiredText = "", o.certExpiredForce = 0, !o.certActiveTime) return o.usable = !1, o.certExpired = 1, o;
        if (!o.remainingDay || o.remainingDay < 0) return o.usable = !1, o.certExpired = 2, o;
        o.remainingDay < 180 && (o.certExpiredText = (8 == o.certType ? "证件" : o.certName) + "即将过期，为避免无法登机请查看航司规定")
      }
      return o
    },
    isOverSeasMobile: function(e) {
      return /^[0-9]{5,14}$/.test(e)
    },
    isArriveTibet: function(e) {
      var r = ["LXA", "LZY", "BPX", "RKZ", "NGQ"];
      return Array.isArray(e) ? e.some((function(e) {
        return r.indexOf(e) > -1
      })) : r.indexOf(e) > -1
    },
    isIndonesiaOtherCert: function(e) {
      var r = e.source,
        t = void 0 === r ? null : r,
        n = e.nationalCode,
        i = void 0 === n ? "" : n,
        a = e.certName,
        o = void 0 === a ? "" : a,
        c = e.certActiveTime,
        s = void 0 === c ? "" : c;
      return !!t && ("其他" == o && this.isIndonesia({
        nationalCode: i,
        source: t
      }) && (!s || wx.tcDate(s).diff(t.landDate, "day") > 0))
    },
    isIndonesia: function(e) {
      var r = e.source,
        t = void 0 === r ? null : r,
        n = e.nationalCode,
        i = void 0 === n ? "" : n;
      if (!t) return !1;
      var a = t && t.transfer && [].concat(function(e) {
        if (Array.isArray(e)) {
          for (var r = 0, t = Array(e.length); r < e.length; r++) t[r] = e[r];
          return t
        }
        return Array.from(e)
      }(new Set(t.transfer))) || null;
      return !("ID" != i || "ID" != t.origNationCode || "ID" != t.destNationCode || "OW" != t.travelType && "RT" != t.travelType || a && a.length && (1 != a.length || "ID" != a[0]))
    },
    isHomecomingCert: function(e) {
      return /^[H|M]{1}([0-9]{8}|[0-9]{10})$/.test(e)
    },
    isMobileLimit: function(e, r) {
      var t = (r || {}).uAirConfig;
      return !!(e && r && t && t.needMobile && e.age >= t.limitAgeStart && e.age <= t.limitAgeEnd)
    },
    isPreOrderState: function(e) {
      var r = e.pass,
        t = void 0 === r ? null : r,
        n = e.source,
        i = void 0 === n ? null : n;
      return !(!(i && i.preOrderInfo && i.preOrderInfo.isPreOrder && i.flyDate && t && t.preOrderSwitcherState && t.birthday && t.age >= 0 && [0, 1].indexOf(+t.sex) > -1 && t.nationalCode && t.nationality) || t.error && (t.error.mobile || t.error.birthday) || this.isMobileLimit(t, i) && !t.overSeasMobilephone || (!t.englishXin || !t.englishMing || t.error && (t.error.englishXin || t.error.englishMing)) && (t.englishXin || t.englishMing || "CN" != t.nationalCode || !t.linkerName || t.error && t.error.linkerName))
    }
  });
module.exports = t;