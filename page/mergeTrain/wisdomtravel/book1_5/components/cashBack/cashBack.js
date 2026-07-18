Component({
  properties: {
    position: String,
    description: String
  },
  data: {
    cashBackConfig: {
      zIndex: 109,
      showTouchBar: !1,
      showCloseBtn: !1
    }
  },
  methods: {
    show: function() {
      var o = this;
      this.cashBackPop = this.selectComponent("#cashBackPop"), this.cashBackPop && this.cashBackPop.setConfig({
        boxStyle: "z-index:110;background-color: #EFF1F4;background-image: url(https://file.40017.cn/trainwechat/hx/bg_cashback1.png);background-size: 100% 400rpx;background-position: left top;background-repeat: no-repeat;max-height: calc(90vh - 104px);",
        buttons: [{
          color: "",
          bgColor: "#06C584",
          txt: "知道了",
          fn: function() {
            o.cashBackPop.hide()
          },
          exefn: !0,
          isAfterHide: !1
        }],
        closeFn: function() {}
      }).showPopMasker()
    },
    closeCashBackPop: function() {
      this.cashBackPop && this.cashBackPop.hide()
    }
  }
});