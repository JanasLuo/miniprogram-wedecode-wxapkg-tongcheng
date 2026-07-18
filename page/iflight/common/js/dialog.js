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
      e = void 0 === c ? "抱歉，查询失败，请重新查询，也可致电95711，专属客服为您服务" : c,
      i = o.showCancel,
      a = void 0 !== i && i,
      l = o.confirmText,
      r = void 0 === l ? "重新查询" : l,
      f = o.confirmColor,
      u = void 0 === f ? "#19c580" : f,
      d = o.cancelText,
      s = o.cancelColor,
      m = void 0 === s ? "#666" : s,
      v = o.confirmFun,
      h = o.confirmParams,
      y = o.cancelFun,
      C = o.cancelParams,
      F = o.buttonStyle,
      g = void 0 === F ? "primary" : F,
      p = o.overlayClose,
      w = void 0 !== p && p;
    return "primary" === g && (u = "#fff"), a = a || !a && !!d, d = d || "我再试试", this.setData({
      dialog: {
        show: !0,
        title: t,
        content: e,
        buttonStyle: g,
        showCancel: a,
        confirmText: r,
        cancelText: d,
        confirmFun: function() {
          v && "function" == typeof v && (h ? v(h) : v())
        },
        cancelFun: function() {
          y && "function" == typeof y && (C ? y(C) : y())
        },
        confirmButtonStyle: "color: " + u + ";",
        cancelButtonStyle: "color: " + m + ";",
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