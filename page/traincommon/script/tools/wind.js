var o = null,
  n = {
    showToast: function(n, t, i, e) {
      if (n) {
        var c = e;
        return "function" == typeof t ? (c = t, t = null) : "function" == typeof i && (c = i, i = null), wx.showToast({
          title: n,
          icon: t || "none",
          mask: !0,
          duration: i || 2e3
        }), o && clearTimeout(o), c ? o = setTimeout(c, i || 2e3) : void 0
      }
    },
    hideToast: function() {
      wx.hideToast()
    },
    showLoading: function(o) {
      wx.showLoading({
        title: o || "加载中...",
        mask: !0
      })
    },
    hideLoading: function() {
      wx.hideLoading()
    },
    showAlert: function(o, n, t, i, e) {
      wx.tcValidate.isFunction(n) ? (i = n, n = null) : wx.tcValidate.isFunction(t) && (i = t, t = null), wx.showModal({
        content: o || "",
        title: e || "",
        showCancel: !1,
        confirmText: n || "确定",
        confirmColor: t || "#00C777",
        success: function(o) {
          i && i(o)
        }
      })
    },
    showAlertMsg: function(o, n) {
      this.showAlert(o.msg, o.btnText, o.btnColor, n, o.title)
    },
    showConfirm: function(o, n, t, i, e, c, s) {
      wx.showModal({
        content: o || "",
        title: c || "",
        showCancel: !0,
        cancelText: i || "我知道了",
        cancelColor: s || "#999",
        confirmText: n || "确定",
        confirmColor: t || "#00C777",
        success: function(o) {
          e && e(o.confirm)
        }
      })
    },
    showConfirmMsg: function(o, n) {
      this.showConfirm(o.msg, o.confirmText, o.confirmColor, o.cancelText, n, o.title, o.cancelColor)
    }
  };
module.exports = n;