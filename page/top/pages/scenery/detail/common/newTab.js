require("../../../../../../util/common");
var t = require("../../../../utils/page"),
  e = require("../../../../utils/index"),
  a = e.isString,
  i = e.isArray;
module.exports = {
  setTabChangeLoading: function() {
    var t = this;
    this.tabChangeLoading = !0, this.tabChangeLoadingTimeout && clearTimeout(this.tabChangeLoadingTimeout), this.tabChangeLoadingTimeout = setTimeout((function() {
      t.tabChangeLoading = !1
    }), 700)
  },
  clickTabFn: function(t) {
    if (!this.topNavClickScroll) {
      var e = t && t.currentTarget.dataset,
        a = e.index,
        i = e.id;
      this.setTabChangeLoading(), this.topNavClickScroll = !0, this.setData({
        tabIndex: a,
        selectedSideBarIndex: 0 === a ? 0 : this.data.selectedSideBarIndex,
        sideBarScrollHeight: 0 === a ? 0 : this.data.sideBarScrollHeight
      }), this.scrollTotab(i)
    }
  },
  scrollTotab: function(e) {
    var a = this,
      i = "";
    switch (e) {
      case "PriceList":
        i = "#PriceList", this.trackData(t.getCurrentPageUrlWithArgs(), 2003, "新tab分类点击", "^门票预订^景区id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页");
        break;
      case "PlayGuide":
        i = "#PlayGuide", this.trackData(t.getCurrentPageUrlWithArgs(), 2003, "新tab分类点击", "^景点介绍^景区id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页");
        break;
      case "Comment":
        i = "#Comment", this.trackData(t.getCurrentPageUrlWithArgs(), 2003, "新tab分类点击", "^点评问答^景区id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页");
        break;
      case "Recommend":
        i = "#Recommend", this.trackData(t.getCurrentPageUrlWithArgs(), 2003, "新tab分类点击", "^景点附近^景区id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
    }
    "" != i && this.selectDom(i, (function(t) {
      t && t[0] && void 0 !== t[0].top ? wx.createSelectorQuery().select("#detail_scroll").scrollOffset().exec((function(e) {
        if (e && e.length > 0) {
          var i = a.data,
            r = i.statusBarHeight,
            n = i.titleBarHeight,
            c = i.hotelCrossAbResult,
            s = i.rpx2px,
            o = e[0] && e[0].scrollTop || 0,
            l = t[0].top || 0,
            d = r + n + ("B" === c || "C" === c ? 76 * s : 34);
          a.setData({
            scrollTop: o + l - d + 2
          }, (function() {
            wx.nextTick((function() {
              a.topNavClickScroll = !1
            }))
          }))
        } else a.topNavClickScroll = !1
      })) : a.topNavClickScroll = !1
    }))
  },
  selectDom: function(t, e) {
    var r = wx.createSelectorQuery();
    a(t) && (t = [t]), r && i(t) && t.length && (t.forEach((function(t) {
      r.select(t).boundingClientRect()
    })), r.exec((function(t) {
      e && e(t)
    })))
  },
  selectNodesRefDom: function(t, e) {
    var r = wx.createSelectorQuery();
    a(t) && (t = [t]), r && i(t) && t.length && t.forEach((function(t) {
      r.selectAll(t).boundingClientRect((function(t) {
        t.id, t.dataset, t.left, t.right, t.top, t.bottom, t.width, t.height
      })).exec((function(t) {
        if (t && t[0] && t[0].length) {
          var a = t[0].find((function(t) {
            return t.dataset && t.dataset.title && "景+酒套餐" == t.dataset.title
          }));
          e && e(a)
        }
      }))
    }))
  }
};