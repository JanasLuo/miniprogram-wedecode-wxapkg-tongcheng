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
    noCityInfo: {
      type: Boolean,
      value: !1
    },
    fromPage: {
      type: String,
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
    toOpen: function() {
      this.cancel(), this.triggerEvent("startGeo", {
        isAuthor: !1
      })
    },
    aniEnd: function() {
      this.data.isShow || this.setData({
        showDom: !1
      })
    }
  }
});