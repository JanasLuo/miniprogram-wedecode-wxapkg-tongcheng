Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../index/store/index"),
  o = require("./vm"),
  a = "android" == (null === (e = wx.tcUtil.getSystemInfoSync()) || void 0 === e ? void 0 : e.platform) ? "0" : "1";

function u(e) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return new Promise((function(r) {
    n.commonVm.requestData({
      url: o.vm.envUrl + e,
      method: "POST",
      data: t,
      header: {
        "TC-PLATFORM-CODE": "WX_MP",
        "TC-OS-TYPE": a,
        "TC-USER-TOKEN": getApp().globalData.TCsectoken || ""
      },
      success: function(e) {
        r(e.data)
      },
      fail: function(e) {
        r(null)
      }
    })
  }))
}

function i() {
  return (i = r(t().mark((function e(r) {
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, u("/platformflowpool/orderCash/main/detail", r);
        case 2:
          return e.abrupt("return", e.sent);
        case 3:
        case "end":
          return e.stop()
      }
    }), e)
  })))).apply(this, arguments)
}

function s() {
  return (s = r(t().mark((function e(r) {
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, u("/platformflowpool/orderCash/coupon/detail", r);
        case 2:
          return e.abrupt("return", e.sent);
        case 3:
        case "end":
          return e.stop()
      }
    }), e)
  })))).apply(this, arguments)
}

function c() {
  return (c = r(t().mark((function e(r) {
    var n, o, a, i;
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, u("/platformflowpool/orderCash/user/amount", r);
        case 2:
          return n = e.sent, o = !1, a = 0, i = null == n ? void 0 : n.data, e.abrupt("return", (0 === (null == n ? void 0 : n.code) && i && (o = !0, a = (a = i.totalAmount || 0) > 10 ? a.toString() : a.toFixed(2)), {
            ok: o,
            totalAmount: a
          }));
        case 7:
        case "end":
          return e.stop()
      }
    }), e)
  })))).apply(this, arguments)
}

function p() {
  return (p = r(t().mark((function e(r) {
    return t().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, u("/platformflowpool/orderCash/rec/prize", r);
        case 2:
          return e.abrupt("return", e.sent);
        case 3:
        case "end":
          return e.stop()
      }
    }), e)
  })))).apply(this, arguments)
}
var l = {
  getMainDetail: function(e) {
    return i.apply(this, arguments)
  },
  getCouponDetail: function(e) {
    return s.apply(this, arguments)
  },
  getAmount: function(e) {
    return c.apply(this, arguments)
  },
  receivePrize: function(e) {
    return p.apply(this, arguments)
  }
};
exports.default = l;