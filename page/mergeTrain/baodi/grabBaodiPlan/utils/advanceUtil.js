function e(e) {
  var t = e.baseRate,
    n = e.rateData.trainLen || 0;
  return n ? .02 * t + .001 * (n - 1) : 0
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.calcTrain = e;
var t = exports.COMBO_RATE = {
  0: 0,
  10: .15,
  20: .2,
  30: .25,
  40: .3,
  50: .34
};
exports.getCategoryType = function(e) {
  var t = ((e || {}).extendInfo || {}).subSkuInfos,
    n = void 0 === t ? [] : t,
    a = "";
  return n.some((function(e) {
    return "9011" == e.cateCode
  })) ? a = "INS" : n.some((function(e) {
    return "9508" == e.cateCode
  })) ? a = "CARD" : n.some((function(e) {
    return "9509" == e.cateCode
  })) ? a = "COMBO" : n.some((function(e) {
    return "9513" == e.cateCode
  })) ? a = "ZRQP" : n.some((function(e) {
    return "9517" == e.cateCode || "9516" == e.cateCode || "9515" == e.cateCode || "9514" == e.cateCode
  })) && (a = "SEAT"), a
}, exports.getAdvanceList = function(e) {
  var n = e.comboList,
    a = e.monthCard,
    r = e.retainData,
    o = void 0 === r ? {} : r,
    c = -1;
  a && a.extendInfo && (c = a.extendInfo.speedPacketNum);
  var i = {},
    u = [];
  return n.forEach((function(e) {
    if (e.extendInfo && 1 == e.extendInfo.speedPacketOriginNum) Object.assign(i, e);
    else {
      var n = Object.assign({}, e);
      n.extendInfo && (n.speedPacketNum = n.extendInfo.speedPacketNum, n.speedFrequency = n.extendInfo.speedFrequency, n.speedPacketOriginNum = n.extendInfo.speedPacketOriginNum, n.speedPacketNum == c && (n.useMonthCard = !0), n.extendInfo.configTextList ? n.configTextList = n.extendInfo.configTextList : n.configTextList = {}), n._rateByPrice = 100 * t[e.salePrice], u.push(n)
    }
  })), u[0] && (u[0].salePrice || (u[0].checked = !0)), o && o.salePrice ? u.forEach((function(e) {
    e.salePrice == o.salePrice && (e.isDefault = !0)
  })) : u[2] && u[2].salePrice && (u[2].isDefault = !0), u.sort((function(e, t) {
    return e.priority - t.priority
  })), u.forEach((function(e, t) {
    e.checked && (e.fakeChecked = !0), e.index = t
  })), u
}, exports.getGrabRate = function(n) {
  var a = n.baseRate,
    r = n.advanceList,
    o = n.advancePrice,
    c = {
      value: 0
    },
    i = function(e) {
      var t = e.rateData.passengerLen || 0;
      return t >= 2 ? -(.01 + .02 * (t - 2)) : 0
    }(n);
  i += e(n), i += function(e) {
    var t = e.baseRate,
      n = e.rateData.seatLen || 0;
    return n ? .01 * t + .001 * (n - 1) : 0
  }(n), i += function(e) {
    var t = e.baseRate,
      n = e.rateData.dateLen || 0;
    return n ? .01 * t + .001 * (n - 1) : 0
  }(n), c.value = 100 * (a + i);
  var u = 0;
  o ? u = o : u = ((r || []).find((function(e) {
    return e.checked
  })) || {}).speedPacketNum || 0;
  if (u >= 50) c.value = 95;
  else {
    var s = function(e) {
      return t[e] || 0
    }(u);
    c.value += 100 * s
  }
  return c.value = c.value.toFixed(1), c.value > 95 && (c.value = 95), c.value = parseFloat(c.value || 0), c
};