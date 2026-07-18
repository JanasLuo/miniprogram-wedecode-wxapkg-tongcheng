var a = require("../../@babel/runtime/helpers/interopRequireDefault")(require("../../api/pay/common/util"));

function e(a) {
  return "[object Function]" === Object.prototype.toString.call(a)
}
Component({
  externalClasses: ["pay-class"],
  properties: {
    paysettings: {
      type: JSON,
      value: {
        data: {},
        sbackCallback: function() {},
        fromCallback: function() {},
        ebackCallback: function() {},
        env: "pro"
      }
    }
  },
  data: {
    args: {
      paymentArgs: {},
      fee: 0
    }
  },
  attached: function() {
    var e = {},
      c = this.getOrderObj(this.data.paysettings);
    e.fee = a.default.multiNum(c, 100, "*"), e.paymentArgs = this.data.paysettings, this.setData({
      args: e
    })
  },
  methods: {
    paySuccess: function(a) {
      this.excuteCallback("sbackCallback")
    },
    payFail: function(a) {
      var e = this,
        c = a.detail;
      1 === c.type ? c.errMsg ? wx.showModal({
        title: "提示",
        content: c.errMsg || "",
        showCancel: !1,
        success: function(a) {
          a.confirm && c.callback && e.excuteCallback(c.callback, c.param)
        }
      }) : c.callback && e.excuteCallback(c.callback, c.param) : c && c.errMsg && ("requestPayment:fail cancel" === c.errMsg && e.excuteCallback("rbackCallback", c), "requestPayment:fail" === a.errMsg && e.excuteCallback("ebackCallback", c))
    },
    excuteCallback: function(a, c) {
      c = c || {};
      var t = this.data.paysettings;
      switch (a) {
        case "sbackCallback":
          e(t.sbackCallback) && t.sbackCallback(c);
          break;
        case "ebackCallback":
          e(t.ebackCallback) && t.ebackCallback(c);
          break;
        case "rbackCallback":
          e(t.rbackCallback) && t.rbackCallback(c);
          break;
        default:
          e(t.fromCallback) && t.fromCallback(c)
      }
    },
    getOrderObj: function(e) {
      var c = this,
        t = e.data,
        l = e.serverData,
        s = 0;
      if (l) s = l.amount;
      else {
        var r = decodeURIComponent(t.token || ""),
          n = null;
        try {
          r.length ? (n = a.default.base64Decode(r), s = (r = JSON.parse(n)).amount) : wx.showModal({
            title: "提示",
            content: "系统异常，请稍后再试 - P1001",
            showCancel: !1,
            success: function(a) {
              a.confirm && c.excuteCallback("rbackCallback")
            }
          })
        } catch (a) {
          wx.showModal({
            title: "提示",
            content: "系统异常，请稍后再试 - P1002",
            showCancel: !1,
            success: function(a) {
              a.confirm && c.excuteCallback("rbackCallback")
            }
          })
        }
      }
      return s
    }
  }
});