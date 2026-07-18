var t = getApp(),
  a = (require("../../../../mergeTraincommon/script/tUtil.js"), require("../../common/js/getNav.js").getNav);
Component({
  properties: {
    title: String,
    customBack: {
      type: Boolean,
      value: !1
    },
    backgroundColor: String,
    shareBtn: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    isIPhone: !1,
    totalTopHeight: 0,
    statusBarHeight: 20,
    titleBarHeight: 44,
    firstPage: !1,
    showNavBar: !1
  },
  methods: {
    handleBtnClick: function() {
      this.data.firstPage ? wx.switchTab({
        url: "/page/home/index/index"
      }) : this.handleBack()
    },
    handleBack: function() {
      this.data.customBack ? this.triggerEvent("navigateBack", 1) : wx.navigateBack({
        delta: 1
      })
    }
  },
  attached: function() {
    var e = getCurrentPages() || [],
      i = a();
    this.setData({
      isIPhone: t.globalData.isIPhone,
      totalTopHeight: t.globalData.totalNavHeightNew,
      statusBarHeight: t.globalData.statusBarHeightNew,
      titleBarHeight: t.globalData.totalNavHeightNew - t.globalData.statusBarHeightNew,
      firstPage: 1 === e.length,
      menuWidth: i.menuWidth || 87,
      menuRight: i.menuRight || 24
    })
  }
});