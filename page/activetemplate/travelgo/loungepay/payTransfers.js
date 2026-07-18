var e = getApp(),
  a = require("../../../../util/util.js");
require("../../../../util/api.js");
Page({
  data: {
    popState: !1,
    projectTag: "",
    subType: "",
    errorText: "",
    payConf: {},
    payData: {}
  },
  onLoad: function(e) {
    this.lang = e.lang || "en", this.projectTag = e.projectTag, this.subType = e.subType || "", this.getPayData(e), this.payLounge(e)
  },
  onShow: function() {
    e.globalData.indexTag = !1
  },
  getPayData: function(a) {
    var n = {};
    if ("flight" == this.projectTag) n.url = "https://wx.17u.cn/flighti18napi/api/AncillaryRetail/Payment", n.param = {
      openId: wx.getStorageSync("tongcheng.openid"),
      unionId: wx.getStorageSync("tongcheng.unionid"),
      memberId: wx.getStorageSync("tongcheng.memberid1"),
      orderSerialNo: a.orderSerialNo,
      channel: 1047,
      payMoney: a.payMoney,
      paymentType: "1"
    }, n.header = {
      "content-type": "application/json"
    };
    else if ("train" == this.projectTag) {
      var t = this.subType;
      t && 0 == t ? (n.url = "https://wx.17u.cn/internationalapi/trainorder/payV2", n.param = {
        para: JSON.stringify({
          languageType: a.languageType,
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          encodeOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          encodeUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          channel: 1047,
          orderNo: a.orderSerialNo,
          memberId: wx.getStorageSync("tongcheng.memberid1"),
          currency: a.currency,
          platId: 982
        })
      }, n.header = {
        "content-type": "application/x-www-form-urlencoded"
      }) : t && 1 == t ? (n.url = "https://wx.17u.cn/ossapi/bookingFee/couponPackagePay", n.param = {
        currency: a.currency,
        locale: a.lang,
        memberId: encodeURIComponent(wx.getStorageSync("tongcheng.memberid1")),
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        platId: 982,
        channel: 1047,
        orderNo: a.orderSerialNo
      }, n.header = {
        "content-type": "application/json;charset=UTF-8",
        "Authority-Token": "4da54ee1a4d746f7885ea8fc20d63c0c"
      }) : (n.url = "https://wx.17u.cn/internationalapi/viproom/pay", n.param = {
        para: JSON.stringify({
          languageType: a.languageType,
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          channel: 1047,
          serialId: a.orderSerialNo,
          memberId: wx.getStorageSync("tongcheng.memberid")
        })
      }, n.header = {
        "content-type": "application/x-www-form-urlencoded"
      })
    } else if ("interflight" == this.projectTag) {
      var o = this.subType;
      if (o && 0 == o) {
        var r = a.isPaymentMO,
          i = "2" == a.wArea;
        if (r) {
          n.url = "https://wx.17u.cn/iflightapi/json/validatePay.html", n.requestType = "post";
          var p = [];
          a.subOrderList && (p = JSON.parse(decodeURIComponent(a.subOrderList))), n.param = {
            memberid: a.memberid,
            serialId: a.orderSerialNo,
            traceId: a.traceId || "UNKNOWN",
            amount: a.payMoney || "",
            tradeNo: a.tradeNo || "",
            changeSerialId: a.changeSerialId || "",
            openId: wx.getStorageSync("tongcheng.openid"),
            unionId: wx.getStorageSync("tongcheng.unionid"),
            aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
            aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
            sectoken: e.globalData.TCsectoken,
            refId: e.globalData.wxrefid || "319527329",
            currency: a.currency,
            appVersion: e.appVersion,
            needFormat: 1,
            serialType: a.serialType,
            uniqSerialId: a.uniqSerialId || "",
            subOrderList: p
          }
        } else n.url = "https://wx.17u.cn/iflightapi/json/generatePayParam.html", n.param = {
          memberid: a.memberid,
          serialId: a.orderSerialNo,
          traceId: a.traceId || "UNKNOWN",
          amount: a.payMoney || "",
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          esUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          sectoken: e.globalData.TCsectoken,
          refId: e.globalData.wxrefid || "319527329",
          currency: a.currency,
          appVersion: e.appVersion
        };
        n.header = i ? {
          "wi-hk-token": "tcMiniProgram",
          "content-type": "application/json"
        } : {
          "wi-token": "tcMiniProgram",
          "content-type": "application/json"
        }
      } else o && 1 == o && (n.url = "https://wx.17u.cn/globaliflightapi/order/payment.html", n.requestType = "get", n.param = {
        orderSerialNo: a.orderSerialNo,
        payMoney: a.payMoney || "",
        openId: wx.getStorageSync("tongcheng.openid"),
        channel: 852
      })
    }
    this.payData = n
  },
  handleResponse: function(e) {
    if ("flight" == this.projectTag) {
      var a = e.Success && e.Data && e.Data.tenAppPay || {};
      return this.payConf = {
        timeStamp: a.timeStamp,
        nonceStr: a.nonceStr,
        package: a.package_,
        signType: a.signType || "MD5",
        sign: a.sign
      }, e.Success && e.Data && e.Data.tenAppPay
    }
    return "train" == this.projectTag ? (n = this.subType) && 0 == n ? (a = e.respBody || {}, this.payConf = {
      timeStamp: a.timeStamp,
      nonceStr: a.nonceStr,
      package: a.package,
      signType: a.signType || "MD5",
      sign: a.paySign
    }, e.respBody) : n && 1 == n ? (a = e.data || {}, this.payConf = {
      timeStamp: a.timeStamp,
      nonceStr: a.nonceStr,
      package: a.packageStr,
      signType: a.signType || "MD5",
      sign: a.paySign
    }, e.data) : (a = e.respBody && e.respBody.tenAppPay || {}, this.payConf = {
      timeStamp: a.timeStamp,
      nonceStr: a.nonceStr,
      package: a.package_,
      signType: a.signType || "MD5",
      sign: a.sign
    }, e.respBody && e.respBody.tenAppPay) : "interflight" == this.projectTag ? (n = this.subType) && 1 == n ? (a = e.data && e.data.tenAppPay || {}, this.payConf = {
      timeStamp: a.timeStamp,
      nonceStr: a.nonceStr,
      package: a.package_,
      signType: a.signType || "MD5",
      sign: a.sign
    }, e.data && e.data.tenAppPay) : (a = e.data && e.data.package || {}, this.payConf = {
      timeStamp: a.timeStamp,
      nonceStr: a.nonceStr,
      package: a.myPackage,
      signType: a.signType || "MD5",
      sign: a.paySign
    }, e.data && e.data.package) : void 0;
    var n
  },
  payLounge: function(e) {
    var n = this,
      t = this.payData;
    a.requestData({
      canDowngrade: !0,
      url: t.url,
      data: t.param,
      timeout: 8e3,
      method: t.requestType || "POST",
      header: t.header,
      success: function(a) {
        200 == a.statusCode && a.data && n.handleResponse(a.data) ? n.pay(e) : n.goBack()
      },
      fail: function(e) {
        n.goBack()
      },
      complete: function() {}
    })
  },
  goBack: function() {
    var e = this;
    this.setData({
      popState: !0,
      errorText: this.getErrorDesc()
    }), setTimeout((function() {
      e.setData({
        popState: !1
      }), wx.navigateBack()
    }), 3e3)
  },
  getErrorDesc: function() {
    return "Oops! An error occurred. Please try again."
  },
  pay: function(e) {
    console.log("11111"), wx.requestPayment({
      timeStamp: this.payConf.timeStamp,
      nonceStr: this.payConf.nonceStr,
      package: this.payConf.package,
      signType: this.payConf.signType || "MD5",
      paySign: this.payConf.sign,
      success: function(a) {
        e && e.successUrl ? wx.navigateTo({
          url: "/page/home/webview/webview?src=" + e.successUrl
        }) : wx.navigateBack()
      },
      fail: function(a) {
        console.log(a.errMsg), "requestPayment:fail" == a.errMsg ? setTimeout((function() {
          e && e.failUrl ? wx.navigateTo({
            url: "/page/home/webview/webview?src=" + e.failUrl
          }) : wx.navigateBack()
        }), 1e3) : "requestPayment:fail cancel" == a.errMsg && ("2" == e.wArea ? e && e.failUrl && wx.navigateTo({
          url: "/page/home/webview/webview?src=" + e.failUrl
        }) : wx.navigateBack())
      }
    })
  }
});