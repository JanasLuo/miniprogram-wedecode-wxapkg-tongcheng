(0, require("../../utils/proxy").$Component)({
  externalClasses: ["hotel-class"],
  properties: {
    listData: {
      type: Array,
      value: []
    },
    size: {
      type: String,
      value: ""
    },
    title: {
      type: String,
      value: ""
    },
    showMore: {
      type: Boolean,
      value: !0
    },
    hotelListUrl: {
      type: String,
      value: ""
    }
  },
  data: {
    showPoint: !1
  },
  lifetimes: {
    attached: function() {},
    detached: function() {}
  },
  observers: {
    title: function(e) {
      e.length > 11 ? this.setData({
        sceneryTitle: e.slice(0, 11) + "..."
      }) : this.setData({
        sceneryTitle: e
      })
    }
  },
  methods: {
    handleJump: function(e) {
      var t = e.detail,
        i = t.item,
        n = t.index;
      this.triggerEvent("jump", {
        item: i,
        index: n
      })
    },
    goList: function() {
      this.triggerEvent("goList")
    },
    handleExposeTrack: function(e) {
      var t = e.detail,
        i = t.item,
        n = t.index;
      this.triggerEvent("expose", {
        item: i,
        index: n
      })
    }
  }
});