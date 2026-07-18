function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function n(s, i) {
        try {
          var a = r[s](i),
            o = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(o) : Promise.resolve(o).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
require("../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.paerUtil = exports.PassengerInfo = exports.passStore = exports.PassVerifyStatusTypes = exports.PassengerVerifyStatus = exports.CrossCtryTypes = exports.SexTypes = exports.PassTypes = exports.CheckStatus = exports.CertTypes = exports.PassConsts = void 0;
var t = Object.assign || function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = arguments[r];
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n])
    }
    return e
  },
  n = require("./enums");
Object.defineProperty(exports, "PassConsts", {
  enumerable: !0,
  get: function() {
    return n.Consts
  }
}), Object.defineProperty(exports, "CertTypes", {
  enumerable: !0,
  get: function() {
    return n.CertTypes
  }
}), Object.defineProperty(exports, "CheckStatus", {
  enumerable: !0,
  get: function() {
    return n.CheckStatus
  }
}), Object.defineProperty(exports, "PassTypes", {
  enumerable: !0,
  get: function() {
    return n.PassTypes
  }
}), Object.defineProperty(exports, "SexTypes", {
  enumerable: !0,
  get: function() {
    return n.SexTypes
  }
}), Object.defineProperty(exports, "CrossCtryTypes", {
  enumerable: !0,
  get: function() {
    return n.CrossCtryTypes
  }
}), Object.defineProperty(exports, "PassengerVerifyStatus", {
  enumerable: !0,
  get: function() {
    return n.PassengerVerifyStatus
  }
}), Object.defineProperty(exports, "PassVerifyStatusTypes", {
  enumerable: !0,
  get: function() {
    return n.PassVerifyStatusTypes
  }
});
var s = require("./store");
Object.defineProperty(exports, "passStore", {
  enumerable: !0,
  get: function() {
    return s.passStore
  }
});
var i = require("./entities");
Object.defineProperty(exports, "PassengerInfo", {
  enumerable: !0,
  get: function() {
    return i.PassengerInfo
  }
});
var a = e(require("./../../../../../util/regenerator-runtime")),
  o = e(require("./../../script/reqService")),
  u = require("./../../script/api"),
  c = require("../../script/enum"),
  p = require("../../../script/user"),
  d = require("./../../../script/tUtil"),
  f = [n.CertTypes.idCard, n.CertTypes.gangAoLiveCert, n.CertTypes.taiwanLiveCert, n.CertTypes.gangAoPass, n.CertTypes.taiwanPass, n.CertTypes.foreignerReside];
exports.paerUtil = {
  isChinaCode: function(e) {
    return !e || /^(CN|CHN)$/i.test(e)
  },
  getCouponCertType: function(e) {
    return {
      0: "1",
      1: "1",
      2: "2",
      3: "C",
      4: "G",
      5: "B",
      6: "H",
      7: "A",
      8: "K",
      9: "P"
    } [e]
  },
  getAccountName: function(e) {
    var r = n.Consts.tCKey;
    e && (r = (p.getTrainUser() || {}).username || "");
    return r || console.error("no accountName err"), r
  },
  compareWithAsterisk: function(e, r) {
    var t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    if (e == r) return !0;
    if (!e || !r) return !1;
    if ("string" != typeof e && (e = String(e)), "string" != typeof r && (r = String(r)), e.length !== r.length) return !1;
    t && (e = e.toUpperCase(), r = r.toUpperCase());
    for (var s = n.Consts.asteriskChar, i = 0, a = e.length; a > i; i++)
      if (e[i] !== r[i] && e[i] !== s && r[i] !== s) return !1;
    return !0
  },
  repeatPassengerIntercept: function(e) {
    var r = this,
      n = {},
      s = function(e, r) {
        return n[r] || (n[r] = function(e) {
          return t({
            Lid: e.uniqueId || e.publicId,
            cardNo: e.creditNo,
            cardType: e.creditType,
            nationalityCode: e.nationCode,
            is12306: "12306" === e.source,
            name: e.passengerName
          }, e)
        }(e)), n[r]
      };
    return new Promise((function(t) {
      for (var n = e || [], i = 0; i < n.length; i++)
        for (var a = s(n[i], i), o = i + 1; o < n.length; o++)
          if (r.isMatch(a, s(n[o], o), {
              isJudgeRepeat: !0
            })) return void t(!0);
      t(!1)
    }))
  },
  isMatch: function(e, r) {
    var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    return this.findIdx([e], r, t) > -1
  },
  isEesensitize: function(e) {
    return String(e || "").indexOf(n.Consts.asteriskChar) > -1
  },
  findIdx: function(e, r) {
    var t = this,
      s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      i = {
        allowTcLid: !1,
        isJudgeRepeat: !1
      };
    s = s ? Object.assign(i, s) : i;
    var a = -1;
    if (r.Lid && (r.is12306 || s.allowTcLid) && (a = e.findIndex((function(e) {
        return e.Lid == r.Lid
      }))), null == r.is12306 && (console.error("findIdx is12306 is null"), d.pushEvent("findIdxIs12306Null", r)), -1 === a && r.cardNo) {
      var o = null;
      if (r.is12306) o = function(e, n) {
        return t.compareWithAsterisk(e.cardNo, r.cardNo, n)
      };
      else {
        var u = r.cardNo.toUpperCase();
        o = function(e, t) {
          return t ? (e.cardNo || "").toUpperCase() === u : e.cardNo == r.cardNo
        }
      }
      var c = n.CertTypes.isPassport(r.cardType),
        p = function(e) {
          return e.name === r.name && e.cardType == r.cardType
        },
        f = this.isEesensitize(r.cardNo),
        l = function(e) {
          return !(!s.isJudgeRepeat || f || t.isEesensitize(e.cardNo)) || p(e)
        };
      if (c) {
        var g = !!s.isJudgeRepeat || this.isChinaCode(r.nationalityCode);
        a = e.findIndex((function(e) {
          return l(e) && o(e, g)
        }))
      } else {
        var y = !!s.isJudgeRepeat || r.cardType == n.CertTypes.idCard;
        a = e.findIndex((function(e) {
          return l(e) && o(e, y)
        }))
      }
    }
    return a
  },
  formatPass: function(e, r) {
    return new i.PassengerInfo(e, r)
  },
  formatPassList: function(e, r) {
    var t = [],
      n = !0,
      s = !1,
      i = void 0;
    try {
      for (var a, o = e[Symbol.iterator](); !(n = (a = o.next()).done); n = !0) {
        var u = a.value;
        t.push(this.formatPass(u, r))
      }
    } catch (e) {
      s = !0, i = e
    } finally {
      try {
        !n && o.return && o.return()
      } finally {
        if (s) throw i
      }
    }
    return t
  },
  getCheckedPassByLogin: function() {
    return this.getCheckedPass(p.getTrainLogged())
  },
  getCheckedPass: function(e) {
    var r = e ? (p.getTrainUser() || {}).username : n.Consts.tCKey;
    return s.passStore.getCheckedHandler(r).get()
  },
  getCheckedPassByLoginWithWXFriends: function() {
    return this.getCheckedPassWithWXFriends(p.getTrainLogged())
  },
  getCheckedPassWithWXFriends: function(e) {
    var r = s.passStore.getWXFriendsHandler().get();
    return this.getCheckedPass(e).concat(r)
  },
  modifyCheckedPassStuToAdult: function(e) {
    return s.passStore.getCheckedHandler(e).modifyItems((function(e) {
      return e.pType == n.PassTypes.student && e.buyType == n.PassTypes.student && (e.buyType = n.PassTypes.adult, !0)
    }))
  },
  getTcList: function() {
    var e = this,
      t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
    return r(a.default.mark((function r() {
      var n, s;
      return a.default.wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = {
              passVersion: 1
            }, t && Object.assign(n, t), e.next = 4, o.default.apiPost(u.apiList.tcPassengerList, n);
          case 4:
            return s = e.sent, e.abrupt("return", s);
          case 6:
          case "end":
            return e.stop()
        }
      }), r, e)
    })))()
  },
  get12306List: function(e) {
    var t = this;
    return r(a.default.mark((function r() {
      var n, s;
      return a.default.wrap((function(r) {
        for (;;) switch (r.prev = r.next) {
          case 0:
            return n = Object.assign({
              passVersion: 1
            }, e), r.next = 3, o.default.apiPost(u.apiList.passengerList, n);
          case 3:
            return s = r.sent, r.abrupt("return", s);
          case 5:
          case "end":
            return r.stop()
        }
      }), r, t)
    })))()
  },
  isGATpassport: function(e) {
    if (!e || !e.cardType) return !1;
    var r = ["HK", "MO", "TW"].includes(e.nationalityCode),
      t = this.isChinaCode(e.nationalityCode) || r,
      s = n.CertTypes.isPassport(e.cardType);
    if (t && s) {
      return !!new RegExp("(" + /^(H|K)\d{8}$|(HJ|KJ)\d{7}$/.source + "|" + /^(MB|MA)\d{7}$/.source + "|" + /^\d{9}$/.source + ")").test(e.cardNo)
    }
    return !1
  },
  convertDot: function(e) {
    return (e || "").replace(/•/g, "·")
  },
  compareCardNo: function(e, r, t) {
    return r && r.includes("*") && t == n.CertTypes.idCard ? "" + r.slice(0, 4) + r.slice(r.length - 3, r.length) == "" + e.slice(0, 4) + e.slice(e.length - 3, e.length) : e == r
  },
  isOlderSeatTrain: function(e) {
    return (e || "").split(",").includes(c.TRAIN_FLAG.ELDER)
  },
  canShowElderDiscount: function(e) {
    var r = e.checkAgeFlag,
      t = void 0 === r || r,
      n = e.isOlderSeatAB,
      s = e.isAssignee,
      i = e.trainFlag,
      a = e.cardType,
      o = e.depDate,
      u = e.birthday;
    return !(!n || s || !this.isOlderSeatTrain(i)) && (!t || !!(a && o && u && f.some((function(e) {
      return e == a
    }))) && d.getAgeNumber(u, o) >= 60)
  }
};