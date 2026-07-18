(0, require("../../../../../../utils/proxy").$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    section: {
      type: Object,
      value: {}
    },
    expandMax: {
      type: Number,
      value: 6
    },
    allChecked: {
      type: Boolean,
      value: !1
    },
    filterTitle: {
      type: String,
      value: ""
    },
    _sectionIndex: {
      type: Number,
      value: 0
    }
  },
  data: {
    expand: !1
  },
  methods: {
    toggleExpand: function() {
      this.setData({
        expand: !this.data.expand
      })
    },
    selectItem: function(e) {
      this.triggerEvent("selectMultiItem", {
        sectionIndex: this.data._sectionIndex,
        index: e.currentTarget.dataset.index
      })
    }
  }
});