var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../util/api.js");
Component({
  properties: {
    wxrefid: {
      type: String,
      value: "123456"
    },
    schemeId: {
      type: String,
      value: "abc"
    },
    morePosition: {
      type: Number,
      value: 0
    },
    showShadow: {
      type: Boolean,
      value: !1
    },
    backgroundColor: {
      type: String,
      value: "#fff"
    }
  },
  data: {
    cleanedList: [],
    extInfo: "",
    isRisk: 0,
    showComponent: !0,
    loading: !0
  },
  lifetimes: {
    attached: function() {
      this.loadBaseData()
    }
  },
  methods: {
    loadBaseData: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, o, i, s, d;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r.setData({
                loading: !0
              }), e.prev = 1, e.next = 4, a.default.getBaseData({
                data: {
                  refid: r.data.wxrefid
                }
              });
            case 4:
              (n = e.sent) && 0 === n.code ? (o = n.data || {}, i = o.extInfo, s = o.isRisk, d = o.userDayLimit, 1 === s ? r.setData({
                showComponent: !1,
                loading: !1
              }) : (r.setData({
                extInfo: i || "",
                isRisk: 0,
                userDayLimit: d
              }), r.loadRecommendList())) : r.setData({
                showComponent: !1,
                loading: !1
              }), e.next = 11;
              break;
            case 8:
              e.prev = 8, e.t0 = e.catch(1), console.error("获取基础数据失败", e.t0), r.setData({
                showComponent: !1,
                loading: !1
              });
            case 11:
            case "end":
              return e.stop()
          }
        }), t, null, [
          [1, 8]
        ])
      })))()
    },
    loadRecommendList: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, o, i, s, d, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.prev = 0, e.next = 3, a.default.getHotDrama({
                data: {
                  pageSize: 3,
                  pageIndex: 1
                }
              });
            case 3:
              (n = e.sent) && 0 === n.code && (o = n.data.list || [], i = ["看短剧", "赚里程", "抵钱花"], s = o.map((function(e, t) {
                var a = e.extCoverUrl || "";
                return {
                  coverUrl: a = a.replace(/`/g, "").trim(),
                  dramaId: e.dramaId,
                  dramaName: e.extDramaName,
                  desc: e.extTheme,
                  path: e.extPath,
                  srcAppId: e.extSrcAppid,
                  badge: e.badge || "",
                  playText: i[t % i.length],
                  theme: e.theme
                }
              })).slice(0, 3), r.setData({
                cleanedList: s,
                loading: !1
              }), d = s.map((function(e) {
                return e.dramaName
              })).join("，"), c = "^".concat(r.data.wxrefid, "^").concat(d, "^更多短剧^"), a.default.traceEv("^Top组件^", c, "流量-短剧", "曝光")), e.next = 10;
              break;
            case 7:
              e.prev = 7, e.t0 = e.catch(0), console.error("获取推荐列表失败", e.t0);
            case 10:
              r.setData({
                loading: !1
              });
            case 11:
            case "end":
              return e.stop()
          }
        }), t, null, [
          [0, 7]
        ])
      })))()
    },
    onTapItem: function(e) {
      var t = e.currentTarget.dataset.item,
        r = "^".concat(this.data.wxrefid, "^点击").concat(t.dramaName, "^");
      if (a.default.traceEv("^Top组件^", r, "流量-短剧", "点击"), t && t.path) {
        var n = t.path;
        if (this.data.extInfo) {
          var o = n.indexOf("?") > -1 ? "&" : "?";
          n = n + o + "_wxExtInfo=" + encodeURIComponent(this.data.extInfo)
        }
        wx.openEmbeddedMiniProgram({
          appId: "wx404dde55fb12df78",
          path: n,
          extraData: {
            extInfo: this.data.extInfo
          },
          envVersion: "release",
          success: function() {
            this.triggerEvent("tap", {
              item: t
            })
          }.bind(this),
          fail: function(e) {
            console.error("半屏跳转失败", e), wx.navigateToMiniProgram({
              appId: "wx404dde55fb12df78",
              path: n,
              success: function() {
                this.triggerEvent("tap", {
                  item: t
                })
              }.bind(this),
              fail: function(e) {
                console.error("全屏跳转也失败", e)
              }
            })
          }.bind(this)
        })
      }
    },
    onMoreDrama: function() {
      var e = "^".concat(this.data.wxrefid, "^点击更多短剧^");
      a.default.traceEv("^Top组件^", e, "流量-短剧", "点击"), console.log("333333", e, this.data.wxrefid), wx.navigateTo({
        url: "/page/activetemplate/realshot/realshot?wxrefid=" + this.data.wxrefid
      })
    }
  }
});