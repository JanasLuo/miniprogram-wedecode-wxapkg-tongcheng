var t = require("../../../../../@babel/runtime/helpers/defineProperty"),
  e = require("../../util/index"),
  i = e.ajax,
  n = e.vm,
  o = e.go,
  a = 0;
Component({
  properties: {
    tabIndex: {
      type: String,
      value: ""
    }
  },
  options: {
    addGlobalClass: !0
  },
  data: {
    noticeList: null,
    showNotice: !0,
    noticeTransition: "left 0s linear, transform 0s linear",
    positionStart: !0,
    noticeSwiperIndex: 0
  },
  lifetimes: {
    attached: function() {
      this.getNotice()
    }
  },
  observers: {
    tabIndex: function(t, e) {
      var i;
      1 == t && (null === (i = this.data.noticeList) || void 0 === i ? void 0 : i.length) && (a = 1, this.noticeTransitionEnd())
    }
  },
  methods: {
    getNotice: function() {
      var t = this;
      i({
        url: "notice/list",
        method: "post"
      }).then((function(e) {
        var i = e.data || {};
        200 == i.code && ((i = i.data || {}).notices && i.notices.length > 0 && (i.notices.forEach((function(t) {
          t.positionStart = !0, t.noticeTransition = "left 0s linear, transform 0s linear"
        })), n.ev("公告入口", "", "显示")), t.setData({
          noticeList: i.notices,
          showNotice: !0
        }), t.startNoticeAnimate())
      })).catch((function(t) {}))
    },
    startNoticeAnimate: function(e) {
      var i = this,
        n = this;
      setTimeout((function() {
        wx.nextTick((function() {
          var e = i.createSelectorQuery();
          e.select(".content").boundingClientRect(), e.select(".noticeCont".concat(n.data.noticeSwiperIndex)).boundingClientRect(), e.exec((function(e) {
            if (e && e.length > 1) {
              var i = wx.tcUtil.get(e, "[0].width", 0),
                o = wx.tcUtil.get(e, "[1].width", 0);
              if (o > i) {
                var a, c = (o - i) / 50,
                  s = "noticeList[".concat(n.data.noticeSwiperIndex, "].noticeTransition"),
                  r = "noticeList[".concat(n.data.noticeSwiperIndex, "].positionStart");
                n.setData((t(a = {}, s, "left ".concat(c, "s linear, transform ").concat(c, "s linear")), t(a, r, !1), a))
              } else 0 != o && 0 != i && n.data.noticeList.length > 1 && setTimeout((function() {
                var t = n.data.noticeSwiperIndex + 1;
                t >= n.data.noticeList.length && (t = 0), n.setData({
                  noticeSwiperIndex: t
                }), n.startNoticeAnimate()
              }), 1e3)
            }
          }))
        }))
      }), 1e3)
    },
    noticeTransitionEnd: function() {
      var e = this;
      ++a < 2 || (a = 0, setTimeout((function() {
        var i, n = "noticeList[".concat(e.data.noticeSwiperIndex, "].noticeTransition"),
          o = "noticeList[".concat(e.data.noticeSwiperIndex, "].positionStart"),
          a = e.data.noticeSwiperIndex + 1;
        a >= e.data.noticeList.length && (a = 0), e.setData((t(i = {}, o, !0), t(i, n, "left 0s linear, transform 0s linear"), t(i, "noticeSwiperIndex", a), i)), e.startNoticeAnimate()
      }), 1e3))
    },
    closeNotice: function() {
      this.setData({
        showNotice: !1
      })
    },
    clickNoticeJump: function(t) {
      var e = t.currentTarget.dataset.item;
      o(e.linkAddr), n.ev("公告入口", "", "")
    }
  }
});