require("../../../../../mergeTraincommon/script/user.js");
var e = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    loginInfo: {
      type: Object,
      value: {},
      observer: function(t) {
        t.isLogin || e.pushEvent("hxwx-new-txy-12306yd-show")
      }
    }
  },
  data: {
    traiinUserName: ""
  },
  methods: {
    login12306: function(t) {
      e.pushEvent("hxwx-new-txy-12306yd-click"), this.triggerEvent("toLogin")
    }
  }
});