var a = require("../../script/tUtil.js");
Component({
  properties: {
    pageName: {
      type: String,
      value: ""
    }
  },
  data: {
    shareData: {},
    isShowShare: !1,
    thumbnail: ""
  },
  methods: {
    init: function(i, t) {
      i && ("list" == this.data.pageName ? a.pushEvent("checiliebiao-jiepingfenxiang-show") : a.pushEvent("dingdanxiangqing-jiepingfenxiang-show")), this.setData({
        isShowShare: i,
        shareData: t || {}
      }), this.updateThumbnail()
    },
    updateThumbnail: function() {
      var a = this.data.pageName,
        i = "";
      "list" == a ? i = "list-thumbnail.png" : "orderdetail" == a && (i = "order-thumbnail.png"), this.setData({
        thumbnail: "https://file.40017.cn/trainwechat/miniapp/icon/" + i
      })
    }
  }
});