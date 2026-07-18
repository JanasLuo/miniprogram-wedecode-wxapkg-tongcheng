var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../@babel/runtime/helpers/defineProperty"),
  o = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = (e(require("../../../../../util/regenerator-runtime")), e(require("../../../../../util/util"))),
  i = e(require("../../../../../util/common")),
  r = e(require("../../../../../util/userInfo")),
  c = require("../../../../hotelfw/js/nextTick"),
  s = require("../../util/index"),
  m = require("../../store/index"),
  d = m.commonVm.storage,
  u = {},
  p = !1;
Component({
  properties: {},
  data: {
    wideScreen: !1,
    projectId: "",
    projectName: "",
    obj: null,
    isShow: !1,
    maskcss: "",
    bodycss: "",
    closecss: "",
    options: {},
    hasData: !1,
    hasShowEvent: !1
  },
  lifetimes: {
    attached: function() {
      var e = this;
      this.data.pageOptions = wx.tcUtil.getPage().options;
      try {
        getApp().commonEvent.listen((function(t) {
          var n = wx.tcUtil.get(t, "Data.comconfig.bigEvent", !1);
          e.setData({
            bigEvent: n
          })
        }))
      } catch (e) {}
    }
  },
  pageLifetimes: {
    resize: function(e) {
      this.setState({
        wideScreen: m.commonVm.isWideScreen(e.size)
      })
    }
  },
  methods: {
    setState: c.setState,
    a: function() {},
    init: function(e) {
      var t = this;
      return this.setState({
        wideScreen: m.commonVm.isWideScreen()
      }), this.setState({
        options: e || {}
      }), (0, s.getUnionid)((function() {
        wx.tcCommon.getPrivacyAuthorization(1).then((function(e) {
          e && e.agree && t._getData()
        }))
      })), this
    },
    _getData: function() {
      var e = this;
      r.default.getMemberGrade().then((function(t) {
        e.getData(t)
      })).catch((function() {
        e.getData()
      }))
    },
    getData: function(e) {
      var a = this;
      return o(t().mark((function o() {
        var i, c, s, l, h, f, w, g, v, I, x, S, b, y, j, D, U, T, k, P, E, N, C, L, q, V, O, R, M, A, G, Y, _, z, B, J, H, K, W, $, F, Q, X, Z, ee, te, ne, oe, ae, ie, re;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (d = m.commonVm.storage, i = a.data.options, c = +wx.tcUtil.get(i, "data.projectId", ""), s = wx.tcUtil.get(i, "data.projectName", ""), l = wx.tcUtil.get(i, "data.screenIndex", ""), h = wx.tcUtil.get(i, "data.notLock", ""), c) {
                t.next = 4;
                break
              }
              return t.abrupt("return");
            case 4:
              if (a.setState({
                  projectId: c,
                  projectName: s
                }), l || !u[c]) {
                t.next = 6;
                break
              }
              return t.abrupt("return", void(i.complete && i.complete({
                data: null,
                isShow: !1,
                isLock: !0
              })));
            case 6:
              if (h) {
                t.next = 10;
                break
              }
              if (!p) {
                t.next = 9;
                break
              }
              return t.abrupt("return");
            case 9:
              l || h || (u[c] = !0), p = !0;
            case 10:
              return f = wx.tcUtil.getUser(), w = f.openId, g = f.unionId, v = f.encryOpenId, I = f.aesUnionId, x = f.sectoken, t.t0 = wx.tcUtil, t.next = 19, r.default.getElongCardNo();
            case 19:
              return t.t1 = t.sent, S = t.t0.get.call(t.t0, t.t1, "cardNo", ""), b = m.commonVm.getLocInfo(), y = b.cityId, j = b.city, D = b.provinceID, U = b.province, T = b.lat, k = b.lng, P = (P = d.screenInfo[c] || []).filter((function(e) {
                return e && e.timeout && e.timeout > Date.now()
              })), E = getApp().globalData, N = E.wallet, C = void 0 === N ? "" : N, L = E.scene, q = void 0 === L ? "" : L, V = wx.tcUtil.getLocInfo() || {}, O = ",,," == (O = [V.country || "", V.province || "", V.city || "", V.region || ""].join(",")) ? "" : O, R = 1019 == q && 1 == C ? 1 : 1019 == q && 2 == C ? 2 : 3, A = (M = e || {}).grade, G = void 0 === A ? "" : A, Y = M.gradeName, _ = void 0 === Y ? "" : Y, z = a.data.pageOptions || {}, B = z.if, J = void 0 === B ? "" : B, H = z.of, K = void 0 === H ? "" : H, W = z.ch, $ = void 0 === W ? "" : W, t.next = 47, new Promise((function(e) {
                var t;
                m.commonVm.requestData((t = {
                  method: "POST",
                  url: "https://wx.17u.cn/xcxhomeapi/home/screen",
                  canDomainDemotion: !0,
                  data: {
                    projectId: c,
                    wallet: C,
                    scene: q,
                    entrance: R,
                    permanentPath: O,
                    refId: getApp().globalData.wxrefid || "",
                    cityId: y,
                    cityName: j,
                    provinceID: D,
                    provinceName: U,
                    PermanentCityId: y,
                    PermanentCityName: j,
                    PermanentProvinceId: D,
                    PermanentProvinceName: U,
                    PermanentLon: k,
                    PermanentLat: T,
                    SerialFilter: P.map((function(e) {
                      return e.key
                    })),
                    screenIndex: l,
                    lastShow: a.getLastShow(),
                    unionid: g,
                    openid: w,
                    encryunionId: I,
                    encryopenid: v,
                    CurrentCardNo: S,
                    grade: G,
                    gradeName: _,
                    if: J,
                    of: K,
                    ch: $
                  },
                  header: {
                    unionid: g,
                    openid: w,
                    encryunionId: I,
                    encryopenid: v,
                    CurrentCardNo: S,
                    sectoken: x
                  },
                  timeout: 8e3
                }, n(t, "method", "POST"), n(t, "fail", (function() {
                  u[c] = !1
                })), n(t, "complete", (function(t) {
                  p = !1, e(t)
                })), t))
              }));
            case 47:
              if (F = t.sent, Q = wx.tcUtil.get(F, "data.Data.IsShow"), (X = wx.tcUtil.get(F, "data.Data.Pop.EnName", "")) && P.filter((function(e) {
                  return e && e.key == X
                })).length && (Q = !1), Z = wx.tcUtil.get(F, "data.Data.Pop.SubTitile", ""), ee = Z.indexOf("#adrecharge#") < 0, te = Q && ee ? wx.tcUtil.get(F, "data.Data.Pop", null) : null, ne = wx.tcUtil.get(F, "data.ServerTime", Date.now()), ne = wx.tcDate(ne).format(), !l && a.filterByImg(te, ne) && (a.setScreenInfo(te, c), te = null), Z && !ee && ((oe = wx.tcUtil.get(F, "data.Data.Pop") || {}).tabName = s, oe.cityId = y, m.commonVm.comPopEvent({
                  n: oe,
                  action: "显示"
                })), te) {
                t.next = 55;
                break
              }
              return t.abrupt("return", void(i.complete && i.complete({
                data: te,
                isShow: !1
              })));
            case 55:
              [10, 20, 30, 40, 70, 120].indexOf(c) >= 0 && (u[10] = u[20] = u[30] = u[40] = u[70] = u[120] = !0), te.projectId = c, te.projectName = s, te.tabName = s, te._cityId = y, te.cityId = y, a.setState({
                obj: te
              }), 10 === te.ScreenType && setTimeout((function() {
                a.clear()
              }), 5e3), ae = (0 === te.ScreenType || 4 === te.ScreenType || 11 === te.ScreenType) && (te.ScreenCode || te.ImageUrl), ie = 1 == te.ScreenType && te.MemberGift && te.MemberGift.Gift && te.MemberGift.Gift.length, re = 10 === te.ScreenType, Q = ae || ie || re, a.data.hasData = Q, i.complete && i.complete({
                data: te,
                isShow: Q
              }), a.showEvent(), a.setLastShow();
            case 58:
            case "end":
              return t.stop()
          }
        }), o)
      })))()
    },
    getLastShow: function() {
      var e = [],
        t = wx.tcDate().format();
      return Object.keys(d.popLastShow).forEach((function(n) {
        var o = d.popLastShow[n];
        o && o.Date == t && e.push(o)
      })), e
    },
    setLastShow: function() {
      var e = this.data.obj,
        t = d.popLastShow[e.projectId] || {
          Count: 0
        },
        n = wx.tcDate().format();
      t.Date != n && (t = {
        Count: 0
      }), t = {
        ProjectId: e.projectId,
        IndexId: e.IndexId,
        Date: wx.tcDate().format(),
        LastTime: wx.tcDate().format("YYYY-MM-DD HH:mm:ss"),
        Count: t.Count + 1
      }, d.popLastShow[e.projectId] = t, m.commonVm.setStorage()
    },
    filterByImg: function(e, t) {
      if (e && e.ImageUrl && !e.ScreenCode) {
        var n = d.screenImgObj,
          o = e.ImageUrl,
          a = n && n[t] && n[t][o] ? n[t][o] : "";
        if (o && a) return !0;
        n[t] = n[t] || {}, n[t][o] = 1, d.screenImgObj = n, m.commonVm.setStorage()
      }
    },
    show: function() {
      return this.setState({
        isShow: !0
      }), this.showEvent(), this
    },
    showEvent: function() {
      var e = this.data,
        t = e.hasData,
        n = e.isShow,
        o = e.hasShowEvent,
        a = e.projectId,
        i = e.projectName,
        r = e.obj;
      t && n && !o && (this.data.hasShowEvent = !0, this.tcTrackEvent("", "显示"), m.commonVm.comPopEvent({
        n: r,
        action: "显示"
      }), wx.homeUtil.commonVm.screenShow({
        projectId: a,
        projectName: i
      }), this.setScreenInfo(r, a))
    },
    setScreenInfo: function(e, t) {
      if (e.EnName && e.ExpiredTime) {
        var n = d.screenInfo[t] || [];
        (n = n.filter((function(e) {
          return e && e.timeout && e.timeout > Date.now()
        }))).push({
          key: e.EnName,
          timeout: wx.tcDate(e.ExpiredTime).valueOf()
        }), d.screenInfo[t] = n, m.commonVm.setStorage()
      }
    },
    jump: function() {
      var e = this.data,
        t = e.obj,
        n = e.options;
      if (t)
        if (n.jump && n.jump({
            data: t
          }), this.tcTrackEvent("", "点击"), m.commonVm.comPopEvent({
            n: t,
            action: "点击"
          }), t.NeedReceive) this.needReceive();
        else {
          var o = t.RedirectUrl || "",
            a = 3 == t.JumpType && t.MiniAppId ? t.MiniAppId : "";
          4 != t.JumpType && wx.homeUtil.navigateTo({
            url: o,
            appId: a,
            embeddedApp: t.SplitScreen
          }), this.clear();
          var i = wx.tcUtil.get(n, "data.projectId", "");
          wx.homeUtil.commonVm.screenJump({
            projectId: i
          })
        }
    },
    close: function(e) {
      var t = wx.tcUtil.get(e, "currentTarget.dataset.type", ""),
        n = this.data,
        o = n.obj,
        a = n.options;
      a.close && a.close({
        data: o,
        closeType: t
      }), this.tcTrackEvent("", "关闭"), m.commonVm.comPopEvent({
        n: o,
        action: "关闭"
      }), this.clear();
      var i = wx.tcUtil.get(a, "data.projectId", "");
      wx.homeUtil.commonVm.screenClose({
        projectId: i
      })
    },
    clear: function() {
      var e = this;
      setTimeout((function() {
        e.setState({
          obj: null,
          isShow: !1
        })
      }))
    },
    needReceive: function() {
      var e = this;
      return o(t().mark((function n() {
        var o, i, r, c, s, m, d, u, p, l, h;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = e.data.obj, i = o.ReceiveKey, r = o.ReceiveUrl, c = o.ScreenCode, s = wx.tcUtil.getUser(), m = s.openId, d = s.unionId, u = s.encryOpenId, p = s.sectoken, t.next = 11, new Promise((function(e) {
                a.default.requestData({
                  url: r,
                  method: "POST",
                  data: {
                    openid: m,
                    unionid: d,
                    encryopenid: u,
                    ReceiveKey: i
                  },
                  header: {
                    sectoken: p
                  },
                  timeout: 8e3,
                  fail: function() {},
                  complete: function(t) {
                    e(t)
                  }
                })
              }));
            case 11:
              l = t.sent, 1 === (h = +wx.tcUtil.get(l, "data.Data.sendMileage")) ? (e.setState({
                "obj.ScreenCode": (c || "").replace(/(<img class="btn".*src=")([^"]*)(")/, "$1https://file.40017.cn/touchweixinqq/wxapp/img/prophet/btn2.png$3")
              }), wx.showToast({
                title: "领取成功",
                mask: !0,
                icon: "none"
              })) : 2 === h ? (wx.showToast({
                title: "活动领取次数超限",
                mask: !0,
                icon: "none"
              }), e.clear()) : 3 === h ? (wx.showToast({
                title: "弹屏已超时",
                mask: !0,
                icon: "none"
              }), e.clear()) : wx.showToast({
                title: "网络错误",
                mask: !0,
                icon: "none"
              });
            case 14:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    tcTrackEvent: function(e, t, n, o, a) {
      var r = this.data,
        c = r.obj,
        s = r.options;
      c && (n = n || {
        0: "普通",
        1: "联合发券",
        4: "先知",
        10: "酒店收藏浏览引导",
        11: "酒店体验卡"
      } [c.ScreenType] || "普通", o = o || "^项目:".concat(s.data.projectName || "", "^名称:").concat(c.Title, "^缩写:").concat(c.EnName, "^用户标签:").concat(c.CrowdName, "^场景id:").concat(c.SceneId, "^IndexId:").concat(c.IndexId, "^业务线:").concat(c.BusinessLine || "", "^城市:").concat(c._cityId, "^"), i.default.ev(wx.tcUtil.getPageRoute(), a || 2e3, n, o, e || "微信同程入口-小程序-弹屏", t))
    }
  }
});