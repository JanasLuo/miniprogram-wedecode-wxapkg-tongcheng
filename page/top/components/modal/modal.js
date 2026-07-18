Component({
  properties: {},
  data: {
    show: !1,
    title: "",
    content: "",
    showCancel: !0,
    cancelText: "取消",
    cancelColor: "#111",
    confirmText: "确定",
    confirmColor: "#00B075",
    success: null
  },
  methods: {
    showModal: function(o) {
      var c = o.title,
        n = void 0 === c ? "" : c,
        e = o.content,
        t = void 0 === e ? "" : e,
        i = o.showCancel,
        s = void 0 === i || i,
        a = o.cancelText,
        l = void 0 === a ? "取消" : a,
        d = o.cancelColor,
        r = void 0 === d ? "#111" : d,
        h = o.confirmText,
        f = void 0 === h ? "确定" : h,
        u = o.confirmColor,
        C = void 0 === u ? "#00B075" : u,
        m = o.success,
        v = void 0 === m ? function() {} : m;
      this.setData({
        show: !0,
        title: n,
        content: t,
        showCancel: s,
        cancelText: l,
        cancelColor: r,
        confirmText: f,
        confirmColor: C,
        success: v
      })
    },
    hideModal: function() {
      this.setData({
        show: !1
      })
    },
    handleConfirm: function() {
      var o = this.data.success;
      o && o({
        confirm: !0,
        cancel: !1
      }), this.hideModal()
    },
    handleCancel: function() {
      var o = this.data.success;
      o && o({
        confirm: !1,
        cancel: !0
      }), this.hideModal()
    }
  }
});