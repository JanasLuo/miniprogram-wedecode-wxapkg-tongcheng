var e = require("../../../../../../util/tool"),
  r = require("../../../../../../util/wrapConfig"),
  t = require("../../../util");
Component((0, r.wrapComponentConfig)({
  properties: {
    info: {
      type: Object,
      value: {}
    },
    jumpQuery: {
      type: Object,
      value: {}
    },
    locationCity: {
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
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "click",
        r = this.data.info,
        i = r.belong,
        a = r.recserver,
        o = r.resId,
        c = r.rank,
        n = r.productType,
        u = {
          action: e,
          label: "瀑布流产品",
          value: {
            cardtype: n,
            belong: i,
            productid: o,
            productorder: c,
            isPure: 1 == a ? 1 : 0
          }
        };
      "view" == e && (u.observer = {
        dom: ".tourism-line",
        ratio: .2
      }), (0, t.track)(u, this)
    },
    replaceKeyValue: function(e, r, t) {
      return e.replace(new RegExp(r + "=([^&]*)"), r + "=" + t)
    },
    onClick: function() {
      this.doTrack();
      var r = this.data,
        t = r.info,
        i = r.jumpQuery,
        a = r.locationCity,
        o = t.miniJumpLink;
      o = this.replaceKeyValue(o, "src", a.cname), o = this.replaceKeyValue(o, "srcid", a.cid);
      var c = (0, e.setUrlParams)(o, i);
      (0, e.openUrl)(c)
    }
  }
}));