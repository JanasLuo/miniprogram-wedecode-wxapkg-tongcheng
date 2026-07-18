var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../util/api.js");
Component({
  properties: {
    wxrefid: {
      type: String,
      value: ""
    },
    titleIcon: {
      type: String,
      value: "https://pic5.40017.cn/i/ori/1MkOza8CsMw.png"
    },
    titleText: {
      type: String,
      value: "热门短剧"
    },
    OutStyle: {
      type: String,
      value: ""
    },
    pageSize: {
      type: Number,
      value: 20
    }
  },
  data: {
    cleanedList: [],
    leftColumn: [],
    rightColumn: [],
    loading: !1,
    pageIndex: 1,
    extInfo: "",
    needMore: !0,
    allData: [],
    totalDataCount: 0
  },
  lifetimes: {
    attached: function() {
      this.loadBaseData()
    }
  },
  detached: function() {
    this._hideTimer && (clearTimeout(this._hideTimer), this._hideTimer = null)
  },
  methods: {
    loadBaseData: function() {
      var r = this;
      return t(e().mark((function t() {
        var n, i, o, s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!(n = r.properties.wxrefid)) {
                e.next = 23;
                break
              }
              return r.setData({
                loading: !0
              }), e.prev = 3, e.next = 6, a.default.getBaseData({
                data: {
                  refid: n
                }
              });
            case 6:
              if (!(i = e.sent) || 0 !== i.code) {
                e.next = 15;
                break
              }
              return o = i.data || {}, s = o.extInfo, r.setData({
                extInfo: s || ""
              }), a.default.traceEv("^瀑布流组件^", "".concat(n), "流量-短剧", "曝光"), e.next = 13, r.loadRecommendList(!0);
            case 13:
              e.next = 16;
              break;
            case 15:
              r.setData({
                loading: !1
              });
            case 16:
              e.next = 21;
              break;
            case 18:
              e.prev = 18, e.t0 = e.catch(3), console.error("waterfall: load base data failed", e.t0), r.setData({
                loading: !1
              });
            case 21:
              e.next = 24;
              break;
            case 23:
              console.warn("waterfall: wxrefid is empty, cannot load data");
            case 24:
            case "end":
              return e.stop()
          }
        }), t, null, [
          [3, 18]
        ])
      })))()
    },
    loadRecommendList: function() {
      var r = arguments,
        n = this;
      return t(e().mark((function t() {
        var i, o, s, d, c, l;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = r.length > 0 && void 0 !== r[0] && r[0], (o = n).properties.pageSize, !i) {
                e.next = 17;
                break
              }
              return o.setData({
                loading: !0
              }), e.prev = 5, e.next = 8, a.default.getRecommendTop({
                data: {
                  pageSize: 40,
                  pageIndex: 1
                }
              });
            case 8:
              (s = e.sent) && 0 === s.code ? (d = s.data.list || [], c = s.data.total || 0, l = d.map((function(e) {
                var t = e.coverUrl || "";
                return {
                  coverUrl: t = t.replace(/`/g, "").trim(),
                  dramaId: e.dramaId,
                  dramaName: e.dramaName,
                  desc: e.desc,
                  path: e.path,
                  srcAppId: e.srcAppId,
                  plot: e.plot || "",
                  style: e.style || "",
                  theme: e.theme || ""
                }
              })), o.setData({
                allData: l,
                totalDataCount: c,
                pageIndex: 1
              }), o.showCurrentPage()) : o.setData({
                loading: !1
              }), e.next = 15;
              break;
            case 12:
              e.prev = 12, e.t0 = e.catch(5), console.error("waterfall: load recommend list failed", e.t0), o.setData({
                loading: !1
              });
            case 15:
              e.next = 18;
              break;
            case 17:
              o.showCurrentPage();
            case 18:
            case "end":
              return e.stop()
          }
        }), t, null, [
          [5, 12]
        ])
      })))()
    },
    showCurrentPage: function() {
      var e = this,
        t = e.properties.pageSize,
        r = e.data.pageIndex,
        n = e.data.allData;
      console.log("pageIndex", r, t);
      var i = (r - 1) * t,
        o = i + t,
        s = n.slice(i, o),
        d = e.data.cleanedList.concat(s),
        c = o < n.length,
        l = e.distributeToColumns(d),
        u = l.leftColumn,
        p = l.rightColumn;
      if (e.setData({
          cleanedList: d,
          leftColumn: u,
          rightColumn: p,
          loading: !1,
          needMore: c
        }), s.length > 0) {
        var f = s.map((function(e) {
          return e.dramaName
        })).join(",");
        a.default.traceEv("^瀑布流分页数据^", "".concat(e.properties.wxrefid, "^第").concat(r, "页^").concat(f), "流量-短剧", "曝光")
      }
    },
    distributeToColumns: function(e) {
      var t = [],
        a = [];
      return e.forEach((function(e, r) {
        r % 2 == 0 ? t.push(e) : a.push(e)
      })), {
        leftColumn: t,
        rightColumn: a
      }
    },
    loadNextPage: function() {
      if (this.data.needMore && !this.data.loading) {
        var e = "^".concat(this.properties.wxrefid, "^点击加载更多^");
        a.default.traceEv("^瀑布流组件^", e, "流量-短剧", "点击"), this.setData({
          pageIndex: this.data.pageIndex + 1,
          loading: !0
        }), this.loadRecommendList(!1)
      }
    },
    onMoreDrama: function() {
      var e = this.properties.wxrefid,
        t = "^".concat(e, "^点击更多短剧^");
      a.default.traceEv("^瀑布流组件^", t, "流量-短剧", "点击"), wx.navigateTo({
        url: "/page/activetemplate/realshot/realshot?wxrefid=".concat(e)
      })
    },
    onTapItem: function(e) {
      var t = this,
        r = e.currentTarget.dataset.item,
        n = this.properties.wxrefid,
        i = "^".concat(n, "^点击").concat(r.dramaName, "^");
      if (a.default.traceEv("^瀑布流组件^", i, "流量-短剧", "点击"), r && r.path) {
        var o = r.path;
        if (this.data.extInfo) {
          var s = o.indexOf("?") > -1 ? "&" : "?";
          o = o + s + "_wxExtInfo=" + encodeURIComponent(this.data.extInfo)
        }
        wx.openEmbeddedMiniProgram({
          appId: "wx404dde55fb12df78",
          path: o,
          extraData: {
            refid: n,
            extInfo: this.data.extInfo
          },
          envVersion: "release",
          success: function() {
            t.triggerEvent("tap", {
              item: r
            })
          },
          fail: function(e) {
            console.error("半屏跳转失败", e), wx.navigateToMiniProgram({
              appId: "wx404dde55fb12df78",
              path: o,
              extraData: {
                refid: n,
                extInfo: t.data.extInfo
              },
              envVersion: "release",
              success: function() {
                t.triggerEvent("tap", {
                  item: r
                })
              },
              fail: function(e) {
                console.error("全屏跳转也失败", e)
              }
            })
          }
        })
      }
      this.triggerEvent("tapSkit", {
        item: r
      })
    }
  }
});