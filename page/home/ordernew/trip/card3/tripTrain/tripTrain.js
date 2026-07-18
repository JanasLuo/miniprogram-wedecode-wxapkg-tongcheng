var t = require("../../bury/index.js"),
  e = require("../../behavior/depBehavior");
Component({
  behaviors: [e],
  properties: {},
  data: {
    isPsgExpand: !1
  },
  methods: {
    updateHook: function() {
      this.setData({
        isPsgExpand: !1
      });
      var e = wx.tcUtil.get(this, "data.order.extendData.passengerList", null);
      e && e.length && e.forEach((function(e) {
        e && e.qrcodeUrl && (0, t.evtTrack)("副卡曝光", "^项目名称:huoche^乘车码^")
      }))
    },
    tap12306Tag: function() {
      wx.showModal({
        title: "订单说明",
        showCancel: !1,
        content: "当前订单由您本人的12306账号同步，信息会存在一定的延迟情况"
      }), (0, t.evtTrack)("12306标识点击", "^来源标识点击^内容:12306系统同步^")
    },
    expandPsg: function() {
      this.setData({
        isPsgExpand: !this.data.isPsgExpand
      })
    }
  }
});