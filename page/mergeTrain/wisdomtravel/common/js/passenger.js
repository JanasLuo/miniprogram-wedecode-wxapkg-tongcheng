var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function a(n, s) {
        try {
          var i = r[n](s),
            o = i.value
        } catch (e) {
          return void t(e)
        }
        return i.done ? void e(o) : Promise.resolve(o).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var t, a = require("../../common/js/api/index"),
  n = require("./book2Store"),
  s = require("./common"),
  i = (t = s) && t.__esModule ? t : {
    default: t
  },
  o = require("../../../../mergeTraincommon/script/tUtil"),
  c = require("../../../../mergeTraincommon/script/user.js"),
  u = {
    1: 1,
    2: 2,
    4: 0,
    5: 0,
    6: 4,
    7: 3,
    8: 0,
    9: 0,
    11: 0,
    12: 0,
    13: 5,
    17: 6,
    18: 0
  },
  p = {
    1: "身份证",
    5: "中国护照",
    6: "外国人永久居留身份证",
    3: "港澳居民往来内地通行证",
    4: "台湾居民往来大陆通行证",
    0: "港澳台居民居住证",
    7: "外国护照",
    8: "港澳居民居住证",
    9: "台湾居民居住证"
  },
  l = function(e) {
    e.cardNo = e.certNo, e.cardType = u[e.certType], e.buyType = e.linkerType, e.pType = e.linkerType, e.name = e.name || e.linkerName
  },
  d = function() {
    var t = r(e().mark((function r(t, a, n) {
      var s, i, c, u, l, d, y, f, h, m, T, v, b, N, x;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (s = [], n && n.length > 1) {
              e.next = 3;
              break
            }
            return e.abrupt("return");
          case 3:
            if (i = n[0].fromDateTime, "TC", c = o.getStorage("_iflight_passengers_id"), u = o.getStorage("_iflight_passengers_modifyAt"), l = "train.selectIFlightPassengerList_TC", d = o.getStorage(l) || [], "onShow" !== a || !c) {
              e.next = 14;
              break
            }
            return e.next = 12, g(c, 0, u);
          case 12:
            (y = e.sent) && (d = y.map((function(e) {
              return e.isChecked = 1, e
            })));
          case 14:
            if (0 === d.length && t && t.length > 0 && (d = t), f = [], !(d.length > 0)) {
              e.next = 36;
              break
            }
            for (h = !0, m = !1, T = void 0, e.prev = 20, v = d[Symbol.iterator](); !(h = (b = v.next()).done); h = !0)(1 == (N = b.value).isChecked || 2 == N.isChecked) && (N.certName = p[N.cardType], N.certNo = N.cardNo || "", N.certNoEncryption = (N.cardNo || "").replace(/^(.{2}).*(.{2})$/, "$1**************$2"), N.flightCard && N.flightCard.cardType && (N.flightCard.certName = p[N.flightCard.cardType], N.flightCard.certNoEncryption = (N.flightCard.cardNo || "").replace(/^(.{2}).*(.{2})$/, "$1**************$2")), x = wx.tcDate(i).diff(N.birthday, "year"), N.age = x, N.passengerType = N.pType = x > 14 ? 1 : 2, N.buyType = N.pType, f.push(N));
            e.next = 28;
            break;
          case 24:
            e.prev = 24, e.t0 = e.catch(20), m = !0, T = e.t0;
          case 28:
            e.prev = 28, e.prev = 29, !h && v.return && v.return();
          case 31:
            if (e.prev = 31, !m) {
              e.next = 34;
              break
            }
            throw T;
          case 34:
            return e.finish(31);
          case 35:
            return e.finish(28);
          case 36:
            return f.length > 0 && o.setStorage(l, f), s = f, e.abrupt("return", s);
          case 39:
          case "end":
            return e.stop()
        }
      }), r, void 0, [
        [20, 24, 28, 36],
        [29, , 31, 35]
      ])
    })));
    return function(e, r, a) {
      return t.apply(this, arguments)
    }
  }(),
  y = function(e, r) {
    var t = {};
    return t.name = e.passengerName, t.cardNo = e.cardNo || "", t.cardTypeCn = e.Cname, t.cardType = e.cardType, t.checkStatus = e.status, t.showStatus = function(e) {
      var r;
      switch (e = Number(e)) {
        case -1:
          r = "未通过";
          break;
        case 0:
          r = "待核验";
          break;
        case 1:
          r = "已通过";
          break;
        case 2:
          r = "预通过";
          break;
        case 3:
          r = "请报验";
          break;
        default:
          r = "待核验"
      }
      return r
    }(e.status || -1), t.Lid = e.passengerId, t.sex = "M" == e.sex ? 1 : "F" == e.sex ? 2 : 0, t.pType = e.passengerType || 1, t.buyType = e.passengerType || 1, t.birthday = e.bornDate || "1850-01-01", t.is12306 = !0, t.IsAccountOwner = e.isOwner ? 1 : 0, t.IsEncrypted = e.IsEncrypted, t.cardNo && t.cardNo.indexOf("*") > -1 && (t.IsEncrypted = !0), t.nationalityCode = e.nationality || "CN", t.contactPhone = e.mobile || "", t.contactEmail = e.email || "", t.mobileStatus = e.mobileStatus, -2 == t.mobileStatus && (t.mobileStatus = -1), t.certActiveTimeStr = e.certExpiryDate || "", t.age = e.age, t.enableContactCom = !1, t.enableInputEmail = !1, t.isChecked = r ? 0 : 1, t
  },
  f = function(e, r) {
    var t = (e.certList || [])[0] || {};
    return {
      name: e.passengerName,
      pType: e.passengerType || "1",
      buyType: e.passengerType || "1",
      Lid: e.passengerId,
      birthday: e.bornDate || "",
      sex: e.sex,
      nationality: e.nationalityName,
      nationalityCode: e.nationality || "CN",
      is12306: !1,
      isImport12306Passenger: !1,
      importFromAccountName: "",
      hasFullStuInfo: !0,
      LinkerNoList: e.certList,
      certActiveTimeStr: t.certActiveTime,
      cardType: t.certType,
      cardNo: t.certNo,
      showStatus: 0,
      checkStatus: 1,
      isChecked: r ? 0 : 1,
      enableContactCom: !1,
      enableInputEmail: !1,
      IsAccountOwner: e.isOwner ? 1 : 0,
      IsEncrypted: !1,
      age: e.age,
      contactPhone: e.mobile,
      mobileStatus: e.mobileStatus,
      givenName: "",
      surname: "",
      contactEmail: "",
      forceMobileCheck: !0,
      verifyInPassListConfig: "",
      isFromNoVerifyTD: "0"
    }
  },
  g = function() {
    var t = r(e().mark((function t(n, s, i) {
      var c, u;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (c = function() {
                var t = r(e().mark((function r() {
                  var t, c, u, p;
                  return e().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return s++, e.next = 3, (0, a.addPassengerByH5)({
                          orderSerialId: n,
                          handleType: 1
                        });
                      case 3:
                        if (!(200 === (t = e.sent).code && t.data && t.data.data && t.data.data.handleData)) {
                          e.next = 17;
                          break
                        }
                        if (c = t.data.data.handleData || {}, u = c.checkedList || [], !(p = c.modifyAt) || p === i) {
                          e.next = 14;
                          break
                        }
                        return i = p, o.setStorage("_iflight_passengers_modifyAt", p), e.abrupt("return", !!i && u);
                      case 14:
                        return e.abrupt("return", !1);
                      case 15:
                        e.next = 18;
                        break;
                      case 17:
                        return e.abrupt("return", !1);
                      case 18:
                      case "end":
                        return e.stop()
                    }
                  }), r, void 0)
                })));
                return function() {
                  return t.apply(this, arguments)
                }
              }(), !(s > 2)) {
              t.next = 3;
              break
            }
            return t.abrupt("return", !1);
          case 3:
            return t.next = 5, c();
          case 5:
            if (u = t.sent) {
              t.next = 12;
              break
            }
            return t.next = 9, g(n, s);
          case 9:
            return t.abrupt("return", t.sent);
          case 12:
            return t.abrupt("return", u);
          case 13:
          case "end":
            return t.stop()
        }
      }), t, void 0)
    })));
    return function(e, r, a) {
      return t.apply(this, arguments)
    }
  }();
module.exports = {
  getPassengers: function(e, r, t) {
    var a = [];
    if ("FF" === e) {
      var s = o.getStorage("_flight_passenger_domesticbook2Passengers");
      if (s && Array.isArray(s)) {
        s.forEach((function(e) {
          e.certNoEncryption = (e.certNo || "").replace(/^(.{2}).*(.{2})$/, "$1**************$2")
        })), a = s || [];
        for (var u = 0; u < a.length; u++) a[u].sex = "0" === a[u].sex ? "2" : a[u].sex;
        for (var d = 0; d < a.length; d++) l(a[d])
      }
    } else {
      var y = !1;
      if ("TT" === e || "TTT" === e) {
        var f = getApp() || {};
        f.globalData.train = f.globalData.train || {}, y = f.globalData.train.isHxEticketsUseTcPassenger
      }
      var g = c.getTrainUser(),
        h = "train.selectPassengerListNew_" + (!y && c.getTrainLogged() && g && g.username || "TC"),
        m = o.getStorage(h) || [];
      0 == m.length && r && r.length > 0 && (m = r);
      var T = [];
      if (m.length > 0) {
        var v = !0,
          b = !1,
          N = void 0;
        try {
          for (var x, C = function() {
              var e = x.value;
              if (1 == e.isChecked || 2 == e.isChecked) {
                e.certName = p[e.cardType], e.certNo = e.cardNo || "", e.certNoEncryption = (e.cardNo || "").replace(/^(.{2}).*(.{2})$/, "$1**************$2");
                var r = ("CN" == e.nationalityCode || "CHN" == e.nationalityCode) && (e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")),
                  a = 0 === e.cardType || "0" === e.cardType,
                  s = /^([A-Za-z]+\s?)*[A-Za-z]$/,
                  c = 3 == e.cardType && !(e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")) && !i.default.isSimpleChinese(e.name, (0, n.getB2GlobalData)("traditionalChineseData")),
                  u = 3 == e.cardType && (e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")) && !(i.default.isSimpleChinese(e.name, (0, n.getB2GlobalData)("traditionalChineseData")) || s.test(e.name)),
                  l = 3 == e.cardType && (e.cardNo.toUpperCase().startsWith("HA") || e.cardNo.toUpperCase().startsWith("MA")) && !s.test(e.name),
                  d = 8 == e.cardType && !/^8[1-2]0{2}\d{13}[0-9x]$/i.test(e.cardNo),
                  y = 5 == e.cardType && /^[A-Za-z]+$/.test(e.name),
                  f = !1,
                  g = ((e.LinkerNoList || []).find((function(r) {
                    return r.certType == e.certType
                  })) || {}).certActiveTime || e.certActiveTimeStr || "";
                ["5", "7", "6", "3", "4", 5, 7, 6, 3, 4].indexOf(e.cardType) > -1 && function(e) {
                  if (!e) return !0;
                  var r = o.setStorage("hx_minix_systime") || wx.tcDate(new Date).format("yyyy-MM-DD"),
                    t = wx.tcDate(r).format("yyyy-MM-DD"),
                    a = wx.tcDate(e).format("yyyy-MM-DD");
                  return wx.tcDate(a).diff(t) < 0
                }(g) && (f = !0);
                var h = 1 == e.cardType && e.certNo && e.certNo.indexOf("*") > -1 && t;
                r || a || c || u || l || d || y || f || h || 0 === e.cardType || "0" === e.cardType || T.push(e)
              }
            }, k = m[Symbol.iterator](); !(v = (x = k.next()).done); v = !0) C()
        } catch (e) {
          b = !0, N = e
        } finally {
          try {
            !v && k.return && k.return()
          } finally {
            if (b) throw N
          }
        }
      }
      T.length > 0 && o.setStorage(h, T), a = T
    }
    return a
  },
  setPassengers: function(e, r) {
    if ("FF" === e) Array.isArray(r) && o.setStorage("_flight_passenger_domesticbook2Passengers", r);
    else {
      var t = c.getTrainUser(),
        a = !1;
      if ("TT" === e) {
        var n = getApp() || {};
        n.globalData.train = n.globalData.train || {}, a = n.globalData.train.isHxEticketsUseTcPassenger
      }
      console.log("isHxEticketsUseTcPassenger", a);
      var s = "train.selectPassengerListNew_" + (!a && c.getTrainLogged() && t && t.username || "TC");
      console.log("_selectPassengerListKey211", s), console.log("passengers", r), o.setStorage(s, r || [])
    }
    return r
  },
  removeChildCache: function(e, r, t, a) {
    if ("FF" != e && a && Array.isArray(a) && a.length) {
      var n = c.getTrainUser(),
        s = "train.selectPassengerListNew_" + (n && n.username),
        i = o.getStorage(s) || [],
        u = function(e) {
          var n = a[0],
            s = a[1],
            i = n.fromDateTime,
            o = s.fromDateTime,
            c = e.birthday,
            u = void 0 === c ? new Date : c,
            p = !1;
          if (!u) return !1;
          if ((wx.tcDate(new Date).diff(u, "year") || 100) >= 100) return !1;
          if ("12306split" === t) {
            var l = 1 === r ? i : o;
            p = 14 > wx.tcDate(l).diff(u, "year")
          } else {
            var d = wx.tcDate(i).diff(u, "year"),
              y = wx.tcDate(o).diff(u, "year");
            p = 14 > d && 14 > y
          }
          return !p || "2" == e.pType
        },
        p = [];
      if (i.length > 0) {
        var l = !0,
          d = !1,
          y = void 0;
        try {
          for (var f, g = i[Symbol.iterator](); !(l = (f = g.next()).done); l = !0) {
            var h = f.value;
            "TT" === e ? u(h) && p.push(h) : "2" != h.buyType && "2" != h.pType && p.push(h)
          }
        } catch (e) {
          d = !0, y = e
        } finally {
          try {
            !l && g.return && g.return()
          } finally {
            if (d) throw y
          }
        }
      }
      1 === p.length && "2" == (p[0] || {}).pType && (p = []), o.setStorage(s, p);
      var m = "train.selectPassengerListNew_TC",
        T = o.getStorage(m) || [],
        v = [];
      if (T.length > 0) {
        var b = !0,
          N = !1,
          x = void 0;
        try {
          for (var C, k = T[Symbol.iterator](); !(b = (C = k.next()).done); b = !0) {
            var S = C.value;
            "TT" === e ? u(S) && v.push(S) : "2" != S.buyType && "2" != S.pType && v.push(S)
          }
        } catch (e) {
          N = !0, x = e
        } finally {
          try {
            !b && k.return && k.return()
          } finally {
            if (N) throw x
          }
        }
      }
      o.setStorage(m, v)
    }
  },
  convertPassengers: function(e, r, t, a, n) {
    var s = [],
      i = [];
    if ((e = e || []).length > 0) {
      var u = !0,
        l = !1,
        d = void 0;
      try {
        for (var g, h = e[Symbol.iterator](); !(u = (g = h.next()).done); u = !0) {
          var m = g.value;
          n || (m = r ? y(m, a) : f(m, a), i.push(m)), (1 == m.isChecked || 2 == m.isChecked) && (m.certName = p[m.cardType], m.certNo = m.cardNo || "", m.certNoEncryption = (m.cardNo || "").replace(/^(.{2}).*(.{2})$/, "$1**************$2")), s.push(m)
        }
      } catch (e) {
        l = !0, d = e
      } finally {
        try {
          !u && h.return && h.return()
        } finally {
          if (l) throw d
        }
      }
    }
    var T = c.getTrainUser() || {},
      v = r ? T.username : "TC";
    if (v && t) {
      var b = "train.selectPassengerListNew_" + v;
      o.setStorage(b, i)
    }
    return s
  },
  get12306Passenger: y,
  getTcPassenger: f,
  getIFlightPassengers: d,
  syncIFlightPassengerData: g
};