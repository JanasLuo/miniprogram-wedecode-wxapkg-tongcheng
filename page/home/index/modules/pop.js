var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../../../@babel/runtime/helpers/slicedToArray"),
  n = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = e(require("../../../../util/userInfo")),
  c = (e(require("../../../../util/util")), e(require("../../../../util/common"))),
  r = require("../../../components/subscription/subscriptionCom"),
  i = require("../store/index"),
  s = {
    0: "10",
    1: "20",
    2: "30",
    3: "40",
    24: "70",
    33: "120"
  },
  d = {
    0: "火车票",
    1: "机票",
    2: "汽车票",
    3: "酒店",
    24: "旅游",
    33: "用车"
  },
  m = {
    0: "火车票",
    1: "机票",
    2: "汽车票",
    3: "酒店",
    24: "旅游",
    33: "打车"
  },
  p = i.commonVm.storage,
  u = i.commonVm.createABTest("20260528_jiudiantanpingchunjingzu"),
  h = {
    methods: {
      getScreen: function(e) {
        var t = this;
        wx.tcCommon.getPrivacyAuthorization(1).then((function(n) {
          t._getScreen(e, n.agree)
        }))
      },
      _getScreen: function(e, t) {
        var c = this;
        return o(n().mark((function r() {
          var s, d, m, p, u, h, l;
          return n().wrap((function(r) {
            for (;;) switch (r.prev = r.next) {
              case 0:
                if (s = e || c.data, d = s.active, m = i.commonVm.screen.isGet, p = i.commonVm.screen.hasGet[d], u = i.commonVm.screen.showNum >= 1, h = c.isPureHotelTab(e), r.t0 = m || p || u || !t, r.t0) {
                  r.next = 9;
                  break
                }
                if (r.t1 = h, !r.t1) {
                  r.next = 8;
                  break
                }
                return r.next = 7, o(n().mark((function e() {
                  var t, o;
                  return n().wrap((function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return e.next = 2, i.commonVm.getConfigData();
                      case 2:
                        return o = e.sent, e.abrupt("return", !(null == o || null === (t = o.hotel) || void 0 === t || !t.popShow) && new Promise((function(e) {
                          var t = "20240826_chunjingTP";
                          a.default.getAbTesting([t], (function(n) {
                            var o = n[t];
                            e("A" == o)
                          }))
                        })));
                      case 4:
                      case "end":
                        return e.stop()
                    }
                  }), e)
                })))();
              case 7:
                r.t1 = !r.sent;
              case 8:
                r.t0 = r.t1;
              case 9:
                if (!r.t0) {
                  r.next = 11;
                  break
                }
                return r.abrupt("return", void c.setState({
                  PopAdvertLoading: !0
                }));
              case 11:
                i.commonVm.screen.isGet = !0, l = wx.tcUtil.getUser().elCardNo, a.default.getMemberGrade().then((function(t) {
                  var n = t || {},
                    o = n.grade,
                    a = n.gradeName;
                  c.getScreenAjax({
                    tabIndexObj: e,
                    elCardNo: l,
                    d: h,
                    grade: o,
                    gradeName: a
                  })
                })).catch((function() {
                  c.getScreenAjax({
                    tabIndexObj: e,
                    elCardNo: l,
                    d: h
                  })
                }));
              case 14:
              case "end":
                return r.stop()
            }
          }), r)
        })))()
      },
      getScreenAjax: function(e) {
        var a = this,
          r = (e.tabIndexObj || this.data).active,
          p = s[r] || "",
          h = d[r],
          l = wx.tcUtil.getUser(),
          g = l.openId,
          f = l.unionId,
          S = l.encryOpenId,
          I = this.getProjectName(e.tabIndexObj),
          w = i.commonVm.getLocInfo(),
          x = w.cityId,
          v = w.city,
          b = w.provinceID,
          y = w.province,
          P = w.lat,
          D = w.lng,
          j = wx.tcUtil.batchGetStorageSync(["home-showScreenArr-new", "ShowFlightGoods"]) || [],
          N = t(j, 2),
          A = N[0],
          C = void 0 === A ? [] : A,
          E = N[1],
          T = void 0 === E ? "" : E;
        if ((Array.isArray && !Array.isArray(C) || !C.push) && (C = []), C.length > 501) {
          var k = i.commonVm.setScreenArr(C, 500);
          C = k.arr, i.commonVm.storage.hasSetScreenArr || (this.tcTrackEvent("微信同程入口-小程序", "首页错误上报埋点", "弹屏缓存", "^".concat(k.len1, "^").concat(k.len2, "^").concat(k.len3, "^")), i.commonVm.setStorage({
            hasSetScreenArr: 1
          }))
        }
        var V = getApp().globalData,
          L = V.wallet,
          U = void 0 === L ? "" : L,
          M = V.scene,
          O = void 0 === M ? "" : M,
          _ = wx.tcUtil.getLocInfo() || {},
          G = [_.country || "", _.province || "", _.city || "", _.region || ""].join(",");
        G = ",,," == G ? "" : G;
        var q, R = 1019 == O && 1 == U ? 1 : 1019 == O && 2 == U ? 2 : 3,
          B = e || {},
          Y = B.grade,
          F = void 0 === Y ? "" : Y,
          H = B.gradeName,
          K = void 0 === H ? "" : H,
          Z = this.options || {},
          J = Z.if,
          Q = void 0 === J ? "" : J,
          X = Z.of,
          z = void 0 === X ? "" : X,
          W = Z.ch,
          $ = void 0 === W ? "" : W,
          ee = this.options.screenIndex || "",
          te = {
            openId: g,
            unionId: f,
            projectId: p,
            refId: this.data.wxrefid,
            encryopenid: S,
            currentCardNo: e.elCardNo,
            token: getApp().fp,
            wallet: U,
            scene: O,
            entrance: R,
            permanentPath: G,
            cityId: x,
            cityName: v,
            provinceID: b,
            provinceName: y,
            PermanentCityId: x,
            PermanentCityName: v,
            PermanentProvinceId: b,
            PermanentProvinceName: y,
            PermanentLon: D,
            PermanentLat: P,
            ShowFlightGoods: !T,
            Version: "v1.1",
            SerialFilter: C,
            screenIndex: ee,
            lastShow: this.getLastShow(),
            grade: F,
            gradeName: K,
            if: Q,
            of: z,
            ch: $
          };
        0 == r && (te.ExtData = wx.homeUtil.trainVm.getExtData()), i.commonVm.requestData({
          canDowngrade: !0,
          canDomainDemotion: !0,
          pagePath: "page/home/index/index",
          method: "POST",
          url: "https://wx.17u.cn/xcxhomeapi/home/screen",
          data: te,
          header: {
            sectoken: getApp().globalData.TCsectoken || ""
          },
          timeout: 6e3,
          success: (q = o(n().mark((function t(o) {
            var s, d, l, g, f, S, w, v, b;
            return n().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (3e3 == (s = o.data).RspCode && c.default.ev(wx.tcUtil.getPageRoute(), "2000", "接口问题", JSON.stringify(te), "微信同程入口-首页-小程序", h), !a.hasRetain) {
                    t.next = 4;
                    break
                  }
                  return t.abrupt("return");
                case 4:
                  if (d = (s = (s || {}).Data || {}).Pop, ee || (i.commonVm.screen.hasGet[r] = 1), l = s.IsShow && d && d.EnName && C.indexOf(d.EnName) < 0, g = ((d || {}).SubTitile || "").indexOf("#adrecharge#") < 0, f = !1, !l || !g || 3 != r) {
                    t.next = 12;
                    break
                  }
                  return t.next = 10, u.get();
                case 10:
                  S = t.sent, f = "A" == S, i.commonVm.ubtEvent("微信同程入口-小程序-弹屏纯净版", "曝光", "实验分流", "^分组:".concat(S, "^"));
                case 12:
                  if (!l || f || !g) {
                    t.next = 29;
                    break
                  }
                  if (d._cityId = x, d.ImageUrl = (d.ImageUrl || "").replace(/^http\:\/\//i, "https://"), d.isPop = !0, d.projectId = p, d.projectName = h, d.isAddDesktopPop = (d.SubTitile || "").indexOf("#addDesktopPop#") >= 0, d.isAdProjectList = (d.SubTitile || "").indexOf("#AdProjectList#") >= 0, d.isAdProjectList1 = (d.SubTitile || "").indexOf("#AdProjectList1#") >= 0, d.tabName = m[r] || "", d.active = r, d.cityId = x, !d.isAdProjectList && !d.isAdProjectList1 || "adprojectlist" != a.options.from) {
                    t.next = 24;
                    break
                  }
                  w = wx.tcUtil.JsonToQuery(a.options), t.t0 = (d.RedirectUrl = "".concat(d.RedirectUrl).concat(w), p), t.next = "10" === t.t0 ? 18 : "20" === t.t0 ? 20 : "40" === t.t0 ? 22 : 23;
                  break;
                case 18:
                  return d.adStartCity = a.options.fromcity, d.adEndCity = a.options.tocity, t.abrupt("break", 23);
                case 20:
                  return 0 == a.data.flightActive ? (d.adStartCity = a.options.fromCity, d.adEndCity = a.options.toCity) : 1 == a.data.flightActive && (d.adStartCity = a.options.dcn, d.adEndCity = a.options.acn), t.abrupt("break", 23);
                case 22:
                  d.adhotelCity = a.options.cityname;
                case 23:
                  d.ScreenCode && (d.ScreenCode = d.ScreenCode.replace("#adStartCity#", d.adStartCity).replace("#adEndCity#", d.adEndCity).replace("#adhotelCity#", d.adhotelCity)), d.isAdProjectList && setTimeout((function() {
                    a.data.showModalStatus && (wx.navigateTo({
                      url: d.RedirectUrl
                    }), a.setData({
                      showModalStatus: !1
                    }), i.commonVm.comPopEvent({
                      n: d,
                      action: "点击",
                      extendValue: {
                        actionType: "自动跳转"
                      }
                    }))
                  }), 6e3);
                case 24:
                  a.setState({
                    PopAdvert: d,
                    showModalStatus: !0,
                    showBackRetain: !0,
                    showBackRetain1: !0
                  }), a.setLastShow(), ee || i.commonVm.screen.showNum++, i.commonVm.screenShow({
                    projectId: p,
                    projectName: h
                  }), 3 != r || 2 != d.SendType && 10 != d.SendType || a.hotelPreload(!0), v = "业务线:".concat(d.BusinessLine || "", "^城市:").concat(d._cityId, "^"), 4 == d.ScreenType ? a.tcTrackEvent("同程艺龙小程序-首页先知弹屏", "显示", d.EnName, "^项目:".concat(h, "^用户标签:[").concat(d.CrowdName, "]^场景:").concat(d.SceneId, "^IndexId:").concat(d.IndexId, "^").concat(v)) : a.getEventTracker("", !0)("弹屏", "名称:".concat(d.EnName, "^显示^项目:").concat(I, "^IndexId:").concat(d.IndexId, "^").concat(v)), !d.isAddDesktopPop && i.commonVm.comPopEvent({
                    n: d,
                    action: "显示"
                  }), C.push(d.EnName), wx.setStorage({
                    key: "home-showScreenArr-new",
                    data: C
                  }), t.next = 30;
                  break;
                case 29:
                  !e.d && a.getfloat();
                case 30:
                  (l && !g || f) && (d.tabName = m[r] || "", d.cityId = x, b = f ? "微信同程入口-小程序-弹屏纯净版" : "", i.commonVm.comPopEvent({
                    n: d,
                    category: b,
                    action: "显示"
                  }));
                case 31:
                case "end":
                  return t.stop()
              }
            }), t)
          }))), function(e) {
            return q.apply(this, arguments)
          }),
          fail: function(t) {
            !e.d && a.getfloat()
          },
          complete: function() {
            i.commonVm.screen.isGet = !1, a.setState({
              PopAdvertLoading: !0
            })
          }
        })
      },
      getLastShow: function() {
        var e = [],
          t = wx.tcDate().format();
        return Object.keys(p.popLastShow).forEach((function(n) {
          var o = p.popLastShow[n];
          o && o.Date == t && e.push(o)
        })), e
      },
      setLastShow: function() {
        var e = this.data.PopAdvert,
          t = p.popLastShow[e.projectId] || {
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
        }, p.popLastShow[e.projectId] = t, i.commonVm.setStorage()
      },
      popClickEvent: function(e) {
        var t = e,
          n = "弹屏",
          o = "",
          a = "业务线:".concat(e.BusinessLine || "", "^城市:").concat(e._cityId, "^");
        e.isAddDesktopPop || (1 == e.ScreenType ? (n = "联合发券弹屏", o = "点击^弹屏:".concat(e.EnName, "^项目:").concat(e.projectName, "^IndexId:").concat(e.IndexId, "^").concat(a)) : 4 == e.ScreenType ? this.tcTrackEvent("同程艺龙小程序-首页先知弹屏", "点击", e.EnName, "^项目:".concat(e.projectName, "^用户标签:[").concat(e.CrowdName, "]^场景:").concat(e.SceneId, "^IndexId:").concat(e.IndexId, "^").concat(a)) : o = "名称:".concat(e.EnName, "^点击^项目:").concat(e.projectName, "^IndexId:").concat(e.IndexId, "^").concat(a)), !e.isAddDesktopPop && this.getEventTracker("", !0)(n, o), 3 == this.data.active && this.xlog.send("home_tab_hotel_tanceng"), !t.isAddDesktopPop && i.commonVm.comPopEvent({
          n: t,
          action: "点击"
        })
      },
      closeModal: function(e) {
        var t = this,
          n = wx.tcUtil.get(e, "currentTarget.dataset.jumpinfo") || wx.tcUtil.get(e, "detail.jumpinfo") || {},
          o = n;
        if (this.closeModalFn(e, n, o), 1 != n.IsSendCoupon) this.adSubscription();
        else {
          var a = this.getScreenaSubObj(n);
          a.account && a.tmplIds.length || this.adSubscription()
        }
        this.setData({
          showBackRetain: !1
        }), setTimeout((function() {
          t.setData({
            showBackRetain1: !1
          })
        }), 500), "back" == e.type && i.commonVm.comPopEvent({
          label: "返回",
          action: "关闭",
          n: {}
        }), !this.isPureHotelTab() && this.getfloat()
      },
      closeModalFn: function(e, t, n) {
        this.setState({
          showModalStatus: !1
        });
        var o = "",
          a = "业务线:".concat(t.BusinessLine || "", "^城市:").concat(t._cityId, "^");
        if (4 == t.ScreenType || (o = "名称:".concat(t.EnName, "^关闭^项目:").concat(t.projectName, "^IndexId:").concat(t.IndexId, "^").concat(a)), t.isAddDesktopPop);
        else if (4 == t.ScreenType) {
          var c = wx.tcUtil.get(e, "detail.type") || "";
          this.tcTrackEvent("同程艺龙小程序-首页先知弹屏", "1" == c ? "点击" : "关闭", t.EnName, "^项目:".concat(t.projectName, "^用户标签:[").concat(t.CrowdName, "]^场景:").concat(t.SceneId, "^IndexId:").concat(t.IndexId, "^").concat("1" == c ? "收下红包" : "", "^").concat(a))
        } else this.getEventTracker("", !0)("弹屏", o);
        if (!n.isAddDesktopPop && i.commonVm.comPopEvent({
            n: n,
            action: "关闭"
          }), i.commonVm.screenClose({
            projectId: t.projectId,
            projectName: t.projectName
          }), 1 == t.IsSendCoupon) {
          var r = this.getScreenaSubObj(t);
          r.account && r.tmplIds.length && this.screenSubscription(t, r)
        }
      },
      adSubscription: function() {
        var e = getApp().globalData.scene;
        wx.tcUtil.get(i.commonVm, "comConfigData.adScene", []).indexOf(e) < 0 || wx.getSetting && wx.getSetting({
          withSubscriptions: !0,
          success: function(e) {
            if (e && e.subscriptionsSetting) {
              var t = e.subscriptionsSetting.itemSettings;
              if (t && e.subscriptionsSetting.mainSwitch) {
                var n = [];
                if (["NbGeVxPfy_dKEr2KbKI3Qv1DFKO8TqBc033bBm9uATY", "o9RBS26LLM3IvtbV3rwVcY0jSXNUKAphZZQTdho-9WA", "QJNZN_2wbspJZFzooXuMhlLwP91sUI6AnY-k5IWSXZA", "I7fpZk_iE6XAsNCFyUt17cwpGghKbPc5QTgGD3J6C7E"].forEach((function(e) {
                    t[e] ? "accept" == t[e] && n.unshift(e) : n.push(e)
                  })), n.length) {
                  var o = n.splice(0, 3);
                  (0, r.Subscription)(o, "ADpublic", "一次性").then((function(e) {
                    c.default.ev("/page/home/index/index", 2e3, "首页弹屏广告订阅消息收集", "^".concat(o.join("^"), "^"), "微信同程入口-首页-小程序", "公共")
                  }))
                }
              }
            }
          }
        })
      },
      getScreenaSubObj: function(e) {
        var t = "",
          n = [],
          o = e.MessageSubAccount,
          a = e.MessageSubTemplate;
        return 1 == e.MessageSubStatus && o && a && a.length && (t = o, n = a), {
          account: t,
          tmplIds: n
        }
      },
      screenSubscription: function(e, t) {
        i.commonVm.ubtEvent("超体弹屏", "一次性订阅浮层", e.EnName, "^曝光^IndexId:".concat(e.IndexId, "^")), (0, r.Subscription)(t.tmplIds, t.account, "一次性").then((function(n) {
          var o = n && t.tmplIds.filter((function(e) {
            return "accept" == n[e]
          })).length;
          o && c.default.showToast("订阅成功", "none", 2e3), i.commonVm.ubtEvent("超体弹屏", "一次性订阅浮层", e.EnName, "^".concat(o ? "允许" : "取消", "^IndexId:").concat(e.IndexId, "^"))
        })).catch((function(e) {
          e && 20004 === e.errCode && c.default.showToast("无法订阅此消息，可以点击右上角“...”-设置-订阅消息中打开授权", "none", 2e3)
        }))
      },
      getShadowScreen: function(e) {
        var n = this,
          o = e || {},
          a = o.active,
          c = o.agreeon,
          r = void 0 === c ? [] : c;
        return i.commonVm.screen2.ps[a] = i.commonVm.screen2.ps[a] || new Promise((function(e) {
          var o = s[a] || "",
            c = wx.tcUtil.getUser(),
            d = c.openId,
            p = c.unionId,
            u = c.encryOpenId,
            h = c.elCardNo,
            l = getApp().globalData,
            g = l.wallet,
            f = void 0 === g ? "" : g,
            S = l.scene,
            I = void 0 === S ? "" : S,
            w = l.wxrefid,
            x = void 0 === w ? "" : w,
            v = wx.tcUtil.getLocInfo() || {},
            b = v.cityId,
            y = v.provinceID,
            P = "home-showShadowScreenArr",
            D = wx.tcUtil.batchGetStorageSync([P]) || [],
            j = t(D, 1)[0],
            N = void 0 === j ? [] : j;
          if (N && N.length && N.push || (N = []), N.length > 501) {
            var A = i.commonVm.setScreenArr(N, 500);
            N = A.arr
          }
          i.commonVm.requestData({
            canDowngrade: !0,
            canDomainDemotion: !0,
            pagePath: "page/home/index/index",
            method: "POST",
            url: "https://wx.17u.cn/xcxhomeapi/shadow/screen",
            data: {
              projectId: o,
              openId: d,
              unionId: p,
              encryOpenId: u,
              currentCardNo: h,
              refId: x,
              wallet: f,
              scene: I,
              entrance: i.commonVm.getEntrance(),
              cityId: b,
              provinceId: y,
              permanentCityId: b,
              permanentProvinceID: y,
              serialFilter: N,
              extData: "",
              lastShow: n.getShadowPopLastShow(),
              agreeon: r
            },
            timeout: 6e3,
            complete: function(t) {
              var c = t.data,
                r = (c = c || {}).Data || {},
                s = r.IsShow,
                d = r.Pop,
                p = c.ServerTime,
                u = 0;
              p && wx.tcDate(p).isValid() && (u = wx.tcDate(p).$d.getTime() - Date.now()), s && d && d.EnName && N.indexOf(d.EnName) < 0 ? (d.projectId = o, d.tabName = m[a] || "", d.active = a, d.cityId = b, d.serverTimeDiff = u, d.MileageValue && (d.mileageMoney = Math.floor(d.MileageValue / 200)), n.setShadowPopLastShow(d), N.push(d.EnName), wx.setStorage({
                key: P,
                data: N
              }), i.commonVm.comPopEvent({
                n: d,
                category: "微信同程入口-小程序-静默直充资产",
                action: "显示"
              })) : d = null, n.setState({
                showPushMsg: !1
              }, (function() {
                n.setState({
                  showPushMsg: !0
                })
              })), e(d || null)
            }
          })
        }))
      },
      getShadowPopLastShow: function() {
        var e = [],
          t = wx.tcDate().format();
        return Object.keys(p.shadowPopLastShow).forEach((function(n) {
          var o = p.shadowPopLastShow[n];
          o && o.Date == t && e.push(o)
        })), e
      },
      setShadowPopLastShow: function(e) {
        var t = p.shadowPopLastShow[e.projectId] || {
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
        }, p.shadowPopLastShow[e.projectId] = t, i.commonVm.setStorage()
      }
    }
  };
exports.default = h;