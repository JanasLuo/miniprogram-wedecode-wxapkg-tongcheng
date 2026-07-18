var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../../util/api.js");
Component({
  properties: {},
  data: {
    historyList: [],
    loading: !1,
    loaded: !1
  },
  lifetimes: {
    attached: function() {
      this.loadHistoryWatch()
    }
  },
  methods: {
    cleanUrl: function(e) {
      return e ? e.replace(/`/g, "").trim() : ""
    },
    loadHistoryWatch: function() {
      var a = this;
      return t(e().mark((function t() {
        var n, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a.data.loaded) {
                e.next = 13;
                break
              }
              return a.setData({
                loading: !0
              }), e.prev = 2, e.next = 5, r.default.getHistoryWatch({
                data: {
                  pageSize: 10,
                  pageNum: 1
                }
              });
            case 5:
              (n = e.sent) && 0 === n.code && ((i = n.data.list || []).forEach((function(e) {
                e.coverUrl = a.cleanUrl(e.coverUrl)
              })), a.setData({
                historyList: i,
                loaded: !0
              })), e.next = 12;
              break;
            case 9:
              e.prev = 9, e.t0 = e.catch(2), console.error("获取观看历史失败", e.t0);
            case 12:
              a.setData({
                loading: !1
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), t, null, [
          [2, 9]
        ])
      })))()
    },
    onTapItem: function(e) {
      var t = e.currentTarget.dataset.item;
      t && t.path && t.srcAppId && wx.navigateToMiniProgram({
        appId: t.srcAppId,
        path: t.path,
        fail: function(e) {
          console.error("跳转失败", e)
        }
      }), this.triggerEvent("tap", {
        item: t
      })
    }
  }
});