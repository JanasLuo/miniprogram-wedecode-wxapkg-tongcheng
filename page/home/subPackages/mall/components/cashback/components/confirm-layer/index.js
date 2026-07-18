var e = require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = e(require("../../utils/index"));
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    tixianOrder: {
      type: Object,
      value: {}
    }
  },
  methods: {
    preventMove: function() {},
    hideLayer: function() {
      var e = a.default.vm.getParent();
      e && (e.setData({
        confirmLayerIsShow: !1
      }), a.default.ubtEvent("", "", "^下单福利^确认报销弹框^", "^模块名称:确认报销弹框^按钮文案:再想想^"))
    },
    toTixian: function() {
      return r(t().mark((function e() {
        var r, n, i, u, o, s, d, c, l, f;
        return t().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = a.default.vm.getParent()) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              return i = n.data || {}, u = i.tixianOrder, wx.showLoading({
                title: "报销中...",
                mask: !0
              }), e.next = 7, a.default.api.receivePrize({
                taskId: a.default.vm.taskId,
                orderId: u.orderId
              });
            case 7:
              o = e.sent, d = (s = o || {}).code, c = s.msg, l = (null == o || null === (r = o.data) || void 0 === r ? void 0 : r.cashAmount) || "", wx.hideLoading(), 0 === d ? (l && (u.cash = l), n.setData({
                tixianOrder: u,
                confirmLayerIsShow: !1,
                successLayerIsShow: !0
              }), n.refresh()) : (f = 10017 == d || 10006 == d ? c : "", wx.showToast({
                icon: "none",
                title: f || "领取失败,请稍后再试"
              })), a.default.ubtEvent("", "", "^下单福利^确认报销弹框^", "^模块名称:确认报销弹框^按钮文案:确认报销^");
            case 14:
            case "end":
              return e.stop()
          }
        }), e)
      })))()
    }
  },
  attached: function() {}
});