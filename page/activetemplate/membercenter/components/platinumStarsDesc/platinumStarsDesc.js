var t = require("../../util/index"),
  e = t.ajax,
  o = t.go,
  a = t.vm;
Component({
  properties: {
    visible: {
      type: Boolean,
      value: !0
    },
    isAtOnce: {
      type: Boolean,
      value: !0
    },
    domQueryFun: {
      type: Function,
      value: null
    }
  },
  data: {
    showBottom: !1,
    descObject: null,
    popupPosition: "left:74rpx;top:314rpx;"
  },
  lifetimes: {
    attached: function() {
      console.log("platinumStarsDesc-attached"), this.getShowStarDesc()
    }
  },
  methods: {
    getShowStarDesc: function() {
      var t = this,
        o = this;
      e({
        url: "usertrack/showStarDesc",
        method: "get",
        data: {}
      }).then((function(e) {
        var s, i = e.data || {};
        if (200 === i.code && null !== (s = i.data) && void 0 !== s && s.content && (t.data.isAtOnce && i.data.showDesc || !t.data.isAtOnce)) return t.setData({
          descObject: i.data
        }), o.getPosition(), setTimeout((function() {
          t.closed()
        }), 3e4), void a.ev("星级介绍", "", "显示");
        t.closed()
      })).catch((function() {
        t.closed()
      }))
    },
    getPosition: function() {
      var t = this;
      if (this.data.domQueryFun) {
        var e = this,
          o = this.data.domQueryFun();
        o.select(".header .stars").boundingClientRect(), o.exec((function(o) {
          if (o && 1 == o.length && o[0]) {
            var a = o[0],
              s = a.top + a.height,
              i = a.left;
            t.setData({
              popupPosition: "left:".concat(i, "px;top:calc(").concat(s, "px + 10rpx);")
            }), console.log("popupPosition", t.data.popupPosition)
          }
          e.setData({
            showBottom: !0
          })
        }))
      } else this.setData({
        showBottom: !0
      })
    },
    closed: function() {
      this.setData({
        visible: !1,
        showBottom: !1
      })
    },
    jumpUrl: function() {
      a.ev("星级介绍^查看更多", "", "点击"), o(this.data.descObject.linkUrl)
    }
  }
});