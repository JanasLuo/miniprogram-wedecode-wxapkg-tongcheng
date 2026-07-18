require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e, a = Object.assign || function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var r = arguments[a];
      for (var t in r) Object.prototype.hasOwnProperty.call(r, t) && (e[t] = r[t])
    }
    return e
  },
  r = require("../../../../utils/track"),
  t = (e = r) && e.__esModule ? e : {
    default: e
  };
require("../../../../utils/page");
module.exports = {
  priceListExposeTrackObserver: null,
  trackedPriceListKeys: [],
  trackPriceList: function(e) {
    var r = "trackPriceList" === e.type ? e.detail : e,
      i = this.data,
      s = i.sceneryId,
      c = i.sceneryInfo,
      d = void 0 === c ? {} : c,
      n = i.allProductListSideBar,
      o = void 0 === n ? [] : n,
      b = i.superSaveActiveTabIndex,
      u = i.priceList,
      v = r.action,
      p = r.clickArea,
      l = r.product,
      k = void 0 === l ? {} : l,
      h = r.sidebarIndex,
      x = void 0 === h ? -1 : h,
      I = r.sidebarId,
      L = void 0 === I ? "" : I,
      f = r.cardIndex,
      m = void 0 === f ? 0 : f,
      P = r.index,
      y = void 0 === P ? 0 : P,
      g = void 0;
    L && (x = o.findIndex((function(e) {
      return e.navigationBarId === L
    }))), x >= 0 && o.length > x && (g = o[x]), g || (g = {
      name: "",
      navigationBarId: ""
    });
    var E = "";
    v.includes("超级省") && x >= 0 && u[x].productList && u[x].productList.length > b && (E = u[x].productList[b].classTypeName);
    var T = {};
    switch (v) {
      case "超级省曝光":
        T = {
          "tab名称": E,
          "卡片位置": m + 1
        };
        break;
      case "超级省点击":
        T = {
          "tab名称": E,
          "按钮区域": p,
          "卡片位置": m + 1
        };
        break;
      case "超级省更多按钮曝光":
        T = {
          "更多按钮曝光": "",
          "tab位置": y + 1
        };
        break;
      case "超级省更多按钮点击":
        T = {
          "tab名称": E,
          "tab位置": y + 1
        };
        break;
      case "左侧详情货架眼球曝光":
        T = {
          "左侧详情货架眼球曝光": ""
        };
        break;
      case "左侧详情货架点击":
        T = {
          "左侧货架点击": ""
        };
        break;
      case "产品眼球曝光":
        T = {
          "产品曝光": ""
        };
        break;
      case "产品卡片点击":
        T = {
          "产品点击": ""
        };
        break;
      case "特价门票曝光":
        T = {
          "特价门票曝光": ""
        };
        break;
      case "特价门票点击":
        T = {
          "特价门票点击": ""
        }
    }
    var O = {
      "一级分类名称": g.name || "",
      "二级分类名称": "",
      "货架分类名称": g.name || "",
      "货架id": g.navigationBarId || "",
      "货架名称": g.name || "",
      "产品id": k.productId || "",
      "产品名称": k.productName || "",
      "景点id": s,
      "景点名称": d.SceneryName || "",
      "货架位置": x + 1
    };
    t.default.detailEv({
      pagename: this.trackPageName,
      value: a({}, T, O),
      action: v
    })
  },
  observerPriceListExpose: function() {
    var e = this,
      a = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    a && (this.trackedPriceListKeys = []), this.unobserverPriceListExpose(), this.priceListExposeTrackObserver = wx.createIntersectionObserver(this, {
      observeAll: !0,
      thresholds: [.9]
    }), this.priceListExposeTrackObserver.relativeToViewport().observe(".priceListExposeTrack", (function(a) {
      e.observerPriceListExposeCallback(a)
    }))
  },
  unobserverPriceListExpose: function() {
    this.priceListExposeTrackObserver && this.priceListExposeTrackObserver.disconnect()
  },
  observerPriceListExposeCallback: function(e) {
    if (!(e.intersectionRatio < .9)) {
      var a = "",
        r = {};
      if (e.dataset && e.dataset.trackAction) {
        if (r.action = e.dataset.trackAction, r.sidebarIndex = e.dataset.trackSidebarIndex, r.sidebarId = e.dataset.trackSidebarId, r.index = e.dataset.index || 0, a = r.action + "_" + r.sidebarIndex + "_" + r.sidebarId + "_" + r.index, this.trackedPriceListKeys.includes(a)) return
      } else if (e.id) {
        if (a = "priceItem_" + e.id, this.trackedPriceListKeys.includes(a)) return;
        r = this.getPriceItemTrackData(e.id)
      }
      r.action && (this.trackedPriceListKeys.push(a), this.trackPriceList(r))
    }
  },
  getPriceItemTrackData: function(e) {
    var a = this.selectComponent("#" + e);
    if (a && a.data) {
      var r = "产品眼球曝光";
      return "特价门票" === a.data.classTypeName ? r = "特价门票曝光" : "超级省" === a.data.goodName && (r = "超级省曝光"), {
        action: r,
        product: a.data.policyitem,
        sidebarId: a.data.navigationBarId,
        cardIndex: a.data.policyindex
      }
    }
    return {}
  }
};