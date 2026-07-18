var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e
}

function a(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function a(i, o) {
        try {
          var r = t[i](o),
            s = r.value
        } catch (e) {
          return void n(e)
        }
        return r.done ? void e(s) : Promise.resolve(s).then((function(e) {
          a("next", e)
        }), (function(e) {
          a("throw", e)
        }))
      }("next")
    }))
  }
}
var i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a])
    }
    return e
  },
  o = t(require("../../../../utils/api")),
  r = t(require("../../../../utils/navigation")),
  s = require("../../../../track/eventTrack"),
  c = require("../../../../utils/index").setImageSize,
  d = require("../../../../utils/config").mobile;
wx.tn.regeneratorRuntime;
module.exports = {
  loadTopImg: function() {
    var e = this,
      t = [],
      n = [],
      a = this.data.newSceneryInfo,
      o = a.videoInfo,
      r = a.highLights,
      s = a.imageInfo,
      d = a.resourcePlayAll,
      u = a.isMore,
      h = a.gzhHideDP,
      l = this.data.fromAgent;
    h || this.initTopComment();
    var g = !!(o && o.status && o.videoUrl),
      f = !!(r && r.status && r.imageUrlList && r.imageUrlList.length),
      m = s && s.status && s.imageList && s.imageList.length;
    g && this.addImageToList(t, o.videoImagePath, 1, o.videoUrl), m && s.imageList.forEach((function(n) {
      var a = n.imageUrl;
      return e.addImageToList(t, a || "", 1)
    })), (m || g) && this.addTabToList(n, "封面", 1);
    var p = this.mpGet(this.data, "newSceneryInfo.rankContentResourceInfo"),
      T = !!(p && 1 == p.status && p.itemList && p.itemList.length > 0);
    if (!l && T ? (this.addImageToList(t, p.backgroundImageUrl, 20), this.addTabToList(n, "热点", 20)) : !l && f && (r.imageUrlList.forEach((function(n) {
        return e.addImageToList(t, n || "", 2)
      })), this.addTabToList(n, "亮点", 2)), this.addCommonImgInfo(t, n, d, 4, "游玩线路"), h || this.addTabToList(n, "点评", 5), this.addImageToList(t, "https://file.40017.cn/img140017cnproduct/mpwl/detail/head_dp_bg@1x.png", 5), u && this.addTabToList(n, "相册", 6), t && t.length) {
      t = t.map((function(e) {
        return i({}, e, {
          imageUrl: 5 === e.code ? e.imageUrl : c(e.imageUrl || "", "_750x" + (4 === e.code ? "680" : "430") + "_00", "-1")
        })
      })), n.forEach((function(e, n) {
        t.forEach((function(t) {
          t.code === e.code && (t.tabIndex = n)
        }))
      }));
      var I = t.reduce((function(e, t, n) {
          return 3 === t.code ? n : e
        }), -1),
        v = wx.getSystemInfoSync().windowWidth,
        b = n && n.length && n[0].code;
      this.setData({
        topImgList: t,
        topImgTabList: n,
        currentTab: 5 === b ? -1 : b,
        imgLastIndex: I,
        screenWidth: v,
        topImgHeight: 4 === n[0].code ? 680 : 430
      }, (function() {
        2 == e.mpGet(e, "options.hot") && e.switchToHotTab()
      }))
    }
  },
  initTopComment: function() {
    var t = this;
    return a(e().mark((function n() {
      var a, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a = t.data.topImgList, e.next = 3, o.default.getHeadCommentInfo({
              params: {
                resourceId: t.data.sceneryId
              }
            });
          case 3:
            (i = e.sent) && 200 === i.StateCode && i.Body && i.Body.status && (a && 1 === a.length && 5 === a[0].code ? t.getTabTranslateX(0, (function(e) {
              t.setData({
                currentTab: 5,
                currentIndex: 0,
                tabTranslateX: e,
                isUserClick: !0,
                topImgHeight: 680,
                hasComment: !0,
                hasRendered: !0,
                headCommentInfo: i.Body
              })
            })) : t.setData({
              hasComment: !0,
              hasRendered: !0,
              headCommentInfo: i.Body
            }));
          case 5:
          case "end":
            return e.stop()
        }
      }), n, t)
    })))()
  },
  addCommonImgInfo: function(e, t, n, a, i) {
    var o = this;
    n && n.status && n.imageList && n.imageList.length && (n.imageList.forEach((function(t) {
      var n = t.imageUrl;
      return o.addImageToList(e, n || "", a)
    })), this.addTabToList(t, i, a))
  },
  addImageToList: function(e, t, n, a) {
    e.push({
      imageUrl: t,
      code: n,
      videoUrl: a
    })
  },
  addTabToList: function(e, t, n) {
    e.some((function(e) {
      return e.code === n
    })) || e.push({
      name: t,
      code: n
    })
  },
  sortByCode: function(e) {
    e && e.length > 1 && e.sort((function(e, t) {
      return e.code - t.code
    }))
  },
  clickTopImgTab: function(e) {
    var t = this,
      n = e.currentTarget.dataset,
      a = n.code,
      i = n.index;
    if (6 !== a) {
      1 !== a && this.pVideoPausedAndPlay("pause");
      var o = this.data.topImgList.findIndex((function(e) {
        return e.code === a
      }));
      this.getTabTranslateX(i, (function(e) {
        t.setData({
          currentTab: a,
          tabTranslateX: e,
          isUserClick: !0
        }, (function() {
          t.setData({
            topImgHeight: 4 === a || 5 === a ? 680 : 430,
            swiperIndex: o,
            currentIndex: o
          }), t.isMoreAppear = !1
        }))
      }))
    } else this.goToMore(0)
  },
  swiperChange: function(e) {
    var t = this;
    if (!this.data.isUserClick) {
      var n = e.detail.current,
        a = this.data.topImgList[n],
        i = this.data.topImgTabList.findIndex((function(e) {
          return e.code === a.code
        }));
      this.getTabTranslateX(i, (function(e) {
        t.setData({
          tabTranslateX: e,
          currentTab: a.code,
          currentIndex: n,
          topImgHeight: 4 === a.code || 5 === a.code ? 680 : 430
        }), t.isMoreAppear = !1
      }));
      var o = 1 === a.code ? "play" : "pause";
      this.pVideoPausedAndPlay(o)
    }
  },
  transitionChange: wx.tcUtil.throttle((function(e) {
    if (this.isMoreAppear) {
      var t = !1;
      e.detail.dx > 80 && e.detail.dx < this.data.screenWidth && (t = !0), this.moreShow = t
    }
  })),
  touchendChange: function() {
    var e = this.data,
      t = e.topImgList,
      n = e.currentIndex,
      a = e.newSceneryInfo,
      i = e.hasComment,
      o = e.currentTab;
    if (t && t.length > 1 && n === (i ? t.length - 1 : t.length - 2) && a && a.isMore && this.moreShow) {
      var r = 0;
      (1 === o || 3 === o || 4 === o) && (r = o), this.goToMore(r)
    }
  },
  animationFinish: function(e) {
    var t = this.data,
      n = t.topImgList,
      a = t.newSceneryInfo,
      i = t.hasComment,
      o = !1;
    n && n.length > 1 && e.detail.current === (i ? n.length - 1 : n.length - 2) && a && a.isMore && (o = !0), o !== this.isMoreAppear && (this.isMoreAppear = o), this.data.isUserClick && this.setData({
      isUserClick: !1
    })
  },
  getTabTranslateX: function(e, t) {
    if (!(0 > e)) {
      var n = this.createSelectorQuery();
      n.select("#tab-" + e).boundingClientRect(), n.select("#tab-0").boundingClientRect(), n.exec((function(e) {
        if (e && !(e.length < 2) && e[0] && e[1]) {
          var n = e[0].left,
            a = e[1].left;
          t && t(n - a)
        }
      }))
    }
  },
  goToMore: function(e) {
    var t = this.data,
      n = t.newSceneryInfo,
      a = t.sceneryId;
    if (n.isMore) {
      var i = "";
      if (4 === e && n && n.resourcePlayAll && n.resourcePlayAll.imageList && n.resourcePlayAll.imageList.length) {
        var o = n.resourcePlayAll.imageList.find((function(e) {
          return 1 === e.isJumpDetail
        }));
        if (o) return i = d + "ticketfun/resourcePlayDetail?typeId=" + o.id + "&resourceId=" + a, void this.navigateToPage(i)
      }(0 === e || 3 === e || 4 === e || 1 === e) && (i = d + "ticketfun/sceneryImgs?tabIndex=" + (3 === e || 1 === e ? 3 : 4 === e ? 2 : 0) + "&resourceId=" + a + "&wvc3=1&wvc6=1", this.navigateToPage(i))
    }
  },
  goToAlbum: function(e) {
    var t = e.currentTarget.dataset.code;
    this.goToMore(t)
  },
  navigateToPage: function(e) {
    r.default.go({
      url: "/page/home/webview/webview?isRdUserId=1&needSectoken=1&hideShare=1&src=" + encodeURIComponent(e)
    })
  },
  pVideoPausedAndPlay: function(e, t) {
    var n = this.selectComponent("#videoComponent");
    if (n) {
      var a = n.data.isPlaying;
      "pause" === e ? a && (n.handlePaused(), this.isScrollPause = "scroll" === t) : !a && this.isScrollPause && (n.handlePlay(), this.isScrollPause = !1)
    }
  },
  setMuted: function() {
    this.setData({
      isMuted: !this.data.isMuted
    })
  },
  getBaseImgColor: function(t) {
    var o = this;
    return a(e().mark((function a() {
      var r, s, c, d, u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r = t.currentTarget.dataset, s = r.item, c = r.index, !s || 2 != s.code && 20 != s.code) {
              e.next = 7;
              break
            }
            return e.next = 4, o.processImage(s.imageUrl);
          case 4:
            d = e.sent, u = i({}, s, {
              bgColor: d
            }), o.setData(n({}, "topImgList[" + c + "]", u));
          case 7:
          case "end":
            return e.stop()
        }
      }), a, o)
    })))()
  },
  videoEvent: function() {
    s.EventTrack.track("100012")
  },
  onHotsClick: function() {
    this.setData({
      showHotsRankPop: !0
    })
  },
  switchToHotTab: function() {
    if (!this.hadSwitchToHot) {
      var e = this.data.topImgTabList.findIndex((function(e) {
        return 20 == e.code
      }));
      e >= 0 && this.data.topImgTabList[e] && (this.clickTopImgTab({
        currentTarget: {
          dataset: i({}, this.data.topImgTabList[e], {
            index: e
          })
        }
      }), this.hadSwitchToHot = !0)
    }
  },
  handleHotsPopClose: function() {
    this._hotsPopCloseType = "1";
    var e = this.selectComponent("#hotsPopBase");
    e && e.close({
      currentTarget: {
        dataset: {
          closeType: "footer"
        }
      }
    })
  },
  closeHotsRankPop: function(e) {
    this.setData({
      showHotsRankPop: !1
    }), 1 == this.options.hot && this.switchToHotTab();
    var t = this._hotsPopCloseType || (e.currentTarget.dataset ? e.currentTarget.dataset.type : "0");
    s.EventTrack.track("100930", {
      newSceneryInfo: this.data.newSceneryInfo,
      type: t
    }), s.EventTrack.track("101107", i({
      newSceneryInfo: this.data.newSceneryInfo,
      type: t
    }, e.detail)), this._hotsPopCloseType = null
  },
  gotoIntelligentTravel: function() {
    this.data.newSceneryInfo && this.data.newSceneryInfo.intelligentTravelUrl && r.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(this.data.newSceneryInfo.intelligentTravelUrl)
    })
  }
};