var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, o = require("../../../../../utils/api"),
  r = (t = o) && t.__esModule ? t : {
    default: t
  },
  n = require("../../../../../track/eventTrack");
module.exports = {
  getProductReplacePopInfos: function() {
    var t = this;
    return function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, o) {
          return function r(n, a) {
            try {
              var c = t[n](a),
                i = c.value
            } catch (e) {
              return void o(e)
            }
            return c.done ? void e(i) : Promise.resolve(i).then((function(e) {
              r("next", e)
            }), (function(e) {
              r("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function o() {
      var a, c, i, u, s, d;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, r.default.getProductReplacePopInfos({
              params: {
                unionId: t.unionId,
                resourceId: t.sceneryId,
                productId: t.productId,
                ticketId: t.policyId,
                travelDate: t.data.selectDate,
                sessionName: t.showname,
                processLogicType: "pop"
              }
            });
          case 2:
            (a = e.sent) && a.Body && a.Body.recommendInfoVos && a.Body.recommendInfoVos.length ? ((c = a.Body) && c.recommendInfoVos && c.recommendInfoVos.length > 1 && (i = Number(c.recommendInfoVos[1].focusPrice) - Number(c.recommendInfoVos[0].focusPrice), c.recommendInfoVos[1].addPrice = parseFloat(i.toFixed(2))), t.setData({
              outOfStockDaytripData: c
            }), u = t.data.titleName, s = null, d = null, c.recommendInfoVos && c.recommendInfoVos.length && c.recommendInfoVos.forEach((function(e) {
              2 === e.typeId && (s = e), 1 === e.typeId && (d = e)
            })), n.EventTrack.track(101078, {
              ticketType: t.handleTicketType(),
              isFree: t.selectPriceInfo && t.selectPriceInfo.isFree,
              titleName: u,
              daytripData: s,
              sceneryData: d
            })) : (t.setData({
              outOfStockDaytripData: null
            }), t.clearSchedulePicker());
          case 4:
          case "end":
            return e.stop()
        }
      }), o, t)
    })))()
  },
  outOfStockDaytripData_goBack: function() {
    this.setData({
      outOfStockDaytripData: null
    }), this.clearSchedulePicker(), n.EventTrack.track(101079, {
      type: "狠心离开"
    })
  },
  outOfStockDaytripData_goDaytrip: function() {
    var e = this;
    this.setData({
      outOfStockDaytripData: null
    }), this.openSessionPop(), wx.nextTick((function() {
      e.clearSchedulePicker()
    })), n.EventTrack.track(101079, {
      type: "前往预订"
    })
  },
  outOfStockDaytripPop_closePopBack: function() {
    n.EventTrack.track(101079, {
      type: "侧滑返回"
    })
  }
};