var t = "../../../util/",
  a = require(t + "userInfo.js"),
  e = (require(t + "api.js"), require(t + "common.js")),
  i = require(t + "util.js"),
  n = require("../util/commonUtils.js"),
  s = (getApp(), "https://wx.17u.cn/wcsign/actcenter/"),
  r = a.getUnionid,
  o = function(t, a, i) {
    e.ev("/page/activetemplate/center/detail", 2e3, t, a, "运营活动_奖励详情", i)
  };
Page({
  data: {
    prizeData: {},
    isFirst: 1
  },
  onLoad: function(t) {
    this.data.wxrefid = t.wxrefid || "", this.data.activityId = t.activityId || "", this.data.prizeId = t.prizeId || "", this.getDetail(this.data.activityId, this.data.prizeId), e.page(this.getPage(), 2e3)
  },
  getPage: function() {
    var t = getCurrentPages(),
      a = t[t.length - 1],
      e = "/".concat(a.route),
      i = a.options,
      n = "".concat(e, "?");
    for (var s in i) n += "".concat(s, "=").concat(i[s], "&");
    return n = n.substring(0, n.length - 1)
  },
  getDetail: function(t, a) {
    var e = this;
    r((function(n, r, c, d) {
      i.requestData({
        url: "".concat(s, "PrizeRecordDetail"),
        data: {
          openId: r,
          unionId: n,
          activityId: t,
          prizeId: a
        },
        header: {
          "Content-Type": "application/json",
          sectoken: d
        },
        method: "POST",
        success: function(t) {
          if (0 == t.data.rspCode) {
            var a = t.data.data;
            a.remark = e.imghtml(a.remark);
            var i = {
              btnTxt: "",
              btnStatus: 0
            };
            103 == a.prizeType ? (1 == a.state && (i.btnTxt = "立即领取", i.btnStatus = 1), 2 == a.state && (i.btnTxt = "浏览商品", i.btnStatus = 2), 3 == a.state && (i.btnTxt = "已过期", i.btnStatus = 0)) : 106 == a.prizeType || 102 == a.prizeType ? (1 == a.state && (i.btnTxt = "立即领取", i.btnStatus = 1), 2 == a.state && (i.btnTxt = "", i.btnStatus = 0), 3 == a.state && (i.btnTxt = "已过期", i.btnStatus = 0)) : (1 == a.state && (i.btnTxt = "立即领取", i.btnStatus = 1), 2 == a.state && (i.btnTxt = "去使用", i.btnStatus = 2), 3 == a.state && (i.btnTxt = "已过期", i.btnStatus = 0)), 1 == e.data.isFirst && (o("^奖品详情页^", "^奖品：".concat(a.prizeTitle, "^奖品归属：").concat(a.markName, "^奖品状态：").concat(1 == a.state ? "待领取" : 2 == a.state ? "已领取" : "已过期", "^").concat(e.data.wxrefid, "^"), "进入"), e.data.isFirst = 2), e.setData({
              prizeData: a,
              btnObj: i
            })
          }
        }
      })
    }))
  },
  chooseAddr: function() {
    var t = this;
    wx.chooseAddress({
      success: function(a) {
        t.setData({
          address: a,
          "prizeData.contact": a.userName,
          "prizeData.mobile": a.telNumber,
          "prizeData.address": "".concat(a.provinceName).concat(a.cityName).concat(a.countyName).concat(a.detailInfo)
        })
      },
      fail: function(a) {
        "chooseAddress:fail auth deny" != a.errMsg && "chooseAddress:fail authorize no response" != a.errMsg || t.setData({
          showSetting: !0
        })
      }
    })
  },
  setCallBack: function(t) {
    t.detail.authSetting && t.detail.authSetting["scope.address"] && this.chooseAddr()
  },
  copy: function(t) {
    var a = t.currentTarget.dataset.num;
    wx.setClipboardData({
      data: a
    })
  },
  sendPrize: function(t) {
    var a = this,
      e = this.data.prizeData,
      c = t.currentTarget.dataset.name;
    if (o("^奖品详情页^奖品^", "^奖品：".concat(e.prizeTitle, "^奖品归属：").concat(e.markName, "^按钮名称：").concat(c, "^").concat(a.data.wxrefid, "^"), "点击"), 1 == e.state) {
      if (102 == e.prizeType && !this.checkNum()) return;
      if (103 == e.prizeType && !this.addrCheck()) return;
      r((function(t, n, r, o) {
        i.requestData({
          url: "".concat(s, "SendPrize"),
          data: {
            openId: n,
            unionId: t,
            activityId: e.activityId,
            prizeId: e.prizeId,
            prizeType: e.prizeType,
            contact: e.contact || "",
            mobile: e.mobile || "",
            address: e.address || ""
          },
          header: {
            "Content-Type": "application/json",
            sectoken: o
          },
          method: "POST",
          success: function(t) {
            0 == t.data.rspCode ? (a.toast("领取成功"), a.getDetail(a.data.activityId, a.data.prizeId)) : a.toast(t.data.message)
          }
        })
      }))
    }
    2 == e.state && n.jumpUrl(e.redirectUrl)
  },
  checkNum: function() {
    var t = this.data.prizeData.mobile;
    return "" == t ? (this.toast("请填写手机号"), !1) : !!/^1(3[0-9]|4[5,7]|5[0,1,2,3,5,6,7,8,9]|6[2,5,6,7]|7[0,1,7,8]|8[0-9]|9[1,8,9])\d{8}$/.test(t) || (this.toast("请正确填写手机号"), !1)
  },
  addrCheck: function() {
    var t = this.data.address;
    return t ? t.userName ? t.telNumber ? t.provinceName && t.cityName && t.countyName ? !!t.detailInfo || (this.toast("请填写详细地址"), !1) : (this.toast("请填写地区"), !1) : (this.toast("请填写联系方式"), !1) : (this.toast("请填写收件人姓名"), !1) : (this.toast("请添加收货地址"), !1)
  },
  toast: function(t) {
    wx.showToast({
      title: t,
      icon: "none"
    })
  },
  jumpTo: function(t) {
    if (t)
      if (-1 != t.indexOf("/page/")) wx.navigateTo({
        url: t
      });
      else {
        var a = "/page/home/webview/webview?src=" + encodeURIComponent(t);
        wx.navigateTo({
          url: a
        })
      }
  },
  getPhone: function(t) {
    var a = t.detail.value;
    this.setData({
      "prizeData.mobile": a
    })
  },
  goFrom: function(t) {
    var a = t.currentTarget.dataset.burl,
      e = this.data.prizeData;
    o("^奖品详情页^奖品来源^", "^奖品：".concat(e.prizeTitle, "^奖品归属：").concat(e.markName, "^").concat(this.data.wxrefid, "^"), "点击"), this.jumpTo(a)
  },
  imghtml: function(t) {
    if (t) {
      var a = new RegExp("(i?)(<img.*?style=['\"])([^>]+>)", "gmi");
      return (t = t.replace(a, "$2max-width:100%;$3")) && t.replace(/<img /g, '<img width="100%" style="display:block;"')
    }
    return t
  }
});