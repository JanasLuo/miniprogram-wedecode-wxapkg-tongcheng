var e, n = require("../../../../utils/api"),
  t = (e = n) && e.__esModule ? e : {
    default: e
  },
  i = require("../../../../utils/config").mobile,
  r = require("../../../../utils/page"),
  a = require("../../../../../../util/userInfo"),
  o = (require("../../../../utils/track").default, require("../../../../utils/navigation").default);
module.exports = {
  initAsk: function() {
    var e = this,
      n = {
        Page: 1,
        PageSize: 10,
        ProductId: this.data.sceneryId,
        ProjectTag: "jingqu",
        Sort: 1
      };
    return new Promise((function(i) {
      t.default.getAsk({
        params: n
      }, (function(n) {
        var t = n.Body;
        if (n.IsSucess) {
          var r = t.dpList,
            a = t.pageInfo;
          a = a || {};
          var o = [];
          (r = r || []).slice(0, 2).map((function(e) {
            o.push({
              dpContent: e.dpContent,
              replyCount: e.replyCount,
              dpId: e.dpId,
              dpItemId: e.dpItemId
            })
          })), e.setData({
            askList: o,
            askCount: a ? a.totalCount : 0
          }, (function() {
            i(!0)
          }))
        } else i(!0)
      }))
    }))
  },
  jumpAskFn: function(e) {
    var n = this;
    "" == this.data.unionId ? a.getUnionid((function(t, i, r, a) {
      n.setData({
        unionId: t,
        sectoken: a
      }, (function() {
        n.jumpAskA(e)
      }))
    })) : this.jumpAskA(e)
  },
  jumpAskA: function(e) {
    this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "问大家点击", "^查看全部^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页", 2026);
    var n, t = this.data,
      a = t.sceneryId,
      s = t.openId,
      d = t.unionId,
      u = e.currentTarget.dataset,
      c = u.type,
      p = u.dpid,
      I = u.pid,
      g = "";
    n = JSON.stringify({
      platform: "jingqu",
      openId: s,
      unionId: d
    }), g = encodeURIComponent(i + "zby/channel/askAndAnswer?sceneryId=" + a + "&miniprogram=" + encodeURIComponent(n)), "2" == c && (g = encodeURIComponent(i + "zby/channel/askAndAnswer?sceneryId=" + a + "&miniprogram=" + encodeURIComponent(n) + "#/qaDetail?dpId=" + p + "&projectTag=jingqu&productId=" + I)), o.go({
      url: "/page/home/webview/webview?src=" + g,
      params: {
        ch: 2026
      }
    })
  },
  jumpAsk: function() {
    var e, n, t = this.data,
      a = t.sceneryId,
      s = t.openId,
      d = t.unionId;
    n = JSON.stringify({
      platform: "jingqu",
      openId: s,
      unionId: d
    }), e = encodeURIComponent(i + "zby/channel/askAndAnswer?sceneryId=" + a + "&miniprogram=" + encodeURIComponent(n) + "#/qaQuestion?projectTag=jingqu&productId=" + a), this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "查看问答去提问", "^去提问^景点id:" + this.data.sceneryId + "^", "", "景点详情页"), o.go({
      url: "/page/home/webview/webview?src=" + e
    })
  }
};