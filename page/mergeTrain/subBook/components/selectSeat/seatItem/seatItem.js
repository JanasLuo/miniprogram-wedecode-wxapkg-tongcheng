Component({
  properties: {
    item: {
      type: Object,
      value: {}
    },
    index: {
      type: Number,
      value: 0
    },
    total: {
      type: Number,
      value: 0,
      observer: function(t) {
        t || 0 === this.data.num || this.cancelSelect()
      }
    },
    chooseTotal: {
      type: Number,
      value: 0
    }
  },
  data: {
    num: 0,
    plusDisabled: !1
  },
  methods: {
    moduleTap: function() {
      1 === this.data.total && (0 === this.data.num ? (this.triggerEvent("reset", {
        excludeIdx: this.data.index
      }), this.add(null, !0)) : this.sub(null, !0))
    },
    sub: function(t, e) {
      this.data.num < 1 || (this.setData({
        num: this.data.num - 1
      }), this.emitChange("sub", !(!t && !0 !== e)))
    },
    add: function(t, e) {
      var a = this.data,
        i = a.chooseTotal,
        n = a.total;
      !e && i >= n || (this.setData({
        num: this.data.num + 1
      }), this.emitChange("add", !(!t && !0 !== e)))
    },
    setNum: function(t) {
      t !== this.data.num && (this.setData({
        num: t
      }), this.emitChange())
    },
    cancelSelect: function() {
      this.setNum(0)
    },
    emitChange: function(t, e) {
      var a = this.data,
        i = a.num,
        n = a.index;
      this.triggerEvent("change", {
        num: i,
        index: n,
        notUserTrigger: !e,
        operaType: t || ""
      })
    }
  }
});