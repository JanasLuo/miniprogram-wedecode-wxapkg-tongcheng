var e, t = require("../../../util/iComponent");
(0, ((e = t) && e.__esModule ? e : {
  default: e
}).default)({
  properties: {
    adCode: {
      type: String,
      value: ""
    },
    tourInfo: {
      type: Object,
      value: {}
    },
    biParams: {
      type: Object,
      value: {}
    },
    bizData: {
      type: Object,
      value: {}
    },
    traceInfo: {
      type: Object,
      value: {
        projectId: "1",
        rootPageName: "璇玑广告组件",
        rootPageCode: "AD_COMPONENT"
      }
    },
    shareTapped: {
      type: Boolean,
      value: !1
    },
    showRetainPopup: {
      type: Boolean,
      value: !1
    },
    timestamp: {
      type: Number,
      value: 0
    },
    popupzIndex: {
      type: Number,
      value: 3e3
    },
    skyline: {
      type: Boolean,
      value: !1
    },
    showMilePopup: {
      type: Boolean,
      value: !1
    },
    showPopup: {
      type: Boolean,
      value: !1
    },
    showPopfcMile: {
      type: Boolean,
      value: !1
    }
  },
  methods: {
    willShow: function(e) {
      this.triggerEvent("willShow", e.detail)
    },
    willNotShow: function(e) {
      this.triggerEvent("willNotShow", e.detail)
    },
    shown: function(e) {
      this.triggerEvent("shown", e.detail)
    },
    hidden: function(e) {
      this.triggerEvent("hidden", e.detail)
    },
    click: function(e) {
      this.triggerEvent("click", e.detail)
    },
    showAdDetail: function(e) {
      this.triggerEvent("showAdDetail", e.detail)
    },
    showAdSharePop: function(e) {
      this.triggerEvent("showAdSharePop", e.detail)
    },
    offer: function(e) {
      this.triggerEvent("offer", e.detail)
    },
    expandClose: function(e) {
      this.triggerEvent("expandClose", e.detail)
    }
  }
});