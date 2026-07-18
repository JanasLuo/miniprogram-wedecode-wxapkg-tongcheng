function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i])
    }
    return e
  },
  n = e(require("../../../../utils/navigation")),
  i = (e(require("../../../../utils/track")), e(require("../../../../utils/api"))),
  o = require("../../../../utils/config").mobile,
  a = (require("../../../../utils/page"), require("../../../../utils/index").setImageSize);
module.exports = {
  getCommentSummary: function() {
    var e = this,
      t = {
        channelKey: "wxdetail",
        projectId: 3,
        resourceIdList: [this.data.sceneryId || this.options.sid],
        needImage: 1
      };
    return new Promise((function(n) {
      i.default.getCommentSummary({
        params: t
      }, (function(t) {
        if (200 === t.StateCode && t.Body) {
          var i = t.Body && t.Body.list && t.Body.list.length ? t.Body.list[0] : null;
          i && e.setData({
            allCommentInfo: i
          }, (function() {
            e.handleSummaryToggle()
          }))
        }
        n(!0)
      }))
    }))
  },
  getCommentList: function() {
    var e = this,
      n = new Date,
      o = n.getFullYear(),
      r = n.getMonth() + 1 < 10 ? "0" + (n.getMonth() + 1) : n.getMonth() + 1,
      s = n.getDate() < 10 ? "0" + n.getDate() : n.getDate(),
      u = n.getHours() < 10 ? "0" + n.getHours() : n.getHours(),
      c = n.getMinutes() < 10 ? "0" + n.getMinutes() : n.getMinutes(),
      l = n.getSeconds() < 10 ? "0" + n.getSeconds() : n.getSeconds(),
      m = {
        channelKey: "wxdetail",
        resourceId: this.data.sceneryId || this.options.sid,
        sortType: 0,
        page: 1,
        pageSize: 1,
        queryType: "0",
        queryTime: o + "-" + r + "-" + s + " " + u + ":" + c + ":" + l,
        projectId: 3
      };
    return new Promise((function(n) {
      i.default.getCommentList({
        params: m
      }, (function(i) {
        200 === i.StateCode && i.Body && e.setData({
          commentList: (i.Body.commentInfoList || []).map((function(e) {
            return t({}, e, {
              imageList: e.imageList.map((function(e) {
                return a(e, "500x")
              })),
              scoreList: (e.scoreList || []).filter((function(e) {
                return e.score > 0
              }))
            })
          }))
        }, (function() {
          wx.nextTick((function() {
            var t = wx.createSelectorQuery();
            t.select("#conments-content-html-box-detail").boundingClientRect(), t.select("#conments-content-html-detail").boundingClientRect(), t.exec((function(t) {
              var n = t && t.length ? t.filter((function(e) {
                return null !== e
              })) : [];
              2 === n.length && n[0].height < n[1].height - 3 && e.setData({
                showCollapse: !0
              })
            }))
          }))
        })), n(!0)
      }))
    }))
  },
  handleCollapseClick: function() {
    this.setData({
      collapse: !this.data.collapse
    })
  },
  jumpComment: function() {
    var e = this.data,
      t = e.sceneryId,
      i = e.newSceneryInfo,
      a = e.spm,
      r = e.refid,
      s = o + "ticketfun/comments/list?sceneryId=" + t + "&sceneryName=" + i.sceneryName + "&spm=" + a + "&refid=" + r + "&from=" + this.data.from;
    n.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(s),
      params: {
        ch: 30
      }
    })
  },
  handleSummaryToggle: function() {
    var e = this;
    wx.nextTick((function() {
      var t = wx.createSelectorQuery();
      t.select(".outer-summary-box").boundingClientRect(), t.select(".summary-box").boundingClientRect(), t.exec((function(t) {
        if (console.log("handleSummaryToggle", t), t && 2 === t.length && t[0] && t[1]) {
          var n = t[0].height,
            i = t[1].height;
          console.log("outerHeight", n, "summaryHeight", i), i > n && e.setData({
            showSummaryToggle: !0
          })
        }
      }))
    }))
  },
  handleSummaryToggleClick: function() {
    this.data.showSummaryToggle && this.setData({
      summaryExpanded: !this.data.summaryExpanded
    })
  },
  previewImage: function(e) {
    var t = e.currentTarget.dataset.item,
      n = (this.data.allCommentInfo && this.data.allCommentInfo.imageList || []).slice(0, 4);
    wx.previewImage({
      current: t,
      urls: n,
      indicator: "default",
      loop: !0,
      success: function() {},
      fail: function() {},
      complete: function() {}
    })
  }
};