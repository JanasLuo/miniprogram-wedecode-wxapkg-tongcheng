(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    tipsPop: {
      type: Object,
      value: {
        show: !1,
        title: {
          text: "",
          color: ""
        },
        content: [{
          text: "",
          color: ""
        }],
        contentStyle: "",
        bgUrl: "",
        btnType: "",
        confirmButtom: "",
        cancelButtom: "",
        confirmColor: ""
      }
    }
  },
  data: {
    defaultUrl: "https://file.40017.cn/img140017cnproduct/cn/s/2024/miniprogram/order/stockpopbg.png"
  },
  hasOrderBtn: !1,
  methods: {
    closeTipsPop: function() {
      this.triggerEvent("close")
    },
    sureFn: function() {
      this.hasOrderBtn = !0, this.triggerEvent("close"), this.properties.tipsPop.submitFn()
    },
    cancelFn: function() {
      this.hasOrderBtn = !0, this.triggerEvent("close"), this.properties.tipsPop.cancelFn()
    },
    tipsPopAfterleave: function() {
      this.hasOrderBtn || this.properties.tipsPop.afterleaveFn()
    }
  }
});