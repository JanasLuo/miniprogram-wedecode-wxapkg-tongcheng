var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (e[a] = r[a])
    }
    return e
  },
  r = require("../../../../../../../utils/proxy"),
  a = require("../../../../../../../utils/navigation"),
  n = (e = a) && e.__esModule ? e : {
    default: e
  },
  i = require("../../../../../../../track/eventTrack"),
  o = require("../../../../../../../utils/index");
wx.tn.regeneratorRuntime;
(0, r.$Component)({
  properties: {
    hotel: {
      type: Object,
      value: {}
    },
    index: {
      type: Number,
      value: -1
    }
  },
  data: {
    titleTags: [],
    scenery: {},
    linePrice: "",
    showComment: !1
  },
  lifetimes: {
    attached: function() {
      this.handleCardData()
    }
  },
  methods: {
    handleCardData: function() {
      var e = this.data.hotel,
        r = e.minPrice !== e.price ? "¥" + e.minPrice : "",
        a = [t({
          text: e.starName,
          type: "default"
        }, (0, o.hotelStarNameWidth)(e))],
        n = {
          resourceName: e.name,
          topOrder: 0,
          commentScore: e.score,
          comment: e.summary
        };
      this.setData({
        titleTags: a,
        scenery: n,
        linePrice: r,
        showComment: Number(e.score) > 3
      })
    },
    goHotelDetail: function() {
      var e = this.data,
        t = e.hotel,
        r = e.scenery,
        a = e.index;
      t.cardJumpLinkUrl && (i.EventTrack.track(100213, {
        tabName: "酒店套餐",
        recommendNearbyCardIndex: a,
        scenery: r
      }), n.default.go({
        url: t.cardJumpLinkUrl
      }))
    }
  }
});