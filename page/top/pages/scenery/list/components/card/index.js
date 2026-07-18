var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  a = require("../../../../../utils/proxy"),
  i = require("../../../../../stores/index"),
  r = require("../../../../../utils/navigation"),
  o = (e = r) && e.__esModule ? e : {
    default: e
  },
  s = require("../../../../../utils/detailPageCache"),
  n = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, a.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    listIndex: {
      type: Number,
      value: -1
    },
    _tabIndex: {
      type: Number,
      value: 0
    },
    scenery: {
      type: Object,
      value: {}
    },
    showBackHotel: {
      type: Boolean,
      value: !1
    },
    isRecommendNearby: {
      type: Boolean,
      value: !1
    },
    productRecommends: {
      type: Array,
      value: []
    },
    recommendNearbyCardIndex: {
      type: Number,
      value: 0
    }
  },
  data: {
    detailPageOpened: !1,
    titleTags: [],
    moreTags: [],
    billboard: "",
    lastSpace: !1,
    tagText: "",
    promotionImageUrl: "",
    promotionText: "",
    height: 0,
    visible: !0,
    isPlaying: !1,
    needExposure: !1,
    amountRects: [],
    relationship: {}
  },
  _timeoutId: null,
  lifetimes: {
    ready: function() {
      this.getHeight()
    },
    attached: function() {
      var e = this;
      this.calculateComputedValues(this.properties.scenery), this._timeoutId = setTimeout((function() {
        e.setData({
          needExposure: !0
        })
      }), 500)
    },
    detached: function() {
      this._timeoutId && (clearTimeout(this._timeoutId), this._timeoutId = null)
    }
  },
  methods: {
    setAmountRect: function(e) {
      this.setData({
        amountRects: e.detail
      })
    },
    toDetail: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        a = this.properties,
        r = a.isRecommendNearby,
        c = a.recommendNearbyCardIndex;
      if (n.EventTrack.track(r ? 100213 : 100599, {
          scenery: this.data.scenery,
          recommendNearbyCardIndex: c,
          clickType: "1" === e.hot ? 2 : 1
        }), this.data.scenery && ("scenery" === this.data.scenery.bizType || "yry" === this.data.scenery.bizType)) {
        if ("yry" === this.data.scenery.bizType && this.data.scenery.detailUrl) return void o.default.go({
          url: this.data.scenery.detailUrl
        });
        this.setData({
          detailPageOpened: !0
        }), (0, i.getListStore)().setJumpBk3Flag(!0);
        var h = t({
          sid: this.data.scenery.resourceId,
          fromListV2: "1"
        }, e);
        (0, s.goDetailWithPreload)(this.data.scenery.resourceId, h)
      }
    },
    toDetailByHot: function() {
      var e = (0, i.getListStore)(),
        t = e.abTestResult && e.abTestResult["20260513_hot_message"];
      this.toDetail({
        hot: "B" !== t ? "1" : "2"
      })
    },
    play: function() {
      var e = this.selectComponent("#media");
      e && (e.playVideo(), this.setData({
        isPlaying: !0
      }))
    },
    pause: function() {
      if (this.data.isPlaying) {
        var e = this.selectComponent("#media");
        e && (e.pauseVideo(), this.setData({
          isPlaying: !1
        }))
      }
    },
    getHeight: function() {
      var e = this;
      this.createSelectorQuery().select(".resource-card").boundingClientRect((function(t) {
        t && e.setData({
          height: t.height
        })
      })).exec()
    },
    calculateComputedValues: function(e) {
      if (e) {
        var t = [];
        e.promotionLabelList && e.promotionLabelList.forEach((function(e) {
          e && e.label && t.push(e.label)
        }));
        var a = [];
        e.star && a.push({
          text: e.star.toString() + "A",
          type: "default",
          notFixedWidth: !1,
          tagWidth: 40
        }), e.hotnessScoreText && a.push({
          text: e.hotnessScoreText,
          type: "hot"
        });
        var i = [];
        e.labelList && e.labelList.forEach((function(e) {
          e && e.tagName && i.push({
            text: e.tagName || "",
            isMain: "1" === e.tagType
          })
        }));
        var r = "";
        if (e.rankInfoShow) {
          var o = [];
          e.rankInfoShow.cityName && o.push(e.rankInfoShow.cityName), e.rankInfoShow.desc && o.push(e.rankInfoShow.desc), r = o.join("")
        }
        this.setData({
          subTitle: e.resourceSubName || e.enName || "",
          amountTexts: t,
          titleTags: a,
          moreTags: i,
          billboard: r,
          tagText: 0 === this.properties._tabIndex && "yry" === e.bizType ? "一日游" : "",
          promotionImageUrl: e.atmosphereInfo && e.atmosphereInfo.imageUrl || "",
          promotionText: e.atmosphereInfo && e.atmosphereInfo.content || "",
          commentContent: e.commentCount ? e.commentCount + "条点评" : "",
          showPrice: e.showPrice || {},
          positionRelationship: this.getCompareRelationship(i, r, t, e.showPrice)
        })
      }
    },
    getCompareRelationship: function(e, t, a, i) {
      var r = this.properties.scenery,
        o = r.locationList,
        s = r.herdAtmosphere,
        n = r.isHidden,
        c = [],
        h = [];
      o && o.length > 0 && c.push({
        type: "location"
      }), e && e.length > 0 && c.push({
        type: "tags"
      }), t && c.push({
        type: "billboard"
      }), 1 === s.status && s.desc && c.push({
        type: "herdAtmosphere"
      }), n && h.push({
        type: "price"
      }), a.length > 0 && h.push({
        type: "redPackage"
      }), i && 3 === i.priceType && i.showDesc && h.push({
        type: "freeDesc"
      });
      for (var u = {}, l = c.length - 1; l >= 0; l--) h.length && (u[c[l].type] = h.pop().type);
      return u
    },
    onCardTap: function() {
      var e = this.properties.scenery;
      if (e && e.resourceId) {
        var t = {
          sid: e.resourceId,
          ch: "2024"
        };
        this.triggerEvent("cardtap", {
          scenery: e,
          query: t
        })
      }
    }
  }
});