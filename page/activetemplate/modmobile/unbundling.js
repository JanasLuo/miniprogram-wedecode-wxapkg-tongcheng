var e = "../../../util/",
  t = require(e + "userInfo.js"),
  n = (require(e + "api.js"), require(e + "common.js")),
  a = require(e + "util.js"),
  o = "page/activetemplate/modmobile/unbundling";
getApp();
Page({
  data: {
    from: 0,
    resP: ["1、会员等级会按照各个渠道消费行为重新核算等级，可能导致等级降级；", "2、30天内解绑次数超过1次或者每个账户累计解绑3次后，里程将会分开累计，可分别在微信小程序和APP内进行查询。", "3、酒店返现按照获得来源分别归于APP和微信账号内；", "4、勋章及权益均会归于同程旅行APP账号下，微信账号下会清空"],
    _mobile: ""
  },
  onLoad: function(e) {
    2 == e.from && (this.data.resP.push("4、黑鲸会员归属于原微信账号。"), this.setData({
      resP: this.data.resP
    })), n.ev(o, "2000", "确认绑定页面", "^进入^", "微信同程入口-组件-小程序", "绑定手机号组件"), this.setData({
      mobile: e.mobile || "",
      from: e.from,
      _mobile: this.maskMobile(e.mobile || "")
    }), this.userqyremind()
  },
  userqyremind: function() {
    var e = this;
    t.getUnionid((function(t, n, o, i) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/userasset_ext",
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        data: {
          openId: n,
          unionId: t,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: 2 == e.data.from ? e.data.mobile : ""
        },
        method: "POST",
        success: function(t) {
          if (0 == t.data.RspCode) {
            var n = t.data.Data;
            e.setData({
              mindObj: n
            })
          }
        }
      })
    }))
  },
  gotokefu: function() {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=https%3A%2F%2Flivechat.ly.com%2Fout%2Fchat%3FProductId%3D55%26SourceType%3D16%26PageId%3D550008%26FPage%3D%252Fpage%252Factivetemplate%252Fmodmobile%252Findex"
    }), 1 == this.data.pageState && n.ev(o, "2000", "确认解绑页面", "^操作:联系客服", "微信同程入口-修改手机号-小程序", "原手机号校验页面"), 2 == this.data.pageState && this.data.newinputphonecaninput && n.ev(o, "2000", "确认解绑页面", "^操作:联系客服", "微信同程入口-修改手机号-小程序", "微信手机号校验页面")
  },
  maskMobile: function(e) {
    if (!e || "string" != typeof e) return "";
    var t = e.replace(/\D/g, "");
    if (t.length < 11) return e;
    var n = t.substring(0, 3),
      a = t.substring(t.length - 3);
    return n + "*".repeat(t.length - 6) + a
  },
  confirmUnbundling: function() {
    var e = this;
    wx.showModal({
      title: "温馨提示",
      content: 1 == this.data.from ? "解绑后，相关资产需要重新绑定新的手机号才可恢复" : "解绑成功后，将用" + this.data._mobile + "这个手机号与您现在的微信号绑定",
      cancelText: "暂不解绑",
      confirmText: "确认解绑",
      success: function(t) {
        t.confirm && (1 == e.data.from ? e.byUnionidOutBind() : e.byMobileOutBind())
      }
    })
  },
  byUnionidOutBind: function() {
    t.getUnionid((function(e, t, i, s) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/outbind",
        data: {
          openId: t,
          unionId: e,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        method: "POST",
        success: function(e) {
          0 == e.data.RspCode && e.data.Data && e.data.Data.IsSuccess ? (wx.redirectTo({
            url: "/page/activetemplate/bindnew/index?from=jiebang&bindoption=%7B%22successAction%22%3A%22navigateBack%22%2C%22link%22%3A%22%22%2C%22backnum%22%3A2%7D"
          }), n.ev(o, "2000", "确认绑定页面", "^点击解绑按钮^成功", "微信同程入口-组件-小程序", "绑定手机号组件")) : (wx.showModal({
            content: e.data.Data.ErrMsg || "解绑失败",
            showCancel: !1
          }), n.ev(o, "2000", "确认绑定页面", "^点击解绑按钮^失败", "微信同程入口-组件-小程序", "绑定手机号组件"))
        },
        complete: function() {}
      })
    }))
  },
  byMobileOutBind: function() {
    var e = this;
    t.getUnionid((function(t, i, s, c) {
      a.requestData({
        url: "https://wx.17u.cn/xcxpubapi/member/outbindandbindbymobile_Ext",
        data: {
          openId: i,
          unionId: t,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          mobile: e.data.mobile
        },
        header: {
          "Content-Type": "application/json",
          sectoken: c
        },
        method: "POST",
        success: function(e) {
          0 == e.data.RspCode && e.data.Data && e.data.Data.IsSuccess ? (wx.showToast({
            icon: "success",
            title: "绑定成功",
            duration: 1500
          }), n.ev(o, "2000", "确认绑定页面", "^点击解绑按钮^成功", "微信同程入口-组件-小程序", "绑定手机号组件"), wx.navigateBack({
            delta: 3
          })) : (n.ev(o, "2000", "确认绑定页面", "^点击解绑按钮^失败", "微信同程入口-组件-小程序", "绑定手机号组件"), wx.showModal({
            content: e.data.Data.ErrMsg || "解绑失败",
            showCancel: !1
          }))
        },
        complete: function() {}
      })
    }))
  },
  onShareAppMessage: function() {}
});