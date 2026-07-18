getApp();
Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    customModel: {
      type: Boolean,
      value: !1
    },
    confirmMsg: {
      type: Object,
      value: {}
    },
    isShowConfirm: {
      type: Boolean,
      value: !1
    },
    specialCoverStyle: {
      type: String,
      value: ""
    },
    specialCoverCloseClass: {
      type: String,
      value: ""
    },
    isShowCoveringClose: {
      type: Boolean,
      value: !1
    },
    action_for: {
      type: String,
      value: ""
    },
    openType: {
      type: String,
      value: ""
    }
  },
  methods: {
    cancelEvent: function() {
      this.triggerEvent("cancelEvent", {}, {})
    },
    confirmEvent: function() {
      this.triggerEvent("confirmEvent", {}, {})
    },
    hideCoverCallBack: function() {
      this.triggerEvent("hideCoverCallBack", {}, {})
    },
    closeIconCallBack: function() {
      this.triggerEvent("closeIconCallBack", {}, {})
    }
  }
});