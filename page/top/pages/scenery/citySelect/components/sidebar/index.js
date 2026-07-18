(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    sideBarId: {
      type: String,
      value: "",
      observer: function(e, t) {
        if (e !== t) {
          var r = this.data.sideBarList.findIndex((function(t) {
            return t.barId === e
          }));
          if (-1 === r) return;
          this.setData({
            currentIndex: r
          })
        }
      }
    },
    sideBarList: {
      type: Array,
      value: []
    },
    isScrolling: {
      type: Boolean,
      value: !1
    },
    sidebarScrollTop: {
      type: Number,
      value: 0
    }
  },
  data: {
    currentIndex: 0
  },
  lifetimes: {
    attached: function() {},
    ready: function() {}
  },
  methods: {
    setSideBarIndex: function(e) {
      var t = e.currentTarget.dataset.barId;
      this.triggerEvent("setSideBarIndex", t)
    }
  }
});