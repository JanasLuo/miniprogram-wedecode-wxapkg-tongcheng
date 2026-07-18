var e = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig"),
  t = require("../util");
Component((0, r.wrapComponentConfig)({
  properties: {
    entranceList: {
      type: Array,
      value: []
    }
  },
  methods: {
    onClick: function(r) {
      var i = r.currentTarget.dataset,
        a = i.item,
        n = i.index;
      a.jumpUrl && ((0, t.track)({
        label: "金刚位",
        value: {
          iconname: a.activityName,
          mark: a.brief,
          rank: n + 1
        }
      }), (0, e.openUrl)(a.jumpUrl))
    }
  }
}));