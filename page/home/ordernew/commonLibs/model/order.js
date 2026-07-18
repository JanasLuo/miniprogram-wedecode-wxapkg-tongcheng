var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  u = require("../../../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../../../@babel/runtime/helpers/createClass"),
  o = e(require("../utils/http")),
  d = e(require("../utils/dayjs/index")),
  s = require("../enum/index"),
  c = ["日", "一", "二", "三", "四", "五", "六"],
  l = {
    0: "预订日期",
    1: "出行日期"
  },
  i = "/wxordercenterv2/OrderListAPI/GetFullOrders",
  f = "/wxordercenterv2/OrderListAPI/GetOrder",
  p = "/wxordercenter/home/GetThrottleParams",
  y = "/wxordercenter/OrderListAPI/GetFilterPageProducts",
  h = "/wxocbdapi/announcement/getAnnouncement",
  x = "/wxorderoper/orderlistapi/deleteorder",
  v = "/wxorderoper/orderlistapi/getorderhasten",
  m = "/wxorderoper/orderlistapi/getcancelreason",
  g = "/wxorderoper/orderlistapi/cancelorder",
  T = "/wxocbdapi/getHotelLinkTel",
  k = "/wxorderoper/oper/getpayinfo",
  B = "/wxorderextend/entry/v2/advancedfeature",
  O = "/wxorderextend/changgou/list",
  w = "/wxocbdapi/adService/getAd",
  q = "/wxorderextend/banner/get",
  P = "/wxorderextend/mallactivity/lotteryList",
  b = "/wxordercenterv2/BtnLinkAPI/GetLink",
  S = "/wxorderextend/ordercount/pendingOrderCount",
  I = "/wxorderextend/union/config",
  Y = function() {
    function e() {
      u(this, e)
    }
    var Y, A, L, C, D, G;
    return a(e, [{
      key: "getOrderList",
      value: (G = n(t().mark((function n(u) {
        var a;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return 1 === u.pagei && (e.currentAxios = [], e.nextKey = ""), t.next = 3, o.default.request({
                url: i,
                data: r(r({}, u), {}, {
                  nextKey: e.nextKey
                })
              });
            case 3:
              return a = t.sent, t.abrupt("return", (e.nextKey = a.nextKey, a.body.forEach((function(t) {
                if (t.forKey = "".concat(t.OrderId, "-").concat(t.SerialNo), t.Icon = "https:" + t.Icon, 5 === u.sourceType) {
                  var r, n = (0, d.default)(t.CreateDate).format("YYYY"),
                    a = (0, d.default)(t.CreateDate).isToday(),
                    o = (0, d.default)(t.CreateDate).isYesterday(),
                    s = a ? "今天" : o ? "昨天" : "星期".concat(c[(0, d.default)(t.CreateDate).day()]);
                  r = e.currentYear === n ? "".concat(l[u.orderSort], "：").concat((0, d.default)(t.CreateDate).format("M月D日"), " ").concat(s) : "".concat(l[u.orderSort], "：").concat((0, d.default)(t.CreateDate).format("YYYY年M月D日"), " ").concat(s), e.currentAxios.includes(r) ? t.axios = "" : (t.axios = r, e.currentAxios.push(r))
                }
                if (t.Buttons)
                  if (5 === u.sourceType) {
                    var i = t.Buttons.find((function(e) {
                      return "zhifu" === e.Info.Type
                    }));
                    t.Buttons = i ? [i] : []
                  } else {
                    var f = t.Buttons.findIndex((function(e) {
                      return "shanchu" === e.Info.Type
                    }));
                    t.deleteBtn = f > -1 ? t.Buttons.splice(f, 1)[0] : null, t.Buttons.length > 3 ? t.foldButtons = t.Buttons.splice(0, t.Buttons.length - 3) : t.foldButtons = []
                  }
                else t.Buttons = []
              })), a));
            case 5:
            case "end":
              return t.stop()
          }
        }), n)
      }))), function(e) {
        return G.apply(this, arguments)
      })
    }, {
      key: "getOrderInfoById",
      value: (D = n(t().mark((function e(r) {
        var n, u, a;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, o.default.request({
                url: f,
                data: r
              });
            case 3:
              return (n = e.sent.body[0]).forKey = "".concat(n.OrderId, "-").concat(n.SerialNo), n && (n.Buttons ? 5 === r.sourceType ? (u = n.Buttons.find((function(e) {
                return "zhifu" === e.Info.Type
              })), n.Buttons = u ? [u] : []) : (a = n.Buttons.findIndex((function(e) {
                return "shanchu" === e.Info.Type
              })), n.deleteBtn = a > -1 ? n.Buttons.splice(a, 1)[0] : null, n.Buttons.length > 3 ? n.foldButtons = n.Buttons.splice(0, n.Buttons.length - 3) : n.foldButtons = []) : n.Buttons = []), e.abrupt("return", n);
            case 8:
              return e.prev = 8, e.t0 = e.catch(0), e.abrupt("return", (console.log(e.t0), null));
            case 11:
            case "end":
              return e.stop()
          }
        }), e, null, [
          [0, 8]
        ])
      }))), function(e) {
        return D.apply(this, arguments)
      })
    }, {
      key: "getPageSetting",
      value: (C = n(t().mark((function e() {
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, o.default.request({
                url: p,
                data: {},
                method: "GET"
              });
            case 2:
              return e.abrupt("return", e.sent.Body);
            case 3:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function() {
        return C.apply(this, arguments)
      })
    }, {
      key: "getNoticeInfo",
      value: (L = n(t().mark((function e(r, n) {
        var u;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return u = {
                clientType: s.PLATFORMMAP[r],
                orderType: n
              }, e.next = 3, o.default.request({
                url: h,
                data: u,
                method: "POST"
              });
            case 3:
              return e.abrupt("return", e.sent.body);
            case 4:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function(e, t) {
        return L.apply(this, arguments)
      })
    }, {
      key: "deleteOrder",
      value: function(e) {
        return o.default.request({
          url: x,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "pushTicket",
      value: function(e) {
        return o.default.request({
          url: v,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getCancelReasons",
      value: function(e) {
        return o.default.request({
          url: m,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "cancelOrder",
      value: function(e) {
        return o.default.request({
          url: g,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getHotelLinkTel",
      value: function(e) {
        return o.default.request({
          url: T,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "handleWXPay",
      value: function(e) {
        return o.default.request({
          url: k,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getAdvancedfeature",
      value: function(e) {
        return o.default.request({
          url: B,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getAd",
      value: function(e) {
        return o.default.request({
          url: w,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getBanner",
      value: function(e) {
        return o.default.request({
          url: q,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getFrequentList",
      value: function(e) {
        return o.default.request({
          url: O,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getLotteryList",
      value: function(e) {
        return o.default.request({
          url: P,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getRealTimeBtnLink",
      value: function(e) {
        return o.default.request({
          url: b,
          data: e,
          method: "POST",
          otherOption: {
            timeout: 500
          }
        })
      }
    }, {
      key: "getBookOrderInfo",
      value: function(e) {
        return o.default.request({
          url: S,
          data: e,
          method: "POST"
        })
      }
    }, {
      key: "getOrderUnionConfig",
      value: (A = n(t().mark((function e(r) {
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, o.default.request({
                url: I,
                data: r,
                method: "POST"
              });
            case 2:
              return e.abrupt("return", e.sent.Body);
            case 3:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function(e) {
        return A.apply(this, arguments)
      })
    }], [{
      key: "getFilterParams",
      value: (Y = n(t().mark((function e() {
        var r;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, o.default.request({
                url: y,
                data: {},
                method: "GET"
              });
            case 2:
              return r = e.sent, e.abrupt("return", (r.Body.Products.forEach((function(e) {
                e.selected = !1
              })), r.Body));
            case 4:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function() {
        return Y.apply(this, arguments)
      })
    }]), e
  }();
Y.currentYear = (0, d.default)().format("YYYY"), Y.currentAxios = [], Y.nextKey = "";
var A = Y;
exports.default = A;