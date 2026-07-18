var e = require("".concat("../../../../../", "util/userInfo")),
  r = {
    memberid: "",
    elCardNo: "",
    getMemberid: function() {
      try {
        var r = this;
        return r.memberid = wx.getStorageSync("tongcheng.memberid1"), r.memberid || e.getUnionid((function(e, t, o, n) {
          r.memberid = o
        })), r.memberid
      } catch (r) {
        return console.log(r), ""
      }
    },
    getElCardNo: function() {
      var r = this;
      try {
        return this.elCardNo = wx.elong_api.getStorageSync("elCardNo"), this.elCardNo || e.getElongCardNo().then((function(e) {
          e && e.cardNo && (r.elCardNo = e.cardNo)
        })), this.elCardNo
      } catch (e) {
        return console.log(e), ""
      }
    }
  };
module.exports = r;