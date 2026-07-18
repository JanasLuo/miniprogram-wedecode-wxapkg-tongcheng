var e = require("../../../util/userInfo"),
  a = (require("../../../util/api"), require("../../../util/util"));
Page({
  data: {
    mobile: "",
    isfail: !1,
    failmsg: ""
  },
  onLoad: function(e) {
    this.setData({
      mobile: e.mobile
    })
  },
  nexttap: function() {
    var t = this;
    e.getUnionid((function(e, i, n, o) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/iscancancelbymobile_ext",
        header: {
          "Content-Type": "application/json",
          sectoken: o
        },
        data: {
          openId: i,
          unionId: e,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: t.data.mobile
        },
        method: "POST",
        success: function(e) {
          var a = "",
            i = !1;
          e.data.Data.IsSuccess && "0" == e.data.Data.ErrCode ? i = !0 : a = e.data.Data.ErrMsg, i ? wx.redirectTo({
            url: "/page/activetemplate/bindnew/outbind?fromType=1&mobile=" + this.data.mobile
          }) : t.setData({
            isfail: !0,
            failmsg: a
          })
        }
      })
    }))
  },
  returnbtn: function() {
    wx.navigateBack({
      delta: 1
    })
  }
});