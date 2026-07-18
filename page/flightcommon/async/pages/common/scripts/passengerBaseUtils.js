var r = {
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
  },
  t = {
    LINKER_TYPE_MAP: {
      1: "成人",
      2: "儿童",
      3: "婴儿"
    },
    CERT_NAME_MAP: {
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
    certIdType: [1, 12, 17, 18],
    isChinaGreenCard: function(r) {
      if (r) {
        if (/^([a-zA-Z0-9]{15})$/.test(r)) return 1;
        if (/^9[a-zA-Z0-9]{17}$/.test(r) && this.distillBirth(r)) {
          var t = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2],
            e = r.substring(17);
          if (["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"][r.substring(0, 17).split("").reduce((function(r, e, i) {
              return r + parseInt(e, 10) * t[i]
            }), 0) % 11] === e.toUpperCase()) return 2
        }
      }
      return 0
    },
    isIDCard: function(t) {
      var e = 0,
        i = "";
      if (!/^\d{17}(\d|x)$/i.test(t)) return !1;
      if (!this.distillBirth(t)) return !1;
      if (i = t.replace(/x$/i, "a"), null == r[parseInt(i.substr(0, 2))]) return !1;
      for (var n = 17; n >= 0; n--) e += Math.pow(2, n) % 11 * parseInt(i.charAt(17 - n), 11);
      return e % 11 == 1
    },
    isChineseMainlandMobile: function(r) {
      return /^1[3,4,5,6,7,8,9]\d{9}$/.test(r)
    },
    distillBirth: function(r) {
      if (!r) return "";
      var t = r.substr(6, 4),
        e = r.substr(10, 2),
        i = r.substr(12, 2);
      if (!t || !e || !i || 1900 > +t || 1 > +e || +e > 12 || 1 > +i || +i > 31) return "";
      var n = t + "-" + e + "-" + i;
      return "Invalid Date" == new Date(n.replace(/-/g, "/")) || "--" == n ? "" : n
    },
    distillSex: function(r) {
      return r.substr(16, 1) % 2 == 0 ? "0" : "1"
    }
  };
module.exports = t;