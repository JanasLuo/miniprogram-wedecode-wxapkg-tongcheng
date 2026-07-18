var e = require("../../../../wk/index").WuKongJS,
  t = require("../../common/scripts/passengerBaseUtils"),
  r = Object.assign({}, t, {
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
      8: "其他",
      11: "出生证明",
      13: "外国人永久居留身份证"
    },
    wuKongEvent: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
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
        r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      e && e.sendEvent2 && e.sendEvent2(Object.assign({}, t, r))
    },
    getPassengerType: function(e, t, r) {
      if (!e || !t) return 1;
      var n = wx.tcDate(e).diff(t, "year");
      return n >= 12 ? 1 : n >= 2 ? 2 : 3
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
    validNameComLengthByKey: function(e, t) {
      return e && e.comlength && t.length > e.comlength ? e.comprompt : ""
    },
    isChinaGreenCard: function(e) {
      if (e) {
        if (/^([a-zA-Z0-9]{15})$/.test(e)) return 1;
        if (/^9[a-zA-Z0-9]{17}$/.test(e) && this.distillBirth(e)) {
          var t = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2],
            r = e.substring(17);
          return ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"][e.substring(0, 17).split("").reduce((function(e, r, n) {
            return e + parseInt(r, 10) * t[n]
          }), 0) % 11] === r.toUpperCase() ? 2 : 0
        }
      }
      return 0
    },
    isIDCard: function(e) {
      var t = 0,
        r = "";
      if (!/^\d{17}(\d|x)$/i.test(e)) return !1;
      if (!this.distillBirth(e)) return !1;
      if (r = e.replace(/x$/i, "a"), null == {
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
        } [parseInt(r.substr(0, 2))]) return !1;
      for (var n = 17; n >= 0; n--) t += Math.pow(2, n) % 11 * parseInt(r.charAt(17 - n), 11);
      return t % 11 == 1
    },
    isChineseMainlandMobile: function(e) {
      return /^1[3,4,5,6,7,8,9]\d{9}$/.test(e)
    },
    distillBirth: function(e) {
      if (!e) return "";
      var t = e.substr(6, 4),
        r = e.substr(10, 2),
        n = e.substr(12, 2);
      if (!t || !r || !n || 1900 > +t || 1 > +r || +r > 12 || 1 > +n || +n > 31) return "";
      var i = t + "-" + r + "-" + n;
      return "Invalid Date" == new Date(i.replace(/-/g, "/")) || "--" == i ? "" : i
    },
    distillSex: function(e) {
      return e ? e.substr(16, 1) % 2 == 0 ? "0" : "1" : ""
    },
    isMobileLimit: function(e, t) {
      var r = t || {},
        n = r.mobileLimit,
        i = r.challengeNeedPhone;
      return !!(e && t && (!i || "1" === i) && n && e.age >= n.limitAgeStart && e.age <= n.limitAgeEnd)
    },
    isEmptyCert: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      return !e || !(e.certName || e.certNo || e.certType || e.certActiveTime)
    }
  });
module.exports = r;