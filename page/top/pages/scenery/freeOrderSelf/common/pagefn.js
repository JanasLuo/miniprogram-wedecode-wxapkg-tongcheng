var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function i(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, i) {
      return function n(r, a) {
        try {
          var s = t[r](a),
            u = s.value
        } catch (e) {
          return void i(e)
        }
        return s.done ? void e(u) : Promise.resolve(u).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = t(require("../../../../../../util/common")),
  r = t(require("../../../../../../util/userInfo")),
  a = t(require("../../../../utils/config")),
  s = t(require("../../../../utils/index")),
  u = require("../../../../../../util/md5"),
  d = t(require("../../../../utils/navigation")),
  o = t(require("../../../../utils/api")),
  c = require("../../../../utils/payment"),
  l = (wx.tn.regeneratorRuntime, a.default.encryptionConfig[1]);
module.exports = {
  getUId: function() {
    return new Promise((function(e, t) {
      r.default.getUnionid((function(t, i) {
        e({
          unionId: t,
          openId: i
        })
      }), (function() {
        e("")
      }))
    }))
  },
  init: function(t) {
    var r = this;
    return i(e().mark((function i() {
      var a, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return a = t.tcticketid || "", r.pid = t.pid || "", r.comid = t.sceneryid || "", r.sid = t.tcsceneryid || "", r.tid = t.tcticketid || "", r.refid = t.refid || "", r.priceIds = a.split(","), r.serialId = t.serialId || "", r.machineId = t.machineId || "", e.next = 11, r.getUId();
          case 11:
            if (s = e.sent) {
              e.next = 16;
              break
            }
            return n.default.hideLoading(), n.default.alert("您还没有授权登陆，获取不到您的信息，无法下单"), e.abrupt("return");
          case 16:
            r.unionId = s.unionId || "", r.openId = s.openId || "", r.initData();
          case 19:
          case "end":
            return e.stop()
        }
      }), i, r)
    })))()
  },
  initData: function() {
    var t = this;
    return i(e().mark((function i() {
      var r, a, u, d, c, l, p, m, f;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return r = {
              params: {
                serialId: t.serialId,
                machineId: t.machineId
              }
            }, e.next = 3, o.default.getMachineOrderInfo(r);
          case 3:
            if (a = e.sent, n.default.hideLoading(), a.Body && a.Body.orderList && a.Body.orderList.length) {
              e.next = 8;
              break
            }
            return n.default.loading("订单不存在..."), e.abrupt("return");
          case 8:
            u = 0, d = "", c = "", l = [], p = "", m = "", (f = a.Body.orderList).map((function(e, t) {
              return 0 == t && (p = e.productName, d = wx.tcDate(e.travelBeginDate).format(), c = wx.tcDate(e.travelBeginDate).alias(!0), m = e.productId || ""), e.money = s.default.getDecimal(e.saleAmount, 2), u += Number(e.saleAmount * e.productQty), l.push(e.subSerialId), e
            })), t.isSingle = !(f && f.length > 1), t.mId = m, t.contactList = a.Body.contactList, t.setData({
              dataloaded: !0,
              List: f,
              mId: m,
              title: p,
              date: d,
              dateStr: c,
              total: s.default.getDecimal(u, 2),
              serialId: l.join("，")
            }, (function() {}));
          case 15:
          case "end":
            return e.stop()
        }
      }), i, t)
    })))()
  },
  noticeData: function() {
    var t = this;
    return i(e().mark((function i() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = {
              params: {
                clientType: a.default.clientType,
                ResourceId: t.sid,
                PolicyId: t.priceIds[0]
              }
            }, e.next = 3, o.default.getSceneryNotes(n);
          case 3:
          case "end":
            return e.stop()
        }
      }), i, t)
    })))()
  },
  getSubmitData: function() {
    var e = this.data.total,
      t = (new Date).getTime(),
      i = {
        account: l.account,
        timestamp: t,
        sign: (0, u.md5)(l.account + l.key + "CreateOrder" + t),
        OpenId: this.openId,
        UnionId: this.unionId,
        bookMan: this.contactList[0].name,
        bookMobile: this.contactList[0].mobile,
        totalAmount: e,
        fromType: 13802,
        platId: 852,
        refId: +this.refid || 1011052438,
        clientType: 17,
        contactList: this.contactList,
        resourceList: [],
        insuranceList: [],
        deliveryInfo: {},
        couponList: [],
        clientInfo: {
          openId: this.openId,
          unionid: this.unionId,
          weChatSceneId: wx.getLaunchOptionsSync().scene
        }
      },
      n = {
        MachineOrder: {
          DeviceId: this.machineId,
          BatchNumber: this.serialId,
          OrderRelation: []
        }
      },
      r = [];
    return this.data.List.map((function(e, t) {
      r.push({
        resourceId: +e.productId,
        policyId: +e.policyId,
        qty: +e.productQty,
        price: +e.saleAmount,
        travelBeginTime: e.travelBeginDate,
        travelEndTime: e.travelEndDate,
        showId: ""
      });
      var i = {
        PolicyId: e.policyId,
        SerialId: e.subSerialId
      };
      n.MachineOrder.OrderRelation.push(i)
    })), i.resourceList = r, i.extendInfo = JSON.stringify(n), i
  },
  submitOrder: function(t) {
    var r = this;
    return i(e().mark((function t() {
      var i, a;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r.data.paySuccess) {
              e.next = 3;
              break
            }
            return r.pay(), e.abrupt("return");
          case 3:
            if (!r.submitLoading) {
              e.next = 5;
              break
            }
            return e.abrupt("return");
          case 5:
            return n.default.loading(), r.setData({
              loadSubmit: !0
            }), i = {
              params: r.getSubmitData()
            }, r.submitLoading = !0, e.next = 11, o.default.getSubmitCreateOrder(i);
          case 11:
            a = e.sent, r.submitLoading = !1, n.default.hideLoading(), r.setData({
              loadSubmit: !1
            }), 200 == a.stateCode ? (r.submit = a, r.pay()) : n.default.showToast("下单失败");
          case 16:
          case "end":
            return e.stop()
        }
      }), t, r)
    })))()
  },
  showPayPage: function(e) {
    var t = e.payUrl;
    try {
      t = JSON.parse(t)
    } catch (e) {}
    var i = this;
    return new Promise((function(n, r) {
      (0, c.payment)({
        timeStamp: t.timeStamp,
        nonceStr: t.nonceStr,
        package: t.package,
        signType: t.signType,
        paySign: t.paySign,
        success: function(t) {
          n({
            success: "success",
            serialId: e.needPaySerialIdList[0]
          }), i.redirectToResult({
            success: "success",
            serialId: e.needPaySerialIdList[0]
          })
        },
        fail: function(t) {
          i.setData({
            paySuccess: !1
          }), n({
            success: "fail",
            serialId: e.needPaySerialIdList[0]
          })
        }
      })
    }))
  },
  redirectToResult: function(e) {
    var t = "/page/pubBusiness/views/indents/mineindent/mineindent?status=0";
    this.isSingle && (t = "../../../pages/scenery/orderDetail/orderDetail?serialId=" + e.serialId), "success" == e.success && (n.default.loading("出票中..."), setTimeout((function() {
      d.default.redirectTo({
        url: t,
        complete: function(e) {
          n.default.hideLoading()
        }
      })
    }), 5e3))
  },
  pay: function(e) {
    this.data.loadSubmit || (this.submit.body && (this.submit.body.serialIdList || this.submit.body.needPaySerialIdList) ? 0 == this.submit.body.payAmount && this.submit.body.serialIdList ? this.redirectToResult({
      success: "success",
      serialId: this.submit.body.serialIdList[0]
    }) : this.showPayPage(this.submit.body) : n.default.alert(decodeURIComponent(this.submit.msg) || "网络错误，请重试"))
  }
};