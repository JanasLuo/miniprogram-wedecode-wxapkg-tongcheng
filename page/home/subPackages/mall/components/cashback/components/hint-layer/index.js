var t, e, a, i, n = (0, require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/index"));

function o() {
  clearTimeout(t), clearTimeout(e), clearTimeout(a), clearTimeout(i)
}
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    hintLyaerTxt: {
      type: String,
      value: ""
    }
  },
  data: {
    state: {
      icon: 1,
      bg: 1,
      title: 1
    }
  },
  methods: {
    preventMove: function() {},
    hideLayer: function() {
      var t = n.default.vm.getParent();
      t && t.setData({
        hintLyaerIsShow: !1
      })
    }
  },
  attached: function() {
    var n = this;
    o(), t = setTimeout((function() {
      var t = n.data.state;
      t.bg = 2, n.setData({
        state: t
      })
    }), 100), e = setTimeout((function() {
      var t = n.data.state;
      t.icon = 2, n.setData({
        state: t
      })
    }), 600), a = setTimeout((function() {
      var t = n.data.state;
      t.title = 2, n.setData({
        state: t
      })
    }), 1e3), i = setTimeout((function() {
      n.hideLayer()
    }), 4e3)
  },
  detached: function() {
    o()
  }
});