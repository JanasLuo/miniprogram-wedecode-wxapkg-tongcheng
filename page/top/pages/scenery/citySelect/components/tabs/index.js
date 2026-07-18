var t = require("../../../../../utils/proxy"),
  e = require("../../../../../utils/scroll");
(0, t.$Component)({
  properties: {
    tabs: {
      type: Array,
      value: [],
      observer: function(t) {
        t && t.length && this.initIndicator()
      }
    },
    tabIndex: {
      type: Number,
      value: 0
    },
    cityId: {
      type: String,
      value: ""
    },
    locationCity: {
      type: Object,
      value: {}
    }
  },
  data: {
    enableTransition: !1,
    tabItemWidth: "",
    tabItemTransform: ""
  },
  lifetimes: {
    attached: function() {},
    ready: function() {}
  },
  methods: {
    initIndicator: function() {
      var t = this;
      (0, e.getNodeRect)(this, ".tab-item-" + this.data.tabIndex).then((function(e) {
        t.setData({
          tabItemWidth: e.width + "px",
          tabItemTransform: "translateX(" + e.left + "px)"
        })
      }))
    },
    handleChangeTab: function(t) {
      var a = this,
        i = t.currentTarget.dataset.index;
      i !== this.data.tabIndex && (this.triggerEvent("change", i), (0, e.getNodeRect)(this, ".tab-item-" + i).then((function(t) {
        a.setData({
          enableTransition: !0,
          tabItemWidth: t.width + "px",
          tabItemTransform: "translateX(" + t.left + "px)"
        })
      })))
    }
  }
});