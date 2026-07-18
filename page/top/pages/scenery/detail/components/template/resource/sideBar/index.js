Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, t = require("../../../../../../../utils/api"),
  r = (e = t) && e.__esModule ? e : {
    default: e
  },
  a = require("../../../../../../../../../util/config"),
  i = getApp();
exports.default = {
  setSelectedNavId: function(e) {
    var t = this,
      r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
      a = e.currentTarget.dataset,
      i = a.item,
      o = a.index,
      s = a.selectedId,
      l = this.data,
      c = l.selectedSideBarIndex,
      n = l.statusBarHeight,
      d = l.titleBarHeight,
      u = l.rpx2px,
      p = l.hasTopBar,
      f = l.hotelCrossAbResult,
      h = this.data.filterHeight;
    (r || c !== o) && (this.sideBarClickScroll = !0, this.setData({
      selectedSideBarIndex: o
    }), wx.createSelectorQuery().select(s || "#sideBar_" + i.anchorPointId).boundingClientRect((function(e) {
      e && e.top ? wx.createSelectorQuery().select("#detail_scroll").scrollOffset().exec((function(r) {
        if (r && r.length > 0) {
          var a = r[0] && r[0].scrollTop || 0,
            i = 0 === o ? 19 * u : 52 * u;
          p && (i = 0, h = 75 * u);
          var s = n + d + ("B" === f || "C" === f ? 76 * u : 34) + h;
          t.setData({
            scrollTop: a + e.top - s + 0 - i,
            tabIndex: 0
          }, (function() {
            wx.nextTick((function() {
              t.sideBarClickScroll = !1
            }))
          }))
        } else t.sideBarClickScroll = !1
      })) : t.sideBarClickScroll = !1
    })).exec())
  },
  scrollPriceListToTop: function() {
    var e = this,
      t = this.data,
      r = t.filterHeight,
      a = t.statusBarHeight,
      i = t.titleBarHeight,
      o = t.rpx2px,
      s = t.hasTopBar,
      l = t.hotelCrossAbResult;
    wx.createSelectorQuery().select("#resource-priceList-top-baseline").boundingClientRect((function(t) {
      t && t.top && wx.createSelectorQuery().select("#detail_scroll").scrollOffset().exec((function(c) {
        if (c && c.length > 0) {
          var n = c[0] && c[0].scrollTop || 0,
            d = s ? 0 : 52 * o,
            u = a + i + ("B" === l || "C" === l ? 76 * o : 34) + r;
          e.stickyTabHeight = n + t.top - u + 2 - d, e.setData({
            scrollTop: n + t.top - u + 2 - d
          })
        }
      }))
    })).exec()
  },
  sideBarSubPop: function(e) {
    var t = this,
      o = this.data,
      s = o.sceneryId,
      l = o.unionId,
      c = o.openId,
      n = o.newSceneryInfo,
      d = o.localCityId,
      u = o.refid,
      p = "29909",
      f = {
        unionId: l,
        openId: c,
        resourceId: s,
        wxVersion: a.appVersion,
        barIds: [p],
        userLocationCityId: d,
        userSelectCityId: n && n.cityId,
        refId: u,
        abTestVersionList: [{
          expNo: "20260413_bk3wxHotelCross",
          version: e
        }]
      };
    r.default.navBarSubPop({
      params: f
    }).then((function(e) {
      if (e && 200 === e.StateCode && e.Body) {
        var r = e.Body.abTestRes || "";
        i.wlGlobalData ? i.wlGlobalData.abTest_navBarSubPop = r : i.wlGlobalData = {
          abTest_navBarSubPop: r
        }, e.Body.list && e.Body.list.forEach((function(e) {
          e.navBarId === p && e.subScriptStyle && e.subScriptStyle.name && t.setData({
            sideBarHotelSubPop: e.subScriptStyle
          })
        }))
      }
    }))
  }
};