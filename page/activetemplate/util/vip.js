var n = "../../../util/",
  e = (require(n + "common.js"), require(n + "util.js")),
  t = require(n + "userInfo.js"),
  o = "https://wx.17u.cn/weimob/MemberDayc/";
module.exports = {
  getRefundStatus: function() {
    return new Promise((function(n, u) {
      t.getUnionid((function(t, u, i, s) {
        e.requestData({
          url: "".concat(o, "GetRefundStatus"),
          data: {
            unionId: t
          },
          header: {
            "Content-Type": "application/json",
            sectoken: s
          },
          method: "POST",
          success: function(e) {
            200 == e.statusCode && e.data ? n(e.data) : n(!1)
          },
          fail: function() {
            n(!1)
          }
        })
      }))
    }))
  },
  joinRefund: function(n) {
    return new Promise((function(u, i) {
      t.getUnionid((function(t, u, i, s) {
        e.requestData({
          url: "".concat(o, "JoinRefund"),
          data: {
            unionId: t,
            refId: n
          },
          header: {
            "Content-Type": "application/json",
            sectoken: s
          },
          method: "POST",
          success: function(n) {
            3030 == n.data.rspCode ? console.log("参与成功") : console.log("参与失败")
          }
        })
      }))
    }))
  }
};