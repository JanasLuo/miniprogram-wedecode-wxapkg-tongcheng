require("./store/index.js"), getApp();
var e = "../../../";
require(e + "util/common.js"), require(e + "util/util.js"), require(e + "util/userInfo.js"), require(e + "util/api.js");
module.exports = {
  data: {
    newTravelVer: !1,
    hideTravelTip: !1,
    travelDataEmpty: !1
  },
  onLoad: function(e) {},
  setSceneryActive: function(e) {
    var t = this,
      a = e.detail.sceneryActive;
    if (this.setState({
        sceneryActive: a
      }), 2 != this.data.wallet) try {
      wx.setStorage({
        data: 24,
        key: "home-lasttab"
      }), wx.setStorageSync("home-sceneryActive", a)
    } catch (e) {}
    getApp().homeComInfo.home_last_tab = 24, setTimeout((function() {
      t.bigSearchRecommend()
    }), 100)
  },
  againGetBanner: function(e) {
    this.getBannerAjaxA(24, 70, "", !1, e.detail)
  },
  setTravelVer: function(e) {
    var t = e.detail.newVer,
      a = void 0 !== t && t;
    this.setState({
      newTravelVer: a
    })
  },
  setTravelDataEmpty: function(e) {
    var t = e.detail.travelDataEmpty,
      a = void 0 !== t && t;
    this.setState({
      travelDataEmpty: a
    })
  }
};