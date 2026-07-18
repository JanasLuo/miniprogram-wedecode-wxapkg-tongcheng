var t = require("../../../../../utils/proxy"),
  e = require("../../../../../stores/index");
(0, t.$Component)({
  properties: {
    isSticky: {
      type: Boolean,
      value: !1
    },
    activeTab: {
      type: Number,
      value: 0
    }
  },
  lifetimes: {
    attached: function() {
      var t = (0, e.getListStore)();
      this.storeBindings = (0, e.createStoreBindings)(this, {
        store: t,
        fields: {
          inited: "inited",
          tabLength: function() {
            return t.tabDataList.length
          }
        }
      })
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  }
});