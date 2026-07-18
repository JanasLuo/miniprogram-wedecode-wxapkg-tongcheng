Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../store/index"),
  o = {
    data: {
      shipHBInfo: {
        showType: 1,
        count: 0,
        amount: 0,
        list: []
      }
    },
    methods: {
      getshipHBInfo: function() {
        var t = this;
        e.commonVm.ajax4({
          data: {
            method: "ship_couponremained"
          },
          complete: function(o) {
            var a = o.data,
              i = {
                showType: 2,
                count: (a = wx.tcUtil.get(a, "Data.ship_couponremained", {})).Count || 0,
                amount: a.MaxPrice || 0,
                list: a.List || []
              };
            i.showType = i.list.length ? 2 : 1, i.list.forEach((function(t) {
              t._ExpiredTime = wx.tcDate(t.ExpiredTime).format("YYYY.MM.DD")
            })), t.setState({
              shipHBInfo: i
            }), 1 == i.showType && t.getshipHBConfig(), e.commonVm.ubtEvent("", "船票", "查询上方券入口", "^曝光^状态:".concat(i.list.length ? "有券" : "无券", "^"))
          }
        })
      },
      getshipHBConfig: function() {
        var o = this;
        e.commonVm.ajax4({
          data: {
            method: "ship_couponconfig"
          },
          complete: function(e) {
            var a = e.data;
            a = wx.tcUtil.get(a, "Data.ship_couponconfig", {});
            var i = t(t({}, o.data.shipHBInfo), {}, {
              cardType: a.CardType,
              cardId: a.CardId,
              cardToken: a.CardToken,
              cardAmount: a.CardAmount
            });
            i.cardId && (i.showType = 2, o.setState({
              shipHBInfo: i
            }))
          }
        })
      },
      clickShipHB: function() {
        var t = this.data.shipHBInfo,
          o = t.list && t.list.length;
        return e.commonVm.ubtEvent("", "船票", "查询上方券入口", "^点击^状态:".concat(o ? "有券" : "无券", "^")), o ? (t.showType = 4, void this.setState({
          shipHBInfo: t
        })) : 2 == t.showType ? (t.showType = 3, this.setState({
          shipHBInfo: t
        }), void e.commonVm.ubtEvent("", "船票", "查询上方券入口弹窗", "^曝光^状态:无券^")) : void 0
      },
      getShipHBList: function() {
        var t = this;
        wx.showLoading({
          title: "加载中...",
          mask: !0
        });
        var o = this.data.shipHBInfo;
        e.commonVm.ajax4({
          apis: [{
            method: "ship_receivecoupon",
            data: {
              cardId: o.cardId || "",
              cardType: o.cardType || 0,
              cardToken: o.cardToken || ""
            }
          }],
          complete: function(o) {
            var a = o.data;
            wx.hideLoading();
            var i = {
              count: (a = wx.tcUtil.get(a, "Data.ship_receivecoupon", {})).Count || 0,
              amount: a.MaxPrice || 0,
              list: a.List || []
            };
            i.list.forEach((function(t) {
              t._ExpiredTime = wx.tcDate(t.ExpiredTime).format("YYYY.MM.DD")
            })), i.list.length ? (i.showType = 4, t.setState({
              shipHBInfo: i
            }), e.commonVm.ubtEvent("", "船票", "查询上方券入口弹窗", "^曝光^状态:有券^")) : wx.showToast({
              title: "领取失败，请稍后再试",
              icon: "none"
            })
          }
        })
      }
    }
  };
exports.default = o;