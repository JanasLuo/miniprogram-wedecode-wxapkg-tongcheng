var t = (0, require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/index"));
Component({
  properties: {
    n: {
      type: Object,
      value: {}
    },
    type: {
      type: Number,
      value: 1
    }
  },
  methods: {
    getBtnText: function(t) {
      return {
        2: "待出行",
        1: "去报销",
        3: "已提现"
      } [t.state] || ""
    },
    toTixian: function(e) {
      var r = e.currentTarget.dataset.item;
      if (wx.hideToast(), 2 == r.state) wx.showToast({
        icon: "none",
        title: "出行后可领哟"
      });
      else if (1 == r.state) {
        var a = t.default.vm.getParent();
        a && a.setData({
          tixianOrder: r,
          confirmLayerIsShow: !0
        })
      }
      var n = r.hotel ? "酒店" : r.flight ? "机票" : r.train ? "火车票" : "",
        i = r.orderId || "",
        s = this.getBtnText(r);
      t.default.ubtEvent("", "", "^下单福利^可报销订单^", "^模块名称:可报销订单^项目:".concat(n, "^订单号:").concat(i, "^按钮文案:").concat(s, "^"))
    }
  },
  observers: {
    "n.state": function(t) {
      this.setData({
        btnText: this.getBtnText(this.properties.n)
      })
    }
  }
});