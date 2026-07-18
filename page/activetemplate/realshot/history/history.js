var e = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../util/api.js");
Page({
  data: {
    historyList: [],
    loading: !1,
    loadingMore: !1,
    hasMore: !0,
    noMoreData: !1,
    pageIndex: 1,
    pageSize: 10,
    pageType: "history",
    showHeaderImg: !1,
    wxrefid: "123456",
    extInfo: ""
  },
  onLoad: function(e) {
    var a = e.type || "history",
      t = e.wxrefid || "123456",
      r = e.extInfo ? decodeURIComponent(e.extInfo) : "";
    wx.setNavigationBarTitle({
      title: "rank" === a ? "完整榜单" : "观看历史"
    }), wx.hideShareMenu(), this.setData({
      pageType: a,
      showHeaderImg: "rank" === a,
      pageSize: 10,
      wxrefid: t,
      extInfo: r
    }), this.loadData()
  },
  onReachBottom: function() {
    !this.data.hasMore || this.data.loadingMore || this.data.noMoreData || this.loadMore()
  },
  cleanUrl: function(e) {
    return e ? e.replace(/`/g, "").trim() : ""
  },
  loadData: function() {
    var e = this;
    return t(a().mark((function t() {
      var n, o, i, s, c;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (e.setData({
                loading: !0,
                noMoreData: !1
              }), a.prev = 1, "rank" !== e.data.pageType) {
              a.next = 8;
              break
            }
            return a.next = 5, r.default.getRecommendTop({
              data: {
                pageIndex: 1,
                pageSize: e.data.pageSize
              }
            });
          case 5:
            a.t0 = a.sent, a.next = 11;
            break;
          case 8:
            return a.next = 10, r.default.getHistoryWatch({
              data: {
                pageIndex: 1,
                pageSize: e.data.pageSize
              }
            });
          case 10:
            a.t0 = a.sent;
          case 11:
            if (!(n = a.t0) || 0 !== n.code) {
              a.next = 19;
              break
            }(o = n.data.list || []).forEach((function(a) {
              a.coverUrl = e.cleanUrl(a.coverUrl)
            })), e.setData({
              historyList: o,
              pageIndex: 1,
              hasMore: o.length === e.data.pageSize,
              noMoreData: 0 === o.length,
              loading: !1
            }), i = "history" === e.data.pageType ? "观看历史页面" : "榜单内页", s = o.map((function(e) {
              return e.dramaName
            })).join("，"), c = "^".concat(e.data.wxrefid, "^首次加载:第1页:").concat(s, "^"), r.default.traceEv(i, c, "流量-短剧", "曝光"), a.next = 20;
            break;
          case 19:
            e.setData({
              historyList: [],
              hasMore: !1,
              noMoreData: !0,
              loading: !1
            });
          case 20:
            a.next = 25;
            break;
          case 22:
            a.prev = 22, a.t1 = a.catch(1), console.error("获取观看历史失败", a.t1), e.setData({
              loading: !1
            });
          case 25:
          case "end":
            return a.stop()
        }
      }), t, null, [
        [1, 22]
      ])
    })))()
  },
  loadMore: function() {
    var n = this;
    return t(a().mark((function t() {
      var o, i, s, c, d, p;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (n.setData({
                loadingMore: !0
              }), a.prev = 1, o = n.data.pageIndex + 1, "rank" !== n.data.pageType) {
              a.next = 9;
              break
            }
            return a.next = 6, r.default.getRecommendTop({
              data: {
                pageIndex: o,
                pageSize: n.data.pageSize
              }
            });
          case 6:
            a.t0 = a.sent, a.next = 12;
            break;
          case 9:
            return a.next = 11, r.default.getHistoryWatch({
              data: {
                pageIndex: o,
                pageSize: n.data.pageSize
              }
            });
          case 11:
            a.t0 = a.sent;
          case 12:
            if (!(i = a.t0) || 0 !== i.code) {
              a.next = 18;
              break
            }(s = i.data.list || []).length > 0 ? (s.forEach((function(e) {
              e.coverUrl = n.cleanUrl(e.coverUrl)
            })), n.setData({
              historyList: [].concat(e(n.data.historyList), e(s)),
              pageIndex: o,
              hasMore: s.length === n.data.pageSize,
              noMoreData: s.length < n.data.pageSize
            }), c = "history" === n.data.pageType ? "观看历史页面" : "榜单内页", d = s.map((function(e) {
              return e.dramaName
            })).join("，"), p = "^".concat(n.data.wxrefid, "^分页加载:第").concat(o, "页:").concat(d, "^"), r.default.traceEv(c, p, "流量-短剧", "曝光")) : n.setData({
              hasMore: !1,
              noMoreData: !0
            }), a.next = 19;
            break;
          case 18:
            n.setData({
              hasMore: !1,
              noMoreData: !0
            });
          case 19:
            a.next = 24;
            break;
          case 21:
            a.prev = 21, a.t1 = a.catch(1), console.error("加载更多失败", a.t1);
          case 24:
            n.setData({
              loadingMore: !1
            });
          case 25:
          case "end":
            return a.stop()
        }
      }), t, null, [
        [1, 21]
      ])
    })))()
  },
  onTapItem: function(e) {
    var a = e.currentTarget.dataset.item,
      t = "history" === this.data.pageType ? "观看历史页面" : "榜单内页",
      n = "^".concat(this.data.wxrefid, "^").concat(a.dramaName, "^");
    if (r.default.traceEv(t, n, "流量-短剧", "点击"), a && a.path && a.srcAppId) {
      var o = a.path;
      if (this.data.extInfo) {
        var i = o.indexOf("?") > -1 ? "&" : "?";
        o = o + i + "_wxExtInfo=" + encodeURIComponent(this.data.extInfo)
      }
      wx.navigateToMiniProgram({
        appId: "wx404dde55fb12df78",
        path: o,
        fail: function(e) {
          console.error("跳转失败", e)
        }
      })
    }
  }
});