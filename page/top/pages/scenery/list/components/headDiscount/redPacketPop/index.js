require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  t = require("../../../../../../utils/proxy"),
  n = require("../../../../../../stores/index"),
  r = require("../../../../../../track/eventTrack");
(0, t.$Component)({
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: "handleShow"
    },
    crossInterestInfo: {
      type: Object,
      value: null,
      observer: "handleDeadLineTime"
    },
    safeAreaBottom: {
      type: Number,
      value: 0
    }
  },
  data: {
    newCrossInterestInfo: {},
    trafficTitle: ""
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    preventTap: function() {},
    closeInterestPop: function(e) {
      var t = e.currentTarget.dataset.type;
      this.triggerEvent("closeRedPacketPop", t)
    },
    handleDeadLineTime: function() {
      var t = new Date,
        n = "" + t.getFullYear() + (t.getMonth() + 1).toString().padStart(2, "0") + t.getDate().toString().padStart(2, "0"),
        r = this.data.crossInterestInfo,
        i = JSON.parse(JSON.stringify(r));
      ["sceneryCouponList", "hotelCouponList", "trafficCouponList"].forEach((function(t) {
        i[t] && (i[t] = function(t) {
          return t && t.length ? t.map((function(t) {
            return e({}, t, {
              deadLine: t.endDate && t.endDate.replace(/\D/g, "") === n
            })
          })) : t
        }(i[t]))
      })), this.setData({
        newCrossInterestInfo: i
      }), this.handleTrafficTitle()
    },
    handleRedPacketDesc: function(e) {
      var t = e.currentTarget.dataset,
        n = t.index,
        r = t.type,
        i = {
          scenery: "sceneryCouponList",
          hotel: "hotelCouponList",
          train: "trafficCouponList",
          flight: "trafficCouponList"
        },
        o = this.data.newCrossInterestInfo[i[r]],
        a = o[n];
      a && (a.showDesc ? a.showDesc = !1 : a.showDesc = !0, this.setData(function(e, t, n) {
        return t in e ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = n, e
      }({}, "newCrossInterestInfo." + i[r], o))), this.triggerEvent("crossInterestJump", {
        type: {
          scenery: "sceneryDesc",
          hotel: "hotelDesc",
          train: "trainDesc",
          flight: "flightDesc"
        } [r],
        url: ""
      })
    },
    useSceneryCoupon: function() {
      this.jumpFn({
        currentTarget: {
          dataset: {
            type: "scenery"
          }
        }
      })
    },
    jumpFn: function(e) {
      var t = e.currentTarget.dataset,
        r = t.type,
        i = t.url;
      if (t.index, "scenery" === r) {
        var o = (0, n.getListStore)();
        1 == o.activeTab ? o.addSelectFilterItem("SCENERY_FILTER", "XCX_RED_PACKET", "red_packet_dynamic_value", "可用券") : o.addSelectFilterItem("ALL_TAB_FILTER", "XCX_RED_PACKET", "red_packet_dynamic_value", "可用券"), this.triggerEvent("closeRedPacketPop")
      } else this.triggerEvent("crossInterestJump", {
        type: r,
        url: i
      })
    },
    handleTrafficTitle: function() {
      var e = this.data.crossInterestInfo,
        t = e.trafficCouponList,
        n = void 0 === t ? [] : t,
        r = e.trafficRightsList,
        i = void 0 === r ? [] : r,
        o = {
          "10+32": function() {
            return "机火出行专享"
          },
          10: function() {
            return "火车出行专享"
          },
          32: function() {
            return "机票出行专享"
          },
          default: function() {
            return ""
          }
        },
        a = (n.map((function(e) {
          return e.projectId
        })) || []).concat(i.map((function(e) {
          return e.projectId
        })) || []),
        s = [a.includes(10) ? "10" : "", a.includes(32) ? "32" : ""].filter(Boolean).join("+"),
        c = o[s] && o[s]() || o.default();
      this.setData({
        trafficTitle: c
      })
    },
    handleShow: function() {
      var e = this.data.crossInterestInfo,
        t = e.sceneryCouponList,
        n = void 0 === t ? [] : t,
        i = e.sceneryRightsList,
        o = void 0 === i ? [] : i,
        a = e.hotelCouponList,
        s = void 0 === a ? [] : a,
        c = e.rightsList,
        u = void 0 === c ? [] : c,
        f = e.trafficCouponList,
        l = void 0 === f ? [] : f,
        p = e.cityCard,
        h = [];
      if (p && 1 === p.ifActivity && [1, 2].includes(p.activityType) && h.push(1 === p.activityType ? "畅游卡" : "超省卡"), n.length && h.push("景区红包"), o.length && h.push("门票权益"), s.length && h.push("酒店红包"), u.length && h.push("酒店权益"), l.length) {
        var d = [];
        l.find((function(e) {
          return 10 === e.projectId
        })) && d.push("火车票红包"), l.find((function(e) {
          return 32 === e.projectId
        })) && d.push("机票红包"), h.push(d.join("/"))
      }
      var v = n.map((function(e) {
          return e.batchNo
        })).join("&"),
        g = s.map((function(e) {
          return e.batchNo
        })).join("&");
      r.EventTrack.track(100620, {
        content: h.join("&"),
        sceneryNo: v || "",
        hotelNo: g || ""
      })
    }
  }
});