var e = require("../../../@babel/runtime/helpers/objectSpread2");
require("../../../@babel/runtime/helpers/Objectvalues");
var t = require("../../../@babel/runtime/helpers/typeof");
require("../../../@babel/runtime/helpers/Arrayincludes");
var a = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../home/index/store/index"),
  n = getApp(),
  s = "../../../util/",
  c = require(s + "util.js"),
  r = require(s + "common.js"),
  l = require(s + "location.js"),
  h = (require(s + "api.js"), require(s + "userInfo.js")),
  u = "page/common/search/search",
  d = (require("../../../util/regenerator-runtime.js"), require("./webSocket.js"));

function f(e) {
  var t = {};
  return "?" === e[0] && (e = e.slice(1)), e.split("&").forEach((function(e) {
    var a = e.split("=");
    t[a[0]] = a[1]
  })), t
}
var p, g = {
    wgs84: "WGS84",
    gcj02: "GCJ02",
    bd09: "BD09"
  },
  m = "idle",
  T = "network-error",
  w = "recognizing",
  b = "cancel",
  v = "error",
  D = "timeout";
Page({
  data: {
    loadingShow: !0,
    totalNavHeight: n.globalData.totalNavHeight,
    showInput: !0,
    canNavApp: wx.canIUse && wx.canIUse("navigator.target"),
    placeholder: "搜索交通/酒店/景点等",
    searchInputValue: "",
    historyList: [],
    recommendList: [],
    guessList: [],
    searchData: !1,
    focus: !1,
    isOpen: !1,
    hideGuess: !1,
    guessOpenBtn: !1,
    billboardOpenBtn: !1,
    billboardList: [],
    isShowLuckyKey: !1,
    newBillboardHeight: "",
    isRecommendAB: "A",
    isGuessTab: 0,
    selectTabId: "tab_0",
    showedVideos: [],
    playingVideos: [],
    showGuessVideos: !1,
    hotListDefaultShow: !1,
    isVoiceShow: !1,
    guessListLoaded: !1,
    billboardListLoaded: !1,
    cameraAbTest: "",
    abroadHotelPriceAbTest: "",
    abroadHotelPriceMap: {},
    abroadHotelPricePreType: "",
    aiOneLine: {
      show: !1,
      text: "",
      textAniName: ""
    },
    locationEnabled: !1,
    topLocalTipShow: !1,
    topLocalTipHideAnimate: !1,
    topLocalTipType: "",
    showCameraText: !1,
    inputLoading: !1,
    inputLoadingAbTest: "Z",
    aiSearchSwitch: !1,
    aiSearchSwitchAbTest: "Z",
    microphonePermission: null,
    keyboardHeight: 0,
    keyboardHeightNotFixed: !1,
    showVoiceSearchBtn: !1,
    showVoiceAccessoryWrap: !1,
    showVoiceInputBox: !1,
    voiceInputBoxStatus: "",
    commentTxt: "",
    recorderStarted: !1,
    commentTxtScrollTop: 0,
    voiceSearchLoading: !1,
    showToast: !1,
    toastText: ""
  },
  hideTips: function() {},
  navigateToDeal: function(e) {
    /^\/page\/hotel\//gi.test(e) ? wx.elong_api.navigateTo({
      url: e,
      fail: function(e) {
        console.log("[navigateToDeal] err >>>", e)
      }
    }) : wx.navigateTo({
      url: e,
      fail: function(e) {
        console.log("[navigateToDeal] err >>>", e)
      }
    })
  },
  selfData: {
    pagehide: !1,
    locationInfo: {},
    abTest: "Z",
    defaultInfo: {},
    customType: "",
    isCustom: !1,
    key: "common.search.history",
    specialConfig: ["特价酒店", "特价民宿", "附近的酒店"],
    personalsearch: !!n.globalData.diyIsClosed,
    aiRobotSwitch: 0,
    hotelInDate: "",
    hotelOutDate: "",
    localAbTest: "",
    appGeoStatus: !0,
    aiAnswerValue: "",
    timerMap: {},
    jumpLocked: !1,
    autoJump: !1,
    sessionToken: "",
    mode: "ws",
    recorderManager: null,
    stopRecorder: !1,
    speechSocket: null,
    wsReady: !1,
    wsError: !1,
    wsPreBuffer: [],
    lastPartialText: "",
    pressVoiceSearchBtnDuration: 0,
    asrEnded: !1,
    waitingForRecognition: !1,
    voiceSearchJumped: !1
  },
  onLoad: (p = o(a().mark((function e(t) {
    var i, s, c, l, h, d, f = this;
    return a().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return this.noNetwork(), this.setAbroadHotelPricePreType(), this.onShowVoiceSearchBtn(), this.selfData.homeTabId = t.tabid, this.selfData.customType = t.customType, null == t.tabid && this.getHomeTab(), this.selfData.personalsearch = !!n.globalData.diyIsClosed, this.selfData.hotelInDate = t.hotelInDate || "", this.selfData.hotelOutDate = t.hotelOutDate || "", e.prev = 1, e.next = 4, this.getAiSearchSwitchAbTest();
        case 4:
          "A" === (h = e.sent) && r.ev(u, 2e3, "/sbox/aisousuo/show", "|*|k:".concat(this.data.searchInputValue, "|*|locCId:").concat((null === (i = this.selfData.locationInfo) || void 0 === i ? void 0 : i.Id) || ((null === (s = this.selfData.locationInfo) || void 0 === s ? void 0 : s.TcLocation) || {}).id || "", "|*|lon:").concat((null === (c = this.selfData.locationInfo) || void 0 === c ? void 0 : c.longitude) || "", "|*|lat:").concat((null === (l = this.selfData.locationInfo) || void 0 === l ? void 0 : l.latitude) || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|caller:miniapp|*|"), "search", "13"), this.setData({
            aiSearchSwitchAbTest: h || "Z"
          }), e.next = 11;
          break;
        case 8:
          e.prev = 8, e.t0 = e.catch(1), console.log("[onload] [aiSearchSwitchAbTest] 获取AI搜索开关AB测试失败 >>>", e.t0);
        case 11:
          return e.prev = 11, e.next = 14, this.getInputLoadingAbTest();
        case 14:
          d = e.sent, console.log("[onload] [inputLoadingAbTest] >>> ", d), this.setData({
            inputLoadingAbTest: d || "Z"
          }), e.next = 21;
          break;
        case 18:
          e.prev = 18, e.t1 = e.catch(11), console.log("[onload] [inputLoadingAbTest] 获取输入框加载AB测试失败 >>>", e.t1);
        case 21:
          t.txt ? (this.setData({
            placeholder: t.txt
          }), this.selfData.defaultInfo = {
            title: t.txt,
            tag: t.tag,
            globalShowTag: t.globalShowTag,
            pjId: t.pjId,
            miniappRedirectEntity: {
              redirectUrl: decodeURIComponent(t.url),
              miniappRedirectType: t.type
            }
          }, console.log("[onload] [this.selfData.defaultInfo] >>> ", this.selfData.defaultInfo), r.ev(u, 2e3, "/jump/show/search", t.globalShowTag || "", "search", "13", "", "", "", "", "", "", "", !0)) : console.log("[onload] options.txt 为空 >>> "), this.setData({
            renderer: this.renderer
          }), this.renderByCacheData(), this.getTopLocalTipAbTesting().then((function(e) {
            var t;
            f.selfData.localAbTest = e || "", wx.getSetting({
              success: (t = o(a().mark((function e(t) {
                var i, n, s, c;
                return a().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      if (console.log("[onLoad] [getSetting] 获取设置成功 >>>", t), i = t.authSetting && t.authSetting["scope.userLocation"], n = {}, s = function() {
                          var e = o(a().mark((function e() {
                            return a().wrap((function(e) {
                              for (;;) switch (e.prev = e.next) {
                                case 0:
                                  if (0 != f.selfData.homeTabId) {
                                    e.next = 4;
                                    break
                                  }
                                  console.log("火车票不需要定位 >>>"), f.init({}), f.setData({
                                    focus: !0
                                  }), e.next = 8;
                                  break;
                                case 4:
                                  return e.next = 6, f.getLocationInfoV2();
                                case 6:
                                  n = e.sent, f.init(n || {});
                                case 8:
                                case "end":
                                  return e.stop()
                              }
                            }), e)
                          })));
                          return function() {
                            return e.apply(this, arguments)
                          }
                        }(), c = function() {
                          f.init({}), f.setData({
                            focus: !0
                          }), f.showTopLocalTip()
                        }, !["A", "B"].includes(f.selfData.localAbTest)) {
                        e.next = 19;
                        break
                      }
                      if (console.log("进入AB测试 >>>> ", f.selfData.localAbTest, "isLocationAuthorized >>>> ", i), void 0 === i ? f.setData({
                          topLocalTipType: "0"
                        }) : !1 === i ? f.setData({
                          topLocalTipType: "1"
                        }) : f.setData({
                          topLocalTipType: ""
                        }), !i) {
                        e.next = 15;
                        break
                      }
                      return console.log("ab测试，已授权 >>>> "), e.next = 11, f.getLocationInfoV2();
                    case 11:
                      n = e.sent, e.t1 = n && n.latitude && n.longitude ? (f.init(n), f.setData({
                        focus: !0
                      })) : (f.selfData.appGeoStatus = !1, c()), e.next = 16;
                      break;
                    case 15:
                      e.t1 = "A" === f.selfData.localAbTest && void 0 === i ? (console.log("ab测试A组，未授权过定位 >>>> "), s()) : "A" === f.selfData.localAbTest && !1 === i ? (console.log("ab测试A组，拒绝过授权 >>>> "), c()) : "B" !== f.selfData.localAbTest || void 0 !== i && !1 !== i ? (console.log("ab测试，其他情况 >>>> "), s()) : (console.log("ab测试B组，未授权过或拒绝过授权 >>>> "), c());
                    case 16:
                      e.t0 = void e.t1, e.next = 30;
                      break;
                    case 19:
                      if (!i) {
                        e.next = 28;
                        break
                      }
                      return console.log("未命中A或B, 已授权定位 >>>> ", f.selfData.localAbTest), e.next = 23, f.getLocationInfoV2();
                    case 23:
                      n = e.sent, f.init(n || {}), e.t2 = void f.setData({
                        focus: !0
                      }), e.next = 29;
                      break;
                    case 28:
                      e.t2 = (console.log("未命中A或B, 未授权过或拒绝过授权 >>>> ", f.selfData.localAbTest), void s());
                    case 29:
                      e.t0 = e.t2;
                    case 30:
                      return e.abrupt("return", e.t0);
                    case 31:
                    case "end":
                      return e.stop()
                  }
                }), e)
              }))), function(e) {
                return t.apply(this, arguments)
              }),
              fail: function(e) {
                console.log("[onLoad] [getSetting] 获取设置失败 >>>", e), f.getLocationInfoV2().then((function(e) {
                  f.init(e || {}), f.setData({
                    focus: !0
                  })
                }))
              }
            })
          })), this.postCookie(), this.needShowCameraText(), r.page(u, 2e3);
        case 23:
        case "end":
          return e.stop()
      }
    }), e, this, [
      [1, 8],
      [11, 18]
    ])
  }))), function(e) {
    return p.apply(this, arguments)
  }),
  init: function(e) {
    this.getHistory(), this.setData({
      showGuessVideos: !1
    }), this.getRecommendCity(e || {}), this.getGuess(), this.getBillboard(), this.getCameraAbTest()
  },
  cookieToJson: function(e) {
    var t = e.split(";"),
      a = {};
    return t.forEach((function(e) {
      var t = e.split("=");
      a[(t[0] || "").trim()] = (t[1] || "").trim()
    })), a
  },
  postCookie: function() {
    var e = wx.elong_api.getAllCookie() || "";
    e = this.cookieToJson(e), c.requestData({
      url: "https://wx.17u.cn/aimiddlelayer/transmit/isugcache",
      data: e,
      method: "POST",
      success: function(e) {
        console.log(e)
      }
    }), i.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/search/memberinfo",
      data: {
        unionId: wx.getStorageSync("tongcheng.unionid"),
        elCookie: this.getHotelAllCookie(),
        thirdGroupInfo: this.getHotelCookie()
      },
      method: "POST",
      success: function(e) {
        console.log(e)
      }
    })
  },
  getInputLoadingAbTest: function() {
    return new Promise((function(e) {
      var t = "20260428_loading";
      h.getAbTesting([t], (function(a) {
        var o = a[t] || "Z";
        e(o)
      }))
    }))
  },
  getRecords: function(e) {},
  customHistory: function() {
    var e = this,
      t = wx.getStorageSync("common.search.history.".concat(this.selfData.customType)) || [];
    this.setData({
      historyList: t
    }), this.setData({
      loadingShow: !1
    }), wx.nextTick && wx.nextTick((function() {
      e.getPos()
    })), !wx.nextTick && setTimeout((function() {
      e.getPos()
    }), 500)
  },
  getHistory: function() {
    var e = this;
    !this.selfData.openid && (this.selfData.openid = wx.getStorageSync("tongcheng.openid")), !this.selfData.memberid && (this.selfData.memberid = wx.getStorageSync("tongcheng.memberid1")), !this.selfData.unionid && (this.selfData.unionid = wx.getStorageSync("tongcheng.unionid"));
    var t = this.selfData.locationInfo || {};
    i.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/search/searchallhistory",
      canDomainDemotion: !0,
      method: "POST",
      timeout: 4e3,
      data: {
        tabId: this.selfData.homeTabId,
        deviceId: "",
        locationCity: t.Id || (t.TcLocation || {}).id || "",
        lat: t.latitude || "",
        lon: t.longitude || "",
        coordType: g[t.locType] || "",
        xcxVersion: n.appVersion,
        lastTime: wx.getStorageSync("common.search.history.delete") || 0,
        os: wx.getSystemInfoSync().system,
        openId: this.selfData.openid,
        memberId: this.selfData.memberid,
        unionId: this.selfData.unionid,
        personalSearch: this.selfData.personalsearch || !1
      },
      success: function(t) {
        var a = (t = (t.data || {}).Data || {}).records || [];
        if (a.length) {
          var o = wx.getStorageSync("common.search.history") || [];
          a.forEach((function(e, t) {
            1 != e.type && (a[t].miniappRedirectEntity = {
              redirectUrl: e.url,
              miniappRedirectType: e.miniappRedirectType
            }), o.forEach((function(i, n) {
              e.title == i.title && (i.type = e.type, a[t] = i, o.splice(n, 1))
            }))
          })), e.setData({
            historyList: a
          }), console.log("[historyList] 接口数据渲染 >>>>");
          try {
            wx.setStorage({
              key: "common.search.historyList.homeTabId_".concat(e.selfData.homeTabId),
              data: a
            })
          } catch (t) {
            console.log("缓存历史记录失败 >>>", t)
          }
        }
        r.ev(u, 2e3, "/sbox/show/history", t.showTag || "", "search", "13")
      },
      fail: function(e) {},
      complete: function(t) {
        e.setData({
          loadingShow: !1
        }), wx.nextTick && wx.nextTick((function() {
          e.getPos()
        })), !wx.nextTick && setTimeout((function() {
          e.getPos()
        }), 500)
      }
    })
  },
  getGuess: function() {
    var e = this;
    !this.selfData.openid && (this.selfData.openid = wx.getStorageSync("tongcheng.openid")), !this.selfData.memberid && (this.selfData.memberid = wx.getStorageSync("tongcheng.memberid1")), !this.selfData.unionid && (this.selfData.unionid = wx.getStorageSync("tongcheng.unionid"));
    var t = this.selfData.locationInfo || {};
    i.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/search/searchguess",
      canDomainDemotion: !0,
      method: "POST",
      timeout: 4e3,
      data: {
        tabId: this.selfData.homeTabId,
        deviceId: "",
        locationCity: t.Id || (t.TcLocation || {}).id || "",
        lat: t.latitude || "",
        lon: t.longitude || "",
        coordType: g[t.locType] || "",
        xcxVersion: n.appVersion,
        openId: this.selfData.openid,
        unionId: this.selfData.unionid,
        abTest: this.data.isRecommendAB,
        personalSearch: this.selfData.personalsearch || !1,
        thirdGroupInfo: this.getHotelCookie()
      },
      success: function(t) {
        var a = wx.tcUtil.get(t, "data.Data.records", []);
        if (a.length >= 6) {
          var o = "train" == a[0].business || "flight" == a[0].business || "bus" == a[0].business,
            i = o ? 128 : e.data.showGuessVideos ? 262 : 192,
            n = o ? Math.round(a.length / 2) : a.length,
            s = e.data.newBillboardHeight > n * i ? e.data.newBillboardHeight : n * i,
            c = e.data.isGuessTab;
          e.data.billboardList.length && e.data.hotListDefaultShow && (c += 1), e.setData({
            guessList: a,
            newBillboardHeight: s,
            isGuessTab: c,
            guessListLoaded: !0
          });
          var r = wx.tcUtil.get(t, "data.Data.dataPoints.showTag", "");
          e.guessShowTag = r, e.getMartAll(), console.log("[guessList] 接口数据渲染 >>>>");
          try {
            wx.setStorage({
              key: "common.search.guessList.homeTabId_".concat(e.selfData.homeTabId),
              data: {
                guessList: a,
                newBillboardHeight: s,
                isGuessTab: c,
                guessListLoaded: !0,
                showTag: r
              }
            })
          } catch (t) {
            console.log("缓存猜你喜欢失败 >>>", t)
          }
        } else {
          console.log("[guessList] 数据不足6条，不展示 >>>>"), e.setData({
            guessListLoaded: !0
          });
          try {
            wx.setStorage({
              key: "common.search.guessList.homeTabId_".concat(e.selfData.homeTabId),
              data: {
                guessListLoaded: !0
              }
            })
          } catch (t) {
            console.log("缓存猜你喜欢失败 >>>", t)
          }
        }
      },
      fail: function(e) {},
      complete: function(e) {}
    })
  },
  getHotelCookie: function() {
    var e = "";
    try {
      e = wx.tn.getShadowInstance().$api.getEStorage("THIRD_GROUP_INFO") || ""
    } catch (e) {}
    return "object" == t(e) ? JSON.stringify(e) : e
  },
  getHotelAllCookie: function() {
    var e = "";
    try {
      e = wx.tn.getShadowInstance().$api.getAllCookie() || ""
    } catch (e) {}
    return "object" == t(e) ? JSON.stringify(e) : e
  },
  getBillboard: function() {
    var e = this;
    !this.selfData.openid && (this.selfData.openid = wx.getStorageSync("tongcheng.openid")), !this.selfData.memberid && (this.selfData.memberid = wx.getStorageSync("tongcheng.memberid1")), !this.selfData.unionid && (this.selfData.unionid = wx.getStorageSync("tongcheng.unionid"));
    var t = this.selfData.locationInfo || {};
    i.commonVm.requestData({
      url: "https://wx.17u.cn/homemarketapi/search/searchhotlist",
      canDomainDemotion: !0,
      method: "POST",
      timeout: 4e3,
      data: {
        tabId: this.selfData.homeTabId,
        locationCity: t.Id || (t.TcLocation || {}).id || "",
        lat: t.latitude || "",
        lon: t.longitude || "",
        coordType: g[t.locType] || "",
        xcxVersion: n.appVersion,
        openId: this.selfData.openid,
        unionId: this.selfData.unionid,
        abTest: this.data.isRecommendAB,
        personalSearch: this.selfData.personalsearch || !1,
        thirdGroupInfo: this.getHotelCookie()
      },
      success: function(t) {
        var a = wx.tcUtil.get(t, "data.Data.hotList", []);
        if (a.length > 0) {
          var o = e.data.newBillboardHeight > 122 * a[0].records.length ? e.data.newBillboardHeight : 122 * a[0].records.length + 140;
          console.log("榜单数据", a);
          var i = 0,
            n = !1;
          a.forEach((function(t, a) {
            t.defaultShow && (n = !0, i = e.data.guessList.length ? a + 1 : a)
          })), e.setData({
            billboardList: a,
            newBillboardHeight: o,
            hotListDefaultShow: n,
            isGuessTab: i,
            billboardListLoaded: !0
          });
          var s = wx.tcUtil.get(t, "data.Data.tag", "");
          e.billboardShowTag = s, e.getMartAll(), console.log("[billboardList] 接口数据渲染 >>>>");
          try {
            wx.setStorage({
              key: "common.search.billboardList.homeTabId_".concat(e.selfData.homeTabId),
              data: {
                billboardList: a,
                newBillboardHeight: o,
                hotListDefaultShow: n,
                isGuessTab: i,
                billboardListLoaded: !0,
                showTag: s
              }
            })
          } catch (t) {
            console.log("缓存榜单数据失败 >>>", t)
          }
        } else {
          e.setData({
            billboardListLoaded: !0
          });
          try {
            wx.setStorage({
              key: "common.search.billboardList.homeTabId_".concat(e.selfData.homeTabId),
              data: {
                billboardListLoaded: !0
              }
            })
          } catch (t) {
            console.log("缓存榜单数据失败 >>>", t)
          }
        }
      },
      fail: function(e) {},
      complete: function(e) {}
    })
  },
  getMartAll: function() {
    var e = this;
    wx.nextTick((function() {
      if (e.data.guessList.length > 0 && e.data.billboardList.length > 0 || e.data.billboardList.length > 1)
        if (e.data.guessList.length && e.data.isGuessTab >= 1 || !e.data.guessList.length && e.data.isGuessTab >= 0) {
          var t = e.data.guessList.length ? e.data.isGuessTab - 1 : e.data.isGuessTab;
          r.ev(u, 2e3, "/sbox/recommend/tab", e.data.billboardList[t].tag || "", "search", "13")
        } else r.ev(u, 2e3, "/sbox/recommend/tab", e.guessShowTag || "", "search", "13");
      e.getMartTimer && clearTimeout(e.getMartTimer), e.getMartTimer = setTimeout((function() {
        if (e.data.guessList.length > 0 && (0 == e.data.billboardList.length || e.data.billboardList.length > 0 && 0 == e.data.isGuessTab) && r.ev(u, 2e3, "/sbox/guess/show", e.guessShowTag || "", "search", "13"), e.data.billboardList.length > 0) {
          var t = e.data.isGuessTab;
          if (0 == e.data.guessList.length || e.data.guessList.length > 0 && e.data.isGuessTab >= 1) {
            e.data.guessList.length > 0 && (t -= 1), r.ev(u, 2e3, "/sbox/hotlist/show", wx.tcUtil.get(e.data.billboardList, "[".concat(t, "].tag"), "") || "", "search", "13");
            var a = wx.tcUtil.get(e.data.billboardList, "[".concat(t, "].redirect.tag"), "");
            wx.tcUtil.get(e.data.billboardList, "[".concat(t, "].redirect.redirectUrl"), "") && r.ev(u, 2e3, "/sbox/hotlist/moreshow", a, "search", "13")
          }
        }
      }), 700)
    }))
  },
  checkTab: function(e) {
    console.log(e.currentTarget.dataset);
    var t = this.data.isGuessTab,
      a = e.currentTarget.dataset || {};
    a && (t = 1 * a.index), this.martCallBack(t)
  },
  swiperSearchChange: function(e) {
    var t = 1 * e.detail.current;
    "touch" == e.detail.source && this.martCallBack(t)
  },
  martCallBack: function(e) {
    var t = e;
    this.setData({
      selectTabId: "tab_".concat(t),
      isGuessTab: Number(e || 0)
    });
    var a = e;
    this.data.guessList.length && (a -= 1);
    var o = this.guessShowTag,
      i = wx.tcUtil.get(this.data.billboardList, "[".concat(a, "].tag"), ""),
      n = 0 == e && this.data.guessList.length ? o : i;
    if (r.ev(u, 2e3, "/sbox/recommend/tabclick", n || "", "search", "13"), 0 == e && this.data.guessList.length) r.ev(u, 2e3, "/sbox/guess/show", this.guessShowTag || "", "search", "13");
    else {
      r.ev(u, 2e3, "/sbox/hotlist/show", n || "", "search", "13");
      var s = wx.tcUtil.get(this.data.billboardList, "[".concat(a, "].redirect.tag"), "");
      wx.tcUtil.get(this.data.billboardList, "[".concat(a, "].redirect.redirectUrl"), "") && r.ev(u, 2e3, "/sbox/hotlist/moreshow", s, "search", "13")
    }
  },
  openList: function() {
    this.setData({
      isOpen: !this.data.isOpen
    }), r.ev(u, 2e3, "/sbox/button/history", "|*|locCId:".concat(this.selfData.locationInfo.Id || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|plat:5|*|"), "search", "13")
  },
  onReady: function() {},
  onShow: function() {
    var e = this;
    this.selfData.pagehide && (this.selfData.pagehide = !1, this.getPos()), this.selfData.voiceSearchJumped && (this.selfData.voiceSearchJumped = !1, setTimeout((function() {
      wx.nextTick((function() {
        e.setData({
          focus: !0
        })
      }))
    }), 300))
  },
  onHide: function() {
    this.selfData.pagehide = !0, this.hideVoiceSearchBtn(), this.clearAllOfVoiceSearch()
  },
  getHomeTab: function() {
    var e = wx.getStorageSync("home-lasttab") || 0;
    if (1 == e) {
      var t = wx.getStorageSync("home-flightActive") || 0;
      1 == t && (e = 5), 2 == t && (e = 23)
    } else if (2 == e) {
      var a = wx.getStorageSync("home-busActive") || 0;
      1 == a && (e = 4), 2 == a && (e = 22)
    } else if (3 == e) {
      var o = wx.getStorageSync("home-hotelActive") || 0;
      1 == o && (e = 6), 2 == o && (e = 7)
    }
    this.selfData.homeTabId = e
  },
  onUnload: function() {
    this.hotelPriceTimer && clearTimeout(this.hotelPriceTimer), this.aiOneLineInitTimer && clearTimeout(this.aiOneLineInitTimer), this.topLocalTipTimer && clearTimeout(this.topLocalTipTimer), this.openSettingLockedTimer && clearTimeout(this.openSettingLockedTimer), this.userLocTimer && clearTimeout(this.userLocTimer), this.cameraTextTimer && clearTimeout(this.cameraTextTimer), this.clearWebSocket(), this.clearAllOfVoiceSearch(), this.khTimer && clearTimeout(this.khTimer), wx.offKeyboardHeightChange && wx.offKeyboardHeightChange(), Object.values(this.selfData.timerMap).forEach((function(e) {
      e && clearTimeout(e)
    })), r.ev(u, 2e3, "/sbox/inputAndDoNothing", "|*|k:".concat(this.data.searchInputValue || "", "|*|locCId:").concat(this.selfData.locationInfo.Id || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|plat:5|*|"), "search", "13")
  },
  noNetwork: function() {
    var e = this;
    wx.getNetworkType({
      success: function(t) {
        "none" == t.networkType && e.setData({
          showNoNetwork: !0
        })
      }
    }), wx.onNetworkStatusChange && wx.onNetworkStatusChange((function(t) {
      t.isConnected ? (e.setData({
        showNoNetwork: !1
      }), !e.data.recommendList.length && e.getRecommendCity(e.selfData.locationInfo)) : e.setData({
        showNoNetwork: !0
      })
    }))
  },
  showGif: function(e) {
    var t = this;
    return new Promise((function(a, o) {
      t.setData({
        showGifImg: !0,
        gifImgPath: e.gifPath
      }), setTimeout((function() {
        t.setData({
          showGifImg: !1,
          gifImgPath: ""
        }), a && a()
      }), 3e3)
    }))
  },
  searchHandler: function(t) {
    var i = this;
    return o(a().mark((function o() {
      var s, c, l, h, d, p, g, m, T, w, b, v, D, S, x, y;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (s = t.currentTarget.dataset, c = {}, "search" == s.from ? (c = i.selfData.searchData[s.sort], l = 8 == c.type ? "/sbox/ac/clickmore" : "/sbox/ac/click", h = "", 1 != c.recheckPrice && 2 != c.recheckPrice || (d = "resourceId_".concat(c.resourceId), (p = i.data.abroadHotelPriceMap[d]) && (h = "".concat(c.tag ? "" : "|*|", "price:").concat(p, "|*|reqSequence:1|*|"))), r.ev(u, 2e3, l, (c.tag || "") + h, "search", "13", "", "", "", "", "", "", "", !0)) : "history" == s.from ? (c = i.data.historyList[s.sort], r.ev(u, 2e3, "/sbox/k/history", c.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : "correction" == s.from ? ((c = s.info).title = c.correctSuggestWord, r.ev(u, 2e3, "/sbox/correction/click", c.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : "recommend" == s.from ? (c = i.data.recommendList[s.sort], r.ev(u, 2e3, "/sbox/find/click", c.tag || "", "search", "13", "", "", "", "", "", "", "", !0), c = e(e({}, c), {}, {
                miniappRedirectEntity: {
                  redirectUrl: c.jumpUrl || c.url,
                  miniappRedirectType: c.jumpType || c.miniappRedirectType
                }
              })) : "business" == s.from ? ((c = s.info).title = c.clickTitle, r.ev(u, 2e3, "/sbox/ac/click", c.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : "searchbtn" == s.from ? c = s.info : "guess" == s.from ? (c = s.info, c = e(e({}, c), {}, {
                miniappRedirectEntity: {
                  redirectUrl: c.jumpUrl,
                  miniappRedirectType: c.jumpType
                }
              }), g = "/sbox/guess/click", "traffic" == s.type && (g = "/sbox/find/click"), r.ev(u, 2e3, g, c.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : "help" == s.from ? (c = s.info, c = e(e({}, c), {}, {
                miniappRedirectEntity: {
                  redirectUrl: c.jumpUrl,
                  miniappRedirectType: c.jumpType
                }
              }), "/sbox/top/click", r.ev(u, 2e3, "/sbox/top/click", c.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : "billboard" == s.from && s.info.redirect && (c = s.info, c = e(e({}, c), {}, {
                miniappRedirectEntity: {
                  redirectUrl: c.redirect.redirectUrl,
                  miniappRedirectType: c.redirect.miniappRedirectType
                }
              }), m = "/sbox/hotlist/click", T = c.tag, "menu" == s.type && (m = "/sbox/hotlist/moreclick", T = c.redirect.tag || ""), r.ev(u, 2e3, m, T || "", "search", "13", "", "", "", "", "", "", "", !0)), c.title && "0" != c.total && 5 != c.type && 8 != c.type && 6 != c.type && ("appletdefalut" != c.pjId || c.miniappRedirectEntity && c.miniappRedirectEntity.redirectUrl) && "correction" != s.from && i.setHistory(c), console.log("[searchHandler] [info] >>> ", c), !c.miniappRedirectEntity || !c.miniappRedirectEntity.redirectUrl) {
              a.next = 15;
              break
            }
            if (a.t0 = 7 == c.type, !a.t0) {
              a.next = 7;
              break
            }
            return a.next = 7, i.showGif(c);
          case 7:
            if ("nativ" != c.miniappRedirectEntity.miniappRedirectType) {
              a.next = 12;
              break
            }
            w = new RegExp("^/page/home/index/index+", "i"), b = new RegExp("^/page/home/mall/mall+", "i"), v = new RegExp("^/page/home/order/order+", "i"), D = new RegExp("^/page/home/myinfonew/myinfonew+", "i"), S = c.miniappRedirectEntity.redirectUrl, w.test(S) || b.test(S) || v.test(S) || D.test(S) ? (w.test(S) && (x = S.split("?")[1]) && (n.globalData.homeOptions = f(x)), wx.switchTab({
              url: S
            })) : S.indexOf("page/home/shadow/index") > 0 ? wx.reLaunch({
              url: S
            }) : i.navigateToDeal(S), a.next = 13;
            break;
          case 12:
            "h5" == c.miniappRedirectEntity.miniappRedirectType ? (y = c.miniappRedirectEntity.needwrap ? "&needwrap=1" : "", wx.navigateTo({
              url: "/page/home/webview/webview?src=" + encodeURIComponent(c.miniappRedirectEntity.redirectUrl) + y
            })) : "otherminiapp" != c.miniappRedirectEntity.miniappRedirectType || i.data.canNavApp || wx.navigateToMiniProgram({
              appId: c.miniappRedirectEntity.appId,
              path: c.miniappRedirectEntity.redirectUrl
            });
          case 13:
            a.next = 22;
            break;
          case 15:
            if (!c.wordPromotionEntity || ("search" != s.from || "9" != c.type) && "searchbtn" != s.from) {
              a.next = 21;
              break
            }
            if (2 != wx.tcUtil.get(c, "wordPromotionEntity.status", "")) {
              a.next = 18;
              break
            }
            return a.abrupt("return", void i.showToastMethod({
              icon: "none",
              title: "来晚了一步，福利被抢光了~"
            }));
          case 18:
            i.setData({
              isShowLuckyKey: !0,
              luckyData: {
                price: c.wordPromotionEntity.limit_price,
                title: c.wordPromotionEntity.name,
                desc: c.wordPromotionEntity.limit_date,
                code: c.wordPromotionEntity.code
              }
            }), a.next = 22;
            break;
          case 21:
            !c.title || "history" != s.from && "correction" != s.from || (i.setData({
              inputLoading: "A" !== i.data.inputLoadingAbTest,
              focus: !0,
              searchInputValue: c.title,
              correctEntity: "",
              searchData: !1,
              showedVideos: [],
              playingVideos: []
            }), i.getSearchData(c.title, !("correction" == s.from)));
          case 22:
          case "end":
            return a.stop()
        }
      }), o)
    })))()
  },
  inputFocus: function() {},
  inputBlur: function() {
    this.setData({
      focus: !1,
      bottomHeight: "",
      showAIHelp: !1
    })
  },
  clickInput: function() {},
  searchBtn: function() {
    var e = this;
    if (this.data.aiSearchSwitch && this.data.searchInputValue) return r.ev(u, 2e3, "/sbox/k", "|*|k:".concat(this.data.searchInputValue, "|*|locCId:").concat(this.selfData.locationInfo.Id || (this.selfData.locationInfo.TcLocation || {}).id || "", "|*|lon:").concat(this.selfData.locationInfo.longitude || "", "|*|lat:").concat(this.selfData.locationInfo.latitude || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|upf:1|*|caller:miniapp|*|"), "search", "13"), void this.goAiSearch();
    if (this.data.aiOneLine.show) return r.ev(u, 2e3, "/sbox/k", this.selfData.aiAnswerValue, "search", "13"), void this.goAiAnswer();
    if (this.selfData.jumpLocked) return console.log("[searchBtn] 标记为需要自动跳转 >>>"), void(this.selfData.autoJump = !0);
    var t = {};
    if (this.data.searchInputValue ? (t = this.selfData.searchDefault || {}, r.ev(u, 2e3, "/sbox/k", t.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : (t = this.selfData.defaultInfo || {}, r.ev(u, 2e3, "/defjump", t.tag || "", "search", "13", "", "", "", "", "", "", "", !0)), console.log("[searchBtn] [info] >>> ", t), t.title) {
      var a = {
        currentTarget: {
          dataset: {
            from: "searchbtn",
            info: t
          }
        }
      };
      wx.nextTick ? wx.nextTick((function() {
        e.searchHandler(a)
      })) : this.searchHandler(a)
    }
  },
  searchInput: function(e) {
    var t, a = this;
    this.inputing = !0, this.selfData.autoJump = !1;
    var o = e.detail.value,
      i = /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi;
    if (i.test(o) && (o = o.replace(i, "")), console.log("[searchInput] 输入内容 >>> ", o), console.log("[searchInput] 上次输入内容 >>> ", this.data.searchInputValue), o === this.data.searchInputValue) return console.error("[searchInput] 输入内容未变化 >>>"), void(this.inputing = !1);
    this.selfData.jumpLocked = !0, this.setData({
      searchInputValue: o || ""
    }), this.clearAiOneLine();
    var n = function() {
      o ? (a.setData({
        showedVideos: [],
        playingVideos: []
      }), a.inputing = !1, a.getSearchData(o, !0)) : (a.setData({
        searchData: !1,
        inputLoading: !1
      }), a.selfData.jumpLocked = !1, a.lastSearchKey = "", a.getPos())
    };
    "A" === this.data.inputLoadingAbTest ? (this.setData({
      inputLoading: !1
    }), n()) : (this.setData({
      inputLoading: !0
    }), null !== (t = this.selfData.timerMap) && void 0 !== t && t.searchInput && clearTimeout(this.selfData.timerMap.searchInput), this.selfData.timerMap.searchInput = setTimeout((function() {
      n()
    }), 200))
  },
  clearInput: function() {
    this.selfData.autoJump = !1, this.setData({
      inputLoading: !1,
      searchInputValue: "",
      searchInputValueJson: {},
      searchData: !1,
      focus: !0,
      correctEntity: ""
    }), this.lastSearchKey = "", this.getPos(), this.clearAiOneLine()
  },
  getCameraAbTest: function() {
    var e = this,
      t = "20250820_xcxtpss";
    h.getAbTesting([t], (function(a) {
      var o = a[t];
      "A" == o && (e.setData({
        cameraAbTest: o
      }), r.ev(u, 2e3, "/tpss/show", "|*|locCId:".concat(e.selfData.locationInfo.Id || "", "|*|pgPath:/global/homepage/").concat(e.selfData.homeTabId, "|*|plat:5|*|"), "search", "13"))
    }))
  },
  setHistory: function(e) {
    var t = (wx.getStorageSync(this.selfData.key) || []).filter((function(t) {
      return !(t && t.title == e.title)
    }));
    t.unshift(e), t.length > 25 && (t.length = 25), wx.setStorage({
      key: this.selfData.key,
      data: t
    });
    var a = this.data.historyList.filter((function(t) {
      return !(t && t.title == e.title)
    }));
    a.unshift(e), this.setData({
      historyList: a
    })
  },
  getPos: function() {
    if (!this.data.isOpen && !this.selfData.pagehide) {
      var e = this,
        t = wx.createSelectorQuery();
      t.select("#history0").boundingClientRect(), t.select("#historyBox").boundingClientRect(), t.select("#history" + (e.data.historyList.length - 1)).boundingClientRect(), t.selectAll("#historyBox .block-item").boundingClientRect().exec((function(t) {
        var a = 0,
          o = 0,
          i = 0,
          n = [],
          s = 0,
          c = 0,
          r = wx.getSystemInfoSync().screenWidth / 750;
        if (t.forEach((function(t, c) {
            t && ("history0" == t.id && (a = t.top), "historyBox" == t.id && (i = t.height, s = t.width), t.id == "history" + (e.data.historyList.length - 1) && (o = t.top), Array.isArray(t) && (n = t))
          })), i && o - a + 10 >= i) {
          var l = 0,
            h = 0;
          n.forEach((function(e, t) {
            var a = e.width + 16 * r;
            (l += a) > s && h < s - 78 * r && (h += a, c = t)
          })), c > 0 && e.setData({
            historyIndex: c,
            showOpenBtn: !0
          })
        } else e.setData({
          showOpenBtn: !1
        })
      }))
    }
  },
  getGuessPos: function() {
    var e = this,
      t = wx.createSelectorQuery();
    t.select("#recommend0").boundingClientRect(), t.select("#recommend" + (e.data.recommendList.length - 1)).boundingClientRect(), t.selectAll("#recommendBox .block-item").boundingClientRect().exec((function(t) {
      var a = wx.getSystemInfoSync().screenWidth,
        o = 0,
        i = 0,
        n = a / 375 * 80,
        s = a / 375 * 360,
        c = [],
        r = 0,
        l = a / 750;
      if (t.forEach((function(t, a) {
          t && ("recommend0" == t.id && (o = t.top), t.id == "recommend" + (e.data.recommendList.length - 1) && (i = t.top), Array.isArray(t) && (c = t))
        })), n && i - o + 10 >= n) {
        var h = 0,
          u = 0;
        c.forEach((function(e, t) {
          var a = e.width + 16 * l;
          (h += a) > s && u < s - (76 * l + 10) && (u += a, r = t)
        })), r > 0 && e.setData({
          guessIndex: r,
          hideGuess: !1
        })
      } else e.setData({
        hideGuess: !0
      })
    }))
  },
  clearHistory: function() {
    var e = this;
    r.clearStorage([this.selfData.key]), this.setData({
      hideHistory: !0
    }), setTimeout((function() {
      e.setData({
        historyList: [],
        hideHistory: !1,
        showOpenBtn: !1,
        isOpen: !1
      })
    }), 500), r.ev(u, 2e3, "/sbox/delete/history", "|*|locCId:".concat(this.selfData.locationInfo.Id || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|plat:5|*|"), "search", "13"), wx.setStorage({
      key: "common.search.history.delete",
      data: Date.now()
    });
    try {
      wx.removeStorageSync("common.search.historyList.homeTabId_".concat(this.selfData.homeTabId))
    } catch (e) {}
  },
  getSearchData: function(e, t) {
    var s = this;
    return o(a().mark((function o() {
      var c, l, d, f, p, m, T, w;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (clearTimeout(s.aiOneLineInitTimer), s.aiOneLineInitTimer = setTimeout((function() {
                clearTimeout(s.aiOneLineInitTimer), e ? s.aiOneLineInit() : s.clearAiOneLine()
              }), 300), !s.selfData.openid && (s.selfData.openid = wx.getStorageSync("tongcheng.openid")), !s.selfData.unionid && (s.selfData.unionid = wx.getStorageSync("tongcheng.unionid")), c = getApp().globalData.hotel && getApp().globalData.hotel.memberProperty || {}, l = wx.tcUtil.get(wx.homeUtil.getParent(), "selfData", {}), d = l.hDate, f = void 0 === d ? "" : d, p = l.hBackDate, m = void 0 === p ? "" : p, T = JSON.stringify({
                hDate: f,
                hBackDate: m
              }), w = "", a.prev = 2, !s.selfData.sessionToken) {
              a.next = 7;
              break
            }
            w = s.selfData.sessionToken, a.next = 11;
            break;
          case 7:
            return a.next = 9, h.getsessiontoken();
          case 9:
            w = a.sent, s.selfData.sessionToken = w;
          case 11:
            a.next = 16;
            break;
          case 13:
            a.prev = 13, a.t0 = a.catch(2), console.error("[getSearchData] [err] [sessionToken] >>> ", a.t0);
          case 16:
            i.commonVm.requestData({
              url: "https://wx.17u.cn/homemarketapi/search/searchall",
              canDomainDemotion: !0,
              method: "POST",
              timeout: 1e4,
              data: {
                tabId: s.selfData.homeTabId,
                keyword: e,
                cityId: s.selfData.locationInfo.Id || (s.selfData.locationInfo.TcLocation || {}).id ? "" : wx.tcUtil.get(getApp(), "globalData.homeTrain.storage.trainStartCity.cityId", ""),
                locationCity: s.selfData.locationInfo.Id || (s.selfData.locationInfo.TcLocation || {}).id || "",
                lat: s.selfData.locationInfo.latitude || "",
                lon: s.selfData.locationInfo.longitude || "",
                coordType: g[s.selfData.locationInfo.locType] || "",
                xcxVersion: n.appVersion,
                sortBytime: "true",
                os: wx.getSystemInfoSync().system,
                deviceId: "",
                openId: s.selfData.openid,
                unionId: s.selfData.unionid,
                personalSearch: s.selfData.personalsearch || !1,
                hotelMemberProperty: c,
                cal: "",
                hotelCheckInDate: T,
                useCorrWord: t,
                aiRobotSwitch: s.selfData.aiRobotSwitch,
                thirdGroupInfo: s.getHotelCookie(),
                sessionToken: w
              },
              success: function(t) {
                if (e == s.data.searchInputValue) {
                  s.lastSearchKey = e;
                  var a = (t.data || {}).Data || {};
                  (0 == a.total || a.isDefaultResult) && r.ev(u, 2e3, "/sbox/ac", a.tag || "", "search", "13"), s.searchDeal(a, e), s.selfData.jumpLocked = !1, s.selfData.autoJump && !s.data.aiSearchSwitch && (s.selfData.autoJump = !1, s.searchBtn())
                } else console.log("%c[getSearchData] 传入的key 和 searchInputValue 不一致 >>> ", "color: red", "key:" + e + ", searchInputValue:" + s.data.searchInputValue)
              },
              fail: function(e) {
                r.ev(u, 2e3, "/sbox/ac", "", "search", "13"), s.selfData.jumpLocked = !1
              },
              complete: function(e) {
                s.inputing || s.setData({
                  inputLoading: !1
                })
              }
            });
          case 17:
          case "end":
            return a.stop()
        }
      }), o, null, [
        [2, 13]
      ])
    })))()
  },
  searchBanner: function() {
    var e = this.data.headAd,
      t = "",
      a = "";
    if ("nativ" == e.redirectType && 0 == e.redirectUrl.indexOf("appId=")) {
      var o = wx.tcUtil.QueryToJson(e.redirectUrl);
      t = o.appId, a = decodeURIComponent(o.path)
    } else a = e.redirectUrl;
    wx.homeUtil.navigateTo({
      url: a,
      appId: t
    }), r.ev(u, 2e3, "/sbox/headAd/click", e.tag || "", "search", "13", "", "", "", "", "", "", "", !0)
  },
  searchDeal: function(t, a) {
    var o = this;
    this.selfData.searchDefault = {
      title: a || this.data.searchInputValue,
      tag: t.tag,
      miniappRedirectEntity: t.miniappRedirectEntity,
      wordPromotionEntity: t.wordPromotionEntity
    }, t.miniappRedirectEntity && t.miniappRedirectEntity.redirectUrl && (this.selfData.searchDefault.miniappRedirectEntity = t.miniappRedirectEntity), t.correctEntity && t.correctEntity.correctWords ? (this.setData({
      correctEntity: t.correctEntity
    }), r.ev(u, 2e3, "/sbox/correction/show", t.correctEntity.tag || "", "search", "13", "", "", "", "", "", "", "", !0)) : this.setData({
      correctEntity: ""
    });
    var i = t.headAd || {};
    if (this.setData({
        headAd: i
      }), i.imgUrl && r.ev(u, 2e3, "/sbox/headAd/show", i.tag || "", "search", "13", "", "", "", "", "", "", "", !0), t.records && t.records.length && 0 != t.total) {
      0 == t.total && 1 == t.records.length && (t.records[0].total = "0");
      var n = [];
      t.records.forEach((function(a, i) {
        var s, c, l, h = o.replaceSeach(a.title, t.highLights);
        8 == a.type && (h = a.title);
        var d = {};
        if (a.expandContent && a.expandContent.imgUrl && (a.expandContent.title = o.replaceSeach(a.title, t.highLights), d.edct_A = a.expandContent), a.acLabel && (a.acLabel.content || a.acLabel.imgUrl) && (d.acLabel = a.acLabel), null != a && null !== (s = a.siderEntitys) && void 0 !== s && s.length) {
          var f, p, g = ((null == a || null === (f = a.title) || void 0 === f ? void 0 : f.length) || 0) + ((null == a || null === (p = a.subTitle) || void 0 === p ? void 0 : p.length) || 0);
          if (a.siderEntitys.length > 2 && (a.siderEntitys.length = 2), g >= 19) r.ev(u, 2e3, "/sbox/ac/label/show", "".concat(a.tag, "showNum:0/").concat(a.siderEntitys.length, "|*|"), "search", "13"), a.siderEntitys.length = 0;
          else if (g < 19) {
            var m, T, w, b, v, D, S, x, y, I = 19 - g,
              k = [];
            (null == a || null === (m = a.siderEntitys) || void 0 === m || null === (T = m[0]) || void 0 === T || null === (w = T.businessName) || void 0 === w ? void 0 : w.length) <= I && (I -= a.siderEntitys[0].businessName.length, k.push(a.siderEntitys[0])), (0 === (null == k ? void 0 : k.length) && (null == a || null === (b = a.siderEntitys) || void 0 === b || null === (v = b[1]) || void 0 === v || null === (D = v.businessName) || void 0 === D ? void 0 : D.length) <= I || 1 === (null == k ? void 0 : k.length) && (null == a || null === (S = a.siderEntitys) || void 0 === S || null === (x = S[1]) || void 0 === x || null === (y = x.businessName) || void 0 === y ? void 0 : y.length) <= I - 4) && k.push(a.siderEntitys[1]), r.ev(u, 2e3, "/sbox/ac/label/show", "".concat(a.tag, "showNum:").concat(k.length, "/").concat(a.siderEntitys.length, "|*|"), "search", "13"), a.siderEntitys = k
          }
        }(null == d || null === (c = d.edct_A) || void 0 === c ? void 0 : c.describe) && (d.edct_A.describeArr = o.replaceSeach(d.edct_A.describe, t.highLights));
        var L = o.replaceSeach(a.describe, t.highLights),
          V = !1;
        if (4 === (null === (l = a.businessEntitys) || void 0 === l ? void 0 : l.length)) {
          var A = 0;
          a.businessEntitys.forEach((function(e) {
            A += e.businessName.length
          })), V = A > 16
        }
        n.push(e(e({}, d), {}, {
          title: h,
          subTitle: a.subTitle,
          presentation: a.presentation,
          describe: a.describe,
          describeArr: L,
          pricePrefix: a.pricePrefix,
          price: a.price,
          priceUnit: a.priceUnit,
          type: a.type,
          style: a.style,
          iconUrl: a.iconUrl,
          businessEntitys: a.businessEntitys || [],
          siderEntitys: a.siderEntitys || [],
          fullHouse: a.fullHouse,
          more: a.more,
          label: a.discountLabel || a.featureLabel || {},
          labelList: a.labelList || [],
          rcmdIconUrl: a.rcmdIconUrl || "",
          isFree: a.isFree || "",
          commentnum: a.commentnum || "",
          recheckPrice: a.recheckPrice || "",
          resourceId: a.resourceId || "",
          abroadhotelPriceKey: "resourceId_".concat(a.resourceId),
          rankingListTitle: a.rankingListTitle || "",
          useAuto: V
        }))
      })), this.selfData.searchData = t.records, this.setData({
        highLights: t.highLights || [],
        searchData: n,
        showNoDataList: !1
      }), r.ev(u, 2e3, "/sbox/ac/show", t.tag || "", "search", "13"), this.queryAbroadHotelPrice(n)
    } else this.selfData.searchData = [], this.setData({
      searchData: [],
      showNoDataList: !0
    })
  },
  replaceSeach: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
      a = [];
    t.sort((function(e, t) {
      return e.length == t.length ? e < t : e.length < t.length
    })), t.forEach((function(t) {
      var a = new RegExp(t.replace(".", "\\."), "gi");
      e = e && e.replace(a, "@" + t + "@")
    }));
    var o = t.join("");
    return e && e.split("@").forEach((function(e) {
      e && a.push({
        txt: e,
        type: o.indexOf(e.toLocaleLowerCase()) >= 0
      })
    })), a
  },
  getRecommendCity: function(e) {
    var t = this,
      a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    h.getOpenid((function(o) {
      var s = !1;
      (wx.getStorageSync("search-common-firstTimes") || 0) < new Date((new Date).toLocaleDateString()).getTime() && (s = !0), s && wx.setStorage({
        key: "search-common-firstTimes",
        data: Date.now()
      }), i.commonVm.requestData({
        url: "https://wx.17u.cn/homemarketapi/search/recommend",
        canDomainDemotion: !0,
        method: "POST",
        timeout: 4e3,
        data: {
          tabId: t.selfData.homeTabId,
          openId: o,
          unionId: wx.getStorageSync("tongcheng.unionid"),
          cityId: e.Id || (e.TcLocation || {}).id ? "" : wx.tcUtil.get(getApp(), "globalData.homeTrain.storage.trainStartCity.cityId", ""),
          locationCity: e.Id || (e.TcLocation || {}).id || "",
          lat: e.latitude || "",
          lon: e.longitude || "",
          coordType: g[e.locType] || "",
          xcxVersion: n.appVersion,
          sortBytime: a,
          os: wx.getSystemInfoSync().system,
          abTest: t.selfData.abTest,
          deviceId: "",
          isFirst: s,
          personalSearch: t.selfData.personalsearch || !1,
          scene: "finder",
          cal: ""
        },
        success: function(e) {
          var a = wx.tcUtil.get(e, "data.Data.data", {});
          if (a.recommendRecords && a.recommendRecords.length) {
            t.setData({
              recommendList: a.recommendRecords,
              trafficList: a.trafficRecords,
              SpriteChart: a.iconUrl
            });
            try {
              wx.setStorage({
                key: "common.search.recommendList.homeTabId_".concat(t.selfData.homeTabId),
                data: {
                  recommendList: a.recommendRecords,
                  trafficList: a.trafficRecords,
                  SpriteChart: a.iconUrl
                }
              })
            } catch (e) {
              console.log("缓存推荐记录失败 >>>", e)
            }
            r.ev(u, 2e3, "/sbox/find", a.dataPoints && a.dataPoints.showTag || "", "search", "13", "", "", "", "", "", "", "", !0)
          }
        },
        fail: function(e) {},
        complete: function(e) {
          0 == t.data.recommendList.length && t.setData({
            showNoRecommend: !0
          }), t.setData({
            loadingShow: !1
          }), wx.nextTick && wx.nextTick((function() {
            t.getGuessPos()
          })), !wx.nextTick && setTimeout((function() {
            t.getGuessPos()
          }), 500)
        }
      })
    }), (function() {
      t.setData({
        showNoRecommend: !0,
        loadingShow: !1
      })
    }))
  },
  location: function() {
    var e = this;
    return new Promise((function(t, a) {
      l.location({
        cache: !1,
        timeout: 3,
        callback: function(a) {
          a && a.latitude && a.longitude && (n.globalData.locationInfo = a, e.selfData.locationInfo = a), t && t(a)
        }
      })
    }))
  },
  getRobotSwitch: function() {
    var e = this;
    try {
      wx.tcUtil.privacySettingSwitch({
        callback: function(t) {
          if (t.aiChatRobotSwitch) {
            e.setData({
              isVoiceShow: !0
            }), e.selfData.aiRobotSwitch = 1;
            var a = "20241212_aixuanfuruk";
            h.getAbTesting([a], (function(t) {
              if ("A" == (t = t || {})[a]) try {
                wx.onKeyboardHeightChange && wx.onKeyboardHeightChange((function(t) {
                  if (0 == t.height) return e.keyboardTimer && clearTimeout(e.keyboardTimer), void e.setData({
                    bottomHeight: "",
                    showAIHelp: !1
                  });
                  t.height != e.data.bottomHeight && (e.setData({
                    bottomHeight: t.height || ""
                  }), e.keyboardTimer && clearTimeout(e.keyboardTimer), e.keyboardTimer = setTimeout((function() {
                    e.setData({
                      showAIHelp: !0
                    })
                  }), 60), r.ev(u, 2e3, "搜索页面曝光", '{"channel":"搜索页面","cityid":"'.concat(e.selfData.locationInfo.Id || "", '"}'), "chengxin_miniapp", "search_page_show"))
                }))
              } catch (e) {}
            }))
          }
        }
      })
    } catch (e) {}
  },
  voiceInput: function(e) {
    this.setData({
      searchInputValue: e.data.voiceKeyword,
      showedVideos: [],
      playingVideos: []
    }), this.searchDeal(e.data)
  },
  goVoice: function() {
    r.ev(u, 2e3, "/airobot/searchclick", "|*|locCId:".concat(this.selfData.locationInfo.Id || "", "|*|pgPath:/global/search|*|plat:5|*|"), "search", "13"), wx.navigateTo({
      url: "/page/home/subPackages/finger/chengxin/pages/index/index?channelId=miniapp_search_box"
    })
  },
  keyboardVoice: function() {
    r.ev(u, 2e3, "搜索页面点击", '{"channel":"搜索页面","cityid":"'.concat(this.selfData.locationInfo.Id || "", '"}'), "chengxin_miniapp", "search_page_click");
    var e = "/page/home/subPackages/finger/chengxin/pages/index/index?channelId=miniapp_search_page&question=".concat(this.data.searchInputValue || "");
    wx.navigateTo({
      url: e
    })
  },
  changeLucky: function() {
    this.setData({
      isShowLuckyKey: !1
    })
  },
  searchvideoshow: function(e) {
    this.data.showedVideos.push(e.detail.id), this.handlePlayingVideos()
  },
  searchvideohide: function(e) {
    var t = this.data.showedVideos.indexOf(e.detail.id);
    t > -1 && this.data.showedVideos.splice(t, 1), (t = this.data.playingVideos.indexOf(e.detail.id)) > -1 && this.data.playingVideos.splice(t, 1), this.data.playingVideos.length < 2 && this.handlePlayingVideos()
  },
  searchvideoend: function(e) {
    var t = this.data.playingVideos.indexOf(e.detail.id);
    t > -1 && this.data.playingVideos.splice(t, 1), this.data.showedVideos.push(e.detail.id), this.handlePlayingVideos()
  },
  handlePlayingVideos: function() {
    for (var e = 2 - this.data.playingVideos.length, t = 0; t < e; t++) {
      var a = this.data.showedVideos.shift();
      if (a || 0 == a) {
        this.data.playingVideos.push(a);
        var o = this.selectComponent("#searchvideo".concat(a));
        o.play && o.play()
      }
    }
  },
  setAbroadHotelPricePreType: function() {
    var e, t = wx.getStorageSync("hotel.pricePatternsCache") || {};
    this.setData({
      abroadHotelPricePreType: (null == t || null === (e = t.content) || void 0 === e ? void 0 : e.id) || 1
    })
  },
  queryAbroadHotelPrice: function(e) {
    var t = this;
    e && 0 !== e.length && (clearTimeout(this.hotelPriceTimer), this.hotelPriceTimer = setTimeout((function() {
      clearTimeout(t.hotelPriceTimer);
      var a = {},
        o = [],
        n = [],
        s = 1,
        c = [];
      try {
        var l, d, f = wx.tcUtil.batchGetStorageSync(["hotel.ADULT_NUMBER", "hotel.CHILDREN_OBJ"]);
        s = (null === (l = f[0]) || void 0 === l ? void 0 : l.content) || 1, c = ((null === (d = f[1]) || void 0 === d ? void 0 : d.content) || []).map((function(e) {
          return e.age
        }))
      } catch (e) {
        s = 1, c = []
      }
      e.forEach((function(e) {
        var t = e.recheckPrice,
          a = e.resourceId;
        1 === (t = Number(t)) ? o.push(a) : 2 === t && n.push(a)
      })), 0 === o.length && 0 === n.length || (t.hotelPreloadPriceData || (t.hotelPreloadPriceData = wx.getStorageSync("hotelPreloadPriceData") || {}), h.getUnionid((function(e, l, h, d) {
        var f, p;
        i.commonVm.requestData({
          url: "https://wx.17u.cn/homemarketapi/hotelsearch/searchhotelprice",
          method: "POST",
          data: {
            inDate: t.selfData.hotelInDate || "",
            outDate: t.selfData.hotelOutDate || "",
            elCookie: i.hotelVm.getElCookie(),
            unionId: e,
            openId: l,
            encryOpenId: wx.getStorageSync("tongcheng.encryopenid"),
            encryUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
            extraData: {
              req1: {
                reqStr: null === (f = t.hotelPreloadPriceData) || void 0 === f ? void 0 : f.reqStr1,
                ids: o.join(",")
              },
              req2: {
                reqStr: null === (p = t.hotelPreloadPriceData) || void 0 === p ? void 0 : p.reqStr2,
                ids: n.join(",")
              },
              adult: s,
              childAge: c
            }
          },
          success: function(e) {
            var i = wx.tcUtil.get(e, "data.Data", {});
            ((null == i ? void 0 : i.priceList) || []).forEach((function(e) {
              var o = e || {},
                i = o.hotelId,
                n = o.hasTaxLowestPrice,
                s = o.noTaxLowestPrice,
                c = 2 === Number(t.data.abroadHotelPricePreType) ? n : s;
              c = Number(c), a["resourceId_".concat(i)] = isNaN(c) ? 0 : Math.ceil(c)
            })), t.setData({
              abroadHotelPriceMap: a
            });
            try {
              [].concat(o, n).forEach((function(e) {
                var o, i, n = a["resourceId_".concat(e)],
                  s = null === (o = t.selfData) || void 0 === o || null === (i = o.searchData) || void 0 === i ? void 0 : i.find((function(t) {
                    return t.resourceId === e
                  }));
                r.ev(u, 2e3, "/sbox/price/show", "".concat((null == s ? void 0 : s.tag) || "|*|", "price:").concat(n, "|*|reqSequence:1|*|"), "search", "13", "", "", "", "", "", "", "", !0)
              }))
            } catch (e) {
              console.log("查询海外酒店价格埋点异常", e)
            }
          },
          fail: function(e) {
            console.log("查询海外酒店价格失败", e)
          },
          complete: function(e) {}
        })
      })))
    })))
  },
  setAiAnswerValue: function(e) {
    var t, a;
    this.selfData.aiAnswerValue = "|*|k:".concat(this.data.searchInputValue || "", "|*|locCId:").concat(this.selfData.locationInfo.Id || "", "|*|ct:").concat(e || "", "|*|lon:").concat((null === (t = this.selfData.locationInfo) || void 0 === t ? void 0 : t.longitude) || "", "|*|lat:").concat((null === (a = this.selfData.locationInfo) || void 0 === a ? void 0 : a.latitude) || "", "|*|pjId:aiAnswer|*|jpTp:1|*|uid:aiAnswer|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|")
  },
  clearAiOneLine: function() {
    this.setData({
      aiOneLine: {
        show: !1,
        text: "",
        textAniName: ""
      }
    }), this.selfData.aiAnswerValue = ""
  },
  aiOneLineInit: function() {
    var e = this;
    return o(a().mark((function t() {
      var o;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, e.queryAiOneLine("A");
          case 3:
            "isAI" === (null == (o = t.sent) ? void 0 : o.intent) ? (e.setData({
              "aiOneLine.show": !0
            }), e.queryAiOneLine().then((function(t) {
              var a = (null == t ? void 0 : t.aiAnswer) || "";
              a && (a = a.replace(/[\s\u200B-\u200F\uFEFF\u202A-\u202E]/g, ""), e.setData({
                "aiOneLine.text": a
              }), wx.nextTick((function() {
                clearTimeout(e.aiTextAniTimer), e.aiTextAniTimer = setTimeout((function() {
                  clearTimeout(e.aiTextAniTimer), e.setData({
                    "aiOneLine.textAniName": "animate"
                  })
                }), 300)
              }))), e.setAiAnswerValue(a), r.ev(u, 2e3, "/sbox/aiAnswer/show", e.selfData.aiAnswerValue, "search", "13")
            })).catch((function(t) {
              e.setAiAnswerValue(""), r.ev(u, 2e3, "/sbox/aiAnswer/show", e.selfData.aiAnswerValue, "search", "13")
            }))) : e.clearAiOneLine(), t.next = 10;
            break;
          case 7:
            t.prev = 7, t.t0 = t.catch(0), e.clearAiOneLine(), console.log("一行回复异常：", t.t0);
          case 10:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [0, 7]
      ])
    })))()
  },
  queryAiOneLine: function(e) {
    var t = this,
      a = this.selfData.locationInfo || {};
    return new Promise((function(o, n) {
      h.getUnionid((function(s, c, r, l) {
        var h, u;
        i.commonVm.requestData({
          url: "https://wx.17u.cn/homemarketapi/search/searchaianswer",
          method: "POST",
          data: {
            abTest: e || "",
            keyword: t.data.searchInputValue,
            unionId: s,
            openId: c,
            permanentLon: a.longitude || "",
            permanentLat: a.latitude || "",
            permanentCityId: a.Id || (null === (h = a.TcLocation) || void 0 === h ? void 0 : h.id) || "",
            permanentCityName: a.name || (null === (u = a.TcLocation) || void 0 === u ? void 0 : u.name) || ""
          },
          success: function(e) {
            var t = wx.tcUtil.get(e, "data.Data", {});
            o(t)
          },
          fail: function(e) {
            console.log("查询一行回复失败", e), n(e)
          },
          complete: function(e) {}
        })
      }))
    }))
  },
  seeMoreAiAnswer: function() {
    r.ev(u, 2e3, "/sbox/ac/click", this.selfData.aiAnswerValue, "search", "13"), this.goAiAnswer()
  },
  goAiAnswer: function() {
    var e, t = this.selfData.locationInfo || {},
      a = t.Id || (null === (e = t.TcLocation) || void 0 === e ? void 0 : e.id) || "",
      o = t.latitude || "",
      i = t.longitude || "",
      n = this.data.searchInputValue || "",
      s = this.selfData.unionid || "",
      c = "/page/home/webview/webview?hideShare=1&isSocket=dasou&newWay=1&src=".concat(encodeURIComponent("https://m.17u.cn/activity/sspa/homeactivity/ai-search?cal=miniapp&locationCity=".concat(a, "&unionId=").concat(s, "&lat=").concat(o, "&lon=").concat(i, "&personalsearch=1&keyword=").concat(n)));
    wx.homeUtil.navigateTo({
      url: c
    })
  },
  getTopLocalTipAbTesting: function() {
    return new Promise((function(e, t) {
      var a = "20251118_wx_search_location";
      h.getAbTesting([a], (function(t) {
        var o = t[a] || "Z";
        e(o)
      }))
    }))
  },
  showTopLocalTip: function() {
    var e;
    r.ev(u, 2e3, "/locationtip/show", "|*|ab:".concat(this.selfData.localAbTest || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|plat:5|*|"), "search", "13");
    var t = null === (e = wx.tcUtil.getSystemInfoSync()) || void 0 === e ? void 0 : e.locationEnabled;
    this.setData({
      topLocalTipShow: !0,
      locationEnabled: t && this.selfData.appGeoStatus
    })
  },
  hideTopLocalTip: function(e) {
    var t = this;
    r.ev(u, 2e3, "/locationtip/close", "|*|ab:".concat(this.selfData.localAbTest || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|plat:5|*|closeType:").concat(e > 0 ? e : 0, "|*|"), "search", "13"), this.setData({
      topLocalTipHideAnimate: !0
    }), this.topLocalTipTimer && clearTimeout(this.topLocalTipTimer), this.topLocalTipTimer = setTimeout((function() {
      clearTimeout(t.topLocalTipTimer), t.setData({
        topLocalTipShow: !1,
        topLocalTipHideAnimate: !1
      })
    }), 300)
  },
  clkOpenSetting: function() {
    var e = this;
    return o(a().mark((function t() {
      var o;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e.openSettingLocked || (e.openSettingLocked = !0, e.openSettingLockedTimer = setTimeout((function() {
                clearTimeout(e.openSettingLockedTimer), e.openSettingLocked = !1
              }), 2e3), r.ev(u, 2e3, "/locationtip/click", "|*|ab:".concat(e.selfData.localAbTest || "", "|*|pgPath:/global/homepage/").concat(e.selfData.homeTabId, "|*|plat:5|*|"), "search", "13"), "0" !== e.data.topLocalTipType)) {
              t.next = 5;
              break
            }
            return t.next = 3, e.location();
          case 3:
            o = t.sent, e.setData({
              topLocalTipType: "1"
            }), o && o.latitude && o.longitude ? (e.hideTopLocalTip(2), e.init(o || {})) : e.userLocTimer = setTimeout((function() {
              clearTimeout(e.userLocTimer), wx.getSetting({
                success: function(t) {
                  var a = t.authSetting && t.authSetting["scope.userLocation"];
                  !0 === a ? (e.localErrorToast(), e.setData({
                    locationEnabled: !1
                  })) : !1 === a && e.localErrorToast()
                }
              })
            }), 100);
          case 5:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  onOpenSetting: function() {
    var e, t = this;
    wx.getSetting({
      success: (e = o(a().mark((function e(o) {
        var i;
        return a().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (!o.authSetting || !o.authSetting["scope.userLocation"]) {
                e.next = 5;
                break
              }
              return e.next = 3, t.location();
            case 3:
              (i = e.sent) && i.latitude && i.longitude ? (t.hideTopLocalTip(1), t.init(i || {})) : (t.localErrorToast(), t.setData({
                locationEnabled: !1
              }));
            case 5:
            case "end":
              return e.stop()
          }
        }), e)
      }))), function(t) {
        return e.apply(this, arguments)
      })
    })
  },
  localErrorToast: function() {
    this.showToastMethod({
      title: "定位失败，请稍后重试~",
      icon: "none",
      duration: 2e3
    })
  },
  needShowCameraText: function() {
    var e = this,
      t = "search.camera.text.showed",
      a = function() {
        wx.setStorage({
          key: t,
          data: "1"
        }), e.setData({
          showCameraText: !0
        }), e.cameraTextTimer && clearTimeout(e.cameraTextTimer), e.cameraTextTimer = setTimeout((function() {
          clearTimeout(e.cameraTextTimer), e.setData({
            showCameraText: !1
          })
        }), 5e3)
      };
    wx.getStorage({
      key: t,
      success: function(e) {
        console.log(e, "------"), "1" !== (null == e ? void 0 : e.data) && a()
      },
      fail: function() {
        a()
      }
    })
  },
  onClkCamera: function() {
    if (!this.isCameraClicking) {
      this.isCameraClicking = !0;
      var e = this;
      r.ev(u, 2e3, "/tpss/click", "|*|locCId:".concat(this.selfData.locationInfo.Id || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|plat:5|*|"), "search", "13"), e._cameraUnlockTimer && (clearTimeout(e._cameraUnlockTimer), e._cameraUnlockTimer = null);
      var t = function() {
        e.chooseMediaAction(), e._cameraUnlockTimer = setTimeout((function() {
          e.isCameraClicking = !1, e._cameraUnlockTimer = null
        }), 1500)
      };
      wx.getSetting({
        success: function(a) {
          if (!1 === a.authSetting["scope.camera"] || !1 === a.authSetting["scope.writePhotosAlbum"]) return this.showToastMethod({
            title: "请先在系统设置中开启相机权限，再重试哦~",
            icon: "none",
            duration: 2e3
          }), void(e.isCameraClicking = !1);
          t()
        },
        fail: function(e) {
          t()
        }
      })
    }
  },
  chooseMediaAction: function() {
    var e = this,
      t = "ohos" === (wx.tcUtil.getSystemInfoSync() || {}).platform;
    wx.chooseMedia({
      count: 1,
      mediaType: ["image"],
      sourceType: ["album", "camera"],
      camera: "back",
      success: function(a) {
        var o = a.tempFiles[0] || {},
          i = o.size || 0,
          n = o.tempFilePath || "";
        if (i > 26214400) this.showToastMethod({
          title: "图片过大，请换一张试试",
          icon: "none",
          duration: 2e3
        });
        else {
          var s = function() {
            wx.compressImage({
              src: n,
              quality: 60,
              success: function(t) {
                e.uploadCompressImage((null == t ? void 0 : t.tempFilePath) || "")
              },
              fail: function() {
                this.showToastMethod({
                  title: "图片压缩失败，请重试",
                  icon: "none",
                  duration: 2e3
                })
              }
            })
          };
          t ? setTimeout((function() {
            s()
          }), 100) : s()
        }
      },
      fail: function(e) {
        console.log("选择图片失败 >>>>", e);
        var t = (null == e ? void 0 : e.errMsg) || "";
        t.indexOf("cancel") > -1 || (t.indexOf("system permission denied") > -1 ? this.showToastMethod({
          title: "请先在系统设置中开启相机权限，再重试哦~",
          icon: "none",
          duration: 2e3
        }) : this.showToastMethod({
          title: "请换张图片试试哦~",
          icon: "none",
          duration: 2e3
        }))
      }
    })
  },
  uploadCompressImage: function(e) {
    var t = this;
    e && (wx.showLoading({
      title: "图片上传中..."
    }), h.getUnionid((function(a, o, i, n) {
      wx.uploadFile({
        url: "https://wx.17u.cn/search/visual/imgsearch/task/upload",
        filePath: e,
        name: "file",
        formData: {
          openId: o,
          unionId: a,
          token: n
        },
        success: function(e) {
          var a, o, i, n, s;
          if (wx.hideLoading(), 413 !== e.statusCode) {
            var c = {};
            try {
              c = JSON.parse(e.data || "{}")
            } catch (e) {
              c = {}
            }
            var r = (null === (a = c) || void 0 === a ? void 0 : a.code) || "",
              l = (null === (o = c) || void 0 === o || null === (i = o.data) || void 0 === i ? void 0 : i.s3Url) || "",
              h = (null === (n = c) || void 0 === n || null === (s = n.data) || void 0 === s ? void 0 : s.traceId) || "";
            if ("0000" === r && l && h) {
              var u = "https://wx.17u.cn/reourcecamera/?s3Url=".concat(l, "&traceId=").concat(h);
              wx.homeUtil.navigateTo({
                url: "/page/home/webview/webview?needwrap=1&src=".concat(encodeURIComponent(u))
              })
            } else t.showToastMethod({
              title: "网络异常，请稍后重试",
              icon: "none",
              duration: 2e3
            })
          } else t.showToastMethod({
            title: "请换张图片试试哦~",
            icon: "none",
            duration: 2e3
          })
        },
        fail: function(e) {
          wx.hideLoading(), console.log("上传图片异常~", e)
        }
      })
    })))
  },
  getLocationInfoV2: function() {
    var e = this,
      t = this,
      a = function(t) {
        var a = (wx.getStorageSync("commonLocationCache") || {}).data || {};
        a && a.latitude && a.longitude && (n.globalData.locationInfo = a, e.selfData.locationInfo = a), t && t(a)
      };
    return new Promise((function(e, o) {
      var i;
      a(e), null !== (i = t.selfData.timerMap) && void 0 !== i && i.locationInfoV2 && clearTimeout(t.selfData.timerMap.locationInfoV2), t.selfData.timerMap.locationInfoV2 = setTimeout((function() {
        a(e)
      }), 2e3), t.location().then((function(o) {
        var i;
        console.log("[getLocationInfoV2] 使用实时定位信息 >>>", o), null !== (i = t.selfData.timerMap) && void 0 !== i && i.locationInfoV2 && clearTimeout(t.selfData.timerMap.locationInfoV2), o && o.latitude && o.longitude ? e(o) : (console.log("[getLocationInfoV2] info没有经纬度 >>>", o), a(e))
      })).catch((function(o) {
        var i;
        console.log("[getLocationInfoV2] [err] 实时定位失败 >>>", o), null !== (i = t.selfData.timerMap) && void 0 !== i && i.locationInfoV2 && clearTimeout(t.selfData.timerMap.locationInfoV2), a(e)
      }))
    }))
  },
  renderByCacheData: function() {
    var e = this.selfData.homeTabId,
      t = !1;
    try {
      var a, o, i, n = wx.tcUtil.batchGetStorageSync(["common.search.historyList.homeTabId_".concat(e), "common.search.recommendList.homeTabId_".concat(e), "common.search.guessList.homeTabId_".concat(e), "common.search.billboardList.homeTabId_".concat(e)]),
        s = n[0] || [],
        c = n[1] || {},
        r = n[2] || {},
        l = n[3] || {},
        h = {};
      null != s && s.length && (h.historyList = s, t = !0), null != c && null !== (a = c.recommendList) && void 0 !== a && a.length && (h.recommendList = c.recommendList, h.trafficList = c.trafficList, h.SpriteChart = c.SpriteChart, t = !0), null != r && null !== (o = r.guessList) && void 0 !== o && o.length ? (h.guessList = r.guessList, h.newBillboardHeight = r.newBillboardHeight, h.isGuessTab = r.isGuessTab, h.guessListLoaded = !0, this.guessShowTag = r.showTag, t = !0) : (null == r ? void 0 : r.guessListLoaded) && (h.guessListLoaded = !0, t = !0), null != l && null !== (i = l.billboardList) && void 0 !== i && i.length ? (h.billboardList = l.billboardList, h.newBillboardHeight = l.newBillboardHeight, h.hotListDefaultShow = l.hotListDefaultShow, h.isGuessTab = l.isGuessTab, h.billboardListLoaded = !0, this.billboardShowTag = l.showTag, t = !0) : (null == l ? void 0 : l.billboardListLoaded) && (h.billboardListLoaded = !0, t = !0), t && (h.focus = !0, h.loadingShow = !1, this.setData(h), (this.guessShowTag || this.billboardShowTag) && this.getMartAll(), console.log("[renderByCacheData] [data] 渲染完成 >>>", h))
    } catch (e) {
      console.error("[renderByCacheData] [err] >>>", e)
    }
  },
  getAiSearchSwitchAbTest: function() {
    return new Promise((function(e) {
      var t = "20260428_aisousuo";
      h.getAbTesting([t], (function(a) {
        var o = a[t] || "Z";
        e(o)
      }))
    }))
  },
  onHandleAiSearchSwitch: function() {
    this.selfData.autoJump = !1;
    var e = !this.data.aiSearchSwitch;
    this.setData({
      aiSearchSwitch: e
    }), r.ev(u, 2e3, "/sbox/aisousuo/click", "|*|k:".concat(this.data.searchInputValue || "", "|*|locCId:").concat(this.selfData.locationInfo.Id || (this.selfData.locationInfo.TcLocation || {}).id || "", "|*|lon:").concat(this.selfData.locationInfo.longitude || "", "|*|lat:").concat(this.selfData.locationInfo.latitude || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|upf:").concat(e ? 1 : 0, "|*|caller:miniapp|*|"), "search", "13")
  },
  goAiSearch: function() {
    var e = this;
    return o(a().mark((function t() {
      var o;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            o = "https://wx.17u.cn/aisearchresult/?", o += ["cal=miniapp", "useCorrWord=1", "from=dasouAI", "isNeedAiRes=1", "miniappTabId=".concat(e.selfData.homeTabId), "locationCity=".concat(e.selfData.locationInfo.Id || (e.selfData.locationInfo.TcLocation || {}).id || ""), "lat=".concat(e.selfData.locationInfo.latitude || ""), "lon=".concat(e.selfData.locationInfo.longitude || ""), "unionId=".concat(e.selfData.unionid || ""), "personalsearch=" + (e.selfData.personalsearch ? 0 : 1), "keyword=".concat(e.data.searchInputValue)].join("&"), console.log("[goAiSearch] [url] >>> ", o), wx.navigateTo({
              url: "/page/home/webview/webview?src=" + encodeURIComponent(o) + "&hideShare=1&isSocket=aisearchresult&newWay=1&needwrap=1"
            });
          case 2:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  evVoiceSearch: function(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
    r.ev(u, 2e3, e, "".concat(t || "", "|*|locCId:").concat(this.selfData.locationInfo.Id || (this.selfData.locationInfo.TcLocation || {}).id || "", "|*|lon:").concat(this.selfData.locationInfo.longitude || "", "|*|lat:").concat(this.selfData.locationInfo.latitude || "", "|*|pgPath:/global/homepage/").concat(this.selfData.homeTabId, "|*|caller:miniapp|*|"), "search", "13")
  },
  getVoiceSearchSwitchAbTest: function() {
    return new Promise((function(e) {
      var t = "20260604_wx_search_yuyin";
      h.getAbTesting([t], (function(a) {
        var o = a[t] || "Z";
        e(o)
      }))
    }))
  },
  onShowVoiceSearchBtn: function() {
    var e = this;
    return o(a().mark((function t() {
      var o, i;
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, o = wx.getSystemInfoSync().system.toLowerCase(), e.selfData.os = /ios/i.test(o) ? "ios" : /android/i.test(o) ? "android" : "unknown", t.next = 5, e.getVoiceSearchSwitchAbTest();
          case 5:
            if (i = t.sent, console.log("[showVoiceSearch] [abValue] >>> ", i), "A" !== i) {
              t.next = 10;
              break
            }
            if (wx.connectSocket) {
              t.next = 9;
              break
            }
            return t.abrupt("return", (e.selfData.mode = "http", void console.log("[onShowVoiceSearchBtn] [wx.connectSocket] 不支持connectSocket >>> ")));
          case 9:
            e.selfData.mode = "ws", console.log("[onShowVoiceSearchBtn] [wx.connectSocket] 支持connectSocket >>> "), e.setData({
              showVoiceAccessoryWrap: !0,
              showAccessoryWrapBG: "ios" === e.selfData.os
            }), e.evVoiceSearch("/sbox/voice/show"), wx.onKeyboardHeightChange && wx.onKeyboardHeightChange((function(t) {
              if (e.khTimer && clearTimeout(e.khTimer), !e._isTouching) {
                var a = t.height || 0;
                0 !== a ? e.khTimer = setTimeout((function() {
                  e.setData({
                    keyboardHeight: a
                  })
                }), 200) : e.setData({
                  showVoiceSearchBtn: !1,
                  keyboardHeight: 0,
                  showVoiceInputBox: !1
                })
              }
            }));
          case 10:
            t.next = 15;
            break;
          case 12:
            t.prev = 12, t.t0 = t.catch(0), console.error("[onShowVoiceSearchBtn] [err] >>>", t.t0);
          case 15:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [0, 12]
      ])
    })))()
  },
  getMicrophonePermission: function() {
    return new Promise((function(e) {
      wx.getSetting({
        success: function(t) {
          var a = t.authSetting["scope.record"];
          e(a)
        },
        fail: function(t) {
          console.error("[checkMicrophonePermission] [err] >>>", t), e(!1)
        }
      })
    }))
  },
  requestMicrophonePermission: function() {
    var e = this;
    return this.evVoiceSearch("/sbox/mkf/show"), new Promise((function(t) {
      wx.authorize({
        scope: "scope.record",
        success: function() {
          e.setData({
            microphonePermission: !0,
            focus: !0
          }), t(!0), e.evVoiceSearch("/sbox/mkf/click", "|*|ct:允许")
        },
        fail: function() {
          e.showToastMethod({
            title: "开启麦克风权限才能语音搜索哦~",
            icon: "none",
            duration: 2e3
          }), e.setData({
            microphonePermission: !1,
            focus: !0
          }), t(!1), e.evVoiceSearch("/sbox/mkf/click", "|*|ct:拒绝")
        }
      })
    }))
  },
  showSettingModal: function() {
    var e = this;
    this.evVoiceSearch("/sbox/mkf/show"), wx.showModal({
      title: "需要麦克风权限",
      content: "请在设置中允许使用麦克风",
      confirmText: "去设置",
      success: function(t) {
        t.confirm ? (wx.openSetting({
          success: function(t) {
            t.authSetting["scope.record"] && e.setData({
              microphonePermission: !0,
              focus: !0
            })
          }
        }), e.evVoiceSearch("/sbox/mkf/click", "|*|ct:去设置")) : t.cancel && (e.setData({
          microphonePermission: !1,
          focus: !0
        }), e.evVoiceSearch("/sbox/mkf/click", "|*|ct:取消"))
      }
    })
  },
  autoScrollToBottom: function() {
    var e = this;
    this.clearAutoScrollToBottomTimer(), this.autoscrollTimer = setTimeout((function() {
      e.setData({
        commentTxtScrollTop: 99999
      })
    }), 100)
  },
  clearVoiceSearchLoadingTimer: function() {
    this.voiceSearchLoadingTimer && clearTimeout(this.voiceSearchLoadingTimer), this.voiceSearchLoadingTimer = null
  },
  clearAutoScrollToBottomTimer: function() {
    this.autoscrollTimer && clearTimeout(this.autoscrollTimer), this.autoscrollTimer = null
  },
  clearStartVoiceSearchTimer: function() {
    this.startVoiceSearchTimer && clearTimeout(this.startVoiceSearchTimer), this.startVoiceSearchTimer = null
  },
  clearVoiceInputTimeout: function() {
    this.voiceInputTimeout && clearTimeout(this.voiceInputTimeout), this.voiceInputTimeout = null
  },
  clearSpeechSocketMessageTimer: function() {
    this.speechSocketMessageTimer && clearTimeout(this.speechSocketMessageTimer), this.speechSocketMessageTimer = null
  },
  clearWebSocket: function() {
    var e;
    null !== (e = this.selfData.speechSocket) && void 0 !== e && e.destroy(), this.selfData.speechSocket = null
  },
  clearAllOfVoiceSearch: function() {
    var e;
    null !== (e = this.selfData.recorderManager) && void 0 !== e && e.stop(), this.clearStartVoiceSearchTimer(), this.clearAutoScrollToBottomTimer(), this.clearVoiceInputTimeout(), this.clearVoiceSearchLoadingTimer(), this.clearSpeechSocketMessageTimer()
  },
  showKeyboardAndResetVoiceSearch: function() {
    this.clearAllOfVoiceSearch(), this.setData({
      focus: !0,
      showVoiceSearchBtn: !0,
      showVoiceInputBox: !1
    })
  },
  mergeBuffer: function(e) {
    var t = 0;
    e.forEach((function(e) {
      return t += e.byteLength
    }));
    var a = new Uint8Array(t),
      o = 0;
    return e.forEach((function(e) {
      a.set(new Uint8Array(e), o), o += e.byteLength
    })), a.buffer
  },
  jumpByMiniappRedirectEntity: function(e) {
    var t = e || {},
      a = t.miniappRedirectType,
      o = t.redirectUrl,
      i = t.needwrap,
      s = t.appId;
    if ("nativ" == a) {
      this.selfData.voiceSearchJumped = !0;
      var c = new RegExp("^/page/home/index/index+", "i"),
        r = new RegExp("^/page/home/mall/mall+", "i"),
        l = new RegExp("^/page/home/order/order+", "i"),
        h = new RegExp("^/page/home/myinfonew/myinfonew+", "i"),
        u = o;
      if (c.test(u) || r.test(u) || l.test(u) || h.test(u)) {
        if (c.test(u)) {
          var d = u.split("?")[1];
          d && (n.globalData.homeOptions = f(d))
        }
        wx.switchTab({
          url: u
        }), console.log("[jumpByMiniappRedirectEntity] [wx.switchTab] [url] >>> ", u)
      } else u.indexOf("page/home/shadow/index") > 0 ? (wx.reLaunch({
        url: u
      }), console.log("[jumpByMiniappRedirectEntity] [wx.reLaunch] [url] >>> ", u)) : (this.navigateToDeal(u), console.log("[jumpByMiniappRedirectEntity] [this.navigateToDeal] [url] >>> ", u))
    } else if ("h5" == a) {
      this.selfData.voiceSearchJumped = !0;
      var p = i ? "&needwrap=1" : "";
      wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(o) + p
      })
    } else "otherminiapp" != a || this.data.canNavApp || (this.selfData.voiceSearchJumped = !0, wx.navigateToMiniProgram({
      appId: s,
      path: o
    }))
  },
  hideVoiceSearchBtn: function() {
    this.setData({
      focus: !1,
      showVoiceSearchBtn: !1,
      showVoiceInputBox: !1
    })
  },
  useVoiceSearch: function(e) {
    var t = this;
    if (console.log("[useVoiceSearch]  keyword: >>> ", e), e) return this.clearAllOfVoiceSearch(), this.hideVoiceSearchBtn(), this.setData({
      voiceSearchLoading: !0
    }), this.voiceSearchLoadingTimer = setTimeout((function() {
      t.clearVoiceSearchLoadingTimer(), t.setData({
        voiceSearchLoading: !1
      })
    }), 1e4), this.evVoiceSearch("/sbox/voicing/click", "|*|k:".concat(e)), new Promise((function(a, o) {
      h.getUnionid((function(o, s, c, l) {
        i.commonVm.requestData({
          url: "https://ebkapi.17u.cn/voice-search/search",
          method: "POST",
          timeout: 5e3,
          header: {
            "Content-Type": "application/json",
            openId: s,
            unionId: o,
            memberId: c,
            sectoken: l
          },
          data: {
            keyword: e,
            subCaller: "voiceXcx",
            openId: s,
            unionId: o,
            sectoken: l,
            deviceId: "",
            memberId: c,
            version: n.appVersion,
            os: wx.getSystemInfoSync().system,
            miniappTabId: t.selfData.homeTabId,
            locationCity: t.selfData.locationInfo.Id || (t.selfData.locationInfo.TcLocation || {}).id || "",
            lon: t.selfData.locationInfo.longitude || "",
            lat: t.selfData.locationInfo.latitude || "",
            coordType: g[t.selfData.locationInfo.locType] || "",
            personalSearch: t.selfData.personalsearch ? 0 : 1,
            useCorrWord: !0,
            needMetaInfo: !0
          },
          success: function(o) {
            console.log("[useVoiceSearch] [res] >>> ", o);
            var i = (null == o ? void 0 : o.data) || {},
              n = i.code,
              s = i.payload || {},
              c = s.miniappRedirectEntity,
              l = s.tag;
            "0000" === n && null != c && c.redirectUrl ? (t.jumpByMiniappRedirectEntity(c), r.ev(u, 2e3, "/sbox/voicing/jump", l || "", "search", "13")) : (t.setData({
              searchInputValue: e
            }), t.getSearchData(e, !0)), a(o)
          },
          fail: function(o) {
            console.log("[useVoiceSearch] [err] >>> ", o), t.setData({
              searchInputValue: e
            }), t.getSearchData(e, !0), a()
          },
          complete: function() {
            t.setData({
              voiceSearchLoading: !1
            })
          }
        })
      }))
    }))
  },
  onTouchStartVoiceSearch: function(e) {
    var t = this;
    return o(a().mark((function o() {
      var i, n, s, c, r;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            if (null !== (i = t.selfData.recorderManager) && void 0 !== i && i.stop(), t.selfData.recorderManager = null, t.setData({
                voiceInputBoxStatus: m,
                voiceSearchLoading: !1
              }), t._isTouching = !0, t._startGetPerm = 0, n = t.data.microphonePermission, a.t0 = null === n, !a.t0) {
              a.next = 8;
              break
            }
            return a.next = 6, t.getMicrophonePermission();
          case 6:
            n = a.sent, t.setData({
              microphonePermission: n
            });
          case 8:
            if (console.log("[onTouchStartVoiceSearch] [microphonePermission] >>> ", n), t._startGetPerm = 1, !0 !== n) {
              a.next = 16;
              break
            }
            t.selfData.pressVoiceSearchBtnDuration = Date.now(), r = (null === (s = e.touches) || void 0 === s || null === (c = s[0]) || void 0 === c ? void 0 : c.pageY) || 0, t._touchStartY = r, t._isTouching && t.startRecording(), a.next = 17;
            break;
          case 16:
            void 0 === n ? (t._startGetPerm = 2, t.setData({
              focus: !1
            }), t.requestMicrophonePermission()) : !1 === n && (t._startGetPerm = 3, t.setData({
              focus: !1
            }), t.showSettingModal());
          case 17:
          case "end":
            return a.stop()
        }
      }), o)
    })))()
  },
  onTouchMoveVoiceSearch: function(e) {
    var t, a;
    if (this._isTouching)
      if (((null === (t = e.touches) || void 0 === t || null === (a = t[0]) || void 0 === a ? void 0 : a.pageY) || 0) - this._touchStartY < -20) {
        if (this.data.voiceInputBoxStatus === b) return;
        this.setData({
          voiceInputBoxStatus: b
        })
      } else {
        if (this.data.voiceInputBoxStatus === w) return;
        this.setData({
          voiceInputBoxStatus: w
        })
      }
  },
  onTouchEndVoiceSearch: function(e) {
    var t, a = this;
    this._isTouching = !1, null !== (t = this.selfData.recorderManager) && void 0 !== t && t.stop(), this.selfData.stopRecorder = !0;
    var o = Date.now() - this.selfData.pressVoiceSearchBtnDuration;
    return console.log("[onTouchEndVoiceSearch] [duration] >>> ", o), this.startVoiceSearchTimer ? (this.evVoiceSearch("/sbox/voicetoast/show"), this.clearStartVoiceSearchTimer(), this.showToastMethod({
      title: "请按住说话",
      icon: "none",
      duration: 2e3
    }), void wx.nextTick((function() {
      a.setData({
        focus: !0
      })
    }))) : 2 !== this._startGetPerm && 3 !== this._startGetPerm ? this.data.voiceInputBoxStatus === b ? (console.log("[onTouchEndVoiceSearch] 取消语音识别 >>> "), this.evVoiceSearch("/sbox/voicing/cancel", "|*|k:".concat(this.data.commentTxt || "")), void this.finalizeVoiceSearch()) : void(this.data.voiceInputBoxStatus !== D ? this.data.voiceInputBoxStatus !== w ? this.data.voiceInputBoxStatus !== v ? this.finalizeVoiceSearch() : console.log("[onTouchEndVoiceSearch] [录音错误 或是 socket连接错误] >>> ") : wx.nextTick((function() {
      a.stopRecording()
    })) : console.log("[onTouchEndVoiceSearch] [timeout] >>> ")) : void 0
  },
  finalizeVoiceSearch: function() {
    this.clearAllOfVoiceSearch(), this.clearWebSocket(), this.setData({
      focus: !0,
      showVoiceSearchBtn: !0,
      showVoiceInputBox: !1
    })
  },
  openSpeechSocket: function() {
    var e = this;
    return o(a().mark((function t() {
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            h.getUnionid((function(t, a, o, i) {
              e.selfData.speechSocket = new d({
                url: "wss://ebkapi.17u.cn/voice-search/asr/ws",
                header: {
                  sectoken: i,
                  openId: a,
                  unionId: t,
                  memberId: o
                },
                openCb: function() {
                  var t;
                  console.log("[openSpeechSocket] [打开socket成功] >>> "), null === (t = e.selfData.speechSocket) || void 0 === t || t.send(JSON.stringify({
                    action: "start",
                    sample_rate: 16e3
                  }))
                },
                messageCb: function(t) {
                  console.log("[openSpeechSocket] [收到socket消息] >>> ", t), e.onSpeechSocketMessage(t)
                },
                errorCb: function() {
                  console.log("[openSpeechSocket] [socket连接失败] >>> "), e.evVoiceSearch("/sbox/voicing/error", "|*|k:".concat(e.data.commentTxt || "")), e.showToastMethod({
                    title: "连接失败，请稍后再试~",
                    icon: "none",
                    duration: 2e3
                  }), e.selfData.wsError = !0, e.setData({
                    voiceInputBoxStatus: v,
                    voiceSearchLoading: !1
                  }), e.finalizeVoiceSearch()
                },
                closeCb: function() {
                  var t;
                  console.log("[openSpeechSocket] [socket连接关闭] >>> "), e.selfData.wsReady = !1, e.selfData.asrEnded || e.data.voiceInputBoxStatus !== w && !1 !== e.selfData.stopRecorder || null === (t = e.selfData.speechSocket) || void 0 === t || t.onReconnect()
                }
              })
            }));
          case 1:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  onSpeechSocketMessage: function(e) {
    var t, a = this;
    try {
      t = JSON.parse(e)
    } catch (e) {
      return void console.log("[onSpeechSocketMessage] [解析失败] >>> ", e)
    }
    switch (this.closeWsTimer && clearTimeout(this.closeWsTimer), this.closeWsTimer = null, this.clearSpeechSocketMessageTimer(), this.speechSocketMessageTimer = setTimeout((function() {
        a.selfData.asrEnded || (a.showToastMethod({
          title: "语音识别超时，请重试~",
          icon: "none",
          duration: 2e3
        }), a.finalizeVoiceSearch())
      }), 1e4), t.type) {
      case "started":
        if (this.selfData.wsReady = !0, this.selfData.wsPreBuffer.length && this.selfData.speechSocket && this.selfData.wsReady) {
          console.log("[onSpeechSocketMessage] [补发 started 之前缓存的开头音频] >>> ");
          var o = this.mergeBuffer(this.selfData.wsPreBuffer);
          this.sendAudioFrame(o), this.selfData.wsPreBuffer = []
        }
        break;
      case "partial":
        this.selfData.lastPartialText = t.text || this.selfData.lastPartialText, this.setData({
          commentTxt: t.text || ""
        }), this.autoScrollToBottom();
        break;
      case "result":
        if (this.selfData.lastPartialText = t.text || this.selfData.lastPartialText, this.setData({
            commentTxt: t.text || ""
          }), this.autoScrollToBottom(), this.selfData.asrEnded = !0, console.log("[onSpeechSocketMessage] [result] >>> msg.text >>> ", t.text), !this.data.commentTxt) return this.evVoiceSearch("/sbox/voicing/show"), this.showToastMethod({
          title: "未识别到内容，请重试~",
          icon: "none",
          duration: 2e3
        }), void this.showKeyboardAndResetVoiceSearch();
        this.selfData.waitingForRecognition && (this.selfData.waitingForRecognition = !1, this.useVoiceSearch(this.data.commentTxt));
        break;
      case "stopped":
        this.closeWsTimer = setTimeout((function() {
          a.clearWebSocket()
        }), 1e3);
        break;
      case "error":
        this.clearWebSocket()
    }
  },
  sendAudioFrame: function(e) {
    var t;
    this.selfData.speechSocket ? null === (t = this.selfData.speechSocket) || void 0 === t || t.send(e) : console.log("[sendAudioFrame] [socket未连接] >>> ")
  },
  stopSpeechSocket: function() {
    var e;
    null === (e = this.selfData.speechSocket) || void 0 === e || e.send(JSON.stringify({
      action: "stop"
    }))
  },
  ensureRecorder: function() {
    var e = this;
    this.selfData.recorderManager || (this.selfData.recorderManager = wx.getRecorderManager(), this.selfData.recorderManager.onFrameRecorded((function(t) {
      e.selfData.asrEnded || (e.data.recorderStarted || e.setData({
        recorderStarted: !0
      }), "ws" === e.selfData.mode && (null == t ? void 0 : t.frameBuffer) && (e.selfData.wsReady ? e.sendAudioFrame(t.frameBuffer) : e.selfData.wsPreBuffer.push(t.frameBuffer)))
    })), this.selfData.recorderManager.onStop((function(t) {
      console.log("[onStop] 录音停止 >>> ", t), e.selfData.recorderManager = null, e.selfData.stopRecorder = !0, e.stopSpeechSocket()
    })), this.selfData.recorderManager.onError((function(t) {
      var a;
      console.log("[onError] 录音失败，请重试 >>> ", t), e.showToastMethod({
        title: "声音识别失败，请重试~",
        icon: "none",
        duration: 2e3
      }), null !== (a = e.selfData.recorderManager) && void 0 !== a && a.stop(), e.stopSpeechSocket(), e.selfData.recorderManager = null, e.selfData.stopRecorder = !0, console.log("清空 recorderManager stop", e.selfData.recorderManager), e.setData({
        voiceInputBoxStatus: v,
        voiceSearchLoading: !1
      }), e.finalizeVoiceSearch()
    })))
  },
  startRecording: function() {
    var e = this;
    return o(a().mark((function t() {
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            console.log("[startRecording] >>> "), e.clearStartVoiceSearchTimer(), e.startVoiceSearchTimer = setTimeout(o(a().mark((function t() {
              var o, i;
              return a().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (e.evVoiceSearch("/sbox/voice/click"), e.clearStartVoiceSearchTimer(), e.clearWebSocket(), e.selfData.recorderManager = null, e.selfData.stopRecorder = !1, e.selfData.speechSocket = null, e.selfData.wsReady = !1, e.selfData.wsPreBuffer = [], e.selfData.lastPartialText = "", e.selfData.pressVoiceSearchBtnDuration = 0, e.selfData.waitingForRecognition = !1, e.selfData.asrEnded = !1, e.selfData.wsError = !1, e.setData({
                        showVoiceSearchBtn: !1,
                        showVoiceInputBox: !0,
                        voiceInputBoxStatus: e.data.showNoNetwork ? T : w,
                        recorderStarted: !1,
                        commentTxt: "",
                        commentTxtScrollTop: 0
                      }), !e.data.showNoNetwork) {
                      t.next = 2;
                      break
                    }
                    return t.abrupt("return");
                  case 2:
                    "ws" === e.selfData.mode && e.openSpeechSocket(), e.ensureRecorder(), i = "ios" === e.selfData.os ? "buildInMic" : "android" === e.selfData.os ? "mic" : "auto", null !== (o = e.selfData.recorderManager) && void 0 !== o && o.start({
                      duration: 36e4,
                      sampleRate: 16e3,
                      encodeBitRate: 24e3,
                      numberOfChannels: 1,
                      format: "PCM",
                      frameSize: 3,
                      audioSource: i
                    }), e.clearVoiceInputTimeout(), e.voiceInputTimeout = setTimeout((function() {
                      e.clearVoiceInputTimeout(), e.voiceInputTimeoutCallback()
                    }), 3e5), wx.vibrateShort();
                  case 5:
                  case "end":
                    return t.stop()
                }
              }), t)
            }))), 600);
          case 1:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  stopRecording: function() {
    var e = this;
    return o(a().mark((function t() {
      return a().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            console.log("[stopRecording] >>> ");
            try {
              e.data.voiceInputBoxStatus === w && (e.selfData.asrEnded && e.data.commentTxt ? e.useVoiceSearch(e.data.commentTxt) : (console.log("[stopRecording] 等待识别结果 >>> "), e.selfData.waitingForRecognition = !0))
            } catch (t) {
              e.showKeyboardAndResetVoiceSearch(), console.log("[stopRecording] [error] >>> ", t)
            }
          case 2:
          case "end":
            return t.stop()
        }
      }), t)
    })))()
  },
  voiceInputTimeoutCallback: function() {
    this.setData({
      voiceInputBoxStatus: D
    }), this.hideVoiceSearchBtn(), this.clearAllOfVoiceSearch(), this.clearWebSocket(), this.data.commentTxt && (this.setData({
      focus: !1
    }), this.useVoiceSearch(this.data.commentTxt))
  },
  showToastMethod: function(e) {
    var t = this,
      a = e.title,
      o = e.duration,
      i = void 0 === o ? 2e3 : o;
    this.setData({
      showToast: !0,
      toastText: a
    }), this.toastTimer && clearTimeout(this.toastTimer), this.toastTimer = setTimeout((function() {
      t.setData({
        showToast: !1
      })
    }), i)
  }
});