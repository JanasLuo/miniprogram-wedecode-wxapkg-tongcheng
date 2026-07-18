Component({
  properties: {
    isShow: {
      type: Boolean,
      value: null,
      observer: function(t) {
        t && this.setData({
          showDom: t
        })
      }
    },
    curCity: {
      type: Object,
      value: ""
    }
  },
  data: {
    isShow: !1,
    showDom: !1
  },
  methods: {
    cancel: function() {
      this.setData({
        isShow: !1
      })
    },
    change: function() {
      this.cancel(), this.triggerEvent("changecity")
    },
    aniEnd: function() {
      this.data.isShow || this.setData({
        showDom: !1
      })
    }
  }
});