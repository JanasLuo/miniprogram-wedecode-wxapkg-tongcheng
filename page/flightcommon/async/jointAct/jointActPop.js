var e, t = require("../../util/iComponent"),
  n = (e = t) && e.__esModule ? e : {
    default: e
  },
  o = require("./processBar");
require("../../wk/index").WuKongJS;
(0, n.default)({
  behaviors: [o.processBar],
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: function(e) {}
    },
    actInfo: {
      type: Object,
      value: null,
      observer: function(e) {
        this.handleBarInfo()
      }
    }
  },
  data: {
    openId: "",
    unionId: "",
    memberId: "",
    barText: "全平台消费可参与",
    barWidth: 0
  },
  ready: function() {
    this.initBase()
  },
  methods: {
    closeActionSheet: function() {
      this.triggerEvent("close")
    },
    initBase: function() {
      var e = wx.tcUtil.getUser(),
        t = e.openId,
        n = e.unionId,
        o = e.memberId;
      this.setData({
        openId: t,
        unionId: n,
        memberId: o
      })
    }
  }
});