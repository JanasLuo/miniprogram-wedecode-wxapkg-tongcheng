var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (e[r] = a[r])
    }
    return e
  },
  a = require("../../../../../../../utils/proxy"),
  r = require("../../../../../../../utils/navigation"),
  i = (e = r) && e.__esModule ? e : {
    default: e
  },
  n = require("../../../../../../../track/eventTrack"),
  o = require("../../../../../../../utils/index");
wx.tn.regeneratorRuntime;
(0, a.$Component)({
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
    moreTags: [],
    amountRects: [],
    positionRelationship: {},
    showComment: !1
  },
  lifetimes: {
    attached: function() {
      this.handleCardData()
    }
  },
  methods: {
    setAmountRect: function(e) {
      var t = e.detail && e.detail.length ? [e.detail[0]] : [];
      this.setData({
        amountRects: t
      })
    },
    handleCardData: function() {
      var e = this.data.hotel,
        a = e.minPrice !== e.price ? "¥" + e.minPrice : "",
        r = [t({
          text: e.starName,
          type: "default"
        }, (0, o.hotelStarNameWidth)(e))],
        i = {
          resourceName: e.name,
          topOrder: 0,
          commentScore: e.score,
          comment: e.summary,
          locationList: e.recallReason && [e.recallReason].filter(Boolean) || [],
          isHidden: !!e.price
        },
        n = e.tagList && e.tagList.length && e.tagList.map((function(e) {
          return {
            text: e.tagName || ""
          }
        })) || [];
      this.setData({
        titleTags: r,
        scenery: i,
        linePrice: a,
        moreTags: n,
        positionRelationship: this.getCompareRelationship(n, i.locationList, e.price, e.showTagList),
        showComment: Number(e.score) > 3
      })
    },
    goHotelDetail: function() {
      var e = this.data,
        t = e.hotel,
        a = e.scenery,
        r = e.index;
      t.cardJumpLinkUrl && (n.EventTrack.track(100213, {
        tabName: "人气酒店",
        recommendNearbyCardIndex: r,
        scenery: a
      }), i.default.go({
        url: t.cardJumpLinkUrl
      }))
    },
    getCompareRelationship: function(e, t, a) {
      var r = [],
        i = [];
      e && e.length > 0 && r.push({
        type: "tags"
      }), t && t.length > 0 && r.push({
        type: "location"
      }), a && i.push({
        type: "price"
      });
      for (var n = {}, o = r.length - 1; o >= 0; o--) i.length && (n[r[o].type] = i.pop().type);
      return n
    }
  }
});