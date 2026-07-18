var t = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    sellOutData: {
      type: Object,
      value: null
    }
  },
  data: {
    visible: !1,
    shown: !1
  },
  methods: {
    show: function() {
      var t = this;
      this.setData({
        visible: !0
      }, (function() {
        setTimeout((function() {
          t.setData({
            shown: !0
          })
        }), 500)
      }))
    },
    hide: function() {
      var t = this;
      this.setData({
        shown: !1
      }, (function() {
        setTimeout((function() {
          t.setData({
            visible: !1
          })
        }), 500)
      }))
    }
  },
  lifetimes: {
    ready: function() {
      var e = this;
      t.pushEvent("trainDetailRec-show", {
        recScene: this.data.sellOutData.label,
        isTicketsLimited: this.data.sellOutData.tightFlag
      }), this.show(), setTimeout((function() {
        e.hide()
      }), 3500)
    }
  }
});