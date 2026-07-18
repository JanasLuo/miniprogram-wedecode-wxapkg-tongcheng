require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../mergeTraincommon/script/tUtil"),
  e = (require("../../../../util/regenerator-runtime.js"), {
    revEvent: function(e, i) {
      i = Object.assign(i || {}, {
        ab: "A"
      }), t.pushEvent(e, i)
    },
    revChooseSeat: function(e) {
      var i = this,
        r = this.data,
        s = r.revSeats,
        a = r.tdInfo,
        n = r.noGrab,
        o = e.currentTarget.dataset;
      if (!n || o.num || o.isDefault) {
        if (!o.num && this.data.isFitTime) {
          if (!o.isDefault) return t.showToast(t.miniAppTipsData.list.endGrabTip), void t.pushEvent("trains_near_departure_interceptor_show", {
            content: t.miniAppTipsData.list.endGrabTip,
            scene: "车次详情-抢票座席"
          });
          if (9 != this.data.h) return
        }
        var c = o.revindex,
          h = s[c];
        if (h.open = this.revCurrSeatOpen, this.setData({
            revCurrSeat: h,
            revCurrSeatIdx: c,
            resetScroll: !0
          }, (function() {
            i.data.revision4 && i.setData({
              resetScroll: !1
            })
          })), "1" == o.hidepop) {
          var v = this.selectComponent("#pricePop");
          v && v.hide(), this.revEvent("ccxqy-wpxq-xzzx-click")
        } else {
          var d = !1,
            p = "",
            u = h.num;
          u && 10 > u && (d = !0, p = 1769438964);
          var l = {
            name: h.cn,
            order: c + 1,
            ishk: this.data.isHKb,
            ticketLess: d,
            ticketNum: u,
            refid: p,
            isCareMode: this.data.loveCare,
            depTime: a._depDateTime,
            arriveTime: a._arrDateTime
          };
          o.isDefault ? this.revEvent("ccxqy-zxmrxz", l) : this.revEvent("ccxqy-zxqhxz-click", l)
        }
        var m = (this.data.sellSolutionConfig || {})[h.cn] || [];
        return m.find((function(t) {
          return 7 == t.Type
        })) && this.revEvent("ccxqy-zdxptd-show", {
          isNightTime: this.data.nightListToDetail ? 1 : 0
        }), "rob" === h._type || "preRob" === h._type ? ("preRob" === h._type ? this.revEvent("ccxqy-yyqptd-show") : "候补抢票" === h._btnText ? this.revEvent("ccxqy-hbqptd-show") : this.revEvent("ccxqy-tcqptd-show"), void this.goodsPoint("wx-train-product-show", m)) : ["sameTrain", "hxPlanTab"].includes(h._type) ? void 0 : "berthDown" === h._type ? void this.revEvent("ccxqy-zdxptd-show", {
          isNightTime: this.data.nightListToDetail ? 1 : 0
        }) : void(this.data.isHKb || this.seatBtnTap(e))
      }
      var x = s[o.revindex] || {};
      t.showToast((x.cn || "") + "已无票，请选择其他座席")
    },
    emergencyBook: function(t) {
      var e = this.data.revCurrSeat;
      e.num < 1 || (this.revEvent("ccxqy-jjgptd-click"), this.seatBtnTap(t, e))
    }
  });
module.exports = {
  mixins: function(t) {
    return Object.assign(t, e)
  }
};