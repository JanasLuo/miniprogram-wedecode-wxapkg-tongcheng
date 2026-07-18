var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function n(i, r) {
        try {
          var o = t[i](r),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var a, n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) Object.prototype.hasOwnProperty.call(a, n) && (e[n] = a[n])
    }
    return e
  },
  i = require("../../../../mergeTraincommon/new/script/api.js"),
  r = require("../../common/js/api/common"),
  o = require("../../../../mergeTraincommon/new/script/config"),
  s = require("../../../../mergeTraincommon/new/script/reqService"),
  f = (a = s) && a.__esModule ? a : {
    default: a
  },
  d = require("../../../../mergeTraincommon/script/tUtil.js"),
  l = require("../../../../mergeTraincommon/script/user.js"),
  h = require("../../../../mergeTraincommon/new/store/storage.js").storage,
  c = require("../../common/js/util").setTrainLoginExtLoginPageArgs,
  u = require("../../../../mergeTraincommon/new/script/enum.js").VerifyCode,
  g = getApp();
module.exports = Behavior({
  methods: {
    shouldSkipLogin: function(e, t) {
      return !!(t && t.extendInfo && t.extendInfo.attach12306) && (3 === e || !(2 !== e || !t || !t.identificationCode || ["0y12306fkyd", "separatelycombined", "12306ydyyq"].includes(t.identificationCode)))
    },
    handleToLogin: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        a = e.detail;
      if (!this.shouldSkipLogin(this.data.Back_Login_Config, e.detail.channelShelf) || t || a.channelShelf.isGrab) {
        this.__temp_login_data = a;
        var n = this.data,
          i = n.refId,
          r = n.planCode,
          o = n.transferType,
          s = n.trafficInfos,
          f = (s || []).map((function(e, t) {
            var n;
            return n = 0 === t && a.seating ? a.seating.firstSeat : 1 === t && a.seating ? a.seating.secondSeat : 2 === t && a.seating ? a.seating.thirdSeat : void 0, Object.assign({}, e, {
              seating: n
            })
          }));
        d.setStorage("hx_trafficInfos_LoginPage", f);
        var l = f.filter((function(e) {
          return e.seating && 4 === e.seating.flag
        }));
        0 === l.length && d.setStorage("hx_trafficInfos_data", f), g.globalData.train = g.globalData.train || {};
        var h = ["TT", "TTT"].includes(o) ? this.data.noBianjieEntrance : "Z",
          u = ["A", "B"].includes(h);
        g.globalData.train.extLoginPageArgs = c("慧行车次详情页", a.channelShelf, void 0, u, !0);
        var p = 0;
        !this.data.hxB15TTGrab || 0 != a.seating.firstSeat.seats && 0 != a.seating.secondSeat.seats || (p = 1), wx.navigateTo({
          url: "/page/mergeTrain/12306/login/login?refId=" + i + "&planCode=" + r + "&transferType=" + o + "&trafficType=" + o + "&bookType=" + a.type + "&tdName=" + a.type + "&hxFrom=hx&from=hxBook15&&multiFlag=" + (a.isSametrainAdd && !a.isSameTrain) + "&hideKP=" + p
        })
      } else this.handleNextStep(e)
    },
    handleLoginBack: function() {
      if (d.removeStorage("hx_trafficInfos_data"), d.removeStorage("hx_trafficInfos_LoginPage"), this.__temp_login_data) {
        var e = this.__temp_login_data;
        this.__temp_login_data = null;
        var t = d.getStorage("hx_cache_kyfw_shelf");
        if (!t && !this.isLogin()) return;
        if (this.data.showTicktGuidePop) return void this.setData({
          showGuidePopAfter: !0
        });
        if (t) {
          d.removeStorage("hx_cache_kyfw_shelf");
          var a = e.channelShelf.addXgShelf || void 0,
            i = t.shelfCode,
            r = t.productCategories;
          if (r && r.length) {
            var o = r[0].products;
            if (o && o.length) {
              var s = o[0] || {},
                f = s.extendInfo || {},
                l = f.configTextList,
                h = f.identificationCode;
              e.type = "12306login", e.channelShelf = n({}, s, {
                products: o,
                shelfCode: i,
                configTextList: l || {},
                identificationCode: h,
                addXgShelf: a
              })
            }
          }
        }
        getApp().globalData._hxGoToVerify && this.isLogin() && (getApp().globalData._hxGoToVerify = void 0), this.handleNextStep({
          detail: e
        })
      }
    },
    isLogin: function() {
      return !(!l.getTrainLogged() || !l.getTrainUser())
    },
    checkAirTransportAndAB: function(e) {
      return !(!this.data.abValueCache.noBianjieEntrance || !["FT", "TF", "TB", "BT"].includes(this.data.transferType) || this.isLogin()) && (this.FTTBHandleToLogin(e), !0)
    },
    FTTBHandleToLogin: function(e) {
      this.__temp_login_data = e;
      var t = this.options.refId,
        a = this.data.transferType;
      wx.navigateTo({
        url: "/page/mergeTrain/12306/login/login?refId=" + t + "&planCode=&transferType=" + a + "&trafficType=" + a + "&bookType=&tdName=&hxFrom=hx&from=hxBook15&&multiFlag="
      })
    },
    handleTransportLoginBack: function() {
      if (this.__temp_login_data) {
        var e = this.__temp_login_data;
        if (this.__temp_login_data = null, !this.isLogin()) return;
        this.handleNextStep({
          detail: e
        })
      }
    },
    isNeedVerify: function(e) {
      var t = e.detail.channelShelf,
        a = this.data.transferType;
      if ("TT" !== a && "TTT" !== a) return !1;
      var n = this.shouldSkipLogin(this.data.Back_Login_Config, t),
        i = h.get("hx_detail_12306channel_verify_data"),
        r = l.getTrainLogged();
      return (this.data.noBianjieEntranceAB || !n) && i && !r
    },
    goVerify: function(a) {
      var n = this;
      return t(e().mark((function t() {
        var r, o, s, f, d, l, g, p, T;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("TT" === (r = n.data.transferType) || "TTT" === r) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              if (o = n.data.norenlianheyanAB || "Z", s = h.get("hx_detail_12306channel_verify_data") || {}, h.remove("hx_detail_12306channel_verify_data"), f = s.code, d = s.username, "A" !== o && "B" !== o || !a) {
                e.next = 10;
                break
              }
              if (f !== u[1429]) {
                e.next = 10;
                break
              }
              return e.abrupt("return", n.handleToLogin({
                detail: a.detail || {}
              }, !0));
            case 10:
              return n.optBtnTapEventTemp = a, getApp().globalData._hxGoToVerify = !0, wx.showLoading({
                mask: !0
              }), e.next = 15, n.sendVerifyExtraInfo(a);
            case 15:
              l = e.sent, wx.hideLoading(), g = {
                project: 4,
                verifyScene: "passagewayLogin",
                verifyCode: f,
                username: d,
                faceVerifyMethod: "loginIn",
                evtArgs: c("慧行车次详情页"),
                closedFace: "A" === o || "B" === o ? 1 : 0,
                soleKey: l
              }, p = i.webList.newMsPrefix + "verify:" + JSON.stringify(g), T = '/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&hideShare=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(p), wx.navigateTo({
                url: T
              });
            case 21:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    unifiedVerifySuccessCallBack: function() {
      var e = this,
        t = this.data.transferType;
      if (("TT" === t || "TTT" === t) && getApp().globalData._hxGoToVerify) {
        var a = d.getH5PostData("faceVerifyResult"),
          n = d.getH5PostData("goods-shelves-forverify"),
          i = this.data.norenlianheyanAB || "Z",
          r = n && 1 === n.isKp;
        if ("A" === i && r && this._hxVerifyShelf) return void this.handleVerifyChooseKp();
        ("A" === i || "B" === i ? n && n.verifyResult : a || n && n.verifyResult) && (wx.showLoading({
          mask: !0
        }), l.getTrainLoggedWithAutologin("hxBook15").then((function() {
          wx.hideLoading(), e.handleNextStep(e.optBtnTapEventTemp, !0), e.optBtnTapEventTemp = null
        })))
      }
    },
    sendVerifyExtraInfo: function(a) {
      var n = this;
      return t(e().mark((function t() {
        var s, l, h, c, u, g, p, T, m, v;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if ("A" === (n.data.norenlianheyanAB || "Z")) {
                e.next = 3;
                break
              }
              return e.abrupt("return", null);
            case 3:
              return s = n.data.trafficInfos || [], l = d.shortObj(a, "detail.seating.firstSeat", {}), h = d.shortObj(a, "detail.seating.secondSeat", {}), c = d.shortObj(a, "detail.seating.thirdSeat", {}), e.next = 9, (0, r.getShelfInfo)({
                pid: o.pid,
                businessScope: 70,
                reqSource: 62,
                shelfType: "1",
                sceneCodes: ["NORMAL"],
                saleState: "0",
                shelfCodes: ["HX-WECHAT-CX-HX-12306PG-P4"],
                tripSegments: s.map((function(e, t) {
                  var a = 0 === t ? l : 1 === t ? h : 2 === t ? c : {};
                  return {
                    segmentIndex: t + 1,
                    segmentType: 1,
                    tripIndex: t + 1,
                    tripType: "T" == e.routeType ? 4 : 1,
                    depStationCode: e.fromStationCode,
                    depStationName: e.fromStation,
                    depTime: e.fromDateTime,
                    arrStationCode: e.toStationCode,
                    arrStationName: e.toStation,
                    arrTime: e.toDateTime,
                    carryNo: e.trafficNo,
                    runtime: e.runTimeSpan,
                    segmentExt: {},
                    cabins: [{
                      cabinClass: a.seatClassCode,
                      cabinPrices: [{
                        cabinCode: a.seatCode,
                        seats: a.seats,
                        price: a.price
                      }]
                    }]
                  }
                }))
              });
            case 9:
              if (u = e.sent, g = d.shortObj(u, "data.shelfDetails.0.productCategories.0.products.0", null)) {
                e.next = 13;
                break
              }
              return e.abrupt("return", null);
            case 13:
              return n._hxVerifyShelf = d.shortObj(u, "data.shelfDetails.0", null), p = {
                "lake:goods-shelves-forverify": [{
                  SalePrice: g.salePrice,
                  TagText: u.productName,
                  ExplainOne: d.shortObj(g, "extendInfo.configTextList.salePointSummary", ""),
                  BtnText: d.shortObj(g, "extendInfo.configTextList.confirmRButton", "去购票"),
                  showTag: d.shortObj(g, "extendInfo.productServiceTags", []),
                  shelfCode: d.shortObj(g, "oldSkuInfo.shelfCode", ""),
                  skuCode: g.skuCode,
                  spuCode: g.spuCode,
                  categoryType: g.categoryType
                }]
              }, T = {
                handleType: 2,
                handleSceneFlag: "3074e24e736c",
                handleData: JSON.stringify(p)
              }, e.next = 18, f.default.apiPost(i.apiList.handleTmpData, T);
            case 18:
              return m = e.sent, v = d.shortObj(m, "soleKey", ""), e.abrupt("return", v);
            case 21:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    handleVerifyChooseKp: function() {
      var a = this;
      return t(e().mark((function t() {
        var i, r, o, s, f, l, h, c, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i = a._hxVerifyShelf) {
                e.next = 3;
                break
              }
              return e.abrupt("return");
            case 3:
              r = d.shortObj(i, "productCategories.0.products", []), o = r[0] || {}, s = d.shortObj(o, "oldSkuInfo.shelfCode", ""), f = o.extendInfo || {}, l = f.configTextList, h = f.identificationCode, c = a.optBtnTapEventTemp || {}, u = n({}, c.detail || {}, {
                type: "12306login",
                productName: o.productName,
                channelShelf: n({}, o, {
                  products: r,
                  shelfCode: s,
                  configTextList: l || {},
                  identificationCode: h
                })
              }), a.handleNextStep({
                detail: u
              }, !1, !0), a._hxVerifyShelf = null, a.optBtnTapEventTemp = null;
            case 13:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    }
  }
});