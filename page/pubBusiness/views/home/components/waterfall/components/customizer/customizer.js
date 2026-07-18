var t = require("../../../../../../util/tool"),
  i = require("../../../../../../util/wrapConfig"),
  e = require("../../../util");
Component((0, i.wrapComponentConfig)({
  properties: {
    info: {
      type: Object,
      value: {}
    },
    jumpQuery: {
      type: Object,
      value: {}
    }
  },
  data: {},
  lifetimes: {
    attached: function() {
      this.doTrack("view")
    }
  },
  methods: {
    doTrack: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "click",
        i = this.data.info,
        r = i.resId,
        a = i.maindestination,
        o = i.rank,
        n = i.productType,
        c = {
          action: t,
          label: "定制师卡片",
          value: {
            rank: o,
            cardtype: n,
            accountid: r,
            destinationcity: a
          }
        };
      "view" == t && (c.observer = {
        dom: ".customizer-card",
        ratio: .2
      }), (0, e.track)(c, this)
    },
    onClick: function() {
      this.doTrack();
      var i = this.data,
        e = i.info,
        r = i.jumpQuery,
        a = e.accountIdStr,
        o = e.supplierIdStr,
        n = (0, t.setUrlParams)("/jolly/tailor/customizer", Object.assign(r, {
          accountIdStr: a,
          supplierIdStr: o
        }));
      (0, t.openUrl)(n)
    }
  }
}));