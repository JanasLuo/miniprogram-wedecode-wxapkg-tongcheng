var e = (0, require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../cashback/utils/index.js"));
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    tabHeights: {
      type: Array,
      value: []
    },
    wxrefid: {
      type: String,
      value: ""
    },
    fromType: {
      type: Number,
      value: 1
    }
  },
  data: {},
  methods: {
    resetEvent: function() {
      e.default.vm.refid = this.data.wxrefid || "", e.default.vm.category = {
        2: "下单省钱频道页"
      } [this.data.fromType] || "下单省钱"
    }
  },
  pageLifetimes: {
    show: function() {
      this.resetEvent()
    }
  },
  attached: function() {
    this.resetEvent(), e.default.ubtEvent("", "访问", "^页面加载^")
  }
});