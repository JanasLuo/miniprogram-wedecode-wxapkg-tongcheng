var e = require("../../../mergeTraincommon/script/tUtil");
module.exports = {
  jumpDetailPage: function(r) {
    var a = function(e, r, a) {
      return r in e ? Object.defineProperty(e, r, {
        value: a,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[r] = a, e
    }({
      chooseCertType: r.chooseCertType,
      depDate: r.depDate,
      operat: r.isAdd ? 1 : 2,
      isLogin: r.isLogin ? 1 : 0,
      userName: r.userName || "",
      passenger: r.isAdd ? "" : JSON.stringify(r.passenger),
      trainInfo: r.trainInfo || "",
      hx: r.hx || "",
      isGrab: r.isGrab ? 1 : 0,
      isAddSelf: r.isAddSelf || 0,
      showStatus: r.showStatus || "",
      letIdCardGo: r.letIdCardGo ? 1 : 0,
      cardOverTime: r.cardOverTime ? 1 : 0,
      isPerfect: r.isPerfect ? 1 : 0,
      from: r.from
    }, "depDate", r.depDate || "");
    wx.navigateTo({
      url: "/page/mergeTrain/newpassenger/detail/detail" + e.toUrlArgs(a)
    })
  }
};