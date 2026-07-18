var e = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../webview/CaptureScreen"),
  t = require("../../../util/pageTracer"),
  o = (e(require("../../../util/regenerator-runtime")), "../../../util/"),
  i = getApp(),
  n = require(o + "common.js"),
  r = require(o + "userInfo.js"),
  s = require("../socketbridge/socketbridge.js"),
  c = require("../webview/monitor.js"),
  d = require(o + "util.js"),
  h = Date.now(),
  w = 2e3,
  p = "";
Page({
  data: {
    src: "",
    canHtml: wx.canIUse && wx.canIUse("web-view"),
    showBack: !1
  },
  onLoad: function(e) {
    var t = this;
    w = e._productcode_ || 2e3, (0, a.onCaptureScreen)(e);
    var o = this;
    if (o.getConfigShare(), o.socketbridge = new s(e, o, (function(e) {
        o.randomUserId = e.randomUserId
      })), !e.scene || e.wxParamData || e.src) {
      var c = decodeURIComponent(e.src || "").replace(/(^\s*)|(\s*$)/g, "");
      c = (0, a.dealSrcVersion)(c), e.tx_cps_id && (c = wx.homeUtil.commonVm.urlAddParams(c, {
        tx_cps_id: e.tx_cps_id
      })), 1 == e.isRdUserId && (c += (c.indexOf("?") > -1 ? "&" : "?") + "randomUserId=" + o.randomUserId), 1 == e.hideShare && wx.hideShareMenu && wx.hideShareMenu();
      var d = encodeURIComponent;
      if (1 == e.needwrap && (c = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https%3a%2f%2fwx.17u.cn%2fwxinfo%2fWxMember%2fRedirectBind%3furl%3d".concat(d(d(c)), "%26refid%3d").concat(i.globalData.wxrefid, "%26hasCode%3dfalse%26wxAppScene%3d").concat(i.globalData.scene, "%26setMember%3dtrue&response_type=code&scope=snsapi_base&state=123#wechat_redirect")), 1 == e.showBack && this.setData({
          showBack: !0
        }), e.navBg) {
        var p = "";
        try {
          p = JSON.parse(decodeURIComponent(e.navBg))
        } catch (e) {
          p = ""
        }
        p && wx.setNavigationBarColor({
          frontColor: p.frontColor,
          backgroundColor: p.backgroundColor
        })
      }
      var l = e.accountKey;
      if (l) {
        var f = wx.tcUtil.get(e, "".concat(l), "");
        c = c.replace(/\$\accountKey\$/, f), console.log(c)
      }
      1 == e.needSectoken || 1 == e.needxcxauth || (0, a.hasSectoken)(c) ? r.getUnionid((function(a, o, n, r) {
        1 == e.needSectoken && (c += (c.indexOf("?") > -1 ? "&" : "?") + "sectoken=" + r), 1 == e.needxcxauth && 1 != e.needwrap && r && (c = "https://wx.17u.cn/flight/getwxxcxopenid.html?sectoken=".concat(r, "&url=").concat(d(c), "&wxAppScene=").concat(i.globalData.scene)), t.setData({
          src: c || ""
        })
      }), (function() {
        t.setData({
          src: c || ""
        })
      }), !1) : this.setData({
        src: c || ""
      }), this.wxrefid = e.wxrefid || "", this.src = e.src || "", this.nowSrc = c || "", e.title && wx.setNavigationBarTitle && wx.setNavigationBarTitle({
        title: decodeURIComponent(e.title)
      }), n.page("/page/home/webview-ac/webview-ac?wxrefid=" + e.wxrefid + "&src=" + e.src + "&load=1", w)
    } else this.bCodeDeal(e.scene);
    i.comWebSetH5Data = this.setH5Data, h = Date.now(), this.getRetention()
  },
  getRetention: function() {
    var e = (0, a.getRetainState)("page/home/webview-ac/webview-ac");
    this.setData({
      isFirstJump: !!e
    })
  },
  getAbTesting: function(e) {
    return new Promise((function(a, t) {
      r.getAbTesting(e, (function(e) {
        a(e)
      }), (function(e) {
        t(e)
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
    if (n.showStart(), this.miniappData) {
      var e = this.backUrl + (this.backUrl.indexOf("?") > -1 ? "&" : "?") + "_miniappData=".concat(this.miniappData);
      this.miniappData = null, this.setData({
        src: e
      })
    }
  },
  onHide: function() {
    try {
      n.hideEnd("/page/home/webview-ac/webview-ac?wxrefid=" + this.wxrefid + "&src=" + this.src + "&hide=1", w)
    } catch (e) {}
  },
  onUnload: function() {
    try {
      (this.options.isSocket || 1 == this.options.isRdUserId) && this.Correspond && this.Correspond.close(), n.hideEnd("/page/home/webview-ac/webview-ac?wxrefid=" + this.wxrefid + "&src=" + this.src + "&Unload=1", w)
    } catch (e) {}(0, a.offCaptureScreen)()
  },
  bCodeDeal: function(e) {
    var t = this;
    n.bQRCode(e, (function(e) {
      var o = e.PathJson || {};
      if (o.src) {
        var i = (0, a.dealSrcVersion)(o.src);
        t.setData({
          src: i
        })
      }
      1 == o.hideShare && wx.hideShareMenu && wx.hideShareMenu(), 1 == o.showBack && t.setData({
        showBack: !0
      }), t.wxrefid = o.wxrefid || "", t.src = o.src || "", t.nowSrc = o.src || "", h = Date.now();
      var r = o.wxrefid;
      n.page("/page/home/webview-ac/webview-ac?wxrefid=" + r + "&src=" + o.src + "&load=1", w)
    }))
  },
  shareInfo: [],
  message: function(e) {
    console.log(e);
    var a = e.detail.data;
    if (a && a.length > 0) {
      this.shareInfo = a.filter((function(e) {
        return e.orderTravelGlobal && (getApp().orderTravelGlobal = e.orderTravelGlobal), e.homeOpt && (getApp().globalData.hometab = e.homeOpt.tab, getApp().globalData.homeOptions = e.homeOpt), e.shareInfo && e.shareInfo.currentPath
      }));
      var t = a[a.length - 1];
      t.verStatus && (getApp().globalData.trainUserVerifySuccess = t.verStatus), t.addressInfo && (getApp().globalData.mall_address = t.addressInfo)
    }
  },
  hasLoad: !1,
  webload: function(e) {
    this.options.needwrap && (getApp().globalData.commonHasOpenAuthor = !0), this.nowSrc = e.detail.src || "", this.setData({
      shareList: [],
      appList: [],
      hideLoading: !0
    }), this.data.src.includes(e.detail.src) && !this.hasLoad && n.ev("page/home/webview-ac/webview-ac?src=" + this.options.src, w, "公共webview-ac页面", "^".concat(e.detail.src, "^").concat(Date.now() - h, "^"), "小程序公共监控上报", "公共数据分析"), this.options.needwrap && !this.hasLoad ? n.ev("page/home/webview-ac/webview-ac?src=" + this.options.src, w, "公共webview-ac页面授权", "有授权^".concat(e.detail.src, "^").concat(Date.now() - h, "^").concat(this.classifyMilliseconds(), "^"), "小程序公共h5监控", "公共数据分析") : this.options.needxcxauth && !this.hasLoad && n.ev("page/home/webview-ac/webview-ac?src=" + this.options.src, w, "公共webview-ac小程序授权", "有授权^".concat(e.detail.src, "^").concat(Date.now() - h, "^").concat(this.classifyMilliseconds(), "^"), "小程序公共h5监控", "公共数据分析"), this.hasLoad && ((0, t.funnelLog)({
      path: "page/home/webview-ac/webview-ac",
      query: {
        src: encodeURIComponent(e.detail.src)
      }
    }), getApp().globalData.pageRenderInfo["page/home/webview-ac/webview-ac"] = !0), this.hasLoad = !0
  },
  classifyMilliseconds: function(e) {
    var a = e || Date.now() - h;
    return a >= 5e3 ? "维度6" : "维度".concat(Math.ceil(a / 1e3))
  },
  loaderror: function(e) {
    var a = this;
    c(e).then((function(t) {
      var o = t.options,
        i = t.newData,
        r = t.oneway;
      o ? (a.options.isRdUserId = o.isRdUserId, a.options.isSocket = o.isSocket, a.socketbridge = new s(o, a, (function(e) {
        a.randomUserId = e.randomUserId
      })), setTimeout((function() {
        a.socketbridge && a.socketbridge.Correspond && a.socketbridge.Correspond.configcuration(i)
      }), 10)) : r || n.ev("page/home/webview-ac/webview-ac", 2e3, "h5加载失败", e, "小程序公共监控上报", "微信前端js报错")
    }))
  },
  sealOff: !1,
  getConfigShare: function() {
    var e = this;
    p ? e.sealOff = "1" == p.status : d.requestData({
      url: "https://wx.17u.cn/xcxpubapi/config/get?key=wcx.webview.share",
      success: function(a) {
        p = a.data, a.data && "1" == a.data.status ? e.sealOff = !0 : e.sealOff = !1
      }
    })
  },
  onShareAppMessage: function(e) {
    console.log("share");
    var t = this,
      o = this.shareInfo.filter((function(a) {
        return "button" == e.from || e.webViewUrl.replace("https://", "").split("?")[0].split("#")[0] == (a.shareInfo || {}).currentPath
      }));
    if (o.length) {
      if ("button" == e.from) {
        var i = (e.target || {}).dataset || {};
        o = o[o.length - 1].btnList && o[o.length - 1].btnList[i.type] ? o[o.length - 1].btnList[i.type] : o[o.length - 1].shareInfo
      } else o = o[o.length - 1].shareInfo;
      try {
        var r = o.eventTracer,
          s = r.pagename,
          c = r.productcode,
          d = r.label,
          h = r.value,
          w = r.category,
          p = r.action,
          l = r.expandfield;
        n.ev(s, c, d, h, w, p, l)
      } catch (e) {}
      try {
        t.socketbridge && t.socketbridge.onShareAppMessage()
      } catch (e) {}
      var f = "/page/home/webview-ac/webview-ac?src=" + encodeURIComponent(o.path || e.webViewUrl || t.data.src);
      return (this.data.showBack || o.showBack) && (f = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/home/webview-ac/webview-ac?showBack=1&src=" + encodeURIComponent(o.path || e.webViewUrl || t.data.src))), o.isMiniApp && (f = o.path), t.sealOff && -1 != f.indexOf("/page/home/webview-ac/webview-ac") && (f = "/page/home/transfer/transfer?shareUrl=".concat(encodeURIComponent(f))), o.backShare && this.setH5Data({
        backUrl: encodeURIComponent(e.webViewUrl),
        data: "shareBack"
      }), (0, a.shareEv)({
        path: f
      }), {
        path: f,
        title: o.title || "",
        imageUrl: o.imageUrl || ""
      }
    }
    var u = "/page/home/webview-ac/webview-ac?src=" + encodeURIComponent(e.webViewUrl || t.data.src);
    return this.data.showBack && (u = "/page/home/index/index?shareUrl=" + encodeURIComponent("/page/home/webview-ac/webview-ac?src=" + encodeURIComponent(e.webViewUrl || t.data.src))), (0, a.shareEv)({
      path: u
    }), {
      path: u
    }
  }
});