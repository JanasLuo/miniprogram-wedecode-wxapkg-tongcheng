var t = require("../utils"),
  a = (t.ajax, t.go),
  e = t.trackEvent;
Component({
  properties: {
    aBannerList: {
      type: Array,
      value: []
    },
    bannerBg: {
      type: Array,
      value: []
    }
  },
  data: {},
  methods: {
    bannerJump: function(t) {
      var n = t.currentTarget.dataset.item,
        r = t.currentTarget.dataset.index,
        u = n.jumpUrl || "";
      a(u), e("点击", "^营销专区^", "^活动排序：".concat(r, "^活动名称：").concat(n.name, "^"))
    },
    topJump: function() {
      var t = this.data.bannerBg[0].jumpUrl || "";
      a(t)
    }
  },
  lifetimes: {
    attached: function() {},
    ready: function() {},
    detached: function() {}
  }
});