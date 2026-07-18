var a = getApp(),
  c = require("util.js");
module.exports = {
  show: function(l) {
    var t = l.basePageUrl || "../../../";
    a.globalData.cityParam = c.extend({}, l, {
      callback: "cityCallback"
    }), a.globalData.cityCallback = function(a) {
      l.callback && l.callback(a)
    }, l.goBack && (a.globalData.cityParam.goBack = "citygoBack", a.globalData.citygoBack = function() {
      l.goBack()
    }), wx.navigateTo({
      url: t + "page/oldPage/city/city"
    })
  }
};