var e = require("../../../../util/tool"),
  t = require("../../../../util/wrapConfig"),
  i = require("../util");
Component((0, t.wrapComponentConfig)({
  properties: {
    config: {
      type: Object,
      value: {}
    }
  },
  data: {
    activeIndex: 0
  },
  lifetimes: {
    ready: function() {
      var e = this;
      wx.nextTick((function() {
        (0, i.track)({
          action: "view",
          label: "瓷片区"
        }), e.data.config.tileContent.forEach((function(t, n) {
          (0, i.track)({
            action: "view",
            label: "瓷片区活动",
            value: {
              iconname: t.mainTitle
            },
            observer: {
              dom: ".content-item-" + n,
              ratio: .5
            }
          }, e)
        }))
      }))
    }
  },
  methods: {
    onChange: function(e) {
      var t = e.detail.current;
      this.setData({
        activeIndex: t
      })
    },
    rollClick: function() {
      var t = this.data,
        n = t.config,
        a = t.activeIndex,
        r = n.tileRoll[a],
        o = r.jumpUrl,
        l = r.brief;
      o && (0, e.openUrl)(o), (0, i.track)({
        label: "瓷片区翻屏词",
        value: {
          text: l
        }
      })
    },
    contentClick: function(t) {
      var n = t.currentTarget.dataset.item,
        a = n.jumpUrl,
        r = n.mainTitle;
      a && (0, e.openUrl)(a), (0, i.track)({
        label: "瓷片区活动",
        value: {
          iconname: r
        }
      })
    }
  }
}));