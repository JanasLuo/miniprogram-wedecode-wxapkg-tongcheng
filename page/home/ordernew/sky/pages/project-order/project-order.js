var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = e(require("../../../commonLibs/model/order")),
  r = e(require("../../../commonLibs/utils/track")),
  o = require("../../../commonLibs/utils/utils"),
  i = new n.default,
  c = "newProject";
Page({
  data: {
    productId: "",
    productName: "",
    pageSetting: {},
    show12306: !1,
    hidBackBtn: !1,
    isSingle: 0,
    refPlat: "",
    refby: "",
    extendParam: {}
  },
  onLoad: function(e) {
    console.log(e);
    var t = e.productId,
      a = e.productName;
    this.setData({
      productId: t,
      productName: decodeURIComponent(a)
    });
    var n = e.isSingle || 0,
      o = e.refPlat || "",
      i = e.refby || "",
      d = e.wxrefid || "";
    this.setData({
      isSingle: n,
      refPlat: o,
      refby: i,
      extendParam: d ? {
        wxrefid: d
      } : {}
    }), this.handleShowBack(), this.getPageSetting(), 1007 == t ? "" !== i && (0, r.default)("^门票订单呈现^".concat(i, "^"), c, {
      label: "menpiao_order_list",
      category: "my_orders_out",
      action: "order_pageview"
    }) : "" !== i && (0, r.default)("^".concat(a, "^").concat(i, "^"), c, {
      label: "project_order_list",
      category: "my_orders_out",
      action: "order_pageview"
    }), (0, r.default)("项目订单页曝光".concat(this.data.productName, "^render:").concat(this.renderer), c), (0, r.default)("^分类订单加载^".concat(a, "^项目ID{").concat(t, "}^").concat(i), c)
  },
  onHide: function() {
    (0, r.default)("离开项目订单页".concat(this.data.productName), c)
  },
  handleShowBack: function() {
    this.setData({
      hidBackBtn: "txdt" === this.data.refby || this.data.hidBackBtn
    })
  },
  goBack: function() {
    wx.navigateBack({
      delta: 1
    }), (0, r.default)("返回上一页", c)
  },
  goConsult: function() {
    (0, o.goConsultFunc)(this.data.pageSetting), (0, r.default)("^订单问题咨询^", c)
  },
  gohistory: function() {
    var e = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https://wx.17u.cn/flight/getopenid.html?url=".concat(encodeURIComponent("https://wx.17u.cn/ordercenterfront/#/history"), "&showwxpaytitle=1&response_type=code&scope=snsapi_base&state=123&connect_redirect=1#wechat_redirect"),
      t = this.data.pageSetting;
    t && t.ExtendData && (e = t.ExtendData.HistoryOrderUrl), (0, o.openUrl)(e), (0, r.default)("^跳转历史订单^", c)
  },
  bind12306: function() {
    var e = "/page/train/webapp/h5webview/h5webview?needwrap=1&src=".concat(this.data.pageSetting.ExtendData.t12306url);
    (0, o.openUrl)(e), (0, r.default)("点击跳转12306订单", c)
  },
  handleShowTrain: function() {
    var e = this.data;
    return !("1002" != e.productId || !e.pageSetting.ExtendData || "1" != e.pageSetting.ExtendData.ts12306 || !e.pageSetting.ExtendData.t12306url || ((0, r.default)("12306订单列表曝光", c), 0))
  },
  getPageSetting: function() {
    var e = this;
    return a(t().mark((function a() {
      var n, r, c;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return t.next = 2, (0, o.getAB)("20260325_order_union_api");
          case 2:
            if (t.t0 = t.sent, "A" !== t.t0) {
              t.next = 11;
              break
            }
            return n = "throttleParams", t.next = 7, i.getOrderUnionConfig({
              configTypes: [n]
            });
          case 7:
            r = t.sent, e.setData({
              pageSetting: r[n] || {}
            }, (function() {
              e.setData({
                show12306: e.handleShowTrain()
              })
            })), t.next = 15;
            break;
          case 11:
            return t.next = 13, i.getPageSetting();
          case 13:
            c = t.sent, e.setData({
              pageSetting: c
            }, (function() {
              e.setData({
                show12306: e.handleShowTrain()
              })
            }));
          case 15:
          case "end":
            return t.stop()
        }
      }), a)
    })))()
  }
});