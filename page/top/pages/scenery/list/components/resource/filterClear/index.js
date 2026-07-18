var e = require("../../../../../../utils/proxy"),
  t = require("../../../../../../stores/index"),
  r = require("../../../../../../track/eventTrack");
(0, e.$Component)({
  properties: {
    tabIndex: {
      type: Number,
      value: 0
    },
    total: {
      type: Number,
      value: 0
    },
    selectFilterItems: {
      type: Array,
      value: []
    }
  },
  lifetimes: {
    ready: function() {
      r.EventTrack.track(100651)
    }
  },
  methods: {
    removeAllFilter: function() {
      (0, t.getListStore)().setTabSelectFilterItems(this.properties.tabIndex, []), r.EventTrack.track(100652, "清空")
    },
    removeFilter: function(e) {
      var i = e.currentTarget.dataset.item,
        a = i.value,
        s = i.type,
        l = this.properties.selectFilterItems.filter((function(e) {
          return e.type !== s || e.value !== a
        }));
      (0, t.getListStore)().setTabSelectFilterItems(this.properties.tabIndex, l), r.EventTrack.track(100652, "删除单个条件")
    }
  }
});