wx.trace && wx.trace.ev("hotelfw-init");
var e = require("../core/tools/index.js"),
  t = e.AsyncModWrap,
  n = e.findRouteConfig,
  o = e.initElongApi,
  r = e.abortRequestTask,
  a = require("../core/index"),
  s = a.BaseComponent,
  i = a.BasePage,
  c = a.getShadowInstance,
  u = require("./bootstrap.js").bootstrap,
  w = require("../../hotel/config/common/startup.js").startup;
wx.tn = wx.tn || {}, Object.assign(wx.tn, {
  BasePage: i,
  BaseComponent: s,
  Component: wx.tcfw.createComponent,
  abortRequestTask: r,
  getShadowInstance: c,
  findRouteConfig: n,
  AsyncModWrap: new t
}), Object.defineProperties(wx.tn, {
  lastPage: {
    get: function() {
      try {
        return (getCurrentPages() || []).pop()
      } catch (e) {
        return console.error(e), null
      }
    }
  },
  __shadowInstance__: {
    get: c
  }
}), wx.elong_api = o(), wx.elong_utils = wx.tn.getShadowInstance().$utils, wx.trace && wx.trace.ev("hotelfw-inited"), setTimeout((function() {
  u(), w()
}));