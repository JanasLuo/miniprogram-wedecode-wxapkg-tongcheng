var e = require("../../util/track").tcTrackEvent;
Component({
  properties: {
    showService: {
      type: Boolean,
      value: !1
    },
    refid: {
      type: String,
      value: ""
    }
  },
  data: {
    serviceInfo: {
      mainDesc: "轻松帮您预订，省钱又省力",
      subDescWx: "长按识别二维码，添加专属旅行顾问",
      codeImgWx: "https://wework.qpic.cn/wwpic/166414_YTSoRqDuTiWaLxF_1676539208/0"
    }
  },
  methods: {
    closePopUp: function() {
      this.triggerEvent("closePopUp")
    },
    clickImg: function() {
      e("cvg2021_xdj_destlistpage", "sybig_click", "私域大弹窗点击", {
        refid: this.data.refid
      })
    }
  }
});