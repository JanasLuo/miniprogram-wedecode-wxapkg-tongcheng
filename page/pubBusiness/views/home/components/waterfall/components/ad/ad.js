var t = require("../../../../../../util/tool"),
  e = require("../../../../../../util/track"),
  i = require("../../../../../../util/wrapConfig"),
  a = require("../../../util");
Component((0, i.wrapComponentConfig)({
  properties: {
    info: {
      type: Object,
      value: {}
    }
  },
  data: {
    swiperAuto: !0,
    current: 0
  },
  pageLifetimes: {
    show: function() {
      !this.data.swiperAuto && this.setData({
        swiperAuto: !0
      })
    },
    hide: function() {
      this.setData({
        swiperAuto: !1
      })
    }
  },
  lifetimes: {
    attached: function() {
      this.trackView()
    }
  },
  methods: {
    trackView: function() {
      var t = this,
        i = this.data.info,
        r = i.list,
        n = i.rank;
      (0, e.observeIntersection)({
        dom: ".ad-swipe-wrap",
        ratio: .2,
        cb: function() {
          r.forEach((function(e, i) {
            (0, a.track)({
              action: "view",
              label: "瀑布流运营位",
              value: {
                activityname: e.activityName,
                rank: i + 1,
                productorder: n
              },
              observer: {
                dom: ".ad-item-" + i,
                relativeTo: ".ad-swipe-wrap",
                ratio: .2
              }
            }, t)
          }))
        }
      }, this)
    },
    onSwiperChange: function(t) {
      this.setData({
        current: t.detail.current
      })
    },
    onClickBanner: function(e) {
      var i = this.data.info,
        r = e.currentTarget.dataset,
        n = r.item,
        o = r.index;
      n.jumpUrl && ((0, a.track)({
        label: "瀑布流运营位",
        value: {
          activityname: n.activityName,
          rank: o + 1,
          productorder: i.rank
        }
      }), (0, t.openUrl)(n.jumpUrl))
    }
  }
}));