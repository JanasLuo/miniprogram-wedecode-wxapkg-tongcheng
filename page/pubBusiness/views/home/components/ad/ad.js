var t = require("../../../../util/storage"),
  e = require("../../../../util/tool"),
  a = require("../../../../util/wrapConfig"),
  i = require("../util");
Component((0, a.wrapComponentConfig)({
  properties: {
    adInfo: {
      type: Object,
      value: {}
    },
    page: {
      type: String,
      value: ""
    }
  },
  data: {
    isShow: !1
  },
  attached: function() {
    this.open()
  },
  methods: {
    open: function() {
      var e = this.data.page,
        a = e + "ad_dialog",
        r = (0, t.getStorageSync)(a);
      if (r) {
        var o = new Date(wx.tcDate().format("YYYY/M/D")).getTime();
        if (new Date(r.time).getTime() >= o) return
      }
      this.setData({
        isShow: !0
      }), "tailor" != e && (0, i.track)({
        action: "view",
        label: "弹屏",
        value: {
          activityname: this.data.adInfo.activityName
        }
      }), (0, t.setStorageSync)(a, {
        time: wx.tcDate().format("YYYY/M/D")
      })
    },
    jump: function() {
      var t = this.data.adInfo,
        a = t.jumpUrl,
        r = t.activityName;
      "tailor" != this.data.page && (0, i.track)({
        label: "弹屏",
        value: {
          activityname: r
        }
      }), (0, e.openUrl)(a), this.triggerEvent("jump")
    },
    close: function() {
      this.setData({
        isShow: !1
      }), this.triggerEvent("close")
    }
  }
}));