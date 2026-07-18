var t = require("../../../util/index"),
  e = t.ajax,
  a = t.go,
  i = t.vmV3;
Component({
  properties: {
    visible: {
      type: Boolean,
      value: !1
    }
  },
  observers: {
    visible: function(t, e) {
      t || this.setData({
        showMask: !1
      })
    }
  },
  data: {
    showMask: !1,
    _isFirst: !0,
    newsStep: -1,
    guidanceInfoBos: null,
    popInfo: null,
    _timer: null,
    countDown: 5
  },
  lifetimes: {
    attached: function() {
      this.getPopInfo()
    },
    detached: function() {
      this.clearTimer()
    }
  },
  methods: {
    clearTimer: function() {
      this.data._timer && clearInterval(this.data._timer), this.setData({
        _timer: null
      })
    },
    onPageShow: function() {
      console.log("memberUpFreq-onPageShow-popGuide"), this.data._isFirst || this.getPopInfo()
    },
    getPopInfo: function() {
      var t = this;
      e({
        url: "usertrack/v2/getPopInfo",
        method: "post"
      }).then((function(e) {
        var a = e.data || {};
        if (200 == a.code && a.data) {
          var n = a.data,
            s = n.popInfo,
            o = n.guidanceInfoBos;
          t.setData({
            showMask: s || (null == o ? void 0 : o.length),
            popInfo: s,
            guidanceInfoBos: o,
            newsStep: null != o && o.length ? 0 : -1
          }), s && (i.evFreq("弹窗", "曝光^先知人群：".concat(s.advTitle), "曝光"), t.startCount(5e3)), o && i.evFreq("新手引导", "曝光", "曝光")
        }
      })).finally((function() {
        t.setData({
          _isFirst: !1
        })
      }))
    },
    startCount: function(t) {
      var e = this;
      if (this.data._timer && (clearInterval(this.data._timer), this.setData({
          _timer: null
        })), this.setData({
          countDown: parseInt(t / 1e3)
        }), t > 0) {
        var a = setInterval((function() {
          if (t <= 0) return clearInterval(e.data._timer), e.setData({
            _timer: null,
            visible: !1
          }), void i.evFreq("弹窗", "点击：自动关闭^先知人群：".concat(e.data.popInfo.advTitle), "点击");
          e.setData({
            countDown: parseInt(t / 1e3)
          }), t -= 1e3
        }), 1e3);
        this.setData({
          _timer: a
        })
      }
    },
    clickNextStep: function() {
      i.evFreq("新手引导", "点击：下一步", "点击"), this.data.newsStep < this.data.guidanceInfoBos.length - 1 ? this.setData({
        newsStep: this.data.newsStep + 1
      }) : this.setData({
        visible: !1
      })
    },
    clickCloseNews: function() {
      i.evFreq("新手引导", "点击：关闭", "点击"), this.setData({
        visible: !1
      })
    },
    clickBanner: function() {
      i.evFreq("弹窗", "点击：弹窗^先知人群：".concat(this.data.popInfo.advTitle), "点击"), a(this.data.popInfo.jumpLinkUrl)
    },
    clickCloseBanner: function() {
      i.evFreq("弹窗", "点击：关闭^先知人群：".concat(this.data.popInfo.advTitle), "点击"), this.setData({
        visible: !1
      }), this.clearTimer()
    }
  }
});