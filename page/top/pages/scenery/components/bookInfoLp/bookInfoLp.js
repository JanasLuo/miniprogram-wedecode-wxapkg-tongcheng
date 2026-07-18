function e(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
var t, o = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var n in o) Object.prototype.hasOwnProperty.call(o, n) && (e[n] = o[n])
    }
    return e
  },
  n = require("../../../../utils/navigation"),
  i = (t = n) && t.__esModule ? t : {
    default: t
  },
  a = require("../../../../utils/proxy"),
  r = require("../../../../track/eventTrack"),
  s = require("../../../../utils/config"),
  c = s.clientType,
  d = s.pcHost;
(0, a.$Component)({
  properties: {
    showBookingNotesLp: {
      type: Boolean,
      value: !1
    },
    bookingNotesLp: {
      type: Object,
      value: null
    },
    isMountList: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    showSupplierTelphone: !1,
    newTabCode: "",
    crowdTabValue: 0,
    includeDescIndex: -1,
    includeDescIndexCopy: -1,
    showOtherDescIndex: -1,
    showOtherDescIndexCopy: -1,
    excludeListIndex: -1,
    excludeListIndexCopy: -1,
    bookLimitIndex: -1,
    bookLimitIndexCopy: -1,
    isHideresourceId: !1,
    commonTrackData: []
  },
  lifetimes: {
    attached: function() {
      var e = this,
        t = this.data.bookingNotesLp;
      if (t) {
        var o = t.sceneryList,
          n = t.isCityPass,
          i = null,
          a = "";
        if (o && o.length) {
          a = o[0].resourceId;
          var r = o[0].crowdList;
          r && r.length && r[0].bookingNote && (i = r[0].bookingNote)
        }
        var s = {
          type: n ? "citypass" : "联票"
        };
        this.setData({
          bookingNotesLp: t,
          selectedBookItem: i,
          newTabCode: a,
          commonTrackData: s
        }, (function() {
          e.handleMoreBtnFn(i), e.setIsHideresourceId(), e.updateReat(), e.trackDataTab()
        }))
      }
    }
  },
  methods: {
    goSafetyTipsPage: function() {
      var e = d + "scenery/zhuanti/safetyTips";
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(e)
      })
    },
    goSupplierInfoPage: function() {
      var e = this.data.selectedBookItem,
        t = d + "scenery/zhuanti/supplierInfo?ResourceId=" + e.resourceId + "&PolicyId=" + e.policyId + "&clientType=" + c;
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(t)
      })
    },
    goOrderServicePage: function() {
      var e = this.data.selectedBookItem,
        t = d + "scenery/zhuanti/orderService?ResourceId=" + e.resourceId + "&PolicyId=" + e.policyId + "&clientType=" + c + "&pageType=lp";
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(t)
      })
    },
    closeBookinfo: function(e) {
      this.triggerEvent("closeBookinfo", {
        islp: !0,
        noEmpty: e
      })
    },
    makecall: function(e) {
      var t = e.currentTarget.dataset.num;
      wx.makePhoneCall({
        phoneNumber: t
      })
    },
    showSupplierTelphoneFn: function() {
      var e = this.data.showSupplierTelphone;
      this.setData({
        showSupplierTelphone: !e
      })
    },
    trackDataTab: function(e) {
      var t = this.data,
        n = t.bookingNotesLp,
        i = t.commonTrackData,
        a = n.sceneryList,
        s = "",
        c = "";
      if (a && a.length) {
        s = a.map((function(e) {
          return e.resourceName
        })).join("/");
        var d = a.find((function(t) {
          return t.resourceId === e || !e && a[0] === t
        }));
        d && d.crowdList && (c = d.crowdList.map((function(e) {
          return e.crowdName
        })).join("/"))
      }
      r.EventTrack.track(101e3, o({}, i, {
        levelOneName: s,
        levelTwoName: c
      })), e && r.EventTrack.track(101001, o({}, i, {
        levelOneName: s,
        levelTwoName: c
      }))
    },
    changeNewTab: function(e) {
      var t = this,
        o = e.currentTarget.dataset,
        n = o.code,
        i = o.item,
        a = null;
      i.crowdList && i.crowdList.length && i.crowdList[0].bookingNote && (a = i.crowdList[0].bookingNote), this.trackDataTab(n), this.setData({
        newTabCode: n,
        selectedBookItem: a,
        crowdTabValue: 0
      }, (function() {
        t.updateReat(), t.setIsHideresourceId(), t.handleMoreBtnFn(a)
      }))
    },
    updateReat: function() {
      var e = this;
      wx.nextTick((function() {
        wx.createSelectorQuery().in(e).selectAll("#tabItem").boundingClientRect((function(t) {
          var o = e.data.bookingNotesLp.sceneryList;
          if (t && t.length > 0) {
            var n = o.findIndex((function(t) {
                return t.resourceId === e.data.newTabCode
              })),
              i = t[n];
            if (i) {
              var a = t[0],
                r = 0 === n ? 8 : n === o.length - 1 ? -8 : 0,
                s = {
                  left: 0,
                  width: 0
                };
              s.left = i.left - a.left - r, s.width = i.width, e.setData({
                rect: s
              })
            }
          }
        })).exec()
      }))
    },
    handleCrowdTabClick: function(e) {
      var t = this,
        o = e.currentTarget.dataset,
        n = o.item,
        i = o.index;
      this.setData({
        selectedBookItem: n && n.bookingNote,
        crowdTabValue: i
      }, (function() {
        t.handleMoreBtnFn(n && n.bookingNote), t.setIsHideresourceId()
      }))
    },
    setModuleMoreBtnFn: function(t, o, n) {
      var i, a = this;
      this.setData((e(i = {}, n, -1), e(i, n + "Copy", -1), i), (function() {
        wx.createSelectorQuery().in(a).selectAll(t).fields({
          size: !0
        }).exec((function(t) {
          if (t && t[0] && t[0].length) {
            for (var i, r = t[0], s = 0, c = -1, d = 0; d < r.length; d++) {
              if ((s += r[d].height) > o) {
                c = d;
                break
              }
            }
            a.setData((e(i = {}, n, c), e(i, n + "Copy", c), i))
          }
        }))
      }))
    },
    handleMoreBtnFn: function(e) {
      var t = e.otherDescList && e.otherDescList.length,
        o = e.orderLimitVo && e.orderLimitVo.tagDesc;
      t && this.setModuleMoreBtnFn("#otherProjectDesc .bm-text", 90, "showOtherDescIndex"), o && this.setModuleMoreBtnFn("#bookLimitCont .bm-text", 70, "bookLimitIndex"), this.setModuleMoreBtnFn(".includeDesc .bm-text", 90, "includeDescIndex"), this.setModuleMoreBtnFn(".excludeList .bm-text", 90, "excludeListIndex")
    },
    showOtherDescMoreBoxFn: function() {
      var e = this.data,
        t = e.showOtherDescIndex,
        o = e.showOtherDescIndexCopy,
        n = t == o ? 100 : o;
      this.setData({
        showOtherDescIndex: n
      })
    },
    includeDescIndexMoreBoxFn: function() {
      var e = this.data,
        t = e.includeDescIndex,
        o = e.includeDescIndexCopy,
        n = (e.bookingNotes, t == o ? 100 : o);
      this.setData({
        includeDescIndex: n
      })
    },
    excludeListIndexMoreBoxFn: function() {
      var e = this.data,
        t = e.excludeListIndex,
        o = e.excludeListIndexCopy,
        n = (e.bookingNotes, t == o ? 100 : o);
      this.setData({
        excludeListIndex: n
      })
    },
    showBookLimitMoreBoxFn: function() {
      var e = this.data,
        t = e.bookLimitIndex,
        o = e.bookLimitIndexCopy,
        n = t == o ? 100 : o;
      this.setData({
        bookLimitIndex: n
      })
    },
    setIsHideresourceId: function() {
      var e = this.data.selectedBookItem,
        t = ["228379", "229876", "401082", "231404"].indexOf(e.resourceId) > -1;
      this.setData({
        isHideresourceId: t
      })
    }
  }
});