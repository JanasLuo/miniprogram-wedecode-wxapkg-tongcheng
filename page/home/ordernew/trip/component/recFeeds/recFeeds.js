var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = (e(require("../../../../../../util/regenerator-runtime")), e(require("../../behavior/cardBehavior"))),
  r = require("../../util/helper"),
  c = require("../../instance/instance"),
  a = {},
  o = null,
  s = null,
  u = [],
  d = [],
  l = !1,
  f = !0,
  h = null,
  p = "",
  v = {
    0: "未知来源",
    1: "行程空态页面",
    2: "消息频道",
    3: "会员升保级页"
  },
  b = {
    1: "国内酒店资源",
    4: "景点组合榜单",
    5: "景点单品资源",
    6: "最近浏览机票",
    7: "最近浏览火车票",
    8: "旅游产品",
    9: "UGC攻略",
    11: "国内城市",
    15: "民宿资源",
    video: "视频号推荐"
  };
Component({
  behaviors: [i.default],
  options: {
    multipleSlots: !0
  },
  properties: {
    source: {
      type: Number,
      value: 0
    },
    isUpdate: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && this.getBtmFeeds()
      }
    },
    maxSize: {
      type: Number,
      value: 100
    },
    bkcolor: {
      type: String,
      value: "none"
    }
  },
  data: {
    recList: []
  },
  attached: function() {
    try {
      var e = c.getRootIns && (0, c.getRootIns)() || null;
      p = wx.tcUtil.get(e, "data.feedsAB", "Z")
    } catch (e) {
      p = "Z"
    }
    this.getBtmFeeds()
  },
  detached: function() {
    o && o.disconnect(), s && s.disconnect(), u && u.length && u.forEach((function(e) {
      return e && e.disconnect && e.disconnect()
    }))
  },
  methods: {
    setList: function(e) {
      a = {};
      var t = e || [] || [],
        n = [];
      t.length && (t.forEach((function(e, t) {
        e.xId = t, (6 == e.bizType || 7 == e.bizType) && e.recommendList && e.recommendList.length && e.recommendList.forEach((function(e) {
          e.xId = t
        }))
      })), n = this.handleList(t)), a = {
        list: t,
        afterList: n
      }, this.setData({
        recList: a.afterList
      }), this.triggerEvent("initok", {
        isInit: this.data.recList && this.data.recList.length > 0
      }), t && t.length && (f && (f = !1, this.initmLsObserver()), this.initObserver(t), this.initItemObserver(t))
    },
    handleList: function(e) {
      var t = [],
        n = [];
      return e.forEach((function(e, i) {
        i % 2 == 0 ? t.push(e) : n.push(e)
      })), [t, n]
    },
    initmLsObserver: function() {
      var e = this;
      o && o.disconnect(), setTimeout((function() {
        (o = e.createIntersectionObserver()).relativeToViewport({
          bottom: -160
        }).observe("#dcx_kty_guess", (function(t) {
          o.disconnect(), e.onLoadVideo()
        }))
      }), 0)
    },
    initObserver: function(e) {
      var t = this;
      s && s.disconnect(), setTimeout((function() {
        (s = t.createIntersectionObserver()).relativeToViewport({
          bottom: -160
        }).observe("#dcx_kty_guess", (function(e) {
          s.disconnect();
          try {
            var n = h || {};
            t.evtTrack("猜你喜欢区曝光-列表", "^猜你喜欢区曝光-列表^".concat(n.Name || "", "^20251125_feeds_jiekou:").concat(p, "^"), v[t.data.source] || "")
          } catch (e) {}
        }))
      }), 0)
    },
    initItemObserver: function(e) {
      var t = this;
      u && u.forEach((function(e) {
        return e && e.disconnect && e.disconnect()
      })), u = [], setTimeout((function() {
        for (var n = e.length, i = function() {
            var e = t.createIntersectionObserver();
            u.push(e), e.relativeToViewport({
              bottom: -160
            }).observe("#dcx_kty_guess_".concat(r), (function(n) {
              e.disconnect();
              try {
                var i = (n || {}).dataset,
                  r = (void 0 === i ? {} : i).item,
                  c = h || {},
                  a = "video" == r.bizType ? "feedId:".concat(r.feedId || "", "^videoAccount:").concat(r.videoAccount || "", "^") : "";
                t.evtTrack("猜你喜欢区曝光", "^猜你喜欢区曝光^".concat(c.Name || "", "^").concat(b[r.bizType], "^").concat(r.name || r.bizTypeDesc, "^曝光位置:").concat(r.xId + 1, "^").concat(a, "^20251125_feeds_jiekou:").concat(p, "^"), v[t.data.source] || "")
              } catch (n) {}
            }))
          }, r = 0; r < n; r++) i()
      }), 0)
    },
    getBtmFeeds: function() {
      var e = this;
      return n(t().mark((function n() {
        var i, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!l) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              return l = !0, t.next = 5, (0, r._getLocation)();
            case 5:
              if (t.t0 = t.sent, t.t0) {
                t.next = 8;
                break
              }
              t.t0 = {};
            case 8:
              i = t.t0, h = i, c = {
                localCityId: i.Id || "",
                localCityName: i.Name || "",
                localLon: i.longitude || "",
                localLat: i.latitude || "",
                maxSize: e.data.maxSize
              }, (0, r._fetchData)(c, "/mytourcross/blankpage/recommendList").then((function(t) {
                l = !1;
                var n = t || [];
                n && n.length > 0 ? (n.forEach((function(e) {
                  if (1 != e.bizType && 5 != e.bizType && 8 != e.bizType && 9 != e.bizType && 15 != e.bizType || Object.assign(e, e.recommendDetail), 4 == e.bizType || 11 == e.bizType || 6 == e.bizType || 7 == e.bizType) {
                    var t = e.recommendList && e.recommendList.length || 0;
                    e.canShow = !0, t > 3 ? e.recommendList.length = 3 : ((4 == e.bizType || 11 == e.bizType) && t < 3 || (6 == e.bizType || 7 == e.bizType) && t < 1) && (e.canShow = !1)
                  }
                })), (n = n.filter((function(e) {
                  return 4 != e.bizType && 11 != e.bizType && 6 != e.bizType && 7 != e.bizType || e.canShow
                }))).forEach((function(e) {
                  1 != e.bizType && 15 != e.bizType || (e.cityName && e.districtDesc && (e.districtDesc = e.cityName + " " + e.districtDesc), e.cityName && !e.districtDesc && (e.districtDesc = e.cityName))
                })), n && n.length ? e.setList(n) : (e.setData({
                  recList: []
                }), e.triggerEvent("initok", {
                  isInit: !1
                })), e.insertRecVd(n, d), (!n || !n.length) && e.evtTrack("猜你喜欢无结果", "^原因:过滤后为空^", v[e.data.source] || "")) : (e.setData({
                  recList: []
                }), e.triggerEvent("initok", {
                  isInit: !1
                }), e.evtTrack("猜你喜欢无结果", "^原因:接口返回空^", v[e.data.source] || ""))
              })).catch((function(t) {
                l = !1, e.setData({
                  recList: []
                }), e.triggerEvent("initok", {
                  isInit: !1
                }), e.evtTrack("猜你喜欢无结果", "^原因:接口调用报错^", v[e.data.source] || "")
              }));
            case 12:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    onLoadVideo: function(e) {
      var t = this;
      this.getChannelVideo().then((function(e) {
        d = e || [], t.insertRecVd(a.list, e)
      })).catch((function(e) {
        console.log(">>>", e), d = []
      }))
    },
    getNetWork: function() {
      return new Promise((function(e) {
        wx.getNetworkType({
          complete: function(t) {
            e(t && t.networkType || "")
          }
        })
      }))
    },
    getChannelVideo: function() {
      var e = this;
      return n(t().mark((function n() {
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, e.getNetWork();
            case 2:
              if (t.t0 = t.sent, "wifi" == t.t0) {
                t.next = 7;
                break
              }
              t.t1 = Promise.resolve(null), t.next = 8;
              break;
            case 7:
              t.t1 = (0, r.compareVersion)("2.25.1") >= 0 ? new Promise((function(e, t) {
                (0, r._fetchData)({
                  moduleId: "2"
                }, "/videostoreuserapi/video/page", "GET", {
                  platform: 1
                }).then((function(t) {
                  t && t.rows && t.rows.length ? e(t.rows) : e(null)
                })).catch((function(t) {
                  e(null)
                }))
              })) : Promise.resolve(null);
            case 8:
              return t.abrupt("return", t.t1);
            case 9:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    insertRecVd: function(e, i) {
      var r = this;
      return n(t().mark((function n() {
        var c, a, o, s, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!(e && e.length && i && i.length)) {
                t.next = 13;
                break
              }
              if (!(c = e.filter((function(e) {
                  return "video" == e.bizType
                }))) || !c.length) {
                t.next = 4;
                break
              }
              return t.abrupt("return");
            case 4:
              return t.next = 6, r.getNetWork();
            case 6:
              if (t.t0 = t.sent, "wifi" == t.t0) {
                t.next = 9;
                break
              }
              return t.abrupt("return");
            case 9:
              for (a = i.length, o = [5, 8, 11, 16, 21, 26, 31, 36, 43, 50], i.forEach((function(e) {
                  Object.assign(e, {
                    bizType: "video",
                    bizTypeDesc: "视频号"
                  })
                })), s = 0; s < a && !(s >= o.length); s++)(u = o[s] - 1) >= e.length ? e.push(i[s]) : e.splice(u, 0, i[s]);
              r.setList(e);
            case 13:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    jumpMore: function(e) {
      var t = e.currentTarget.dataset.val,
        n = t && t.moreJumpUrl || "";
      if (n) {
        this.openUrl({
          jumpUrl: n
        });
        try {
          var i = h || {};
          this.evtTrack("猜你喜欢区点击-".concat(t.bizTypeDesc || ""), "^猜你喜欢区点击-".concat(t.bizTypeDesc || "", "^").concat(i.Name || "", "^").concat(b[t.bizType], "^").concat(t.bizTypeDesc, "^点击位置:").concat(t.xId + 1, "^20251125_feeds_jiekou:").concat(p, "^"), v[this.data.source] || "")
        } catch (e) {}
      }
    },
    recJump: function(e) {
      var t = e.currentTarget.dataset.val,
        n = t && t.jumpUrl || "";
      if (n) {
        this.openUrl({
          jumpUrl: n
        });
        try {
          var i = h || {};
          this.evtTrack("猜你喜欢区点击", "^猜你喜欢区点击^".concat(i.Name || "", "^").concat(b[t.bizType], "^").concat(t.name, "^点击位置:").concat(t.xId + 1, "^20251125_feeds_jiekou:").concat(p, "^"), v[this.data.source] || "")
        } catch (e) {}
      }
    },
    tapVideo: function(e) {
      try {
        var t = e.currentTarget.dataset.val,
          n = h || {};
        this.evtTrack("猜你喜欢区点击", "^猜你喜欢区点击^".concat(n.Name || "", "^").concat(b[t.bizType], "^").concat(t.bizTypeDesc, "^点击位置:").concat(t.xId + 1, "^feedId:").concat(t.feedId, "^videoAccount:").concat(t.videoAccount, "^20251125_feeds_jiekou:").concat(p, "^"), v[this.data.source] || "")
      } catch (e) {}
    }
  }
});