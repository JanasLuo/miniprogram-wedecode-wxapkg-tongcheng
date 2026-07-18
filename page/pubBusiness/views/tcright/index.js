function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  a = require("./shared/api"),
  n = e(require("../../../../util/common")),
  i = e(require("../../../../util/userInfo")),
  o = (getApp(), null),
  r = "unknown";
Page({
  data: {
    headerHeight: 0,
    navTop: 0,
    channel: "",
    channelName: "",
    openId: "",
    unionId: "",
    refid: "",
    requestid: "",
    swipeList: [],
    noticeData: {},
    travelIsShowMore: !1,
    hotIsShowRemain: !1,
    systemInfo: {},
    pop: "",
    adData: {},
    adActive: !0
  },
  onLoad: function(e) {
    var t = e.refid,
      a = e.channel,
      n = e.pop;
    wx.getNetworkType({
      success: function(e) {
        r = e.networkType
      }
    });
    var i = wx.getSystemInfoSync(),
      o = wx.getMenuButtonBoundingClientRect();
    this.setData({
      refid: t,
      channel: a,
      headerHeight: i.statusBarHeight + 46,
      navTop: o.top || 54,
      menuHeight: o.height,
      systemInfo: i,
      pop: n
    }), this.initUser()
  },
  initUser: function() {
    var e = this;
    i.default.getUnionid((function(t, a) {
      e.setData({
        openId: a,
        unionId: t,
        requestid: wx.tcUtil.guid()
      }), e.getInitData()
    }), (function(t) {
      setTimeout((function() {
        e.initUser()
      }), 1e3)
    }))
  },
  getTabData: function(e) {
    var t = [],
      a = {},
      n = !0,
      i = !1,
      o = void 0;
    try {
      for (var r, u = e[Symbol.iterator](); !(n = (r = u.next()).done); n = !0) {
        var l = r.value;
        switch (l.code) {
          case "quanyiye3.0-bannerwei":
            this.fData(l), a.swipeList = l.value, l.value && l.value.forEach((function(e) {
              t.push({
                title: "banner",
                type: "banner",
                element: e
              })
            }));
            break;
          case "siyuquanyiye-chuxingquanyi":
            this.fData(l), a.travelData = l.value, a.travelIsShowMore = l.isShowTravelMoreInfo, l.value && l.value.length > 0 && l.value.forEach((function(e) {
              t.push({
                title: "出行权益",
                type: "travelinterest",
                element: e
              })
            })), a.travelIsShowMore && t.push({
              title: "出行权益点击查看更多按钮",
              type: "travelmore",
              element: a
            });
            break;
          case "quanyiye3.0-remenfuli":
            this.fData(l), a.hotData = l.value && l.value.map((function(e) {
              return e.isPrice = parseFloat(e.skuPrice) == e.skuPrice, e
            })) || [], a.hotIsShowRemain = l.isShowPopRemain, l.value && l.value.length > 0 && l.value.forEach((function(e) {
              t.push({
                title: "热门权益",
                type: "popularinterest",
                element: e
              })
            }));
            break;
          case "quanyiye3.0-shangchengfuli":
            this.fData(l), a.superData = l.value, l.value && l.value.length > 0 && l.value.forEach((function(e) {
              t.push({
                title: "商城权益",
                type: "shopinterest",
                element: e
              })
            }));
            break;
          case "quanyiye3.0-shangchengfulichakangengduo":
            a.superMore = l.value && l.value[0] || {}, 1 == a.superMore.buttonShow && t.push({
              title: "商城权益查看更多",
              type: "shopinterestmore",
              element: a.superMore
            });
            break;
          case "quanyiye3.0-gengduoquanyi":
            this.fData(l), a.moreData = l.value, l.value && l.value.length > 0 && l.value.forEach((function(e) {
              t.push({
                title: "更多权益",
                type: "moreinterest",
                element: e
              })
            }));
            break;
          case "quanyiye-qudaoguanggaolan":
            var c = !0,
              s = !1,
              h = void 0;
            try {
              for (var d, p = l.value[Symbol.iterator](); !(c = (d = p.next()).done); c = !0) {
                var g = d.value;
                g.paltId == this.data.channel && (a.noticeData = g, g.advertisingColumnCopy && t.push({
                  title: "广告栏",
                  type: "advertising",
                  element: g
                }))
              }
            } catch (e) {
              s = !0, h = e
            } finally {
              try {
                !c && p.return && p.return()
              } finally {
                if (s) throw h
              }
            }
            break;
          case "quanyiye-qudaodanchuang":
            var v = !0,
              f = !1,
              m = void 0;
            try {
              for (var y, w = l.value[Symbol.iterator](); !(v = (y = w.next()).done); v = !0) {
                var b = y.value;
                if (b.paltId == this.data.channel) {
                  a.adData = b, b.popPic && t.push({
                    title: "弹窗",
                    type: "notification",
                    element: b
                  }), b.suspensionButtonShow && b.suspensionButtonPic && t.push({
                    title: "悬浮按钮",
                    type: "levitationbutton",
                    element: b
                  }), b.advertisingColumnCopy && (a.noticeData = {
                    msg: b.advertisingColumnCopy
                  });
                  break
                }
              }
            } catch (e) {
              f = !0, m = e
            } finally {
              try {
                !v && w.return && w.return()
              } finally {
                if (f) throw m
              }
            }
        }
      }
    } catch (e) {
      i = !0, o = e
    } finally {
      try {
        !n && u.return && u.return()
      } finally {
        if (i) throw o
      }
    }
    return {
      exposureList: t,
      data: a
    }
  },
  getInitData: function() {
    var e = this,
      n = this.data.systemInfo,
      i = n.brand,
      o = n.model,
      u = n.platform;
    (0, a.getBaseInfo)({
      refId: this.data.refid || "1000",
      logId: this.data.requestid,
      unionId: this.data.unionId,
      brand: i,
      channel: this.data.channel,
      model: o,
      platform: u,
      network: r,
      pop: this.data.pop
    }).then((function(a) {
      var n = e.getTabData(a),
        i = n.exposureList,
        o = n.data;
      e.setData(o), e.tev({
        category: "cvg2021_juheinterestpage_page3ly",
        action: "pageshow",
        label: "权益页曝光",
        value: {
          pageName: "homePage",
          moduleName: "page",
          elementName: "page"
        }
      }), i.length > 0 && i.forEach((function(a) {
        var n = a.element;
        e.tev({
          category: "cvg2021_juheinterestpage_page3ly",
          action: a.type + "_show",
          label: a.title + "曝光",
          value: t({
            pageName: "homePage",
            moduleName: a.type,
            elementName: "couponBar"
          }, n)
        })
      }))
    }))
  },
  fData: function(e) {
    e.value = e.value && e.value.filter((function(e) {
      return (!e.deadline || wx.tcDate().isBefore(wx.tcDate(e.deadline))) && (!e.displayVersion || e.displayVersion.includes("0"))
    })) || []
  },
  checkCorpWechat: function() {
    var e = this;
    return new Promise((function(t, a) {
      wx.request({
        url: "https://cvg.17usoft.com/activity/common/checkCorpWechat",
        method: "GET",
        data: {
          unionId: e.data.unionId
        },
        success: function(e) {
          200 === e.statusCode ? t(e.data) : a(e.statusCode)
        },
        fail: function(e) {
          a(e)
        }
      })
    }))
  },
  onScroll: function() {
    this.data.adData && 1 == this.data.adData.suspensionButtonShow && this.changeAdState()
  },
  changeAdState: wx.tcUtil.throttle((function() {
    var e = this;
    this.data.adActive && this.setData({
      adActive: !1
    }), o && clearTimeout(o), o = setTimeout((function() {
      e.setData({
        adActive: !0
      })
    }), 300)
  }), 100),
  tev: function(e) {
    var t = {
        requestid: this.data.requestid,
        channel: this.data.channel,
        unionId: this.data.unionId,
        refid: this.data.refid,
        travelIsShowMore: this.data.travelIsShowMore,
        hotIsShowRemain: this.data.hotIsShowRemain
      },
      a = Object.assign(e.value || {}, t);
    n.default.ev("/page/pubBusiness/views/tcright/index", 156, e.label, a, e.category || "cvg2021_juheinterestpage_pagely", e.action)
  },
  cEventH: function(e) {
    var a = e.detail.fromChildComp ? e.detail.info : e.currentTarget.dataset,
      n = a.item,
      i = a.title,
      o = a.type,
      r = this.data.refid;
    return this.tev({
      category: "cvg2021_juheinterestpage_page3ly",
      action: o + "_click",
      label: i + "点击",
      value: t({
        pageName: "homePage",
        moduleName: o,
        elementName: "couponBar"
      }, n, {
        refid: r
      })
    }), n
  },
  couponCardGoPage: function(e) {
    var t = this;
    this.checkCorpWechat().then((function(t) {
      t.data || (e.detail.info.item.jumpLink = "https://wx.17u.cn/cvgzt/20220225conduction/index?key=4b8d4a27716e44df845ae64cd0b23f27&refid=1915877092")
    })).catch((function(e) {})).finally((function() {
      t.goPage(e)
    }))
  },
  goPage: function(e) {
    var a = this,
      n = this.cEventH(e),
      i = this.data.refid;
    if (n.jumpLink && (n.jumpAppletOrigina = 0, n.appletOriginalUrl = "/page/home/webview/webview?src=" + encodeURIComponent(n.jumpLink)), !n.appletOriginalUrl) return !1;
    var o = n.appletOriginalUrl.split("?"),
      r = o[1] ? o[0] + "?" : o[0],
      u = o[1] || "";
    r.includes(".html") && (r = r.replace(/.html/g, "")), u.includes("url=") ? r += "refid=" + i + "&" : u += u ? "&refid=" + i : "?refid=" + i;
    var l = r + u;
    n.appletOriginalId && "wx336dcaf6a1ecf632" !== n.appletOriginalId && l ? (this.tev({
      category: "cvg2021_juheinterestpage_page3ly",
      action: "wechatnotification_show",
      label: "微信跳转第三方小程序弹窗曝光",
      value: t({
        pageName: "homePage",
        moduleName: "wechat",
        elementName: "couponBar"
      }, n, {
        refid: i
      })
    }), wx.navigateToMiniProgram({
      appId: n.appletOriginalId,
      path: l,
      success: function(e) {
        a.tev({
          category: "cvg2021_juheinterestpage_page3ly",
          action: "wechatallow_click",
          label: "微信弹窗点击允许",
          value: t({
            pageName: "homePage",
            moduleName: "wechat",
            elementName: "couponBar"
          }, n, {
            refid: i
          })
        })
      },
      fail: function(e) {
        var o = (e || {}).errMsg;
        (void 0 === o ? "" : o).match(/fail cancel$/) && a.tev({
          category: "cvg2021_juheinterestpage_page3ly",
          action: "wechatcancel_click",
          label: "微信弹窗点击取消",
          value: t({
            pageName: "homePage",
            moduleName: "wechat",
            elementName: "couponBar"
          }, n, {
            refid: i
          })
        })
      }
    })) : wx.navigateTo({
      url: l
    })
  },
  onBack: function() {
    var e = getCurrentPages();
    e && e.length > 1 ? wx.navigateBack({
      delta: 1
    }) : this.goHome()
  },
  goHome: function() {
    var e = "/page/home/index/index";
    wx.switchTab({
      url: e,
      fail: function() {
        wx.redirectTo({
          url: e
        })
      }
    })
  }
});