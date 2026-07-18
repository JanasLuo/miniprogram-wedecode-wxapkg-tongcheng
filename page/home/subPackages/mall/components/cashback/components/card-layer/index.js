var e = (0, require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/index"));
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    newCardList: {
      type: Array,
      value: []
    }
  },
  data: {},
  methods: {
    clickBtn: function() {
      this.hideLayer()
    },
    hideLayer: function() {
      var t = e.default.vm.getParent();
      t && t.data.cardLayerIsShow && t.setData({
        cardLayerIsShow: !1
      })
    }
  },
  attached: function() {},
  detached: function() {}
});