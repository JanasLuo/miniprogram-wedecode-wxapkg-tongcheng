var e = require("../../home/index/util/index"),
  t = "../../../util/",
  r = require(t + "userInfo.js"),
  a = (require(t + "api.js"), require(t + "common.js")),
  i = require(t + "util.js"),
  n = 0;
Component({
  properties: {
    tabList: {
      type: Object,
      value: {},
      observer: function(e) {}
    },
    currentTab: {
      type: String,
      value: "-1"
    },
    operTitle: {
      type: String,
      value: "0"
    }
  },
  data: {
    isIPhone: 2
  },
  lifetimes: {
    attached: function() {
      var e = this;
      if (0 == n) {
        var t = wx.getSystemInfoSync().platform;
        n = "IOS" == t.toUpperCase() ? 1 : 2
      }
      e.setData({
        isIPhone: n
      }), console.log("operTitle:" + e.data.operTitle), e.getTabData()
    }
  },
  ready: function() {},
  methods: {
    changeTab: function(e) {
      var t = this,
        r = e.currentTarget.dataset.position,
        i = t.data.tabList,
        n = i[r],
        o = i[t.data.currentTab] || {},
        c = "^点击^顺序:" + (parseInt(r) + 1) + "^名称:" + n.OperTitle + "^是否有角标:" + (0 == n.Subscript ? "否" : "是") + "^";
      console.log("tab点击:" + c), a.ev("pagename", "2000", "点击", c, "自定义tab", o.OperTitle), r != t.data.currentTab && (o && o.EnName && 0 != o.Subscript && (i[t.data.currentTab].Subscript = 0, t.data.tabList = i), 0 != n.Subscript && 1 == n.SubscriptShow && (i[r].Subscript = 0, t.data.tabList = i, t.saveClick(n.SubKeyPriority, n.SubCacheKey)), t.setData({
        currentTab: r,
        tabList: i
      }), t.jumpUrl(n.RedirectUrl))
    },
    jumpUrl: function(e) {
      if (console.log("跳转linkUrl：" + e), e)
        if (-1 != e.indexOf("/page/home/index/index")) {
          var t = this.getOptions(e) || {};
          a.switchHome(t)
        } else if (-1 == e.indexOf("/page/")) {
        var r = "/page/home/webview/webview?src=" + encodeURIComponent(e);
        wx.redirectTo({
          url: r
        })
      } else this.getPrevPage(e)
    },
    getOptions: function(e) {
      var t = -1 != e.indexOf("?") ? e.split("?")[1].split("&") : [],
        r = {},
        a = !0,
        i = !1,
        n = void 0;
      try {
        for (var o, c = t[Symbol.iterator](); !(a = (o = c.next()).done); a = !0) {
          var s = o.value;
          r[s.split("=")[0]] = s.split("=")[1]
        }
      } catch (e) {
        i = !0, n = e
      } finally {
        try {
          !a && c.return && c.return()
        } finally {
          if (i) throw n
        }
      }
      return r
    },
    getPrevPage: function(e) {
      for (var t = getCurrentPages(), r = [], a = 0; a < t.length; a++) t[a] ? r.push(t[a].route) : r.push("");
      console.log("返回getPrevPage********************" + JSON.stringify(r));
      for (var i = -1, n = 0; n < r.length; n++) {
        var o = r[n];
        if (-1 != e.indexOf(o)) {
          i = r.length - (n + 1);
          break
        }
      }
      return console.log("返回层级：" + i), -1 != i ? void wx.navigateBack({
        delta: i
      }) : void wx.redirectTo({
        url: e
      })
    },
    getTabData: function() {
      var t = this;
      r.getUnionid((function(r, a, i, n) {
        (0, e.ajax4)({
          alone: !0,
          data: {
            method: "opeicon",
            projectId: "211"
          },
          success: function(e) {
            for (var r = wx.tcUtil.get(e, "data.Data.opeicon") || [], a = -1, i = 0; i < r.length; i++) {
              var n = r[i]; - 1 != n.OperTitle.indexOf(t.data.operTitle) && (a = i, console.log("************************currentTab:" + a), 0 != n.Subscript && 1 == n.SubscriptShow && (t.saveClick(n.SubKeyPriority, n.SubCacheKey), r[i].Subscript = 0))
            }
            t.setData({
              currentTab: a,
              tabList: r
            })
          },
          complete: function() {}
        })
      }))
    },
    saveClick: function(e, t) {
      r.getUnionid((function(r, a, n, o) {
        i.requestData({
          url: "https://wxxcx.17u.cn/xcxdatacollection/api/scriptcache/scriptcacheadd",
          data: {
            unionId: r,
            currentPriority: e,
            scriptKey: t
          },
          header: {
            sectoken: o,
            wxapp: "0"
          },
          method: "POST",
          success: function(e) {},
          complete: function() {}
        })
      }))
    }
  }
});