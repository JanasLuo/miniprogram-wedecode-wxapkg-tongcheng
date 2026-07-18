var e = "../../../../util/",
  a = require(e + "common.js"),
  t = require(e + "util.js"),
  s = require(e + "userInfo.js"),
  o = require("../../util/commonUtils.js"),
  i = function(e, t, s) {
    a.ev("/page/activetemplate/commonprize/prizedetail/prizedetail", 2e3, t, s, "活动中心奖品详情页", e)
  },
  d = "奖品详情页弹框";
Page({
  data: {
    imgRoot: "https://file.40017.cn/img140017cnproduct/touch/pushcode/nail/2020prize/",
    refid: "",
    prizeDetial: {},
    prizeType: 0,
    orderState: 0,
    editPhone: "",
    channel: "",
    addressInfo: "",
    isShowAddress: !1,
    coverMask: !1,
    isNeedupdate: !1,
    selectAddressInfo: {},
    isClosePoup: !1
  },
  onLoad: function(e) {
    var t = o.getCurrentPageUrl() || "/page/activetemplate/commonprize/prizedetail/prizedetail";
    wx.hideShareMenu();
    var s;
    s = "IOS" == wx.getSystemInfoSync().platform.toUpperCase() ? "Wechat-IOS" : "Wechat-Android", this.setData({
      pageUrl: t,
      refid: e.refid || "",
      orderNo: e.orderNo || "",
      resId: e.resId || "",
      channel: s
    }), i("进入页面", "奖品详情页", e.resId + "^" + s + "^" + e.refid), a.page(t, 2e3), this.getPrizeDetail()
  },
  onShow: function() {
    var e = this;
    getApp().globalData.mall_address && (e.setData({
      addressInfo: getApp().globalData.mall_address
    }), getApp().globalData.mall_address = null), e.setData({
      isNeedupdate: !e.data.isNeedupdate
    })
  },
  getPrizeDetail: function() {
    var e = this;
    s.getUnionid((function(s, i, d, r) {
      t.requestData({
        url: o.wcsign + "prize/detail",
        data: {
          unionId: s,
          openId: i,
          orderNo: e.data.orderNo
        },
        header: {
          sectoken: r,
          wxapp: "0"
        },
        method: "POST",
        success: function(t) {
          var s = t.data;
          if (0 == s.rspCode) {
            var o = s.data || {},
              i = o.remark || "";
            i && (i = i.replace(/\<img/gi, '<img style="width:100%;height:auto"')), e.setData({
              prizeDetial: o,
              prizeType: o.prizeType || 0,
              orderState: o.orderState || 0,
              remark: i
            })
          } else {
            var d = s.message || "网络异常，请稍后重试";
            a.showToast(d, "none")
          }
        }
      })
    }))
  },
  toWriteAddress: function() {
    var e = this;
    e.data.addressInfo ? (e.setData({
      isShowAddress: !0
    }), e.setData({
      coverMask: !0,
      isNeedupdate: !0,
      pageMaic: "page/activetemplate/commonprize/prizedetail/prizedetail",
      eventCategory: "活动中心3.0_订单详情页"
    })) : e.selectComponent("#mall_jd_address").addProudct()
  },
  get_emit: function(e) {
    if (!e.detail.address) return !1;
    this.setData({
      addressInfo: e.detail.address || ""
    })
  },
  toWritePhone: function() {
    this.setData({
      showDialog: !0,
      showDialogType: 1
    })
  },
  handleThirdCard: function() {
    this.sendPrize()
  },
  handleProCard: function() {
    var e = this;
    0 == e.data.orderState ? e.sendPrize() : (i("^点击^奖品ID:" + e.data.prizeDetial.resId + "^", "奖品详情页", "^使用^"), o.jumpUrl(e.data.prizeDetial.redirectUrl))
  },
  handleGiftCard: function() {
    var e = this;
    0 == e.data.orderState ? e.data.prizeDetial.isRealName ? e.sendPrize() : o.jumpUrl("/page/common/realname/index?refresh=1") : i("^点击^奖品ID:" + e.data.prizeDetial.resId + "^", "奖品详情页", "^使用^")
  },
  handldeCash: function() {
    o.jumpUrl(this.data.prizeDetial.redirectUrl)
  },
  handleLinkPrize: function() {
    i("^点击^奖品ID:" + this.data.prizeDetial.resId + "^", "奖品详情页", "^使用^")
  },
  copycodeclick: function() {
    wx.setClipboardData({
      data: this.data.prizeDetial.batchNo
    }), a.showToast("复制成功~", "none"), i("^奖品类型:" + this.data.prizeType + "^点击按钮:复制券码^", d, "^点击^")
  },
  copypwdclick: function() {
    wx.setClipboardData({
      data: this.data.prizeDetial.passWord
    }), a.showToast("复制成功~", "none"), i("^奖品类型:" + this.data.prizeType + "^点击按钮:复制密码^", d, "^点击^")
  },
  copyExclick: function() {
    var e = "https://wx.17u.cn/memberlc/mileageshop/traceInfo?erpOrderNo=" + this.data.prizeDetial.orderNo + "&platFrom=2";
    console.log("物流地址：" + e), o.jumpUrl(e), i("^奖品类型:" + this.data.prizeType + "^点击按钮:查看物流^", d, "^点击^")
  },
  bindPhoneInput: function(e) {
    this.setData({
      editPhone: e.detail.value
    })
  },
  vphone: function(e) {
    return 11 == e.length
  },
  submit: function() {
    var e = this;
    i("^奖品类型:" + e.data.prizeType + "^点击按钮:提交^", "奖品详情页", "^点击^"), e.vphone(e.data.editPhone) ? e.setData({
      showDialogType: 2
    }) : a.showToast("手机号码格式不正确", "none")
  },
  toSelectAddress: function() {
    var e = wx.getStorageSync("selectAddressInfo");
    this.setData({
      showDialog: !0,
      showDialogType: 4,
      selectAddressInfo: e
    })
  },
  closeAddress: function() {
    var e;
    e = wx.getStorageSync("selectAddressInfo") ? wx.getStorageSync("selectAddressInfo") : wx.getStorageSync("defaultAddressInfo"), this.setData({
      showDialog: !0,
      showDialogType: 4,
      selectAddressInfo: e
    })
  },
  cancel: function() {
    i("^奖品类型:" + this.data.prizeType + "^点击按钮:取消^", d, "^点击^"), this.setData({
      showDialog: !1,
      showDialogType: 0,
      addressCode: ""
    }), this.data.selectAddressInfo && wx.removeStorage({
      key: "selectAddressInfo"
    })
  },
  submitAddress: function() {
    console.log("弹屏确认：*******************"), console.log("邮寄地址：" + JSON.stringify(this.data.selectAddressInfo)), i("^奖品类型:" + this.data.prizeType + "^点击按钮:确认^", d, "^点击^"), this.setData({
      showDialog: !1,
      showDialogType: 0,
      isShowAddress: !1,
      coverMask: !1
    }), this.sendPrize()
  },
  sendPrize: function() {
    var e = this,
      i = "",
      d = "",
      r = "";
    1 == e.data.prizeType ? (i = e.data.selectAddressInfo.provinceName + e.data.selectAddressInfo.cityName + e.data.selectAddressInfo.countryName + e.data.selectAddressInfo.townName + e.data.selectAddressInfo.address, d = e.data.selectAddressInfo.mobile || "", r = e.data.selectAddressInfo.name || "") : 2 == e.data.prizeType && (d = e.data.editPhone || ""), s.getUnionid((function(s, n, l, p) {
      t.requestData({
        url: o.wcsign + "prize/send",
        data: {
          unionId: s,
          openId: n,
          orderNo: e.data.orderNo,
          contact: r,
          mobile: d,
          address: i,
          addressCode: e.data.selectAddressInfo.addressCode || "",
          channel: e.data.channel || ""
        },
        header: {
          sectoken: p,
          wxapp: "0"
        },
        method: "POST",
        success: function(t) {
          var s = t.data;
          if (0 == s.rspCode) {
            e.setData({
              showDialog: !1,
              showDialogType: 0
            }), e.getPrizeDetail();
            var o = "";
            3 == e.data.prizeType ? o = "领取成功～" : 4 == e.data.prizeType && 5 == e.data.prizeType && (o = "领取成功~"), o && a.showToast(o, "none");
            var i = getCurrentPages();
            i[i.length - 2].setData({
              isNeedRefresh: !0
            })
          } else if (2 == e.prizeType) e.showDialog = !0, e.showDialogType = 3;
          else {
            e.setData({
              showDialog: !1,
              showDialogType: 0
            });
            var d = s.message || "网络异常，请稍后重试~";
            a.showToast(d, "none")
          }
        }
      })
    }))
  },
  closeDialog: function() {
    this.setData({
      showDialog: !1,
      showDialogType: 0
    }), i("^奖品类型:" + this.data.prizeType + "^点击按钮:关闭^", d, "^点击^")
  },
  onReady: function() {},
  onHide: function() {},
  onUnload: function() {},
  onPullDownRefresh: function() {},
  onReachBottom: function() {},
  onShareAppMessage: function() {}
});