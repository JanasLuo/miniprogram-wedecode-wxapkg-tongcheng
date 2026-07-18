var t = null,
  i = Date.now();
Component({
  properties: {
    data: {
      type: Array,
      value: []
    },
    travelIsShowMore: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    showPopup: !1,
    showPopupAnim: !1,
    isAnim: !1
  },
  methods: {
    pclick: function() {},
    cEv: function(t, e) {
      this.pushEvent({
        currentTarget: {
          dataset: {
            title: t,
            type: e,
            item: {
              showTime: Date.now() - i
            }
          }
        }
      })
    },
    close: function() {
      var i = this;
      this.data.isAnim || (this.setData({
        showPopupAnim: !1,
        isAnim: !0
      }), t && clearTimeout(t), t = setTimeout((function() {
        i.setData({
          showPopup: !1,
          isAnim: !1
        })
      }), 250))
    },
    onCloseClick: function() {
      this.cEv("出行权益弹窗关闭按钮", "travelmoreclose"), this.close()
    },
    onPopClick: function() {
      this.cEv("出行权益弹窗蒙层关闭", "travelmoresecondclose"), this.close()
    },
    click: function(t) {
      this.triggerEvent("click", {
        fromChildComp: !0,
        info: t.currentTarget.dataset
      })
    },
    pushEvent: function(t) {
      this.triggerEvent("pushEvent", {
        fromChildComp: !0,
        info: t.currentTarget.dataset
      })
    },
    showMore: function(e) {
      var o = this;
      this.data.isAnim || (this.setData({
        showPopup: !0,
        isAnim: !0
      }), this.pushEvent(e), t && clearTimeout(t), t = setTimeout((function() {
        i = Date.now(), o.setData({
          showPopupAnim: !0,
          isAnim: !1
        })
      }), 10))
    }
  }
});