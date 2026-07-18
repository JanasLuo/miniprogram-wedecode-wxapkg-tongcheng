Component({
  properties: {
    filterList: {
      type: Array,
      value: []
    },
    isFixed: Boolean,
    quickScrollLeft: {
      type: Number,
      value: 0
    },
    listUIAB: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    onScroll: function(t) {
      var e = ((t || {}).detail || {}).scrollLeft || 0;
      this.triggerEvent("updateScrollLeft", e)
    },
    trainQuickTap: function(t) {
      this.triggerEvent("trainQuickTap", t)
    }
  }
});