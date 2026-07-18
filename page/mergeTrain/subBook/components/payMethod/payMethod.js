var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, n = require("../../utils/index"),
  r = require("../../../../mergeTraincommon/new/script/base"),
  a = require("../../../../mergeTraincommon/new/script/enum.js"),
  i = require("../../../../mergeTraincommon/new/script/api.js"),
  u = require("../../../../mergeTraincommon/new/script/reqService.js"),
  s = (t = u) && t.__esModule ? t : {
    default: t
  },
  o = (require("../../../../../util/regenerator-runtime.js"), [{
    type: r.tEnum.PaymentType.PasswordFree,
    label: "免密支付",
    hint: "先占座后付款"
  }, {
    type: r.tEnum.PaymentType.Online,
    label: "微信支付",
    hint: "先付款后占座"
  }]),
  p = r.tEnum.PaymentType.Online;
(0, n.createComponent)({
  properties: {
    totalAmount: {
      type: Number,
      value: 0
    }
  },
  data: {
    options: o,
    isShow: !1,
    payType: p,
    limitAmount: 0,
    isSigned: !1
  },
  observers: {
    totalAmount: function() {
      this._updatePayType()
    }
  },
  methods: {
    init: function(t) {
      var n = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(a, i) {
              try {
                var u = t[a](i),
                  s = u.value
              } catch (e) {
                return void n(e)
              }
              return u.done ? void e(s) : Promise.resolve(s).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function u() {
        var o, c, y, m, h, l, d, T, g;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n._userSelectedPayType = p, !(0 >= t)) {
                e.next = 4;
                break
              }
              return n.setData({
                isShow: !1,
                payType: p,
                limitAmount: 0,
                isSigned: !1
              }), e.abrupt("return");
            case 4:
              return o = !1, c = 0, e.prev = 6, e.next = 9, s.default.apiPost(i.apiList.getPayAuthorize);
            case 9:
              y = e.sent, h = (m = y || {}).code, l = m.data, d = (l || {}).contractStatus || a.PayAuthorizeContractStatus.UnKnown, 1 == h && d == a.PayAuthorizeContractStatus.Signed && (o = !0, c = l.limitAmount || 0), e.next = 17;
              break;
            case 15:
              e.prev = 15, e.t0 = e.catch(6);
            case 17:
              T = o && n.data.totalAmount <= c, g = T ? r.tEnum.PaymentType.PasswordFree : p, T && (n._userSelectedPayType = g), n.setData({
                isShow: T,
                payType: g,
                limitAmount: c,
                isSigned: o
              }), n.triggerEvent("change", {
                payType: g
              });
            case 22:
            case "end":
              return e.stop()
          }
        }), u, n, [
          [6, 15]
        ])
      })))()
    },
    _updatePayType: function() {
      var e = this.data,
        t = e.totalAmount,
        n = e.limitAmount,
        r = e.isSigned && n >= t,
        a = r ? this._userSelectedPayType : p;
      this.setData({
        isShow: r,
        payType: a
      }), this.triggerEvent("change", {
        payType: a
      })
    },
    onSelect: function(e) {
      n.tUtil.pushEvent("B15ydtk-zhifufangshi-click");
      var t = Number(e.currentTarget.dataset.type);
      t !== this.data.payType && (this._userSelectedPayType = t, this.setData({
        payType: t
      }), this.triggerEvent("change", {
        payType: t
      }))
    }
  }
});