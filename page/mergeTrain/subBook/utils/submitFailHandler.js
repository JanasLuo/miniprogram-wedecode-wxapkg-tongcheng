function e(e) {
  var o = e && e.fromTime ? i.formatDate(i.getDateTime(e.fromTime), "MM月DD日") : "";
  return o && e.from && e.to ? "您已有" + o + " " + e.from + "-" + e.to + "的火车票订单，与本次提交的订单行程冲突，请您确认" : "您已有与本次提交的订单行程冲突的火车票订单，请您确认"
}

function o(e, o) {
  return a[o] && a[o].includes(e)
}

function t(e) {
  return {
    isGrab: e.isGrab,
    hxOrderNo: e.hxOrderNo,
    repeatOrder: "1"
  }
}
require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.handleSubmitFail = function(a, c) {
  var L = a.errorCode,
    f = a.errorMessage,
    h = a.repeatOrderInfo,
    l = a.repeatInfo,
    m = h || l,
    O = c.wxModal,
    _ = c.hide,
    T = c.submitOrder,
    N = c.cancelAndSubmit;
  if (o(L, "SOLD_OUT")) return O && O.show({
    title: u,
    content: "当前座席已售罄，请选择其他坐席或者更换车次",
    button: [{
      text: "知道了",
      color: s,
      fn: function() {
        _()
      }
    }]
  }), void i.pushEvent("B15ydtk-submit-yupiaobuzu-show", {
    code: L
  });
  if (o(L, "CHECKIN_OVER")) return O && O.show({
    title: u,
    content: "当前时间临近或超过截止检票时间，出票后您可能无法检票乘车，建议您选择其他车次出行",
    button: [{
      text: "知道了",
      color: s,
      fn: function() {
        wx.navigateBack()
      }
    }]
  }), void i.pushEvent("B15ydtk-submit-yupiaobuzu-show", {
    code: L
  });
  var C = function(e, o) {
    if (!o) return {};
    var t = o || {},
      r = t.orderNo,
      i = t.changeOrderSerialNo,
      u = t.orderSerialNo,
      s = t.orderType,
      a = t.orderState,
      c = t.orderChannel,
      L = t.sourceSerialNo,
      f = t.depStationName,
      h = t.arrStationName,
      l = t.depTime,
      m = n.NORMAL_REPEAT_ORDER_CODES.NORMAL_GRAB,
      O = s == n.NORMAL_GRAB_TYPE && d.includes(a);
    return {
      orderNo: i || u || r || "",
      isGrab: m.includes(e) || O,
      hxOrderNo: n.REPEAT_HX_CHANNELS.includes(c) && L || "",
      from: f,
      to: h,
      fromTime: l
    }
  }(L, m);
  return o(L, "FULL_CONFLICT_PAID") && m && C.orderNo ? (_(), i.showToast("行程冲突提示！即将为您跳转到原始订单", (function() {
    (0, r.goOrderDetail)(C.orderNo, t(C))
  })), void i.pushEvent("B15ydtk-submit-chongfudan-show", {
    code: L
  })) : o(L, "PARTIAL_CONFLICT_VIEW_ORDER") && m && C.orderNo ? (O && O.show({
    showCross: !0,
    title: u,
    content: e(C),
    button: [{
      type: "cancel",
      text: "查看原单",
      fn: function() {
        _(), (0, r.goOrderDetail)(C.orderNo, t(C))
      }
    }, {
      text: "继续下单",
      color: s,
      fn: function() {
        return "LY0510020006" == L ? void N(C.orderNo) : void T({
          skipRepeat: !0
        })
      }
    }]
  }), void i.pushEvent("B15ydtk-submit-chongfudan-show", {
    code: L
  })) : o(L, "FULL_CONFLICT_OTHER") && m ? (O && O.show({
    showCross: !0,
    title: u,
    content: e(C),
    button: [{
      text: "购买其他车次",
      color: s,
      fn: function() {
        wx.navigateBack()
      }
    }]
  }), void i.pushEvent("B15ydtk-submit-chongfudan-show", {
    code: L
  })) : o(L, "PARTIAL_CONFLICT_RETRY") && m ? (O && O.show({
    showCross: !0,
    title: u,
    content: e(C),
    button: [{
      type: "cancel",
      text: "购买其他车次",
      fn: function() {
        wx.navigateBack()
      }
    }, {
      text: "继续下单",
      color: s,
      fn: function() {
        T({
          skipRepeat: !0
        })
      }
    }]
  }), void i.pushEvent("B15ydtk-submit-chongfudan-show", {
    code: L
  })) : (i.showToast("抱歉，当前下单校验未通过，请稍后再试"), void i.pushEvent("B15ydtk-submit-qitalanjie-show", {
    code: L,
    message: f
  }))
};
var r = require("./orderUtils.js"),
  n = require("../../../mergeTraincommon/new/model/repeat/enums.js"),
  i = require("../../../mergeTraincommon/script/tUtil.js"),
  u = "温馨提示",
  s = "#06C584",
  d = ["出票中", "抢票中"],
  a = {
    SOLD_OUT: ["LY0510020004", "LY0510020010"],
    CHECKIN_OVER: ["LY0510020005", "LY0510020007"],
    FULL_CONFLICT_PAID: ["LY0510050000", "LY0510050016"],
    PARTIAL_CONFLICT_VIEW_ORDER: ["LY0510050003", "LY0510020006", "LY0510050010", "LY0510050012", "LY0510050014"],
    FULL_CONFLICT_OTHER: ["LY0510050001", "LY0510050002", "LY0510050004", "LY0510050017", "LY0510050018", "LY0510050019"],
    PARTIAL_CONFLICT_RETRY: ["LY0510050005", "LY0510050011", "LY0510050013"]
  };