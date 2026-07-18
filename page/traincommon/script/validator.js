function t(t) {
  var i = function(t) {
      return t && "string" == typeof t
    },
    e = (((n.globalData || {}).train || {}).bffConfig || {}).RarelyUsedChineseData;
  if (i(t) && i(e))
    for (var r = 0, s = t.length; s > r; r++) {
      var a = t[r];
      e.indexOf(a) > -1 && (t = t.substring(0, r) + "汉" + t.substring(r + 1))
    }
  return t
}
var i = wx.tcValidate,
  n = getApp();
module.exports = {
  replaceRareChar: t,
  isMobile: function(t) {
    return i.isMobile(t)
  },
  isTravelName: function(n) {
    return n = t(n), i.isTravelName(n)
  },
  isEmail: function(t) {
    return i.isEmail(t)
  },
  is12306Email: function(t) {
    return /^\w+(([-+.\']|\*+)\w+|\*)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(t)
  },
  is12306Pswd: function(t) {
    return !!/^[a-z0-9_]+$/i.test(t) && (/^[a-z]+$/i.test(t) || /^[0-9]+$/.test(t) || /^[_]+$/.test(t), !0)
  },
  isPassport: function(t) {
    return i.isPassport(t)
  },
  isChainPassport: function(t) {
    return /^[a-zA-Z]{2}\d{7}$|^[a-zA-Z]{2}\d{6}$|^[a-zA-Z]\d{7}$|^[a-zA-Z]\d{8}$/.test(t)
  },
  isHVPS: function(t) {
    return /^[mh]\d{8}$|^[mh]a\d{7}$/i.test(t)
  },
  isMTP: function(t) {
    return 8 == t.length && i.isMTP(t)
  },
  isIdCard: function(t, n) {
    return i.isIdCard(t, n)
  },
  isFJLZ: function(t) {
    return /^[a-zA-Z]{3}[0-9]{12}$/.test(t) || /^9\d{16}([0-9]|X|x)$/.test(t)
  },
  isFJLZName: function(t) {
    return /^([A-Za-z]+\s?)*[A-Za-z]$/.test(t)
  },
  isEnglishName: function(t) {
    return /^([A-Za-z]+\s?)*[A-Za-z]$/.test(t || "")
  },
  isSimpleChinese: function(i) {
    if (i = t(i), /^[\u4e00-\u9fa5]+$/.test(i || "")) {
      var e = (((n.globalData || {}).train || {}).bffConfig || {}).TraditionalChineseData;
      if (e && "string" == typeof e)
        for (var r = 0, s = i.length; s > r; r++) {
          var a = i[r];
          if (e.indexOf(a) > -1) return !1
        }
      return !0
    }
    return !1
  },
  isForeignGangAoPassPrefix: function(t) {
    return /^(H|M)A/i.test(t || "")
  },
  isLegalGangAoPassName: function(t, i) {
    return this.isForeignGangAoPassPrefix(i) ? this.isEnglishName(t) : this.isSimpleChinese(t)
  },
  GATJZZ: function(t) {
    return /^8[1-3]0{2}\d{13}[0-9x]$/i.test(t)
  },
  GAJZZ: function(t) {
    return /^(810000|820000)\d{11}[0-9x]$/i.test(t)
  },
  TWJZZ: function(t) {
    return /^830000\d{11}[0-9x]$/i.test(t)
  }
};