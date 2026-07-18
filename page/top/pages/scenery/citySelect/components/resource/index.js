(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    locationCity: {
      type: Object,
      value: {}
    },
    sideBarId: {
      type: String,
      value: ""
    },
    tabs: {
      type: Array,
      value: []
    },
    tabIndex: {
      type: Number,
      value: 0
    },
    regionCitiesData: {
      type: Object,
      value: {}
    },
    cityId: {
      type: String,
      value: ""
    },
    resourceScrollTop: {
      type: Number,
      value: 0
    },
    resourceIntoView: {
      type: String,
      value: ""
    }
  },
  data: {},
  lifetimes: {
    attached: function() {},
    ready: function() {}
  },
  methods: {
    selectCity: function(e) {
      var t = e.detail;
      this.triggerEvent("selectCity", t)
    },
    refreshLocation: function(e) {
      this.triggerEvent("refreshLocation")
    }
  }
});