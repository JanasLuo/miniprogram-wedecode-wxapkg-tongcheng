function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function e(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}
require("../../../../../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var a = t(require("../../../../../../../utils/navigation")),
  i = t(require("../../../../../../../utils/api")),
  o = require("../../../../../../../track/eventTrack");
exports.default = {
  toggleMore: function(t) {
    var a, i = this,
      o = t.currentTarget.dataset,
      n = o.productIndex,
      s = o.resourceIndex,
      r = JSON.parse(JSON.stringify(this.data.collapseBtnList)),
      c = r[s][n].collapsed;
    r[s][n].collapsed = !c;
    var d = this.renderShowPriceList(this.cacheRenderPriceList, r),
      l = "mpInfoList";
    "29904" === d[s].navigationBarId && (l = "resourceHotelPolicyVoList"), d[s].outNavigationBar && !["29904", "29909"].includes(d[s].navigationBarId) && (l = "crossOutResourceData.dataList"), this.setData((e(a = {}, "collapseBtnList[" + s + "][" + n + "].collapsed", r[s][n].collapsed), e(a, "renderPriceList[" + s + "].shelfProductList[" + n + "].product." + l, "crossOutResourceData.dataList" === l ? d[s].shelfProductList[n].product.crossOutResourceData.dataList : d[s].shelfProductList[n].product[l]), a), (function() {
      c || i.scrollToPriceCard(s, n)
    }))
  },
  toggleCollapse: function(t) {
    var a = t.currentTarget.dataset.resourceItem,
      i = this.data.renderPriceList.findIndex((function(t) {
        return t.anchorPointId === a.anchorPointId
      }));
    this.setData(e({}, "renderPriceList[" + i + "].isCollapse", !a.isCollapse))
  },
  scrollToPriceCard: function(t, e) {
    var a = this.data.renderPriceList[t];
    this.setSelectedNavId({
      currentTarget: {
        dataset: {
          index: t,
          item: a,
          selectedId: "#sideBar_" + a.anchorPointId + " #priceCard_" + e
        }
      }
    }, !0)
  },
  goHotelPage: function(t) {
    var e = t.currentTarget.dataset.url;
    a.default.go({
      url: e
    })
  },
  showBenefits: function(t) {
    var e = t.detail.policyId || "",
      a = t.detail.productId || "",
      i = (t.detail.showLabelForList || []).find((function(t) {
        return 1 == t.labelType
      })) || "",
      n = this.data,
      s = n.previousPolicyId,
      r = void 0 === s ? "" : s,
      c = n.previousProductId;
    e === r && a === (void 0 === c ? "" : c) ? this.setData({
      discountInfoVisible: !0,
      benefitsPolicyitem: t.detail,
      showPriceLabel: i.shortName || ""
    }) : (this.setData({
      activityInfo: null,
      discountInfoVisible: !0,
      benefitsPolicyitem: t.detail,
      previousPolicyId: e,
      previousProductId: a,
      showPriceLabel: i.shortName || ""
    }), this.fetchActivityInfoResult(e, a)), o.EventTrack.track(100318, {
      marketTypeDesc: t.detail && t.detail.promotionDescExtendVo && t.detail.promotionDescExtendVo.marketTypeDesc || ""
    })
  },
  showPeopleIntroPop: function(t) {
    var e = t.detail,
      a = e.data,
      i = e.title,
      o = e.trackConsumers;
    this.setData({
      peopleIntroVisible: !0,
      peopleIntroData: a,
      peopleIntroTitle: i,
      peopleIntroTrackConsumers: o
    })
  },
  showFreeTicketIntroPop: function(t) {
    var e = t.currentTarget.dataset.list;
    this.setData({
      freeTicketVisible: !0,
      freeTicketData: e
    })
  },
  showCouponandTips: function(t) {
    var e = t.currentTarget.dataset.classtips;
    if (e.typeContent || e.urlLst && e.urlLst.length) {
      var a = [];
      e.typeContent && a.push({
        type: "text",
        content: e.typeContent
      });
      var i = e.urlLst.filter((function(t) {
        return "" != t.url
      })).map((function(t) {
        return {
          type: "image",
          content: t.url.replace(/^http:/, "https:")
        }
      }));
      this.setData({
        couponandtipsVisible: !0,
        couponandtipsData: a.concat(i)
      })
    }
  },
  openBookinfo: function(t) {
    t && t.detail && (!this.data.showBookingNotes || t.detail.fromRedsInfo) && (t.detail.islp ? this.setData({
      bookingNotesLp: t.detail,
      showBookingNotesLp: !0,
      hideBookingNotesLp: !1
    }) : this.setData({
      bookingNotes: t.detail,
      showBookingNotes: !0,
      hideBookingNotes: !1,
      bookInfoDelay: !0
    }))
  },
  openSceneInfoPop: function(t) {
    t && t.detail && (t.detail.isMountList = this.data.isMountList, this.setData({
      sceneTicketsData: t.detail,
      sceneInfoPopVisible: !0,
      delay: !0
    }))
  },
  openUnionScenePop: function(t) {
    t && this.setData({
      unionTicketData: t.detail,
      unionTicketPopVisible: !0,
      unionDelay: !0
    })
  },
  openCitypassPop: function(t) {
    t && this.setData({
      unionSceneTicketsData: t.detail,
      unionScenePopVisible: !0,
      unionSceneDelay: !0
    })
  },
  setShowBackCardLabel: function(t) {
    this.setData({
      showBackCardLabel: t.detail.showBackCardLabel
    })
  },
  setActiveTabIndex: function(t) {
    var e = t.currentTarget.dataset.tabIndex;
    this.setData({
      activeTabIndex: e
    })
  },
  goDayTrip: function(t) {
    var e = t.currentTarget.dataset.url;
    if (e) {
      var i = this.data,
        o = i.beginDay,
        n = o === i.endDay ? o : "";
      0 == (e = e.replace(/selectDate=/g, "selectDate=" + n)).indexOf("http") && (e = "/page/home/webview/webview?isRdUserId=1&src=" + encodeURIComponent(e));
      var s = a.default.getNewCh(60);
      s = a.default.getNewCh(2029), a.default.go({
        url: e,
        params: {
          ch: s
        }
      })
    }
  },
  fetchActivityInfoResult: function(t, e) {
    var a = this,
      o = this.data.benefitsAbRes;
    if (void 0 !== o && o) {
      var n = {
        ticketId: t,
        productId: e,
        saleChannel: 220303,
        userKey: this.data.unionId,
        deviceId: this.data.unionId,
        resourceId: this.data.sceneryId
      };
      i.default.fetchActivityInfoResult({
        params: n
      }).then((function(t) {
        t && 200 == t.StateCode && t.Body && a.setData({
          activityInfo: t.Body
        })
      }))
    }
  },
  subscribeUnpricedPolicyInfo: function(t) {
    var e = t.detail,
      a = this.data.unpricedSubscribeList;
    a.push(e), this.setData({
      unpricedSubscribeList: a
    })
  },
  openHotelMap: function(t) {
    var e = t.currentTarget.dataset.mapurl;
    e && a.default.go({
      url: e
    })
  },
  handleCouponClick: function(t) {
    var e = t.currentTarget.dataset,
      i = e.url,
      o = e.info,
      n = i;
    if (o) {
      var s = o.rights,
        r = o.couponList;
      s && s.length && (n = s[0].popularHotelUrl), r && r.length && (n = r[0].popularHotelUrl)
    }
    n && a.default.go({
      url: n
    })
  }
};