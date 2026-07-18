Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = {
  cancelFun: function(o) {
    this.data.dialog.cancelFun(o)
  },
  confirmFun: function() {
    this.data.dialog.confirmFun()
  },
  wxShowModal: function(o) {
    var n = o.title,
      t = void 0 === n ? "温馨提示" : n,
      c = o.content,
      e = void 0 === c ? "不好意思哦，有点儿小问题。" : c,
      i = o.showCancel,
      a = void 0 !== i && i,
      l = o.confirmText,
      r = void 0 === l ? "重新查询" : l,
      u = o.confirmColor,
      f = void 0 === u ? "#19c580" : u,
      s = o.cancelText,
      d = o.cancelColor,
      m = void 0 === d ? "#666" : d,
      v = o.confirmFun,
      h = o.confirmParams,
      C = o.cancelFun,
      F = o.cancelParams,
      g = o.overlayClose,
      w = void 0 !== g && g;
    return a = a || !a && !!s, s = s || "我再试试", this.setData({
      dialog: {
        show: !0,
        title: t,
        content: e,
        showCancel: a,
        confirmText: r,
        cancelText: s,
        confirmFun: function() {
          v && "function" == typeof v && (h ? v(h) : v())
        },
        cancelFun: function() {
          C && "function" == typeof C && (F ? C(F) : C())
        },
        confirmButtonStyle: "color: " + f,
        cancelButtonStyle: "color: " + m,
        overlayClose: w
      }
    }), o
  },
  dialogClose: function() {
    var o = this.data.dialog;
    o.show = !1, o.showCancel = !1, o.dialogConfirm = function() {}, this.setData({
      dialog: o
    })
  }
};