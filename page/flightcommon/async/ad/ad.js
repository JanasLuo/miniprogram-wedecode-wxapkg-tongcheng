require("../../../../@babel/runtime/helpers/Arrayincludes");
var t, e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var s in a) Object.prototype.hasOwnProperty.call(a, s) && (t[s] = a[s])
    }
    return t
  },
  a = require("../../util/request"),
  s = require("../../util/iComponent"),
  i = (t = s) && t.__esModule ? t : {
    default: t
  },
  n = require("../../wk/index").WuKongJS,
  o = ["", "BANNER", "CAROUSEL", "POPUP", "WRAPPED_CAROUSEL", "NINE_LOTTERY"],
  r = ["", "固定", "轮播", "弹窗", "轮播带背景图", "九宫格"],
  d = "https://wx.17u.cn/mihawkapi/",
  h = ["璇玑广告", "腾讯广告"],
  l = {
    BANNER: "banner",
    CAROUSEL_TIME: "carouselTime",
    CAR_TASK: "carTask",
    ICON: "icon",
    MidBanner_Mile: "midBannerMile",
    Mile_Popup: "milePopup",
    TOP_PICTURE: "picture",
    POPFC_MILE: "popfcMile",
    POPFC_TIME: "popfcTime",
    POPFC_ZNBT: "popfcZnbt",
    POPFC_IMG: "popImg",
    POPUP_BOTTOM_CLOSE: "popup",
    POPUP_PICTURE: "popup",
    POPFC_RETAIN: "retainPopfc",
    POPUP_RETAIN: "retainPopup",
    SMALL_CAROUSEL: "smallCarousel",
    CAROUSEL: "swiper",
    VOUCHER: "voucher"
  },
  c = ["POPUP_RETAIN", "POPFC_RETAIN", "POPFC_EXPAND", "Mile_Popup", "POPFC_IMG", "POPFC_MILE", "POPFC_ZNBT", "POPUP_PICTURE", "POPFC_TIME"];
(0, i.default)({
  properties: {
    adCode: {
      type: String,
      value: ""
    },
    tourInfo: {
      type: Object,
      value: {}
    },
    biParams: {
      type: Object,
      value: {}
    },
    bizData: {
      type: Object,
      value: {}
    },
    traceInfo: {
      type: Object,
      value: {
        projectId: "1",
        rootPageName: "璇玑广告组件",
        rootPageCode: "AD_COMPONENT"
      }
    },
    timestamp: {
      type: Number,
      value: 0
    },
    popupzIndex: {
      type: Number,
      value: 3e3
    },
    skyline: {
      type: Boolean,
      value: !1
    },
    showRetainPopup: {
      type: Boolean,
      value: !1
    },
    showMilePopup: {
      type: Boolean,
      value: !1
    },
    showPopup: {
      type: Boolean,
      value: !1
    },
    showPopfcMile: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    show: !1,
    type: "",
    advertises: [],
    subAdvertises: [],
    requestId: "",
    experimentId: "",
    backgroundImage: "",
    styleCode: "",
    adItems: [],
    imgMaxHeight: {
      value: 0,
      text: "0px"
    },
    subRequestIds: [],
    subExperimentIds: [],
    subPositions: [],
    more: !1,
    templateName: "",
    smallCarouselTranslateX: "0rpx",
    displayType: "",
    wxAd: {
      enable: !1,
      code: ""
    },
    redirectAction: "",
    hasPush: !0,
    customParams: "",
    crossCodes: [],
    dataReady: !1
  },
  methods: {
    addInterval: function(t, e) {
      this._intervals = this._intervals || [];
      var a = setInterval(t, e);
      return this._intervals.push(a), a
    },
    clearAllIntervals: function() {
      this._intervals && this._intervals.length && (this._intervals.forEach((function(t) {
        return clearInterval(t)
      })), this._intervals = []), this.smallCarouselAutoScroll && (clearInterval(this.smallCarouselAutoScroll), this.smallCarouselAutoScroll = null)
    },
    startCountdown: function(t, e) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e3,
        s = arguments[3],
        i = this,
        n = arguments[4],
        o = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        r = Number(e) || 0,
        d = o ? a : 1,
        h = function() {
          return 0 >= r ? (i[t] && (clearInterval(i[t]), i[t] = null), void("function" == typeof n && n())) : ("function" == typeof s && s(r), void(r -= d))
        };
      return h(), this[t] = this.addInterval((function() {
        h()
      }), a), this[t]
    },
    stopInterval: function(t) {
      var e = this[t];
      e && (clearInterval(e), this[t] = null, this._intervals && this._intervals.length && (this._intervals = this._intervals.filter((function(t) {
        return t !== e
      }))))
    },
    init: function() {
      var t = this,
        e = wx.tcUtil.getUser();
      this.getAdInfo(this.getParameters(this.data.adCode, e)).then((function(a) {
        if (console.log("res", a), t.clearData(), a.data && a.data.success) {
          var s = a.data.data;
          if (s.advertises = s.advertises || [], 0 === s.advertises.length) return void t.triggerEvent("willNotShow");
          var i = "";
          if ("POPUP" === o[s.displayType] && s.advertises[0].type && 1 === s.advertises[0].type) return t.setData({
            wxAd: {
              enable: !0,
              code: s.advertises[0].wxAdCode
            }
          }), t.showInterstitialAd(), void t.tracing("show", s.advertises);
          if ("WRAPPED_CAROUSEL" === o[s.displayType]) i = "wrappedSwiper";
          else if (s.advertises[0].type && 1 === s.advertises[0].type) i = "swiper", s.advertises.every((function(t) {
            return t.type && 1 === t.type
          })) && t.setData({
            imgMaxHeight: {
              value: 0,
              text: ""
            },
            wxAd: {
              enable: !0
            }
          });
          else if (!(i = l[s.advertises[0].styleCode])) return void t.triggerEvent("willNotShow");
          var n = t.buildAdItems(s.advertises),
            d = t.data.wxAd.enable ? "" : s.advertises[0].styleCode;
          if (t.setData({
              type: o[s.displayType],
              displayType: r[s.displayType],
              advertises: s.advertises,
              requestId: s.biRequestId,
              experimentId: s.biExpNo,
              backgroundImage: s.bgImgUrl,
              styleCode: d,
              adItems: n,
              templateName: i,
              show: ["POPUP_BOTTOM_CLOSE"].includes(d)
            }), !t._processStyleAfterInit(d, n, i, s)) return;
          s.associatePositions && s.associatePositions.length && t._handleAssociatePositions(s.associatePositions, e)
        } else t.triggerEvent("willNotShow")
      })).catch((function(e) {
        t.triggerEvent("willNotShow")
      }))
    },
    close: function() {
      var t = this.data.adItems.length && this.data.adItems[0].ACTION_TAG || "";
      this.triggerEvent("hidden", {
        actionTag: t
      }), this.setData({
        show: !1
      })
    },
    closeMilePopup: function() {
      this.setData({
        showMilePopup: !1
      }), this.triggerEvent("hidden")
    },
    cancelRetainPopup: function() {
      this.tracing("click", this.data.advertises, void 0, void 0, {
        buttonText: this.data.adItems[0].cancel || ""
      }), this.triggerEvent("click"), this.retainClose()
    },
    confirmRetainPopup: function() {
      this.stopInterval("retainCountdown"), this.tracing("click", this.data.advertises, void 0, void 0, {
        buttonText: this.data.adItems[0].button || this.data.adItems[0].confirm || ""
      });
      var t = this.data.adItems[0]._actions,
        e = t && t.find((function(t) {
          return 2 === t.type
        })),
        a = t && t.find((function(t) {
          return 1 === t.type
        }));
      e && !e.silence ? (this.setData({
        redirectAction: a
      }), this.offer(e, 0)) : ("POPUP_RETAIN" === this.data.styleCode && this.triggerEvent("offer", {
        success: !0
      }), this.retainClose(), a && this.redirect(a))
    },
    confirmPopup: function() {
      this.tracing("click", this.data.advertises, void 0, void 0, {
        buttonText: this.data.adItems[0].BUTTON || ""
      });
      var t = this.data.adItems[0]._actions;
      Array.isArray(t) && t.length && !t[0].silence && this.offer(t[0], 0)
    },
    closePopup: function() {
      this.clearAllIntervals();
      var t = this.data.adItems.length && this.data.adItems[0].ACTION_TAG || "";
      this.setData({
        showPopup: !1
      }), this.triggerEvent("hidden", {
        actionTag: t
      })
    },
    retainClose: function() {
      this.stopInterval("retainCountdown"), this.setData({
        showRetainPopup: !1
      })
    },
    buildAdItems: function(t) {
      var e = this,
        a = [];
      return t.forEach((function(t) {
        var s = {};
        if (t.type && 1 === t.type) s.type = "WX", s.wxAdCode = t.wxAdCode, s._code = t.code;
        else if (t.styleItems.length) {
          if (t.styleItems.forEach((function(t) {
              s[t.styleItemCode] = t.value
            })), s._code = t.code, s._actions = t.actions, t.actions.length) {
            var i = t.actions.reduce((function(t, e) {
              return t + e.type
            }), 0);
            t.actions.forEach((function(e) {
              if (3 == e.type) {
                var a = e.shareLink;
                a.startsWith("https:") && (a = "/page/home/webview-ac/webview-ac?src=" + encodeURIComponent(e.shareLink)), s._buttonType = "share", s._shareInfo = {
                  title: e.shareTitle,
                  path: a,
                  imageUrl: e.shareImgMiniProgramUrl
                }, 2 === t.actions.length && 5 === i && "A" === t.afterAbExpVersionResult && (s._buttonType = "")
              }
            }))
          }
          if (t.ext && (s._ext = t.ext, t.ext.crossCode)) {
            var n = e.data.crossCodes;
            n.push(t.ext.crossCode), e.setData({
              crossCodes: n
            })
          }
        }
        a.push(s)
      })), a
    },
    onAction: function(t) {
      var e = t.currentTarget.dataset,
        a = e.actions,
        s = e.index,
        i = e.subIndex,
        n = Array.isArray(a) && a.length ? a[0] : a,
        o = void 0 !== i,
        r = o ? this.data.subPositions[i].adInfo[s] : this.data.advertises[s];
      if ("CAROUSEL" === r.styleCode || "BANNER" === r.styleCode) {
        var d = (r.styleItems || []).find((function(t) {
            return "DESCRIPTION_IMG" === t.styleItemCode
          })),
          h = (r.styleItems || []).find((function(t) {
            return "DESCRIPTION_TITLE" === t.styleItemCode
          }));
        if (d && h) return this._handleCarouselDetailClick(r, s, i, d, h)
      }
      if (("POPFC_ZNBT" === r.styleCode || "POPFC_TIME" === r.styleCode) && this.closePopup(), n) {
        var l = (r.styleItems || []).find((function(t) {
          return "ACTION_TAG" === t.styleItemCode
        }));
        this.triggerEvent("click", {
          ext: r.ext || {},
          actionTag: l ? l.value : ""
        });
        var c = (a || []).reduce((function(t, e) {
          return t + e.type
        }), 0);
        if (2 === (a || []).length && 3 === c) return this._handleTwoActionClick(a, s, i, r);
        var u = n.type;
        if (1 == u) return this._handleActionRedirect(n, s, i, r);
        if (2 == u) return this._handleActionOffer(n, s, i, r);
        if (3 == u) return this._handleActionShare(n, s, i, r);
        this.tracing("click", [r], s, o ? i : void 0)
      } else this.tracing("click", [r], s, o ? i : void 0), this.triggerEvent("click", {
        ext: r.ext || {}
      })
    },
    _handleCarouselDetailClick: function(t, e, a, s, i) {
      this.tracing("showPopup", [t], e, a), this.triggerEvent("showAdDetail", {
        imageUrl: s.value,
        titleUrl: i.value
      })
    },
    _handleTwoActionClick: function(t, e, a, s) {
      var i = t.find((function(t) {
          return 2 === t.type
        })),
        n = t.find((function(t) {
          return 1 === t.type
        }));
      this.setData({
        redirectAction: n
      }), this.tracing("click", [s], e, a), i && !i.silence ? this.offer(i, e, a) : n && this.redirect(n)
    },
    _handleActionRedirect: function(t, e, a, s) {
      this.tracing("click", [s], e, a, {
        redirectPath: t.redirectPath
      }), this.redirect(t)
    },
    _handleActionOffer: function(t, e, a, s) {
      this.tracing("click", [s], e, a), t.silence || this.offer(t, e, a)
    },
    _handleActionShare: function(t, e, a, s) {
      this.tracing("share", [s], e, a)
    },
    redirect: function(t) {
      var e = t.redirectType,
        a = t.redirectPath;
      if (a)
        if (1 == e) {
          var s = a;
          if (["/page/home/index/index"].find((function(t) {
              return -1 !== s.indexOf(t)
            }))) return wx.reLaunch({
            url: s
          });
          a.match(/^https?:/) && (s = "/page/home/webview/webview?src=" + encodeURIComponent(a)), wx.navigateTo({
            url: s
          })
        } else if (2 == e) {
        var i = t.outAppId,
          n = t.redirectPath;
        wx.navigateToMiniProgram({
          appId: i,
          path: n
        })
      }
    },
    offer: function(t, e, s, i) {
      var n = this,
        o = void 0 !== s,
        r = o ? this.data.subPositions[s].adInfo[e] : this.data.advertises[e],
        h = o ? this.data.subPositions[s].adItems[e]._code : this.data.advertises[e].code,
        l = this._createOfferParams(h, t);
      ("VOUCHER" !== this.data.styleCode || "已领取" !== this.data.adItems[0].buttonText) && (0, a.request)({
        url: d + "ad/participate",
        data: l,
        method: "POST",
        $strategy: {
          sampling: .01
        },
        success: function(a) {
          n._handleOfferResult(a, t, r, e, s, i)
        },
        fail: function(a) {
          n._handleOfferError(t, r, e, s, i)
        }
      })
    },
    _createOfferParams: function(t, e) {
      var a = wx.tcUtil.getUser();
      return {
        traceId: wx.tcUtil.guid(),
        channel: 852,
        unionId: a.unionId,
        memberId: a.memberId,
        openId: a.openId,
        advertiseCode: t,
        actionCode: e.code,
        tourInfo: this.data.tourInfo
      }
    },
    _handleOfferResult: function(t, e, a, s, i, n) {
      var o = this,
        r = (a.styleItems || []).find((function(t) {
          return "ACTION_TAG" === t.styleItemCode
        })),
        d = (a.styleItems || []).find((function(t) {
          return "TOAST" === t.styleItemCode
        }));
      if (t.data && t.data.success) {
        var h = void 0 !== i,
          l = t.data.data.success,
          c = t.data.data.message;
        if ("VOUCHER" === this.data.styleCode && this.setData({
            "adItems[0].buttonText": l ? "已领取" : "领取"
          }), !n && c && (l && this.close(), d && "0" === d.value || wx.showToast({
            title: c,
            icon: "none",
            duration: 2e3
          })), this.data.redirectAction && setTimeout((function() {
            o._performRedirect(o.data.redirectAction)
          }), 2e3), this.tracing("offer", [a], s, h ? i : void 0, {
            activityCode: e.code,
            success: l
          }), "POPUP_RETAIN" === this.data.styleCode || "POPFC_RETAIN" === this.data.styleCode) {
          if (n) return;
          setTimeout((function() {
            o.triggerEvent("offer", {
              success: l
            })
          }), 3e3)
        } else this.triggerEvent("offer", {
          success: l,
          actionTag: r ? r.value : ""
        })
      } else this._handleOfferError(e, a, s, i, n)
    },
    _handleOfferError: function(t, e, a, s, i) {
      var n = this;
      if (!i) {
        var o = (e.styleItems || []).find((function(t) {
          return "TOAST" === t.styleItemCode
        }));
        o && "0" === o.value || wx.showToast({
          title: "系统请求异常，请稍后再试～",
          icon: "none",
          duration: 2e3
        })
      }
      this.data.redirectAction && setTimeout((function() {
        n._performRedirect(n.data.redirectAction)
      }), 2e3), this.tracing("offer", [e], a, void 0 !== s ? s : void 0, {
        activityCode: t.code,
        success: !1
      });
      var r = (e.styleItems || []).find((function(t) {
        return "ACTION_TAG" === t.styleItemCode
      }));
      this.triggerEvent("offer", {
        success: !1,
        actionTag: r ? r.value : ""
      })
    },
    _performRedirect: function(t) {
      var e = t.redirectType,
        a = t.redirectPath;
      if (a)
        if (1 == e) {
          var s = a;
          if (["/page/home/index/index"].find((function(t) {
              return -1 !== s.indexOf(t)
            }))) return wx.reLaunch({
            url: s
          });
          a.match(/^https?:/) && (s = "/page/home/webview/webview?src=" + encodeURIComponent(a)), wx.navigateTo({
            url: s
          })
        } else if (2 == e) {
        var i = t.outAppId,
          n = t.redirectPath;
        wx.navigateToMiniProgram({
          appId: i,
          path: n
        })
      }
    },
    silenceOffer: function(t, e, a) {
      if (2 === t.length && 5 == t.reduce((function(t, e) {
          return t + e.type
        }), 0)) return;
      var s = t.find((function(t) {
        return 2 === t.type
      }));
      s && s.silence && this.offer(s, e, a, !0)
    },
    imageLoad: function(t) {
      var e = 750 / (t.currentTarget.dataset.ratio || t.detail.width / t.detail.height);
      e > this.data.imgMaxHeight.value && this.setData({
        imgMaxHeight: {
          value: e,
          text: e + "rpx"
        }
      })
    },
    getAdInfo: function(t) {
      return new Promise((function(e, s) {
        (0, a.request)({
          url: d + "ad/info",
          data: t,
          method: "POST",
          $strategy: {
            sampling: .01
          },
          success: function(t) {
            e(t)
          },
          fail: function(t) {
            s(t)
          }
        })
      }))
    },
    getParameters: function(t, a) {
      var s = wx.getLaunchOptionsSync ? wx.getLaunchOptionsSync().scene : "";
      return this.setData({
        tourInfo: e({}, this.data.tourInfo, {
          wxSceneValue: s
        })
      }), {
        positionCode: t,
        traceId: wx.tcUtil.guid(),
        unionId: a.unionId,
        memberId: a.memberId,
        openId: a.openId,
        deviceId: getApp().fp,
        channel: 852,
        tourInfo: this.data.tourInfo,
        biParams: this.data.biParams,
        bizData: this.data.bizData
      }
    },
    showMore: function() {
      var t = this;
      this.setData({
        more: !0
      }), this.data.subPositions[0].adInfo.forEach((function(e, a) {
        t.silenceOffer(e.actions, 0, a)
      })), this.tracing("showMore", this.data.subPositions[0].adInfo, -1, 0)
    },
    hideMore: function() {
      this.setData({
        more: !1
      })
    },
    getEventCode: function(t, e) {
      switch (t) {
        case "show":
          return "_1";
        case "click":
          return e ? "_6" : "_2";
        case "share":
          return e ? "_7" : "_3";
        case "offer":
          return e ? "_8" : "_4";
        case "showMore":
          return "_5";
        case "showRetainPopup":
          return "_9";
        case "showRetainPopfc":
          return "_10";
        default:
          return "_99"
      }
    },
    tracing: function(t, e, a, s, i) {
      var o = void 0 !== s,
        r = o ? this.data.subAdvertises[s].associatedPositionCode : this.data.adCode,
        d = o ? this.data.subRequestIds[s] : this.data.requestId,
        l = o ? this.data.subExperimentIds[s] : this.data.experimentId,
        c = {
          subPageName: this.data.adCode,
          subPageCode: this.data.adCode,
          actionName: t,
          actionCode: "" + this.data.adCode + this.getEventCode(t, o),
          extra: JSON.stringify({
            adPlaceId: r,
            requestId: d,
            displayType: this.data.displayType,
            biExpNo: l,
            items: e.map((function(t, e) {
              var s = {
                itemId: t.code,
                name: t.name,
                source: h[t.type],
                styleItemCode: t.type && 1 === t.type ? t.wxAdCode : t.styleCode,
                sortId: -1 === a || null == a ? e : a
              };
              return o && (s.subAd = 1), Object.assign(s, i)
            }))
          }).replace(/"/g, "'")
        };
      n.sendEvent2(Object.assign({}, this.data.traceInfo, c))
    },
    _processStyleAfterInit: function(t, e, a, s) {
      var i = this;
      if (("SMALL_CAROUSEL" === t && this._handleSmallCarousel(e), "VOUCHER" === t) && !this._handleVoucher(e)) return !1;
      if (c.includes(t) || this.data.advertises.forEach((function(t, e) {
          i.silenceOffer(t.actions, e)
        })), c.includes(t) && this.data.advertises.length) {
        this.triggerEvent("willShow", {
          type: {
            POPUP_RETAIN: "RETAIN",
            POPFC_RETAIN: "RETAIN",
            Mile_Popup: "MILE",
            POPFC_IMG: "IMAGE",
            POPFC_MILE: "MILE",
            POPFC_ZNBT: "ZNBT",
            POPUP_PICTURE: "PICTURE",
            POPFC_TIME: "TIME"
          } [t] || ""
        })
      } else this.data.advertises.length && (this.tracing("show", this.data.advertises), this.triggerEvent("shown", {
        styleCode: t,
        adItem: this.data.adItems,
        crossCodes: this.data.crossCodes,
        ext: this.data.advertises[0].ext || {}
      }));
      return this.setData({
        dataReady: !0
      }), "CAR_TASK" === t && this._handleCarTask(), "CAROUSEL_TIME" === t && this._handleCarouselTime(), "MidBanner_Mile" === t && this._handleMidBannerMile(), !0
    },
    _handlePopfcTime: function() {
      var t = this,
        e = this.data.adItems && this.data.adItems[0] || {};
      if (e.COUNTDOWN) {
        var a = Math.floor(e.COUNTDOWN);
        a > 0 && (this.stopInterval("popfcTimeInterval"), this.startCountdown("popfcTimeInterval", a, 1e3, (function(e) {
          t.setData({
            "adItems[0].countdownText": e + "s后自动使用"
          })
        }), (function() {
          t.closePopup()
        }), !1))
      }
    },
    _handleSmallCarousel: function(t) {
      var e = this;
      t && t.some((function(t) {
        return t.TIME
      })) && t.forEach((function(a, s) {
        if (a.TIME) {
          var i = 864e5,
            n = parseInt(a.TIME);
          if (n > 7 * i) a.T = "", e.setData({
            adItems: t
          });
          else if (n > i) a.T = parseInt(n / i) + "天后到期", a.LT1D = !1, e.setData({
            adItems: t
          });
          else {
            var o = "smallCarouselCountdown_" + s;
            e.stopInterval(o), e.startCountdown(o, n, 1e3, (function(s) {
              var i = e.getCountdownTime(s, !0);
              a.T = "仅剩" + i.hours + ":" + i.minutes + ":" + i.seconds, a.LT1D = !0, e.setData({
                adItems: t
              })
            }), (function() {
              a.T = "", a.LT1D = !1, e.setData({
                adItems: t
              })
            }), !0)
          }
        }
      })), t && t.length > 1 && (t.push(t[0]), t.push(t[1]), this.setData({
        adItems: t
      }), setTimeout((function() {
        e.autoScroll()
      }), 0))
    },
    _handleVoucher: function(t) {
      var e = this;
      if (this.setData({
          "adItems[0].buttonText": "领取"
        }), t && t[0] && t[0].TIME) {
        var a = parseInt(t[0].TIME);
        if (a > 604800) return this.triggerEvent("willNotShow"), !1;
        var s = this.getCountdownTime(a),
          i = s.days,
          n = s.hours,
          o = s.minutes,
          r = s.seconds;
        a > 86400 ? this.setData({
          "adItems[0].TIME": a,
          "adItems[0].days": i,
          "adItems[0].hours": n,
          "adItems[0].minutes": o,
          "adItems[0].seconds": r
        }) : (this.stopInterval("voucherCountdown"), this.startCountdown("voucherCountdown", a, 1e3, (function(t) {
          if (0 >= t) e.setData({
            adItems: []
          }), e.close();
          else {
            var a = e.getCountdownTime(t),
              s = a.days,
              i = a.hours,
              n = a.minutes,
              o = a.seconds;
            e.setData({
              "adItems[0].TIME": t,
              "adItems[0].days": s,
              "adItems[0].hours": i,
              "adItems[0].minutes": n,
              "adItems[0].seconds": o
            })
          }
        }), (function() {
          e.setData({
            adItems: []
          }), e.close()
        }), !1))
      }
      return !0
    },
    _handleCarTask: function() {
      var t = this,
        e = this.data.adItems && this.data.adItems[0] || {},
        a = Number(e.TIME) || 0;
      this.setData({
        timeLeft: a
      }), this.stopInterval("carTaskInterval"), this.startCountdown("carTaskInterval", a, 1e3, (function(e) {
        e > 0 ? t.setData({
          timeLeft: e - 1,
          "adItems[0].timeLeft": t.formatTime(e)
        }) : (t.clearData(), t.close())
      }), (function() {
        t.clearData(), t.close()
      }), !1)
    },
    _handleCarouselTime: function() {
      var t = this,
        e = [],
        a = this.data.adItems && this.data.adItems[0] || {};
      a.TEXT1 && e.push(a.TEXT1), a.TEXT2 && e.push(a.TEXT2);
      var s = Math.floor((a.TIME || 0) / 1e3);
      this.setData({
        timeLeft: s || 0,
        "adItems[0].texts": e
      }), this.stopInterval("carouselTimeInterval"), this.startCountdown("carouselTimeInterval", s, 1e3, (function(e) {
        t.setData({
          timeLeft: e - 1,
          "adItems[0].timeLeft": t.formatCarouselTime(e),
          "adItems[0].day": Math.floor(e / 86400)
        })
      }), (function() {
        t.clearData(), t.close()
      }), !1)
    },
    _handleMidBannerMile: function() {
      var t = this;
      if (this.data.adItems.length)
        if ("true" === this.data.adItems[0].TYPE) {
          this.setData({
            "adItems[0].ICON": "https://file.40017.cn/flightnew/mihawk/ad/mid-banner-mile-tag02.png"
          });
          var e = this.data.adItems[0].TIME || 0;
          if (!e || e > 86400) this.setData({
            "adItems[0].TEXT": "每日赠送名额有限"
          });
          else {
            var a = 1e3 * e;
            this.stopInterval("midBannerCountdownInterval"), this.startCountdown("midBannerCountdownInterval", a, 100, (function(e) {
              var a = t.getCountdownTime(e, !0);
              t.setData({
                "adItems[0].hours": a.hours,
                "adItems[0].minutes": a.minutes,
                "adItems[0].seconds": a.seconds,
                "adItems[0].milliseconds": a.milliseconds
              })
            }), (function() {
              t.setData({
                "adItems[0].TEXT": "活动已过期"
              })
            }), !0)
          }
        } else this.setData({
          "adItems[0].TEXT": "每日抵扣使用名额有限",
          "adItems[0].ICON": "https://file.40017.cn/flightnew/mihawk/ad/mid-banner-mile-tag01.png"
        })
    },
    _handleAssociatePositions: function(t, e) {
      var a = this,
        s = [],
        i = [];
      this.setData({
        subAdvertises: t
      }), t.forEach((function(t) {
        var n = t.associatedPositionCode;
        i.push(t.title), s.push(a.getAdInfo(a.getParameters(n, e)))
      })), Promise.all(s).then((function(t) {
        t.forEach((function(t, e) {
          if (t.data && t.data.success && t.data.data.advertises.length) {
            var s = a.data.subRequestIds;
            s.push(t.data.data.biRequestId);
            var n = a.data.subExperimentIds;
            n.push(t.data.data.biExpNo);
            var o = a.data.subPositions;
            o.push({
              adInfo: t.data.data.advertises,
              styleId: t.data.data.advertises[0].styleCode,
              adItems: a.buildAdItems(t.data.data.advertises),
              showText: !0,
              title: i[e],
              show: !1
            }), a.setData({
              subRequestIds: s,
              subExperimentIds: n,
              subPositions: o
            })
          }
        }))
      }))
    },
    _observerShowPopup: function(t) {
      t && this.data.advertises.length ? "POPUP_RETAIN" === this.data.styleCode || "POPFC_RETAIN" === this.data.styleCode ? this.setData({
        showRetainPopup: !0
      }) : "Mile_Popup" === this.data.styleCode ? this.setData({
        showMilePopup: !0
      }) : "POPFC_MILE" === this.data.styleCode ? this.setData({
        showPopfcMile: !0
      }) : "POPUP_PICTURE" === this.data.styleCode ? (this.setData({
        show: !0
      }), this.tracing("show", this.data.advertises), this.triggerEvent("shown", {
        styleCode: this.data.styleCode,
        adItem: this.data.adItems,
        crossCodes: this.data.crossCodes,
        ext: this.data.advertises[0] && this.data.advertises[0].ext || {}
      }), this.silenceOffer(this.data.advertises[0].actions, 0)) : "POPFC_TIME" === this.data.styleCode ? (this.tracing("show", this.data.advertises), this.triggerEvent("shown", {
        styleCode: this.data.styleCode,
        adItem: this.data.adItems,
        crossCodes: this.data.crossCodes,
        ext: this.data.advertises[0] && this.data.advertises[0].ext || {}
      }), this.silenceOffer(this.data.advertises[0].actions, 0), this._handlePopfcTime()) : (this.tracing("show", this.data.advertises), this.triggerEvent("shown", {
        styleCode: this.data.styleCode,
        adItem: this.data.adItems,
        crossCodes: this.data.crossCodes,
        ext: this.data.advertises[0] && this.data.advertises[0].ext || {}
      }), this.silenceOffer(this.data.advertises[0].actions, 0)) : this.setData({
        showRetainPopup: !1,
        showMilePopup: !1,
        showPopfcMile: !1
      })
    },
    _observerShowMilePopup: function(t) {
      t && this.data.advertises.length && (this.tracing("show", this.data.advertises), this.triggerEvent("shown", {
        styleCode: this.data.styleCode,
        adItem: this.data.adItems,
        crossCodes: this.data.crossCodes,
        ext: this.data.advertises[0] && this.data.advertises[0].ext || {}
      }), this.silenceOffer(this.data.advertises[0].actions, 0))
    },
    _observerShowRetainPopup: function(t) {
      var e = this;
      if (t && this.data.advertises.length && (this.tracing("showRetainPopup", this.data.advertises), this.silenceOffer(this.data.advertises[0].actions, 0)), t && this.data.adItems[0].validityTime > 0) {
        this.retainTimeInSeconds = this.data.adItems[0].validityTime > 1800 ? 1800 : this.data.adItems[0].validityTime, this.data.adItems[0].type && 1 == this.data.adItems[0].type && (this.retainTimeInSeconds = this.data.adItems[0].validityTime > 86400 ? 86400 : this.data.adItems[0].validityTime), this.stopInterval("retainCountdown");
        this.startCountdown("retainCountdown", this.retainTimeInSeconds, 1e3, (function(t) {
          var a = e.getCountdownTime(t),
            s = a.hours,
            i = a.minutes,
            n = a.seconds;
          e.setData({
            "adItems[0].retainTime": i + ":" + n,
            "adItems[0].hours": s,
            "adItems[0].minutes": i,
            "adItems[0].seconds": n,
            timeLeft: t - 1
          })
        }), (function() {
          e.setData({
            "adItems[0].retainTime": null,
            "adItems[0].hours": null,
            "adItems[0].minutes": null,
            "adItems[0].seconds": null
          }), e.retainClose()
        }), !1)
      }
    },
    _observerShowPopfcMile: function(t) {
      var e = this;
      if (console.log("_observerShowPopfcMile", t, this.data.dataReady), !t || this.data.dataReady) {
        if (t && this.data.dataReady)
          if (this.tracing("show", this.data.advertises), this.triggerEvent("shown", {
              styleCode: this.data.styleCode,
              adItem: this.data.adItems
            }), "true" === this.data.adItems[0].TYPE) {
            var a = this.data.adItems[0].TIME || 0;
            if (!a || a > 86400) this.setData({
              "adItems[0].TEXT": "即将恢复原价"
            });
            else {
              var s = 1e3 * a;
              this.stopInterval("popfcMileCountdownInterval");
              this.startCountdown("popfcMileCountdownInterval", s, 100, (function(t) {
                var a = e.getCountdownTime(t, !0);
                e.setData({
                  "adItems[0].hours": a.hours,
                  "adItems[0].minutes": a.minutes,
                  "adItems[0].seconds": a.seconds,
                  "adItems[0].milliseconds": a.milliseconds
                })
              }), (function() {
                e.setData({
                  showPopfcMile: !1
                }), e.triggerEvent("hidden")
              }), !0)
            }
          } else this.setData({
            "adItems[0].TEXT": "即将恢复原价"
          })
      } else this.setData({
        showPopfcMile: !1
      })
    },
    autoScroll: function() {
      var t = this,
        e = 290 * (this.data.adItems.length - 2),
        a = 0;
      this.smallCarouselAutoScroll = this.addInterval((function() {
        a = a >= e ? 0 : a + 1, t.setData({
          smallCarouselTranslateX: 0 - a + "px"
        })
      }), 16)
    },
    showInterstitialAd: function() {
      var t = null;
      wx.createInterstitialAd && ((t = wx.createInterstitialAd({
        adUnitId: this.data.wxAd.code
      })).onLoad((function() {
        console.log("腾讯广告弹窗展示")
      })), t.onError((function(t) {
        console.log("腾讯广告弹窗展示失败")
      })), t.onClose((function() {
        console.log("腾讯广告弹窗展示关闭"), t.destroy()
      }))), t && t.show().catch((function(t) {
        console.error(t)
      }))
    },
    getCountdownTime: function(t, e) {
      var a = function(t) {
          var e = Number(t);
          return Number.isFinite(e) && e >= 0 ? Math.floor(e) : 0
        },
        s = e ? a(t) : 1e3 * a(t);
      0 > s && (s = 0);
      var i = Math.floor(s / 1e3),
        n = Math.floor(i / 3600),
        o = Math.floor(i % 3600 / 60),
        r = i % 60,
        d = Math.floor(s % 1e3 / 100),
        h = function(t) {
          return 10 > t ? "0" + t : String(t)
        },
        l = {
          hours: h(n),
          minutes: h(o),
          seconds: h(r)
        };
      return e && (l.milliseconds = String(d)), l
    },
    adExposure: function(t) {
      (0, a.request)({
        url: d + "ad/exposure",
        data: t,
        method: "POST",
        $strategy: {
          sampling: .01
        },
        success: function(t) {
          console.log("res", t)
        },
        fail: function(t) {
          console.log("err", t)
        }
      })
    },
    formatTime: function(t) {
      var e = Math.floor(t / 86400),
        a = Math.floor(t % 86400 / 3600),
        s = Math.floor(t % 3600 / 60),
        i = t % 60,
        n = function(t) {
          return t.toString().padStart(2, "0")
        };
      return e > 0 ? e + "天" + n(a) + "时" + n(s) + "分" : n(a) + ":" + n(s) + ":" + n(i)
    },
    formatCarouselTime: function(t) {
      var e = Math.floor(t / 86400);
      if (e >= 7) return "";
      if (e > 0) return e + "天后到期";
      var a = parseInt(Math.floor(t % 86400 / 3600)),
        s = parseInt(Math.floor(t % 3600 / 60)),
        i = parseInt(t % 60),
        n = function(t) {
          return t.toString().padStart(2, "0")
        };
      return "仅剩" + n(a) + ":" + n(s) + ":" + n(i)
    },
    clearData: function() {
      this.clearAllIntervals(), this.setData({
        adItems: [],
        templateName: ""
      })
    },
    onClosePopfcMile: function(t) {
      var e = t.currentTarget.dataset.param || "";
      this.setData({
        showPopfcMile: !1
      }), this.stopInterval("popfcMileCountdownInterval"), this.triggerEvent("hidden", e)
    },
    onClosePopfcTime: function() {
      this.setData({
        showPopup: !1
      });
      var t = this.data.adItems.length && this.data.adItems[0].ACTION_TAG || "";
      this.clearAllIntervals(), this.triggerEvent("hidden", {
        actionTag: t
      })
    }
  },
  lifetimes: {
    attached: function() {
      console.log("lifetime attached"), this.init()
    },
    detached: function() {
      this.clearAllIntervals()
    }
  },
  observers: {
    showPopup: function(t) {
      this._observerShowPopup(t)
    },
    showMilePopup: function(t) {
      this._observerShowMilePopup(t)
    },
    showRetainPopup: function(t) {
      this._observerShowRetainPopup(t)
    },
    showPopfcMile: function(t) {
      this._observerShowPopfcMile(t)
    },
    timestamp: function(t) {
      t && this.init()
    }
  }
});