function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = e(require("../../utils/Tracer")),
  a = e(require("../../utils/util"));
(0, require("../../utils/proxy").$Component)({
  externalClasses: ["my-class"],
  options: {
    virtualHost: !0
  },
  properties: {
    src: {
      type: String,
      value: ""
    },
    mode: {
      type: String,
      value: "scaleToFill"
    },
    webp: {
      type: Boolean,
      value: !1
    },
    lazyLoad: {
      type: Boolean,
      value: !1
    },
    showMenuByLongpress: {
      type: Boolean,
      value: !1
    },
    hidden: {
      type: Boolean,
      value: !1
    },
    style: {
      type: String,
      value: ""
    },
    site: {
      type: String,
      value: ""
    },
    name: {
      type: String,
      value: ""
    },
    index: {
      type: Number,
      value: ""
    },
    needReportCostTime: {
      type: Boolean,
      value: !1
    },
    type: {
      type: String,
      value: "image"
    }
  },
  observers: {
    src: function(e) {
      this.initTime = Date.now();
      var a = this.data.type;
      "image" != a && t.default.putData({
        event_id: a + "SrcChanged",
        event_name: a + "SrcChanged",
        target: e
      })
    }
  },
  data: {},
  initTime: 0,
  methods: {
    handleImageError: function(e) {
      a.default.handleImageError.call(this, e, {
        type: this.data.type,
        cost_time: Date.now() - this.initTime
      }), this.triggerEvent("error", e)
    },
    handleImageLoaded: function(e) {
      a.default.handleImageLoaded.call(this, e, {
        type: this.data.type,
        cost_time: Date.now() - this.initTime,
        needReportCostTime: this.data.needReportCostTime
      }), this.triggerEvent("load", e)
    }
  }
});