var e = (0, require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/index"));
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    tixianOrder: {
      type: Object,
      value: {}
    }
  },
  methods: {
    preventMove: function() {},
    closeLayer: function() {
      var t = e.default.vm.getParent();
      t && t.setData({
        successLayerIsShow: !1
      })
    }
  }
});