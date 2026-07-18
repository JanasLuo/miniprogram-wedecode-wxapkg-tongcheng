var e = require("../../../../util/tool"),
  t = require("../../../../util/wrapConfig"),
  r = require("../util");
Component((0, t.wrapComponentConfig)({
  properties: {
    destList: {
      type: Array,
      value: [],
      observer: function(e, t) {
        var i = this;
        e.length > 0 && wx.nextTick((function() {
          e.forEach((function(e, t) {
            e.cities.forEach((function(e, n) {
              (0, r.track)({
                action: "view",
                label: "目的地选择",
                value: {
                  populardestination: e.destination,
                  rank: n + 1
                },
                observer: {
                  dom: ".dest-item-" + t + "-" + n,
                  ratio: .5
                }
              }, i)
            }))
          }))
        }))
      }
    }
  },
  data: {},
  methods: {
    onClickDest: function(t) {
      var i = t.currentTarget.dataset,
        n = i.dest,
        o = i.rank;
      n.jumpUrl && ((0, r.track)({
        label: "目的地选择",
        value: {
          populardestination: n.destination,
          rank: o
        }
      }), (0, e.openUrl)(n.jumpUrl))
    },
    onClickMore: function(t) {
      var i = t.currentTarget.dataset.item,
        n = "",
        o = "";
      1 == i.belong ? (n = "/tourism/chujing?refid=2000412077&qdid=qF3oOrEmK", o = "出境") : 2 == i.belong && (n = "/tourism/guonei?refid=2000410520&qdid=qNFI3mdm1", o = "国内"), (0, r.track)({
        label: "目的地-频道页入口",
        value: {
          channel: o
        }
      }), (0, e.openUrl)(n)
    }
  }
}));