Component({
  options: {
    virtualHost: !0
  },
  properties: {
    zIndex: {
      type: String,
      value: "10000"
    },
    clsName: {
      type: String,
      value: ""
    }
  },
  data: {
    isRootPortal: wx.elong_utils.isSdkPass("2.25.2")
  }
});