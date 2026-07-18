var e, t = require("../../../utils/navigation"),
  r = (e = t) && e.__esModule ? e : {
    default: e
  },
  a = require("../../../track/eventTrack");
(0, require("../../../utils/proxy").$Component)({
  properties: {
    isDetail: {
      type: Boolean,
      value: !1
    },
    cityCardData: {
      type: Object,
      value: {}
    }
  },
  methods: {
    openActivityPage: function(e) {
      var t = e.currentTarget.dataset.item;
      if (t) {
        var i = t.jumpUrl,
          o = t.projectId,
          n = t.couponStatus;
        return this.properties.isDetail || a.EventTrack.track(100621, {
          operate: "点击",
          content: "畅游卡" + (14 === o ? "景区" : "酒店") + "红包去使用",
          crossInterestInfo: {}
        }), 14 === o && 1 === n ? void this.triggerEvent("useSceneryCoupon") : void r.default.go({
          url: i
        })
      }
    }
  }
});