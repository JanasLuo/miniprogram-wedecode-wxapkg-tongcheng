var e = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    isLogin: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    sCount: 5
  },
  methods: {
    close: function() {
      this.triggerEvent("closed")
    },
    setPoints: function(t, a) {
      var o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      e.collectPoint({
        pagename: "新常旅编辑新增页面",
        label: "paizhaoshibie",
        category: "paizhaoshibie",
        eventId: t,
        action: a,
        value: o
      })
    }
  },
  ready: function() {
    var e = this,
      t = setInterval((function() {
        var a = e.data.sCount - 1;
        0 > a ? (clearInterval(t), e.close()) : e.setData({
          sCount: a
        })
      }), 1e3)
  }
});