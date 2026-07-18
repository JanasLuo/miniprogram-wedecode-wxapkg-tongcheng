var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function n(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function t(e) {
  return function() {
    var n = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function r(o, i) {
        try {
          var a = n[o](i),
            u = a.value
        } catch (e) {
          return void t(e)
        }
        return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var r = function() {
    function e(e, n) {
      for (var t = 0; t < n.length; t++) {
        var r = n[t];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(n, t, r) {
      return t && e(n.prototype, t), r && e(n, r), n
    }
  }(),
  o = n(require("../../../util/userInfo")),
  i = require("./index"),
  a = n(require("../utils/api")),
  u = n(require("../../../util/residentCity")),
  c = (wx.tn.regeneratorRuntime, getApp()),
  s = function() {
    function n() {
      ! function(e, n) {
        if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function")
      }(this, n)
    }
    return r(n, null, [{
      key: "getLoginInfo",
      value: function() {
        return new Promise((function(e, t) {
          o.default.getUnionid((function(t, r, o, i) {
            n.unionId = t, n.openId = r, n.memberId = o, n.sectoken = i, e({
              unionId: t,
              openId: r,
              memberId: o,
              sectoken: i
            })
          }), (function() {
            e({})
          }), !0)
        }))
      }
    }, {
      key: "getUnionid",
      value: (s = t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!n.unionId) {
                e.next = 2;
                break
              }
              return e.abrupt("return", n.unionId);
            case 2:
              return e.next = 4, n.getLoginInfo();
            case 4:
              return e.abrupt("return", n.unionId);
            case 5:
            case "end":
              return e.stop()
          }
        }), t, this)
      }))), function() {
        return s.apply(this, arguments)
      })
    }, {
      key: "getCacheUserInfo",
      value: function() {
        var r = t(e().mark((function t() {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (!(n.unionId && n.openId && n.memberId)) {
                  e.next = 2;
                  break
                }
                return e.abrupt("return", {
                  unionId: n.unionId,
                  openId: n.openId,
                  memberId: n.memberId,
                  sectoken: n.sectoken
                });
              case 2:
                return e.next = 4, n.getLoginInfo();
              case 4:
                return e.abrupt("return", {
                  unionId: n.unionId,
                  openId: n.openId,
                  memberId: n.memberId,
                  sectoken: n.sectoken
                });
              case 5:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function() {
          return r.apply(this, arguments)
        }
      }()
    }, {
      key: "getUserIsLocal",
      value: function(e) {
        var n = e.indexOf("list/list") > -1,
          t = e.indexOf("search/search") > -1,
          r = wx.getStorageSync("scenery_list_selectcityinfo"),
          o = r && r.id,
          i = c.globalData && c.globalData.residentCityInfo && c.globalData.residentCityInfo.Data,
          a = i && i.cityId,
          u = c.wlGlobalData && c.wlGlobalData.sceneryCityInfo,
          s = u && u.cityId,
          l = {
            true: "本地",
            false: "异地"
          };
        return n || t ? a && o ? l[o == a] : "" : a && s ? l[s == a] : ""
      }
    }, {
      key: "getPOILocal",
      value: function(e) {
        var t = e.indexOf("order/order") > -1,
          r = e.indexOf("detail/detail") > -1,
          o = e.indexOf("orderDetail/orderDetail") > -1,
          u = "";
        return r || t || o ? (u = r || t ? (0, i.getUrlParam)("sid", e) : c.wlGlobalData.orderDetailSceneryId, n.POISceneryLocalInfo && (n.POISceneryLocalInfo[u] || "" === n.POISceneryLocalInfo[u]) ? n.POISceneryLocalInfo[u] : u ? new Promise((function(e, t) {
          var r = null,
            o = 0;
          n.POISceneryLocalAjaxCount > 0 ? r = setInterval((function() {
            o += 1, (n.POISceneryLocalInfo[u] || o > 50) && (clearInterval(r), e(n.POISceneryLocalInfo[u] || ""))
          }), 100) : a.default.getPOILocal({
            params: {
              unionId: n.unionId,
              resourceId: u
            }
          }, (function(t) {
            t && 200 === t.StateCode && t.Body && (t.Body.regionAttribution || "" === t.Body.regionAttribution) ? (n.POISceneryLocalInfo[u] = t.Body.regionAttribution, e(n.POISceneryLocalInfo[u])) : e(""), setTimeout((function() {
              n.POISceneryLocalAjaxCount = 0
            }), 1e3)
          })), n.POISceneryLocalAjaxCount++
        })) : "") : ""
      }
    }, {
      key: "getNewMember",
      value: function() {
        var r = t(e().mark((function t() {
          return e().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (n.unionId) {
                  e.next = 2;
                  break
                }
                return e.abrupt("return", "");
              case 2:
                if (!n.isNewMemberInfo) {
                  e.next = 4;
                  break
                }
                return e.abrupt("return", n.isNewMemberInfo);
              case 4:
                return e.abrupt("return", new Promise((function(e, t) {
                  var r = null,
                    o = 0;
                  n.isNewMemberAjaxCount > 0 ? r = setInterval((function() {
                    o += 1, (n.isNewMemberInfo || o > 50) && (clearInterval(r), e(n.isNewMemberInfo))
                  }), 100) : a.default.checkNewMember({
                    params: {
                      unionId: n.unionId
                    }
                  }, (function(t) {
                    if (t && 200 == t.StateCode && t.Body) {
                      var r = t.Body;
                      n.isNewMemberInfo = r, r.isGroupNew || r.isSceneryNew || wx.setStorageSync("sceneryNewMemberInfo", JSON.stringify(r)), e(r)
                    } else e(null);
                    setTimeout((function() {
                      n.isNewMemberAjaxCount = 0
                    }), 500)
                  }), (function() {
                    e(null)
                  })), n.isNewMemberAjaxCount++
                })));
              case 5:
              case "end":
                return e.stop()
            }
          }), t, this)
        })));
        return function() {
          return r.apply(this, arguments)
        }
      }()
    }, {
      key: "getResidentCity",
      value: function() {
        var e = "scenery_residentCity",
          n = function() {
            return new Promise((function(n, t) {
              var r = !1;
              setTimeout((function() {
                r || t(new Error("timeout"))
              }), 1e3), u.default.residentCity({
                timeout: 1e3,
                callback: function(o) {
                  r = !0, o && o.Data ? (n(o.Data), wx.setStorageSync(e, o.Data)) : t(new Error("no data"))
                }
              })
            }))
          },
          t = wx.getStorageSync(e);
        return t ? (n().catch((function(e) {
          console.log("refresh getResidentCity error", e)
        })), Promise.resolve(t)) : n()
      }
    }]), n;
    var s
  }();
exports.default = s, s.unionId = wx.getStorageSync("tongcheng.unionid"), s.openId = wx.getStorageSync("tongcheng.openid"), s.memberId = wx.getStorageSync("tongcheng.memberid1"), s.sectoken = c.globalData.TCsectoken, s.isNewMemberInfo = null, s.isNewMemberAjaxCount = 0, s.POISceneryLocalInfo = {}, s.POISceneryLocalAjaxCount = 0;
var l = wx.getStorageSync("sceneryNewMemberInfo");
if (l && "string" == typeof l) try {
  s.isNewMemberInfo = JSON.parse(l)
} catch (e) {
  console.log(e)
}