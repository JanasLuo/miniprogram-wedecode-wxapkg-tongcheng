var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../@babel/runtime/helpers/Arrayincludes");
e(require("../../../util/regenerator-runtime"));
var t = require("../index/store/index"),
  a = require("./CaptureScreen"),
  i = require("../../../util/pageTracer"),
  n = e(require("../../components/tabbar/theme-dispatcher")),
  o = "../../../util/",
  s = getApp(),
  r = require(o + "common.js"),
  c = require(o + "userInfo.js"),
  h = require("./correspond.js"),
  d = require("./monitor.js"),
  p = require(o + "util.js"),
  w = Date.now(),
  l = 2e3,
  u = "";
Page({
  data: {
    src: "",
    originalSrc: "",
    canHtml: wx.canIUse && wx.canIUse("web-view"),
    showBack: !1,
    btnImg: "https://file.40017.cn/img140017cnproduct/touch/pushcode/alucky/line.png?v=4",
    webFinish: !1
  },
  onLoad: function(e) {
    var i = this;
    l = e._productcode_ || 2e3, (0, a.onCaptureScreen)(e);
    var n = this;
    if (n.getConfigShare(), n.communication(e), !e.scene || e.wxParamData || e.src) {
      var o = decodeURIComponent(e.src || "").replace(/(^\s*)|(\s*$)/g, "");
      this.setData({
        originalSrc: o
      }), o = (0, a.dealSrcVersion)(o), e.tx_cps_id && (o = t.commonVm.urlAddParams(o, {
        tx_cps_id: e.tx_cps_id
      }));
      var h = e.accountKey;
      if (h) {
        var d = wx.tcUtil.get(e, "".concat(h), "");
        o = o.replace(/\$\accountKey\$/, d)
      }
      o = this.addLocInfo(o), 1 == e.isRdUserId && (o += (o.indexOf("?") > -1 ? "&" : "?") + "randomUserId=" + n.randomUserId), 1 == e.needVersion && (o += (o.indexOf("?") > -1 ? "&" : "?") + "xcxVersion=" + s.appVersion), 1 == e.hideShare && wx.hideShareMenu && wx.hideShareMenu();
      try {
        var p = wx.getEnterOptionsSync();
        if (p && [1036, 1037, 1038, 1069].includes(p.scene) && p.referrerInfo) {
          var u = p.referrerInfo,
            f = u.appId,
            g = u.extraData;
          try {
            g = g || JSON.parse(e.extraData)
          } catch (e) {}
          if (f && (["wxfcc5a91b4f0d6e38", "wx1e27024d228a9762"].includes(f) || 1 == e.transmission)) {
            var m = encodeURIComponent(JSON.stringify(g || {}));
            o = o.replace(/\$\extraData\$/, m), console.log("OAA接收方式", o)
          }
        }
      } catch (e) {}
      if (1 == e.showBack && this.setData({
          showBack: !0
        }), e.isRefresh && (this.isRefresh = !0, this.refreshKey = e.isRefresh), e.navBg) {
        var b = "";
        try {
          b = JSON.parse(decodeURIComponent(e.navBg))
        } catch (e) {
          b = ""
        }
        b && wx.setNavigationBarColor({
          frontColor: b.frontColor,
          backgroundColor: b.backgroundColor
        })
      }
      var v = function(t) {
        var n = encodeURIComponent;
        if (1 == e.catchxcxAuth && t) o = "https://wx.17u.cn/flight/getwxxcxopenid.html?sectoken=".concat(t, "&url=").concat(n(o), "&wxAppScene=").concat(s.globalData.scene), i.setData({
          src: o || ""
        });
        else if (1 == e.needwrap) {
          var r = (0, a.dealNeedWrap)(o, e);
          getApp().globalData.commonHasOpenAuthor && r ? (o = o + (o.indexOf("?") > -1 ? "&" : "?") + "rum_webTime=" + Date.now() + "&rum_webType=2", i.setData({
            src: o || ""
          })) : c.getAbTesting(["20230321_webview_auth"], (function(e) {
            r && (o = o + (o.indexOf("?") > -1 ? "&" : "?") + "rum_webTime=" + Date.now() + "&rum_webType=1"), o = "A" == e["20230321_webview_auth"] ? "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=".concat(n("https://wx.17u.cn/flight/getopenid.html?url=".concat(n(o), "&wxAppScene=").concat(s.globalData.scene, "&hasCode=false")), "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect") : "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https%3a%2f%2fwx.17u.cn%2fwxinfo%2fWxMember%2fRedirectBind%3furl%3d".concat(n(n(o)), "%26refid%3d").concat(s.globalData.wxrefid, "%26hasCode%3dfalse%26wxAppScene%3d").concat(s.globalData.scene, "%26setMember%3dtrue&response_type=code&scope=snsapi_base&state=123#wechat_redirect"), i.setData({
              src: o || ""
            })
          }))
        } else 1 == e.needxcxauth && t ? (o = "https://wx.17u.cn/flight/getwxxcxopenid.html?sectoken=".concat(t, "&url=").concat(n(o), "&wxAppScene=").concat(s.globalData.scene), i.setData({
          src: o || ""
        })) : i.setData({
          src: o || ""
        })
      };
      (0, a.hasSectoken)(o) && (e.needSectoken = 1);
      var x = o || "";
      this.options.catchxcxAuth = e.catchxcxAuth = (0, a.dealNeedxcxAuth)(o, e, this.hasLoad, 1), 1 == e.needSectoken || 1 == e.needxcxauth || 1 == e.catchxcxAuth ? c.getUnionid((function(t, a, i, n) {
        1 == e.needSectoken && (o += (o.indexOf("?") > -1 ? "&" : "?") + "sectoken=" + n), v(n)
      }), (function() {
        v()
      }), !1) : v();
      try {
        var C = !1;
        if (((0, a.isFirstPage)() || (0, a.isSecondPage)()) && 1 != e.catchxcxAuth && 1 != e.needxcxauth) {
          getApp().commonEvent.listen((function(t) {
            i.configTimer && clearTimeout(i.configTimer), r.ev("page/home/webview/webview?src=" + i.options.src, l, "公共webview配置授权", "接口响应^".concat(decodeURIComponent(i.options.src || ""), "^").concat(Date.now() - w, "^").concat(i.classifyMilliseconds(), "^"), "小程序公共h5监控", "公共数据分析"), C || (C = !0, i.options.catchxcxAuth = e.catchxcxAuth = (0, a.dealNeedxcxAuth)(x, e, i.hasLoad, 2), 1 != e.catchxcxAuth || i.hasLoad || c.getUnionid((function(t, a, n, o) {
              1 == e.needSectoken && (x += (x.indexOf("?") > -1 ? "&" : "?") + "sectoken=" + o), i.setData({
                src: "https://wx.17u.cn/flight/getwxxcxopenid.html?sectoken=".concat(o, "&url=").concat(encodeURIComponent(x), "&wxAppScene=").concat(s.globalData.scene)
              })
            }), (function() {}), !1))
          })), this.configTimer = setTimeout((function() {
            C = !0, r.ev("page/home/webview/webview?src=" + i.options.src, l, "公共webview配置授权", "超时熔断^".concat(decodeURIComponent(i.options.src || ""), "^"), "小程序公共h5监控", "公共数据分析")
          }), 2500)
        }
      } catch (e) {}
      this.wxrefid = e.wxrefid || "", this.src = e.src || "", this.nowSrc = o || "", e.hideHome && wx.hideHomeButton && wx.hideHomeButton(), e.title && wx.setNavigationBarTitle && wx.setNavigationBarTitle({
        title: decodeURIComponent(e.title)
      }), w = Date.now(), this.setData({
        startTime: w
      }), r.page("/page/home/webview/webview?wxrefid=" + e.wxrefid + "&src=" + e.src + "&load=1", l)
    } else this.bCodeDeal(e.scene);
    s.comWebSetH5Data = this.setH5Data, this.tujiaXlog(e), this.getRetention();
    try {
      this.eventChannel = this.getOpenerEventChannel()
    } catch (e) {}
  },
  communication: function(e) {
    var t = this;
    if (!t.Correspond && (e.isSocket || 1 == e.isRdUserId)) {
      var a = function(a) {
        var i = encodeURIComponent;
        t.Correspond = new h({
          newWay: e.newWay,
          unionId: "1" == e.isAes ? i(i(wx.getStorageSync("tongcheng.aesUnionId"))) : a,
          channelId: e.isSocket,
          mySelf: t,
          sectoken: getApp().globalData.TCsectoken || "",
          shareCb: function(e) {
            t.setData({
              shareList: e.shareList || []
            })
          },
          appCb: function(e) {
            t.setData({
              appList: e.appList || []
            })
          },
          contactCb: function(e) {
            t.setData({
              contactList: e.contactList || []
            })
          },
          phoneCb: function(e) {
            t.setData({
              phoneInfo: e.phoneInfo || {}
            })
          },
          bannerCb: function(e) {
            t.setData({
              bannerInfo: e.bannerInfo || {}
            })
          },
          subscribeCb: function(e) {
            t.setData({
              subscribeInfo: e.subscribeInfo || {}
            })
          },
          needtapCb: function(e) {
            t.setData({
              needtapList: e.needtapList || {}
            })
          }
        })
      };
      if (e.isSocket) c.getUnionid((function(t, i, n, o) {
        a(t), r.page("/page/home/webview/webview?wxrefid=" + e.wxrefid + "&src=" + e.src + "&create=1&isSocket=" + e.isSocket, l)
      }), (function() {}), !1);
      else if (1 == e.isRdUserId) {
        for (var i = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678", n = i.length, o = "", s = 0; s < 16; s++) o += i.charAt(Math.floor(Math.random() * n));
        t.randomUserId = o + (new Date).getTime(), a(e.randomUserId || t.randomUserId), r.page("/page/home/webview/webview?wxrefid=" + e.wxrefid + "&src=" + e.src + "&create=1&isRdUserId=" + t.randomUserId, l)
      }
    }
  },
  addLocInfo: function(e) {
    if (-1 === (e || "").split("#")[0].split("?")[0].indexOf("elong.com")) return e;
    var a = wx.tcUtil,
      i = wx.elong_api.getEStorage("xcx_hotel_location"),
      n = {
        _loctype: a.get(i, "coordType", ""),
        _lat: a.get(i, "lat") || a.get(i, "info.lat") || a.get(i, "latitude", ""),
        _lng: a.get(i, "lng") || a.get(i, "info.lng") || a.get(i, "longitude", ""),
        _ctyid: a.get(i, "id") || a.get(i, "info.id") || a.get(i, "cityId", ""),
        _loctime: a.get(i, "time", +new Date)
      };
    return t.commonVm.urlAddParams(e, n)
  },
  tujiaXlog: function(e) {
    var t = decodeURIComponent;
    if (-1 !== t(t(t(wx.tcUtil.get(e, "src", "")))).indexOf("tujia.com")) {
      var a = getCurrentPages();
      try {
        wx.tn.__shadowInstance__.xlog("tujia_timing", {
          pt: "pub-webview",
          h5_url: e.src,
          par: e,
          rf: a.length > 1 ? a[a.length - 2].route : ""
        })
      } catch (e) {}
    }
  },
  getRetention: function() {
    var e = this,
      t = (0, a.getRetainState)("page/home/webview/webview");
    this.setData({
      isFirstJump: !!t
    });
    var i = "20250422_h5wanliu";
    c.getAbTesting([i], (function(t) {
      var n = (0, a.dealRetention)(decodeURIComponent(e.options.src || ""));
      "A" == t[i] && n && (e.setData({
        isRetainPop: !0
      }), r.ev("page/home/webview/webview?src=" + e.options.src, l, "初始化进入", "^曝光^", "h5返回拦截组件", "公共数据分析"), clearTimeout(e.loadTimer), e.loadTimer = setTimeout((function() {
        e.setData({
          webFinish: !0
        }), r.ev("page/home/webview/webview?src=" + e.options.src, l, "公共webview页面", "^触发超时兜底^", "小程序公共h5监控", "公共数据分析")
      }), 5e3))
    }))
  },
  getADLoading: function(e) {
    var t = e && e.detail && e.detail || {},
      a = t.type,
      i = t.abText;
    "init" == a ? this.setData({
      isADInit: !0,
      adABText: i
    }) : "close" == a && this.setData({
      isADHide: !0
    })
  },
  getAbTesting: function(e) {
    return new Promise((function(t, a) {
      c.getAbTesting(e, (function(e) {
        t(e)
      }), (function(e) {
        a(e)
      }))
    }))
  },
  wxrefid: "",
  src: "",
  setH5Data: function(e) {
    this.miniappData = encodeURIComponent(JSON.stringify({
      data: e.data,
      v: Date.now()
    })), this.backUrl = e.backUrl ? decodeURIComponent(e.backUrl) : decodeURIComponent(this.src)
  },
  onShow: function() {
    r.showStart();
    try {
      (this.options.isSocket || 1 == this.options.isRdUserId) && this.Correspond && (this.Correspond.open(), r.page("/page/home/webview/webview?wxrefid=" + this.options.wxrefid + "&src=" + this.options.src + "&show=1&isSocket=" + this.options.isSocket, l))
    } catch (e) {}
    if (this.miniappData) {
      var e = this.backUrl + (this.backUrl.indexOf("?") > -1 ? "&" : "?") + "_miniappData=".concat(this.miniappData);
      this.miniappData = null, this.setData({
        src: e
      })
    }
    if ("1" == this.refreshValue) {
      var t = encodeURIComponent(JSON.stringify({
        v: Date.now()
      }));
      this.refreshUrl = this.refreshUrl ? decodeURIComponent(this.refreshUrl) : decodeURIComponent(this.src);
      var a = this.refreshUrl + (this.refreshUrl.indexOf("?") > -1 ? "&" : "?") + "_miniappData=".concat(t);
      this.refreshValue = null, this.setData({
        src: a
      })
    }
    this.data.isRetainPop && !this.data.webFinish && this.setData({
      webFinish: !0
    })
  },
  sendApp: function(e) {
    this.Correspond && this.Correspond.isConnect() ? this.Correspond.appCollocation(e.currentTarget.dataset.index) : wx.showToast({
      title: "网络异常，请稍后再试~",
      icon: "none"
    })
  },
  needtapClick: function(e) {
    var t = e.currentTarget.dataset.item;
    this.Correspond.needtapMethod(t)
  },
  getPhoneNumber: function(e) {
    this.Correspond && this.Correspond.isConnect() && this.Correspond.phone(e.detail)
  },
  openSubscription: function(e) {
    this.Correspond && this.Correspond.isConnect() && this.Correspond.openSubscription(this.data.subscribeInfo), e.currentTarget.dataset.one && this.setData({
      subscribeInfo: {}
    })
  },
  closeShare: function() {
    this.Correspond && this.Correspond.closeShare()
  },
  clickShare: function() {
    this.Correspond && this.Correspond.clickShare()
  },
  showShareImageMenu: function() {
    this.Correspond && this.Correspond._showShareImageMenu2()
  },
  adLoad: function() {
    this.Correspond && this.Correspond.banner({
      state: 1,
      msg: "ad广告加载成功"
    }), this.setData({
      isShowAd: !1
    })
  },
  adError: function(e) {
    var t = 0;
    "close" == e.type && (t = 2), this.Correspond && this.Correspond.banner({
      state: t,
      msg: "ad广告加载失败",
      err: e
    }), this.setData({
      isShowAd: !0
    })
  },
  onHide: function() {
    var e = this;
    try {
      (this.options.isSocket || 1 == this.options.isRdUserId) && this.Correspond && (this.Correspond.close(), r.page("/page/home/webview/webview?wxrefid=" + this.options.wxrefid + "&src=" + this.options.src + "&hide=1&isSocket=" + this.options.isSocket, l)), this.isRefresh && (this.timer && clearTimeout(this.timer), this.timer = setTimeout((function() {
        var t = getCurrentPages();
        if (t.length) {
          var a = t[t.length - 1];
          a && (e.refreshValue = wx.tcUtil.get(a.options, e.refreshKey), e.refreshUrl = wx.tcUtil.get(a.options, "".concat(e.refreshKey, "Url")))
        }
      }), 10)), r.hideEnd("/page/home/webview/webview?wxrefid=" + this.wxrefid + "&src=" + this.src + "&hide=1", l), this.setData({
        isPageHide: !0
      }), clearTimeout(this.loadTimer)
    } catch (t) {}
    try {
      if (!this.data.webFinish && this.data.isADInit) {
        var t = this.data.src.includes("https://open.weixin.qq.com");
        r.ev("page/home/webview/webview?src=" + this.options.src, l, "退出加载", "^实验分组:".concat(this.data.adABText, "^页面名称:page/home/webview/webview^未加载完成退出拦截:").concat(this.data.isRetainPop ? "是" : "否", "^加载时长:").concat(Date.now() - w, "^登录授权:").concat(t ? "有" : "无", "^"), "H5原生加载", "曝光")
      }
    } catch (t) {}
  },
  bCodeDeal: function(e) {
    var t = this;
    r.bQRCode(e, (function(e) {
      var i = e.PathJson || {};
      if (i.src) {
        var n = (0, a.dealSrcVersion)(i.src);
        t.setData({
          src: n
        })
      }
      1 == i.hideShare && wx.hideShareMenu && wx.hideShareMenu(), 1 == i.showBack && t.setData({
        showBack: !0
      }), i.hideHome && wx.hideHomeButton && wx.hideHomeButton(), t.wxrefid = i.wxrefid || "", t.src = i.src || "", t.nowSrc = i.src || "";
      var o = i.wxrefid;
      w = Date.now(), r.page("/page/home/webview/webview?wxrefid=" + o + "&src=" + i.src + "&load=1", l)
    }))
  },
  onUnload: function() {
    try {
      (this.options.isSocket || 1 == this.options.isRdUserId) && this.Correspond && this.Correspond.close(), r.hideEnd("/page/home/webview/webview?wxrefid=" + this.wxrefid + "&src=" + this.src + "&Unload=1", l)
    } catch (e) {}(0, a.offCaptureScreen)();
    try {
      r.ev("page/home/webview/webview?src=" + this.options.src, l, "退出时长统计", "拦截提示:".concat(this.data.isRetainPop ? "有" : "无", "^").concat(decodeURIComponent(this.options.src || ""), "^").concat(Date.now() - w, "^").concat(this.classifyMilliseconds(), "^"), "h5返回拦截组件", "公共数据分析"), this.data.webFinish || r.ev("page/home/webview/webview?src=" + this.options.src, l, "未加载完成时长统计", "拦截提示:".concat(this.data.isRetainPop ? "有" : "无", "^").concat(decodeURIComponent(this.options.src || ""), "^").concat(Date.now() - w, "^").concat(this.classifyMilliseconds(), "^"), "h5返回拦截组件", "公共数据分析"), clearTimeout(this.loadTimer)
    } catch (e) {}
  },
  shareInfo: [],
  message: function(e) {
    var t = e.detail.data;
    if (t && t.length > 0) {
      this.handleWxSkinData(t), this.shareInfo = t.filter((function(e) {
        return e.orderTravelGlobal && (getApp().orderTravelGlobal = e.orderTravelGlobal), e.homeOpt && (getApp().globalData.hometab = e.homeOpt.tab, getApp().globalData.homeOptions = e.homeOpt), e.wxApiRun && e.wxApiRun.key && wx[e.wxApiRun.key] && wx[e.wxApiRun.key](e.wxApiRun.params1, e.wxApiRun.params2, e.wxApiRun.params3), e.shareInfo && e.shareInfo.currentPath
      }));
      var a = t[t.length - 1];
      a.verStatus && (getApp().globalData.trainUserVerifySuccess = a.verStatus), a.addressInfo && (getApp().globalData.mall_address = a.addressInfo), a.useCarInfo && (getApp().globalData.useCarInfo = a.useCarInfo), a.shipVoyageInfo && "function" == typeof getApp().globalData.shipCityCallback1 && getApp().globalData.shipCityCallback1(a.shipVoyageInfo), a.citySelectorToIndex && "function" == typeof getApp().wlGlobalData.wlSearchingCallback && getApp().wlGlobalData.wlSearchingCallback(a.citySelectorToIndex)
    }
  },
  hasLoad: !1,
  webload: function(e) {
    var t = this;
    this.nowSrc = e.detail.src, 1 == this.options.needwrap && (getApp().globalData.commonHasOpenAuthor = !0), this.setData({
      shareList: [],
      appList: [],
      hideLoading: !0,
      webFinish: !this.data.isPageHide
    }), this.data.src.includes(e.detail.src) && !this.hasLoad && ["小程序公共监控上报", "小程序公共h5监控"].forEach((function(a, i) {
      r.ev("page/home/webview/webview?src=" + t.options.src, l, "公共webview页面", "^".concat(e.detail.src, "^").concat(Date.now() - w, "^").concat(t.classifyMilliseconds(), "^"), a, "公共数据分析")
    }));
    var a = this.data.src && this.data.src.includes("https://open.weixin.qq.com");
    if (!this.hasLoad) {
      var n = "",
        o = "";
      if (1 == this.options.catchxcxAuth ? (n = "公共webview小程序授权", o = 1 == this.options.needxcxauth ? "参数授权" : "配置授权") : 1 == this.options.needwrap ? (n = "公共webview页面授权", o = (a ? "有" : "无") + "授权") : 1 == this.options.needxcxauth && (n = "公共webview小程序授权", o = "参数授权"), n) {
        var s = "^".concat(e.detail.src, "^").concat(Date.now() - w, "^").concat(this.classifyMilliseconds(), "^");
        r.ev("page/home/webview/webview?src=" + this.options.src, l, n, "".concat(o).concat(s), "小程序公共h5监控", "公共数据分析")
      }
    }
    if (this.data.isADInit && !this.hasLoad) {
      var c = Date.now() - w > 5e3 ? "5s超时熔断" : "加载成功熔断";
      r.ev("page/home/webview/webview?src=" + this.options.src, l, "加载成功", "^实验分组:".concat(this.data.adABText, "^页面名称:page/home/webview/webview^加载时长:").concat(Date.now() - w, "^广告页面:").concat("A" == this.data.adABText ? c : "", "^登录授权:").concat(a ? "有" : "无", "^"), "H5原生加载", "曝光")
    }
    this.hasLoad && ((0, i.funnelLog)({
      path: "page/home/webview/webview",
      query: {
        src: encodeURIComponent(e.detail.src)
      }
    }), getApp().globalData.pageRenderInfo["page/home/webview/webview"] = !0), this.hasLoad = !0, clearTimeout(this.loadTimer);
    try {
      this.selectComponent("#__adLoading").close(1)
    } catch (e) {}
  },
  classifyMilliseconds: function(e) {
    var t = e || Date.now() - w;
    return t >= 5e3 ? "维度6" : "维度".concat(Math.ceil(t / 1e3))
  },
  loaderror: function(e) {
    var t = this;
    this.setData({
      hideLoading: !0
    }), d(e).then((function(a) {
      var i = a.options,
        n = a.newData,
        o = a.oneway;
      i ? (t.options.isRdUserId = i.isRdUserId, t.options.isSocket = i.isSocket, t.communication(i), setTimeout((function() {
        t.Correspond && t.Correspond.configcuration(n)
      }), 10)) : o || r.ev("page/home/webview/webview", 2e3, "h5加载失败", e, "小程序公共监控上报", "微信前端js报错")
    }))
  },
  sealOff: !1,
  getConfigShare: function() {
    var e = this;
    u ? e.sealOff = "1" == u.status : p.requestData({
      url: "https://wx.17u.cn/xcxpubapi/config/get?key=wcx.webview.share",
      success: function(t) {
        u = t.data, t.data && "1" == t.data.status ? e.sealOff = !0 : e.sealOff = !1
      }
    })
  },
  onShareAppMessage: function(e) {
    var t = this,
      i = this.shareInfo.filter((function(t) {
        return "button" == e.from || e.webViewUrl.replace("https://", "").split("?")[0].split("#")[0] == (t.shareInfo || {}).currentPath
      }));
    if (i.length) {
      if ("button" == e.from) {
        var n = (e.target || {}).dataset || {};
        i = i[i.length - 1].btnList && i[i.length - 1].btnList[n.type] ? i[i.length - 1].btnList[n.type] : i[i.length - 1].shareInfo
      } else i = i[i.length - 1].shareInfo;
      try {
        var o = i.eventTracer,
          s = o.pagename,
          c = o.productcode,
          h = o.label,
          d = o.value,
          p = o.category,
          w = o.action,
          l = o.expandfield;
        r.ev(s, c, h, d, p, w, l)
      } catch (e) {}
      try {
        t.Correspond && t.Correspond.onShareAppMessage()
      } catch (e) {}
      var u = "/page/home/webview/webview?src=" + encodeURIComponent(i.path || e.webViewUrl || t.data.src);
      return (this.data.showBack || i.showBack) && (u = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/home/webview/webview?showBack=1&src=" + encodeURIComponent(i.path || e.webViewUrl || t.data.src))), i.isMiniApp && (u = i.path), -1 != u.indexOf("/page/home/webview/webview") && (u += (u.indexOf("?") > -1 ? "&" : "?") + "timestamp=" + Date.now()), t.sealOff && -1 != u.indexOf("/page/home/webview/webview") && (u = "/page/home/transfer/transfer?shareUrl=".concat(encodeURIComponent(u))), i.backShare && this.setH5Data({
        backUrl: encodeURIComponent(e.webViewUrl),
        data: "shareBack"
      }), (0, a.shareEv)({
        path: u
      }), {
        path: u,
        title: i.title || "",
        imageUrl: i.imageUrl || ""
      }
    }
    var f = "/page/home/webview/webview?timestamp=" + Date.now() + "&src=" + encodeURIComponent(e.webViewUrl || t.data.src);
    return this.data.showBack && (f = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/home/webview/webview?src=" + encodeURIComponent(e.webViewUrl || t.data.src))), (0, a.shareEv)({
      path: f
    }), {
      path: f
    }
  },
  navsuccess: function(e) {
    r.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^允许^appid:".concat(e.currentTarget.dataset.appid, "^页面路径:").concat(e.currentTarget.dataset.path, "^"), "微信同程入口-首页-小程序", "公共"), this.Correspond.againSend({
      method: "appCollocation",
      data: {
        appIndex: e.currentTarget.dataset.index,
        type: e.type,
        state: 1
      }
    })
  },
  navfail: function(e) {
    e && e.detail && e.detail.errMsg && e.detail.errMsg.endsWith("cancel") ? (console.log("用户点击了取消"), r.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^取消^appid:".concat(e.currentTarget.dataset.appid, "^页面路径:").concat(e.currentTarget.dataset.path, "^"), "微信同程入口-首页-小程序", "公共")) : r.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^失败^appid:".concat(e.currentTarget.dataset.appid, "^页面路径:").concat(e.currentTarget.dataset.path, "^"), "微信同程入口-首页-小程序", "公共"), this.Correspond.againSend({
      method: "appCollocation",
      data: {
        appIndex: e.currentTarget.dataset.index,
        type: e.type,
        state: 0
      }
    })
  },
  onRouteDone: function() {
    if (this.eventChannel) try {
      this.eventChannel.emit("nextPageRouteDone", {})
    } catch (e) {}
  },
  handleWxSkinData: function(e) {
    if (Array.isArray(e))
      for (var t = e.length - 1; t >= 0; t--)
        if (e[t] && Object.prototype.hasOwnProperty.call(e[t], "skinChangeResult")) {
          var a = e[t].skinChangeResult;
          if (a && "applySkin" === a.action) {
            var i = a.skinInfo && a.skinInfo;
            i && n.default.loadSkinByCfg(i.wxSkinConfig, i.skinId)
          } else a && "unapplySkin" === a.action && n.default.clearSkin();
          break
        }
  }
});