var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  r = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  s = e(require("../../../commonLibs/model/order")),
  i = require("../../../trip/util/share"),
  o = e(require("../../../commonLibs/utils/track")),
  d = require("../../../commonLibs/utils/utils"),
  h = new s.default;
Component({
  properties: {
    tabBarHeight: {
      type: Number,
      value: 0
    },
    currentTab: {
      type: Number,
      value: 1
    }
  },
  data: {
    pageSetting: null,
    shareImgs: {},
    modalData: {
      isShowPsg: !1
    },
    showSharePanel: !1,
    shareCardId: "",
    isShowShare: !1,
    hasNotice: !1,
    load: !1
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    getPageSetting: function() {
      var e = this;
      return n(r().mark((function t() {
        var a, n, s, i, o;
        return r().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, d.getAB)("20260325_order_union_api");
            case 2:
              if (t.t0 = t.sent, "A" !== t.t0) {
                t.next = 13;
                break
              }
              return a = "throttleParams", t.next = 7, h.getOrderUnionConfig({
                configTypes: [a]
              });
            case 7:
              n = t.sent, e.setData({
                pageSetting: n[a]
              }), (s = getCurrentPages())[s.length - 1].data.pageSetting = n[a], t.next = 19;
              break;
            case 13:
              return t.next = 15, h.getPageSetting();
            case 15:
              i = t.sent, e.setData({
                pageSetting: i
              }), (o = getCurrentPages())[o.length - 1].data.pageSetting = i;
            case 19:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    btnTransferClose: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (this.data.showSharePanel) try {
        var t = e || {},
          a = t.currentTarget.dataset.shareid;
        a && (0, o.default)("^分享行程弹窗点击^关闭^".concat(this.data.shareCardId, "^ab实验分流版本:A^"), "newTab")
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
        (0, o.default)("^分享行程弹窗点击^分享至微信好友^".concat(this.data.shareCardId, "^ab实验分流版本:A^"), "newTab")
      } catch (e) {}
    },
    checkSharePsg: function(e) {
      var t = this;
      return n(r().mark((function a() {
        var n, s, d;
        return r().wrap((function(a) {
          for (;;) switch (a.prev = a.next) {
            case 0:
              return n = (e || {}).currentTarget.dataset, s = n.check, n.shareid, wx.showLoading({
                title: "加载中...",
                mask: !0
              }), a.next = 4, (0, i.setPrivacyState)(!!s);
            case 4:
              d = a.sent, wx.hideLoading(), d ? (t.setData({
                "modalData.isShowPsg": !s
              }), (0, o.default)("^分享行程弹窗点击^是否公开个人信息:".concat(s ? 0 : 1, "^").concat(t.data.shareCardId, "^ab实验分流版本:A^"), "newTab")) : wx.showToast({
                title: "设置失败，请稍后再试！",
                icon: "none"
              });
            case 6:
            case "end":
              return a.stop()
          }
        }), a)
      })))()
    },
    onShareAppMessage: function(e) {
      console.log("---onShareAppMessageOrderlist---\x3e", e);
      var t = e || {},
        a = t.tab,
        r = t.target.dataset,
        n = r.shareid,
        s = r.imgurl,
        o = r.shmny,
        d = r.pj;
      if (2 != a) return null;
      if (!n) return wx.showToast({
        title: "行程分享失败，请稍后再试！",
        icon: "none"
      }), null;
      var h = !!o,
        c = "";
      h && ((0, i.becomeRecommender)(), c = (0, i.getShareKey)());
      var u;
      u = "jiudian" == d ? "2000642066" : "2000140194";
      var l = "/page/home/webview/webview?src=".concat(encodeURIComponent("https://wx.17u.cn/trip/scene/travelmap/sharetrip?tripshareid=".concat(n, "&shareKey=").concat(c, "&refid=").concat(u)), "&needwrap=1&isRdUserId=1&hideShare=1");
      return console.log("---shareURL---\x3e", l), {
        title: h ? "快来关注我的行程轨迹吧~最高送你¥666出行券包!" : "快来关注我的行程轨迹吧~",
        path: l,
        imageUrl: s || "http://pic5.40017.cn/i/ori/1tnGxqMu63u.jpg"
      }
    },
    handleNoticeShow: function(e) {
      console.log("handleNoticeShow", e), e.detail && this.setData({
        hasNotice: !0
      })
    },
    shareTrip: function(e) {
      var s = this;
      return n(r().mark((function n() {
        var o, d, h, c, u, l, g, p;
        return r().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (o = e.detail, console.log("shareTrip", o), d = {
                  orderUniqueKey: o.ExtendData && o.ExtendData.OrderShareNo || "",
                  projectTag: o.ExtendData && o.ExtendData.ProductTag || "",
                  orderId: o.OrderId || "",
                  orderSerialId: o.SerialNo || ""
                }, wx.showLoading({
                  title: "加载中...",
                  mask: !0
                }), h = s.data.shareImgs[o.OrderId] || {}, c = h.shareid, u = h.imgurl, r.t0 = c, r.t0) {
                r.next = 10;
                break
              }
              return r.next = 9, (0, i.saveTripData)(d);
            case 9:
              c = r.sent;
            case 10:
              if (c) {
                r.next = 12;
                break
              }
              return r.abrupt("return", (wx.hideLoading(), void wx.showToast({
                title: "行程分享失败，请稍后再试！",
                icon: "none"
              })));
            case 12:
              return r.next = 14, (0, i.getPrivacyState)();
            case 14:
              if (l = r.sent, u || !o.ExtendData || !o.ExtendData.OrderShareParams) {
                r.next = 20;
                break
              }
              return g = JSON.parse(o.ExtendData.OrderShareParams) || {}, r.next = 19, (0, i.drawShareImg)(s, "#orderCdCanvas", g);
            case 19:
              u = r.sent;
            case 20:
              p = {
                shareid: c,
                imgurl: u,
                isShMny: (0, i.getShMoneyState)(),
                defImg: "https://pic5.40017.cn/i/ori/1tnGxqMu63u.jpg",
                pj: d.projectTag
              }, setTimeout((function() {
                wx.hideLoading()
              }), 100), s.setData({
                modalData: Object.assign({
                  isShowPsg: l
                }, p),
                showSharePanel: !0,
                shareImgs: a(a({}, s.data.shareImgs), {}, t({}, o.OrderId, p)),
                shareCardId: o.ExtendData && o.ExtendData.OrderShareNo || ""
              });
            case 22:
            case "end":
              return r.stop()
          }
        }), n)
      })))()
    }
  },
  observers: {
    currentTab: function(e) {
      2 == e ? (this.setData({
        isShowShare: !0
      }), (0, i.getTripCanvas)(this, "#orderCdCanvas"), this.data.load || (this.getPageSetting(), (0, o.default)("^进入订单Tab页^render:".concat(this.renderer), "newTab"), (0, o.default)("^订单曝光^0^全部^", "newTab"), this.setData({
        load: !0
      }))) : (this.setData({
        isShowShare: !1
      }), (0, i.delOrderCanvas)("#orderCdCanvas"), this.selectComponent("#OrderList") && this.selectComponent("#OrderList").closeOperationLand(), this.selectComponent("#OrderList") && this.selectComponent("#OrderList").handleChangeOrderTab(e))
    }
  }
});