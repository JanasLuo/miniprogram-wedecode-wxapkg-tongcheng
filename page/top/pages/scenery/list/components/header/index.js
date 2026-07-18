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
          cityId: "cityId",
          noTab: "noTab",
          tabAllInfo: "tabAllInfo",
          tabCompleted: "tabCompleted",
          tabInfoList: function() {
            var e = t.tabAllInfo;
            return e && e.tabInfoList && e.tabInfoList.length ? e.tabInfoList : []
          },
          headerBgStyle: function() {
            var e = t.headerBg;
            return e && e.imageUrl ? "url(" + e.imageUrl + ") center top / cover no-repeat" : "linear-gradient(180deg, #e3e9f0 0%, #e7edf9 100%)"
          }
        }
      })
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  methods: {
    navigateBack: function() {
      this.triggerEvent("navigateBack")
    },
    setActiveTab: function(t) {
      var e = t.detail.index;
      this.triggerEvent("setActiveTab", {
        index: e
      })
    }
  }
});