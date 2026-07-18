Component({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    },
    nightAlertData: {
      type: Object,
      value: {}
    }
  },
  data: {
    nightAlertExtendConfig: {
      btnContainerStyle: "display: none;"
    }
  },
  methods: {
    onCloseNightAlert: function() {
      this.setData({
        visible: !1
      })
    }
  }
});