var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(a, i) {
        try {
          var o = t[a](i),
            s = o.value
        } catch (e) {
          return void n(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var n, r = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var n = [],
        r = !0,
        a = !1,
        i = void 0;
      try {
        for (var o, s = e[Symbol.iterator](); !(r = (o = s.next()).done) && (n.push(o.value), !t || n.length !== t); r = !0);
      } catch (e) {
        a = !0, i = e
      } finally {
        try {
          !r && s.return && s.return()
        } finally {
          if (a) throw i
        }
      }
      return n
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  a = require("../../../../utils/navigation"),
  i = (n = a) && n.__esModule ? n : {
    default: n
  },
  o = require("../../../../utils/tools"),
  s = require("../../../../utils/config"),
  c = require("../../../../track/eventTrack"),
  u = require("../../../../utils/enum"),
  l = require("../../../../utils/storage"),
  f = require("../../../../utils/detailPageCache");
require("../../../../utils/util"), wx.tn.regeneratorRuntime, getApp();
module.exports = {
  refreshDataFn: function(e) {
    e && this.data.newSceneryInfo && this.data.newSceneryInfo.__cacheTime && this.setData({
      newSceneryInfo: e
    })
  },
  fetchBaseInfo: function() {
    var n = this,
      r = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
      a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return t(e().mark((function t() {
      var i, o, s, l, d;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return i = n.data, o = i.sceneryId, s = i.apiVersion, e.prev = 1, e.next = 4, (0, f.getDetailSceneryInfo)(o, s, r, (function(e) {
              return n.refreshDataFn(e)
            }));
          case 4:
            (l = e.sent) ? (d = !(l.revolutionResource || l.commentScore && l.commentCount || l.rankInfoShow && l.rankInfoShow.cityName && l.rankInfoShow.desc), l.themeInfoList && l.themeInfoList.length && l.themeInfoList[0] && l.themeInfoList[0].themeName && l.summary, n.isShowMapTheme = !!l.hotelShowMap, n.setData({
              newSceneryInfo: l,
              ifNoThemeSummary: d,
              sceneryInfoLoading: !1
            }, (function(e) {
              (l.noticeShowGZH || a && "1" == a.needPopNotice) && n.handleNewSceneryCommonPop({
                currentTarget: {
                  dataset: {
                    flag: !0,
                    type: "1"
                  }
                }
              })
            })), n.startTimer(), c.EventTrack.setCityId(l.cityId), r && c.EventTrack.track(100296)) : n.setData({
              requestStatus: u.ApiRequestStatus.FAIL
            }), e.next = 11;
            break;
          case 8:
            e.prev = 8, e.t0 = e.catch(1), console.error("Error fetching scenery base info:", e.t0);
          case 11:
          case "end":
            return e.stop()
        }
      }), t, n, [
        [1, 8]
      ])
    })))()
  },
  handleNewSceneryCommonPop: function(e) {
    var t = e.currentTarget.dataset,
      n = t.flag,
      r = t.type,
      a = t.index,
      i = void 0 === a ? 0 : a,
      o = this.data.newSceneryInfo;
    if (1 == r) this.setData({
      showCommonNoticePop: n,
      showCommonNoticePopIndex: i
    });
    else {
      var s = {
        2: function(e) {
          var t = e.businessTimeObj,
            n = e.isHasResourceIntro;
          return t && t.businessTime && !n && {
            title: "营业时间",
            content: t.businessTime
          }
        }
      };
      if (n && s[r]) {
        var c = s[r](o);
        c && this.setData({
          newSceneryPopContentObj: c,
          showNewSceneryCommonPop: !0,
          noticeBottomBtnVisible: "1" === r
        })
      } else this.setData({
        showNewSceneryCommonPop: !1,
        noticeBottomBtnVisible: !1
      })
    }
  },
  closeCommonNoticePop: function() {
    this.handleNewSceneryCommonPop({
      currentTarget: {
        dataset: {
          flag: !1,
          type: 1
        }
      }
    })
  },
  handleToComment: function() {
    var e = this.data,
      t = e.sceneryId,
      n = e.spm,
      r = e.refid,
      a = e.from,
      o = e.newSceneryInfo;
    if (0 !== o.totalNum) {
      var c = s.mobile + "ticketfun/comments/list?sceneryId=" + t + "&sceneryName=" + o.sceneryName + "&spm=" + n + "&refid=" + r + "&from=" + a;
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(c),
        params: {
          ch: 30
        }
      })
    }
  },
  handleToRank: function() {
    var e = this.data,
      t = e.newSceneryInfo;
    if (e.unionId, t.rankInfoShow.url) {
      var n = t.rankInfoShow.url;
      i.default.go({
        url: n
      })
    }
  },
  handleToFacilityDetail: function() {
    var e = this.data.sceneryId,
      t = s.mobile + "ticketfun/detail/intro?sid=" + e + "&ch=6,49&if=22222222&of=10000000";
    i.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(t)
    })
  },
  handleToLabel: function(e) {
    var t = e.currentTarget.dataset.item,
      n = this.data.sceneryId,
      r = {
        2: 4,
        3: 8,
        4: 6,
        6: 13
      };
    if (r[t.type]) {
      var a = s.mobile + "ticketfun/detail/intro?sid=" + n + "&tabId=" + r[t.type] + "&ch=6,49&if=22222222&of=10000000&labelCode=" + t.labelCode;
      i.default.go({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(a)
      }), 6 == t.type && c.EventTrack.track(100936, {
        item: t
      })
    }
  },
  copyAddressNew: function(e) {
    (0, o.setClipboardData)({
      data: e.currentTarget.dataset.address,
      success: function() {
        wx.showToast({
          title: "已复制到剪切板",
          icon: "none",
          duration: 1e3
        })
      },
      fail: function() {
        wx.showToast({
          title: "复制失败",
          icon: "none",
          duration: 1e3
        })
      }
    })
  },
  handleToMap: function() {
    var e = this.data.sceneryId,
      t = getApp().globalData.locationInfo || {},
      n = t.latitude,
      r = t.longitude,
      a = s.mobile + "ticketfun/map?sid=" + e + "&latitude=" + (n || "") + "&longitude=" + (r || "") + "&hideShare=1&ch=6,49&if=22222222&of=10000000";
    i.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(a)
    })
  },
  handleToNearbyHotel: function() {
    var e = this.data.btmBarController;
    if (e && e.toplinks) {
      var t = e.toplinks + "&ch=jingjiu_43";
      i.default.go({
        url: t
      });
      var n = wx.getStorageSync(l.SCENERY_HOT_HOTEL_STATES) || {};
      n[this.data.sceneryId] = this.format(new Date, "yyyy-MM-dd"), wx.setStorageSync(l.SCENERY_HOT_HOTEL_STATES, n)
    }
  },
  handleToCar: function() {
    var e = this.data.newSceneryInfo,
      t = (void 0 === e ? {} : e).iconUrl || "";
    t && i.default.go({
      url: t
    })
  },
  getChinaTimezone: function() {
    var e = new Date;
    return -480 === e.getTimezoneOffset() ? e.getHours().toString().padStart(2, "0") + ":" + e.getMinutes().toString().padStart(2, "0") : ""
  },
  isTimePassed: function(e) {
    var t = new Date,
      n = e.split(":"),
      a = r(n, 2),
      i = a[0],
      o = a[1];
    return t > (new Date).setHours(i, o, 0, 0)
  },
  shouldStartObserver: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e5,
      n = e.split(":"),
      a = r(n, 2),
      i = a[0],
      o = a[1],
      s = (new Date).setHours(i, o, 0, 0),
      c = new Date;
    return s - c > 0 && t >= s - c
  },
  startTimer: function() {
    var n = this,
      r = this.data.newSceneryInfo.businessTimeObj,
      a = this.getChinaTimezone();
    if (r && r.beginTimeStr && r.endTimeStr && a) {
      var i = r.beginTimeStr,
        o = r.endTimeStr,
        s = this.shouldStartObserver(i),
        c = this.shouldStartObserver(o);
      (s || c) && (this.timer = setInterval(t(e().mark((function t() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!s || !n.isTimePassed(i)) {
                e.next = 6;
                break
              }
              if (!n.data.sceneryId) {
                e.next = 6;
                break
              }
              return e.next = 4, n.fetchBaseInfo();
            case 4:
              n.initDetailPriceList(), n.clearTimer();
            case 6:
              if (!c || !n.isTimePassed(o)) {
                e.next = 12;
                break
              }
              if (!n.data.sceneryId) {
                e.next = 12;
                break
              }
              return e.next = 10, n.fetchBaseInfo();
            case 10:
              n.initDetailPriceList(), n.clearTimer();
            case 12:
            case "end":
              return e.stop()
          }
        }), t, n)
      }))), 1e4))
    }
  },
  clearTimer: function() {
    this.timer && (clearInterval(this.timer), this.timer = null)
  }
};