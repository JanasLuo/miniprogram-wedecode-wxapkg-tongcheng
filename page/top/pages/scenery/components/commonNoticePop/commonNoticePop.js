var e = require("../../../../../../@babel/runtime/helpers/typeof"),
  t = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  i = require("../../../../track/eventTrack");
Component({
  properties: {
    showCommonNoticePop: {
      type: Boolean,
      value: !1
    },
    commonNoticeData: {
      type: Object,
      value: null
    },
    btmBarController: {
      type: Object,
      value: null
    },
    showBtn: {
      type: Boolean,
      value: !1
    },
    fromType: {
      type: String,
      value: ""
    },
    titleIndex: {
      type: Number,
      value: 0
    },
    btnName: {
      type: String,
      value: ""
    }
  },
  data: {
    scrollViewHeight: 0,
    activeTabIndex: 0,
    activeTabTranslateX: 0,
    isClick: !1,
    scrollViewTop: 0,
    viewTopDifference: 0
  },
  lifetimes: {
    attached: function() {
      var e = this,
        t = wx.createSelectorQuery().in(this),
        i = this.data.titleIndex;
      t.select("#notice-scroll-box").boundingClientRect((function(t) {
        var i = t.height,
          n = t.top;
        e.setData({
          scrollViewHeight: i,
          scrollViewTop: n
        }, (function() {}))
      })).exec(), t.select(".noticeDetailItemBox").boundingClientRect((function(t) {
        if (t) {
          var i = t.top - e.data.scrollViewTop;
          e.setData({
            viewTopDifference: i
          })
        }
      })).exec(), setTimeout((function() {
        e.changeTabFn({
          currentTarget: {
            dataset: {
              index: i,
              id: "item" + i
            }
          }
        })
      }), 450)
    }
  },
  methods: {
    closeCommonNoticePop: function() {
      "detail" === this.data.fromType && i.EventTrack.track(101105), this.triggerEvent("closeCommonNoticePop")
    },
    changeTabFn: function(e) {
      var t = this,
        i = e.currentTarget.dataset,
        n = i.id,
        o = i.index,
        a = void 0 === o ? 0 : o;
      wx.nextTick((function() {
        t.setData({
          scrollViewId: n,
          activeTabIndex: a,
          isClick: !0
        }, (function() {
          t.changeTabScroll(a)
        }))
      }))
    },
    changeTabScroll: function(e) {
      var t = this;
      wx.createSelectorQuery().in(this).selectAll(".noticeTabItem").boundingClientRect((function(i) {
        if (i) {
          var n = i[e];
          if (n) {
            var o = i[0];
            t.setData({
              activeTabTranslateX: n.left - o.left + n.width / 2 - 15
            })
          }
        }
      })).exec()
    },
    handleScroll: wx.tcUtil.debounce((function(e) {
      var i = this,
        n = e.detail.scrollTop;
      this.data.isClick ? this.setData({
        isClick: !1
      }) : wx.createSelectorQuery().in(this).selectAll(".noticeDetailItem").boundingClientRect((function(e) {
        if (e && e.length) {
          var o = i.data,
            a = o.scrollViewTop,
            c = o.viewTopDifference,
            r = o.activeTabIndex,
            l = function(t) {
              var o = e[t],
                l = o.top - a + n - c,
                s = o.bottom - a + n;
              return n >= l && s > n ? r === t ? {
                v: void 0
              } : (i.setData({
                activeTabIndex: t
              }, (function() {
                i.changeTabScroll(t)
              })), "break") : void 0
            };
          e: for (var s = 0; s < e.length; s++) {
            var u = l(s);
            switch (u) {
              case "break":
                break e;
              default:
                if ("object" === (void 0 === u ? "undefined" : t(u))) return u.v
            }
          }
        }
      })).exec()
    }), 100),
    handlePreview: function(e) {
      var t = e.currentTarget.dataset.item;
      wx.previewImage({
        current: t,
        urls: [t],
        indicator: "default",
        loop: !1,
        success: function() {},
        fail: function() {},
        complete: function() {}
      })
    }
  }
});