require("../../../@babel/runtime/helpers/Arrayincludes"), Component({
  properties: {
    logo: {
      type: String,
      value: "https://file.40017.cn/touchweixinqq/wxapp/img/home/statusbar_logo.png"
    },
    barStyle: {
      type: String,
      value: ""
    }
  },
  data: {
    isShow: !1,
    statusBarHeight: "",
    isSkyline: !1,
    isLingDong: !1
  },
  lifetimes: {
    attached: function() {
      var t = this;
      wx.getSystemInfo({
        success: function(e) {
          var i = e.statusBarHeight;
          t.setData({
            statusBarHeight: i
          })
        }
      });
      var e = this.isIPhoneSeries(),
        i = e && this.isLingDong(),
        n = "skyline" == this.renderer;
      this.setData({
        isShow: e,
        isSkyline: n,
        isLingDong: i
      })
    }
  },
  methods: {
    isIPhoneSeries: function() {
      try {
        var t = wx.tcUtil.getSystemInfoSync().model,
          e = t.match(/\d+(.\d+)?/g);
        return t.indexOf("iPhone") > -1 && parseInt(e[0]) >= 12
      } catch (t) {
        return !1
      }
    },
    isLingDong: function() {
      try {
        var t = wx.tcUtil.getSystemInfoSync().model,
          e = t.match(/\d+(.\d+)?/g),
          i = t.includes("Pro") && parseInt(e[0]) >= 14 || parseInt(e[0]) > 14;
        return i
      } catch (t) {
        return !1
      }
    }
  }
});