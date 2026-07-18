var e = require("../../../../util/common.js");
Component({
  behaviors: [],
  properties: {
    left: {
      type: Boolean,
      value: !0
    },
    topNum: {
      type: String,
      value: "80"
    },
    eventObj: {
      type: Object,
      value: {
        pagepath: "",
        action: ""
      }
    }
  },
  data: {},
  methods: {
    _goSign: function() {
      var t = this.data.eventObj,
        n = getCurrentPages(),
        a = null;
      n.length >= 2 && (n[n.length - 1], a = n[n.length - 2]), a && a.route && a.route.indexOf("page/AC/sign/msindex/msindex") > -1 ? wx.navigateBack() : wx.redirectTo({
        url: "/page/AC/sign/msindex/msindex"
      }), e.ev(t.pagepath, "2000", "更多福利", "^点击^", "同程艺龙主小程序", t.action)
    }
  }
});