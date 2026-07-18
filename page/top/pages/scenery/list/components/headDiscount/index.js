require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var t, e = require("../../../../../utils/proxy"),
  a = require("../../../../../utils/navigation"),
  o = (t = a) && t.__esModule ? t : {
    default: t
  },
  n = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, e.$Component)({
  properties: {
    crossInterestInfo: {
      type: Object,
      value: {}
    },
    safeAreaBottom: {
      type: Number,
      value: 0
    },
    hasFaceCouponPop: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    showRedPacketPop: !1
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    openInterestPop: function() {
      this.setData({
        showRedPacketPop: !0
      });
      var t = this.data.crossInterestInfo,
        e = t.headCrossDiscount,
        a = void 0 === e ? [] : e,
        o = t.hasBlackWhale95Discount,
        i = void 0 === o ? 0 : o,
        r = t.cityCard,
        s = "";
      r && [1, 2].includes(r.activityType) && (s = 1 === r.activityType ? "畅游卡&" : "超省卡&"), s += 1 === i ? "黑鲸会员95折&" : "", s += a.map((function(t) {
        return (t.amount ? "¥" + t.amount : "") + t.title
      })).join("&"), n.EventTrack.track(100619, {
        content: s,
        hasCouponPop: this.data.hasFaceCouponPop ? "是" : "否"
      })
    },
    closeRedPacketPop: function(t) {
      this.setData({
        showRedPacketPop: !1
      })
    },
    crossInterestJump: function(t) {
      var e = t.detail,
        a = e.type,
        n = e.url;
      n && this.setData({
        showRedPacketPop: !1
      }, (function() {
        setTimeout((function() {
          return "train" === a || "flight" === a || "trafficRights" === a ? void o.default.reLaunch({
            url: n
          }) : void o.default.go({
            url: n
          })
        }), 10)
      }))
    }
  }
});