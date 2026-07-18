Component({
  properties: {
    appinfo: {
      type: Object,
      value: {},
      observer: function(t) {}
    },
    appid: String,
    version: {
      type: String,
      value: "release"
    },
    path: String
  },
  data: {
    canNavApp: wx.canIUse && wx.canIUse("navigator.target")
  },
  lifetimes: {
    ready: function() {}
  },
  ready: function() {},
  methods: {
    appJump: function(t) {
      var a = this,
        e = this.data,
        i = e.appid,
        n = e.appinfo,
        o = e.path,
        p = e.version,
        r = i || n && n.appid;
      r && wx.navigateToMiniProgram({
        appId: r,
        path: o || n.path,
        extraData: {
          foo: "bar"
        },
        envVersion: p || n.version,
        success: function() {
          a.onNavigateSuccess()
        },
        fail: function() {
          a.onNavigateFail()
        },
        complete: function() {
          a.onNavigateComplete()
        }
      })
    },
    onNavigateSuccess: function(t) {
      this.triggerEvent("success", this.data.appinfo)
    },
    onNavigateFail: function(t) {
      this.triggerEvent("fail")
    },
    onNavigateComplete: function(t) {
      this.triggerEvent("complete")
    },
    onNavigateTap: function() {
      this.triggerEvent("tap")
    }
  }
});