Page({
  data: {
    show: !1,
    wxrefid: "",
    refid: "",
    bind: "",
    inviteFlag: "",
    fromFlag: ""
  },
  onLoad: function(e) {
    this.setData({
      show: !0,
      wxrefid: e.wxrefid,
      refid: e.refid,
      bind: e.bind,
      inviteFlag: e.inviteFlag || "",
      fromFlag: e.fromFlag || ""
    })
  },
  onGradeChange: function(e) {
    var o = e.detail.grade;
    console.log("onGradeChange", o)
  },
  onPageScroll: function(e) {
    this.selectComponent("#memberComp").onPageScroll(e)
  },
  onShareAppMessage: function(e) {
    return this.selectComponent("#memberComp").onShareAppMessage(e)
  },
  onReachBottom: function(e) {
    this.selectComponent("#memberComp").onReachBottom(e)
  },
  onPullDownRefresh: function() {
    this.selectComponent("#memberComp").onPullDownRefresh()
  }
});