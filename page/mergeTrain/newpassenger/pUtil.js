var e = require("../../mergeTraincommon/script/tUtil.js"),
  a = {
    data: {},
    evtVal: {}
  };
module.exports = {
  getHxBookPageIdx: function() {
    return e.findMuchPageUrlAt(["page/mergeTrain/wisdomtravel/book2/book2"])
  },
  getHxBookPage: function() {
    var e = this.getHxBookPageIdx();
    return e > -1 ? getCurrentPages()[e] : null
  },
  back2HxBook: function() {
    var e = this.getHxBookPageIdx();
    if (e > -1) {
      var a = getCurrentPages();
      wx.navigateBack({
        delta: a.length - e - 1
      })
    }
  },
  initHxData: function(t) {
    a.data = t || {}, a.evtVal = e.getStorage("hx_minix_hunterInfo_passenger") || {}
  },
  addHxNewChildEvt: function(t, n) {
    var i = a.data,
      r = i.isTrainTrain,
      o = i.isTrainPlane,
      g = i.transferType;
    if (r || o) {
      var s = (n = n || {}).isLogin;
      delete n.isLogin;
      var d = Object.assign({
        transferType: g,
        isLogin: s ? 1 : 0
      }, n);
      e.pushEvent(t, d)
    }
  },
  addHxEvt: function(t, n) {
    if (a.data.flag) {
      n || (n = {});
      var i = n.isLogin;
      delete n.isLogin, n = Object.assign({
        channel: "慧行",
        "常旅模块": i ? "自购" : "电子客票"
      }, n), n = Object.assign({}, a.evtVal, n), e.pushEvent(t, n)
    }
  }
};