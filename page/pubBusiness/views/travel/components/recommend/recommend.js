var t = require("../../../../util/tool"),
  e = require("../../../../util/track"),
  a = require("../../../../util/wrapConfig"),
  i = 0;
Component((0, a.wrapComponentConfig)({
  properties: {
    dataList: {
      type: Array,
      value: [],
      observer: function(t) {
        var a = this;
        t && t.length && t.forEach((function(t, i) {
          (0, e.track)({
            category: "cvg2021_xdj_度假_去旅行频道",
            action: "view",
            label: "内容入口",
            value: {
              title: t.mainTitle,
              url: t.jumpUrl,
              rank: i + 1
            },
            observer: {
              dom: ".swiper-item-" + i,
              relativeTo: ".swiper-container",
              ratio: .5
            }
          }, a)
        }))
      }
    }
  },
  data: {
    activeIndex: 0,
    autoplay: !0
  },
  pageLifetimes: {
    show: function() {
      this.setData({
        autoplay: !0
      })
    },
    hide: function() {
      clearTimeout(i), this.setData({
        autoplay: !1
      })
    }
  },
  methods: {
    onSwiperChange: function(t) {
      this.setData({
        activeIndex: t.detail.current
      })
    },
    onClickItem: function() {
      var a = this.data,
        i = a.dataList,
        r = a.activeIndex,
        n = i[r] || {},
        o = n.mainTitle,
        l = n.jumpUrl;
      (0, e.track)({
        category: "cvg2021_xdj_度假_去旅行频道",
        label: "内容入口",
        value: {
          title: o,
          url: l,
          rank: r + 1
        }
      }), (0, t.openUrl)(l)
    },
    onClickInd: function(t) {
      var e = this,
        a = t.currentTarget.dataset.index;
      this.setData({
        activeIndex: a,
        autoplay: !1
      }), i = setTimeout((function() {
        clearTimeout(i), e.setData({
          autoplay: !0
        })
      }), 3e3)
    }
  }
}));