var e = (0, require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/index"));
Component({
  properties: {
    realOrderNum: {
      type: Number,
      value: 0
    },
    orderTrackList: {
      type: Array,
      value: []
    },
    xObj: {
      type: Object,
      value: {}
    }
  },
  observers: {
    xObj: function(e) {
      var t, r = e || {},
        a = r.x,
        n = void 0 === a ? 0 : a,
        u = r.len,
        i = void 0 === u ? 0 : u;
      t = 0 == n ? 0 : n == i - 1 || n == i - 2 ? i - 3 : n - 1, this.setData({
        left: -1 * t * 200
      })
    }
  },
  data: {
    left: 0
  },
  ready: function() {},
  methods: {
    onTouchStart: function(e) {},
    onTouchEnd: function(e) {},
    clickHB: function(t) {
      var r = t.currentTarget.dataset.index,
        a = e.default.vm.getParent();
      if (a) {
        var n = a.data.xObj;
        n.x != r && (n.x = r, a.setData({
          xObj: n
        }))
      }
    }
  }
});