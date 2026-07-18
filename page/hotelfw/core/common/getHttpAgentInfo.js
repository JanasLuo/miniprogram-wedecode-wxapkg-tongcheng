module.exports = {
  getHttpAgentInfo: function() {
    var t = wx.tn.getShadowInstance(),
      e = t.$basicState,
      n = t.$api,
      c = t.$utils,
      o = e.wallet,
      i = e.scene;
    return c.jsonStringify({
      tcOpenId: n.getCookie("openid") || "",
      wxSource: ["", "tcqb_xcx", "elqb_xcx"][o] || "",
      ct: 5,
      bns: 3,
      hoff: i
    })
  }
};