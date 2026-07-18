var a = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../../@babel/runtime/helpers/defineProperty"),
  r = require("../../../@babel/runtime/helpers/toConsumableArray");
require("../../../@babel/runtime/helpers/Arrayincludes");
var n = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  i = a(require("../../../util/userInfo")),
  s = (getApp(), require("./util/api.js"));
Page({
  data: {
    wxrefid: "123456",
    extInfo: "",
    openid: "",
    skitParams: "",
    isRisk: 0,
    ruleImgUrl: "",
    ruleTitle: "",
    ruleDesc: "",
    userRuleId: "",
    showRulePopup: !1,
    firstLoaded: !1,
    showHotRealshot: !1,
    showContact: !1,
    recommendList: [],
    rankList1: [],
    isShowNotice: !1,
    visitMileageReward: 0,
    showMileagePopup: !1,
    showEmpty: !1,
    loading: !0,
    mileageBalance: 0,
    mileageBalanceAmount: 0,
    todayMileageIncome: 0,
    currentRankImage: "",
    rankImageIndex: 0,
    rankTimer: null,
    defaultCover: "https://pic5.40017.cn/i/ori/1Mn0o9qR5Jc.png",
    coverErrorRetry: {},
    showDramaPopup: !1,
    dramaPopupList: [],
    dramaPopupIndex: 0,
    abTestVersion: "b",
    currentTab: "hot",
    waterfallList: [],
    historyRecord: null,
    hotDramaList: [],
    hotDramaPageIndex: 1,
    hotDramaScrollId: "",
    hotDramaLoading: !1,
    hotDramaHasMore: !0,
    hotDramaSuccess: !1,
    weekRankList: [],
    weekRankPageIndex: 1,
    weekRankScrollId: "",
    weekRankLoading: !1,
    weekRankHasMore: !0,
    weekRankSuccess: !1,
    tabLoaded: {
      hot: !1,
      rank: !1
    },
    isTabFixed: !1,
    isShowSign: !1,
    visitCalendar: null,
    signDaysUpper: [],
    signDaysLower: [],
    isAnimating: !1,
    autoPlayCount: 0,
    hasAutoPlayed: !1,
    isUserTouched: !1
  },
  onLoad: function(a) {
    var e = this,
      t = a.wxrefid || a.refid || "";
    this.setData({
      wxrefid: t
    }), this.loadBaseData().then((function() {
      e.setData({
        firstLoaded: !0
      })
    })), i.default.getAbTesting(["20260622_20260622"], (function(a) {
      e.setData({
        abTestVersion: a["20260622_20260622"] || "Z"
      })
    }))
  },
  loadBaseData: function() {
    var a = arguments,
      e = this;
    return o(n().mark((function t() {
      var r, o, i, c, d, l, u, h;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return (!(a.length > 0 && void 0 !== a[0]) || a[0]) && e.setData({
              loading: !0
            }), t.prev = 2, t.next = 5, s.default.getBaseData({
              data: {
                refid: e.data.wxrefid
              }
            });
          case 5:
            (r = t.sent) && 0 === r.code ? (o = r.data || {}, i = o.extInfo, c = o.isRisk, d = o.ruleImgUrl, l = o.userRuleId, u = o.isRecVisitReward, h = o.consecutiveSignEnabled, e.setData({
              extInfo: i || "",
              skitParams: "_wxExtInfo=".concat(i),
              isRisk: c || 0,
              ruleImgUrl: d || "",
              userRuleId: l || "",
              RecVisitReward: u || 0,
              consecutiveSignEnabled: h
            }), 1 === c ? e.setData({
              showEmpty: !0,
              loading: !1
            }) : (e.loadUserRule(), e.loadRecommendList(!1), e.loadVisitNotice(), e.loadMileageIncome(), 1 === h && (e.loadVisitCalendar(), s.default.traceEv("^激励模块^", "额外奖励", "流量-短剧", "曝光")), "A" === e.data.abTestVersion && Promise.all([e.loadHotDrama(), e.loadHistoryRecord()]).then((function() {
              e.setData({
                "tabLoaded.hot": !0
              }), e.processWaterfallData(), s.default.traceEv("^tab^", "热门推荐", "流量-短剧", "曝光"), s.default.traceEv("^tab^", "大家都在看", "流量-短剧", "曝光")
            })))) : e.setData({
              showEmpty: !0,
              loading: !1
            }), t.next = 12;
            break;
          case 9:
            t.prev = 9, t.t0 = t.catch(2), console.error("获取基础数据失败", t.t0), e.setData({
              showEmpty: !0,
              loading: !1
            });
          case 12:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [2, 9]
      ])
    })))()
  },
  loadUserRule: function() {
    var a = this;
    return o(n().mark((function e() {
      var t, r, o, i;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!a.data.userRuleId) {
              e.next = 13;
              break
            }
            return e.prev = 1, e.next = 4, s.default.getUserRule({
              data: {
                userRuleId: a.data.userRuleId
              }
            });
          case 4:
            (t = e.sent) && 0 === t.code ? (r = t.data || {}, o = r.title, i = r.ruleDesc, a.setData({
              ruleTitle: o || "活动规则",
              ruleDesc: i || "",
              showContact: !0
            }), console.log("获取用户规则成功，显示查看规则按钮")) : console.log("获取用户规则失败，隐藏按钮"), e.next = 11;
            break;
          case 8:
            e.prev = 8, e.t0 = e.catch(1), console.error("获取用户规则失败，隐藏按钮", e.t0);
          case 11:
            e.next = 14;
            break;
          case 13:
            console.log("userRuleId 为空，隐藏查看规则按钮");
          case 14:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [1, 8]
      ])
    })))()
  },
  loadVisitCalendar: function() {
    var a = this;
    return o(n().mark((function e() {
      var t, r;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, s.default.getVisitCalendar({
              data: {}
            });
          case 3:
            (t = e.sent) && 0 === t.code && (r = t.data, a.setData({
              visitCalendar: r,
              isShowSign: !0
            }), a.processSignDays(r), s.default.traceEv("^激励模块^", "已完成:".concat(a.data.visitCalendar.consecutiveDays), "流量-短剧", "曝光"), s.default.traceEv("^激励模块^", "额外激励:" + (a.data.visitCalendar.cycleClaimed ? "已领取" : "未领取"), "流量-短剧", "曝光")), e.next = 10;
            break;
          case 7:
            e.prev = 7, e.t0 = e.catch(0), console.error("获取签到日历失败", e.t0);
          case 10:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [0, 7]
      ])
    })))()
  },
  processSignDays: function(a) {
    for (var e = a.targetDays || 7, t = a.consecutiveDays || 0, r = (a.isTodayQualified, []), n = 1; n <= e; n++) r.push({
      day: n,
      isActive: n <= t,
      isToday: n === t + 1
    });
    var o = r.slice(0, 4),
      i = r.slice(4),
      s = t >= 1 ? Math.min((t - 1) / 3 * 95 + 5, 100) : 0,
      c = 0;
    5 === t ? c = 15 : 6 === t ? c = 48 : t >= 7 && (c = 80), this.setData({
      signDaysUpper: o,
      signDaysLower: i,
      upperProgress: s,
      lowerProgress: c
    })
  },
  onDescSwiperChange: function(a) {},
  recConsecutiveSign: function() {
    var a = this;
    return o(n().mark((function e() {
      var t, r, o;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!(t = a.data.visitCalendar) || 1 !== t.canClaim) {
              e.next = 12;
              break
            }
            return e.prev = 2, e.next = 5, s.default.recConsecutiveSign({
              data: {}
            });
          case 5:
            (o = e.sent) && 1 === (null === (r = o.data) || void 0 === r ? void 0 : r.success) ? (a.loadVisitCalendar(), s.default.traceEv("^激励模块^", "领取额外激励", "流量-短剧", "点击")) : wx.showToast({
              title: "领取失败",
              icon: "none",
              duration: 2e3
            }), e.next = 12;
            break;
          case 9:
            e.prev = 9, e.t0 = e.catch(2), console.error("领取连续签到奖励失败", e.t0);
          case 12:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [2, 9]
      ])
    })))()
  },
  onShow: function() {
    var a = this;
    this.data.firstLoaded && (setTimeout((function() {
      a.loadMileageIncome(), a.data.consecutiveSignEnabled && a.loadVisitCalendar()
    }), 1e3), this.data.rankList1.length > 0 && this.startRankImageTimer())
  },
  onUnload: function() {
    this.stopRankImageTimer(), this.ensureClearVisitNotice()
  },
  onContact: function() {
    var a = "^".concat(this.data.wxrefid, "^余额:").concat(this.data.mileageBalance, "^规则^");
    s.default.traceEv("^活动主页面^", a, "流量-短剧", "点击"), this.setData({
      showRulePopup: !0
    })
  },
  getVisitReward: function() {
    var a = this;
    return o(n().mark((function e() {
      var t;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!a.data.RecVisitReward) {
              e.next = 4;
              break
            }
            wx.showToast({
              title: "已领取",
              icon: "none",
              duration: 2e3
            }), e.next = 20;
            break;
          case 4:
            return e.prev = 4, e.next = 7, s.default.recVisitReward({
              data: {}
            });
          case 7:
            if (t = e.sent, e.t0 = t && 0 === t.code, !e.t0) {
              e.next = 15;
              break
            }
            return a.setData({
              RecVisitReward: 1
            }), wx.showToast({
              title: "领取成功",
              icon: "none",
              duration: 2e3
            }), e.next = 14, a.loadMileageIncome();
          case 14:
            s.default.traceEv("^激励模块^", "累计收益：".concat(a.data.totalMileageIncome, "^每日登录^领取"), "流量-短剧", "点击");
          case 15:
            e.next = 20;
            break;
          case 17:
            e.prev = 17, e.t1 = e.catch(4), console.error("获取访问奖励里程失败", e.t1);
          case 20:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [4, 17]
      ])
    })))()
  },
  closeRulePopup: function() {
    this.setData({
      showRulePopup: !1
    })
  },
  loadVisitNotice: function() {
    var a = this;
    return o(n().mark((function e() {
      var t, r;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, s.default.getVisitNotice({
              data: {}
            });
          case 3:
            (t = e.sent) && 0 === t.code && (r = t.data || {}, 1 === r.isShowNotice ? (a.setData({
              isShowNotice: !0
            }), s.default.traceEv("^授权浮层^", "^".concat(a.data.wxrefid, "^"), "流量-短剧", "曝光")) : a.openDramaPopup()), e.next = 10;
            break;
          case 7:
            e.prev = 7, e.t0 = e.catch(0), console.error("获取访问通知失败", e.t0);
          case 10:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [0, 7]
      ])
    })))()
  },
  loadMileageIncome: function() {
    var a = this;
    return o(n().mark((function e() {
      var t, r, o, i, c, d, l, u, h;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, s.default.getMileageIncome({
              data: {}
            });
          case 3:
            (t = e.sent) && 0 === t.code && (r = t.data || {}, o = r.mileageBalance, i = r.mileageBalanceAmount, c = r.todayMileageIncome, d = r.totalMileageIncome, l = r.todayEstimatedMileage, u = r.visitMileageCount, a.setData({
              mileageBalance: o || 0,
              mileageBalanceAmount: i || 0,
              todayMileageIncome: c || 0,
              totalMileageIncome: d || 0,
              todayEstimatedMileage: l || 0,
              visitMileageCount: u || 0
            }), h = "^".concat(a.data.wxrefid, "^余额:").concat(o, "^实验组：").concat(a.data.abTestVersion), s.default.traceEv("^激励模块^", "累计收益：".concat(d, "^每日登录:").concat(a.data.RecVisitReward ? "已领取" : "未领取"), "流量-短剧", "曝光"), s.default.traceEv("^活动主页面^", h, "流量-短剧", "曝光"), s.default.traceEv("^激励模块^", "^".concat(a.data.wxrefid, "^累计收益:").concat(d, "^观看记录^"), "流量-短剧", "曝光")), e.next = 10;
            break;
          case 7:
            e.prev = 7, e.t0 = e.catch(0), console.error("获取里程收益失败", e.t0);
          case 10:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [0, 7]
      ])
    })))()
  },
  onMileageClick: function() {
    var a = "^".concat(this.data.wxrefid, "^余额:").concat(this.data.mileageBalance, "^");
    wx.navigateTo({
      url: "/page/home/webview/webview?needwrap=1&hideShare=1&src=https%3A%2F%2Fwx.17u.cn%2Fmileagemall%2Factivity%2FmallVue3%2FmileageCoins%3Frefid%3D".concat(this.data.wxrefid)
    }), s.default.traceEv("^活动主页面^", a, "流量-短剧", "点击")
  },
  onOpenHistory: function() {
    var a = "^".concat(this.data.wxrefid, "^观看记录^");
    s.default.traceEv("^激励模块^", a, "流量-短剧", "点击"), wx.navigateTo({
      url: "/page/activetemplate/realshot/history/history?type=history&hideShare=1&wxrefid=".concat(this.data.wxrefid, "&extInfo=").concat(encodeURIComponent(this.data.extInfo))
    })
  },
  onFullRank: function() {
    s.default.traceEv("^活动页面^", "^".concat(this.data.wxrefid, "^榜单页面^"), "流量-短剧", "点击"), wx.navigateTo({
      url: "/page/activetemplate/realshot/history/history?type=rank&hideShare=1&wxrefid=".concat(this.data.wxrefid, "&extInfo=").concat(encodeURIComponent(this.data.extInfo))
    })
  },
  goBackOrHome: function() {
    var a = getCurrentPages();
    console.log("当前页面栈长度:", a.length), a.length <= 1 ? (console.log("一级页面，跳转到首页"), getApp().globalData.homeOptions = {
      tab: 0
    }, wx.switchTab({
      url: "/page/home/index/index"
    })) : (console.log("二级页面，返回上一级"), wx.navigateBack({
      delta: 1
    }))
  },
  handleCloseNotice: function() {
    var a = this;
    s.default.clearVisitNotice({
      data: {}
    }).catch((function(a) {
      console.error("清除访问通知失败", a)
    })), this.setData({
      isShowNotice: !1
    }, (function() {
      setTimeout((function() {
        a.goBackOrHome()
      }), 100)
    }))
  },
  onNoticeCloseBtn: function() {
    s.default.traceEv("^授权浮层^", "^".concat(this.data.wxrefid, "^余额:").concat(this.data.mileageBalance, "^关掉按钮^"), "流量-短剧", "点击"), this.handleCloseNotice()
  },
  onNoticeCancel: function() {
    s.default.traceEv("^授权浮层^", "^".concat(this.data.wxrefid, "^余额:").concat(this.data.mileageBalance, "^我再想想^"), "流量-短剧", "点击"), this.handleCloseNotice()
  },
  onNoticeConfirm: function() {
    s.default.traceEv("^授权浮层^", "^".concat(this.data.wxrefid, "^余额:").concat(this.data.mileageBalance, "^我同意^"), "流量-短剧", "点击"), this.setData({
      isShowNotice: !1
    })
  },
  onReady: function() {},
  cleanUrl: function(a) {
    return a ? a.replace(/`/g, "").trim() : ""
  },
  navigateToDrama: function(a) {
    if (a && a.path && a.srcAppId || a.extPath || a.extSrcAppid) {
      var e = a.path || a.extPath;
      if (this.data.extInfo) {
        var t = e.includes("?") ? "&" : "?";
        e = e + t + "_wxExtInfo=" + encodeURIComponent(this.data.extInfo)
      }
      wx.openEmbeddedMiniProgram({
        appId: "wx404dde55fb12df78",
        path: e,
        extraData: {
          refid: this.data.wxrefid,
          extInfo: this.data.extInfo
        },
        envVersion: "release",
        success: function() {
          console.log("半屏跳转成功")
        },
        fail: function(a) {
          console.error("半屏跳转失败，降级为全屏跳转", a), wx.navigateToMiniProgram({
            appId: "wx404dde55fb12df78",
            path: e,
            success: function() {
              console.log("全屏跳转成功")
            },
            fail: function(a) {
              console.error("全屏跳转也失败", a)
            }
          })
        }
      })
    }
  },
  loadRecommendList: function() {
    var a = arguments,
      e = this;
    return o(n().mark((function t() {
      var r, o, i, c, d;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return (!(a.length > 0 && void 0 !== a[0]) || a[0]) && e.setData({
              loading: !0,
              showEmpty: !1
            }), t.prev = 2, t.next = 5, s.default.getRecommendTop({
              data: {
                pageSize: 6,
                pageIndex: 1
              }
            });
          case 5:
            (r = t.sent) && 0 === r.code ? ((o = r.data.list || []).forEach((function(a) {
              a.coverUrl = e.cleanUrl(a.coverUrl)
            })), e.setData({
              recommendList: o,
              rankList1: o.slice(0, 4),
              showEmpty: 0 === o.length,
              loading: !1
            }), i = o.slice(0, 4).map((function(a) {
              return a.dramaName
            })).join("，"), c = "^".concat(e.data.wxrefid, "^轮播：").concat(i, "^"), s.default.traceEv("^榜单模块^", c, "流量-短剧", "曝光"), d = "^".concat(e.data.wxrefid, "^轮播list：").concat(i, "^"), s.default.traceEv("^榜单模块^", d, "流量-短剧", "曝光"), o.length > 0 && (e.setData({
              currentRankImage: o[0].coverUrl,
              rankImageIndex: 0
            }), e.startRankImageTimer())) : e.setData({
              showEmpty: !0,
              loading: !1
            }), t.next = 12;
            break;
          case 9:
            t.prev = 9, t.t0 = t.catch(2), console.error("获取推荐列表失败", t.t0), e.setData({
              showEmpty: !0,
              loading: !1
            });
          case 12:
            e.setData({
              loading: !1
            });
          case 13:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [2, 9]
      ])
    })))()
  },
  startRankImageTimer: function() {
    var a = this;
    this.stopRankImageTimer(), this.data.rankTimer = setInterval((function() {
      var e = a.data.rankList1 || [];
      if (e.length > 0) {
        var t = a.data.rankImageIndex + 1;
        t >= e.length && (t = 0), a.setData({
          currentRankImage: e[t].coverUrl,
          rankImageIndex: t
        });
        var r = e[t];
        s.default.traceEv("^榜单模块^", "^".concat(a.data.wxrefid, "^轮播：").concat(r.dramaName, "^"), "流量-短剧", "曝光")
      }
    }), 4e3)
  },
  stopRankImageTimer: function() {
    this.data.rankTimer && (clearInterval(this.data.rankTimer), this.data.rankTimer = null)
  },
  onCoverError: function(a) {
    var e = this,
      t = a.currentTarget.dataset.index,
      n = "cover_".concat(t),
      o = this.data.coverErrorRetry[n] || 0;
    if (console.log("榜单第".concat(t + 1, "个封面图加载失败，重试次数:"), o), o < 2) {
      var i = r(this.data.rankList1),
        s = i[t].coverUrl;
      this.data.coverErrorRetry[n] = o + 1, i[t].coverUrl = "", this.setData({
        rankList1: i
      }, (function() {
        setTimeout((function() {
          i[t].coverUrl = s + "?retry=" + o, e.setData({
            rankList1: i
          })
        }), 50)
      }))
    } else {
      var c = r(this.data.rankList1);
      c[t].coverUrl = this.data.defaultCover, this.setData({
        rankList1: c
      }), console.log("榜单第".concat(t + 1, "个封面图加载失败，使用默认图"))
    }
  },
  onRankImageError: function(a) {
    var e = this,
      t = a.currentTarget.dataset.index,
      r = "big_".concat(t),
      n = this.data.coverErrorRetry[r] || 0;
    console.log("轮播大图第".concat(t + 1, "个封面图加载失败，重试次数:"), n), n < 2 ? (this.data.coverErrorRetry[r] = n + 1, this.setData({
      currentRankImage: ""
    }, (function() {
      setTimeout((function() {
        e.setData({
          currentRankImage: e.data.rankList1[t].coverUrl + "?retry=" + n
        })
      }), 50)
    }))) : (this.setData({
      currentRankImage: this.data.defaultCover
    }), console.log("轮播大图第".concat(t + 1, "个封面图加载失败，使用默认图")))
  },
  onRetry: function() {
    this.loadBaseData()
  },
  onRankTap: function(a) {
    var e = a.currentTarget.dataset.index,
      t = a.currentTarget.dataset.item;
    this.setData({
      rankImageIndex: e,
      currentRankImage: this.data.rankList1[e].coverUrl
    }), s.default.traceEv("^榜单模块^", "^".concat(this.data.wxrefid, "^榜单list:").concat(t.dramaName, "^"), "流量-短剧", "点击"), this.navigateToDrama(t)
  },
  onRankImageTap: function() {
    var a = this.data.rankList1[this.data.rankImageIndex];
    a && (s.default.traceEv("^榜单模块^", "^".concat(this.data.wxrefid, "^轮播：").concat(a.dramaName, "^"), "流量-短剧", "点击"), this.navigateToDrama(a))
  },
  onRankTouchStart: function(a) {
    var e = a.currentTarget.dataset.index;
    this.setData({
      rankImageIndex: e,
      currentRankImage: this.data.rankList1[e].coverUrl
    }), this.stopRankImageTimer()
  },
  onRankTouchEnd: function() {
    this.startRankImageTimer()
  },
  onRecommendTap: function(a) {
    var e = a.detail.item;
    console.log("点击短剧", e)
  },
  onLoaded: function(a) {
    console.log("● loaded - 渲染完成:", a.detail), this.setData({
      showHotRealshot: !0
    })
  },
  onSkitError: function(a) {
    this.setData({
      showHotRealshot: !1,
      skitParams: ""
    })
  },
  onExposeSkit: function(a) {
    var e = a.detail || {},
      t = (e.timeStamp, e.dramaId),
      r = (e.srcAppid, e.isValid),
      n = e.wxrefid;
    if (!r) {
      var o = "^".concat(n || this.data.wxrefid, "^").concat(t, "^");
      s.default.traceEv("^热门短剧盒子^", o, "流量-短剧", "曝光")
    }
  },
  onTapSkit: function(a) {
    var e = a.detail || {},
      t = e.dramaId,
      r = e.wxrefid,
      n = "^".concat(r || this.data.wxrefid, "^").concat(t, "^");
    s.default.traceEv("^热门短剧盒子^", n, "流量-短剧", "点击")
  },
  onReachBottom: function() {
    if ("A" != this.data.abTestVersion) {
      var a = this.selectComponent("#hot-realshot");
      a && "function" == typeof a.loadNextPage && a.loadNextPage()
    } else {
      var e = this.data.currentTab;
      "hot" === e ? this.loadHotDrama() : "rank" === e && this.loadWeekRank()
    }
  },
  onTabChange: function(a) {
    var e = a.currentTarget.dataset.tab;
    this.data.currentTab !== e && (this.setData({
      currentTab: e,
      waterfallList: {
        left: [],
        right: []
      }
    }), this.data.tabLoaded[e] ? this.processWaterfallData() : this.loadTabData(e))
  },
  loadTabData: function(a) {
    var e = this;
    return o(n().mark((function r() {
      return n().wrap((function(r) {
        for (;;) switch (r.prev = r.next) {
          case 0:
            if ("hot" !== a) {
              r.next = 6;
              break
            }
            return r.next = 3, e.loadHotDrama();
          case 3:
            s.default.traceEv("^tab^", "热门推荐", "流量-短剧", "点击"), r.next = 11;
            break;
          case 6:
            if (r.t0 = "rank" === a, !r.t0) {
              r.next = 11;
              break
            }
            return r.next = 10, e.loadWeekRank();
          case 10:
            s.default.traceEv("^tab^", "大家都在看", "流量-短剧", "点击");
          case 11:
            e.setData(t({}, "tabLoaded.".concat(a), !0)), e.processWaterfallData();
          case 13:
          case "end":
            return r.stop()
        }
      }), r)
    })))()
  },
  loadHotDrama: function() {
    var a = this;
    return o(n().mark((function t() {
      var o, i, c, d, l, u, h, m;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (a.data.hotDramaLoading || !a.data.hotDramaHasMore) {
              t.next = 12;
              break
            }
            return a.setData({
              hotDramaLoading: !0
            }), t.prev = 2, t.next = 5, s.default.getHotDrama({
              data: {
                pageIndex: a.data.hotDramaPageIndex,
                scrollId: a.data.hotDramaScrollId || "",
                pageSize: 8
              }
            });
          case 5:
            (o = t.sent) && 0 === o.code ? (l = (null === (i = o.data) || void 0 === i ? void 0 : i.list) || [], u = l.map((function(t) {
              return e(e({}, t), {}, {
                coverUrl: a.cleanUrl(t.extCoverUrl || t.coverUrl),
                dramaName: t.extDramaName || t.dramaName,
                theme: t.extTheme || t.theme || t.extStyle || "",
                heat: t.extHeat || t.heat || "",
                tag: t.extTag || ""
              })
            })), h = [].concat(r(a.data.hotDramaList), r(u)), m = h.map((function(a) {
              return a.dramaName
            })).join("，"), s.default.traceEv("^热门推荐", m, "流量-短剧", "曝光"), a.setData({
              hotDramaList: h,
              hotDramaPageIndex: a.data.hotDramaPageIndex + 1,
              hotDramaScrollId: (null === (c = o.data) || void 0 === c ? void 0 : c.scrollId) || "",
              hotDramaHasMore: !!(void 0 !== (null === (d = o.data) || void 0 === d ? void 0 : d.hasMore) ? o.data.hasMore : l.length > 0),
              hotDramaLoading: !1,
              hotDramaSuccess: l.length > 0
            }), a.processWaterfallData()) : a.setData({
              hotDramaLoading: !1,
              hotDramaHasMore: !1,
              hotDramaSuccess: !1
            }), t.next = 12;
            break;
          case 9:
            t.prev = 9, t.t0 = t.catch(2), a.setData({
              hotDramaLoading: !1,
              hotDramaSuccess: !1
            });
          case 12:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [2, 9]
      ])
    })))()
  },
  loadHistoryRecord: function() {
    var a = this;
    return o(n().mark((function t() {
      var r, o, i, c;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.prev = 0, t.next = 3, s.default.getHistoryWatch({
              data: {
                pageIndex: 1,
                pageSize: 1
              }
            });
          case 3:
            (r = t.sent) && 0 === r.code && (i = (null === (o = r.data) || void 0 === o ? void 0 : o.list) || []).length > 0 && (c = i[0], a.setData({
              historyRecord: e(e({}, c), {}, {
                coverUrl: a.cleanUrl(c.extCoverUrl || c.coverUrl),
                dramaName: c.extDramaName || c.dramaName,
                theme: c.extTheme || c.theme || c.extStyle || "",
                heat: c.extHeat || c.heat || "",
                tag: c.extTag || "",
                isHistory: !0
              })
            }), s.default.traceEv("^热门推荐", "历史观看：" + c.dramaName + "^已看" + c.serialNo, "流量-短剧", "曝光")), t.next = 10;
            break;
          case 7:
            t.prev = 7, t.t0 = t.catch(0), console.error("获取历史记录失败", t.t0);
          case 10:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [0, 7]
      ])
    })))()
  },
  loadWeekRank: function() {
    var a = this;
    return o(n().mark((function t() {
      var o, i, c, d, l, u, h, m;
      return n().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (a.data.weekRankLoading || !a.data.weekRankHasMore) {
              t.next = 12;
              break
            }
            return a.setData({
              weekRankLoading: !0
            }), t.prev = 2, t.next = 5, s.default.getWeekRank({
              data: {
                pageIndex: a.data.weekRankPageIndex,
                scrollId: a.data.weekRankScrollId || "",
                pageSize: 8
              }
            });
          case 5:
            (o = t.sent) && 0 === o.code ? (l = (null === (i = o.data) || void 0 === i ? void 0 : i.list) || [], u = l.map((function(t) {
              return e(e({}, t), {}, {
                coverUrl: a.cleanUrl(t.extCoverUrl || t.coverUrl),
                dramaName: t.extDramaName || t.dramaName,
                theme: t.extTheme || t.theme || t.extStyle || "",
                heat: t.extHeat || t.heat || "",
                tag: t.extTag || ""
              })
            })), h = [].concat(r(a.data.weekRankList), r(u)), m = h.map((function(a) {
              return a.dramaName
            })).join("，"), s.default.traceEv("^大家都在看", m, "流量-短剧", "曝光"), a.setData({
              weekRankList: h,
              weekRankPageIndex: a.data.weekRankPageIndex + 1,
              weekRankScrollId: (null === (c = o.data) || void 0 === c ? void 0 : c.scrollId) || "",
              weekRankHasMore: !!(void 0 !== (null === (d = o.data) || void 0 === d ? void 0 : d.hasMore) ? o.data.hasMore : l.length > 0),
              weekRankLoading: !1,
              weekRankSuccess: !0
            }), a.processWaterfallData()) : a.setData({
              weekRankLoading: !1,
              weekRankHasMore: !1,
              weekRankSuccess: !1
            }), t.next = 12;
            break;
          case 9:
            t.prev = 9, t.t0 = t.catch(2), console.error("获取排行榜失败", t.t0), a.setData({
              weekRankLoading: !1,
              weekRankSuccess: !1
            });
          case 12:
          case "end":
            return t.stop()
        }
      }), t, null, [
        [2, 9]
      ])
    })))()
  },
  processWaterfallData: function() {
    var a = this.data.currentTab,
      t = "hot" === a ? this.data.hotDramaList : this.data.weekRankList,
      r = "hot" === a ? this.data.historyRecord : null,
      n = [],
      o = [],
      i = !1;
    t.forEach((function(a, t) {
      0 === t && r && !i && (o.push(e(e({}, r), {}, {
        isHistory: !0
      })), i = !0), t % 2 == 0 ? n.push(e(e({}, a), {}, {
        isHistory: !1
      })) : o.push(e(e({}, a), {}, {
        isHistory: !1
      }))
    })), this.setData({
      waterfallList: {
        left: n,
        right: o
      }
    })
  },
  onWaterfallItemTap: function(a) {
    var e = a.currentTarget.dataset.item,
      t = "hot" === this.data.currentTab ? "^热门推荐" : "^大家都在看";
    e.isHistory ? s.default.traceEv(t, "历史观看：" + e.dramaName + "^已看" + e.serialNo, "流量-短剧", "点击") : s.default.traceEv(t, e.dramaName, "流量-短剧", "点击"), this.navigateToDrama(e)
  },
  onPageScroll: function(a) {
    var e = a.scrollTop;
    this.setData({
      isTabFixed: e >= 300
    })
  },
  onHide: function() {
    this.stopRankImageTimer(), this.ensureClearVisitNotice()
  },
  ensureClearVisitNotice: function() {
    this.data.isShowNotice && s.default.clearVisitNotice({
      data: {}
    }).catch((function(a) {
      console.error("清除访问通知失败", a)
    }))
  },
  onShareAppMessage: function() {
    return {
      path: "/page/activetemplate/realshot/realshot?wxrefid=2000642052"
    }
  },
  openDramaPopup: function() {
    var a = this;
    return o(n().mark((function e() {
      var t, r, o, i;
      return n().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, e.next = 3, s.default.getPopupDrama({
              data: {
                refid: a.data.wxrefid
              }
            });
          case 3:
            (t = e.sent) && 0 === t.code && ((o = (null === (r = t.data) || void 0 === r ? void 0 : r.list) || []).forEach((function(e) {
              e.coverUrl = a.cleanUrl(e.extCoverUrl)
            })), i = o.map((function(a) {
              return a.extDramaName || a.dramaName
            })).join("，"), s.default.traceEv("^推荐弹窗^", i, "流量-短剧", "曝光"), a.setData({
              dramaPopupList: o,
              dramaPopupIndex: 0,
              isAnimating: !1,
              autoPlayCount: 0,
              hasAutoPlayed: !1,
              isUserTouched: !1
            }), o.length >= 3 && (a.setData({
              showDramaPopup: !0
            }), setTimeout((function() {
              a.startAutoPlayOnce()
            }), 500))), e.next = 10;
            break;
          case 7:
            e.prev = 7, e.t0 = e.catch(0), console.error("获取弹屏数据失败", e.t0);
          case 10:
          case "end":
            return e.stop()
        }
      }), e, null, [
        [0, 7]
      ])
    })))()
  },
  closeDramaPopup: function() {
    this.setData({
      showDramaPopup: !1
    }), s.default.traceEv("^推荐弹窗^", "关闭按钮", "流量-短剧", "点击")
  },
  onDramaItemTap: function(a) {
    this.stopAutoPlay();
    var e = parseInt(a.currentTarget.dataset.index);
    this.setData({
      dramaPopupIndex: e
    })
  },
  startAutoPlayOnce: function() {
    var a = this,
      e = this.data.dramaPopupList;
    e.length <= 1 || (this.data.autoPlayTimer = setInterval((function() {
      var t = a.data.dramaPopupIndex,
        r = t === e.length - 1 ? 0 : t + 1,
        n = a.data.autoPlayCount + 1;
      a.setData({
        dramaPopupIndex: r,
        autoPlayCount: n
      }), n >= e.length && (a.stopAutoPlay(), a.setData({
        hasAutoPlayed: !0
      }))
    }), 500))
  },
  stopAutoPlay: function() {
    this.data.autoPlayTimer && (clearInterval(this.data.autoPlayTimer), this.data.autoPlayTimer = null)
  },
  onDramaWatchTap: function() {
    var a = this.data.dramaPopupList[this.data.dramaPopupIndex];
    console.log("点击播放按钮:", a), s.default.traceEv("^推荐弹窗^", a.extDramaName, "流量-短剧", "点击"), a && this.navigateToDrama(a), this.closeDramaPopup()
  },
  onDramaSwiperChange: function(a) {
    this.setData({
      isUserTouched: !0
    }), this.stopAutoPlay();
    var e = a.detail.current,
      t = this.data.dramaPopupList;
    this.setData({
      dramaPopupIndex: e % t.length
    })
  },
  onDramaAnimationFinish: function() {
    this.data.dramaPopupList.length >= 3 && !this.data.isUserTouched && !this.data.hasAutoPlayed && this.startAutoPlayOnce()
  },
  onShareTimeline: function() {
    return {
      query: "wxrefid=2000642052"
    }
  }
});