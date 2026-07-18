var t = (0, require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../behavior/index"));
Component({
  behaviors: [t.default],
  properties: {
    text: String,
    type: null,
    hasCustomHeader: Boolean,
    hasSortHeader: Boolean,
    topP: String,
    caller: String,
    tipData: {
      type: Object,
      observer: function(t, e) {
        (t = t || {}).interval = t.interval || 5e3, t.duration = t.duration || 1e3, t.notices = t.notices || [], this.setData({
          noticeData: t
        }), !0 === t.showTips && this.appendTrack2("^呈现^".concat(t.notices.length, "^"), this.properties.caller, "公告", "微信同程入口-订单-小程序", "呈现")
      }
    }
  },
  data: {
    isShowModal: !1,
    modalData: {
      sort: 0,
      title: "",
      contents: []
    },
    noticeData: {
      interval: 5e3,
      duration: 1e3,
      notices: []
    }
  },
  methods: {
    closeNotice: function() {
      this.triggerEvent("marquee", {
        type: "CLOSE"
      })
    },
    getNodeInfo: function() {
      var t = this;
      wx.createSelectorQuery().in(this).select("#marquee").boundingClientRect((function(e) {
        e = e || {}, t.triggerEvent("marquee", {
          type: "INFO",
          height: e.height || 0
        })
      })).exec()
    },
    setMarqueeMarginTop: function() {
      var t = 0;
      !0 === this.properties.hasCustomHeader && !1 === getApp().globalData.hideNavBar && (t = getApp().globalData.totalNavHeightNew), this.properties.hasSortHeader && (t += 40);
      var e = "margin-top:" + t + "px;";
      this.data.topP && (e += this.data.topP), this.setData({
        marqueeStyle: e
      })
    },
    modalSubmit: function(t) {
      this.setData({
        isShowModal: !1
      });
      var e = this.data.modalData;
      this.appendTrack2("^".concat(e.sort, "^").concat(e.title, "^"), this.properties.caller, "公告", "微信同程入口-订单-小程序", "关闭")
    },
    jumpnotice: function(t) {
      var e = t.currentTarget.dataset.item || {};
      "1" == e.jumpType && e.actionUrl && this.openUrl(e.actionUrl), "2" == e.jumpType && e.contents && e.contents.length && this.setData({
        "modalData.sort": e.sort,
        "modalData.title": e.title,
        "modalData.contents": e.contents,
        isShowModal: !0
      }), this.appendTrack2("^".concat(e.sort, "^").concat(e.title, "^"), this.properties.caller, "公告", "微信同程入口-订单-小程序", "点击")
    }
  },
  ready: function() {
    this.getNodeInfo(), this.setMarqueeMarginTop()
  }
});