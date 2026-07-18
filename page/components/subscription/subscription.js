var t = require("./subscriptionCom.js");
Component({
  properties: {
    tipsTxt: {
      type: String,
      value: ""
    },
    showGuide: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    showTips: !1,
    showsetting: !1,
    tmplIdsLen: 0
  },
  methods: {
    closeMask: function() {
      this.setData({
        showTips: !1
      })
    }
  },
  attached: function() {
    var s = this,
      e = !0,
      o = getCurrentPages(),
      a = "nopage";
    o && o.length && (a = o[o.length - 1].route);
    var i = "";
    t.SubscriptionCallBack[a] = {
      start: function() {
        clearTimeout(i), i = setTimeout((function() {
          e && 2 == t.canSubscribe() && s.setData({
            showTips: !0,
            tmplIdsLen: t.tmplIdsInfo.tmplIdsLen || 0
          }), e = !0
        }), 1e3)
      },
      success: function(t) {},
      fail: function(t) {
        t && "20004" == t.errCode && s.data.showGuide && s.setData({
          showsetting: !0
        })
      },
      complete: function() {
        e = !1, s.data.showTips && s.setData({
          showTips: !1
        })
      }
    }
  }
});