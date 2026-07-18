var e = require("../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../@babel/runtime/helpers/createClass"),
  n = require("../../../@babel/runtime/helpers/assertThisInitialized"),
  o = require("../../../@babel/runtime/helpers/inherits"),
  i = require("../../../@babel/runtime/helpers/createSuper"),
  s = require("../../../util/encrypt"),
  r = "../../../util/",
  c = require(r + "common.js"),
  d = require(r + "userInfo.js"),
  h = require(r + "util.js"),
  u = require("./webSocket.js"),
  p = require("../../../page/components/subscription/subscriptionCom.js"),
  w = function(r) {
    o(f, u);
    var w = i(f);

    function f(e) {
      var a;
      t(this, f);
      var o = e.channelId || "1",
        i = e.unionId || "";
      return e.identification = i + "_" + o || "", (a = w.call(this, {
        newWay: e.newWay,
        url: e.newWay ? "wss://ebkapi.17u.cn/xcxwebsocket/ws/asset/".concat(e.identification, "_xcx") : "wss://ebkapi.17u.cn/wechat/websocket/ws/asset/".concat(e.identification, "_miniprogram"),
        identification: e.identification,
        sectoken: e.sectoken || "",
        heartTime: 1e4,
        openCb: function(e) {
          console.log("连接成功" + new Date)
        },
        closeCb: function(e) {
          console.log("连接关闭" + new Date)
        },
        messageCb: function(e) {
          var t = n(a);
          if (e) try {
            var o = JSON.parse(e).contentText;
            if (o.openEdition && (t.openEdition = !0), t.openJsdk && t.openEdition) return;
            if ("1" == o) return;
            o.feedback && (t.feedbackTimer = setTimeout((function() {
              t.againSend({
                feedback: !0
              })
            }), 20)), t.callbackFn(o)
          } catch (e) {}
        },
        errorCb: function(e) {
          console.log(e)
        }
      })).pondInfo = {
        unionId: "",
        identification: "",
        mySelf: ""
      }, a.openJsdk = !1, a.openHash = !1, a.openEdition = !1, a.windexAd = null, a.interstitialAd = null, a.feedbackTimer = "", a.src = "", a.catchLoaderror = "", a.isGyroscope = !1, a.stopCapture = !1, a.isDesktop = !1, a.shareInfo = {}, Object.assign(a.pondInfo, e), a.getConfig(), a
    }
    return a(f, [{
      key: "getConfig",
      value: function() {
        var e = this;
        wx.getStorageSync("webview_jsdk_status") && (e.openJsdk = !0, e.initWebviewEvent()), h.requestData({
          url: "https://wx.17u.cn/xcxpubapi/config/get?key=wcx.webview.base",
          success: function(t) {
            var a = wx.getSystemInfoSync().SDKVersion,
              n = wx.tcUtil.compareVersion(a, "2.17.0") > 0;
            e.isDesktop = wx.tcUtil.get(t, "data.isDesktop", !1), t.data && "1" == t.data.status && n ? (e.openJsdk = !0, wx.getStorageSync("webview_jsdk_status") || e.initWebviewEvent(), wx.setStorageSync("webview_jsdk_status", !0)) : (e.openJsdk = !1, wx.setStorageSync("webview_jsdk_status", !1))
          }
        })
      }
    }, {
      key: "initWebviewEvent",
      value: function() {
        try {
          this.catchLoaderror = this.pondInfo.mySelf.loaderror, this.pondInfo.mySelf.loaderror = this.loaderror.bind(this)
        } catch (e) {}
      }
    }, {
      key: "loaderror",
      value: function(e) {
        var t = this;
        try {
          var a = wx.tcUtil.get(e, "type", ""),
            n = wx.tcUtil.get(e, "detail", {});
          if ("error" == a)
            if (-1 != n.url.indexOf("http://m.v.com")) {
              var o = decodeURIComponent(n.url || "").split("m.v.com?")[1],
                i = JSON.parse(o)[0].contentText;
              !this.pondInfo.newWay && i.newWay && "monitor" == i.method ? (this.pondInfo.newWay = !0, this.close(), setTimeout((function() {
                t.ws = null, t.OPTIONS.url = "wss://ebkapi.17u.cn/xcxwebsocket/ws/asset/".concat(t.pondInfo.identification, "_xcx"), t.OPTIONS.newWay = !0, t.open(), t.configcuration(i)
              }), 100)) : i.openEdition && (this.openEdition = !0, this.callbackFn(i))
            } else this.catchLoaderror(e)
        } catch (e) {}
      }
    }, {
      key: "hashSend",
      value: function(e) {
        if (this.openHash) {
          var t = encodeURIComponent(JSON.stringify({
            data: e,
            v: Date.now()
          }));
          this.src || (this.src = decodeURIComponent(this.pondInfo.mySelf.data.src || ""));
          var a = this.src.indexOf("#") > -1 ? this.src.indexOf("?") > -1 ? "&" : "?" : "#/?",
            n = this.src + a + "_miniappData=".concat(t);
          this.pondInfo.mySelf.setData({
            src: n
          });
          try {
            c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview发送信息", "hash^发送成功^".concat(t), "小程序webview监控上报", "微信前端webview")
          } catch (e) {}
        }
      }
    }, {
      key: "callbackFn",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = this;
        t.openHash = e.openHash, e.src && (t.src = decodeURIComponent(e.src || ""));
        try {
          c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview收到信息", JSON.stringify(e), "小程序webview监控上报", "微信前端webview")
        } catch (e) {}
        switch (e.method) {
          case "chooseAddress":
            t.chooseAddress(e.data);
            break;
          case "share":
            "function" == typeof t.pondInfo.shareCb && t.pondInfo.shareCb(e.data);
            break;
          case "openShare":
            this.openShare(e.data);
            break;
          case "vibrateLong":
            wx.vibrateLong();
            break;
          case "getUserInfo":
            t.getUserInfo(e.data);
            break;
          case "getNewUserInfo":
            t.getNewUserInfo(e.data);
            break;
          case "initVideo":
            t.initVideo(e.data);
            break;
          case "toShowAdv":
            t.toShowAdv();
            break;
          case "initScreen":
            t.initScreen(e.data);
            break;
          case "toShowScreen":
            t.toShowScreen();
            break;
          case "appCollocation":
            "function" == typeof t.pondInfo.appCb && t.pondInfo.appCb(e.data);
            break;
          case "contact":
            "function" == typeof t.pondInfo.contactCb && t.pondInfo.contactCb(e.data);
            break;
          case "phone":
            "function" == typeof t.pondInfo.phoneCb && t.pondInfo.phoneCb(e.data);
            break;
          case "banner":
            "function" == typeof t.pondInfo.bannerCb && t.pondInfo.bannerCb(e.data);
            break;
          case "subscription":
            "function" == typeof t.pondInfo.subscribeCb && t.pondInfo.subscribeCb(e.data);
            break;
          case "openOfflinePayView":
            t.goWXPayCode(e.data);
            break;
          case "showShareImageMenu":
            t.showShareImageMenu(e);
            break;
          case "navigateToMiniProgram":
            t.navigateToMiniProgram(e.data);
            break;
          case "startCompass":
            t.isGyroscope = !0, t.invoke("startCompass", {});
            break;
          case "stopCompass":
            t.isGyroscope = !1, t.invoke("stopCompass", {});
            break;
          case "needtapMethod":
            "function" == typeof t.pondInfo.needtapCb && t.pondInfo.needtapCb(e.data);
            break;
          case "monitor":
            t.configcuration(e);
            break;
          case "getAppData":
            t.getAppData(e);
            break;
          case "encryptData":
            t.encryptData(e);
            break;
          case "tcAddToDesktop":
            t.tcAddToDesktop(e);
            break;
          case "setCaptureScreenConfig":
            t.setCaptureScreenConfig(e);
            break;
          case "onCaptureScreen":
            t.stopCapture = !0, t.onCaptureScreen(e);
            break;
          case "offCaptureScreen":
            t.stopCapture = !1, t.offCaptureScreen(e);
            break;
          default:
            t.invoke(e)
        }
      }
    }, {
      key: "invoke",
      value: function(t, a, n) {
        var o = this;
        try {
          var i = t || {},
            s = i.method,
            r = i.data,
            c = i.webviewId,
            d = wx.tcUtil.get(wx, s);
          if (d) {
            if (s.startsWith("on") || s.startsWith("off")) return void o.onInvoke(s);
            if ("showModal" == s && r.needConfig && r.needConfig.method) return void wx.showModal(e(e({}, r), {}, {
              success: function(e) {
                if (e.confirm) {
                  var t = {
                    method: r.needConfig.method,
                    data: r.needConfig.data,
                    webviewId: c
                  };
                  o.invoke(t, "showModal")
                } else e.cancel && o.againSend({
                  webviewId: c || "",
                  method: s,
                  data: {
                    data: e,
                    state: 0
                  }
                })
              },
              fail: function(e) {
                o.againSend({
                  webviewId: c || "",
                  method: s,
                  data: {
                    data: e,
                    state: 0
                  }
                })
              }
            }));
            d(e(e({}, r), {}, {
              success: function(e) {
                var t = {
                  data: e,
                  state: 1
                };
                n && (t.id = n), o.againSend({
                  webviewId: c || "",
                  method: a || s,
                  data: t
                })
              },
              fail: function(e) {
                var t = {
                  data: e,
                  state: 0
                };
                n && (t.id = n), o.againSend({
                  webviewId: c || "",
                  method: a || s,
                  data: t
                })
              }
            }))
          } else {
            var h = {
              state: 0,
              msg: "".concat(s, ":fail, Sorry, API method not found at present")
            };
            n && (h.id = n), o.againSend({
              webviewId: c || "",
              method: a || s,
              data: h
            })
          }
        } catch (t) {}
      }
    }, {
      key: "onInvoke",
      value: function(e) {
        var t = this;
        try {
          "onCompassChange" == e || "offCompassChange" == e ? wx[e]((function(a) {
            t.againSend({
              method: e,
              data: a
            })
          })) : t.againSend({
            method: e,
            data: {
              msg: "对不起，暂不支持api方法"
            }
          })
        } catch (e) {}
      }
    }, {
      key: "open",
      value: function() {
        this.create(), this.isGyroscope && wx.startCompass(), this.stopCapture && this.captureScreenFn && wx.tcUtil.onUserCaptureScreen(this.captureScreenFn)
      }
    }, {
      key: "close",
      value: function() {
        this.destroy(), this.isGyroscope && wx.stopCompass(), this.stopCapture && this.captureScreenFn && wx.tcUtil.offUserCaptureScreen(this.captureScreenFn)
      }
    }, {
      key: "initVideo",
      value: function(e) {
        var t = this;
        c.compareVersion(wx.getSystemInfoSync().SDKVersion, "2.6.0") < 0 ? t.againSend({
          method: "initVideo",
          data: {
            state: 2,
            msg: "视频广告组件不支持"
          }
        }) : wx.createRewardedVideoAd && (this.windexAd = wx.createRewardedVideoAd({
          adUnitId: e.adUnitId,
          multiton: !0
        }), this.windexAd.onLoad((function() {
          t.againSend({
            method: "initVideo",
            data: {
              state: 1,
              msg: "视频广告初始化成功"
            }
          })
        })), this.windexAd.onError((function(e) {
          t.againSend({
            method: "initVideo",
            data: {
              state: 0,
              msg: "视频广告初始化失败"
            }
          }), c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview流量主异常", e, "小程序webview监控上报", "微信前端js报错")
        })), this.windexAd.onClose((function(e) {
          e && e.isEnded || void 0 === e ? t.againSend({
            method: "toShowAdv",
            data: {
              state: 1,
              msg: "视频广告播放成功"
            }
          }) : t.againSend({
            method: "toShowAdv",
            data: {
              state: 0,
              msg: "视频广告播放失败"
            }
          })
        })))
      }
    }, {
      key: "toShowAdv",
      value: function() {
        var e = this;
        this.windexAd.show().then((function() {})).catch((function() {
          e.windexAd.load().then((function() {
            return e.windexAd.show().then((function() {}))
          })).catch((function(e) {}))
        }))
      }
    }, {
      key: "initScreen",
      value: function(e) {
        var t = this;
        wx.createInterstitialAd && (this.interstitialAd = wx.createInterstitialAd({
          adUnitId: e.adUnitId
        }), this.interstitialAd.onLoad((function() {
          t.againSend({
            method: "initScreen",
            data: {
              state: 1,
              msg: "插屏广告初始化成功"
            }
          })
        })), this.interstitialAd.onError((function(e) {
          t.againSend({
            method: "initScreen",
            data: {
              state: 0,
              msg: "插屏广告初始化失败"
            }
          }), c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview插屏异常", e, "小程序webview监控上报", "微信前端js报错")
        })), this.interstitialAd.onClose((function(e) {
          t.againSend({
            method: "toShowScreen",
            data: {
              state: 1,
              msg: "插屏广告关闭成功"
            }
          })
        })))
      }
    }, {
      key: "toShowScreen",
      value: function() {
        var e = this;
        this.interstitialAd.show().then((function() {})).catch((function(t) {
          e.againSend({
            method: "toShowScreen",
            data: {
              state: 0,
              msg: "插屏广告关闭异常",
              data: t
            }
          }), c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview插屏toShow异常", t, "小程序webview监控上报", "微信前端js报错")
        }))
      }
    }, {
      key: "appCollocation",
      value: function(e) {
        this.againSend({
          method: "appCollocation",
          type: "click",
          data: {
            appIndex: e
          }
        })
      }
    }, {
      key: "needtapMethod",
      value: function(e) {
        this.invoke(e, "needtapMethod", e.id)
      }
    }, {
      key: "phone",
      value: function(e) {
        this.againSend({
          method: "phone",
          data: e
        })
      }
    }, {
      key: "banner",
      value: function(e) {
        this.againSend({
          method: "banner",
          data: e
        })
      }
    }, {
      key: "goWXPayCode",
      value: function(t) {
        var a = t;
        a && wx.openOfflinePayView(e({}, a))
      }
    }, {
      key: "openSubscription",
      value: function(e) {
        var t = this;
        if (2 == p.canSubscribe()) {
          var a = e.tmplIds,
            n = e.account;
          p.Subscription(a, n, "一次性", "按钮").then((function(e) {
            t.againSend({
              method: "subscription",
              data: {
                state: 1,
                msg: "订阅组件调用成功",
                data: e
              }
            })
          })).catch((function(e) {
            t.againSend({
              method: "subscription",
              data: {
                state: 0,
                msg: "订阅组件调用失败",
                data: e
              }
            })
          }))
        } else t.againSend({
          method: "subscription",
          data: {
            state: 2,
            msg: "订阅组件不支持"
          }
        })
      }
    }, {
      key: "onShareAppMessage",
      value: function() {
        this.againSend({
          method: "onShareAppMessage"
        })
      }
    }, {
      key: "showShareImageMenu",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = this,
          n = t.data,
          o = t.webviewId;
        wx.downloadFile({
          url: n.path || n.url,
          success: function(t) {
            wx.showShareImageMenu(e(e({}, n), {}, {
              path: t.tempFilePath,
              success: function(e) {
                a.againSend({
                  webviewId: o,
                  method: "showShareImageMenu",
                  data: {
                    data: e,
                    state: 1,
                    msg: "分享弹窗成功"
                  }
                })
              },
              fail: function(e) {
                a.againSend({
                  webviewId: o,
                  method: "showShareImageMenu",
                  data: {
                    data: e,
                    state: 0,
                    msg: "分享弹窗取消"
                  }
                })
              }
            }))
          }
        })
      }
    }, {
      key: "chooseAddress",
      value: function() {
        var e = this;
        wx.chooseAddress({
          success: function(t) {
            e.againSend({
              method: "chooseAddress",
              data: t
            })
          }
        })
      }
    }, {
      key: "getUserInfo",
      value: function() {
        var e = this;
        d.getUserInfo1((function(t) {
          e.againSend({
            method: "getUserInfo",
            data: t
          })
        }), (function() {
          e.againSend({
            method: "getUserInfo",
            data: null
          })
        }))
      }
    }, {
      key: "getNewUserInfo",
      value: function() {
        var e = this;
        d.getUnionid((function(t, a, n, o) {
          d.getUserInfo1((function(i) {
            var s = {
              unionId: t,
              openId: a,
              memberId: n,
              sectoken: o
            };
            Object.assign(s, i), e.againSend({
              method: "getNewUserInfo",
              data: s
            })
          }), (function() {
            e.againSend({
              method: "getNewUserInfo",
              data: null
            })
          }))
        }))
      }
    }, {
      key: "configcuration",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = this,
          a = e.openHash,
          n = e.src,
          o = e.webviewId;
        t.openHash = a, n && (t.src = decodeURIComponent(n || "")), t.againSend({
          webviewId: o,
          method: "monitor",
          data: {
            data: {},
            state: 1,
            msg: "小程序通信初始化成功"
          }
        })
      }
    }, {
      key: "getAppData",
      value: function() {
        var e, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = t.data,
          n = t.webviewId,
          o = this;
        "[object Array]" == Object.prototype.toString.call(a.key) ? (e = [], a.key.forEach((function(t) {
          var a = wx.tcUtil.get(getApp(), t);
          e.push(a)
        }))) : e = wx.tcUtil.get(getApp(), a.key), JSON.stringify(e || {}).length > 5e3 ? o.againSend({
          webviewId: n,
          method: "getAppData",
          data: {
            data: "",
            state: 0,
            msg: "getApp信息数据过大，请扩大key值再查询"
          }
        }) : o.againSend({
          webviewId: n,
          method: "getAppData",
          data: {
            data: e || "",
            state: 1,
            msg: "getApp信息获取成功"
          }
        })
      }
    }, {
      key: "encryptData",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = t.data,
          n = t.webviewId,
          o = this;
        (0, s.encryptData)(e({}, a)).then((function(e) {
          o.againSend({
            webviewId: n,
            method: "encryptData",
            data: {
              data: e || "",
              state: 1,
              msg: "小程序加密信息获取成功"
            }
          })
        }))
      }
    }, {
      key: "tcAddToDesktop",
      value: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = t.data,
          n = t.webviewId,
          o = this,
          i = "",
          s = function(e, t, a) {
            o.againSend({
              webviewId: n,
              method: "tcAddToDesktop",
              data: {
                data: a || {},
                state: t || 0,
                msg: e || ""
              }
            })
          };
        if (o.isDesktop)
          if (wx.getSystemInfoSync() && "ios" != wx.getSystemInfoSync().platform) s("平台不一致", 0);
          else try {
            wx.tcUtil.addToDesktop(e(e({}, a), {}, {
              fail: function(e) {
                i && clearTimeout(i), s("加桌跳转失败", 0, e)
              }
            })), i = setTimeout((function() {
              s("加桌跳转成功", 1)
            }), 200)
          } catch (t) {
            s("加桌方法异常", 0)
          } else s("配置未开启", 0)
      }
    }, {
      key: "setCaptureScreenConfig",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = e.data,
          a = e.webviewId,
          n = this;
        if (t.imgCaptureScreenUrl) try {
          var o = function() {
            return {
              query: "imgCaptureScreenUrl=".concat(encodeURIComponent(t.imgCaptureScreenUrl || ""), "&homeUrl=").concat(encodeURIComponent(t.homeUrl || ""))
            }
          };
          this.pondInfo.mySelf.onUserCaptureScreen = o, n.againSend({
            webviewId: a,
            method: "setCaptureScreenConfig",
            data: {
              data: {},
              state: 1,
              msg: "设置截屏参数成功"
            }
          })
        } catch (e) {}
      }
    }, {
      key: "onCaptureScreen",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (e.data, e.webviewId),
          a = this;
        this.captureScreenFn = function(e) {
          a.againSend({
            webviewId: t,
            method: "onCaptureScreen",
            data: {
              data: e || {},
              state: 1,
              msg: "监听截屏事件触发"
            }
          })
        }, wx.tcUtil.onUserCaptureScreen(this.captureScreenFn)
      }
    }, {
      key: "offCaptureScreen",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (e.data, e.webviewId),
          a = this;
        this.captureScreenFn && (wx.tcUtil.offUserCaptureScreen(this.captureScreenFn), a.againSend({
          webviewId: t,
          method: "offCaptureScreen",
          data: {
            data: {},
            state: 1,
            msg: "取消监听截屏事件"
          }
        }), this.captureScreenFn = null)
      }
    }, {
      key: "openShare",
      value: function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = this.shareInfo = t,
          n = a.cardInfo,
          o = void 0 === n ? {} : n,
          i = a.imgInfo,
          s = void 0 === i ? {} : i;
        this.pondInfo.mySelf.setData({
          isShareShow: !0,
          cardInfo: o,
          imgInfo: s
        }), setTimeout((function() {
          e.animation21 = wx.createAnimation({
            duration: 300,
            timingFunction: "ease",
            delay: 0
          }), e.animation22 = wx.createAnimation({
            duration: 300,
            timingFunction: "ease",
            delay: 0
          }), e.animation21.translateY(10).step(), e.animation22.opacity(1).step(), e.pondInfo.mySelf.setData({
            animationData21: e.animation21.export(),
            animationData22: e.animation22.export()
          })
        }), 10), c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "打开浮层", "小程序webview监控上报", "公共数据分析")
      }
    }, {
      key: "closeShare",
      value: function() {
        var e = this,
          t = wx.tcUtil.getSystemInfoSync().screenWidth || 375;
        this.animation21.translateY(t / 375 * 175).step(), this.animation22.opacity(0).step(), this.pondInfo.mySelf.setData({
          animationData21: this.animation21.export(),
          animationData22: this.animation22.export()
        }), setTimeout((function() {
          e.pondInfo.mySelf.setData({
            isShareShow: !1
          })
        }), 300), c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "关闭浮层", "小程序webview监控上报", "公共数据分析")
      }
    }, {
      key: "clickShare",
      value: function() {
        c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "点击分享好友", "小程序webview监控上报", "公共数据分析")
      }
    }, {
      key: "_showShareImageMenu2",
      value: function() {
        var t = this.shareInfo.imgInfo || {};
        wx.showLoading({
          title: "加载中..."
        }), wx.downloadFile({
          url: t.path || t.url,
          success: function(a) {
            wx.showShareImageMenu(e(e({}, t), {}, {
              path: a.tempFilePath,
              success: function(e) {
                c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "分享图片成功^".concat(JSON.stringify(e)), "小程序webview监控上报", "公共数据分析")
              },
              fail: function(e) {
                c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "分享图片取消^".concat(JSON.stringify(e)), "小程序webview监控上报", "公共数据分析")
              }
            }))
          },
          fail: function(e) {
            setTimeout((function() {
              wx.showToast({
                title: "图片下载失败，请稍后再试~",
                icon: "none"
              })
            }), 10);
            try {
              c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "图片下载异常^".concat(t.path || t.url, "^").concat(JSON.stringify(e)), "小程序webview监控上报", "公共数据分析")
            } catch (e) {}
          },
          complete: function(e) {
            wx.hideLoading()
          }
        }), c.ev(wx.tcCommon.getCurrentPageUrlWithArgs(), 2e3, "webview原生分享", "点击分享图片", "小程序webview监控上报", "公共数据分析")
      }
    }, {
      key: "navigateToMiniProgram",
      value: function(e) {
        var t = this;
        c.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^曝光^appid:".concat(e.appId, "^页面路径:").concat(e.path, "^"), "微信同程入口-首页-小程序", "公共"), wx.navigateToMiniProgram({
          appId: e.appId,
          path: e.path,
          extraData: e.extraData || {},
          envVersion: e.envVersion || "",
          success: function(a) {
            t.againSend({
              method: "appCollocation",
              data: {
                type: "success",
                state: 1,
                msg: "小程序跳转成功"
              }
            }), console.log("打开成功:", a), c.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^允许^appid:".concat(e.appId, "^页面路径:").concat(e.path, "^"), "微信同程入口-首页-小程序", "公共")
          },
          fail: function(a) {
            console.log("打开失败:", a), t.againSend({
              method: "appCollocation",
              data: {
                type: "fail",
                state: 0,
                msg: "小程序跳转失败"
              }
            }), a && a.errMsg && a.errMsg.endsWith("cancel") ? (console.log("用户点击了取消"), c.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^取消^appid:".concat(e.appId, "^页面路径:").concat(e.path, "^"), "微信同程入口-首页-小程序", "公共")) : c.ev("page/home/webview/webview", 2e3, "打开第3方小程序确认弹框", "^失败^appid:".concat(e.appId, "^页面路径:").concat(e.path, "^"), "微信同程入口-首页-小程序", "公共")
          }
        })
      }
    }, {
      key: "againSend",
      value: function(e) {
        var t = [{
            toUserId: "".concat(this.pondInfo.identification, "_h5"),
            contentText: {
              feedback: e.feedback,
              method: e.method,
              webviewId: e.webviewId || "",
              data: e.data || "",
              type: e.type || ""
            }
          }],
          a = null;
        this.pondInfo.newWay && (a = {
          route: "new",
          message: [{
            toUserId: "".concat(this.pondInfo.identification, "_h5"),
            contentText: {
              feedback: e.feedback,
              method: e.method,
              webviewId: e.webviewId || "",
              data: e.data || "",
              type: e.type || ""
            }
          }]
        }), this.send(JSON.stringify(a || t)), this.hashSend(t), this.feedbackTimer && clearTimeout(this.feedbackTimer)
      }
    }, {
      key: "isConnect",
      value: function() {
        return !!this.ws
      }
    }]), f
  }();
module.exports = w;