var e = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig"),
  l = require("../util");
Component((0, r.wrapComponentConfig)({
  properties: {
    labelList: {
      type: Array,
      value: []
    },
    labelMore: {
      type: Object,
      value: {}
    }
  },
  observers: {
    labelMore: function(e) {
      e.jumpUrl && (0, l.track)({
        action: "view",
        label: "玩法宝库入口"
      })
    }
  },
  methods: {
    onClick: function(r) {
      var t = r.currentTarget.dataset,
        a = t.item,
        i = t.index;
      a.jumpUrl && ((0, l.track)({
        label: "二级金刚位",
        value: {
          iconname: a.activityName,
          rank: i + 1
        }
      }), (0, e.openUrl)(a.jumpUrl))
    },
    onClickMore: function() {
      var r = this.data.labelMore;
      r.jumpUrl && ((0, l.track)({
        label: "玩法宝库入口"
      }), (0, e.openUrl)(r.jumpUrl))
    }
  }
}));