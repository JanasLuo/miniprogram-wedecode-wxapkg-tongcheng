var e = require("../../../../../../../utils/proxy");
wx.tn.regeneratorRuntime;
(0, e.$Component)({
  properties: {
    isHidden: {
      type: Boolean,
      value: !1
    },
    compareNode: {
      type: null,
      value: ""
    },
    amountRects: {
      type: Array,
      value: [],
      observer: function(e) {
        e.length && this.computeWidth(e)
      }
    }
  },
  data: {
    rightWidth: "100%",
    hidden: !0
  },
  methods: {
    computeWidth: function(e) {
      var t = this.data,
        i = t.isHidden,
        r = t.hidden,
        a = t.compareNode;
      if (i && r && a) {
        var d = {
            hidden: !1
          },
          n = null;
        "price" === a ? n = e[0] : "redPackage" === a ? n = e[1] : "freeDesc" === a && (n = e[0]), n && (d.rightWidth = "calc(100% - " + (n.width + 8) + "px)"), this.setData(d)
      }
    }
  }
});