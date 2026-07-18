var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
    }
    return t
  },
  e = require("../../../../../../utils/proxy"),
  r = require("../../../../../../stores/index"),
  i = require("../../../../../../track/eventTrack");
(0, e.$Component)({
  searchStore: null,
  properties: {},
  data: {},
  lifetimes: {
    attached: function() {
      var t = (0, r.getSearchStore)();
      this.searchStore = t, this.searchStore.getStorageList(), this.storeBindings = (0, r.createStoreBindings)(this, {
        store: this.searchStore,
        fields: {
          ch: function() {
            var t = this.searchStore.businessType;
            return 1 === t ? "11" : 2 === t ? "2040" : "2061"
          },
          list: function() {
            return this.searchStore.historyList.map((function(t) {
              var e = t.title,
                r = void 0 === e ? "" : e,
                i = t.icon,
                s = void 0 === i ? "" : i,
                c = t.__time;
              return {
                title: r,
                icon: s,
                __time: c,
                __keyword: t.__keyword,
                __uniqueKey: r + c
              }
            }))
          }
        }
      })
    },
    ready: function() {}
  },
  methods: {
    onItemClick: function(e) {
      var r = e.detail,
        i = this.searchStore.historyList[r];
      this.triggerEvent("navigateToResource", t({}, i, {
        ch: this.data.ch
      }))
    },
    clear: function() {
      var t = this;
      wx.showModal({
        title: "清空历史搜索？",
        showCancel: !0,
        confirmText: "清空",
        cancelText: "取消",
        success: function(e) {
          e.confirm ? (t.searchStore.clearHistory(), i.EventTrack.track(100770, !0)) : e.cancel && i.EventTrack.track(100770, !1)
        }
      }), i.EventTrack.track(100769)
    }
  }
});