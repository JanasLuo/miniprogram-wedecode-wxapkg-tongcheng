require("../../utils/System").default;
(0, require("../../utils/proxy").$Component)({
  behaviors: [require("./getSaveAreaBottom")],
  properties: {},
  data: {
    flag: !1,
    wrapAnimate: "wrapAnimate",
    bgOpacity: 0,
    frameAnimate: "frameAnimate",
    safeAreaInsetBottom: 0
  },
  methods: {
    show: function() {
      this.setData({
        flag: !0,
        wrapAnimate: "wrapAnimate",
        frameAnimate: "frameAnimate"
      })
    },
    hide: function(t) {
      var e = this;
      e.setData({
        wrapAnimate: "wrapAnimateOut",
        frameAnimate: "frameAnimateOut"
      }), setTimeout((function() {
        e.setData({
          flag: !1
        })
      }), 400)
    },
    catchNone: function() {}
  }
});