var e = (0, require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/index")),
  t = require("../../../../../../index/store/index");
Component({
  properties: {
    orderDetailList: {
      type: Array,
      value: []
    }
  },
  data: {
    list: []
  },
  observers: {
    orderDetailList: function(e) {
      this.setData({
        list: (e || []).slice(0, 2)
      })
    }
  },
  methods: {
    showAllOrder: function() {
      var r = e.default.vm,
        n = r.envUrl,
        o = r.taskId,
        a = r.refid,
        i = "".concat(n, "/wxweb/#/cashback/index?taskId=").concat(o, "&refid=").concat(a);
      i = "/page/home/webview/webview?needwrap=1&navBg=".concat(encodeURIComponent(JSON.stringify({
        frontColor: "#ffffff",
        backgroundColor: "#ff3b00"
      })), "&wxrefid=").concat(a, "&src=").concat(encodeURIComponent(i)), t.commonVm.navigateTo(i), e.default.ubtEvent("", "", "^下单福利^查看所有可报销订单^", "^模块名称:下单福利^模块内容:查看所有可报销订单^".concat(i, "^"))
    }
  },
  attached: function() {}
});