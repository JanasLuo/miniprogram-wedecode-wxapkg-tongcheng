Component({
  properties: {
    mzTipsList: {
      type: Array,
      value: []
    },
    outStyle: {
      type: Boolean,
      value: !1
    },
    hideCheck: {
      type: Boolean,
      value: !1
    },
    acceptOtherSeat: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && this.setData({
          checked: !0
        })
      }
    },
    isFree: Boolean,
    showPayMZTips: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    checked: !1,
    isFT: !1
  },
  attached: function() {
    var e = getCurrentPages();
    if (e && e.length > 0) {
      var t = e[e.length - 1];
      if (t && t.data && t.data.transferType) {
        var a = "FT" == t.data.transferType || "TF" == t.data.transferType;
        this.setData({
          isFT: a
        })
      }
    }
  },
  methods: {
    select: function(e) {
      var t = this,
        a = this.data.checked;
      a = !a, this.triggerEvent("acceptOtherSeat", {
        accept: a,
        cb: function() {
          t.setData({
            checked: a
          })
        }
      })
    }
  }
});