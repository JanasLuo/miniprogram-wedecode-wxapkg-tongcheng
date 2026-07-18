var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var o = arguments[e];
      for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (t[i] = o[i])
    }
    return t
  },
  e = "抱歉，本次预订机票未能成功，请重新查询并选择新航班；如需订购可拨打24小时服务热线95711进行电话预订。";
Component({
  properties: {
    errorModel: {
      type: Object,
      value: null,
      observer: function(t) {
        t && this.init()
      }
    }
  },
  data: {
    em: {},
    showActionSheet: !1,
    showDialog: !1
  },
  methods: {
    reset: function() {
      wx.hideToast(), this.setData({
        showDialog: !1,
        showActionSheet: !1
      })
    },
    setDftConfig: function(t) {
      var e = wx.tcUtil.get(t, "BOTTOM_NORMAL_BUTTON.text", ""),
        o = wx.tcUtil.get(t, "BOTTOM_NORMAL_BUTTON.action", ""),
        i = wx.tcUtil.get(t, "BOTTOM_HIGHLIGHT_BUTTON.text", ""),
        n = wx.tcUtil.get(t, "BOTTOM_HIGHLIGHT_BUTTON.action", "");
      wx.tcUtil.get(t, "TOP_TEXT.text", "") && (e && o || i && n) || (t.TOP_TEXT = {
        text: '<div style="text-align: center;">抱歉，本次预订机票未能成功，请重新查询并选择新航班；如需订购可拨打24小时服务热线95711进行电话预订。</div>'
      }, t.BOTTOM_NORMAL_BUTTON = {
        text: "重新查询",
        action: "jump_book1"
      }, t.BOTTOM_HIGHLIGHT_BUTTON = {})
    },
    init: function() {
      var o = this;
      this.reset();
      var i = t({}, this.data.errorModel, this.data.errorModel.elements);
      if (i.elements && delete i.elements, "dialog" === i.type) {
        var n = i.TOP_TITLE && i.TOP_TITLE.text,
          a = i.TOP_TEXT && i.TOP_TEXT.text,
          T = i.BOTTOM_NORMAL_BUTTON && i.BOTTOM_NORMAL_BUTTON.text,
          s = i.BOTTOM_HIGHLIGHT_BUTTON && i.BOTTOM_HIGHLIGHT_BUTTON.text;
        n && (i.title = n), a && (i.text = a), T && (i._cancelText = T), s && (i._confirmText = s), this.setDftConfig(i), this.data.showDialog = !0, this.data.showActionSheet = !1
      } else if ("actionSheet" === i.type) this.setDftConfig(i), i._contentStyle = ";", i._transitionStyle = ";background: linear-gradient(to bottom, #EAFEF9, #FFFFFF) 0 0 / 100% 470rpx no-repeat, #fff;", this.data.showActionSheet = !0, this.data.showDialog = !1;
      else if ("toast" === i.type) {
        var r = wx.tcUtil.get(i, "KEY_TEXT.text", e);
        wx.showToast({
          title: r,
          icon: "none",
          duration: r.length <= 12 ? 2e3 : 3e3,
          complete: function() {
            o.triggerEvent("toastEnd", i)
          }
        })
      }
      this.setData({
        em: i,
        showDialog: this.data.showDialog,
        showActionSheet: this.data.showActionSheet
      }), this.triggerEvent("errorCodeShow", i)
    },
    cancelHandle: function() {
      this.dialogBtnHandle("BOTTOM_NORMAL_BUTTON")
    },
    confirmHandle: function() {
      this.dialogBtnHandle("BOTTOM_HIGHLIGHT_BUTTON")
    },
    dialogBtnHandle: function(t) {
      this.triggerEvent("buttonHandle", {
        errorModel: this.data.em,
        type: t
      })
    },
    asBtnHandle: function(t) {
      var e = t.currentTarget.dataset.type;
      this.triggerEvent("buttonHandle", {
        errorModel: this.data.em,
        type: e
      })
    },
    closeDialog: function() {
      this.setData({
        showDialog: !1
      })
    },
    closeAction: function() {
      this.setData({
        showActionSheet: !1
      })
    },
    close: function() {
      "dialog" === this.data.em.type ? this.closeDialog() : "actionSheet" === this.data.em.type && this.closeAction()
    }
  }
});