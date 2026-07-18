var e = require("../../../../../../util/tool"),
  t = require("../../../../../../util/track"),
  r = require("../../../../../../util/wrapConfig"),
  i = require("../../../util");
Component((0, r.wrapComponentConfig)({
  properties: {
    info: {
      type: Object,
      value: {}
    }
  },
  data: {},
  pageLifetimes: {},
  lifetimes: {
    attached: function() {
      this.trackView()
    }
  },
  methods: {
    trackView: function() {
      var e = this.data.info,
        r = e.list,
        n = e.rank;
      (0, t.observeIntersection)({
        dom: ".search-card",
        ratio: .2,
        cb: function() {
          (0, i.track)({
            action: "view",
            label: "搜索卡片",
            value: {
              content: r.map((function(e) {
                return e.resource_name
              })).join("/"),
              order: n
            }
          })
        }
      }, this)
    },
    toList: function(t) {
      var r = this.data.info,
        n = t.currentTarget.dataset,
        a = n.item,
        o = n.index;
      (0, i.track)({
        label: "搜索卡片",
        value: {
          content: a.resource_name,
          order: r.rank,
          contentorder: o + 1
        }
      });
      var c = "/tourism/list?dest=" + a.resource_name + "&refid=2000726763&qdid=qerY9mhrn";
      (0, e.openUrl)(c)
    }
  }
}));