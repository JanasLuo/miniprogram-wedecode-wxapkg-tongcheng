var t = getApp().globalData || {};
Component({
  properties: {
    isCustom: Boolean,
    title: String,
    color: String,
    background: String,
    image: String,
    size: String
  },
  data: {
    isIPhone: !0,
    totalTopHeight: t.totalNavHeightNew,
    statusBarHeight: t.statusBarHeightNew,
    titleBarHeight: t.totalNavHeightNew - t.statusBarHeightNew,
    showNavBar: !t.hideNavBar,
    loveCare: t.train.isCareMode
  },
  methods: {
    handleBack: function() {
      this.triggerEvent("navigateback")
    }
  }
});