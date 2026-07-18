var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../commonLibs/utils/utils"),
  r = e(require("../../../commonLibs/model/order")),
  o = require("../../../../../hotelfw/js/misc/toOrderdetail"),
  c = e(require("../../../commonLibs/utils/track")),
  d = require("../../../commonLibs/enum/index"),
  i = new r.default,
  s = [4, 8, 9],
  l = "";
Component({
  properties: {
    order: {
      type: Object,
      value: {}
    },
    pathSourceType: {
      type: String,
      value: ""
    },
    showShareTrip: {
      type: Boolean,
      value: !1
    },
    orderTab: {
      type: Number,
      value: 0
    },
    productId: {
      type: String,
      value: "0"
    }
  },
  data: {
    showMoreButton: !1,
    moreBtnStyle: {
      top: "",
      left: "",
      transform: ""
    },
    countDownStr: "",
    reasonDialogToggle: !1,
    cancelReasons: [],
    selectCancelReason: null,
    isGetLinkTel: !1,
    showModelPhone: !1,
    phoneList: []
  },
  lifetimes: {
    attached: function() {
      l = d.PageEnum[this.data.pathSourceType];
      var e = this.data.order,
        t = e.OrderStatusDesc || "无状态",
        a = e.Buttons,
        n = e.foldButtons,
        r = this.data.productId;
      if ((0, c.default)("^订单卡片曝光^详情^".concat(e.ProductName, "^订单卡片^").concat(t).concat(e.SerialNo, "^").concat(e.OrderId, "^").concat(r, "^"), l), a && a.length > 0 && a.forEach((function(a) {
          (0, c.default)("^按钮曝光^".concat(a.Info.Title, "^").concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^").concat(r, "^"), l)
        })), e.deleteBtn && (0, c.default)("^按钮曝光^".concat(e.deleteBtn.Info.Title, "^").concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^").concat(r, "^"), l), n && n.length > 0 && (n.forEach((function(a) {
          (0, c.default)("^按钮曝光^".concat(a.Info.Title, "^").concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^").concat(r, "^"), l)
        })), (0, c.default)("^按钮曝光^更多^".concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^").concat(r, "^"), l)), e.ExtendData.LabelInfo && ((0, c.default)("^cardbanner^曝光^".concat(e.ProductName, "^").concat(e.ExtendData.LabelInfo.Code), l), (0, c.default)("^按钮曝光^标签广告-".concat(e.ExtendData.LabelInfo.Code, "^").concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l)), e.ExtendData && e.ExtendData.OrderShareNo && this.data.showShareTrip && (0, c.default)("^按钮曝光^分享^".concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l), e.ExtendData && e.ExtendData.CrossRecommend) {
        var o = e.ExtendData.CrossRecommend.StrategyKey;
        (0, c.default)("^AI推荐^曝光^".concat(o, "^").concat(e.ProductId, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l)
      }
    }
  },
  pageLifetimes: {
    show: function() {
      l = d.PageEnum[this.data.pathSourceType]
    }
  },
  methods: {
    onAIBar: function() {
      var e = this.data.order,
        t = e.OrderStatusDesc || "无状态";
      if (e && e.ExtendData.CrossRecommend && e.ExtendData.CrossRecommend.Content) {
        var a = e.ExtendData.CrossRecommend.Content.ActionUrl,
          r = e.ExtendData.CrossRecommend.StrategyKey;
        (0, n.openUrl)(a), (0, c.default)("^AI推荐^点击^".concat(r, "^").concat(e.ProductId, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l)
      } else(0, c.default)("^AI推荐^点击^异常^".concat(e.ProductId, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l)
    },
    handleRealTimeLink: function(e) {
      return a(t().mark((function a() {
        var r, o, d, s, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.prev = 0, t.next = 3, wx.navigateTo({
                url: "/page/home/ordernew/sky/pages/middle-page/middle-page"
              });
            case 3:
              return r = t.sent, o = {
                btnInfoToken: e.Info.BtnInfoToken
              }, d = e.ActionUrl, t.prev = 6, t.next = 9, i.getRealTimeBtnLink(o);
            case 9:
              (s = t.sent).isSucess && s.body && s.body.link ? (u = s.body.link, r.eventChannel.emit("sendLink", u), (0, c.default)("^按钮实时链接获取^获取成功^".concat(u, "^"), l)) : (r.eventChannel.emit("sendLink", d), (0, c.default)("^按钮实时链接获取^获取失败^跳转默认链接^", l)), t.next = 16;
              break;
            case 13:
              t.prev = 13, t.t0 = t.catch(6), r.eventChannel.emit("sendLink", d), (0, c.default)("^按钮实时链接获取^接口异常^".concat(JSON.stringify(t.t0), "^跳转默认链接^"), l);
            case 16:
              t.next = 21;
              break;
            case 18:
              t.prev = 18, t.t1 = t.catch(0), (0, n.openUrl)(e.ActionUrl), (0, c.default)("^wx.navigateTo异常，直接跳转默认页面^", l);
            case 21:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [0, 18],
          [6, 13]
        ])
      })))()
    },
    goLottery: function(e) {
      var t = this.data.order,
        a = e.currentTarget.dataset.linkadress;
      a && ((0, n.openUrl)(a), (0, c.default)("^打款浮标^点击^".concat(t.ProductName, "^").concat(t.SerialNo, "^"), l))
    },
    onActivity: function() {
      var e = this.data.order,
        t = e.OrderStatusDesc || "无订单状态",
        a = e.ExtendData.LabelInfo,
        r = a.Code,
        o = a.RedirectUrl;
      (0, n.openUrl)(o), (0, c.default)("^cardbanner^点击^".concat(e.ProductName, "^").concat(r), l), (0, c.default)("^订单操作^标签广告-".concat(r, "^").concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l)
    },
    onOrderAction: function(e) {
      var t = e.currentTarget.dataset.btn,
        a = this.data.order,
        r = a.OrderStatusDesc || "无订单状态",
        o = this.data.productId;
      switch (t.Info.Type) {
        case "cuichupiao":
          this.pushTicket();
          break;
        case "tuikuanjindu":
        case "quxiaourl":
          (0, n.openUrl)(t.ActionUrl);
          break;
        case "quxiao":
          this.handleCancelOrder();
          break;
        case "tel":
          this.makePhone(t.ActionUrl);
          break;
        case "daohang":
          this.gps(t.ActionUrl);
          break;
        case "zhifu":
          this.goPay(a, t);
          break;
        case "wxpay":
          this.openWxPay(a, t);
          break;
        case "zixun":
          this.openZiXun(t);
          break;
        default:
          t.Info && 1 === t.Info.AcquireLink ? this.handleRealTimeLink(t) : (0, n.openUrl)(t.ActionUrl)
      }
      this.logOrder(t.Info.ActionType), (0, c.default)("^订单操作^".concat(t.Info.Title, "^").concat(a.ProductName, "^").concat(r, "^").concat(a.SerialNo, "^").concat(a.OrderId, "^").concat(o, "^"), l), this.data.showMoreButton && this.setData({
        showMoreButton: !1
      })
    },
    openZiXun: function(e) {
      this.isWxServiceChat(e) ? wx.openCustomerServiceChat({
        extInfo: {
          url: e.ServiceChatUrl
        },
        corpId: "ww05e58247d24a116f",
        success: function(e) {},
        fail: function(e) {
          e && e.errMsg
        }
      }) : (0, n.openUrl)(e.ActionUrl)
    },
    isWxServiceChat: function(e) {
      return "" != (e.ServiceChatUrl || "").trim() && (0, n.compareVersion)("2.19.0") >= 0
    },
    openWxPay: function(e, r) {
      var o = this;
      return a(t().mark((function a() {
        var c, d, s, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return c = wx.elong_api.getStorageSync("sessiontoken") || "", t.prev = 1, d = {
                sourceType: o.data.pathSourceType,
                productId: e.ProductId,
                OrderSerialId: e.SerialNo,
                MemberId: encodeURIComponent(e.MemberId),
                orderId: e.OrderId,
                sessionToken: c,
                OperToken: e.OperToken || ""
              }, t.next = 5, i.handleWXPay(d);
            case 5:
              s = t.sent, console.log(s), l = s.Body || {}, wx.requestPayment({
                nonceStr: l.noncestr,
                package: l.package,
                paySign: l.paysign,
                signType: l.signtype,
                timeStamp: l.timestamp,
                success: function(e) {
                  (0, n.openUrl)(l.successUrl)
                },
                fail: function(e) {
                  console.log("支付失败：" + JSON.stringify(e)), (0, n.openUrl)(l.failUrl);
                  var t = getCurrentPages();
                  t[t.length - 1].route
                }
              }), t.next = 14;
              break;
            case 11:
              t.prev = 11, t.t0 = t.catch(1), (0, n.openUrl)(r.ActionUrl);
            case 14:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [1, 11]
        ])
      })))()
    },
    goPay: function(e, r) {
      var o = this;
      return a(t().mark((function a() {
        var c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (c = "您预订的订单为多程组合机票，需要同时支付", 1 != e.ProductId || !e.ExtendData || !e.ExtendData.IsUnionPay || 1 != e.ExtendData.IsUnionPay) {
                t.next = 22;
                break
              }
              if (void 0 === e.ExtendData.IsDHOrder || 0 == e.ExtendData.IsDHOrder) {
                t.next = 11;
                break
              }
              return c = "该订单为优惠组合订单，包含优惠价需要同时支付~", t.next = 6, (0, n.showModal)("去支付", c, "去支付", "点错了");
            case 6:
              if (t.t0 = t.sent, !t.t0) {
                t.next = 9;
                break
              }(0, n.openUrl)(r.ActionUrl);
            case 9:
              t.next = 20;
              break;
            case 11:
              if (6 != e.ExtendData.AirlineType) {
                t.next = 19;
                break
              }
              return t.next = 14, (0, n.showModal)("去支付", c, "去支付", "点错了");
            case 14:
              if (t.t1 = t.sent, !t.t1) {
                t.next = 17;
                break
              }(0, n.openUrl)(r.ActionUrl);
            case 17:
              t.next = 20;
              break;
            case 19:
              (0, n.openUrl)(r.ActionUrl);
            case 20:
              t.next = 31;
              break;
            case 22:
              if (13 != e.ProductId || !e.ExtendData || !e.ExtendData.IsUnitePay || 1 != e.ExtendData.IsUnitePay) {
                t.next = 30;
                break
              }
              return t.next = 25, (0, n.showModal)("去支付", c, "去支付", "点错了");
            case 25:
              if (t.t2 = t.sent, !t.t2) {
                t.next = 28;
                break
              }(0, n.openUrl)(r.ActionUrl);
            case 28:
              t.next = 31;
              break;
            case 30:
              47 == e.ProductId ? o.gotoHotelABDetail(r.ActionUrl, e.ProductName) : (0, n.openUrl)(r.ActionUrl);
            case 31:
            case "end":
              return t.stop()
          }
        }), a)
      })))()
    },
    gps: function(e) {
      var t = this.data.order;
      try {
        var a = JSON.parse(e),
          n = a[0],
          r = a[1];
        wx.openLocation({
          longitude: n,
          latitude: r,
          name: t.ExtendData && t.ExtendData.NavTitle,
          scale: 16,
          fail: function(e) {
            throw wx.showToast({
              title: "调用地图失败",
              icon: "none",
              duration: 1e3
            }), new Error(e)
          }
        })
      } catch (e) {
        wx.showToast({
          title: "调用地图失败",
          icon: "none",
          duration: 1e3
        })
      }
    },
    makePhone: function(e) {
      var n = this;
      return a(t().mark((function a() {
        var r, o, c, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r = n.data.order, o = wx.elong_api.getStorageSync("sessiontoken") || "", !n.data.isGetLinkTel) {
                t.next = 6;
                break
              }
              n.makeApiPhone(), t.next = 17;
              break;
            case 6:
              return t.prev = 6, c = {
                sourceType: n.data.pathSourceType,
                productId: r.ProductId,
                serialNo: r.SerialNo,
                MemberId: encodeURIComponent(r.MemberId),
                orderId: r.OrderId,
                sessionToken: o,
                OperToken: r.OperToken || "",
                hotelIds: r.ExtendData.HotelId,
                isOutLand: r.ExtendData.IsOutLand + ""
              }, t.next = 10, i.getHotelLinkTel(c);
            case 10:
              d = t.sent, console.log(d), n.setData({
                isGetLinkTel: !0,
                phoneList: d.body.linkTelList
              }, (function() {
                n.makeApiPhone()
              })), t.next = 17;
              break;
            case 14:
              t.prev = 14, t.t0 = t.catch(6), n.makeOrderPhone(e);
            case 17:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [6, 14]
        ])
      })))()
    },
    makeApiPhone: function() {
      1 == this.data.phoneList.length ? wx.makePhoneCall({
        phoneNumber: this.data.phoneList[0]
      }) : this.setData({
        showModelPhone: !0
      })
    },
    makeOrderPhone: function(e) {
      var t = this,
        a = e && e.split(",");
      1 == a.length ? wx.makePhoneCall({
        phoneNumber: e
      }) : this.setData({
        phoneList: a
      }, (function() {
        t.setData({
          showModelPhone: !0
        })
      }))
    },
    closeModelPhone: function() {
      this.setData({
        showModelPhone: !1
      })
    },
    phoneCallTask: function(e) {
      var t = e.currentTarget.dataset.phone;
      this.setData({
        showModelPhone: !1
      }, (function() {
        wx.makePhoneCall({
          phoneNumber: t
        })
      }))
    },
    handleReasonChange: function(e) {
      console.log(e);
      var t = e.detail.value;
      this.setData({
        selectCancelReason: this.data.cancelReasons.find((function(e) {
          return e.Id == t
        }))
      })
    },
    cancelWrong: function() {
      this.setData({
        selectCancelReason: null,
        reasonDialogToggle: !1
      })
    },
    cancelSubmit: function() {
      this.data.selectCancelReason && this.confirmCancelOrder(this.data.selectCancelReason)
    },
    handleCancelOrder: function() {
      var e = this;
      return a(t().mark((function a() {
        var r, o, d, u, h, p, f, x, m, g;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r = e.data.order, o = getCurrentPages(), d = o[o.length - 1].data, console.log(d), u = [], d && d.pageSetting && (u = d.pageSetting.CancelReasonProjects || []), h = r.ProductId, !s.includes(h) && !u.includes(h)) {
                t.next = 21;
                break
              }
              return p = e.pickExtend(["OrderFlag", "OrderStatus", "PaymentType"]), f = {
                sourceType: e.data.pathSourceType,
                productId: r.ProductId,
                ExtendData: p
              }, t.prev = 7, wx.showLoading({
                title: "取消中",
                mask: !0
              }), t.next = 11, i.getCancelReasons(f);
            case 11:
              x = t.sent, m = x.Body, console.log(m), wx.hideLoading({
                success: function() {
                  e.setData({
                    cancelReasons: m,
                    reasonDialogToggle: !0
                  })
                }
              }), t.next = 19;
              break;
            case 16:
              t.prev = 16, t.t0 = t.catch(7), wx.hideLoading(), (0, c.default)("^获取订单取消理由失败^".concat(r.SerialNo, "^").concat(r.OrderId, "^").concat(JSON.stringify(t.t0)), l);
            case 19:
              t.next = 28;
              break;
            case 21:
              return g = "是否确认取消该订单？", 1 == r.ProductId ? r.ExtendData && r.ExtendData.IsUnionPay && 1 == r.ExtendData.IsUnionPay && (void 0 !== r.ExtendData.IsDHOrder && 0 != r.ExtendData.IsDHOrder ? g = "该订单为优惠组合订单，包含优惠价需要同时取消~" : 6 == r.ExtendData.AirlineType && (g = "您预订的订单为多程组合机票，需要同时取消~")) : 13 == r.ProductId && r.ExtendData && r.ExtendData.IsUnitePay && 1 == r.ExtendData.IsUnitePay && (g = "您预订的订单为多程组合机票，需要同时取消"), t.next = 25, (0, n.showModal)("取消订单", g, "立即取消", "点错了");
            case 25:
              if (t.t1 = t.sent, !t.t1) {
                t.next = 28;
                break
              }
              e.confirmCancelOrder();
            case 28:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [7, 16]
        ])
      })))()
    },
    confirmCancelOrder: function(e) {
      var n = this;
      return a(t().mark((function a() {
        var r, o, d, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = n.data.order, t.prev = 1, wx.showLoading({
                title: "正在取消中...",
                mask: !0
              }), o = n.pickExtend(["OrderType", "DelOrderUrl", "ChannelId", "OrderFlag", "OrderFrom"]), e && (o.Id = e.Id, o.KeyValue = e.KeyValue, o.Reason = encodeURIComponent(e.Reason)), d = {
                sourceType: n.data.pathSourceType,
                productId: r.ProductId,
                MemberId: encodeURIComponent(r.MemberId),
                OrderSerialId: r.SerialNo,
                OrderId: r.OrderId,
                OperToken: r.OperToken || "",
                ExtendData: o,
                OperExtendData: r.OperExtendData || null
              }, t.next = 8, i.cancelOrder(d);
            case 8:
              s = t.sent, console.log(s), n.triggerEvent("cancelOrder", {
                forKey: r.forKey,
                SerialNo: r.SerialNo,
                OrderId: r.OrderId
              }), n.setData({
                cancelReasons: null,
                reasonDialogToggle: !1
              }), wx.hideLoading(), t.next = 15;
              break;
            case 12:
              t.prev = 12, t.t0 = t.catch(1), wx.hideLoading({
                success: function() {
                  wx.showToast({
                    title: t.t0.RspDesc,
                    icon: "none"
                  })
                }
              }), (0, c.default)("^取消失败^".concat(r.SerialNo, "^").concat(r.OrderId, "^").concat(JSON.stringify(t.t0)), l);
            case 15:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [1, 12]
        ])
      })))()
    },
    pushTicket: function() {
      var e = this;
      return a(t().mark((function a() {
        var n, r, o, d, s, u;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = "催失败", r = "催单失败，请稍后再试~", o = e.data.order, t.prev = 2, wx.showLoading({
                title: "加载中",
                mask: !0
              }), d = wx.elong_api.getStorageSync("sessiontoken") || "", s = {
                sourceType: e.data.pathSourceType,
                productId: o.ProductId,
                serialNo: o.SerialNo,
                MemberId: encodeURIComponent(o.MemberId),
                orderId: o.OrderId,
                sessionToken: d,
                OperToken: o.OperToken || ""
              }, t.next = 8, i.pushTicket(s);
            case 8:
              u = t.sent, n = u.Body.Title || "提示", r = u.Body.Message || "已催出票", t.next = 15;
              break;
            case 12:
              t.prev = 12, t.t0 = t.catch(2), (0, c.default)("^催出票异常^".concat(o.SerialNo, "^").concat(o.OrderId, "^").concat(JSON.stringify(t.t0)), l);
            case 15:
              return t.prev = 15, wx.hideLoading(), wx.showModal({
                title: n,
                showCancel: !1,
                content: r,
                confirmText: "知道了"
              }), t.finish(15);
            case 18:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [2, 12, 15, 18]
        ])
      })))()
    },
    goDetail: function() {
      var e = this.data.order,
        t = e.OrderStatusDesc || "无订单状态",
        a = this.data.productId;
      47 == e.ProductId ? this.gotoHotelABDetail(e.DetailLink, e.ProductName) : (0, n.openUrl)(e.DetailLink), this.logOrder(e.ActionType), (0, c.default)("^订单操作^详情^".concat(e.ProductName, "^订单卡片^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^").concat(a, "^"), l)
    },
    gotoHotelABDetail: function(e, t) {
      try {
        (0, o.getOrderdetail)(e)
      } catch (t) {
        this.openUrl(e), console.log(t)
      }
    },
    handleDeleteOrder: function() {
      var e = this;
      return a(t().mark((function a() {
        var r, o, d, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = e.data.order, o = r.OrderStatusDesc || "无订单状态", (0, c.default)("^订单操作^删除订单^".concat(r.ProductName, "^").concat(o, "^").concat(r.SerialNo, "^").concat(r.OrderId, "^"), l), t.next = 4, (0, n.showModal)("确认删除该订单？", "删除不是取消预订，删除后订单无法还原和查询，请谨慎操作", "删除订单", "点错了");
            case 4:
              if (!t.sent) {
                t.next = 26;
                break
              }
              return t.prev = 5, wx.showLoading({
                title: "正在删除订单",
                mask: !0
              }), d = {
                sourceType: e.data.pathSourceType,
                productId: r.ProductId,
                MemberId: encodeURIComponent(r.MemberId),
                OrderSerialId: r.SerialNo,
                OrderId: r.OrderId,
                OperToken: r.OperToken || "",
                ExtendData: {},
                OperExtendData: r.OperExtendData || null
              }, s = {}, r.ExtendData && (void 0 !== r.ExtendData.OrderType && r.ExtendData.OrderType && (s.OrderType = r.ExtendData.OrderType), void 0 !== r.ExtendData.DelOrderUrl && r.ExtendData.DelOrderUrl && (s.DelOrderUrl = r.ExtendData.DelOrderUrl), void 0 !== r.ExtendData.ChannelId && r.ExtendData.ChannelId && (s.ChannelId = r.ExtendData.ChannelId), void 0 !== r.ExtendData.OrderFlag && r.ExtendData.OrderFlag && (s.OrderFlag = r.ExtendData.OrderFlag), void 0 !== r.ExtendData.OrderFrom && r.ExtendData.OrderFrom && (s.OrderFrom = r.ExtendData.OrderFrom)), d.ExtendData = s, t.next = 13, i.deleteOrder(d);
            case 13:
              console.log("删除成功"), e.triggerEvent("deleteOrder", r.forKey), wx.setStorage({
                key: "tab_order_refresh",
                data: !0
              }), t.next = 21;
              break;
            case 18:
              t.prev = 18, t.t0 = t.catch(5), (0, c.default)("^删除异常^".concat(r.SerialNo, "^").concat(r.OrderId, "^").concat(JSON.stringify(t.t0)), l);
            case 21:
              return t.prev = 21, wx.hideLoading(), t.finish(21);
            case 24:
              t.next = 27;
              break;
            case 26:
              (0, c.default)("^关闭删除弹窗^".concat(r.ProductName, "^").concat(o, "^").concat(r.SerialNo, "^").concat(r.OrderId, "^"), l);
            case 27:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [5, 18, 21, 24]
        ])
      })))()
    },
    handleCountDownTime: function(e) {
      if (e.PayCountDownEnable && e.IsPayBtnShow && e.PayCountDown) {
        var t = (0, n.parseTime)(e.PayCountDown);
        this.setData({
          countDownStr: t
        })
      } else this.setData({
        countDownStr: ""
      })
    },
    shareTrip: function() {
      this.triggerEvent("shareTrip", this.data.order);
      var e = this.data.order,
        t = e.OrderStatusDesc || "无订单状态";
      (0, c.default)("^订单操作^分享^".concat(e.ProductName, "^").concat(t, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), l)
    },
    toggleMoreBtn: function() {
      var e = this;
      return a(t().mark((function a() {
        var r, o, d, i, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (e.data.showMoreButton) {
                t.next = 8;
                break
              }
              return t.next = 3, (0, n.getBoundingRect)(".more-wrapper", e);
            case 3:
              r = t.sent, o = wx.getSystemInfoSync(), o.windowHeight - (r.top + r.height) < 100 ? e.setData({
                "moreBtnStyle.top": "".concat(r.top, "px"),
                "moreBtnStyle.transform": "translateY(-100%)",
                "moreBtnStyle.left": r.left - r.width / 2 + "px"
              }) : e.setData({
                "moreBtnStyle.top": "".concat(r.top + r.height, "px"),
                "moreBtnStyle.left": r.left - r.width / 2 + "px"
              });
              try {
                d = wx.tcUtil.getSystemInfoSync(), wx.tcUtil.compareVersion(d.SDKVersion, "2.25.4") < 0 && (e.setData({
                  "moreBtnStyle.top": "auto",
                  "moreBtnStyle.transform": "translateY(-45rpx)"
                }), (0, c.default)("^【更多】top位置计算^触发低版本兼容^", l))
              } catch (e) {
                (0, c.default)("^【更多】top位置计算^异常^".concat(JSON.stringify(e), "^"), l)
              }
            case 8:
              e.setData({
                showMoreButton: !e.data.showMoreButton
              }), e.data.showMoreButton && (i = e.data.order, s = i.OrderStatusDesc || "无订单状态", (0, c.default)("^订单操作^更多^".concat(i.ProductName, "^").concat(s, "^").concat(i.SerialNo, "^").concat(i.OrderId, "^"), l));
            case 9:
            case "end":
              return t.stop()
          }
        }), a)
      })))()
    },
    pickExtend: function(e) {
      var t = this.data.order,
        a = {};
      return t.ExtendData && e.forEach((function(e) {
        void 0 !== t.ExtendData[e] && t.ExtendData[e] && (a[e] = t.ExtendData[e])
      })), a
    },
    noop: function() {},
    logOrder: function(e) {
      var t = this.data.order,
        a = {
          ActionType: e,
          SerialNo: t.SerialNo,
          OrderId: t.OrderId,
          CreateDate: t.CreateDate
        };
      try {
        wx.setStorageSync("refreshOrder", a)
      } catch (e) {}
    }
  },
  observers: {
    order: function(e) {
      this.handleCountDownTime(e)
    },
    orderTab: function(e) {
      2 != e && this.data.showMoreButton && this.setData({
        showMoreButton: !1
      })
    }
  }
});