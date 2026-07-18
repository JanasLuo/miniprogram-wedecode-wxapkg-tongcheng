function t(t) {
  return e || (e = require("util.js")), r || (r = require("userInfo.js")), new Promise((function(a, o) {
    var n = {};
    r.getUnionid((function() {
      var r = wx.tcUtil.getUser() || {},
        o = r.openId,
        c = r.unionId,
        s = r.aesUnionId,
        h = r.aesOpenId;
      Object.assign(n, {
        openId: o,
        unionId: c,
        aesUnionId: s,
        aesOpenId: h
      }), e.requestData({
        url: "https://wx.17u.cn/wechatmypubapi/stSwitch/getStatus",
        data: i({}, n, {
          type: t || "1,2"
        }),
        header: {
          "Content-Type": "application/json",
          sectoken: getApp().globalData.TCsectoken
        },
        method: "POST",
        timeout: 3e3,
        success: function(t) {
          var e = wx.tcUtil.get(t, "data.content", {});
          if (e.switchList && e.switchList.length > 0) {
            var r = e.switchList.filter((function(t) {
                return "1" == t.type
              })),
              i = e.switchList.filter((function(t) {
                return "2" == t.type
              })),
              o = !1,
              n = !1;
            if (r.length > 0) {
              o = 1 == r[0].switchStatus;
              try {
                wx.setStorageSync("thirdOrderSwitch", o)
              } catch (t) {
                wx.setStorage({
                  key: "thirdOrderSwitch",
                  data: o
                })
              }
            }
            if (i.length > 0) {
              n = 1 == i[0].switchStatus;
              try {
                wx.setStorageSync("aiChatRobotSwitch", n)
              } catch (t) {
                wx.setStorage({
                  key: "aiChatRobotSwitch",
                  data: n
                })
              }
            }
            a({
              order: o,
              airobot: n
            })
          }
        },
        fail: function(t) {
          a({
            order: !1,
            airobot: !1
          })
        }
      })
    }))
  }))
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, r, i = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
    }
    return t
  },
  a = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var r = [],
        i = !0,
        a = !1,
        o = void 0;
      try {
        for (var n, c = t[Symbol.iterator](); !(i = (n = c.next()).done) && (r.push(n.value), !e || r.length !== e); i = !0);
      } catch (t) {
        a = !0, o = t
      } finally {
        try {
          !i && c.return && c.return()
        } finally {
          if (a) throw o
        }
      }
      return r
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  };
exports.privacySettingSwitch = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  try {
    var r = {},
      i = wx.tcUtil.batchGetStorageSync(["diyIsClosed", "thirdOrderSwitch", "aiChatRobotSwitch"]),
      o = a(i, 3),
      n = o[0],
      c = o[1],
      s = o[2];
    if ("boolean" == typeof c && "boolean" == typeof s) return r = {
      diySwitch: !n,
      thirdOrderSwitch: c,
      aiChatRobotSwitch: s
    }, void(e.callback && e.callback(r));
    var h = "";
    "boolean" != typeof c && "boolean" != typeof s ? h = "1,2" : "boolean" != typeof c ? h = "1" : "boolean" != typeof s && (h = "2"), t(h).then((function(t) {
      r = {
        diySwitch: !n,
        thirdOrderSwitch: "2" != h ? t.order : c,
        aiChatRobotSwitch: "1" != h ? t.airobot : s
      }, e.callback && e.callback(r)
    }))
  } catch (t) {
    e.callback && e.callback({
      error: t
    })
  }
};