var t = require("../utils"),
  e = (t.ajax, t.go),
  a = t.trackEvent;
Component({
  properties: {
    bBannerList: {
      type: Array,
      value: []
    }
  },
  data: {},
  methods: {
    bbannerJump: function(t) {
      var n = t.currentTarget.dataset.item,
        r = t.currentTarget.dataset.index,
        c = n.jumpUrl || "";
      e(c), a("点击", "^活动专区^", "^活动排序：".concat(r, "^活动名称：").concat(n.name, "^"))
    }
  },
  lifetimes: {
    attached: function() {},
    ready: function() {},
    detached: function() {}
  }
});