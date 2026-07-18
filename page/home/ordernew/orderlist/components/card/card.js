var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../../@babel/runtime/helpers/toConsumableArray"),
  r = e(require("../../behavior/index.js")),
  o = require("../../../../../hotelfw/js/misc/toOrderdetail.js"),
  c = require("../../util/util.js"),
  d = [4, 8, 9];
Component({
  behaviors: [r.default],
  properties: {
    info: {
      type: Object,
      observer: "__cardChange"
    },
    currentTime: {
      type: Number,
      observer: "__countDown"
    },
    position: String,
    currentCard: {
      type: String,
      observer: function(e, t) {
        e !== this.data.position && this.setData({
          showMoreWarp: !1
        })
      }
    },
    isLastCard: Boolean,
    caller: String,
    cancelReasonProjects: {
      type: Array,
      observer: function(e, t) {
        if (e && e.length > 0) {
          for (var a = 0; a < d.length; a++) - 1 == e.indexOf(d[a]) && e.push(d[a]);
          this.setData({
            cancelReasonProjects: e
          })
        } else this.setData({
          cancelReasonProjects: d
        })
      }
    },
    cardId: String,
    aiSwitch: Boolean
  },
  data: {
    canNavApp: wx.canIUse && wx.canIUse("navigator.target"),
    priceColor: "",
    countTime: null,
    btnlist: [],
    showMoreWarp: !1,
    showModelPhone: !1,
    phoneList: [],
    cancel: {
      showCancel: !1,
      couldCancel: !1,
      cancelReason: [],
      reason: {},
      actionType: 1
    },
    time: ""
  },
  methods: {
    onActivity: function() {
      var e = this.data.info,
        t = e.ExtendData.LabelInfo,
        a = t.Code,
        n = t.RedirectUrl;
      this.openUrl(n), this.appendTrack("^cardbanner^点击^".concat(e.ProductName, "^").concat(a), this.data.caller)
    },
    handleCallAI: function() {
      var e = this.data.info,
        t = e.ExtendData.DestGuideInfo.redirectUrl;
      (0, c.openUrl)(t), this.appendTrack("^程心AI^点击^".concat(e.ProductName, "^").concat(e.SerialNo, "^"), this.data.caller)
    },
    skipDetail: function() {
      this.setData({
        showMoreWarp: !1
      });
      var e = this.data.info;
      this.setIfRefresh(e.ActionType, "详情"), 47 == e.ProductId ? this.gotoHotelABDetail(e.DetailLink, e.ProductName) : this.openUrl(e.DetailLink);
      var t = e.OrderStatusDesc || "无订单状态";
      this.appendTrack("^详情^".concat(e.ProductName, "^").concat(t, "^"), this.data.caller), this.appendTrack("^订单操作^详情^".concat(e.ProductName, "^订单卡片^").concat(t, "^").concat(this.data.position, "^").concat(e.SerialNo, "^").concat(e.OrderId, "^"), this.data.caller), this.triggerEvent("cardHandle", {
        type: "allTap",
        position: this.data.position
      })
    },
    gotoHotelABDetail: function(e, t) {
      try {
        this.appendTrack("^跳转到^".concat(t, "^"), this.data.caller), (0, o.getOrderdetail)(e)
      } catch (a) {
        this.appendTrack("^跳转到".concat(t, "酒店异常^").concat(a, "^"), this.data.caller), this.openUrl(e), console.log(a)
      }
    },
    goLottery: function(e) {
      var t = this.data.info,
        a = e.currentTarget.dataset.linkadress;
      a && this.openUrl(a), this.appendTrack("^打款浮标^点击^".concat(t.ProductName, "^").concat(t.SerialNo, "^"), this.data.caller)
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
    btnDispose: function() {
      var e = this.shallowClone(this.data.info),
        t = {
          ActionUrl: "",
          Info: {
            SortNo: 10,
            Title: "更多",
            Type: "gengduo"
          },
          BgColor: "#fff",
          FtColor: "#666",
          Btnlist: []
        },
        a = "";
      if (e.Buttons && e.Buttons.length > 0) {
        if (e.Buttons.length > 3) {
          var r = e.Buttons.length;
          try {
            t.Btnlist = e.Buttons.splice(0, r - 3), e.Buttons = [t].concat(n(e.Buttons))
          } catch (e) {}
        }
        for (var o = 0; o < e.Buttons.length; o++)
          if ("zhifu" == e.Buttons[o].Info.Type || "wxpay" == e.Buttons[o].Info.Type) {
            a = "price-pay";
            break
          }
      }
      this.setData({
        btnlist: e.Buttons,
        priceColor: a
      })
    },
    __cardChange: function(e, t) {
      this.setData({
        "cancel.cancelReason": [],
        "cancel.showCancel": !1
      }), this.__countDown(Date.now(), null), this.btnDispose()
    },
    __countDown: function(e, t) {
      var a = this.data.info;
      if (a.PayCountDownEnable)
        if (a.IsPayBtnShow && a.PayCountDown) {
          this.appendTrack("^新付款倒计时^".concat(a.PayCountDown, "^").concat(a.ProductName, "^").concat(a.SerialNo, "^").concat(a.OrderId, "^"), this.data.caller);
          var n = a.PayCountDown;
          if (isNaN(n) || n <= 0) return void this.setData({
            countTime: !1
          });
          var r = Math.floor(n / 864e5),
            o = n % 864e5,
            c = Math.floor(o / 36e5),
            d = o % 36e5,
            i = Math.floor(d / 6e4),
            s = d % 6e4;
          Math.round(s / 1e3), this.setData({
            countTime: "\n                      ".concat(r > 0 ? r + "天" : "").concat(c > 0 ? c + "小时" : "").concat(i > 0 ? i + "分钟" : "", "\n                      ").replace(/\s+/g, "")
          })
        } else this.setData({
          countTime: !1
        });
      else if (a.IsPayBtnShow && a.PayExpireTime) {
        this.appendTrack("^old付款倒计时^".concat(a.PayExpireTime, "^").concat(a.ProductName, "^").concat(a.SerialNo, "^").concat(a.OrderId, "^"), this.data.caller);
        var l = -480 - (new Date).getTimezoneOffset(),
          h = new Date(a.PayExpireTime.replace(/\-/gim, "/")).getTime() - e + 1e3 * l * 60;
        if (isNaN(h) || h <= 0) return void this.setData({
          countTime: !1
        });
        var u = Math.floor(h / 864e5),
          p = h % 864e5,
          f = Math.floor(p / 36e5),
          x = p % 36e5,
          I = Math.floor(x / 6e4),
          D = x % 6e4;
        Math.round(D / 1e3), this.setData({
          countTime: "\n                      ".concat(u > 0 ? u + "天" : "").concat(f > 0 ? f + "小时" : "").concat(I > 0 ? I + "分钟" : "", "\n                      ").replace(/\s+/g, "")
        })
      } else this.setData({
        countTime: !1
      })
    },
    getServerTimeDiff: function() {
      try {
        return wx.getStorageSync("serverTimeDiff") || 0
      } catch (e) {
        return 0
      }
    },
    btnClick: function(e) {
      var t = this.data.info,
        a = e.currentTarget.dataset.btn;
      switch (a.Info.Type) {
        case "cuichupiao":
          this.hasten();
          break;
        case "tuikuanjindu":
          this.refund(a.ActionUrl), this.setBtnRefresh(a);
          break;
        case "gengduo":
          this.setData({
            showMoreWarp: !this.data.showMoreWarp
          });
          break;
        case "shanchu":
          this.showModal("确认删除该订单？", "删除不是取消预订，删除后订单无法还原和查询，请谨慎操作", "点错了", "删除订单", this.remove.bind(this));
          break;
        case "quxiao":
          if (this.setData({
              "cancel.actionType": a.Info.ActionType
            }), -1 != this.data.cancelReasonProjects.indexOf(t.ProductId)) this.getCancelReason();
          else {
            var n = "是否确认取消该订单？";
            1 == t.ProductId ? t.ExtendData && t.ExtendData.IsUnionPay && 1 == t.ExtendData.IsUnionPay && (void 0 !== t.ExtendData.IsDHOrder && 0 != t.ExtendData.IsDHOrder ? n = "该订单为优惠组合订单，包含优惠价需要同时取消~" : 6 == t.ExtendData.AirlineType && (n = "您预订的订单为多程组合机票，需要同时取消~")) : 13 == t.ProductId && t.ExtendData && t.ExtendData.IsUnitePay && 1 == t.ExtendData.IsUnitePay && (n = "您预订的订单为多程组合机票，需要同时取消"), this.showModal("取消订单", n, "点错了", "立即取消", this.cancel.bind(this))
          }
          break;
        case "tel":
          this.makePhone(a.ActionUrl);
          break;
        case "daohang":
          this.gps(a.ActionUrl), this.setBtnRefresh(a);
          break;
        case "zhifu":
          var r = "您预订的订单为多程组合机票，需要同时支付";
          1 == t.ProductId && t.ExtendData && t.ExtendData.IsUnionPay && 1 == t.ExtendData.IsUnionPay ? void 0 !== t.ExtendData.IsDHOrder && 0 != t.ExtendData.IsDHOrder ? (r = "该订单为优惠组合订单，包含优惠价需要同时支付~", this.showModal("去支付", r, "点错了", "去支付", this.openPayUrl.bind(this, a.ActionUrl, a))) : 6 == t.ExtendData.AirlineType ? this.showModal("去支付", r, "点错了", "去支付", this.openPayUrl.bind(this, a.ActionUrl, a)) : this.openPayUrl(a.ActionUrl, a) : 13 == t.ProductId && t.ExtendData && t.ExtendData.IsUnitePay && 1 == t.ExtendData.IsUnitePay ? this.showModal("去支付", r, "点错了", "去支付", this.openPayUrl.bind(this, a.ActionUrl, a)) : 47 == t.ProductId ? (this.setCommonRefresh(a), this.gotoHotelABDetail(a.ActionUrl, t.ProductName)) : this.openPayUrl(a.ActionUrl, a);
          break;
        case "quxiaourl":
          this.openCancel(a);
          break;
        case "wxpay":
          this.openWxPay(t, a);
          break;
        default:
          "zixun" == a.Info.Type ? this.openZiXun(t, a) : this.openUrl(a.ActionUrl), this.setBtnRefresh(a)
      }
      "gengduo" !== a.Info.Type && this.setData({
        showMoreWarp: !1
      }), this.triggerEvent("cardHandle", {
        type: "allTap",
        position: this.data.position
      });
      var o = t.OrderStatusDesc ? t.OrderStatusDesc : "无订单状态";
      this.appendTrack("^订单操作^".concat(a.Info.Title, "^").concat(t.ProductName, "^").concat(o, "^").concat(this.data.position, "^").concat(t.SerialNo, "^").concat(t.OrderId, "^"), this.data.caller), !a.Tip && a.Info.btnTip && a.Info.btnTip.tipImgUrl && this.appendTrack("^订单复购浮标^点击^".concat(t.ProductName, "^").concat(t.SerialNo, "^"), this.data.caller)
    },
    hasten: function() {
      var e = this;
      return a(t().mark((function a() {
        var n, r, o, c, d, i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = e.data.info, wx.showLoading({
                title: "加载中"
              }), r = "催失败", o = "催单失败，请稍后再试~", c = wx.elong_api.getStorageSync("sessiontoken") || "", t.prev = 3, t.next = 6, e.__ajax("hasten", {
                productId: n.ProductId,
                serialNo: n.SerialNo,
                MemberId: encodeURIComponent(n.MemberId),
                orderId: n.OrderId,
                sessionToken: c,
                OperToken: n.OperToken || ""
              }, "POST", e.data.caller);
            case 6:
              (d = t.sent).data && d.data.IsSucess && (r = d.data.Body.Title || "提示", o = d.data.Body.Message), i = d.data && d.data.RspCode ? d.data.RspCode : d.statusCode, e.appendTrack("^订单操作结果^催出票^".concat(n.ProductName, "^").concat(i, "^").concat(n.OrderId, "^").concat(n.SerialNo, "^"), e.data.caller), t.next = 15;
              break;
            case 12:
              t.prev = 12, t.t0 = t.catch(3), console.warn(t.t0), e.appendTrack("^订单操作结果^催出票^".concat(n.ProductName, "^error^").concat(n.OrderId, "^").concat(n.SerialNo, "^"), e.data.caller);
            case 15:
              wx.hideLoading(), wx.showModal({
                title: r,
                showCancel: !1,
                content: o,
                confirmText: "知道了"
              });
            case 16:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [3, 12]
        ])
      })))()
    },
    getPayUrl: function(e) {
      var n = this;
      return a(t().mark((function a() {
        var r, o, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = n.data.info, t.prev = 1, wx.showLoading({
                title: "加载中"
              }), o = {}, r.ExtendData && (void 0 !== r.ExtendData.OrderType && r.ExtendData.OrderType && (o.OrderType = r.ExtendData.OrderType), void 0 !== r.ExtendData.DelOrderUrl && r.ExtendData.DelOrderUrl && (o.DelOrderUrl = r.ExtendData.DelOrderUrl), void 0 !== r.ExtendData.ChannelId && r.ExtendData.ChannelId && (o.ChannelId = r.ExtendData.ChannelId), void 0 !== r.ExtendData.OrderFlag && r.ExtendData.OrderFlag && (o.OrderFlag = r.ExtendData.OrderFlag), void 0 !== r.ExtendData.OrderFrom && r.ExtendData.OrderFrom && (o.OrderFrom = r.ExtendData.OrderFrom)), t.next = 7, n.__ajax("pay", {
                productId: r.ProductId,
                MemberId: encodeURIComponent(r.MemberId),
                OrderSerialId: r.SerialNo,
                OrderId: r.OrderId,
                OperToken: r.OperToken || "",
                ExtendData: o
              }, "POST", n.data.caller);
            case 7:
              if (c = t.sent, console.dir(c), c.data && c.data.IsSucess) {
                t.next = 10;
                break
              }
              throw new Error("接口返回结果异常");
            case 10:
              n.openUrl(c.data.Body), wx.hideLoading(), t.next = 16;
              break;
            case 13:
              t.prev = 13, t.t0 = t.catch(1), n.openUrl(e);
            case 16:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [1, 13]
        ])
      })))()
    },
    refund: function(e) {
      var t = this;
      this.data.info, this.getUserInfo().then((function(a) {
        var n = a.unionId,
          r = a.openId,
          o = "".concat(e, "&unionId=").concat(n, "&openId=").concat(r);
        o = "https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx3827070276e49e30&redirect_uri=https%3a%2f%2fwx.17u.cn%2fwxinfo%2fWxMember%2fRedirectBind%3furl%3d".concat(encodeURIComponent(encodeURIComponent(o)), "%26hasCode%3dfalse&response_type=code&scope=snsapi_base&state=123#wechat_redirect"), t.openUrl(o)
      }))
    },
    remove: function() {
      var e = this;
      return a(t().mark((function a() {
        var n, r, o, c, d, i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = e.data.info, r = "删除失败，请稍后再试~", o = !1, wx.showLoading({
                title: "正在删除订单"
              }), t.prev = 3, c = {}, n.ExtendData && (void 0 !== n.ExtendData.OrderType && n.ExtendData.OrderType && (c.OrderType = n.ExtendData.OrderType), void 0 !== n.ExtendData.DelOrderUrl && n.ExtendData.DelOrderUrl && (c.DelOrderUrl = n.ExtendData.DelOrderUrl), void 0 !== n.ExtendData.ChannelId && n.ExtendData.ChannelId && (c.ChannelId = n.ExtendData.ChannelId), void 0 !== n.ExtendData.OrderFlag && n.ExtendData.OrderFlag && (c.OrderFlag = n.ExtendData.OrderFlag), void 0 !== n.ExtendData.OrderFrom && n.ExtendData.OrderFrom && (c.OrderFrom = n.ExtendData.OrderFrom)), t.next = 8, e.__ajax("remove", {
                productId: n.ProductId,
                MemberId: encodeURIComponent(n.MemberId),
                OrderSerialId: n.SerialNo,
                OrderId: n.OrderId,
                OperToken: n.OperToken || "",
                ExtendData: c,
                OperExtendData: n.OperExtendData || null
              }, "POST", e.data.caller);
            case 8:
              (d = t.sent).data && d.data.IsSucess && (r = "删除成功", o = !0), i = d.data && d.data.RspCode ? d.data.RspCode : d.statusCode, e.appendTrack("^订单操作结果^删除订单^".concat(n.ProductName, "^").concat(i, "^").concat(n.OrderId, "^").concat(n.SerialNo, "^"), e.data.caller), t.next = 17;
              break;
            case 14:
              t.prev = 14, t.t0 = t.catch(3), console.dir(t.t0), e.appendTrack("^订单操作结果^删除订单^".concat(n.ProductName, "^error^").concat(n.OrderId, "^").concat(n.SerialNo, "^"), e.data.caller);
            case 17:
              setTimeout((function() {
                wx.hideLoading(), wx.showToast({
                  title: r,
                  icon: "none",
                  duration: 1e3
                }), o && e.triggerEvent("cardHandle", {
                  type: "delete",
                  orderId: n.OrderId,
                  serialNo: n.SerialNo,
                  productId: n.ProductId
                })
              }), 1e3);
            case 18:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [3, 14]
        ])
      })))()
    },
    getCancelReason: function() {
      var e = this;
      return a(t().mark((function a() {
        var n, r, o, c;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!(e.data.cancel.cancelReason && e.data.cancel.cancelReason.length > 0)) {
                t.next = 2;
                break
              }
              return t.abrupt("return", void e.setData({
                "cancel.showCancel": !0
              }));
            case 2:
              return n = e.data.info, t.prev = 3, r = {}, void 0 !== n.ExtendData.OrderFlag && n.ExtendData.OrderFlag && (r.OrderFlag = n.ExtendData.OrderFlag), void 0 !== n.OrderStatus && n.OrderStatus && (r.OrderStatus = n.OrderStatus), void 0 !== n.ExtendData.PaymentType && n.ExtendData.PaymentType && (r.PaymentType = n.ExtendData.PaymentType), t.next = 8, e.__ajax("reason", {
                productId: n.ProductId,
                ExtendData: r
              }, "POST", e.data.caller);
            case 8:
              (o = t.sent).data && o.data.IsSucess && o.data.Body && o.data.Body.length > 0 ? (c = o.data.Body, e.setData({
                "cancel.cancelReason": c,
                "cancel.showCancel": !0
              })) : e.cancelConfirm(), t.next = 15;
              break;
            case 12:
              t.prev = 12, t.t0 = t.catch(3), e.cancelConfirm();
            case 15:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [3, 12]
        ])
      })))()
    },
    radioChange: function(e) {
      for (var t = e.detail.value, a = 0; a < this.data.cancel.cancelReason.length; a++) {
        var n = this.data.cancel.cancelReason[a];
        if (n.Id == t) {
          this.setData({
            "cancel.couldCancel": !0,
            "cancel.reason": n
          });
          break
        }
      }
    },
    cancelWrong: function() {
      this.setData({
        "cancel.couldCancel": !1,
        "cancel.showCancel": !1
      })
    },
    cancelSubmit: function() {
      this.data.cancel.couldCancel && (this.setData({
        "cancel.showCancel": !1,
        "cancel.couldCancel": !1
      }), this.cancel(this.data.cancel.reason))
    },
    cancel: function(e) {
      var n = this;
      return a(t().mark((function a() {
        var r, o, c, d, i, s, l, h;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return r = n.data.info, o = "取消失败，请稍后再试~", c = !1, wx.showLoading({
                title: "正在取消中..."
              }), t.prev = 3, d = {}, r.ExtendData && (void 0 !== r.ExtendData.OrderType && r.ExtendData.OrderType && (d.OrderType = r.ExtendData.OrderType), void 0 !== r.ExtendData.DelOrderUrl && r.ExtendData.DelOrderUrl && (d.DelOrderUrl = r.ExtendData.DelOrderUrl), void 0 !== r.ExtendData.ChannelId && r.ExtendData.ChannelId && (d.ChannelId = r.ExtendData.ChannelId), void 0 !== r.ExtendData.OrderFlag && r.ExtendData.OrderFlag && (d.OrderFlag = r.ExtendData.OrderFlag), void 0 !== r.ExtendData.OrderFrom && r.ExtendData.OrderFrom && (d.OrderFrom = r.ExtendData.OrderFrom), e && (d = Object.assign(d, {
                Id: e.Id,
                KeyValue: e.KeyValue,
                Reason: encodeURIComponent(e.Reason)
              }))), t.next = 8, n.__ajax("cancel", {
                productId: r.ProductId,
                MemberId: encodeURIComponent(r.MemberId),
                OrderSerialId: r.SerialNo,
                OrderId: r.OrderId,
                OperToken: r.OperToken || "",
                ExtendData: d,
                OperExtendData: r.OperExtendData || null
              }, "POST", n.data.caller);
            case 8:
              (i = t.sent).data && (i.data.IsSucess ? (o = "取消成功", c = !0) : NaN != (s = parseInt(i.data.RspCode)) && s > 4e3 && s < 5e3 && i.data.RspDesc && (o = i.data.RspDesc)), l = i.data && i.data.RspCode ? i.data.RspCode : i.statusCode, n.appendTrack("^订单操作结果^取消订单^".concat(r.ProductName, "^").concat(l, "^").concat(r.OrderId, "^").concat(r.SerialNo, "^"), n.data.caller), t.next = 17;
              break;
            case 14:
              t.prev = 14, t.t0 = t.catch(3), console.warn(t.t0), n.appendTrack("^订单操作结果^取消订单^".concat(r.ProductName, "^error^").concat(r.OrderId, "^").concat(r.SerialNo, "^"), n.data.caller);
            case 17:
              h = 18 == r.ProductId && c ? 3e3 : 1e3, setTimeout((function() {
                wx.hideLoading(), wx.showToast({
                  title: o,
                  icon: "none",
                  duration: 1e3
                }), c && n.triggerEvent("cardHandle", {
                  type: "cancel",
                  orderId: r.OrderId,
                  serialNo: r.SerialNo,
                  productId: r.ProductId,
                  cardId: r.CardId,
                  actionType: n.data.cancel.actionType
                })
              }), h);
            case 19:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [3, 14]
        ])
      })))()
    },
    makePhone: function(e) {
      var t = wx.elong_api.getStorageSync("sessiontoken") || "",
        a = this;
      a.data.isGetLinkTel ? a.makeApiPhone(a) : a.getHotelLinkTel(t).then((function(t) {
        t && t.data && t.data.isSucess && t.data.body && t.data.body.linkTelList && t.data.body.linkTelList.length ? a.setData({
          isGetLinkTel: !0,
          phoneList: t.data.body.linkTelList
        }, (function() {
          a.makeApiPhone(a)
        })) : a.makeOrderPhone(e)
      })).catch((function(t) {
        a.makeOrderPhone(e), console.log(t)
      }))
    },
    getHotelLinkTel: function(e) {
      var t = this;
      return new Promise((function(a, n) {
        var r = t.data.info,
          o = t;
        try {
          a(o.__ajax("hotelLinkTel", {
            productId: r.ProductId,
            serialNo: r.SerialNo,
            MemberId: encodeURIComponent(r.MemberId),
            orderId: r.OrderId,
            sessionToken: e,
            OperToken: r.OperToken || "",
            hotelIds: r.ExtendData.HotelId,
            isOutLand: r.ExtendData.IsOutLand + ""
          }, "POST", o.data.caller))
        } catch (e) {
          n(e)
        }
      }))
    },
    makeApiPhone: function(e) {
      1 == e.data.phoneList.length ? wx.makePhoneCall({
        phoneNumber: e.data.phoneList[0]
      }) : e.setData({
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
    gps: function(e) {
      var t = this.data.info;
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
            throw new Error(e)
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
    cancelConfirm: function() {
      var e = this.data.info,
        t = "是否确认取消该订单？";
      1 == e.ProductId ? e.ExtendData && e.ExtendData.IsUnionPay && 1 == e.ExtendData.IsUnionPay && (t = void 0 !== e.ExtendData.IsDHOrder && 0 != e.ExtendData.IsDHOrder ? "该订单为优惠组合订单，包含优惠价需要同时取消~" : "您预订的订单为多程组合机票，需要同时取消~") : 13 == e.ProductId && e.ExtendData && e.ExtendData.IsUnitePay && 1 == e.ExtendData.IsUnitePay && (t = "您预订的订单为多程组合机票，需要同时取消"), this.showModal("取消订单", t, "点错了", "立即取消", this.cancel.bind(this))
    },
    openCancel: function(e) {
      this.setCommonRefresh(e), this.openUrl(e.ActionUrl)
    },
    openPayUrl: function(e, t) {
      this.setCommonRefresh(t), this.openUrl(e)
    },
    setCommonRefresh: function(e) {
      e.Info.ActionType > 0 ? this.setBtnRefresh(e) : this.setJumpStore(e.Info.Title, null)
    },
    setBtnRefresh: function(e) {
      this.setIfRefresh(e.Info.ActionType, e.Info.Title)
    },
    setIfRefresh: function(e, t) {
      1 !== e ? 2 === e && this.setJumpStore(t, this.data.cardId) : this.setJumpStore(t, null)
    },
    setJumpStore: function(e, t) {
      var a = this.data.info;
      (0, c.addostm)(e, a.ProductName, this.data.position, t)
    },
    openWxPay: function(e, n) {
      var r = this;
      return a(t().mark((function a() {
        var o, c, d, i, s;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = wx.elong_api.getStorageSync("sessiontoken") || "", c = r, t.prev = 1, t.next = 4, r.__ajax("wxpayinfo", {
                productId: e.ProductId,
                OrderSerialId: e.SerialNo,
                MemberId: encodeURIComponent(e.MemberId),
                orderId: e.OrderId,
                sessionToken: o,
                OperToken: e.OperToken || ""
              }, "POST", r.data.caller);
            case 4:
              (d = t.sent).data && d.data.IsSucess ? (i = d.data.Body || {}, wx.requestPayment({
                nonceStr: i.noncestr,
                package: i.package,
                paySign: i.paysign,
                signType: i.signtype,
                timeStamp: i.timestamp,
                success: function(t) {
                  c.logWxPay("^wxpay支付成功^".concat(e.ProductId, "^").concat(e.ProductName, "^").concat(e.OrderId || "", "^").concat(e.SerialNo || "", "^"), c), c.openPayUrl(i.successUrl)
                },
                fail: function(t) {
                  c.logWxPay("^wxpay支付失败^".concat(e.ProductId, "^").concat(e.ProductName, "^").concat(e.OrderId || "", "^").concat(e.SerialNo || "", "^").concat(JSON.stringify(t), "^"), c), console.log("支付失败：" + JSON.stringify(t)), c.openUrl(i.failUrl);
                  var a = getCurrentPages(),
                    n = a[a.length - 1].route;
                  setTimeout((function() {
                    var e = (a = getCurrentPages())[a.length - 1].route;
                    n != e && c.setJumpStore("去支付")
                  }), 1e3)
                }
              })) : (c.logWxPay("^wxpay支付失败^".concat(e.ProductId, "^").concat(e.ProductName, "^").concat(e.OrderId || "", "^").concat(e.SerialNo || "", "^支付签名获取失败^"), c), c.openPayUrl(n.ActionUrl)), t.next = 13;
              break;
            case 8:
              t.prev = 8, t.t0 = t.catch(1), console.warn(t.t0), s = "", null != t.t0 && (s = t.t0.message || JSON.stringify(t.t0)), c.logWxPay("^wxpay支付失败^".concat(e.ProductId, "^").concat(e.ProductName, "^").concat(e.OrderId || "", "^").concat(e.SerialNo || "", "^Error:").concat(s, "^"), c), c.openPayUrl(n.ActionUrl);
            case 13:
            case "end":
              return t.stop()
          }
        }), a, null, [
          [1, 8]
        ])
      })))()
    },
    logWxPay: function(e, t) {
      t.appendTrack2(e, t.data.caller, "微信支付", "微信同程入口-订单-小程序", "点击")
    },
    openZiXun: function(e, t) {
      if (this.isWxServiceChat(t)) {
        var a = this;
        wx.openCustomerServiceChat({
          extInfo: {
            url: t.ServiceChatUrl
          },
          corpId: "ww05e58247d24a116f",
          success: function(e) {},
          fail: function(e) {
            var t = e && e.errMsg || "";
            a.appendTrack2("微信客服跳转失败[".concat(t, "]"), a.data.caller, "微信客服", "微信同程入口-订单-小程序", "open_wxchat_failed")
          }
        })
      } else this.openUrl(t.ActionUrl)
    },
    isWxServiceChat: function(e) {
      return "" != (e.ServiceChatUrl || "").trim() && (0, c.compareVersion)("2.19.0") >= 0
    },
    getCardInfo: function() {
      return this.data.info
    },
    thridModel: function() {
      wx.showModal({
        content: (0, c.getThridOrderTip)(),
        showCancel: !1,
        success: function(e) {}
      })
    },
    openSharePanel: function(e) {
      this.triggerEvent("openSharePanel", e.currentTarget.dataset.order)
    }
  },
  attached: function() {
    var e = this,
      t = this.data.info,
      a = t.Buttons,
      n = t.OrderStatusDesc || "无状态";
    a && a.length > 0 && a.map((function(a, r) {
      e.appendTrack("^按钮曝光^".concat(a.Info.Title, "^").concat(t.ProductName, "^").concat(n, "^").concat(e.data.position, "^").concat(t.SerialNo, "^").concat(t.OrderId, "^"), e.data.caller)
    })), t.ExtendData.DestGuideInfo && this.data.aiSwitch && this.appendTrack("^程心AI^曝光^".concat(t.ProductName, "^").concat(t.SerialNo, "^").concat(t.OrderId, "^"), this.data.caller), t.ExtendData.LabelInfo && this.appendTrack("^cardbanner^曝光^".concat(t.ProductName, "^").concat(t.ExtendData.LabelInfo.Code), this.data.caller), this.appendTrack("^订单卡片曝光^详情^".concat(t.ProductName, "^订单卡片^").concat(n, "^").concat(this.data.position, "^").concat(t.SerialNo, "^").concat(t.OrderId, "^"), this.data.caller)
  }
});