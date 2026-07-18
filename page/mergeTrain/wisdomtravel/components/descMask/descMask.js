Component({
  properties: {
    visible: {
      type: Boolean,
      observer: function(t) {
        t && this.handleMaskShow()
      }
    },
    type: {
      type: String,
      value: "default"
    },
    content: {
      type: String,
      value: ""
    },
    title: String,
    currentData: {
      type: Object
    },
    tips: String
  },
  methods: {
    handleMaskShow: function() {
      var t = this,
        e = this.selectComponent("#mask"),
        n = this.data,
        i = n.title,
        s = n.tips;
      e && e.setConfig({
        title: i,
        tips: s,
        zIndex: 100,
        exeCloseFn: !0,
        closeFn: function() {
          return t.setData({
            visible: !1
          }), !0
        }
      }).show()
    },
    selectAdditional: function(t) {
      this.selectComponent("#mask").hide(), this.triggerEvent("selectAdditional", t.currentTarget.dataset.checked)
    },
    selectCancel: function(t) {
      this.selectComponent("#mask").hide(), this.triggerEvent("cancel")
    },
    selectConfirm: function(t) {
      this.selectComponent("#mask").hide(), this.triggerEvent("confirm")
    }
  }
});