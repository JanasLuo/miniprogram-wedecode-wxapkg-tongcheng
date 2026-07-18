var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, r = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../../util/util"),
  u = require("../../../../util/userInfo"),
  o = t(require("../../../../util/common.js")),
  i = "android" == (null === (e = wx.tcUtil.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform) ? "0" : "1";

function s(t) {
  var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return new Promise((function(r, n) {
    (0, u.getUnionid)((function(u, o, s, c) {
      (0, a.requestData)({
        url: "https://wx.17u.cn/" + t,
        header: {
          "Content-Type": "application/json",
          "TC-OS-TYPE": i,
          "TC-PLATFORM-CODE": "WX_MP",
          "TC-USER-TOKEN": c
        },
        method: e.method || "post",
        data: e.data || {},
        success: function(t) {
          t && t.data ? r(t.data) : r(t)
        },
        fail: function(t) {
          n(t)
        }
      })
    }), (function(t) {
      n(t)
    }))
  }))
}

function c() {
  return (c = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getRecommendTop", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function p() {
  return (p = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getHistoryWatch", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function f() {
  return (f = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getMileageIncome", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function l() {
  return (l = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getVisitNotice", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function m() {
  return (m = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/clearVisitNotice", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function d() {
  return (d = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/recVisitReward", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function h() {
  return (h = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getBaseData", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function w() {
  return (w = n(r().mark((function t(e) {
    var n, a;
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return a = (null === (n = e.data) || void 0 === n ? void 0 : n.userRuleId) || "", t.next = 3, s("qiushiinnerapi/userRule/getById/".concat(a), {
            method: "get"
          });
        case 3:
          return t.abrupt("return", t.sent);
        case 4:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function y() {
  return (y = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getPopupDrama", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function g() {
  return (g = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getHotDrama", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function v() {
  return (v = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getWeekRank", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function x() {
  return (x = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/getConsecutiveSign", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}

function b() {
  return (b = n(r().mark((function t(e) {
    return r().wrap((function(t) {
      for (;;) switch (t.prev = t.next) {
        case 0:
          return t.next = 2, s("platformflowpool/drama/recConsecutiveSignReward", e);
        case 2:
          return t.abrupt("return", t.sent);
        case 3:
        case "end":
          return t.stop()
      }
    }), t)
  })))).apply(this, arguments)
}
var k = {
  getRecommendTop: function(t) {
    return c.apply(this, arguments)
  },
  getHistoryWatch: function(t) {
    return p.apply(this, arguments)
  },
  getMileageIncome: function(t) {
    return f.apply(this, arguments)
  },
  getVisitNotice: function(t) {
    return l.apply(this, arguments)
  },
  getBaseData: function(t) {
    return h.apply(this, arguments)
  },
  traceEv: function(t, e, r, n) {
    o.default.ev("/page/activetemplate/realshot/realshot", "drama", t, e, "流量-短剧", n)
  },
  clearVisitNotice: function(t) {
    return m.apply(this, arguments)
  },
  recVisitReward: function(t) {
    return d.apply(this, arguments)
  },
  getUserRule: function(t) {
    return w.apply(this, arguments)
  },
  getPopupDrama: function(t) {
    return y.apply(this, arguments)
  },
  getHotDrama: function(t) {
    return g.apply(this, arguments)
  },
  getWeekRank: function(t) {
    return v.apply(this, arguments)
  },
  getVisitCalendar: function(t) {
    return x.apply(this, arguments)
  },
  recConsecutiveSign: function(t) {
    return b.apply(this, arguments)
  }
};
exports.default = k;