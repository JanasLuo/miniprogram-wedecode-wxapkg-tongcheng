var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../@babel/runtime/helpers/defineProperty"),
  r = require("../../../../@babel/runtime/helpers/objectSpread2"),
  n = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = e(require("./behavior/index")),
  s = e(require("./behavior/orderlist")),
  o = require("./util/allIndentApi.js"),
  d = require("./util/util.js"),
  h = require("../trip/util/share");
Component({
  behaviors: [i.default, s.default],
  properties: {
    caller: String,
    currentTab: {
      type: "number",
      value: 1,
      observer: "__tabChange"
    }
  },
  data: {
    autoStoreSid: "",
    cardListTop: "padding-top:0px",
    empty: !1,
    initialize: !1,
    allIndent: {
      filterProductId: 0,
      filterProductName: "全部",
      visited: !1,
      filterProducts: []
    },
    ordVer: o.allOrdVer,
    modalData: {
      isShowPsg: !1
    },
    showSharePanel: !1,
    shareImgs: {},
    shareCardId: "",
    isShowShare: !1,
    noticeShow: !1
  },
  methods: {
    handleTipShow: function(e) {
      var t = e.detail;
      this.setData({
        noticeShow: t
      })
    },
    __tabChange: function(e) {
      2 == e ? (this.setData({
        isShowShare: !0
      }), (0, h.getTripCanvas)(this, "#orderCdCanvas")) : (this.setData({
        isShowShare: !1
      }), (0, h.delOrderCanvas)("#orderCdCanvas"), this.selectComponent("#filter-bar") && this.selectComponent("#filter-bar").closeSortBox())
    },
    onHeaderAB: function(e) {
      this.setData({
        isNewAB: e
      })
    },
    setTabIndex: function(e) {
      if ("allIndent" === this.data.caller && 2 == e) {
        if (this.data.allIndent.visited || this.data.initialize) {
          var t = this.selectComponent("#announcement");
          null != t && t.getNodeInfo(), this.setCardListTop()
        } else this.data.allIndent.visited = !0, this.getpageSetting(o.allIndentVer), this.getTips();
        this.appendTrack("^点击订单服务tab^", this.data.caller)
      }
    },
    autoChangeTabIndex: function(e) {
      "allIndent" === this.data.caller && 2 == e && (this.data.allIndent.visited || this.data.initialize ? this.setCardListTop() : (this.data.allIndent.visited = !0, this.getpageSetting(o.allIndentVer), this.getTips()), this.appendTrack("^自动跳转订单服务tab^", this.data.caller))
    },
    goHome: function() {
      this.openUrl("/page/home/index/index", !0), this.appendTrack("^无订单^首页^", this.data.caller)
    },
    onPullDownRefresh: function(e) {
      void 0 !== e && 1 === e || this.doOnPullDownRefresh(e)
    },
    onReachBottom: function(e) {
      void 0 !== e && 1 === e || this.doOnReachBottom(e)
    },
    onPageScroll: function(e) {
      void 0 !== e && 1 === e || this.doOnPageScroll(e)
    },
    onPageShow: function(e) {
      2 == e && (0, d.ckIsFresh)({
        singleFunc: this.refreshCard,
        that: this
      })
    },
    setCardListTop: function() {
      var e = this.data.cardListTop;
      e = this.data.tipsInfo.showTips ? "padding-top:".concat(this.data.tipsInfo.tipsHeight, "px") : "padding-top:0px", this.setData({
        cardListTop: e
      })
    },
    openSharePanel: function(e) {
      var i = this;
      return n(t().mark((function n() {
        var s, o, d, c, l, u, p, g;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (s = e.detail, o = {
                  orderUniqueKey: s.ExtendData && s.ExtendData.OrderShareNo || "",
                  projectTag: s.ExtendData && s.ExtendData.ProductTag || "",
                  orderId: s.OrderId || "",
                  orderSerialId: s.SerialNo || ""
                }, wx.showLoading({
                  title: "加载中...",
                  mask: !0
                }), d = i.data.shareImgs[s.OrderId] || {}, c = d.shareid, l = d.imgurl, t.t0 = c, t.t0) {
                t.next = 8;
                break
              }
              return t.next = 7, (0, h.saveTripData)(o);
            case 7:
              c = t.sent;
            case 8:
              if (c) {
                t.next = 10;
                break
              }
              return t.abrupt("return", (wx.hideLoading(), void wx.showToast({
                title: "行程分享失败，请稍后再试！",
                icon: "none"
              })));
            case 10:
              return t.next = 12, (0, h.getPrivacyState)();
            case 12:
              if (u = t.sent, l || !s.ExtendData || !s.ExtendData.OrderShareParams) {
                t.next = 18;
                break
              }
              return p = JSON.parse(s.ExtendData.OrderShareParams) || {}, t.next = 17, (0, h.drawShareImg)(i, "#orderCdCanvas", p);
            case 17:
              l = t.sent;
            case 18:
              g = {
                shareid: c,
                imgurl: l,
                isShMny: (0, h.getShMoneyState)()
              }, setTimeout((function() {
                wx.hideLoading()
              }), 100), i.setData({
                modalData: Object.assign({
                  isShowPsg: u
                }, g),
                showSharePanel: !0,
                shareImgs: r(r({}, i.data.shareImgs), {}, a({}, s.OrderId, g)),
                shareCardId: s.ExtendData && s.ExtendData.OrderShareNo || ""
              }), i.appendTrack("^分享行程按钮^点击^".concat(i.data.shareCardId, "^ab实验分流版本:A^"), i.data.caller);
            case 20:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    btnTransferClose: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (this.data.showSharePanel) try {
        var t = e || {},
          a = t.currentTarget.dataset.shareid;
        a && this.appendTrack("^分享行程弹窗点击^关闭^".concat(this.data.shareCardId, "^ab实验分流版本:A^"), this.data.caller)
      } catch (e) {}
      this.setData({
        showSharePanel: !1
      })
    },
    toShareCard: function(e) {
      this.setData({
        showSharePanel: !1
      });
      try {
        (e || {}).currentTarget.dataset.shareid;
        this.appendTrack("^分享行程弹窗点击^分享至微信好友^".concat(this.data.shareCardId, "^ab实验分流版本:A^"), this.data.caller)
      } catch (e) {}
    },
    checkSharePsg: function(e) {
      var a = this;
      return n(t().mark((function r() {
        var n, i, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = (e || {}).currentTarget.dataset, i = n.check, n.shareid, wx.showLoading({
                title: "加载中...",
                mask: !0
              }), t.next = 4, (0, h.setPrivacyState)(!!i);
            case 4:
              s = t.sent, wx.hideLoading(), s ? (a.setData({
                "modalData.isShowPsg": !i
              }), a.appendTrack("^分享行程弹窗点击^是否公开个人信息:".concat(i ? 0 : 1, "^").concat(a.data.shareCardId, "^ab实验分流版本:A^"), a.data.caller)) : wx.showToast({
                title: "设置失败，请稍后再试！",
                icon: "none"
              });
            case 6:
            case "end":
              return t.stop()
          }
        }), r)
      })))()
    },
    onShareAppMessage: function(e) {
      console.log("---onShareAppMessageOrderlist---\x3e", e);
      var t = e || {},
        a = t.tab,
        r = t.target.dataset,
        n = r.shareid,
        i = r.imgurl,
        s = r.shmny;
      if (2 != a) return null;
      if (!n) return wx.showToast({
        title: "行程分享失败，请稍后再试！",
        icon: "none"
      }), null;
      var o = !!s,
        d = "";
      o && ((0, h.becomeRecommender)(), d = (0, h.getShareKey)());
      var c = "/page/home/webview/webview?src=".concat(encodeURIComponent("https://wx.17u.cn/trip/scene/travelmap/sharetrip?tripshareid=".concat(n, "&shareKey=").concat(d, "&refid=2000140194")), "&needwrap=1&isRdUserId=1&hideShare=1");
      return console.log("---shareURL---\x3e", c), {
        title: o ? "快来关注我的行程轨迹吧~最高送你¥666出行券包!" : "快来关注我的行程轨迹吧~",
        path: c,
        imageUrl: i || "http://pic5.40017.cn/i/ori/1tnGxqMu63u.jpg"
      }
    }
  },
  attached: function() {
    this.entryStyleAB()
  },
  created: function() {
    (0, d.removeostm)()
  },
  ready: function() {
    var e = this;
    wx.createSelectorQuery().selectAll(".triptab").boundingClientRect((function(t) {
      if (t && t.length && t[0] && "number" == typeof t[0].height && "number" == typeof t[0].top) {
        var a = t[0].height + t[0].top + "px;";
        e.setData({
          sortStyle: "top:" + a
        })
      }
      e.setCardListTop()
    })).exec()
  }
});