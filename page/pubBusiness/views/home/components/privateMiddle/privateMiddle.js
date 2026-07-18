var t = require("../../../../util/storage"),
  e = require("../../../../util/tool"),
  i = require("../../../../util/wrapConfig");
Component((0, i.wrapComponentConfig)({
  properties: {
    fixed: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        var i = this.data,
          o = i.bottomTotalHeight,
          a = i.config;
        t && !e && a.rights.length ? this.setData({
          bottomHeight: o
        }) : !t && e && this.setData({
          bottomHeight: 0
        })
      }
    },
    config: {
      type: Object,
      value: {}
    },
    privateStrategy: {
      type: Object,
      value: {}
    },
    isNewer: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    isNewer: function(t) {
      var e = this.data,
        i = e.older,
        o = e.newer;
      this.setData({
        diffData: t ? o : i
      })
    }
  },
  data: {
    bottomHeight: 0,
    bottomTotalHeight: 136,
    avatarPic: "https://pic5.40017.cn/i/ori/1FFfbNMOWTS.png",
    diffData: {},
    older: {
      moduleName: "homeMiddle",
      pic: "https://pic5.40017.cn/i/ori/1Fs45YwoDuw.png",
      identity: "老客"
    },
    newer: {
      moduleName: "homeMiddleNewer",
      pic: "https://pic5.40017.cn/i/ori/1Fs41ZBmJxe.png",
      identity: "新人"
    },
    isShowTip: !1
  },
  attached: function() {
    var i = (0, t.getStorageSync)("home_private_tip"),
      o = 1 === i;
    i || ((0, t.setStorageSync)("home_private_tip", 1, (0, e.timeOfDayEnd)()), o = !0), this.setData({
      isShowTip: o
    })
  },
  methods: {
    getInfo: function(t) {
      var e = t.detail;
      this.setData(e)
    },
    sendInfo: function() {
      (0, t.setStorageSync)("home_private_tip", 2, (0, e.timeOfDayEnd)()), this.setData({
        isShowTip: !1
      })
    }
  }
}));