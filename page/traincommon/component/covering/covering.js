getApp();
Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    specialStyle: {
      type: String,
      value: "background:rgba(0,0,0,0.5)"
    },
    specialCloseClass: {
      type: String,
      value: ""
    },
    showClose: {
      type: Boolean,
      value: !1
    },
    isShow: {
      type: Boolean,
      value: !1,
      observer: function(e, o) {
        e || (wx.hideLoading(), this.hideCallBack && this.hideCallBack())
      }
    },
    showLoading: {
      type: Boolean,
      value: !1,
      observer: function(e, o) {
        e && !o ? wx.showLoading({
          title: "加载中..."
        }) : wx.hideLoading()
      }
    }
  },
  data: {},
  methods: {
    hideCallBack: function() {
      this.triggerEvent("hideCallBack", {}, {})
    },
    closeCallBack: function() {
      this.triggerEvent("closeCallBack", {}, {})
    },
    noAction: function() {}
  }
});