function e(e, t, i) {
  return t in e ? Object.defineProperty(e, t, {
    value: i,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = i, e
}

function t(e) {
  e.toArray = function() {
    var e = [];
    for (var t in this) /^\d+$/.test(t) && e.push({
      id: t,
      text: this[t]
    });
    return e
  }
}
var i, n, r = require("../../../mergeTraincommon/new/script/reqService.js"),
  s = (n = r) && n.__esModule ? n : {
    default: n
  },
  o = require("../../../mergeTraincommon/new/script/api.js"),
  a = require("./../../../mergeTraincommon/new/model/passenger/index.js"),
  c = require("../../../mergeTraincommon/script/commonReq"),
  u = require("../../../mergeTraincommon/script/tUtil"),
  g = a.CertTypes,
  p = a.CertTypes,
  f = {
    1: "身份证",
    2: "中国护照",
    3: "港澳居民来往内地通行证 (含非中国籍)",
    4: "台湾居民来往大陆通行证",
    5: "外国人永久居留身份证",
    6: "港澳台居民居住证",
    7: "一代身份证",
    8: "外国护照",
    9: "港澳居民居住证",
    10: "台湾居民居住证",
    idCard: "1",
    passport: "2",
    gangAoPass: "3",
    taiwanPass: "4",
    foreignerReside: "5",
    foreignPassport: "8",
    gangAoLiveCert: "9",
    taiwanLiveCert: "10",
    gangAoTaiReside: "6",
    idCard1th: "7",
    isPassport: function(e) {
      return [this.passport, this.foreignPassport].indexOf(String(e)) > -1
    },
    isGangAoTaiLiveCert: function(e) {
      return [this.gangAoLiveCert, this.taiwanLiveCert, this.gangAoTaiReside].indexOf(String(e)) > -1
    }
  };
t(f);
var l = {
    0: "6",
    1: "1",
    3: "3",
    4: "4",
    5: "2",
    6: "5",
    7: "8",
    8: "9",
    9: "10"
  },
  m = l,
  C = {
    "-1": "未通过",
    0: "待核验",
    1: "已通过",
    2: "预通过",
    3: "请报验",
    failPass: "-1",
    toBeVerified: "0",
    passCheck: "1",
    prePass: "2",
    pleaseCheck: "3"
  };
t(C);
var T = {
  1: "成人",
  2: "儿童",
  3: "学生",
  4: "残军",
  adult: "1",
  children: "2",
  student: "3",
  cj: "4"
};
t(T);
var d = {
  1: "男",
  2: "女"
};
t(d);
var h = null,
  v = null;
module.exports = {
  certTypeShortNames: (i = {}, e(i, a.CertTypes.gangAoPass, "港澳通行证"), e(i, a.CertTypes.taiwanPass, "台胞通行证"), e(i, a.CertTypes.foreignerReside, "外国人永居证"), e(i, a.CertTypes.gangAoLiveCert, "港澳居住证"), e(i, a.CertTypes.taiwanLiveCert, "台湾居住证"), e(i, a.CertTypes.gangAoTaiReside, "港澳台居住证"), i),
  operatTypes: {
    add: "1",
    edit: "2"
  },
  tcCertTypes: g,
  kyCertTypes: p,
  selfCertTypes: f,
  AsSelfCertTypes: f,
  passTypes: T,
  sexTypes: d,
  checkStatus: C,
  kyToSelfCertMap: l,
  tcToSelfCertMap: m,
  requestPassengerCompleteAB: function(e) {
    return null !== h ? void(e && e(h)) : void s.default.apiGet(o.apiList.getUnionIdAbTest, {
      keyNames: "TrainCommonTravelerConfig",
      type: 1
    }).then((function(t) {
      var i = {
        passengerShow: !1,
        mobileShow: !1,
        content: ""
      };
      t && t.TrainCommonTravelerConfig && (i = {
        passengerShow: t.TrainCommonTravelerConfig.switch.passengerShow,
        mobileShow: t.TrainCommonTravelerConfig.switch.mobileShow,
        content: t.TrainCommonTravelerConfig.switch.data
      }, h = i), e && e(i)
    }))
  },
  isChina: function(e) {
    return a.paerUtil.isChinaCode(e)
  },
  isShowCertDiscern: function(e) {
    c.newUnionidAbFn("LicenseNumberABTest", e)
  },
  isBeforeNow: function(e) {
    if (e) {
      var t = u.getDateOnly(e).getTime();
      return u.getServerDate().getTime() >= t
    }
    return !1
  },
  checkCameraAuth: function(e) {
    var t = function(t) {
      wx.authorize({
        scope: "scope.camera",
        success: function() {
          e && e(!0)
        },
        fail: t
      })
    };
    wx.getSetting({
      complete: function(i) {
        i.authSetting && i.authSetting["scope.camera"] ? e && e(!0) : t((function() {
          wx.showModal({
            title: "温馨提示",
            content: "相机授权失败，请重新授权",
            success: function(i) {
              i.confirm ? wx.openSetting({
                success: function(i) {
                  t((function() {
                    e && e(!1)
                  }))
                },
                fail: function() {
                  e && e(!1)
                }
              }) : e && e(!1)
            }
          })
        }))
      }
    })
  },
  getPassVerifPolicyConfig: function(e) {
    var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
    return !t && v ? void(e && e(v)) : void s.default.apiGet(o.apiList.getPassVerifPolicyConfig).then((function(t) {
      t && (v = t), e && e(t || {})
    }))
  }
};