Component({
  properties: {
    hasNearCityTrain: {
      type: Boolean,
      value: !1
    },
    hasTrainList: {
      type: Boolean,
      value: !1
    },
    hasTrainListAfterFilter: {
      type: Boolean,
      value: !1
    },
    isAllOutOfService: {
      type: Boolean,
      value: !1
    },
    transferReqing: Boolean,
    hasTransfer: {
      type: Boolean,
      value: !1
    },
    isAccurateOpen: {
      type: Boolean,
      value: !1
    },
    accurateNumAfterFilter: {
      type: Boolean,
      value: !1
    },
    isShowCrossPlan: {
      type: Boolean,
      value: !1
    },
    isNewUI: {
      type: Boolean,
      value: !1
    },
    isCareMode: {
      type: Boolean,
      value: !1
    },
    jingZhuiDataLen: Number,
    listUIAB: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    researchHome: function() {
      getApp().globalData.innerRefid = "399430", wx.switchTab({
        url: "/page/home/index/index?tab=0"
      })
    },
    showModal: function() {
      wx.showModal({
        title: "温馨提示",
        content: "页面预估的最低价格为所选城市范围内最短线路价格，并非用户出行线路的最低价格，实际线路价格以用户确认准确起点-终点后的价格为准。",
        showCancel: !1,
        confirmText: "我知道了",
        confirmColor: "#00C777"
      })
    }
  }
});