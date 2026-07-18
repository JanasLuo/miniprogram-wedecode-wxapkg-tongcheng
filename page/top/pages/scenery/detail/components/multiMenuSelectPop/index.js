(0, require("../../../../../utils/proxy").$Component)({
  behaviors: [],
  properties: {
    list: {
      type: Array,
      value: []
    },
    selectFilter: {
      type: Object,
      value: function() {}
    }
  },
  data: {
    activeMenuIndex: 0,
    rightList: [],
    popSelectItem: null,
    selectView: ["left-item-base radius-bottom-right", "left-item-base left-item-select-center", "left-item-base radius-top-right"]
  },
  lifetimes: {
    attached: function() {
      var t = this.data,
        e = t.activeMenuIndex,
        i = t.list,
        s = t.selectFilter;
      s && s.filterId && i.forEach((function(t, i) {
        t.subFilters && t.subFilters.forEach((function(t) {
          t.filterId === s.filterId && (e = i)
        }))
      })), this.setData({
        rightList: i[e] && i[e].subFilters || [],
        popSelectItem: s,
        activeMenuIndex: e
      })
    },
    detached: function() {}
  },
  methods: {
    changeMenu: function(t) {
      var e = t.currentTarget.dataset.index,
        i = this.data.list;
      this.setData({
        activeMenuIndex: e,
        rightList: i[e] && i[e].subFilters
      })
    },
    selectItem: function(t) {
      var e = (t.currentTarget.dataset || {}).item;
      this.setData({
        popSelectItem: e
      })
    },
    reset: function() {
      this.setData({
        popSelectItem: null
      })
    },
    goBack: function() {
      this.triggerEvent("selectedItem", this.data.popSelectItem), console.log("goBack", this.data.popSelectItem)
    },
    closePop: function() {
      this.triggerEvent("closePop")
    }
  }
});