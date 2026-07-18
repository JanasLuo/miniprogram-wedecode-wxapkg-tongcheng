var e = require("../utils");
e.ajax, e.go, e.trackEvent, e.getFiveDays, e.getStorageSync, e.setStorageSync, getApp();
Component({
  properties: {
    isShowTaskBar: {
      type: Boolean,
      value: ""
    },
    fissionInfo: {
      type: Object,
      value: ""
    },
    signInfo: {
      type: Object,
      value: ""
    },
    signMileage: {
      type: String,
      value: ""
    }
  },
  data: {
    taskInfo: {}
  },
  methods: {
    clickShareFission: function() {
      this.triggerEvent("clickShareFission", {}), this.triggerEvent("closePopup")
    }
  },
  lifetimes: {
    attached: function() {},
    ready: function() {},
    detached: function() {}
  }
});