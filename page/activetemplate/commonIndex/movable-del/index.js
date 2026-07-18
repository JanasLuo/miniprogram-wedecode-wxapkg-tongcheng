var t = require("../../../../@babel/runtime/helpers/slicedToArray");
Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    friction: {
      type: Number,
      value: 1
    },
    damping: {
      type: Number,
      value: 40
    },
    info: {
      type: Object,
      observer: function() {
        var t = this;
        "function" == typeof wx.nextTick ? wx.nextTick((function() {
          t._updateCompSize()
        })) : setTimeout((function() {
          t._updateCompSize()
        }), 100)
      }
    },
    gap: {
      type: Number,
      value: 10
    },
    width: {
      type: String,
      value: "calc(100vw + 60px)"
    }
  },
  data: {
    height: 0,
    _startX: 0,
    _btnsWidth: 0,
    _startTargetX: 0,
    x: 0,
    y: 0
  },
  lifetimes: {
    ready: function() {
      this._updateCompSize(), this._updateDelBtnsWidth()
    }
  },
  ready: function() {
    this._updateCompSize(), this._updateDelBtnsWidth()
  },
  methods: {
    onTouchStart: function(e) {
      var i = t(e.changedTouches, 1)[0],
        a = this.data.x;
      i && (this.setData({
        _startX: i.pageX,
        _startTargetX: a
      }), this.isMove = !1)
    },
    onTouchEnd: function(e) {
      if (this.isMove) {
        var i = t(e.changedTouches, 1)[0];
        if (i) {
          var a = this.data,
            n = (a.x, a._startX),
            s = a._startTargetX,
            o = a._btnsWidth,
            u = i.pageX - n,
            h = o / 2;
          Math.abs(u) < h ? this[u <= 0 ? "_fold" : 0 === s ? "noop" : "_unfold"]() : this[u <= 0 ? "_unfold" : "_fold"]()
        }
      }
    },
    change: function() {
      this.isMove = !0
    },
    noop: function() {},
    _fold: function() {
      this.setData({
        x: 0,
        y: 0,
        _startX: 0
      })
    },
    _unfold: function() {
      this.setData({
        x: -this.data._btnsWidth,
        y: 0,
        _startX: 0
      })
    },
    _updateDelBtnsWidth: function() {
      var t = this;
      this.createSelectorQuery().select(".movable-del__btns").boundingClientRect((function(e) {
        e && t.setData({
          _btnsWidth: e.width
        })
      })).exec()
    },
    _updateCompSize: function(t, e) {
      var i = this;
      this.createSelectorQuery().select(".movable-del__item").boundingClientRect((function(a) {
        a && i.setData({
          height: a.height,
          x: t || 0,
          y: e || 0
        })
      })).exec()
    }
  }
});