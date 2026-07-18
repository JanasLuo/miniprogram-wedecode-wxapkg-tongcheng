getApp();
var t = "../../../../util/",
  e = (require(t + "api.js"), require(t + "util.js")),
  n = require(t + "userInfo.js");
Page({
  data: {
    scrollHeight: "",
    countryData: {},
    toView: "city_0",
    itemLen: "",
    indexCount: 1
  },
  getNationalList: function() {},
  onLoad: function(t) {
    var e = this;
    wx.getSystemInfo({
      success: function(t) {
        e.setData({
          scrollHeight: t.windowHeight
        })
      }
    })
  },
  onReady: function() {
    var t = this,
      o = {},
      i = wx.getStorageSync("tongcheng.openid") || "",
      a = wx.getStorageSync("tongcheng.encryopenid") || "",
      s = wx.getStorageSync("tongcheng.unionid") || "";
    o.encryptOpenId = a, o.unionId = s, o.openId = i, wx.showLoading({
      title: "加载中..."
    }), n.getUnionid((function(n, i, a, s) {
      e.requestData({
        url: "https://wx.17u.cn/wechatmymemberapi/user/linkman/listCountry",
        method: "POST",
        data: o,
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        success: function(e) {
          var n = e.data || {};
          if (n.content && n.content.list && n.content.list.length) {
            var o = [],
              i = {};
            n.content.list.forEach((function(t) {
              i[t.countryFirstLetter] || (i[t.countryFirstLetter] = !0, o.push({
                title: t.countryFirstLetter,
                list: []
              })), o[o.length - 1].list.push(t)
            })), t.setData({
              countryData: o,
              itemLen: o.length
            })
          } else wx.showToast({
            title: "数据加载失败",
            icon: "none",
            duration: 1500
          })
        },
        fail: function() {
          wx.showToast({
            title: "服务器错误",
            icon: "none"
          })
        },
        complete: function() {
          wx.hideLoading()
        }
      })
    }))
  },
  jumpTo: function(t) {
    console.log(t);
    var e = t.currentTarget.dataset.index;
    this.setData({
      toView: e
    })
  },
  scroll: function(t) {
    var e = t.touches[0].pageY,
      n = (this.data.scrollHeight - 14) / this.data.itemLen,
      o = this.data.indexCount;
    if (console.log(o), console.log(e, n * o), e > n * o) {
      var i = Math.floor((e - n * o) / n);
      this.setData({
        indexCount: o + i,
        toView: "city_" + o
      })
    } else {
      var a = Math.floor((n * o - e) / n);
      this.setData({
        indexCount: o - a,
        toView: "city_" + (o - 1)
      })
    }
  },
  countryNameClick: function(t) {
    console.log(t);
    var e = t.currentTarget.dataset.name,
      n = t.currentTarget.dataset.code,
      o = getCurrentPages();
    o[o.length - 1], o[o.length - 2].setData({
      countryName: e,
      countryCode: n
    }), wx.navigateBack()
  }
});