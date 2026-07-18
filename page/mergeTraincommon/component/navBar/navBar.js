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
    totalTopHeight: t.totalNavHeightNew,
    statusBarHeight: t.statusBarHeightNew,
    titleBarHeight: t.totalNavHeightNew - t.statusBarHeightNew,
    loveCare: t.train.isCareMode
  },
  methods: {
    handleBack: function() {
      this.triggerEvent("navigateback")
    }
  }
});