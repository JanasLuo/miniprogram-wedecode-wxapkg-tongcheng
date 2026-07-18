(0, require("../../utils/proxy").$Component)({
  properties: {
    listData: {
      type: Array,
      value: []
    },
    type: {
      type: String,
      value: ""
    },
    size: {
      type: String,
      value: ""
    }
  },
  data: {
    leftList: [],
    rightList: []
  },
  observers: {
    listData: function(e) {
      e && "waterfall" == this.properties.type && this.splitColumns(e)
    }
  },
  lifetimes: {
    attached: function() {
      this.exposedIds = new Set, this.initIntersectionObserver()
    },
    ready: function() {
      this.triggerEvent("ready")
    },
    detached: function() {
      this.observer && this.observer.disconnect()
    }
  },
  methods: {
    splitColumns: function(e) {
      var t = this,
        i = 0,
        s = 0,
        r = 253,
        n = 18,
        a = 20,
        o = 21,
        l = 22,
        d = [],
        h = [];
      e.map((function(e, p) {
        var c = r;
        e.name && e.name.length < 11 && (c -= n), e.score && e.scoreSummary || (c -= a), e.recallReason || (c -= o), e.labels && e.labels.length || (c -= l), s >= i ? (d.push(e), i += c) : (h.push(e), s += c), t.setData({
          leftList: d,
          rightList: h
        })
      }))
    },
    handleJump: function(e) {
      var t = e.detail,
        i = t.item,
        s = t.index;
      this.triggerEvent("jump", {
        item: i,
        index: s
      })
    },
    handleExposeTrack: function(e) {
      var t = e.detail,
        i = t.item,
        s = t.index;
      this.triggerEvent("expose", {
        item: i,
        index: s
      })
    },
    initIntersectionObserver: function() {
      var e = this;
      this.observer = this.createIntersectionObserver({
        thresholds: [.9],
        observeAll: !0
      }), this.observer.relativeToViewport().observe(".exposure-item", (function(t) {
        var i = t.dataset,
          s = i.item,
          r = i.index;
        t.intersectionRatio > .9 && !e.exposedIds.has(s.id) && (e.triggerEvent("expose", {
          item: s,
          index: r
        }), e.exposedIds.add(s.id))
      }))
    }
  }
});