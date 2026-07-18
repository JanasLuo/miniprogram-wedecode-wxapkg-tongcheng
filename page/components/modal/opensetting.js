require("../../../util/common");
Component({
  properties: {
    content: {
      type: String,
      value: "为了给您提供身边的酒店、机场、车站等信息，需要获取位置信息"
    },
    title: {
      type: String,
      value: "开启定位服务"
    },
    showsetting: {
      type: Boolean,
      value: !1,
      observer: function(t, e) {
        this.setData({
          show: t
        })
      }
    }
  },
  data: {
    show: !1
  },
  methods: {
    stopmove: function() {},
    setCallBack: function(t) {
      this.triggerEvent("myevent", t.detail);
      var e = getCurrentPages();
      e[e.length - 1].setData({
        showSetting: !1
      }), this.setData({
        show: !1,
        showsetting: !1
      })
    },
    onHide: function() {},
    opensetting: function() {
      var t = getCurrentPages(),
        e = t[t.length - 1];
      e.setData({
        showSetting: !1
      }), this.setData({
        show: !1,
        showsetting: !1
      }), wx.openSetting({
        success: function(t) {
          e.myEventListener({
            detail: t
          })
        }
      })
    },
    cancelSetting: function(t) {
      var e = this,
        n = getCurrentPages(),
        s = n[n.length - 1];
      setTimeout((function() {
        s.setData({
          showSetting: !1
        }), e.setData({
          showsetting: !1
        })
      }), 400), this.setData({
        show: !1
      }), this.setCallBack({
        detail: {}
      })
    }
  },
  ready: function() {
    var t = getCurrentPages(),
      e = t[t.length - 1],
      n = this;
    e.onHide ? e.onHide = function(t, e) {
      return function() {
        var n = this,
          s = (t && t.apply(n, arguments), e && e.apply(n, arguments));
        return s
      }
    }((function() {
      n.data.show && (e.setData({
        showSetting: !1
      }), n.setData({
        show: !1
      }))
    }), e.onHide) : e.onHide = function() {
      n.data.show && (e.setData({
        showSetting: !1
      }), n.setData({
        show: !1
      }))
    }
  }
});