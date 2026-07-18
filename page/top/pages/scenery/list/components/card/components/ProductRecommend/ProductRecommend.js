var e, t = require("../../../../../../../utils/proxy"),
  n = require("../../../../../../../stores/index"),
  r = require("../../../../../../../utils/navigation"),
  i = ((e = r) && e.__esModule, require("../../../../../../../utils/page")),
  o = require("../../../../../../../utils/detailPageCache");
(0, t.$Component)({
  properties: {
    scenery: {
      type: Object,
      value: null
    },
    loading: {
      type: Boolean,
      value: !1
    },
    isNeed: {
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
    }
  },
  lifetimes: {
    attached: function() {
      var e = this.properties,
        t = e.isRecommendNearby,
        r = e.productRecommends,
        i = e.scenery;
      if (t && r.length > 0) {
        var o = r.find((function(e) {
          return e.sceneryId === i.resourceId
        }));
        this.setData({
          currentProductRecommend: o
        })
      } else {
        var s = (0, n.getListStore)();
        this.storeBindings = (0, n.createStoreBindings)(this, {
          store: s,
          fields: {
            currentProductRecommend: function() {
              return s.productRecommends.find((function(e) {
                return e.sceneryId === i.resourceId
              }))
            }
          }
        })
      }
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    onRecommendTap: function() {
      var e = this.data.currentProductRecommend || {};
      if (e.sceneryId) {
        var t = {
          sid: e.sceneryId,
          anchorId: e.navBarId,
          anchorDetailCh: e.detailCh,
          anchorListCh: e.listCh,
          anchorPCh: e.pch,
          topHotelIds: 2 === e.type ? e.uniqueKey : "",
          fromRoute: encodeURIComponent((0, i.getCurrentPageUrl)() || ""),
          fromListV2: "1"
        };
        (0, o.goDetailWithPreload)(e.sceneryId, t)
      }
    },
    onTransitionEnd: function() {
      this.triggerEvent("transitionend")
    }
  }
});