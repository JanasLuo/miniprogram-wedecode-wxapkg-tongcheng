require("../../../../../../mergeTraincommon/script/tUtil").getMiniAppTipsData(), Component({
  properties: {},
  data: {
    hxTips: "",
    show: !1,
    stuList: [],
    leftBtnText: "",
    rightBtnText: ""
  },
  methods: {
    init: function(t) {
      this.setData({
        hxTips: t.hxTips,
        stuList: t.stuList,
        leftBtnText: t.leftBtnText,
        rightBtnText: t.rightBtnText
      }), this.leftBtnFn = t.leftBtnFn, this.rightBtnFn = t.rightBtnFn
    },
    close: function() {
      this.data.show && this.setData({
        show: !1
      })
    },
    show: function() {
      this.setData({
        show: !0
      })
    },
    tapLeftBtnFn: function() {
      this.close(), this.leftBtnFn && this.leftBtnFn()
    },
    tapRightBtnFn: function() {
      this.close(), this.rightBtnFn && this.rightBtnFn()
    }
  }
});