var e = require("../../../../util/tool"),
  t = require("../../../../util/wrapConfig"),
  i = require("../util");
Component((0, t.wrapComponentConfig)({
  properties: {
    fixed: {
      type: Boolean,
      value: !1,
      observer: function(e, t) {
        var i = this,
          a = this.data.top;
        e && !t ? (this.setData({
          fixedTop: -1 * (a + 54)
        }), setTimeout((function() {
          i.setData({
            fixedTop: a,
            fixedAni: "fixed-ani"
          })
        }), 100)) : this.setData({
          fixedTop: 0,
          fixedAni: ""
        })
      }
    },
    top: {
      type: Number,
      value: 0
    },
    privateStrategy: {
      type: Object,
      value: {}
    }
  },
  data: {
    fixedAni: "",
    fixedTop: 0
  },
  lifetimes: {
    ready: function() {
      var e = this;
      wx.nextTick((function() {
        (0, i.track)({
          action: "view",
          label: "吸顶搜索框",
          observer: {
            dom: ".search-fixed",
            ratio: .5
          }
        }, e)
      }))
    }
  },
  methods: {
    toDest: function() {
      (0, i.track)({
        label: "吸顶搜索框"
      }), (0, e.openUrl)("/tourism/dest")
    },
    getInfo: function(e) {
      var t = e.detail;
      this.setData(t)
    }
  }
}));