var t = require("../../../../../utils/proxy"),
  e = require("../../../../../stores/index"),
  o = require("../../../../../utils/storage"),
  n = require("../../../../../track/eventTrack");
(0, t.$Component)({
  hasPopupShown: !1,
  showNum: 0,
  lifetimes: {
    attached: function() {
      var t = (0, e.getListStore)();
      this.storeBindings = (0, e.createStoreBindings)(this, {
        store: t,
        fields: {
          searchCompleted: "searchCompleted",
          cityId: "cityId",
          user: "user",
          locationInfo: "locationInfo"
        }
      }), this.hasPopupShown = !1, this.showNum = 0
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    closedetainmentPopupTrack: function(t) {
      var e = t.detail || {},
        o = e.isShowBasic,
        i = e.type;
      n.EventTrack.track(100615, {
        type: o ? "兜底酒店红包" : "酒店免费取消利益点+红包",
        clickType: i
      })
    },
    setDetainmentPopShowNum: function(t) {
      this.showNum = t.detail
    },
    openDetainmentPop: function() {
      var t = this,
        e = this.selectComponent("#detainmentPopComponent"),
        i = (wx.getStorageSync(o.BACK_POPUP_INFO) || {}).hasData,
        s = wx.getStorageSync(o.INTERSECT_RED_PACKET_INFO) || {
          date: (new Date).toDateString(),
          showPopupNum: 0
        };
      return !!(e && s.showPopupNum < this.showNum && !this.hasPopupShown && i) && e.openPopup((function(e) {
        n.EventTrack.track(100614, {
          type: e.isShowBasic ? "兜底酒店红包" : "酒店免费取消利益点+红包",
          buttonName: e.buttonName
        }), t.hasPopupShown = !0
      }))
    }
  }
});